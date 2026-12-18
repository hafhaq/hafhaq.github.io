// Host-authoritative multiplayer game engine for PINPOINT
import { PLAYER_COLORS } from './avatars.js';
import { AudioFX } from './audio.js?v=2';
import { normalizeLatLng, haversineKm, calculateScore } from './geo-math.js';
import { PACKS, buildStreetViewUrl, getPackLocations, getPackMeta, pickRoundLocations } from './locations.js';

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 5;
export const CLOSEST_BONUS = 500;
export const ROUND_OPTIONS = [5, 8, 10];
export const TIMER_OPTIONS = [60, 120, 180, 300, 600, 0];
export const SCORING_MODES = ['points', 'closest'];

const BOT_PROFILES = [
  { name: 'Magellan Bot', avatarId: 0, skillKm: 280 },
  { name: 'Amelia Bot', avatarId: 6, skillKm: 650 },
  { name: 'Atlas Bot', avatarId: 1, skillKm: 1300 }
];

function createEmptyStats() {
  return {
    totalDistanceKm: 0,
    guessCount: 0,
    bestDistanceKm: null,
    bestLocation: null,
    worstDistanceKm: null,
    worstLocation: null
  };
}

function randomGaussian() {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function generateBotGuess(targetLat, targetLng, skillKm) {
  const minSpread = Math.min(20, Math.max(0.15, skillKm * 0.12));
  const spreadKm = Math.max(minSpread, Math.abs(randomGaussian()) * skillKm);
  const bearing = Math.random() * Math.PI * 2;
  const dLat = (spreadKm / 111.32) * Math.cos(bearing);
  const cosLat = Math.max(0.25, Math.cos((targetLat * Math.PI) / 180));
  const dLng = (spreadKm / (111.32 * cosLat)) * Math.sin(bearing);
  return normalizeLatLng(targetLat + dLat, targetLng + dLng) || { lat: targetLat, lng: targetLng };
}

export class GameEngine {
  constructor({ roomCode, transport, onStateChange }) {
    this.roomCode = roomCode;
    this.transport = transport;
    this.onStateChange = onStateChange;

    this.settings = {
      packId: 'world',
      totalRounds: 8,
      roundSec: 120,
      scoringMode: 'points',
      phoneStreetView: true
    };

    this.players = [];
    this.usedLocationIds = new Set();

    this.phase = 'lobby';
    this.phaseSerial = 0;
    this.spotSerial = 0;
    this.roundIndex = 0;
    this.roundLocations = [];
    this.currentLocation = null;

    this.roundDrafts = new Map();
    this.roundGuesses = new Map();
    this.roundReveal = null;
    this.history = [];
    this.podiumData = null;

    this.roundStartedAt = 0;
    this.phaseDeadline = 0;
    this.phaseDurationMs = 0;

    this._phaseTimer = null;
    this._allDoneTimer = null;
    this._botTimers = [];
    this._syncHeartbeat = null;
  }

  startHeartbeat() {
    if (this._syncHeartbeat) clearInterval(this._syncHeartbeat);
    this._syncHeartbeat = setInterval(() => {
      if (this.phase !== 'lobby') {
        this.broadcastSync();
      }
    }, 4000);
  }

  destroy() {
    this._clearTimers();
    if (this._syncHeartbeat) clearInterval(this._syncHeartbeat);
  }

  _clearTimers() {
    if (this._phaseTimer) {
      clearTimeout(this._phaseTimer);
      this._phaseTimer = null;
    }
    if (this._allDoneTimer) {
      clearTimeout(this._allDoneTimer);
      this._allDoneTimer = null;
    }
    while (this._botTimers.length) {
      clearTimeout(this._botTimers.pop());
    }
  }

  get phaseId() {
    return `${this.phase}:${this.roundIndex}:${this.spotSerial}:${this.phaseSerial}`;
  }

  get remainingMs() {
    if (!this.phaseDeadline) return 0;
    return Math.max(0, this.phaseDeadline - Date.now());
  }

  _setPhaseTimer(durationMs, onExpire) {
    this._clearTimers();
    this.phaseDurationMs = durationMs;
    this.phaseDeadline = durationMs > 0 ? Date.now() + durationMs : 0;
    if (durationMs > 0 && onExpire) {
      this._phaseTimer = setTimeout(() => {
        this._phaseTimer = null;
        onExpire();
      }, durationMs);
    }
  }

  _scheduleEarlyAdvance(delayMs, callback) {
    if (this._allDoneTimer) return;
    this._allDoneTimer = setTimeout(() => {
      this._allDoneTimer = null;
      callback();
    }, delayMs);
  }

  _pickAvailableColorId(preferredColorId = 0, excludePlayerId = null) {
    const taken = new Set(
      this.players
        .filter((p) => p.id !== excludePlayerId)
        .map((p) => p.colorId)
    );
    const pref = ((Number(preferredColorId) || 0) % PLAYER_COLORS.length + PLAYER_COLORS.length) % PLAYER_COLORS.length;
    if (!taken.has(pref)) return pref;
    for (let i = 0; i < PLAYER_COLORS.length; i++) {
      if (!taken.has(i)) return i;
    }
    return pref;
  }

  // ==================== LOBBY CONTROLS ====================

  setPack(packId) {
    if (this.phase !== 'lobby') return;
    if (!PACKS.some((p) => p.id === packId)) return;
    this.settings.packId = packId;
    this._emitAndSync();
  }

  setTotalRounds(count) {
    if (this.phase !== 'lobby') return;
    const n = Number(count);
    if (!ROUND_OPTIONS.includes(n)) return;
    this.settings.totalRounds = n;
    this._emitAndSync();
  }

  setRoundSec(sec) {
    if (this.phase !== 'lobby') return;
    const s = Number(sec);
    if (!TIMER_OPTIONS.includes(s)) return;
    this.settings.roundSec = s;
    this._emitAndSync();
  }

  setScoringMode(mode) {
    if (this.phase !== 'lobby') return;
    if (!SCORING_MODES.includes(mode)) return;
    this.settings.scoringMode = mode;
    this._emitAndSync();
  }

  setPhoneStreetView(enabled) {
    if (this.phase !== 'lobby') return;
    this.settings.phoneStreetView = Boolean(enabled);
    this._emitAndSync();
  }

  addBot() {
    if (this.phase !== 'lobby') return;
    const bots = this.players.filter((p) => p.isBot);
    if (bots.length >= 3 || this.players.length >= MAX_PLAYERS) return;
    const usedNames = new Set(this.players.map((p) => p.name));
    const profile = BOT_PROFILES.find((b) => !usedNames.has(b.name)) || BOT_PROFILES[bots.length % BOT_PROFILES.length];
    const botId = `bot_${Date.now().toString(36)}_${bots.length}_${Math.random().toString(36).slice(2, 5)}`;
    const colorId = this._pickAvailableColorId(this.players.length);

    this.players.push({
      id: botId,
      name: profile.name,
      avatarId: profile.avatarId,
      colorId,
      skillKm: profile.skillKm,
      score: 0,
      roundWins: 0,
      isBot: true,
      isVip: false,
      connected: true,
      stats: createEmptyStats()
    });
    AudioFX.join();
    this._emitAndSync();
  }

  removeBot(botId = null) {
    if (this.phase !== 'lobby') return;
    const bots = this.players.filter((p) => p.isBot);
    if (bots.length === 0) return;
    const targetId = botId || bots[bots.length - 1].id;
    this.players = this.players.filter((p) => p.id !== targetId);
    this._emitAndSync();
  }

  kickPlayer(playerId) {
    if (this.phase !== 'lobby') return;
    const target = this.players.find((p) => p.id === playerId);
    if (!target) return;
    this.players = this.players.filter((p) => p.id !== playerId);
    if (target.isVip) {
      const nextHuman = this.players.find((p) => !p.isBot);
      if (nextHuman) nextHuman.isVip = true;
    }
    if (!target.isBot && this.transport) {
      this.transport.sendToPlayer(playerId, { type: 'KICKED' });
    }
    this._emitAndSync();
  }

  // ==================== GAME FLOW ====================

  startGame() {
    if (this.phase !== 'lobby') return;
    if (this.players.length < MIN_PLAYERS) return;

    this._resetPlayerRunStats();
    this.history = [];
    this.roundReveal = null;
    this.podiumData = null;
    this.roundLocations = pickRoundLocations(
      this.settings.packId,
      this.settings.totalRounds,
      this.usedLocationIds
    );
    this._startRound(0);
  }

  _resetPlayerRunStats() {
    for (const p of this.players) {
      p.score = 0;
      p.roundWins = 0;
      p.stats = createEmptyStats();
    }
  }

  _startRound(idx) {
    this._clearTimers();
    this.phase = 'playing';
    this.roundIndex = idx;
    this.spotSerial += 1;
    this.phaseSerial += 1;
    this.roundReveal = null;

    this.currentLocation = this.roundLocations[idx];
    if (this.currentLocation) {
      this.usedLocationIds.add(this.currentLocation.id);
    }

    this.roundDrafts = new Map();
    this.roundGuesses = new Map();

    this.roundStartedAt = Date.now();
    const durationMs = this.settings.roundSec > 0 ? this.settings.roundSec * 1000 : 0;
    this._setPhaseTimer(
      durationMs,
      durationMs > 0 ? () => this._finishPlayingRound(true) : null
    );
    this._scheduleBots();

    AudioFX.roundStart();
    this._emitAndSync();
    this._pushPrivateStates();
  }

  _scheduleBots() {
    if (!this.currentLocation) return;
    const bots = this.players.filter((p) => p.isBot);
    const effectiveSec = this.settings.roundSec > 0 ? this.settings.roundSec : 120;
    const maxDelaySec = Math.max(6, Math.min(45, effectiveSec - 5));
    const minDelaySec = Math.min(15, Math.max(3, Math.floor(maxDelaySec * 0.35)));

    const packMeta = getPackMeta(this.settings.packId);
    const scaleFactor = (packMeta?.scoreScaleKm || 1850) / 1850;

    bots.forEach((bot, idx) => {
      const delaySec =
        minDelaySec +
        Math.random() * Math.max(2, maxDelaySec - minDelaySec) +
        idx * 1.4;
      const delayMs = Math.min((effectiveSec - 2) * 1000, Math.round(delaySec * 1000));
      const timer = setTimeout(() => {
        if (this.phase !== 'playing' || !this.currentLocation) return;
        const scaledSkillKm = Math.max(0.35, (bot.skillKm || 650) * scaleFactor);
        const guess = generateBotGuess(
          this.currentLocation.lat,
          this.currentLocation.lng,
          scaledSkillKm
        );
        this.roundGuesses.set(bot.id, {
          lat: guess.lat,
          lng: guess.lng,
          lockedAtMs: Date.now(),
          elapsedSec: Math.max(1, Math.round((Date.now() - this.roundStartedAt) / 1000))
        });
        this._emitAndSync();
        this._checkAllLockedIn();
      }, Math.max(1500, delayMs));
      this._botTimers.push(timer);
    });
  }

  skipLocation() {
    if (this.phase !== 'playing') return;
    const pool = getPackLocations(this.settings.packId);
    const queuedIds = new Set(this.roundLocations.map((l) => l.id));
    const fresh = pool.filter((l) => !this.usedLocationIds.has(l.id) && !queuedIds.has(l.id));
    const fallback = pool.filter((l) => !queuedIds.has(l.id));
    const pickPool = fresh.length > 0 ? fresh : fallback.length > 0 ? fallback : pool;
    const replacement = pickPool[Math.floor(Math.random() * pickPool.length)];
    if (!replacement) return;

    this.roundLocations[this.roundIndex] = replacement;
    this._startRound(this.roundIndex);
  }

  forceReveal() {
    if (this.phase !== 'playing') return;
    this._finishPlayingRound();
  }

  _checkAllLockedIn() {
    if (this.phase !== 'playing') return;
    const activePlayers = this.players.filter((p) => p.isBot || p.connected);
    if (activePlayers.length === 0) return;
    const allLocked = activePlayers.every((p) => this.roundGuesses.has(p.id));
    if (allLocked) {
      this._scheduleEarlyAdvance(1500, () => this._finishPlayingRound());
    }
  }

  _finishPlayingRound(timedOut = false) {
    if (this.phase !== 'playing' || !this.currentLocation) return;
    this._clearTimers();
    this.phaseDeadline = 0;
    this.phaseDurationMs = 0;

    // Auto-submit silent drafts for anyone who placed a pin before time expired
    for (const p of this.players) {
      if (!this.roundGuesses.has(p.id) && this.roundDrafts.has(p.id)) {
        const draft = this.roundDrafts.get(p.id);
        this.roundGuesses.set(p.id, {
          lat: draft.lat,
          lng: draft.lng,
          lockedAtMs: Date.now(),
          elapsedSec: Math.max(0, Math.round((Date.now() - this.roundStartedAt) / 1000)),
          autoSubmitted: true
        });
      }
    }

    const loc = this.currentLocation;
    const packMeta = getPackMeta(this.settings.packId);
    const scoreScaleKm = packMeta?.scoreScaleKm || 1850;
    const perfectKm = packMeta?.perfectKm || 0.15;

    const rawResults = this.players.map((p) => {
      const guess = this.roundGuesses.get(p.id) || null;
      if (!guess) {
        return {
          playerId: p.id,
          name: p.name,
          avatarId: p.avatarId,
          colorId: p.colorId,
          isBot: p.isBot,
          guess: null,
          distanceKm: null,
          basePoints: 0,
          closestBonus: 0,
          roundPoints: 0,
          isClosest: false,
          lockedAtMs: Infinity,
          elapsedSec: null
        };
      }
      const distanceKm = haversineKm(loc.lat, loc.lng, guess.lat, guess.lng);
      const basePoints = calculateScore(distanceKm, scoreScaleKm, perfectKm);
      return {
        playerId: p.id,
        name: p.name,
        avatarId: p.avatarId,
        colorId: p.colorId,
        isBot: p.isBot,
        guess: { lat: guess.lat, lng: guess.lng },
        distanceKm,
        basePoints,
        closestBonus: 0,
        roundPoints: basePoints,
        isClosest: false,
        lockedAtMs: guess.lockedAtMs,
        elapsedSec: guess.elapsedSec,
        autoSubmitted: Boolean(guess.autoSubmitted)
      };
    });

    const guessedResults = rawResults.filter((r) => Number.isFinite(r.distanceKm));
    const minDist = guessedResults.length
      ? Math.min(...guessedResults.map((r) => r.distanceKm))
      : null;

    const closestPlayerIds = [];
    for (const r of rawResults) {
      const player = this.players.find((p) => p.id === r.playerId);
      if (!player) continue;

      if (minDist !== null && r.distanceKm !== null && Math.abs(r.distanceKm - minDist) <= 0.001) {
        r.isClosest = true;
        r.closestBonus = CLOSEST_BONUS;
        r.roundPoints = r.basePoints + CLOSEST_BONUS;
        player.roundWins += 1;
        closestPlayerIds.push(player.id);
      }

      player.score += r.roundPoints;

      if (r.distanceKm !== null) {
        player.stats.totalDistanceKm += r.distanceKm;
        player.stats.guessCount += 1;
        const locSummary = {
          id: loc.id,
          name: loc.name,
          city: loc.city,
          country: loc.country,
          flag: loc.flag
        };
        if (player.stats.bestDistanceKm === null || r.distanceKm < player.stats.bestDistanceKm) {
          player.stats.bestDistanceKm = r.distanceKm;
          player.stats.bestLocation = locSummary;
        }
        if (player.stats.worstDistanceKm === null || r.distanceKm > player.stats.worstDistanceKm) {
          player.stats.worstDistanceKm = r.distanceKm;
          player.stats.worstLocation = locSummary;
        }
      }
    }

    const sortedResults = [...rawResults].sort((a, b) => {
      if (a.distanceKm === null && b.distanceKm === null) return 0;
      if (a.distanceKm === null) return 1;
      if (b.distanceKm === null) return -1;
      if (Math.abs(a.distanceKm - b.distanceKm) > 1e-6) return a.distanceKm - b.distanceKm;
      return a.lockedAtMs - b.lockedAtMs;
    });

    sortedResults.forEach((r, idx) => {
      r.rank = r.distanceKm !== null ? idx + 1 : null;
    });

    this.roundReveal = {
      roundIndex: this.roundIndex,
      roundNum: this.roundIndex + 1,
      totalRounds: this.settings.totalRounds,
      location: { ...loc },
      results: sortedResults,
      closestPlayerIds
    };
    this.history.push(this.roundReveal);

    this.phase = 'reveal';
    this.phaseSerial += 1;

    this._emitAndSync();
    this._pushPrivateStates();

    try {
      if (timedOut) {
        if (typeof AudioFX.timeUp === 'function') {
          AudioFX.timeUp();
        } else {
          AudioFX.tick?.(true);
        }
        setTimeout(() => {
          try { AudioFX.reveal?.(); } catch (_) {}
        }, 420);
        if (closestPlayerIds.length > 0) {
          setTimeout(() => {
            try { AudioFX.closestWin?.(); } catch (_) {}
          }, 660);
        }
      } else {
        AudioFX.reveal?.();
        if (closestPlayerIds.length > 0) {
          setTimeout(() => {
            try { AudioFX.closestWin?.(); } catch (_) {}
          }, 240);
        }
      }
    } catch (_) {}
  }

  nextRound() {
    if (this.phase !== 'reveal') return;
    if (this.roundIndex + 1 < this.settings.totalRounds) {
      this._startRound(this.roundIndex + 1);
    } else {
      this._enterPodium();
    }
  }

  _enterPodium() {
    this._clearTimers();
    this.phase = 'podium';
    this.phaseDeadline = 0;
    this.phaseDurationMs = 0;
    this.phaseSerial += 1;

    const standings = this._computeStandings();
    const awards = this._computeAwards(standings);
    const journey = this.history.map((h) => ({
      roundNum: h.roundNum,
      location: h.location,
      closestPlayerIds: h.closestPlayerIds,
      winnerName: h.results.find((r) => r.isClosest)?.name || null,
      bestDistanceKm: h.results[0]?.distanceKm ?? null
    }));

    this.podiumData = { standings, awards, journey };
    AudioFX.victory();
    this._emitAndSync();
    this._pushPrivateStates();
  }

  _computeStandings() {
    const withAvg = this.players.map((p) => ({
      id: p.id,
      name: p.name,
      avatarId: p.avatarId,
      colorId: p.colorId,
      isBot: p.isBot,
      isVip: p.isVip,
      score: p.score,
      roundWins: p.roundWins,
      guessCount: p.stats.guessCount,
      avgDistanceKm: p.stats.guessCount > 0 ? p.stats.totalDistanceKm / p.stats.guessCount : null,
      bestDistanceKm: p.stats.bestDistanceKm,
      bestLocation: p.stats.bestLocation,
      worstDistanceKm: p.stats.worstDistanceKm,
      worstLocation: p.stats.worstLocation
    }));

    withAvg.sort((a, b) => {
      if (this.settings.scoringMode === 'closest') {
        if (b.roundWins !== a.roundWins) return b.roundWins - a.roundWins;
        if (a.avgDistanceKm === null && b.avgDistanceKm !== null) return 1;
        if (b.avgDistanceKm === null && a.avgDistanceKm !== null) return -1;
        if (a.avgDistanceKm !== null && b.avgDistanceKm !== null && Math.abs(a.avgDistanceKm - b.avgDistanceKm) > 1e-4) {
          return a.avgDistanceKm - b.avgDistanceKm;
        }
        return b.score - a.score;
      }
      if (b.score !== a.score) return b.score - a.score;
      if (b.roundWins !== a.roundWins) return b.roundWins - a.roundWins;
      if (a.avgDistanceKm !== null && b.avgDistanceKm !== null) {
        return a.avgDistanceKm - b.avgDistanceKm;
      }
      return 0;
    });

    return withAvg.map((p, idx) => ({ ...p, rank: idx + 1 }));
  }

  _computeAwards(standings) {
    const awards = [];
    if (standings.length === 0) return awards;

    const champ = standings[0];
    awards.push({
      id: 'grand_cartographer',
      icon: '👑',
      title: 'Grand Cartographer',
      playerId: champ.id,
      playerName: champ.name,
      colorId: champ.colorId,
      detail:
        this.settings.scoringMode === 'closest'
          ? `${champ.roundWins} round win${champ.roundWins === 1 ? '' : 's'} · ${champ.score.toLocaleString('en-US')} pts`
          : `${champ.score.toLocaleString('en-US')} pts total`
    });

    const withBest = standings.filter((p) => p.bestDistanceKm !== null);
    if (withBest.length > 0) {
      const sniper = [...withBest].sort((a, b) => a.bestDistanceKm - b.bestDistanceKm)[0];
      awards.push({
        id: 'sniper_pin',
        icon: '🎯',
        title: 'Sniper Pin',
        playerId: sniper.id,
        playerName: sniper.name,
        colorId: sniper.colorId,
        detail: `${sniper.bestDistanceKm < 1 ? `${Math.round(sniper.bestDistanceKm * 1000)} m` : `${sniper.bestDistanceKm.toFixed(1)} km`} in ${sniper.bestLocation?.city || 'the round'}`
      });
    }

    const roundWinLeader = [...standings].sort((a, b) => {
      if (b.roundWins !== a.roundWins) return b.roundWins - a.roundWins;
      return (a.avgDistanceKm ?? Infinity) - (b.avgDistanceKm ?? Infinity);
    })[0];
    if (roundWinLeader && roundWinLeader.roundWins > 0) {
      awards.push({
        id: 'closest_leader',
        icon: '🧭',
        title: 'Closest Pin Streak',
        playerId: roundWinLeader.id,
        playerName: roundWinLeader.name,
        colorId: roundWinLeader.colorId,
        detail: `Won ${roundWinLeader.roundWins} of ${this.settings.totalRounds} rounds`
      });
    }

    const withWorst = standings.filter((p) => p.worstDistanceKm !== null);
    if (withWorst.length > 0) {
      const detour = [...withWorst].sort((a, b) => b.worstDistanceKm - a.worstDistanceKm)[0];
      awards.push({
        id: 'wildest_detour',
        icon: '🛫',
        title: 'Wildest Detour',
        playerId: detour.id,
        playerName: detour.name,
        colorId: detour.colorId,
        detail: `${Math.round(detour.worstDistanceKm).toLocaleString('en-US')} km off in ${detour.worstLocation?.country || 'round'}`
      });
    }

    return awards;
  }

  playAgain() {
    if (this.phase !== 'podium') return;
    if (this.players.length < MIN_PLAYERS) {
      this.backToLobby();
      return;
    }
    this._resetPlayerRunStats();
    this.history = [];
    this.roundReveal = null;
    this.podiumData = null;
    this.roundLocations = pickRoundLocations(
      this.settings.packId,
      this.settings.totalRounds,
      this.usedLocationIds
    );
    this._startRound(0);
  }

  backToLobby() {
    this._clearTimers();
    this.phase = 'lobby';
    this.phaseDeadline = 0;
    this.phaseDurationMs = 0;
    this.roundIndex = 0;
    this.currentLocation = null;
    this.roundReveal = null;
    this.podiumData = null;
    this.history = [];
    this.roundDrafts = new Map();
    this.roundGuesses = new Map();
    this.phaseSerial += 1;
    this._resetPlayerRunStats();
    this._emitAndSync();
    this._pushPrivateStates();
  }

  advanceNow() {
    if (this.phase === 'lobby' && this.players.length >= MIN_PLAYERS) {
      this.startGame();
    } else if (this.phase === 'playing') {
      this.forceReveal();
    } else if (this.phase === 'reveal') {
      this.nextRound();
    } else if (this.phase === 'podium') {
      this.playAgain();
    }
  }

  // ==================== CLIENT MESSAGE HANDLER ====================

  handleClientMessage(msg) {
    if (!msg || !msg.type || !msg.playerId) return;
    const { type, playerId } = msg;

    if (type === 'JOIN' || type === 'REJOIN') {
      this._handleJoin(msg);
      return;
    }

    const player = this.players.find((p) => p.id === playerId);
    if (!player) return;

    if (type === 'PIN_DRAFT') {
      if (this.phase !== 'playing' || this.roundGuesses.has(playerId)) return;
      const pos = normalizeLatLng(msg.lat, msg.lng);
      if (!pos) return;
      this.roundDrafts.set(playerId, { lat: pos.lat, lng: pos.lng, ts: Date.now() });
      return;
    }

    if (type === 'LOCK_GUESS') {
      if (this.phase !== 'playing' || this.roundGuesses.has(playerId)) return;
      const pos = normalizeLatLng(msg.lat, msg.lng) || this.roundDrafts.get(playerId);
      if (!pos) return;
      this.roundGuesses.set(playerId, {
        lat: pos.lat,
        lng: pos.lng,
        lockedAtMs: Date.now(),
        elapsedSec: Math.max(0, Math.round((Date.now() - this.roundStartedAt) / 1000))
      });
      AudioFX.lockIn();
      this._sendPrivateState(player);
      this._emitAndSync();
      this._checkAllLockedIn();
      return;
    }

    if (type === 'VIP_START') {
      if (player.isVip && this.phase === 'lobby' && this.players.length >= MIN_PLAYERS) {
        this.startGame();
      }
      return;
    }

    if (type === 'VIP_ADVANCE') {
      if (player.isVip && this.phase === 'reveal') {
        this.nextRound();
      }
      return;
    }

    if (type === 'VIP_PLAY_AGAIN') {
      if (player.isVip && this.phase === 'podium') {
        this.playAgain();
      }
    }
  }

  _handleJoin(msg) {
    const { playerId } = msg;
    const rawName = String(msg.name || '').trim().replace(/\s+/g, ' ').slice(0, 14);
    const cleanName = rawName || 'Explorer';
    const avatarId = Number.isInteger(Number(msg.avatarId)) ? Number(msg.avatarId) : 0;
    const requestedColor = Number.isInteger(Number(msg.colorId)) ? Number(msg.colorId) : 0;

    let player = this.players.find((p) => p.id === playerId);
    if (!player && this.phase !== 'lobby') {
      // Allow disconnected human player to reclaim seat by matching name if original ID was lost
      player = this.players.find(
        (p) => !p.isBot && !p.connected && p.name.toLowerCase() === cleanName.toLowerCase()
      );
      if (player) {
        // Re-key playerId on reclaim so private topic matches the new device/tab
        const oldId = player.id;
        player.id = playerId;
        if (this.roundDrafts.has(oldId)) {
          this.roundDrafts.set(playerId, this.roundDrafts.get(oldId));
          this.roundDrafts.delete(oldId);
        }
        if (this.roundGuesses.has(oldId)) {
          this.roundGuesses.set(playerId, this.roundGuesses.get(oldId));
          this.roundGuesses.delete(oldId);
        }
      }
    }

    if (player) {
      player.connected = true;
      if (this.phase === 'lobby') {
        player.name = cleanName;
        player.avatarId = avatarId;
        player.colorId = this._pickAvailableColorId(requestedColor, player.id);
      }
      if (this.transport) {
        this.transport.sendToPlayer(player.id, {
          type: 'JOIN_OK',
          playerId: player.id,
          isVip: player.isVip,
          colorId: player.colorId,
          snapshot: this.getPublicSnapshot()
        });
      }
      this._sendPrivateState(player);
      this._emitAndSync();
      return;
    }

    if (this.phase !== 'lobby') {
      if (this.transport) {
        this.transport.sendToPlayer(playerId, {
          type: 'JOIN_ERR',
          reason: 'Expedition already in progress. Wait for the next round!'
        });
      }
      return;
    }

    if (this.players.length >= MAX_PLAYERS) {
      if (this.transport) {
        this.transport.sendToPlayer(playerId, {
          type: 'JOIN_ERR',
          reason: `Room is full (max ${MAX_PLAYERS} players).`
        });
      }
      return;
    }

    const hasHumanVip = this.players.some((p) => !p.isBot && p.isVip);
    const colorId = this._pickAvailableColorId(requestedColor);

    player = {
      id: playerId,
      name: cleanName,
      avatarId,
      colorId,
      score: 0,
      roundWins: 0,
      isBot: false,
      isVip: !hasHumanVip,
      connected: true,
      stats: createEmptyStats()
    };
    this.players.push(player);
    AudioFX.join();

    if (this.transport) {
      this.transport.sendToPlayer(player.id, {
        type: 'JOIN_OK',
        playerId: player.id,
        isVip: player.isVip,
        colorId: player.colorId,
        snapshot: this.getPublicSnapshot()
      });
    }
    this._sendPrivateState(player);
    this._emitAndSync();
  }

  // ==================== SNAPSHOTS & SYNC ====================

  _buildBaseSnapshot() {
    const standingsMap = new Map(
      this._computeStandings().map((s) => [s.id, s])
    );

    return {
      roomCode: this.roomCode,
      phase: this.phase,
      phaseId: this.phaseId,
      phaseSerial: this.phaseSerial,
      spotSerial: this.spotSerial,
      roundIndex: this.roundIndex,
      roundNum: this.roundIndex + 1,
      totalRounds: this.settings.totalRounds,
      remainingMs: this.remainingMs,
      durationMs: this.phaseDurationMs,
      settings: { ...this.settings },
      players: this.players.map((p) => ({
        id: p.id,
        name: p.name,
        avatarId: p.avatarId,
        colorId: p.colorId,
        score: p.score,
        roundWins: p.roundWins,
        isBot: p.isBot,
        isVip: p.isVip,
        connected: p.connected,
        lockedIn: this.roundGuesses.has(p.id),
        rank: standingsMap.get(p.id)?.rank || null,
        avgDistanceKm: standingsMap.get(p.id)?.avgDistanceKm ?? null
      }))
    };
  }

  // Public snapshot broadcast to phones (never leaks target coords/name during playing!)
  getPublicSnapshot() {
    const snap = this._buildBaseSnapshot();

    if (this.phase === 'playing' && this.currentLocation) {
      snap.location = {
        spotSerial: this.spotSerial,
        svUrl: this.settings.phoneStreetView ? buildStreetViewUrl(this.currentLocation) : null
      };
    } else if (this.phase === 'reveal' && this.roundReveal) {
      snap.reveal = this.roundReveal;
    } else if (this.phase === 'podium' && this.podiumData) {
      snap.podium = this.podiumData;
    }

    return snap;
  }

  // Local snapshot for TV Host UI (always includes Street View URL for the big screen)
  getHostSnapshot() {
    const snap = this.getPublicSnapshot();
    if (this.phase === 'playing' && this.currentLocation) {
      snap.location = {
        spotSerial: this.spotSerial,
        svUrl: buildStreetViewUrl(this.currentLocation)
      };
    }
    return snap;
  }

  _sendPrivateState(player) {
    if (!player || player.isBot || !this.transport) return;
    const guess = this.roundGuesses.get(player.id) || null;
    const draft = this.roundDrafts.get(player.id) || null;
    let myResult = null;
    if (this.phase === 'reveal' && this.roundReveal) {
      myResult = this.roundReveal.results.find((r) => r.playerId === player.id) || null;
    }
    this.transport.sendToPlayer(player.id, {
      type: 'PRIV_STATE',
      phaseId: this.phaseId,
      spotSerial: this.spotSerial,
      isVip: player.isVip,
      colorId: player.colorId,
      lockedIn: Boolean(guess),
      guess,
      draft,
      myResult
    });
  }

  _pushPrivateStates() {
    for (const p of this.players) {
      if (!p.isBot) this._sendPrivateState(p);
    }
  }

  broadcastSync() {
    if (!this.transport) return;
    this.transport.broadcast({
      type: 'SYNC',
      snapshot: this.getPublicSnapshot()
    });
  }

  _emitAndSync() {
    this.broadcastSync();
    if (this.onStateChange) {
      this.onStateChange(this.getHostSnapshot());
    }
  }
}
