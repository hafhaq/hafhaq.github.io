// Host-authoritative 4-Act party game engine for MAJLIS!
import {
  BAZAAR_PROMPTS,
  MIZAN_PROMPTS,
  CHRONICLE_PROMPTS,
  SHOWDOWN_PROMPTS
} from './content.js';
import { AudioFX } from './audio.js';

export const LENGTH_MODES = {
  quick: { label: 'Quick (~10m)', act1: 2, act2: 2, act3: 1, act4: 3 },
  standard: { label: 'Standard (~15m)', act1: 3, act2: 3, act3: 2, act4: 5 },
  epic: { label: 'Epic (~22m)', act1: 4, act2: 4, act3: 3, act4: 6 }
};

const BOT_PROFILES = [
  { name: 'Ibn Bot-tuta', avatarId: 2, colorId: 4 },
  { name: 'Al-Jazari Bot', avatarId: 1, colorId: 1 },
  { name: 'Qalam Bot', avatarId: 4, colorId: 6 }
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function normalizeAnswer(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/\(ra\)|\(as\)|\(rh\)|ﷺ/gi, '')
    .replace(/['’`\-_.,!?;:"]/g, ' ')
    .replace(/\b(al|ar|as|at|an|az|ibn|bin|bint|imam|prophet|surah|the|of|and)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isSimilarText(a, b) {
  const na = normalizeAnswer(a);
  const nb = normalizeAnswer(b);
  if (!na || !nb) return false;
  return na === nb;
}

function matchesTruth(input, promptItem) {
  const norm = normalizeAnswer(input);
  if (!norm) return false;
  if (norm === normalizeAnswer(promptItem.answer)) return true;
  if (Array.isArray(promptItem.aliases)) {
    return promptItem.aliases.some((alias) => normalizeAnswer(alias) === norm);
  }
  return false;
}

export class GameEngine {
  constructor({ roomCode, transport, onStateChange }) {
    this.roomCode = roomCode;
    this.transport = transport;
    this.onStateChange = onStateChange;

    this.lengthMode = 'standard';
    this.players = []; // { id, name, avatarId, colorId, score, isBot, isVip, connected, stats }
    this.usedQuestionIds = new Set();

    this.phase = 'lobby';
    this.phaseSerial = 0;
    this.phaseDeadline = 0;
    this.phaseDurationMs = 0;

    this.plan = null;
    this.actNum = 0;
    this.roundIndex = 0;
    this.totalRoundsInAct = 0;
    this.roundData = null;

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
    if (this._phaseTimer) { clearTimeout(this._phaseTimer); this._phaseTimer = null; }
    if (this._allDoneTimer) { clearTimeout(this._allDoneTimer); this._allDoneTimer = null; }
    while (this._botTimers.length) {
      clearTimeout(this._botTimers.pop());
    }
  }

  get phaseId() {
    return `${this.phase}:${this.actNum}:${this.roundIndex}:${this.phaseSerial}`;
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

  _scheduleBots(fn) {
    const bots = this.players.filter((p) => p.isBot);
    bots.forEach((bot, idx) => {
      const delay = 1100 + idx * 700 + Math.floor(Math.random() * 1400);
      const t = setTimeout(() => fn(bot), delay);
      this._botTimers.push(t);
    });
  }

  setLengthMode(mode) {
    if (this.phase !== 'lobby' || !LENGTH_MODES[mode]) return;
    this.lengthMode = mode;
    this._emitAndSync();
  }

  addBot() {
    if (this.phase !== 'lobby') return;
    const bots = this.players.filter((p) => p.isBot);
    if (bots.length >= 3 || this.players.length >= 8) return;
    const usedNames = new Set(this.players.map((p) => p.name));
    const profile = BOT_PROFILES.find((b) => !usedNames.has(b.name)) || BOT_PROFILES[bots.length % BOT_PROFILES.length];
    const botId = `bot_${Date.now().toString(36)}_${bots.length}`;
    this.players.push({
      id: botId,
      name: profile.name,
      avatarId: profile.avatarId,
      colorId: profile.colorId,
      score: 0,
      isBot: true,
      isVip: false,
      connected: true,
      stats: this._freshStats()
    });
    AudioFX.join();
    this._emitAndSync();
  }

  removePlayer(playerId) {
    if (this.phase !== 'lobby') return;
    this.players = this.players.filter((p) => p.id !== playerId);
    // Ensure first human remains VIP
    const firstHuman = this.players.find((p) => !p.isBot);
    this.players.forEach((p) => { p.isVip = firstHuman ? p.id === firstHuman.id : false; });
    this._emitAndSync();
  }

  _freshStats() {
    return {
      bluffVictims: 0,
      truthFinds: 0,
      mizanWins: 0,
      mizanClose: 0,
      chronicleExact: 0,
      chroniclePerfect: 0,
      boldAttempted: 0,
      boldWon: 0,
      streak: 0,
      bestStreak: 0
    };
  }

  handleClientMessage(msg) {
    if (!msg || !msg.type) return;
    const { type, playerId } = msg;

    if (type === 'JOIN' || type === 'REJOIN') {
      this._handleJoinOrRejoin(msg);
      return;
    }

    const player = this.players.find((p) => p.id === playerId);
    if (!player) return;
    player.connected = true;

    if (type === 'VIP_ACTION' && player.isVip) {
      if (msg.action === 'START' && this.phase === 'lobby' && this.players.length >= 2) {
        this.startGame();
      } else if (msg.action === 'NEXT') {
        this.advanceNow();
      } else if (msg.action === 'PLAY_AGAIN' && this.phase === 'podium') {
        this.playAgain();
      }
      return;
    }

    switch (this.phase) {
      case 'act1_write':
        if (type === 'SUBMIT_BLUFF') this._onSubmitBluff(player, msg.text);
        break;
      case 'act1_vote':
        if (type === 'SUBMIT_VOTE') this._onSubmitVote(player, msg.optionId);
        break;
      case 'act1_reveal':
        if (type === 'REACT_BLUFF') this._onReactBluff(player, msg.optionId);
        break;
      case 'act2_guess':
        if (type === 'SUBMIT_GUESS') this._onSubmitGuess(player, msg.value);
        break;
      case 'act2_wager':
        if (type === 'SUBMIT_WAGER') this._onSubmitWager(player, msg.chipASlot, msg.chipBSlot);
        break;
      case 'act3_order':
        if (type === 'SUBMIT_ORDER') this._onSubmitOrder(player, msg.order);
        break;
      case 'act4_question':
      case 'act4_final_q':
        if (type === 'SUBMIT_CHOICE') this._onSubmitChoice(player, msg.optionIndex, msg.riskMode);
        break;
      case 'act4_final_wager':
        if (type === 'SUBMIT_FINAL_WAGER') this._onSubmitFinalWager(player, msg.amount);
        break;
      default:
        break;
    }
  }

  _handleJoinOrRejoin(msg) {
    const { playerId, name, avatarId, colorId, type } = msg;
    if (!playerId) return;
    const cleanName = String(name || '').trim().slice(0, 14) || 'Guest';

    let existing = this.players.find((p) => p.id === playerId);
    if (existing) {
      existing.connected = true;
      if (this.phase === 'lobby') {
        existing.name = cleanName;
        if (Number.isInteger(avatarId)) existing.avatarId = avatarId;
        if (Number.isInteger(colorId)) existing.colorId = colorId;
      }
      this.transport.sendToPlayer(playerId, {
        type: 'JOIN_OK',
        playerId,
        isVip: existing.isVip,
        roomCode: this.roomCode
      });
      this.sendPrivateState(existing);
      this._emitAndSync();
      return;
    }

    if (this.phase !== 'lobby') {
      this.transport.sendToPlayer(playerId, {
        type: 'JOIN_ERR',
        reason: 'This game has already started. Wait for the next round!'
      });
      return;
    }

    if (this.players.length >= 8) {
      this.transport.sendToPlayer(playerId, {
        type: 'JOIN_ERR',
        reason: 'This Majlis is full (8 players max).'
      });
      return;
    }

    // Prevent exact duplicate names by suffixing
    let finalName = cleanName;
    if (this.players.some((p) => p.name.toLowerCase() === finalName.toLowerCase())) {
      finalName = `${cleanName.slice(0, 11)} ${this.players.length + 1}`;
    }

    const firstHuman = !this.players.some((p) => !p.isBot);
    const player = {
      id: playerId,
      name: finalName,
      avatarId: Number.isInteger(avatarId) ? avatarId : this.players.length % 8,
      colorId: Number.isInteger(colorId) ? colorId : this.players.length % 8,
      score: 0,
      isBot: false,
      isVip: firstHuman,
      connected: true,
      stats: this._freshStats()
    };
    this.players.push(player);

    if (type !== 'REJOIN') AudioFX.join();

    this.transport.sendToPlayer(playerId, {
      type: 'JOIN_OK',
      playerId,
      isVip: player.isVip,
      roomCode: this.roomCode
    });
    this.sendPrivateState(player);
    this._emitAndSync();
  }

  _pickFresh(pool, count) {
    let fresh = pool.filter((item) => !this.usedQuestionIds.has(item.id));
    if (fresh.length < count) {
      pool.forEach((item) => this.usedQuestionIds.delete(item.id));
      fresh = [...pool];
    }
    const picked = shuffle(fresh).slice(0, count);
    picked.forEach((item) => this.usedQuestionIds.add(item.id));
    return picked;
  }

  startGame() {
    if (this.players.length < 2) return;
    const cfg = LENGTH_MODES[this.lengthMode] || LENGTH_MODES.standard;
    this.players.forEach((p) => {
      p.score = 0;
      p.stats = this._freshStats();
    });
    this.plan = {
      act1: this._pickFresh(BAZAAR_PROMPTS, cfg.act1),
      act2: this._pickFresh(MIZAN_PROMPTS, cfg.act2),
      act3: this._pickFresh(CHRONICLE_PROMPTS, cfg.act3),
      act4: this._pickFresh(SHOWDOWN_PROMPTS, cfg.act4)
    };
    this._startAct(1);
  }

  playAgain() {
    this.startGame();
  }

  advanceNow() {
    if (this.phase === 'lobby') {
      if (this.players.length >= 2) this.startGame();
      return;
    }
    if (this._phaseTimer) {
      clearTimeout(this._phaseTimer);
      this._phaseTimer = null;
    }
    if (this._allDoneTimer) {
      clearTimeout(this._allDoneTimer);
      this._allDoneTimer = null;
    }

    switch (this.phase) {
      case 'act1_intro': this._beginAct1Round(0); break;
      case 'act1_write': this._beginAct1Vote(); break;
      case 'act1_vote': this._beginAct1Reveal(); break;
      case 'act1_reveal': this._nextAct1OrStandings(); break;
      case 'act2_intro': this._beginAct2Round(0); break;
      case 'act2_guess': this._beginAct2Wager(); break;
      case 'act2_wager': this._beginAct2Reveal(); break;
      case 'act2_reveal': this._nextAct2OrStandings(); break;
      case 'act3_intro': this._beginAct3Round(0); break;
      case 'act3_order': this._beginAct3Reveal(); break;
      case 'act3_reveal': this._nextAct3OrStandings(); break;
      case 'act4_intro': this._beginAct4Question(0); break;
      case 'act4_question': this._beginAct4Reveal(); break;
      case 'act4_reveal': this._nextAct4Question(); break;
      case 'act4_final_wager': this._beginAct4FinalQ(); break;
      case 'act4_final_q': this._beginAct4FinalReveal(); break;
      case 'act4_final_reveal': this._beginPodium(); break;
      case 'standings': this._startAct(this.actNum + 1); break;
      default: break;
    }
  }

  _startAct(actNum) {
    this.actNum = actNum;
    this.roundIndex = 0;
    this.phaseSerial++;
    AudioFX.actIntro();

    if (actNum === 1) {
      this.phase = 'act1_intro';
      this.totalRoundsInAct = this.plan.act1.length;
      this.roundData = null;
      this._setPhaseTimer(4200, () => this._beginAct1Round(0));
    } else if (actNum === 2) {
      this.phase = 'act2_intro';
      this.totalRoundsInAct = this.plan.act2.length;
      this.roundData = null;
      this._setPhaseTimer(4200, () => this._beginAct2Round(0));
    } else if (actNum === 3) {
      this.phase = 'act3_intro';
      this.totalRoundsInAct = this.plan.act3.length;
      this.roundData = null;
      this._setPhaseTimer(4200, () => this._beginAct3Round(0));
    } else if (actNum === 4) {
      this.phase = 'act4_intro';
      this.totalRoundsInAct = this.plan.act4.length;
      this.roundData = null;
      this._setPhaseTimer(4200, () => this._beginAct4Question(0));
    }
    this._emitAndSync();
  }

  _showStandings(nextActNum) {
    this.phase = 'standings';
    this.phaseSerial++;
    this.roundData = { nextActNum };
    this._setPhaseTimer(5500, () => this._startAct(nextActNum));
    this._emitAndSync();
  }

  // =========================================================================
  // ACT 1: THE BAZAAR OF TALES (Bluff & Spot True Islamic History)
  // =========================================================================
  _beginAct1Round(idx) {
    this.roundIndex = idx;
    this.phase = 'act1_write';
    this.phaseSerial++;
    const item = this.plan.act1[idx];
    this.roundData = {
      item,
      submissions: {}, // playerId -> text
      truthFinders: {}, // playerId -> true
      options: [],
      votes: {}, // playerId -> optionId
      reactions: {} // playerId -> optionId
    };
    this._setPhaseTimer(35000, () => this._beginAct1Vote());
    this._scheduleBots((bot) => {
      if (this.phase !== 'act1_write') return;
      const unusedDecoy = item.decoys.find(
        (d) => !Object.values(this.roundData.submissions).some((s) => isSimilarText(s, d))
      );
      const bluff = unusedDecoy ? unusedDecoy.replace(/\s*\(RA\)|\s*\(RH\)/g, '') : `Al-Mansur (${bot.name.slice(0, 4)})`;
      this._onSubmitBluff(bot, bluff);
    });
    this._emitAndSync();
  }

  _onSubmitBluff(player, rawText) {
    const text = String(rawText || '').trim().slice(0, 65);
    if (!text) {
      this.transport.sendToPlayer(player.id, { type: 'ACTION_ERR', text: 'Please type a convincing answer first!' });
      return;
    }
    const item = this.roundData.item;
    if (matchesTruth(text, item)) {
      if (!this.roundData.truthFinders[player.id]) {
        this.roundData.truthFinders[player.id] = true;
        player.score += 150;
        player.stats.truthFinds++;
        AudioFX.correct();
      }
      this.transport.sendToPlayer(player.id, {
        type: 'TRUTH_FOUND',
        bonus: 150,
        message: 'Spot-on! You knew the real answer (+150 Dinars). Now write a sneaky fake decoy to fool everyone else!'
      });
      this._emitAndSync();
      return;
    }

    // Check duplicate against another player's existing submission
    const dup = Object.entries(this.roundData.submissions).find(
      ([pid, val]) => pid !== player.id && isSimilarText(val, text)
    );
    if (dup) {
      this.transport.sendToPlayer(player.id, {
        type: 'ACTION_ERR',
        text: 'Someone already submitted something very similar! Try a different bluff.'
      });
      return;
    }

    this.roundData.submissions[player.id] = text;
    if (!player.isBot) AudioFX.lockIn();
    this.sendPrivateState(player);
    this._emitAndSync();

    if (this.players.every((p) => Boolean(this.roundData.submissions[p.id]))) {
      this._scheduleEarlyAdvance(1400, () => this._beginAct1Vote());
    }
  }

  _beginAct1Vote() {
    this.phase = 'act1_vote';
    this.phaseSerial++;
    const { item, submissions } = this.roundData;

    // Group matching submissions just in case, and fill up to at least 4 wrong options with curated decoys
    const wrongBuckets = [];
    for (const [pid, text] of Object.entries(submissions)) {
      const existing = wrongBuckets.find((b) => isSimilarText(b.text, text));
      if (existing) {
        existing.authorIds.push(pid);
      } else {
        wrongBuckets.push({
          id: `opt_p_${wrongBuckets.length}`,
          text,
          authorIds: [pid],
          isTruth: false,
          votes: [],
          reactions: 0
        });
      }
    }

    for (const decoy of item.decoys) {
      if (wrongBuckets.length >= 4) break;
      if (!wrongBuckets.some((b) => isSimilarText(b.text, decoy)) && !isSimilarText(decoy, item.answer)) {
        wrongBuckets.push({
          id: `opt_d_${wrongBuckets.length}`,
          text: decoy,
          authorIds: [],
          isTruth: false,
          votes: [],
          reactions: 0
        });
      }
    }

    const truthOpt = {
      id: 'opt_truth',
      text: item.answer,
      authorIds: [],
      isTruth: true,
      votes: [],
      reactions: 0
    };

    this.roundData.options = shuffle([...wrongBuckets, truthOpt]);
    this._setPhaseTimer(25000, () => this._beginAct1Reveal());
    this._scheduleBots((bot) => {
      if (this.phase !== 'act1_vote') return;
      const valid = this.roundData.options.filter((o) => !o.authorIds.includes(bot.id));
      if (valid.length) {
        const pick = valid[Math.floor(Math.random() * valid.length)];
        this._onSubmitVote(bot, pick.id);
      }
    });
    this._emitAndSync();
  }

  _onSubmitVote(player, optionId) {
    const opt = this.roundData.options.find((o) => o.id === optionId);
    if (!opt || opt.authorIds.includes(player.id)) return;
    this.roundData.votes[player.id] = optionId;
    if (!player.isBot) AudioFX.lockIn();
    this.sendPrivateState(player);
    this._emitAndSync();

    if (this.players.every((p) => Boolean(this.roundData.votes[p.id]))) {
      this._scheduleEarlyAdvance(1200, () => this._beginAct1Reveal());
    }
  }

  _beginAct1Reveal() {
    this.phase = 'act1_reveal';
    this.phaseSerial++;
    const { options, votes } = this.roundData;
    const roundDeltas = {};
    this.players.forEach((p) => { roundDeltas[p.id] = 0; });

    options.forEach((o) => { o.votes = []; });
    for (const [voterId, optId] of Object.entries(votes)) {
      const opt = options.find((o) => o.id === optId);
      if (!opt) continue;
      opt.votes.push(voterId);
      if (opt.isTruth) {
        const voter = this.players.find((p) => p.id === voterId);
        if (voter) {
          voter.score += 250;
          voter.stats.truthFinds++;
          roundDeltas[voter.id] += 250;
        }
      } else {
        opt.authorIds.forEach((aid) => {
          if (aid !== voterId) {
            const author = this.players.find((p) => p.id === aid);
            if (author) {
              author.score += 150;
              author.stats.bluffVictims++;
              roundDeltas[author.id] += 150;
            }
          }
        });
      }
    }

    this.roundData.roundDeltas = roundDeltas;
    const anyoneFooled = options.some((o) => !o.isTruth && o.authorIds.length > 0 && o.votes.length > 0);
    if (anyoneFooled) AudioFX.fooled(); else AudioFX.reveal();

    this._setPhaseTimer(12500, () => this._nextAct1OrStandings());
    this._emitAndSync();
  }

  _onReactBluff(player, optionId) {
    if (this.roundData.reactions[player.id]) return;
    const opt = this.roundData.options.find((o) => o.id === optionId && !o.isTruth && o.authorIds.length > 0);
    if (!opt || opt.authorIds.includes(player.id)) return;
    this.roundData.reactions[player.id] = optionId;
    opt.reactions++;
    opt.authorIds.forEach((aid) => {
      const author = this.players.find((p) => p.id === aid);
      if (author) {
        author.score += 50;
        this.roundData.roundDeltas[author.id] = (this.roundData.roundDeltas[author.id] || 0) + 50;
      }
    });
    AudioFX.tap();
    this.sendPrivateState(player);
    this._emitAndSync();
  }

  _nextAct1OrStandings() {
    if (this.roundIndex + 1 < this.plan.act1.length) {
      this._beginAct1Round(this.roundIndex + 1);
    } else {
      this._showStandings(2);
    }
  }

  // =========================================================================
  // ACT 2: THE SCALE OF MIZAN (Estimate & Wager)
  // =========================================================================
  _beginAct2Round(idx) {
    this.roundIndex = idx;
    this.phase = 'act2_guess';
    this.phaseSerial++;
    const item = this.plan.act2[idx];
    this.roundData = {
      item,
      guesses: {}, // playerId -> integer
      slots: [],
      wagers: {}, // playerId -> { chipASlot, chipBSlot }
      winningSlotId: null
    };
    this._setPhaseTimer(22000, () => this._beginAct2Wager());
    this._scheduleBots((bot) => {
      if (this.phase !== 'act2_guess') return;
      const spread = Math.max(2, Math.round(item.answer * 0.45));
      const offset = Math.floor((Math.random() - 0.38) * spread);
      const guess = Math.max(1, item.answer + offset);
      this._onSubmitGuess(bot, guess);
    });
    this._emitAndSync();
  }

  _onSubmitGuess(player, rawValue) {
    const num = Number(rawValue);
    if (!Number.isFinite(num) || num < 0 || num > 9999999) {
      this.transport.sendToPlayer(player.id, { type: 'ACTION_ERR', text: 'Enter a valid non-negative number.' });
      return;
    }
    this.roundData.guesses[player.id] = Math.round(num);
    if (!player.isBot) AudioFX.lockIn();
    this.sendPrivateState(player);
    this._emitAndSync();

    if (this.players.every((p) => Number.isFinite(this.roundData.guesses[p.id]))) {
      this._scheduleEarlyAdvance(1200, () => this._beginAct2Wager());
    }
  }

  _beginAct2Wager() {
    this.phase = 'act2_wager';
    this.phaseSerial++;
    const { item, guesses } = this.roundData;

    // Group unique numeric guesses
    const valueMap = new Map();
    for (const [pid, val] of Object.entries(guesses)) {
      if (!valueMap.has(val)) valueMap.set(val, []);
      valueMap.get(val).push(pid);
    }

    // If <= 2 players or < 3 unique guesses, add a House Scholar estimate for variety
    if (valueMap.size < 3) {
      const anchor1 = Math.max(1, Math.round(item.answer * 0.72));
      if (!valueMap.has(anchor1)) valueMap.set(anchor1, ['house_scholar']);
      if (valueMap.size < 3) {
        const anchor2 = Math.max(2, Math.round(item.answer * 1.18));
        if (!valueMap.has(anchor2)) valueMap.set(anchor2, ['house_scholar']);
      }
    }

    const sortedVals = [...valueMap.keys()].sort((a, b) => a - b);
    const n = sortedVals.length;
    const guessSlots = sortedVals.map((val, idx) => {
      const distFromEdge = Math.min(idx, n - 1 - idx);
      let multiplier = 2;
      if (n <= 2) multiplier = 3;
      else if (n === 3) multiplier = distFromEdge === 0 ? 3 : 2;
      else if (n === 4) multiplier = distFromEdge === 0 ? 4 : 2;
      else multiplier = distFromEdge === 0 ? 4 : distFromEdge === 1 ? 3 : 2;

      return {
        id: `slot_${idx}`,
        isTooHigh: false,
        value: val,
        multiplier,
        authorIds: valueMap.get(val)
      };
    });

    const tooHighSlot = {
      id: 'slot_high',
      isTooHigh: true,
      value: null,
      multiplier: 5,
      authorIds: []
    };

    this.roundData.slots = [tooHighSlot, ...guessSlots];
    this._setPhaseTimer(22000, () => this._beginAct2Reveal());
    this._scheduleBots((bot) => {
      if (this.phase !== 'act2_wager') return;
      const choices = this.roundData.slots;
      const a = choices[Math.floor(Math.random() * choices.length)].id;
      const b = choices[Math.floor(Math.random() * choices.length)].id;
      this._onSubmitWager(bot, a, b);
    });
    this._emitAndSync();
  }

  _onSubmitWager(player, chipASlot, chipBSlot) {
    const validIds = new Set(this.roundData.slots.map((s) => s.id));
    if (!validIds.has(chipASlot) || !validIds.has(chipBSlot)) return;
    this.roundData.wagers[player.id] = { chipASlot, chipBSlot };
    if (!player.isBot) AudioFX.lockIn();
    this.sendPrivateState(player);
    this._emitAndSync();

    if (this.players.every((p) => Boolean(this.roundData.wagers[p.id]))) {
      this._scheduleEarlyAdvance(1200, () => this._beginAct2Reveal());
    }
  }

  _beginAct2Reveal() {
    this.phase = 'act2_reveal';
    this.phaseSerial++;
    const { item, slots, wagers } = this.roundData;
    const roundDeltas = {};
    this.players.forEach((p) => { roundDeltas[p.id] = 0; });

    // Closest without going over; if all guesses > answer, ALL TOO HIGH wins!
    const validUnder = slots.filter((s) => !s.isTooHigh && s.value <= item.answer);
    const winningSlot = validUnder.length
      ? validUnder[validUnder.length - 1]
      : slots.find((s) => s.isTooHigh);

    this.roundData.winningSlotId = winningSlot.id;

    // Author bonus
    winningSlot.authorIds.forEach((aid) => {
      const p = this.players.find((pl) => pl.id === aid);
      if (p) {
        p.score += 150;
        p.stats.mizanClose++;
        roundDeltas[p.id] += 150;
      }
    });

    // Chip payouts (house-funded chips: 100 and 200)
    for (const [pid, bet] of Object.entries(wagers)) {
      const p = this.players.find((pl) => pl.id === pid);
      if (!p) continue;
      let won = 0;
      if (bet.chipASlot === winningSlot.id) won += 100 * winningSlot.multiplier;
      if (bet.chipBSlot === winningSlot.id) won += 200 * winningSlot.multiplier;
      if (won > 0) {
        p.score += won;
        p.stats.mizanWins++;
        roundDeltas[p.id] += won;
      }
    }

    this.roundData.roundDeltas = roundDeltas;
    AudioFX.reveal();
    this._setPhaseTimer(10500, () => this._nextAct2OrStandings());
    this._emitAndSync();
  }

  _nextAct2OrStandings() {
    if (this.roundIndex + 1 < this.plan.act2.length) {
      this._beginAct2Round(this.roundIndex + 1);
    } else {
      this._showStandings(3);
    }
  }

  // =========================================================================
  // ACT 3: THE CARAVAN CHRONICLE (Order 4 Items)
  // =========================================================================
  _beginAct3Round(idx) {
    this.roundIndex = idx;
    this.phase = 'act3_order';
    this.phaseSerial++;
    const item = this.plan.act3[idx];

    // Ensure shuffled presentation is never already [0, 1, 2, 3]
    let presentation = shuffle([0, 1, 2, 3]);
    if (presentation.every((v, i) => v === i)) {
      [presentation[0], presentation[1]] = [presentation[1], presentation[0]];
    }

    this.roundData = {
      item,
      presentation, // array of original item indices shown on phone [0..3]
      orders: {}, // playerId -> { seq: [origIndex...], submittedAt }
      fastestPerfectId: null
    };
    this._setPhaseTimer(32000, () => this._beginAct3Reveal());
    this._scheduleBots((bot) => {
      if (this.phase !== 'act3_order') return;
      const perfect = Math.random() < 0.45;
      const seq = perfect ? [0, 1, 2, 3] : shuffle([0, 1, 2, 3]);
      this._onSubmitOrder(bot, seq);
    });
    this._emitAndSync();
  }

  _onSubmitOrder(player, orderSeq) {
    if (!Array.isArray(orderSeq) || orderSeq.length !== 4) return;
    const valid = new Set([0, 1, 2, 3]);
    if (orderSeq.some((x) => !valid.has(x)) || new Set(orderSeq).size !== 4) return;
    this.roundData.orders[player.id] = { seq: orderSeq, submittedAt: Date.now() };
    if (!player.isBot) AudioFX.lockIn();
    this.sendPrivateState(player);
    this._emitAndSync();

    if (this.players.every((p) => Boolean(this.roundData.orders[p.id]))) {
      this._scheduleEarlyAdvance(1200, () => this._beginAct3Reveal());
    }
  }

  _beginAct3Reveal() {
    this.phase = 'act3_reveal';
    this.phaseSerial++;
    const { orders } = this.roundData;
    const roundDeltas = {};
    this.players.forEach((p) => { roundDeltas[p.id] = 0; });

    let fastestPerfect = null;
    for (const [pid, sub] of Object.entries(orders)) {
      const p = this.players.find((pl) => pl.id === pid);
      if (!p) continue;
      let exact = 0;
      for (let i = 0; i < 4; i++) {
        if (sub.seq[i] === i) exact++;
      }
      p.stats.chronicleExact += exact;
      let pts = exact * 100;
      if (exact === 4) {
        pts += 150;
        p.stats.chroniclePerfect++;
        if (!fastestPerfect || sub.submittedAt < fastestPerfect.submittedAt) {
          fastestPerfect = { pid, submittedAt: sub.submittedAt };
        }
      }
      p.score += pts;
      roundDeltas[p.id] += pts;
    }

    if (fastestPerfect) {
      const winner = this.players.find((p) => p.id === fastestPerfect.pid);
      if (winner) {
        winner.score += 100;
        roundDeltas[winner.id] += 100;
        this.roundData.fastestPerfectId = winner.id;
      }
    }

    this.roundData.roundDeltas = roundDeltas;
    AudioFX.reveal();
    this._setPhaseTimer(10500, () => this._nextAct3OrStandings());
    this._emitAndSync();
  }

  _nextAct3OrStandings() {
    if (this.roundIndex + 1 < this.plan.act3.length) {
      this._beginAct3Round(this.roundIndex + 1);
    } else {
      this._showStandings(4);
    }
  }

  // =========================================================================
  // ACT 4: THE GRAND MAJLIS SHOWDOWN + GOLDEN LANTERN FINALE
  // =========================================================================
  _beginAct4Question(idx) {
    if (idx >= this.plan.act4.length - 1) {
      this._beginAct4FinalWager();
      return;
    }
    this.roundIndex = idx;
    this.phase = 'act4_question';
    this.phaseSerial++;
    const item = this.plan.act4[idx];
    this.roundData = {
      item,
      choices: {} // playerId -> { optionIndex, riskMode: 'safe' | 'bold' }
    };
    this._setPhaseTimer(18000, () => this._beginAct4Reveal());
    this._scheduleBots((bot) => {
      if (this.phase !== 'act4_question') return;
      const right = Math.random() < 0.6;
      const optionIndex = right ? item.correctIndex : (item.correctIndex + 1 + Math.floor(Math.random() * 3)) % 4;
      const riskMode = Math.random() < 0.4 ? 'bold' : 'safe';
      this._onSubmitChoice(bot, optionIndex, riskMode);
    });
    this._emitAndSync();
  }

  _onSubmitChoice(player, optionIndex, riskMode = 'safe') {
    if (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex > 3) return;
    if (this.roundData.choices[player.id]) return;
    const mode = riskMode === 'bold' ? 'bold' : 'safe';
    this.roundData.choices[player.id] = { optionIndex, riskMode: mode };
    if (!player.isBot) AudioFX.lockIn();
    this.sendPrivateState(player);
    this._emitAndSync();

    if (this.players.every((p) => Boolean(this.roundData.choices[p.id]))) {
      const nextFn = this.phase === 'act4_final_q'
        ? () => this._beginAct4FinalReveal()
        : () => this._beginAct4Reveal();
      this._scheduleEarlyAdvance(1100, nextFn);
    }
  }

  _beginAct4Reveal() {
    this.phase = 'act4_reveal';
    this.phaseSerial++;
    const { item, choices } = this.roundData;
    const roundDeltas = {};
    this.players.forEach((p) => { roundDeltas[p.id] = 0; });

    this.players.forEach((p) => {
      const ch = choices[p.id];
      if (!ch) {
        p.stats.streak = 0;
        return;
      }
      const isBold = ch.riskMode === 'bold';
      if (isBold) p.stats.boldAttempted++;

      if (ch.optionIndex === item.correctIndex) {
        p.stats.streak++;
        if (p.stats.streak > p.stats.bestStreak) p.stats.bestStreak = p.stats.streak;
        if (isBold) p.stats.boldWon++;
        let pts = isBold ? 400 : 200;
        if (p.stats.streak >= 2) pts += 100; // Crescent Hot Streak
        p.score += pts;
        roundDeltas[p.id] += pts;
      } else {
        p.stats.streak = 0;
        if (isBold) {
          const penalty = Math.min(p.score, 100);
          p.score -= penalty;
          roundDeltas[p.id] -= penalty;
        }
      }
    });

    this.roundData.roundDeltas = roundDeltas;
    const anyRight = Object.values(choices).some((c) => c.optionIndex === item.correctIndex);
    if (anyRight) AudioFX.correct(); else AudioFX.wrong();

    this._setPhaseTimer(6200, () => this._nextAct4Question());
    this._emitAndSync();
  }

  _nextAct4Question() {
    this._beginAct4Question(this.roundIndex + 1);
  }

  _beginAct4FinalWager() {
    this.roundIndex = this.plan.act4.length - 1;
    this.phase = 'act4_final_wager';
    this.phaseSerial++;
    const item = this.plan.act4[this.roundIndex];
    this.roundData = {
      item,
      finalWagers: {}, // playerId -> amount
      choices: {}
    };
    this._setPhaseTimer(15000, () => this._beginAct4FinalQ());
    this._scheduleBots((bot) => {
      if (this.phase !== 'act4_final_wager') return;
      const cap = this.getFinalWagerMax(bot);
      const steps = [0, Math.round(cap * 0.25), Math.round(cap * 0.5), cap];
      this._onSubmitFinalWager(bot, steps[Math.floor(Math.random() * steps.length)]);
    });
    this._emitAndSync();
  }

  getFinalWagerMax(player) {
    return Math.max(500, Math.floor(player.score * 0.6));
  }

  _onSubmitFinalWager(player, amount) {
    const maxWager = this.getFinalWagerMax(player);
    const val = Math.max(0, Math.min(maxWager, Math.round(Number(amount) || 0)));
    this.roundData.finalWagers[player.id] = val;
    if (!player.isBot) AudioFX.lockIn();
    this.sendPrivateState(player);
    this._emitAndSync();

    if (this.players.every((p) => Number.isFinite(this.roundData.finalWagers[p.id]))) {
      this._scheduleEarlyAdvance(1200, () => this._beginAct4FinalQ());
    }
  }

  _beginAct4FinalQ() {
    this.phase = 'act4_final_q';
    this.phaseSerial++;
    // Default unsubmitted wagers to 250 or cap
    this.players.forEach((p) => {
      if (!Number.isFinite(this.roundData.finalWagers[p.id])) {
        this.roundData.finalWagers[p.id] = Math.min(250, this.getFinalWagerMax(p));
      }
    });
    this._setPhaseTimer(20000, () => this._beginAct4FinalReveal());
    this._scheduleBots((bot) => {
      if (this.phase !== 'act4_final_q') return;
      const right = Math.random() < 0.62;
      const optionIndex = right
        ? this.roundData.item.correctIndex
        : (this.roundData.item.correctIndex + 1) % 4;
      this._onSubmitChoice(bot, optionIndex, 'safe');
    });
    this._emitAndSync();
  }

  _beginAct4FinalReveal() {
    this.phase = 'act4_final_reveal';
    this.phaseSerial++;
    const { item, finalWagers, choices } = this.roundData;
    const roundDeltas = {};
    this.players.forEach((p) => {
      const wager = finalWagers[p.id] || 0;
      const ch = choices[p.id];
      if (ch && ch.optionIndex === item.correctIndex) {
        p.score += wager;
        roundDeltas[p.id] = wager;
      } else {
        const loss = Math.min(p.score, wager);
        p.score -= loss;
        roundDeltas[p.id] = -loss;
      }
    });
    this.roundData.roundDeltas = roundDeltas;
    AudioFX.reveal();
    this._setPhaseTimer(7500, () => this._beginPodium());
    this._emitAndSync();
  }

  _beginPodium() {
    this.phase = 'podium';
    this.phaseSerial++;
    this._setPhaseTimer(0, null);
    this.roundData = {
      awards: this._computeAwards()
    };
    AudioFX.victory();
    this._emitAndSync();
  }

  _computeAwards() {
    const byStat = (fn) => [...this.players].sort((a, b) => fn(b) - fn(a))[0];
    const bluffMaster = byStat((p) => p.stats.bluffVictims);
    const mizanSharp = byStat((p) => p.stats.mizanWins + p.stats.mizanClose * 2);
    const chronKeeper = byStat((p) => p.stats.chronicleExact + p.stats.chroniclePerfect * 3);
    const boldStrat = byStat((p) => p.stats.boldWon * 3 + p.stats.bestStreak);

    return [
      {
        title: 'Master of Bluff',
        winnerName: bluffMaster?.name || '—',
        stat: bluffMaster?.stats.bluffVictims
          ? `Fooled ${bluffMaster.stats.bluffVictims} player${bluffMaster.stats.bluffVictims === 1 ? '' : 's'}`
          : 'Smooth storyteller'
      },
      {
        title: 'Sharpest Estimator',
        winnerName: mizanSharp?.name || '—',
        stat: `${mizanSharp?.stats.mizanWins || 0} winning wagers`
      },
      {
        title: 'Chronicle Keeper',
        winnerName: chronKeeper?.name || '—',
        stat: `${chronKeeper?.stats.chronicleExact || 0} exact timeline slots`
      },
      {
        title: 'Boldest Strategist',
        winnerName: boldStrat?.name || '—',
        stat: `Best streak: ${boldStrat?.stats.bestStreak || 0}`
      }
    ];
  }

  // =========================================================================
  // SNAPSHOT BUILDING & NETWORK SYNC
  // =========================================================================
  getPublicSnapshot() {
    const base = {
      type: 'STATE_SYNC',
      roomCode: this.roomCode,
      phase: this.phase,
      phaseId: this.phaseId,
      lengthMode: this.lengthMode,
      actNum: this.actNum,
      roundIndex: this.roundIndex,
      totalRoundsInAct: this.totalRoundsInAct,
      remainingMs: this.remainingMs,
      durationMs: this.phaseDurationMs,
      players: this.players.map((p) => ({
        id: p.id,
        name: p.name,
        avatarId: p.avatarId,
        colorId: p.colorId,
        score: p.score,
        isBot: p.isBot,
        isVip: p.isVip,
        connected: p.connected,
        streak: p.stats.streak
      }))
    };

    const rd = this.roundData;
    if (!rd) return base;

    if (this.phase === 'standings') {
      base.nextActNum = rd.nextActNum;
    } else if (this.phase === 'podium') {
      base.awards = rd.awards;
    } else if (this.phase.startsWith('act1_')) {
      base.prompt = rd.item.prompt;
      base.category = rd.item.category;
      base.readyIds = this.phase === 'act1_write'
        ? Object.keys(rd.submissions)
        : Object.keys(rd.votes);
      if (this.phase === 'act1_vote') {
        base.options = rd.options.map((o) => ({ id: o.id, text: o.text }));
      } else if (this.phase === 'act1_reveal') {
        base.options = rd.options;
        base.explanation = rd.item.explanation;
        base.roundDeltas = rd.roundDeltas;
      }
    } else if (this.phase.startsWith('act2_')) {
      base.prompt = rd.item.prompt;
      base.category = rd.item.category;
      base.unit = rd.item.unit;
      base.readyIds = this.phase === 'act2_guess'
        ? Object.keys(rd.guesses)
        : Object.keys(rd.wagers);
      if (this.phase === 'act2_wager') {
        base.slots = rd.slots;
        base.wagers = rd.wagers;
      } else if (this.phase === 'act2_reveal') {
        base.slots = rd.slots;
        base.wagers = rd.wagers;
        base.answer = rd.item.answer;
        base.winningSlotId = rd.winningSlotId;
        base.explanation = rd.item.explanation;
        base.roundDeltas = rd.roundDeltas;
      }
    } else if (this.phase.startsWith('act3_')) {
      base.prompt = rd.item.prompt;
      base.category = rd.item.category;
      base.directionLabel = rd.item.directionLabel;
      base.readyIds = Object.keys(rd.orders);
      if (this.phase === 'act3_order') {
        base.presentedItems = rd.presentation.map((origIdx) => ({
          origIdx,
          text: rd.item.items[origIdx].text
        }));
      } else if (this.phase === 'act3_reveal') {
        base.trueItems = rd.item.items;
        base.explanation = rd.item.explanation;
        base.fastestPerfectId = rd.fastestPerfectId;
        base.roundDeltas = rd.roundDeltas;
      }
    } else if (this.phase.startsWith('act4_')) {
      base.category = rd.item.category;
      if (this.phase === 'act4_final_wager') {
        base.readyIds = Object.keys(rd.finalWagers);
      } else {
        base.question = rd.item.question;
        base.options = rd.item.options;
        base.readyIds = Object.keys(rd.choices);
        if (this.phase === 'act4_reveal' || this.phase === 'act4_final_reveal') {
          base.correctIndex = rd.item.correctIndex;
          base.explanation = rd.item.explanation;
          base.roundDeltas = rd.roundDeltas;
          base.choices = rd.choices;
        }
      }
    }

    return base;
  }

  sendPrivateState(player) {
    if (!player || player.isBot) return;
    const rd = this.roundData;
    const priv = {
      type: 'PRIVATE_STATE',
      phaseId: this.phaseId,
      isVip: player.isVip,
      score: player.score
    };

    if (this.phase === 'act1_write' && rd) {
      priv.submittedText = rd.submissions[player.id] || null;
      priv.foundTruth = Boolean(rd.truthFinders[player.id]);
    } else if (this.phase === 'act1_vote' && rd) {
      priv.votedOptionId = rd.votes[player.id] || null;
      priv.ownOptionIds = rd.options.filter((o) => o.authorIds.includes(player.id)).map((o) => o.id);
    } else if (this.phase === 'act1_reveal' && rd) {
      priv.reactedOptionId = rd.reactions[player.id] || null;
      priv.ownOptionIds = rd.options.filter((o) => o.authorIds.includes(player.id)).map((o) => o.id);
      priv.delta = rd.roundDeltas?.[player.id] || 0;
    } else if (this.phase === 'act2_guess' && rd) {
      priv.guess = rd.guesses[player.id] ?? null;
    } else if (this.phase === 'act2_wager' && rd) {
      priv.wager = rd.wagers[player.id] || null;
    } else if (this.phase === 'act3_order' && rd) {
      priv.order = rd.orders[player.id]?.seq || null;
    } else if ((this.phase === 'act4_question' || this.phase === 'act4_final_q') && rd) {
      priv.choice = rd.choices[player.id] || null;
      if (this.phase === 'act4_final_q') {
        priv.finalWager = rd.finalWagers[player.id] || 0;
      }
    } else if (this.phase === 'act4_final_wager' && rd) {
      priv.maxWager = this.getFinalWagerMax(player);
      priv.finalWager = rd.finalWagers[player.id] ?? null;
    } else if ((this.phase === 'act4_reveal' || this.phase === 'act4_final_reveal' || this.phase === 'act2_reveal' || this.phase === 'act3_reveal') && rd) {
      priv.delta = rd.roundDeltas?.[player.id] || 0;
    }

    this.transport.sendToPlayer(player.id, priv);
  }

  broadcastSync() {
    const snap = this.getPublicSnapshot();
    this.transport.broadcast(snap);
    this.players.forEach((p) => {
      if (!p.isBot && p.connected) this.sendPrivateState(p);
    });
  }

  _emitAndSync() {
    const snap = this.getPublicSnapshot();
    if (this.onStateChange) this.onStateChange(snap);
    this.broadcastSync();
  }
}
