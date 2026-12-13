// TV Host Renderer for MAJLIS! (16:9 Living Room Display)
import { renderAvatarBadge, getPlayerColor } from './avatars.js';
import { AudioFX } from './audio.js';
import { HostTransport, generateRoomCode } from './net.js';
import { GameEngine, LENGTH_MODES } from './engine.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getBaseUrls() {
  const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  if (!isHttp || !window.location.host) {
    return {
      fullBase: 'https://hafhaq.github.io/majlis/',
      shortHost: 'hafhaq.github.io/majlis'
    };
  }
  const path = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '');
  const fullBase = `${window.location.origin}${path}/`;
  const shortHost = `${window.location.host}${path}`.replace(/\/+$/, '');
  return { fullBase, shortHost };
}

function buildQrSvg(url) {
  try {
    if (typeof window.qrcode !== 'function') return '';
    const qr = window.qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    return qr.createSvgTag({ cellSize: 6, margin: 2 });
  } catch (_) {
    return '';
  }
}

export class TVController {
  constructor(rootEl, onBackToLanding) {
    this.root = rootEl;
    this.onBackToLanding = onBackToLanding;
    this.roomCode = generateRoomCode();
    this.netStatus = 'connecting';
    this.brokerIndex = 0;
    this.state = null;
    this.lastPhaseId = '';
    this.deadlineMs = 0;
    this.durationMs = 0;
    this.lastTickSec = -1;
    this.confettiDoneForPhase = '';

    this.transport = new HostTransport(
      this.roomCode,
      (msg) => this.engine.handleClientMessage(msg),
      (status, bIdx) => {
        this.netStatus = status;
        this.brokerIndex = bIdx;
        this._patchHudStatus();
      }
    );

    this.engine = new GameEngine({
      roomCode: this.roomCode,
      transport: this.transport,
      onStateChange: (snap) => this._onState(snap)
    });

    this._onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        AudioFX.unlock();
        if (this.state?.phase === 'podium') {
          this.engine.playAgain();
        } else {
          this.engine.advanceNow();
        }
      } else if (e.key === 'f' || e.key === 'F') {
        this.toggleFullscreen();
      } else if (e.key === 'm' || e.key === 'M') {
        AudioFX.toggleMute();
        this._patchMuteButton();
      }
    };

    this._onBeforeUnload = (e) => {
      if (this.state && this.state.phase !== 'lobby' && this.state.phase !== 'podium') {
        e.preventDefault();
        e.returnValue = '';
      }
    };
  }

  async mount() {
    document.body.className = 'mode-tv';
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('beforeunload', this._onBeforeUnload);

    this._onState(this.engine.getPublicSnapshot());
    this.engine.startHeartbeat();
    await this.transport.connect();
    this.engine.broadcastSync();
    this._startTimerLoop();
  }

  destroy() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('beforeunload', this._onBeforeUnload);
    if (this._timerLoop) clearInterval(this._timerLoop);
    this.engine.destroy();
    this.transport.destroy();
  }

  toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    } catch (_) {}
  }

  _startTimerLoop() {
    if (this._timerLoop) clearInterval(this._timerLoop);
    this._timerLoop = setInterval(() => {
      const fill = document.getElementById('tv-timer-fill');
      const num = document.getElementById('tv-timer-num');
      if (!fill || !num || !this.deadlineMs || !this.durationMs) return;
      const rem = Math.max(0, this.deadlineMs - Date.now());
      const pct = Math.max(0, Math.min(100, (rem / this.durationMs) * 100));
      const sec = Math.ceil(rem / 1000);
      fill.style.width = `${pct.toFixed(1)}%`;
      fill.classList.toggle('urgent', sec <= 5 && sec > 0);
      num.textContent = `${sec}s`;

      if (sec <= 5 && sec > 0 && sec !== this.lastTickSec) {
        this.lastTickSec = sec;
        AudioFX.tick(sec <= 2);
      }
    }, 100);
  }

  _onState(snap) {
    this.state = snap;
    this.deadlineMs = snap.remainingMs > 0 ? Date.now() + snap.remainingMs : 0;
    this.durationMs = snap.durationMs || 0;
    if (snap.phaseId !== this.lastPhaseId) {
      this.lastPhaseId = snap.phaseId;
      this.lastTickSec = -1;
    }
    this.render();
  }

  _patchHudStatus() {
    const dot = document.getElementById('tv-net-dot');
    const lbl = document.getElementById('tv-net-label');
    if (dot) dot.className = `conn-dot conn-${this.netStatus}`;
    if (lbl) {
      lbl.textContent =
        this.netStatus === 'connected'
          ? 'Live Relay Ready'
          : this.netStatus === 'error'
          ? 'Connection Error — Check Network'
          : 'Connecting Relay…';
    }
  }

  _patchMuteButton() {
    const btn = document.getElementById('tv-mute-btn');
    if (btn) btn.textContent = AudioFX.muted ? 'Unmute' : 'Mute';
  }

  _spawnConfetti() {
    const layer = document.getElementById('confetti-layer');
    if (!layer) return;
    layer.innerHTML = '';
    const colors = ['#F2C96B', '#D9A441', '#2EB8A7', '#F7F0E2', '#E56B52'];
    for (let i = 0; i < 64; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = `${Math.random() * 100}%`;
      el.style.background = colors[i % colors.length];
      el.style.animationDuration = `${2.4 + Math.random() * 2.2}s`;
      el.style.animationDelay = `${Math.random() * 0.8}s`;
      layer.appendChild(el);
    }
    setTimeout(() => {
      if (layer) layer.innerHTML = '';
    }, 5500);
  }

  _actLabel(s) {
    if (s.phase === 'lobby') return 'Lobby · Gathering';
    if (s.phase === 'podium') return 'Grand Ceremony';
    if (s.phase === 'standings') return `After Act ${s.actNum}`;
    const names = {
      1: 'Act I · Bazaar of Tales',
      2: 'Act II · Scale of Mizan',
      3: 'Act III · Caravan Chronicle',
      4: 'Act IV · Grand Showdown'
    };
    const roundStr = s.totalRoundsInAct ? ` (${s.roundIndex + 1}/${s.totalRoundsInAct})` : '';
    return `${names[s.actNum] || 'Majlis'}${roundStr}`;
  }

  render() {
    const s = this.state;
    if (!s) return;
    const { fullBase, shortHost } = getBaseUrls();
    const joinUrl = `${fullBase}?room=${this.roomCode}${this.brokerIndex === 1 ? '&b=1' : ''}`;

    const showSkip = s.phase !== 'lobby' && s.phase !== 'podium';
    const hudHtml = `
      <header class="tv-hud">
        <div class="tv-hud-brand">
          <span class="tv-hud-arabic" aria-hidden="true">مجلس</span>
          <span class="tv-hud-title">MAJLIS!</span>
          <span class="tv-hud-act">${esc(this._actLabel(s))}</span>
        </div>
        <div class="tv-hud-join">
          <span>Join: ${esc(shortHost)}</span>
          <span>·</span>
          <span>Code: <strong>${esc(this.roomCode)}</strong></span>
        </div>
        <div class="tv-hud-controls">
          ${showSkip ? `<button class="btn-icon" id="tv-next-btn" title="Advance phase (Space)">Next →</button>` : ''}
          <button class="btn-icon" id="tv-mute-btn" title="Mute audio (M)">${AudioFX.muted ? 'Unmute' : 'Mute'}</button>
          <button class="btn-icon" id="tv-fs-btn" title="Toggle fullscreen (F)">Fullscreen</button>
          ${s.phase === 'lobby' ? `<button class="btn-icon" id="tv-exit-btn">Exit</button>` : ''}
        </div>
      </header>
    `;

    let stageHtml = '';
    if (s.phase === 'lobby') stageHtml = this._renderLobby(s, joinUrl, shortHost);
    else if (s.phase.endsWith('_intro')) stageHtml = this._renderActIntro(s);
    else if (s.phase === 'act1_write') stageHtml = this._renderAct1Write(s);
    else if (s.phase === 'act1_vote') stageHtml = this._renderAct1Vote(s);
    else if (s.phase === 'act1_reveal') stageHtml = this._renderAct1Reveal(s);
    else if (s.phase === 'act2_guess') stageHtml = this._renderAct2Guess(s);
    else if (s.phase === 'act2_wager' || s.phase === 'act2_reveal') stageHtml = this._renderAct2Scale(s);
    else if (s.phase === 'act3_order') stageHtml = this._renderAct3Order(s);
    else if (s.phase === 'act3_reveal') stageHtml = this._renderAct3Reveal(s);
    else if (s.phase === 'act4_question' || s.phase === 'act4_reveal' || s.phase === 'act4_final_q' || s.phase === 'act4_final_reveal') {
      stageHtml = this._renderAct4(s);
    } else if (s.phase === 'act4_final_wager') stageHtml = this._renderAct4FinalWager(s);
    else if (s.phase === 'standings') stageHtml = this._renderStandings(s);
    else if (s.phase === 'podium') stageHtml = this._renderPodium(s);

    this.root.innerHTML = `<div class="tv-shell">${hudHtml}<main class="tv-stage">${stageHtml}</main></div>`;
    this._bindEvents();

    if (s.phase === 'podium' && this.confettiDoneForPhase !== s.phaseId) {
      this.confettiDoneForPhase = s.phaseId;
      this._spawnConfetti();
    }
  }

  _bindEvents() {
    document.getElementById('tv-next-btn')?.addEventListener('click', () => {
      AudioFX.unlock();
      this.engine.advanceNow();
    });
    document.getElementById('tv-mute-btn')?.addEventListener('click', () => {
      AudioFX.toggleMute();
      this._patchMuteButton();
    });
    document.getElementById('tv-fs-btn')?.addEventListener('click', () => this.toggleFullscreen());
    document.getElementById('tv-exit-btn')?.addEventListener('click', () => {
      this.destroy();
      this.onBackToLanding();
    });
    document.getElementById('tv-start-btn')?.addEventListener('click', () => {
      AudioFX.unlock();
      this.engine.startGame();
    });
    document.getElementById('tv-add-bot-btn')?.addEventListener('click', () => {
      AudioFX.unlock();
      this.engine.addBot();
    });
    document.getElementById('tv-play-again-btn')?.addEventListener('click', () => {
      AudioFX.unlock();
      this.engine.playAgain();
    });
    document.querySelectorAll('[data-length-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.engine.setLengthMode(btn.getAttribute('data-length-mode'));
      });
    });
    document.querySelectorAll('[data-remove-player]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.engine.removePlayer(btn.getAttribute('data-remove-player'));
      });
    });
  }

  _timerBar(s) {
    if (!s.durationMs) return '';
    const sec = Math.ceil(s.remainingMs / 1000);
    const pct = Math.max(0, Math.min(100, (s.remainingMs / s.durationMs) * 100));
    return `
      <div class="tv-timer-wrap">
        <div class="tv-timer-track"><div id="tv-timer-fill" class="tv-timer-fill ${sec <= 5 ? 'urgent' : ''}" style="width:${pct.toFixed(1)}%"></div></div>
        <div id="tv-timer-num" class="tv-timer-num">${sec}s</div>
      </div>
    `;
  }

  _playerStrip(s) {
    const readySet = new Set(s.readyIds || []);
    return `
      <div class="tv-status-strip">
        ${s.players.map((p) => {
          const isReady = readySet.has(p.id);
          const delta = s.roundDeltas ? s.roundDeltas[p.id] : null;
          const deltaBadge = typeof delta === 'number' && delta !== 0
            ? `<span style="color:${delta > 0 ? '#6EE7B7' : '#FCA5A5'};font-family:var(--font-mono);">${delta > 0 ? '+' : ''}${delta}</span>`
            : '';
          return `
            <div class="tv-player-chip ${isReady ? 'ready' : ''}">
              ${renderAvatarBadge(p, 'sm')}
              <span>${esc(p.name)}</span>
              <span class="tv-player-chip-score">${p.score}</span>
              ${deltaBadge}
              ${isReady ? '<span style="color:#6EE7B7;">✓</span>' : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  _renderLobby(s, joinUrl, shortHost) {
    const qrSvg = buildQrSvg(joinUrl);
    const seats = [];
    for (let i = 0; i < 8; i++) {
      const p = s.players[i];
      if (p) {
        const col = getPlayerColor(p.colorId);
        seats.push(`
          <div class="tv-seat-card tv-seat-filled anim-pop" style="--p-color:${col.hex};">
            <button class="tv-seat-remove" data-remove-player="${esc(p.id)}" title="Remove ${esc(p.name)}">×</button>
            ${renderAvatarBadge(p, 'lg')}
            <div class="tv-seat-name">${esc(p.name)}</div>
            ${p.isVip ? '<span class="tv-seat-tag">VIP Host</span>' : p.isBot ? '<span class="tv-seat-tag">Bot Guest</span>' : '<span class="tv-seat-tag">Ready</span>'}
          </div>
        `);
      } else {
        seats.push(`<div class="tv-seat-card tv-seat-empty">Seat ${i + 1}<br/>Open</div>`);
      }
    }

    const botCount = s.players.filter((p) => p.isBot).length;
    const canStart = s.players.length >= 2;

    return `
      <div class="tv-lobby">
        <section class="brass-frame tv-join-panel">
          <div>
            <div class="tv-join-kicker">Join on Phone or Tablet</div>
            <div class="tv-short-url">${esc(shortHost)}</div>
          </div>
          <div class="tv-code-box">
            <div class="tv-code-label">Room Code</div>
            <div class="tv-code-value">${esc(this.roomCode)}</div>
          </div>
          <div class="tv-qr-card" aria-label="QR Code to join room ${esc(this.roomCode)}">
            ${qrSvg}
          </div>
          <div class="tv-net-status">
            <span id="tv-net-dot" class="conn-dot conn-${this.netStatus}"></span>
            <span id="tv-net-label">${this.netStatus === 'connected' ? 'Live Relay Ready' : 'Connecting Relay…'}</span>
          </div>
        </section>

        <section class="brass-frame tv-roster-panel">
          <div class="tv-roster-head">
            <h1 class="tv-roster-title">THE MAJLIS (${s.players.length}/8)</h1>
            <div class="tv-length-pills" role="group" aria-label="Game Length">
              ${Object.entries(LENGTH_MODES).map(([k, v]) => `
                <button class="tv-length-pill ${s.lengthMode === k ? 'active' : ''}" data-length-mode="${k}">${esc(v.label)}</button>
              `).join('')}
            </div>
          </div>

          <div class="tv-player-grid">${seats.join('')}</div>

          <div class="tv-roster-footer">
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
              <button class="btn btn-outline" id="tv-add-bot-btn" style="padding:10px 16px;" ${botCount >= 3 || s.players.length >= 8 ? 'disabled' : ''}>
                + Add Bot (${botCount}/3)
              </button>
              <span style="color:var(--text-muted);font-size:0.9rem;">
                ${canStart ? 'Everyone in? Press Start on TV or the VIP phone!' : 'Waiting for at least 2 players to begin…'}
              </span>
            </div>
            <button class="btn btn-gold tv-start-btn" id="tv-start-btn" ${canStart ? '' : 'disabled'}>
              START GAME
            </button>
          </div>
        </section>
      </div>
    `;
  }

  _renderActIntro(s) {
    const info = {
      1: {
        num: 'Act I · The Bazaar of Tales',
        title: 'Spot the True History',
        desc: 'Write a convincing bluff on your phone to fool the Majlis—then find the real Islamic history among everyone’s tales. (+150 per player fooled, +250 for spotting truth!)'
      },
      2: {
        num: 'Act II · The Scale of Mizan',
        title: 'Estimate & Wager',
        desc: 'Guess the exact number on your keypad, then place two house-funded wager chips on the Brass Scale. Closest without going over wins big!'
      },
      3: {
        num: 'Act III · The Caravan Chronicle',
        title: 'Order the Timeline',
        desc: 'Tap four events in true chronological or sacred sequence on your phone. Every exact slot earns +100, plus +150 for perfection and +100 for speed!'
      },
      4: {
        num: 'Act IV · The Grand Majlis Showdown',
        title: 'Bold Risks & The Golden Lantern',
        desc: 'Choose SAFE (1×) or BOLD (2× / -100) for rapid-fire Sunni knowledge, build a Crescent Streak, then wager it all on the Golden Lantern Finale!'
      }
    }[s.actNum];

    return `
      <div class="tv-act-intro">
        <div class="brass-frame tv-act-intro-card anim-pop">
          <div class="tv-act-num">${esc(info.num)}</div>
          <h1 class="tv-act-title">${esc(info.title)}</h1>
          <p class="tv-act-desc">${esc(info.desc)}</p>
        </div>
      </div>
    `;
  }

  _renderAct1Write(s) {
    const readyCount = (s.readyIds || []).length;
    return `
      ${this._timerBar(s)}
      <div class="parchment-card tv-prompt-card anim-pop">
        <div class="tv-category-label">${esc(s.category)}</div>
        <h1 class="tv-prompt-text">${esc(s.prompt)}</h1>
      </div>
      <div style="text-align:center;color:var(--brass-bright);font-size:1.3rem;font-weight:700;">
        Write a convincing fake answer on your phone! (${readyCount}/${s.players.length} locked in)
      </div>
      ${this._playerStrip(s)}
    `;
  }

  _renderAct1Vote(s) {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return `
      ${this._timerBar(s)}
      <div class="parchment-card tv-prompt-card">
        <div class="tv-category-label">${esc(s.category)} · Pick the Real Fact</div>
        <h1 class="tv-prompt-text">${esc(s.prompt)}</h1>
      </div>
      <div class="tv-options-grid">
        ${(s.options || []).map((opt, idx) => `
          <div class="tv-option-card anim-pop">
            <div class="tv-option-head">
              <span class="tv-option-letter">${letters[idx] || '?'}</span>
              <span class="tv-option-text">${esc(opt.text)}</span>
            </div>
          </div>
        `).join('')}
      </div>
      ${this._playerStrip(s)}
    `;
  }

  _renderAct1Reveal(s) {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const playerById = new Map(s.players.map((p) => [p.id, p]));
    return `
      ${this._timerBar(s)}
      <div class="parchment-card tv-prompt-card">
        <div class="tv-category-label">${esc(s.category)} · Revealed!</div>
        <h1 class="tv-prompt-text">${esc(s.prompt)}</h1>
      </div>
      <div class="tv-options-grid">
        ${(s.options || []).map((opt, idx) => {
          const voters = (opt.votes || []).map((vid) => playerById.get(vid)).filter(Boolean);
          const authors = (opt.authorIds || []).map((aid) => playerById.get(aid)).filter(Boolean);
          const authorText = opt.isTruth
            ? '✓ TRUE HISTORY'
            : authors.length
            ? `Bluff by ${authors.map((a) => esc(a.name)).join(' & ')}`
            : 'House Decoy';
          const cls = opt.isTruth ? 'is-truth' : voters.length && authors.length ? 'has-fooled' : '';
          return `
            <div class="tv-option-card ${cls} anim-pop">
              <div class="tv-option-head">
                <span class="tv-option-letter">${letters[idx] || '?'}</span>
                <span class="tv-option-text">${esc(opt.text)}</span>
              </div>
              <div class="tv-option-meta">
                <span>${authorText} ${opt.reactions ? `· ★${opt.reactions}` : ''}</span>
                <div class="tv-voter-dots">
                  ${voters.map((v) => `${renderAvatarBadge(v, 'sm')}`).join('')}
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="tv-explanation-banner">${esc(s.explanation)}</div>
    `;
  }

  _renderAct2Guess(s) {
    const readyCount = (s.readyIds || []).length;
    return `
      ${this._timerBar(s)}
      <div class="parchment-card tv-prompt-card anim-pop">
        <div class="tv-category-label">${esc(s.category)} · Estimate (${esc(s.unit)})</div>
        <h1 class="tv-prompt-text">${esc(s.prompt)}</h1>
      </div>
      <div style="text-align:center;color:var(--brass-bright);font-size:1.3rem;font-weight:700;">
        Enter your estimate on your phone keypad! (${readyCount}/${s.players.length} locked in)
      </div>
      ${this._playerStrip(s)}
    `;
  }

  _renderAct2Scale(s) {
    const isReveal = s.phase === 'act2_reveal';
    const playerById = new Map(s.players.map((p) => [p.id, p]));
    const wagers = s.wagers || {};

    return `
      ${this._timerBar(s)}
      <div class="parchment-card tv-prompt-card">
        <div class="tv-category-label">
          ${esc(s.category)} · ${isReveal ? `True Answer: ${s.answer} ${esc(s.unit)}` : 'Place Your Two Wager Chips!'}
        </div>
        <h1 class="tv-prompt-text">${esc(s.prompt)}</h1>
      </div>
      <div class="tv-mizan-scale">
        ${(s.slots || []).map((slot) => {
          const isWin = isReveal && slot.id === s.winningSlotId;
          const authors = (slot.authorIds || []).map((id) =>
            id === 'house_scholar' ? 'House Scholar' : playerById.get(id)?.name || ''
          ).filter(Boolean);
          const chipTags = [];
          Object.entries(wagers).forEach(([pid, bet]) => {
            const p = playerById.get(pid);
            if (!p) return;
            const col = getPlayerColor(p.colorId);
            if (bet.chipASlot === slot.id) {
              chipTags.push(`<span class="tv-bet-chip" style="--p-bg:${col.bg};--p-color:${col.hex};">${esc(p.name.split(' ')[0])} 100</span>`);
            }
            if (bet.chipBSlot === slot.id) {
              chipTags.push(`<span class="tv-bet-chip" style="--p-bg:${col.bg};--p-color:${col.hex};">${esc(p.name.split(' ')[0])} 200</span>`);
            }
          });
          return `
            <div class="tv-scale-slot ${isWin ? 'is-winner' : ''} anim-pop">
              <div class="tv-scale-mult">${slot.multiplier}× PAYOUT</div>
              <div>
                <div class="tv-scale-val">${slot.isTooHigh ? 'ALL TOO HIGH' : slot.value}</div>
                ${slot.isTooHigh ? '<div class="tv-scale-unit">If every guess is over</div>' : `<div class="tv-scale-unit">${esc(s.unit)}</div>`}
              </div>
              <div class="tv-scale-authors">${authors.map((a) => esc(a)).join('<br/>')}</div>
              <div class="tv-scale-chips">${chipTags.join('')}</div>
            </div>
          `;
        }).join('')}
      </div>
      ${isReveal ? `<div class="tv-explanation-banner">${esc(s.explanation)}</div>` : this._playerStrip(s)}
    `;
  }

  _renderAct3Order(s) {
    const readyCount = (s.readyIds || []).length;
    return `
      ${this._timerBar(s)}
      <div class="parchment-card tv-prompt-card anim-pop">
        <div class="tv-category-label">${esc(s.category)} · ${esc(s.directionLabel)}</div>
        <h1 class="tv-prompt-text">${esc(s.prompt)}</h1>
      </div>
      <div class="tv-chronicle-list">
        ${(s.presentedItems || []).map((it) => `
          <div class="tv-chronicle-card">
            <span class="tv-chronicle-num">?</span>
            <div class="tv-chronicle-main">${esc(it.text)}</div>
          </div>
        `).join('')}
      </div>
      <div style="text-align:center;color:var(--brass-bright);font-size:1.15rem;font-weight:700;">
        Tap 1 → 2 → 3 → 4 on your phone! (${readyCount}/${s.players.length} locked in)
      </div>
      ${this._playerStrip(s)}
    `;
  }

  _renderAct3Reveal(s) {
    const fastPlayer = s.players.find((p) => p.id === s.fastestPerfectId);
    return `
      ${this._timerBar(s)}
      <div class="parchment-card tv-prompt-card">
        <div class="tv-category-label">${esc(s.category)} · True Sequence ${fastPlayer ? `· ⚡ Fastest Perfect: ${esc(fastPlayer.name)}` : ''}</div>
        <h1 class="tv-prompt-text">${esc(s.prompt)}</h1>
      </div>
      <div class="tv-chronicle-list">
        ${(s.trueItems || []).map((it, idx) => `
          <div class="tv-chronicle-card anim-pop">
            <span class="tv-chronicle-num">${idx + 1}</span>
            <div>
              <div class="tv-chronicle-main">${esc(it.text)}</div>
              <div class="tv-chronicle-detail">${esc(it.detail)}</div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="tv-explanation-banner">${esc(s.explanation)}</div>
    `;
  }

  _renderAct4FinalWager(s) {
    const readyCount = (s.readyIds || []).length;
    return `
      ${this._timerBar(s)}
      <div class="tv-act-intro">
        <div class="brass-frame tv-act-intro-card anim-pop">
          <div class="tv-act-num">Final Question · Golden Lantern Finale</div>
          <h1 class="tv-act-title">Place Your Final Wager!</h1>
          <p class="tv-act-desc">Category: <strong>${esc(s.category)}</strong>. Lock in your secret Dinars wager on your phone before the final question appears! (${readyCount}/${s.players.length} ready)</p>
        </div>
      </div>
      ${this._playerStrip(s)}
    `;
  }

  _renderAct4(s) {
    const isReveal = s.phase === 'act4_reveal' || s.phase === 'act4_final_reveal';
    const isFinal = s.phase === 'act4_final_q' || s.phase === 'act4_final_reveal';
    const letters = ['A', 'B', 'C', 'D'];
    const playerById = new Map(s.players.map((p) => [p.id, p]));

    return `
      ${this._timerBar(s)}
      <div class="parchment-card tv-prompt-card anim-pop">
        <div class="tv-category-label">${isFinal ? '★ GOLDEN LANTERN FINALE · ' : ''}${esc(s.category)}</div>
        <h1 class="tv-prompt-text">${esc(s.question)}</h1>
      </div>
      <div class="tv-options-grid">
        ${(s.options || []).map((optText, idx) => {
          const isCorrect = isReveal && idx === s.correctIndex;
          const pickers = isReveal && s.choices
            ? Object.entries(s.choices)
                .filter(([, ch]) => ch.optionIndex === idx)
                .map(([pid]) => playerById.get(pid))
                .filter(Boolean)
            : [];
          return `
            <div class="tv-option-card ${isCorrect ? 'is-truth' : ''} anim-pop">
              <div class="tv-option-head">
                <span class="tv-option-letter">${letters[idx]}</span>
                <span class="tv-option-text">${esc(optText)}</span>
              </div>
              ${isReveal ? `
                <div class="tv-option-meta">
                  <span>${isCorrect ? '✓ CORRECT ANSWER' : ''}</span>
                  <div class="tv-voter-dots">${pickers.map((p) => renderAvatarBadge(p, 'sm')).join('')}</div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
      ${isReveal ? `<div class="tv-explanation-banner">${esc(s.explanation)}</div>` : this._playerStrip(s)}
    `;
  }

  _renderStandings(s) {
    const ranked = [...s.players].sort((a, b) => b.score - a.score);
    return `
      ${this._timerBar(s)}
      <div style="text-align:center;">
        <div class="tv-act-num">Standings After Act ${s.actNum}</div>
        <h1 class="tv-act-title" style="margin:6px 0 0;font-size:2.4rem;">The Majlis Leaderboard</h1>
      </div>
      <div class="tv-standings-list">
        ${ranked.map((p, idx) => `
          <div class="tv-standing-row ${idx === 0 ? 'rank-1' : ''} anim-pop">
            <div class="tv-standing-left">
              <span class="tv-rank-num">#${idx + 1}</span>
              ${renderAvatarBadge(p, 'md')}
              <span style="font-size:1.25rem;font-weight:800;">${esc(p.name)}</span>
            </div>
            <div class="tv-standing-score">${p.score} Dinars</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  _renderPodium(s) {
    const ranked = [...s.players].sort((a, b) => b.score - a.score);
    const first = ranked[0];
    const second = ranked[1];
    const third = ranked[2];
    const order = [second, first, third].filter(Boolean);

    return `
      <div class="tv-podium-wrap">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
          <div>
            <div class="tv-act-num">Mubarak · Grand Ceremony</div>
            <h1 class="tv-act-title" style="margin:2px 0 0;font-size:clamp(1.8rem,3.4vw,2.8rem);">
              ${first ? `${esc(first.name)} Claims the Golden Lantern!` : 'Game Complete!'}
            </h1>
          </div>
          <button class="btn btn-gold tv-start-btn" id="tv-play-again-btn">PLAY AGAIN (NEW QUESTIONS)</button>
        </div>

        <div class="tv-podium-stage">
          ${order.map((p) => {
            const rank = ranked.indexOf(p) + 1;
            return `
              <div class="tv-podium-pillar tv-podium-${rank} anim-pop">
                ${renderAvatarBadge(p, rank === 1 ? 'xl' : 'lg')}
                <div class="tv-podium-block">
                  <div style="font-family:var(--font-display);font-size:1.4rem;font-weight:800;color:var(--brass-bright);">#${rank}</div>
                  <div style="font-size:1.15rem;font-weight:800;">${esc(p.name)}</div>
                  <div style="font-family:var(--font-mono);color:var(--brass-bright);font-weight:700;">${p.score} Dinars</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="tv-awards-grid">
          ${(s.awards || []).map((aw) => `
            <div class="tv-award-card">
              <div class="tv-award-title">${esc(aw.title)}</div>
              <div class="tv-award-winner">${esc(aw.winnerName)}</div>
              <div class="tv-award-stat">${esc(aw.stat)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
}
