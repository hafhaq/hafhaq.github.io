// Mobile Phone / Tablet Controller UI for MAJLIS!
import { AVATARS, PLAYER_COLORS, renderAvatarBadge } from './avatars.js';
import { AudioFX } from './audio.js';
import {
  PlayerTransport,
  generateClientId,
  savePlayerSession,
  loadPlayerSession,
  clearPlayerSession
} from './net.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export class PlayerController {
  constructor(rootEl, initialParams, onBackToLanding) {
    this.root = rootEl;
    this.onBackToLanding = onBackToLanding;

    const saved = loadPlayerSession();
    const urlRoom = (initialParams.room || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
    const matchingSaved = saved && (!urlRoom || saved.roomCode === urlRoom) ? saved : null;

    this.roomCode = urlRoom || matchingSaved?.roomCode || '';
    this.brokerHint = Number(initialParams.broker || 0);
    this.playerId = matchingSaved?.playerId || generateClientId('p');
    this.playerName = matchingSaved?.name || '';
    this.avatarId = Number.isInteger(matchingSaved?.avatarId) ? matchingSaved.avatarId : Math.floor(Math.random() * 8);
    this.colorId = Number.isInteger(matchingSaved?.colorId) ? matchingSaved.colorId : Math.floor(Math.random() * 8);

    this.transport = null;
    this.netStatus = 'idle';
    this.joined = false;
    this.joinError = '';
    this.actionMessage = null; // { kind: 'err'|'ok', text }
    this.isVip = false;
    this.state = null;
    this.priv = null;

    this.deadlineMs = 0;
    this.lastRenderKey = '';

    // Local draft state for inputs so periodic syncs don't wipe typing/tapping
    this.numpadStr = '';
    this.chipASlot = null;
    this.chipBSlot = null;
    this.orderDraft = [];
    this.riskMode = 'safe';
    this.wagerDraft = 250;

    this._onVisibility = () => {
      if (document.visibilityState === 'visible' && this.joined && this.transport) {
        this.transport.send({
          type: 'REJOIN',
          name: this.playerName,
          avatarId: this.avatarId,
          colorId: this.colorId
        });
      }
    };
  }

  mount() {
    document.body.className = 'mode-player';
    document.addEventListener('visibilitychange', this._onVisibility);
    this._startTimerLoop();

    // Auto-rejoin seamlessly if returning with a saved session matching ?room
    const saved = loadPlayerSession();
    if (saved && this.roomCode && saved.roomCode === this.roomCode && saved.name) {
      this._connectAndJoin();
      return;
    }
    this.renderJoinScreen();
  }

  destroy() {
    document.removeEventListener('visibilitychange', this._onVisibility);
    if (this._timerLoop) clearInterval(this._timerLoop);
    if (this.transport) this.transport.destroy();
  }

  _startTimerLoop() {
    if (this._timerLoop) clearInterval(this._timerLoop);
    this._timerLoop = setInterval(() => {
      const el = document.getElementById('p-timer-badge');
      if (!el || !this.deadlineMs) return;
      const sec = Math.ceil(Math.max(0, this.deadlineMs - Date.now()) / 1000);
      el.textContent = `${sec}s`;
    }, 200);
  }

  renderJoinScreen() {
    this.lastRenderKey = 'join';
    this.root.innerHTML = `
      <div class="player-shell">
        <main class="player-main" style="justify-content:center;">
          <div class="brass-frame player-card anim-pop">
            <div style="text-align:center;margin-bottom:18px;">
              <div class="crest-mark" style="font-size:1.8rem;">مجلس</div>
              <h1 style="margin:4px 0 0;font-family:var(--font-display);font-size:1.8rem;letter-spacing:0.12em;">JOIN MAJLIS!</h1>
            </div>

            ${this.joinError ? `<div class="feedback-error" style="margin-bottom:14px;">${esc(this.joinError)}</div>` : ''}

            <form id="join-form" style="display:flex;flex-direction:column;gap:14px;">
              <div>
                <label class="field-label" for="join-code">4-Letter Room Code</label>
                <input id="join-code" class="text-input text-input-code" maxlength="4" autocomplete="off" autocorrect="off" autocapitalize="characters" placeholder="ABCD" value="${esc(this.roomCode)}" required />
              </div>

              <div>
                <label class="field-label" for="join-name">Your Name</label>
                <input id="join-name" class="text-input" maxlength="14" autocomplete="given-name" placeholder="e.g. Tariq, Amina…" value="${esc(this.playerName)}" required />
              </div>

              <div>
                <span class="field-label">Choose Emblem</span>
                <div class="picker-grid" id="avatar-picker">
                  ${AVATARS.map((av) => `
                    <button type="button" class="picker-item ${this.avatarId === av.id ? 'selected' : ''}" data-pick-avatar="${av.id}" aria-label="${esc(av.name)}">
                      <span style="width:34px;height:34px;color:var(--brass-bright);display:inline-flex;">${av.svg}</span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <div>
                <span class="field-label">Choose Color</span>
                <div class="picker-grid" id="color-picker">
                  ${PLAYER_COLORS.map((c) => `
                    <button type="button" class="picker-item ${this.colorId === c.id ? 'selected' : ''}" data-pick-color="${c.id}" aria-label="${esc(c.name)}">
                      <span class="color-swatch" style="background:${c.hex};"></span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <button type="submit" class="btn btn-gold tap-btn-center" id="join-submit-btn" ${this.netStatus === 'connecting' ? 'disabled' : ''}>
                ${this.netStatus === 'connecting' ? 'Connecting to Room…' : 'ENTER THE MAJLIS'}
              </button>
              <button type="button" class="btn btn-outline tap-btn-center" id="join-back-btn" style="min-height:46px;">
                Back
              </button>
            </form>
          </div>
        </main>
      </div>
    `;

    const codeEl = document.getElementById('join-code');
    const nameEl = document.getElementById('join-name');

    codeEl?.addEventListener('input', () => {
      this.roomCode = codeEl.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
      codeEl.value = this.roomCode;
    });
    nameEl?.addEventListener('input', () => {
      this.playerName = nameEl.value.slice(0, 14);
    });

    document.querySelectorAll('[data-pick-avatar]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.avatarId = Number(btn.getAttribute('data-pick-avatar'));
        document.querySelectorAll('[data-pick-avatar]').forEach((b) =>
          b.classList.toggle('selected', Number(b.getAttribute('data-pick-avatar')) === this.avatarId)
        );
      });
    });

    document.querySelectorAll('[data-pick-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.colorId = Number(btn.getAttribute('data-pick-color'));
        document.querySelectorAll('[data-pick-color]').forEach((b) =>
          b.classList.toggle('selected', Number(b.getAttribute('data-pick-color')) === this.colorId)
        );
      });
    });

    document.getElementById('join-back-btn')?.addEventListener('click', () => {
      this.destroy();
      this.onBackToLanding();
    });

    document.getElementById('join-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      AudioFX.unlock();
      this.roomCode = (codeEl?.value || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
      this.playerName = (nameEl?.value || '').trim().slice(0, 14);
      if (this.roomCode.length !== 4) {
        this.joinError = 'Please enter the 4-letter Room Code shown on the TV.';
        this.renderJoinScreen();
        return;
      }
      if (!this.playerName) {
        this.joinError = 'Please enter your name.';
        this.renderJoinScreen();
        return;
      }
      this._connectAndJoin();
    });
  }

  async _connectAndJoin() {
    this.joinError = '';
    this.netStatus = 'connecting';
    if (!this.joined) this.renderJoinScreen();

    if (this.transport) this.transport.destroy();
    this.transport = new PlayerTransport({
      roomCode: this.roomCode,
      playerId: this.playerId,
      preferredBrokerIndex: this.brokerHint,
      onHostMessage: (msg) => this._onHostMessage(msg),
      onStatusChange: (status) => {
        this.netStatus = status;
        const dot = document.getElementById('p-conn-dot');
        if (dot) dot.className = `conn-dot conn-${status}`;
      }
    });

    const ok = await this.transport.connectAndJoin(() => ({
      type: 'JOIN',
      name: this.playerName,
      avatarId: this.avatarId,
      colorId: this.colorId
    }));

    if (!ok && !this.joined) {
      if (!this.joinError) {
        this.joinError = `Could not find room "${this.roomCode}". Check the code on the TV and try again.`;
      }
      this.netStatus = 'error';
      this.renderJoinScreen();
    }
  }

  _onHostMessage(msg) {
    if (!msg || !msg.type) return;

    if (msg.type === 'JOIN_OK') {
      this.joined = true;
      this.isVip = Boolean(msg.isVip);
      savePlayerSession({
        roomCode: this.roomCode,
        playerId: this.playerId,
        name: this.playerName,
        avatarId: this.avatarId,
        colorId: this.colorId
      });
      this.renderController();
      return;
    }

    if (msg.type === 'JOIN_ERR') {
      this.joined = false;
      this.joinError = msg.reason || 'Could not join room.';
      clearPlayerSession();
      this.renderJoinScreen();
      return;
    }

    if (msg.type === 'ACTION_ERR') {
      this.actionMessage = { kind: 'err', text: msg.text };
      this._renderActionNotice();
      return;
    }

    if (msg.type === 'TRUTH_FOUND') {
      AudioFX.correct();
      this.actionMessage = { kind: 'ok', text: msg.message };
      const inp = document.getElementById('p-bluff-input');
      if (inp) inp.value = '';
      this._renderActionNotice();
      return;
    }

    if (msg.type === 'PRIVATE_STATE') {
      this.priv = msg;
      this.isVip = Boolean(msg.isVip);
      if (this.state) this.renderController();
      return;
    }

    if (msg.type === 'STATE_SYNC') {
      const prevPhaseId = this.state?.phaseId;
      this.state = msg;
      this.deadlineMs = msg.remainingMs > 0 ? Date.now() + msg.remainingMs : 0;

      if (prevPhaseId !== msg.phaseId) {
        // Reset per-phase drafts
        this.actionMessage = null;
        this.numpadStr = '';
        this.chipASlot = null;
        this.chipBSlot = null;
        this.orderDraft = [];
        this.riskMode = 'safe';
        const me = (msg.players || []).find((p) => p.id === this.playerId);
        if (me) this.isVip = Boolean(me.isVip);
        if (msg.phase === 'act4_final_wager' && me) {
          const cap = Math.max(500, Math.floor(me.score * 0.6));
          this.wagerDraft = Math.min(250, cap);
        }
      }

      if (this.joined) this.renderController();
    }
  }

  _renderActionNotice() {
    const el = document.getElementById('p-action-notice');
    if (!el) return;
    if (!this.actionMessage) {
      el.innerHTML = '';
      return;
    }
    el.innerHTML = `<div class="${this.actionMessage.kind === 'ok' ? 'feedback-ok' : 'feedback-error'}">${esc(this.actionMessage.text)}</div>`;
  }

  _getPrivKey(s, priv) {
    if (!priv || priv.phaseId !== s.phaseId) return 'none';
    if (s.phase === 'act1_write') return priv.submittedText ? 'done' : priv.foundTruth ? 'truth' : 'open';
    if (s.phase === 'act1_vote') return priv.votedOptionId ? 'done' : 'open';
    if (s.phase === 'act1_reveal') return priv.reactedOptionId ? 'reacted' : 'open';
    if (s.phase === 'act2_guess') return priv.guess !== null && priv.guess !== undefined ? 'done' : 'open';
    if (s.phase === 'act2_wager') return priv.wager ? 'done' : 'open';
    if (s.phase === 'act3_order') return priv.order ? 'done' : 'open';
    if (s.phase === 'act4_question' || s.phase === 'act4_final_q') return priv.choice ? 'done' : 'open';
    if (s.phase === 'act4_final_wager') return priv.finalWager !== null && priv.finalWager !== undefined ? 'done' : 'open';
    return 'sync';
  }

  renderController() {
    const s = this.state;
    if (!s) {
      this.root.innerHTML = `
        <div class="player-shell">
          <main class="player-main" style="justify-content:center;">
            <div class="brass-frame wait-banner">
              ${renderAvatarBadge({ avatarId: this.avatarId, colorId: this.colorId }, 'lg')}
              <h1 style="margin:0;font-family:var(--font-display);font-size:1.5rem;">Connected as ${esc(this.playerName)}</h1>
              <p style="margin:0;color:var(--text-muted);">Syncing with the TV room…</p>
            </div>
          </main>
        </div>
      `;
      return;
    }

    const me = (s.players || []).find((p) => p.id === this.playerId) || {
      name: this.playerName,
      avatarId: this.avatarId,
      colorId: this.colorId,
      score: 0
    };
    const priv = this.priv?.phaseId === s.phaseId ? this.priv : null;
    const privKey = this._getPrivKey(s, priv);
    const renderKey = `${s.phaseId}:${privKey}:${s.phase === 'lobby' ? s.players.length : ''}:${this.isVip ? 1 : 0}`;

    // Always patch header score & timer in place so active inputs never lose focus!
    const scoreEl = document.getElementById('p-score-val');
    if (scoreEl) scoreEl.textContent = `${me.score} Dinars`;
    const dotEl = document.getElementById('p-conn-dot');
    if (dotEl) dotEl.className = `conn-dot conn-${this.netStatus}`;

    if (renderKey === this.lastRenderKey) {
      return;
    }
    this.lastRenderKey = renderKey;

    const headerHtml = `
      <header class="player-header">
        <div class="player-header-id">
          ${renderAvatarBadge(me, 'sm')}
          <div style="min-width:0;">
            <div class="player-header-name">${esc(me.name)} ${this.isVip ? '<span style="color:var(--brass-bright);">★</span>' : ''}</div>
            <div class="player-header-room">Room ${esc(this.roomCode)}</div>
          </div>
        </div>
        <div class="player-header-score">
          <span id="p-conn-dot" class="conn-dot conn-${this.netStatus}"></span>
          <span id="p-score-val">${me.score} Dinars</span>
        </div>
      </header>
    `;

    const sec = s.remainingMs ? Math.ceil(s.remainingMs / 1000) : 0;
    const timerLine = s.durationMs
      ? `<div class="player-timer-line"><span>Time Left</span><span id="p-timer-badge" class="player-timer-badge">${sec}s</span></div>`
      : '';

    let bodyHtml = '';
    if (s.phase === 'lobby') bodyHtml = this._renderLobby(s);
    else if (s.phase.endsWith('_intro') || s.phase === 'standings') bodyHtml = this._renderEyesOnTv(s);
    else if (s.phase === 'act1_write') bodyHtml = this._renderAct1Write(s, priv, timerLine);
    else if (s.phase === 'act1_vote') bodyHtml = this._renderAct1Vote(s, priv, timerLine);
    else if (s.phase === 'act1_reveal') bodyHtml = this._renderAct1Reveal(s, priv);
    else if (s.phase === 'act2_guess') bodyHtml = this._renderAct2Guess(s, priv, timerLine);
    else if (s.phase === 'act2_wager') bodyHtml = this._renderAct2Wager(s, priv, timerLine);
    else if (s.phase === 'act2_reveal' || s.phase === 'act3_reveal' || s.phase === 'act4_reveal' || s.phase === 'act4_final_reveal') {
      bodyHtml = this._renderRoundResult(s, priv);
    } else if (s.phase === 'act3_order') bodyHtml = this._renderAct3Order(s, priv, timerLine);
    else if (s.phase === 'act4_question' || s.phase === 'act4_final_q') bodyHtml = this._renderAct4Question(s, priv, timerLine);
    else if (s.phase === 'act4_final_wager') bodyHtml = this._renderAct4FinalWager(s, priv, me, timerLine);
    else if (s.phase === 'podium') bodyHtml = this._renderPodium(s, me);

    this.root.innerHTML = `<div class="player-shell">${headerHtml}<main class="player-main">${bodyHtml}</main></div>`;
    this._renderActionNotice();
    this._bindStageEvents(s, priv, me);
  }

  _renderLobby(s) {
    const canStart = s.players.length >= 2;
    return `
      <div class="brass-frame wait-banner anim-pop">
        ${renderAvatarBadge({ avatarId: this.avatarId, colorId: this.colorId }, 'xl')}
        <h1 style="margin:0;font-family:var(--font-display);font-size:1.6rem;">You're In!</h1>
        <p style="margin:0;color:var(--text-muted);line-height:1.45;">
          ${s.players.length} player${s.players.length === 1 ? '' : 's'} in the Majlis.
          ${this.isVip ? 'You are the VIP Host—start whenever everyone has joined!' : 'Keep an eye on the TV while everyone joins.'}
        </p>
        ${this.isVip ? `
          <button class="btn btn-gold tap-btn-center" id="p-vip-start" ${canStart ? '' : 'disabled'}>
            ${canStart ? 'START GAME' : 'Waiting for 2+ Players…'}
          </button>
        ` : ''}
        <button class="btn btn-outline tap-btn-center" id="p-leave-btn" style="min-height:46px;">Leave Room</button>
      </div>
    `;
  }

  _renderEyesOnTv(s) {
    return `
      <div class="brass-frame wait-banner anim-pop">
        <div class="crest-mark" style="font-size:2.2rem;">مجلس</div>
        <h2 style="margin:0;font-family:var(--font-display);font-size:1.5rem;">Eyes on the TV!</h2>
        <p style="margin:0;color:var(--text-muted);">
          ${s.phase === 'standings' ? 'Checking the leaderboard before the next Act…' : `Act ${s.actNum} is about to begin!`}
        </p>
      </div>
    `;
  }

  _renderAct1Write(s, priv, timerLine) {
    if (priv?.submittedText) {
      return `
        ${timerLine}
        <div class="brass-frame wait-banner anim-pop">
          <h2 style="margin:0;font-family:var(--font-display);color:var(--brass-bright);">Bluff Locked In!</h2>
          <p style="margin:0;font-weight:700;">"${esc(priv.submittedText)}"</p>
          <p style="margin:0;color:var(--text-muted);">Waiting for the rest of the Majlis…</p>
        </div>
      `;
    }
    return `
      ${timerLine}
      <div class="player-prompt-quote">${esc(s.prompt)}</div>
      <div id="p-action-notice"></div>
      <form id="p-bluff-form" class="brass-frame player-card" style="display:flex;flex-direction:column;gap:12px;">
        <label class="field-label" for="p-bluff-input">
          ${priv?.foundTruth ? 'You found the truth! Write a sneaky decoy:' : 'Write a believable fake answer:'}
        </label>
        <input id="p-bluff-input" class="text-input" maxlength="65" autocomplete="off" placeholder="Type a convincing bluff…" required />
        <button type="submit" class="btn btn-gold tap-btn-center">SUBMIT BLUFF</button>
      </form>
    `;
  }

  _renderAct1Vote(s, priv, timerLine) {
    if (priv?.votedOptionId) {
      return `
        ${timerLine}
        <div class="brass-frame wait-banner anim-pop">
          <h2 style="margin:0;font-family:var(--font-display);color:var(--brass-bright);">Vote Locked In!</h2>
          <p style="margin:0;color:var(--text-muted);">Look up at the TV for the reveal…</p>
        </div>
      `;
    }
    const ownSet = new Set(priv?.ownOptionIds || []);
    return `
      ${timerLine}
      <div class="player-prompt-quote">${esc(s.prompt)}</div>
      <div class="field-label" style="margin-bottom:0;">Tap the REAL Historical Answer:</div>
      <div class="vote-list">
        ${(s.options || []).map((opt) => {
          const isMine = ownSet.has(opt.id);
          return `
            <button class="vote-option-btn" data-vote-opt="${esc(opt.id)}" ${isMine ? 'disabled' : ''}>
              <span>${esc(opt.text)}${isMine ? ' (Your Bluff)' : ''}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  _renderAct1Reveal(s, priv) {
    const ownSet = new Set(priv?.ownOptionIds || []);
    const bluffOptions = (s.options || []).filter((o) => !o.isTruth && o.authorIds?.length && !ownSet.has(o.id));
    const delta = priv?.delta || 0;
    return `
      <div class="brass-frame wait-banner anim-pop">
        <h2 style="margin:0;font-family:var(--font-display);color:var(--brass-bright);">
          ${delta > 0 ? `+${delta} Dinars!` : 'Reveal Time!'}
        </h2>
        <p style="margin:0;color:var(--text-muted);">${esc(s.explanation)}</p>
      </div>
      ${bluffOptions.length && !priv?.reactedOptionId ? `
        <div class="brass-frame player-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="field-label" style="margin:0;">Award a Cleverest Bluff (+50 Bonus)</div>
          ${bluffOptions.map((o) => `
            <button class="vote-option-btn" data-react-opt="${esc(o.id)}">
              <span>★ "${esc(o.text)}"</span>
            </button>
          `).join('')}
        </div>
      ` : priv?.reactedOptionId ? `<div class="feedback-ok">★ You awarded a Cleverest Bluff bonus!</div>` : ''}
      ${this.isVip ? `<button class="btn btn-outline tap-btn-center" id="p-vip-next">Next Round →</button>` : ''}
    `;
  }

  _renderAct2Guess(s, priv, timerLine) {
    if (priv?.guess !== null && priv?.guess !== undefined) {
      return `
        ${timerLine}
        <div class="brass-frame wait-banner anim-pop">
          <h2 style="margin:0;font-family:var(--font-display);color:var(--brass-bright);">Estimate Submitted!</h2>
          <div style="font-family:var(--font-mono);font-size:2rem;font-weight:700;">${priv.guess} ${esc(s.unit)}</div>
          <p style="margin:0;color:var(--text-muted);">Waiting for the Brass Payout Scale…</p>
        </div>
      `;
    }
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', '⌫'];
    return `
      ${timerLine}
      <div class="player-prompt-quote">${esc(s.prompt)}</div>
      <div id="p-action-notice"></div>
      <div class="brass-frame player-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="numpad-display" id="p-numpad-disp">${esc(this.numpadStr || '0')} <span style="font-size:0.95rem;color:var(--text-muted);">${esc(s.unit)}</span></div>
        <div class="numpad-grid">
          ${keys.map((k) => `<button type="button" class="numpad-key" data-numpad="${k}">${k}</button>`).join('')}
        </div>
        <button type="button" class="btn btn-gold tap-btn-center" id="p-guess-submit">LOCK ESTIMATE</button>
      </div>
    `;
  }

  _renderAct2Wager(s, priv, timerLine) {
    if (priv?.wager) {
      return `
        ${timerLine}
        <div class="brass-frame wait-banner anim-pop">
          <h2 style="margin:0;font-family:var(--font-display);color:var(--brass-bright);">Wagers Placed!</h2>
          <p style="margin:0;color:var(--text-muted);">Watch the TV to see which slot wins…</p>
        </div>
      `;
    }
    return `
      ${timerLine}
      <div class="field-label" style="margin:0;">Tap a slot for Chip 1 (100), then Chip 2 (200)</div>
      <div class="vote-list" id="p-wager-slots">
        ${(s.slots || []).map((slot) => {
          const hasA = this.chipASlot === slot.id;
          const hasB = this.chipBSlot === slot.id;
          return `
            <button type="button" class="vote-option-btn ${hasA || hasB ? 'selected' : ''}" data-wager-slot="${esc(slot.id)}">
              <span class="order-badge">${slot.multiplier}×</span>
              <span style="flex:1;">${slot.isTooHigh ? 'ALL TOO HIGH' : `${slot.value} ${esc(s.unit)}`}</span>
              <span style="font-family:var(--font-mono);font-size:0.85rem;">
                ${hasA ? '[100]' : ''} ${hasB ? '[200]' : ''}
              </span>
            </button>
          `;
        }).join('')}
      </div>
      <div style="display:grid;grid-template-columns:1fr 2fr;gap:10px;">
        <button type="button" class="btn btn-outline tap-btn-center" id="p-wager-reset">Clear</button>
        <button type="button" class="btn btn-gold tap-btn-center" id="p-wager-lock" ${this.chipASlot && this.chipBSlot ? '' : 'disabled'}>LOCK WAGERS</button>
      </div>
    `;
  }

  _renderAct3Order(s, priv, timerLine) {
    if (priv?.order) {
      return `
        ${timerLine}
        <div class="brass-frame wait-banner anim-pop">
          <h2 style="margin:0;font-family:var(--font-display);color:var(--brass-bright);">Sequence Locked!</h2>
          <p style="margin:0;color:var(--text-muted);">Comparing timelines on the TV…</p>
        </div>
      `;
    }
    return `
      ${timerLine}
      <div class="player-prompt-quote">${esc(s.prompt)}</div>
      <div class="field-label" style="margin:0;">Tap in order (${esc(s.directionLabel)})</div>
      <div class="vote-list" id="p-order-list">
        ${(s.presentedItems || []).map((it) => {
          const pos = this.orderDraft.indexOf(it.origIdx);
          return `
            <button type="button" class="vote-option-btn ${pos >= 0 ? 'selected' : ''}" data-order-item="${it.origIdx}">
              <span class="order-badge">${pos >= 0 ? pos + 1 : '·'}</span>
              <span>${esc(it.text)}</span>
            </button>
          `;
        }).join('')}
      </div>
      <div style="display:grid;grid-template-columns:1fr 2fr;gap:10px;">
        <button type="button" class="btn btn-outline tap-btn-center" id="p-order-reset">Reset</button>
        <button type="button" class="btn btn-gold tap-btn-center" id="p-order-lock" ${this.orderDraft.length === 4 ? '' : 'disabled'}>LOCK ORDER</button>
      </div>
    `;
  }

  _renderAct4Question(s, priv, timerLine) {
    if (priv?.choice) {
      return `
        ${timerLine}
        <div class="brass-frame wait-banner anim-pop">
          <h2 style="margin:0;font-family:var(--font-display);color:var(--brass-bright);">Answer Locked!</h2>
          <p style="margin:0;color:var(--text-muted);">Watch the TV for the reveal…</p>
        </div>
      `;
    }
    const isFinal = s.phase === 'act4_final_q';
    const letters = ['A', 'B', 'C', 'D'];
    return `
      ${timerLine}
      <div class="player-prompt-quote">${esc(s.question)}</div>
      ${isFinal ? `
        <div class="feedback-ok">Golden Lantern Wager: <strong>${priv?.finalWager ?? this.wagerDraft} Dinars</strong></div>
      ` : `
        <div class="risk-toggle" id="p-risk-toggle">
          <button type="button" class="risk-btn ${this.riskMode === 'safe' ? 'active-safe' : ''}" data-risk="safe">
            <span>SAFE (1×)</span>
            <span style="font-size:0.76rem;opacity:0.85;">+200 / 0</span>
          </button>
          <button type="button" class="risk-btn ${this.riskMode === 'bold' ? 'active-bold' : ''}" data-risk="bold">
            <span>BOLD (2×)</span>
            <span style="font-size:0.76rem;opacity:0.85;">+400 / -100</span>
          </button>
        </div>
      `}
      <div class="vote-list">
        ${(s.options || []).map((optText, idx) => `
          <button type="button" class="vote-option-btn" data-act4-opt="${idx}">
            <span class="order-badge">${letters[idx]}</span>
            <span>${esc(optText)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  _renderAct4FinalWager(s, priv, me, timerLine) {
    if (priv?.finalWager !== null && priv?.finalWager !== undefined) {
      return `
        ${timerLine}
        <div class="brass-frame wait-banner anim-pop">
          <h2 style="margin:0;font-family:var(--font-display);color:var(--brass-bright);">Final Wager Locked: ${priv.finalWager}</h2>
          <p style="margin:0;color:var(--text-muted);">Get ready for the Golden Lantern Question…</p>
        </div>
      `;
    }
    const maxWager = priv?.maxWager ?? Math.max(500, Math.floor(me.score * 0.6));
    const current = Math.min(maxWager, this.wagerDraft);
    return `
      ${timerLine}
      <div class="brass-frame player-card anim-pop" style="display:flex;flex-direction:column;gap:14px;">
        <div class="field-label" style="margin:0;">Golden Lantern Finale · Category: ${esc(s.category)}</div>
        <div style="font-family:var(--font-mono);font-size:2.2rem;font-weight:700;text-align:center;color:var(--brass-bright);" id="p-wager-val">${current} Dinars</div>
        <input type="range" id="p-wager-slider" min="0" max="${maxWager}" step="25" value="${current}" style="width:100%;accent-color:var(--brass-bright);" />
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">
          <button type="button" class="btn btn-outline" style="padding:10px 4px;" data-wager-preset="0">0</button>
          <button type="button" class="btn btn-outline" style="padding:10px 4px;" data-wager-preset="${Math.round(maxWager * 0.25)}">25%</button>
          <button type="button" class="btn btn-outline" style="padding:10px 4px;" data-wager-preset="${Math.round(maxWager * 0.5)}">50%</button>
          <button type="button" class="btn btn-outline" style="padding:10px 4px;" data-wager-preset="${maxWager}">MAX</button>
        </div>
        <button type="button" class="btn btn-gold tap-btn-center" id="p-final-wager-lock">LOCK FINAL WAGER</button>
      </div>
    `;
  }

  _renderRoundResult(s, priv) {
    const delta = priv?.delta ?? s.roundDeltas?.[this.playerId] ?? 0;
    return `
      <div class="brass-frame wait-banner anim-pop">
        <h2 style="margin:0;font-family:var(--font-display);font-size:1.8rem;color:${delta >= 0 ? 'var(--brass-bright)' : '#FCA5A5'};">
          ${delta > 0 ? `+${delta} Dinars!` : delta < 0 ? `${delta} Dinars` : 'Round Complete!'}
        </h2>
        <p style="margin:0;color:var(--text-muted);line-height:1.45;">${esc(s.explanation || 'Watch the TV for the next round!')}</p>
        ${this.isVip ? `<button class="btn btn-outline tap-btn-center" id="p-vip-next">Continue →</button>` : ''}
      </div>
    `;
  }

  _renderPodium(s, me) {
    const ranked = [...s.players].sort((a, b) => b.score - a.score);
    const rank = ranked.findIndex((p) => p.id === this.playerId) + 1;
    return `
      <div class="brass-frame wait-banner anim-pop">
        ${renderAvatarBadge(me, 'xl')}
        <div style="font-family:var(--font-display);color:var(--brass-bright);font-size:1.3rem;">Finished #${rank || 1}</div>
        <h1 style="margin:0;font-family:var(--font-display);font-size:1.8rem;">${me.score} Dinars</h1>
        <p style="margin:0;color:var(--text-muted);">Jazakum Allahu Khayran for playing together!</p>
        ${this.isVip ? `<button class="btn btn-gold tap-btn-center" id="p-vip-again">PLAY AGAIN (NEW QUESTIONS)</button>` : ''}
        <button class="btn btn-outline tap-btn-center" id="p-leave-btn" style="min-height:46px;">Leave Room</button>
      </div>
    `;
  }

  _bindStageEvents(s, priv, me) {
    document.getElementById('p-vip-start')?.addEventListener('click', () => {
      AudioFX.unlock();
      this.transport.send({ type: 'VIP_ACTION', action: 'START' });
    });
    document.getElementById('p-vip-next')?.addEventListener('click', () => {
      AudioFX.tap();
      this.transport.send({ type: 'VIP_ACTION', action: 'NEXT' });
    });
    document.getElementById('p-vip-again')?.addEventListener('click', () => {
      AudioFX.unlock();
      this.transport.send({ type: 'VIP_ACTION', action: 'PLAY_AGAIN' });
    });
    document.getElementById('p-leave-btn')?.addEventListener('click', () => {
      clearPlayerSession();
      this.destroy();
      this.onBackToLanding();
    });

    // Act 1 write
    document.getElementById('p-bluff-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      AudioFX.unlock();
      const val = document.getElementById('p-bluff-input')?.value?.trim() || '';
      if (!val) return;
      this.transport.send({ type: 'SUBMIT_BLUFF', text: val });
    });

    // Act 1 vote
    document.querySelectorAll('[data-vote-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.transport.send({ type: 'SUBMIT_VOTE', optionId: btn.getAttribute('data-vote-opt') });
      });
    });

    // Act 1 cleverest bluff reaction
    document.querySelectorAll('[data-react-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.transport.send({ type: 'REACT_BLUFF', optionId: btn.getAttribute('data-react-opt') });
      });
    });

    // Act 2 keypad
    document.querySelectorAll('[data-numpad]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        const k = btn.getAttribute('data-numpad');
        if (k === 'CLR') this.numpadStr = '';
        else if (k === '⌫') this.numpadStr = this.numpadStr.slice(0, -1);
        else if (this.numpadStr.length < 7) {
          this.numpadStr = this.numpadStr === '0' ? k : this.numpadStr + k;
        }
        const disp = document.getElementById('p-numpad-disp');
        if (disp) disp.innerHTML = `${esc(this.numpadStr || '0')} <span style="font-size:0.95rem;color:var(--text-muted);">${esc(s.unit)}</span>`;
      });
    });
    document.getElementById('p-guess-submit')?.addEventListener('click', () => {
      AudioFX.lockIn();
      this.transport.send({ type: 'SUBMIT_GUESS', value: Number(this.numpadStr || '0') });
    });

    // Act 2 wagers
    document.querySelectorAll('[data-wager-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        const slotId = btn.getAttribute('data-wager-slot');
        if (!this.chipASlot) this.chipASlot = slotId;
        else if (!this.chipBSlot) this.chipBSlot = slotId;
        else {
          this.chipASlot = slotId;
          this.chipBSlot = null;
        }
        this._refreshWagerSlots();
      });
    });
    document.getElementById('p-wager-reset')?.addEventListener('click', () => {
      AudioFX.tap();
      this.chipASlot = null;
      this.chipBSlot = null;
      this._refreshWagerSlots();
    });
    document.getElementById('p-wager-lock')?.addEventListener('click', () => {
      if (!this.chipASlot || !this.chipBSlot) return;
      AudioFX.lockIn();
      this.transport.send({ type: 'SUBMIT_WAGER', chipASlot: this.chipASlot, chipBSlot: this.chipBSlot });
    });

    // Act 3 ordering
    document.querySelectorAll('[data-order-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        const origIdx = Number(btn.getAttribute('data-order-item'));
        const existingPos = this.orderDraft.indexOf(origIdx);
        if (existingPos >= 0) {
          this.orderDraft = this.orderDraft.slice(0, existingPos);
        } else if (this.orderDraft.length < 4) {
          this.orderDraft.push(origIdx);
        }
        this._refreshOrderList();
      });
    });
    document.getElementById('p-order-reset')?.addEventListener('click', () => {
      AudioFX.tap();
      this.orderDraft = [];
      this._refreshOrderList();
    });
    document.getElementById('p-order-lock')?.addEventListener('click', () => {
      if (this.orderDraft.length !== 4) return;
      AudioFX.lockIn();
      this.transport.send({ type: 'SUBMIT_ORDER', order: [...this.orderDraft] });
    });

    // Act 4 risk toggle & answer buttons
    document.querySelectorAll('[data-risk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.riskMode = btn.getAttribute('data-risk');
        document.querySelectorAll('[data-risk]').forEach((b) => {
          const r = b.getAttribute('data-risk');
          b.className = `risk-btn ${this.riskMode === r ? (r === 'bold' ? 'active-bold' : 'active-safe') : ''}`;
        });
      });
    });
    document.querySelectorAll('[data-act4-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.lockIn();
        this.transport.send({
          type: 'SUBMIT_CHOICE',
          optionIndex: Number(btn.getAttribute('data-act4-opt')),
          riskMode: this.riskMode
        });
      });
    });

    // Act 4 Final Wager
    const slider = document.getElementById('p-wager-slider');
    const valEl = document.getElementById('p-wager-val');
    if (slider && valEl) {
      slider.addEventListener('input', () => {
        this.wagerDraft = Number(slider.value);
        valEl.textContent = `${this.wagerDraft} Dinars`;
      });
    }
    document.querySelectorAll('[data-wager-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.wagerDraft = Number(btn.getAttribute('data-wager-preset'));
        if (slider) slider.value = String(this.wagerDraft);
        if (valEl) valEl.textContent = `${this.wagerDraft} Dinars`;
      });
    });
    document.getElementById('p-final-wager-lock')?.addEventListener('click', () => {
      AudioFX.lockIn();
      this.transport.send({ type: 'SUBMIT_FINAL_WAGER', amount: this.wagerDraft });
    });
  }

  _refreshWagerSlots() {
    document.querySelectorAll('[data-wager-slot]').forEach((btn) => {
      const slotId = btn.getAttribute('data-wager-slot');
      const hasA = this.chipASlot === slotId;
      const hasB = this.chipBSlot === slotId;
      btn.classList.toggle('selected', hasA || hasB);
      const chipSpan = btn.lastElementChild;
      if (chipSpan) chipSpan.textContent = `${hasA ? '[100]' : ''} ${hasB ? '[200]' : ''}`.trim();
    });
    const lockBtn = document.getElementById('p-wager-lock');
    if (lockBtn) lockBtn.disabled = !(this.chipASlot && this.chipBSlot);
  }

  _refreshOrderList() {
    document.querySelectorAll('[data-order-item]').forEach((btn) => {
      const origIdx = Number(btn.getAttribute('data-order-item'));
      const pos = this.orderDraft.indexOf(origIdx);
      btn.classList.toggle('selected', pos >= 0);
      const badge = btn.querySelector('.order-badge');
      if (badge) badge.textContent = pos >= 0 ? String(pos + 1) : '·';
    });
    const lockBtn = document.getElementById('p-order-lock');
    if (lockBtn) lockBtn.disabled = this.orderDraft.length !== 4;
  }
}
