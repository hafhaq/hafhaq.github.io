// Mobile Phone / Tablet Controller UI for PINPOINT
import { AVATARS, PLAYER_COLORS, getPlayerColor, renderAvatarBadge } from './avatars.js';
import { AudioFX } from './audio.js?v=2';
import { formatDistance } from './geo-math.js';
import { PACKS, getPackCount, getPackMeta } from './locations.js';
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

function formatClock(secTotal) {
  const s = Math.max(0, Math.floor(secTotal));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function createPhoneTileLayer(L) {
  const primary = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    {
      maxZoom: 18,
      attribution: 'Tiles &copy; Esri'
    }
  );
  let fallbackTriggered = false;
  let errorCount = 0;
  primary.on('tileerror', () => {
    errorCount += 1;
    if (!fallbackTriggered && errorCount >= 4 && primary._map) {
      fallbackTriggered = true;
      const map = primary._map;
      map.removeLayer(primary);
      L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=en', {
        subdomains: '0123',
        maxZoom: 19,
        attribution: '&copy; Google Maps'
      }).addTo(map);
    }
  });
  return primary;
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
    this.colorId = Number.isInteger(matchingSaved?.colorId) ? matchingSaved.colorId : Math.floor(Math.random() * 5);

    this.transport = null;
    this.netStatus = 'idle';
    this.joined = false;
    this.joinError = '';
    this.isVip = false;
    this.state = null;
    this.priv = null;

    this.deadlineMs = 0;
    this.lastTickSec = -1;
    this.lastPhaseId = '';
    this.renderedViewKey = '';
    this.activeTab = 'map'; // 'map' | 'sv'

    this.draftPin = null; // { lat, lng }
    this.myLockedIn = false;
    this.guessMap = null;
    this.myMarker = null;
    this._lastDraftSentAt = 0;
    this._curtainTimers = [];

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
    this._clearCurtainTimers();
    this._destroyMap();
    if (this.transport) this.transport.destroy();
  }

  _clearCurtainTimers() {
    while (this._curtainTimers.length) {
      clearTimeout(this._curtainTimers.pop());
    }
  }

  _destroyMap() {
    if (this.guessMap) {
      try { this.guessMap.remove(); } catch (_) {}
      this.guessMap = null;
    }
    this.myMarker = null;
  }

  _startTimerLoop() {
    if (this._timerLoop) clearInterval(this._timerLoop);
    this._timerLoop = setInterval(() => {
      const el = document.getElementById('p-timer-badge');
      if (
        !el ||
        !this.deadlineMs ||
        this.state?.phase !== 'playing' ||
        this.state?.settings?.roundSec === 0
      ) {
        return;
      }
      const sec = Math.ceil(Math.max(0, this.deadlineMs - Date.now()) / 1000);
      const urgent = sec <= 10 && sec > 0;
      el.textContent = formatClock(sec);
      el.classList.toggle('urgent', urgent);

      if (urgent && sec !== this.lastTickSec) {
        this.lastTickSec = sec;
        try {
          if (sec === 10) {
            if (typeof AudioFX.warningAlarm === 'function') AudioFX.warningAlarm();
            else AudioFX.tick?.(true);
            navigator.vibrate?.([140, 70, 140]);
          } else {
            AudioFX.tick?.(sec <= 3);
            if (sec <= 3) navigator.vibrate?.(60);
          }
        } catch (_) {}
      } else if (sec > 10) {
        this.lastTickSec = -1;
      }
    }, 100);
  }

  renderJoinScreen() {
    this._destroyMap();
    this.renderedViewKey = 'join';
    this.root.innerHTML = `
      <div class="player-shell">
        <main class="player-scroll-main" style="justify-content:center;">
          <div class="atlas-panel player-card anim-pop">
            <div style="text-align:center;margin-bottom:18px;">
              <div style="font-size:1.9rem;line-height:1;">🧭</div>
              <h1 style="margin:4px 0 2px;font-family:var(--font-display);font-size:1.85rem;letter-spacing:0.08em;">JOIN PINPOINT</h1>
              <div style="font-size:0.84rem;color:var(--text-muted);">Enter the room code shown on the TV</div>
            </div>

            ${this.joinError ? `<div class="feedback-error" style="margin-bottom:14px;">${esc(this.joinError)}</div>` : ''}

            <form id="join-form" style="display:flex;flex-direction:column;gap:14px;">
              <div>
                <label class="field-label" for="join-code">4-Letter Room Code</label>
                <input id="join-code" class="text-input text-input-code" maxlength="4" autocomplete="off" autocorrect="off" autocapitalize="characters" placeholder="ABCD" value="${esc(this.roomCode)}" required />
              </div>

              <div>
                <label class="field-label" for="join-name">Explorer Name</label>
                <input id="join-name" class="text-input" maxlength="14" autocomplete="given-name" placeholder="e.g. Maya, Omar…" value="${esc(this.playerName)}" required />
              </div>

              <div>
                <span class="field-label">Choose Emblem</span>
                <div class="picker-grid" id="avatar-picker">
                  ${AVATARS.map((av) => `
                    <button type="button" class="picker-item ${this.avatarId === av.id ? 'selected' : ''}" data-pick-avatar="${av.id}" aria-label="${esc(av.name)}">
                      <span style="width:30px;height:30px;color:var(--brass-bright);display:inline-flex;">${av.svg}</span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <div>
                <span class="field-label">Pin Color</span>
                <div class="picker-colors" id="color-picker">
                  ${PLAYER_COLORS.map((c) => `
                    <button type="button" class="picker-item ${this.colorId === c.id ? 'selected' : ''}" data-pick-color="${c.id}" aria-label="${esc(c.name)}">
                      <span class="color-swatch" style="background:${c.hex};"></span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <button type="submit" class="btn btn-brass" id="join-submit-btn" ${this.netStatus === 'connecting' ? 'disabled' : ''}>
                ${this.netStatus === 'connecting' ? 'Connecting to Room…' : 'JOIN EXPEDITION →'}
              </button>
              <button type="button" class="btn btn-ghost btn-sm" id="join-back-btn">Back</button>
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
      this.joinError = '';
      this._connectAndJoin();
    });
  }

  async _connectAndJoin() {
    if (this.transport) {
      this.transport.destroy();
    }
    this.netStatus = 'connecting';
    if (!this.joined) this.renderJoinScreen();

    this.transport = new PlayerTransport({
      roomCode: this.roomCode,
      playerId: this.playerId,
      preferredBrokerIndex: this.brokerHint,
      onHostMessage: (msg) => this._handleHostMessage(msg),
      onStatusChange: (status) => {
        this.netStatus = status;
        const dot = document.getElementById('p-net-dot');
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
        this.joinError = `Could not find Room "${this.roomCode}". Check the code on the TV and try again.`;
      }
      this.netStatus = 'idle';
      this.renderJoinScreen();
    }
  }

  _handleHostMessage(msg) {
    if (!msg || !msg.type) return;

    if (msg.type === 'JOIN_OK') {
      this.joined = true;
      this.joinError = '';
      this.isVip = Boolean(msg.isVip);
      if (Number.isInteger(msg.colorId)) this.colorId = msg.colorId;
      savePlayerSession({
        roomCode: this.roomCode,
        playerId: this.playerId,
        name: this.playerName,
        avatarId: this.avatarId,
        colorId: this.colorId
      });
      AudioFX.join();
      if (msg.snapshot) {
        this._applySnapshot(msg.snapshot);
      }
      return;
    }

    if (msg.type === 'JOIN_ERR') {
      this.joinError = msg.reason || 'Unable to join room.';
      this.joined = false;
      this.transport?.destroy();
      this.netStatus = 'idle';
      this.renderJoinScreen();
      return;
    }

    if (msg.type === 'KICKED') {
      clearPlayerSession();
      this.joined = false;
      this.transport?.destroy();
      this.joinError = 'You were removed from the room by the host.';
      this.renderJoinScreen();
      return;
    }

    if (msg.type === 'PRIV_STATE') {
      this.priv = msg;
      this.isVip = Boolean(msg.isVip);
      if (Number.isInteger(msg.colorId)) this.colorId = msg.colorId;
      if (this.state?.phase === 'playing' && msg.spotSerial === this.state.spotSerial) {
        if (msg.lockedIn) {
          this.myLockedIn = true;
          if (msg.guess) this.draftPin = { ...msg.guess };
        } else if (!this.draftPin && msg.draft) {
          this.draftPin = { ...msg.draft };
        }
      }
      this.render();
      return;
    }

    if (msg.type === 'SYNC' && msg.snapshot) {
      this._applySnapshot(msg.snapshot);
    }
  }

  _applySnapshot(snap) {
    this.state = snap;
    this.deadlineMs = snap.remainingMs > 0 ? Date.now() + snap.remainingMs : 0;
    const phaseId = `${snap.phase}-${snap.roundNum}-${snap.phaseSerial || 0}`;
    if (phaseId !== this.lastPhaseId) {
      this.lastPhaseId = phaseId;
      this.lastTickSec = -1;
    }
    const me = snap.players?.find((p) => p.id === this.playerId);
    if (me) {
      this.isVip = Boolean(me.isVip);
      this.colorId = me.colorId;
      if (snap.phase === 'playing') {
        this.myLockedIn = Boolean(me.lockedIn);
      }
    }
    this.render();
  }

  _renderHeader(s) {
    const me = s.players?.find((p) => p.id === this.playerId) || {
      id: this.playerId,
      name: this.playerName,
      avatarId: this.avatarId,
      colorId: this.colorId
    };
    const roundLabel =
      s.phase === 'lobby'
        ? `ROOM ${s.roomCode}`
        : s.phase === 'podium'
        ? 'FINAL'
        : `R${s.roundNum}/${s.totalRounds}`;

    const isUnlimited = s.settings?.roundSec === 0;
    const timerHtml =
      s.phase === 'playing'
        ? `<span class="player-timer-badge ${isUnlimited ? 'unlimited' : ''}" id="p-timer-badge">${
            isUnlimited ? '∞' : formatClock(Math.ceil((s.remainingMs || 0) / 1000))
          }</span>`
        : '';

    const tabsHtml =
      s.phase === 'playing' && s.location?.svUrl
        ? `
          <div class="player-view-tabs">
            <button type="button" class="player-view-tab ${this.activeTab === 'map' ? 'active' : ''}" id="p-tab-map">Map</button>
            <button type="button" class="player-view-tab ${this.activeTab === 'sv' ? 'active' : ''}" id="p-tab-sv">360°</button>
          </div>
        `
        : '';

    return `
      <header class="player-header">
        <div class="player-head-left">
          ${renderAvatarBadge(me, 'sm')}
          <span class="player-head-name">${esc(me.name)}</span>
          <span class="conn-dot conn-${this.netStatus}" id="p-net-dot"></span>
        </div>
        <div class="player-head-center">
          <span class="player-round-badge">${esc(roundLabel)}</span>
          ${timerHtml}
        </div>
        ${tabsHtml || `<span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-muted);">${(me.score || 0).toLocaleString('en-US')} pts</span>`}
      </header>
    `;
  }

  render() {
    if (!this.joined || !this.state) return;
    const s = this.state;

    if (s.phase === 'playing') {
      const viewKey = `playing:${s.roundIndex}:${s.spotSerial}`;
      if (this.renderedViewKey === viewKey) {
        this._patchPlayingView(s);
        return;
      }
      this._destroyMap();
      this._clearCurtainTimers();
      this.renderedViewKey = viewKey;
      this.activeTab = 'map';
      const me = s.players?.find((p) => p.id === this.playerId);
      this.myLockedIn = Boolean(me?.lockedIn || (this.priv?.spotSerial === s.spotSerial && this.priv?.lockedIn));
      this.draftPin =
        this.priv?.spotSerial === s.spotSerial && (this.priv?.guess || this.priv?.draft)
          ? { ...(this.priv.guess || this.priv.draft) }
          : null;
      this._renderPlayingScreen(s);
      return;
    }

    this._destroyMap();
    this._clearCurtainTimers();

    if (s.phase === 'reveal') {
      const viewKey = `reveal:${s.roundIndex}:${s.spotSerial}`;
      if (this.renderedViewKey === viewKey) return;
      this.renderedViewKey = viewKey;
      this._renderRevealScreen(s);
      return;
    }

    if (s.phase === 'podium') {
      const viewKey = `podium:${s.phaseSerial}`;
      if (this.renderedViewKey === viewKey) return;
      this.renderedViewKey = viewKey;
      this._renderPodiumScreen(s);
      return;
    }

    // Lobby updates cleanly
    this.renderedViewKey = 'lobby';
    this._renderLobbyScreen(s);
  }

  _renderLobbyScreen(s) {
    const me = s.players.find((p) => p.id === this.playerId) || {
      name: this.playerName,
      avatarId: this.avatarId,
      colorId: this.colorId
    };
    const col = getPlayerColor(me.colorId);
    const pack = PACKS.find((pk) => pk.id === s.settings.packId) || PACKS[0];
    const timerStr = s.settings.roundSec === 0 ? 'Unlimited timer' : `${s.settings.roundSec / 60} min timer`;
    const canStart = this.isVip && s.players.length >= 2;

    this.root.innerHTML = `
      <div class="player-shell">
        ${this._renderHeader(s)}
        <main class="player-scroll-main">
          <div class="atlas-panel player-card anim-pop" style="display:flex;flex-direction:column;gap:16px;">
            <div style="display:flex;align-items:center;gap:14px;">
              ${renderAvatarBadge(me, 'lg')}
              <div>
                <h1 style="margin:0;font-family:var(--font-display);font-size:1.35rem;">${esc(me.name)}</h1>
                <div style="font-size:0.84rem;color:${col.light};font-weight:700;">
                  Pin Color: ${esc(col.name)}${this.isVip ? ' · ⭐ VIP' : ''}
                </div>
              </div>
            </div>

            <div style="padding:12px 14px;border-radius:14px;background:rgba(246,240,227,0.06);border:1px solid rgba(246,240,227,0.12);font-size:0.86rem;line-height:1.5;">
              <div><strong>Pack:</strong> ${pack.pool === 'gta' ? '🍁 GTA · ' : ''}${pack.icon} ${esc(pack.name)} (${getPackCount(pack.id)} spots)</div>
              <div><strong>Format:</strong> ${s.settings.totalRounds} Rounds · ${esc(timerStr)} · ${
                s.settings.scoringMode === 'closest' ? 'Closest Wins Round' : 'Points + 500 Closest'
              }</div>
              <div><strong>Phone View:</strong> ${s.settings.phoneStreetView ? 'Map + 360° Peek' : 'Map Only (Look at TV)'}</div>
            </div>

            <div>
              <span class="field-label">Explorers in Room (${s.players.length}/5)</span>
              <div style="display:flex;flex-direction:column;gap:7px;">
                ${s.players
                  .map(
                    (p) => `
                  <div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:11px;background:rgba(246,240,227,0.05);">
                    ${renderAvatarBadge(p, 'sm')}
                    <span style="font-weight:700;font-size:0.9rem;">${esc(p.name)}</span>
                    ${p.isVip ? '<span style="margin-left:auto;font-size:0.75rem;color:var(--brass-bright);font-weight:700;">VIP</span>' : ''}
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>

            ${
              this.isVip
                ? `<button class="btn btn-brass" id="p-vip-start-btn" ${canStart ? '' : 'disabled'}>
                    ${canStart ? 'START EXPEDITION →' : 'Waiting for at least 2 Explorers…'}
                  </button>`
                : `<div style="text-align:center;color:var(--text-muted);font-size:0.88rem;padding:6px 0;">
                    Look up at the TV! Waiting for host to launch…
                  </div>`
            }

            <button class="btn btn-ghost btn-sm" id="p-leave-btn">Leave Room</button>
          </div>
        </main>
      </div>
    `;

    document.getElementById('p-vip-start-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.transport?.send({ type: 'VIP_START' });
    });

    document.getElementById('p-leave-btn')?.addEventListener('click', () => {
      clearPlayerSession();
      this.joined = false;
      this.transport?.destroy();
      this.renderJoinScreen();
    });
  }

  _renderPlayingScreen(s) {
    const hasSv = Boolean(s.location?.svUrl);
    const mapView = getPackMeta(s.settings?.packId)?.mapView || { center: [20, 0], zoom: 2, resetLabel: '🌍 World' };
    this.root.innerHTML = `
      <div class="player-shell">
        ${this._renderHeader(s)}
        <div class="player-map-stage">
          <div id="player-map-pane" class="player-pane active-pane">
            <div id="player-leaflet-map" class="leaflet-host"></div>
            <button type="button" class="player-world-btn" id="p-world-zoom-btn">${esc(mapView.resetLabel || '🌍 World')}</button>
            <div class="player-bottom-bar" id="p-bottom-bar"></div>
          </div>
          ${
            hasSv
              ? `
            <div id="player-sv-pane" class="player-pane hidden-pane">
              <div class="sv-stage">
                <div class="sv-curtain" id="p-sv-curtain">
                  <div class="sv-spinner"></div>
                  <div style="font-weight:700;">Loading Street View…</div>
                </div>
                <iframe
                  id="p-sv-iframe"
                  class="sv-iframe"
                  src="${esc(s.location.svUrl)}"
                  allowfullscreen
                  referrerpolicy="no-referrer-when-downgrade"
                  title="Phone Street View"
                ></iframe>
              </div>
            </div>
          `
              : ''
          }
        </div>
      </div>
    `;

    document.getElementById('p-tab-map')?.addEventListener('click', () => this._switchPlayingTab('map'));
    document.getElementById('p-tab-sv')?.addEventListener('click', () => this._switchPlayingTab('sv'));

    if (hasSv) {
      const iframe = document.getElementById('p-sv-iframe');
      const curtain = document.getElementById('p-sv-curtain');
      let done = false;
      const hide = () => {
        if (done) return;
        done = true;
        curtain?.classList.add('hidden');
      };
      iframe?.addEventListener(
        'load',
        () => {
          const t = setTimeout(hide, 650);
          this._curtainTimers.push(t);
        },
        { once: true }
      );
      this._curtainTimers.push(setTimeout(hide, 3800));
    }

    this._initGuessMap();
    this._patchPlayingView(s);
  }

  _switchPlayingTab(tab) {
    AudioFX.tap();
    this.activeTab = tab;
    document.getElementById('p-tab-map')?.classList.toggle('active', tab === 'map');
    document.getElementById('p-tab-sv')?.classList.toggle('active', tab === 'sv');

    const mapPane = document.getElementById('player-map-pane');
    const svPane = document.getElementById('player-sv-pane');
    if (mapPane) {
      mapPane.classList.toggle('active-pane', tab === 'map');
      mapPane.classList.toggle('hidden-pane', tab !== 'map');
    }
    if (svPane) {
      svPane.classList.toggle('active-pane', tab === 'sv');
      svPane.classList.toggle('hidden-pane', tab !== 'sv');
    }

    if (tab === 'map') {
      setTimeout(() => this.guessMap?.invalidateSize(), 60);
    }
  }

  _initGuessMap() {
    const L = window.L;
    const container = document.getElementById('player-leaflet-map');
    if (!L || !container) return;

    const mapView = getPackMeta(this.state?.settings?.packId)?.mapView || {
      center: [20, 0],
      zoom: 2,
      resetLabel: '🌍 World'
    };

    const map = L.map(container, {
      center: mapView.center,
      zoom: mapView.zoom,
      minZoom: 1,
      maxZoom: 18,
      worldCopyJump: true,
      zoomControl: true
    });
    this.guessMap = map;
    createPhoneTileLayer(L).addTo(map);

    const placeOrMovePin = (lat, lng, fromClick = true) => {
      if (this.myLockedIn) return;
      const wrappedLng = ((((lng + 180) % 360) + 360) % 360) - 180;
      const clampedLat = Math.max(-85, Math.min(85, lat));
      this.draftPin = { lat: clampedLat, lng: wrappedLng };
      if (fromClick) AudioFX.pinDrop();

      const col = getPlayerColor(this.colorId);
      if (!this.myMarker) {
        const pinHtml = `
          <div class="pin-marker">
            <div class="pin-bubble" style="background:${col.hex};">
              <span class="pin-bubble-inner">${esc((this.playerName || 'P').slice(0, 1).toUpperCase())}</span>
            </div>
          </div>
        `;
        this.myMarker = L.marker([clampedLat, wrappedLng], {
          draggable: !this.myLockedIn,
          icon: L.divIcon({
            className: '',
            html: pinHtml,
            iconSize: [0, 0],
            iconAnchor: [0, 0]
          })
        }).addTo(map);

        this.myMarker.on('dragend', () => {
          const pos = this.myMarker.getLatLng();
          placeOrMovePin(pos.lat, pos.lng, false);
          this._sendDraftPin(true);
        });
      } else {
        this.myMarker.setLatLng([clampedLat, wrappedLng]);
      }

      this._sendDraftPin(false);
      this._renderBottomGuessBar(this.state);
    };

    if (this.draftPin) {
      placeOrMovePin(this.draftPin.lat, this.draftPin.lng, false);
      if (this.myLockedIn) this.myMarker?.dragging?.disable();
    }

    map.on('click', (e) => {
      placeOrMovePin(e.latlng.lat, e.latlng.lng, true);
    });

    document.getElementById('p-world-zoom-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      map.setView(mapView.center, mapView.zoom);
    });

    setTimeout(() => map.invalidateSize(), 60);
  }

  _sendDraftPin(force = false) {
    if (!this.draftPin || this.myLockedIn || !this.transport) return;
    const now = Date.now();
    if (!force && now - this._lastDraftSentAt < 450) return;
    this._lastDraftSentAt = now;
    this.transport.send({
      type: 'PIN_DRAFT',
      lat: this.draftPin.lat,
      lng: this.draftPin.lng
    });
  }

  _patchPlayingView(s) {
    const waitingCount = (s.players || []).filter((p) => (p.isBot || p.connected) && !p.lockedIn).length;
    this._renderBottomGuessBar(s, waitingCount);
  }

  _renderBottomGuessBar(s, waitingCount = null) {
    const bar = document.getElementById('p-bottom-bar');
    if (!bar) return;

    if (this.myLockedIn) {
      const waitMsg =
        waitingCount === null || waitingCount <= 0
          ? 'All explorers locked in! Revealing…'
          : `Waiting for ${waitingCount} other explorer${waitingCount === 1 ? '' : 's'}…`;
      bar.innerHTML = `
        <div class="player-locked-banner anim-pop">
          ✓ Pin Locked In! ${esc(waitMsg)}
        </div>
      `;
      return;
    }

    const coordText = this.draftPin
      ? `Pin placed (${this.draftPin.lat.toFixed(2)}°, ${this.draftPin.lng.toFixed(2)}°) · Drag or tap to adjust`
      : 'Tap anywhere on the map to drop your pin';

    bar.innerHTML = `
      <div class="player-coord-pill">${esc(coordText)}</div>
      <button type="button" class="btn btn-terracotta player-lock-btn" id="p-lock-guess-btn" ${this.draftPin ? '' : 'disabled'}>
        ${this.draftPin ? 'LOCK IN GUESS 📍' : 'DROP PIN ON MAP FIRST'}
      </button>
    `;

    document.getElementById('p-lock-guess-btn')?.addEventListener('click', () => {
      if (!this.draftPin || this.myLockedIn) return;
      AudioFX.lockIn();
      this.myLockedIn = true;
      this.myMarker?.dragging?.disable();
      this.transport?.send({
        type: 'LOCK_GUESS',
        lat: this.draftPin.lat,
        lng: this.draftPin.lng
      });
      this._renderBottomGuessBar(this.state);
    });
  }

  _renderRevealScreen(s) {
    const rev = s.reveal;
    if (!rev) return;
    const loc = rev.location;
    const myRes = rev.results.find((r) => r.playerId === this.playerId) || this.priv?.myResult;
    const isLast = s.roundNum >= s.totalRounds;

    const distText =
      myRes && myRes.distanceKm !== null
        ? formatDistance(myRes.distanceKm).compact
        : 'Time expired — no pin dropped';
    const ptsText =
      !myRes || myRes.distanceKm === null
        ? '0 pts'
        : s.settings.scoringMode === 'closest'
        ? myRes.isClosest
          ? '🏆 Round Win!'
          : `#${myRes.rank} · +${myRes.basePoints} pts`
        : `+${myRes.roundPoints.toLocaleString('en-US')} pts${myRes.isClosest ? ' (includes +500 Closest!)' : ''}`;

    this.root.innerHTML = `
      <div class="player-shell">
        ${this._renderHeader(s)}
        <main class="player-scroll-main">
          <div class="atlas-panel player-card anim-pop" style="display:flex;flex-direction:column;gap:12px;">
            <div class="player-verdict-banner ${myRes?.isClosest ? 'closest' : ''}">
              <div style="font-size:0.78rem;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:var(--brass-bright);">
                ${myRes?.isClosest ? '🏆 CLOSEST PIN OF THE ROUND!' : myRes?.rank ? `Round Rank #${myRes.rank}` : 'Round Complete'}
              </div>
              <div class="player-verdict-dist">${esc(distText)}</div>
              <div class="player-verdict-pts">${esc(ptsText)}</div>
            </div>

            <div class="parchment-card reveal-loc-card">
              <h1 class="reveal-loc-place" style="font-size:1.15rem;">${esc(loc.flag)} ${esc(loc.name)}</h1>
              <div class="reveal-loc-sub">${esc(loc.district ? `${loc.district}, ${loc.city}` : `${loc.city}, ${loc.country}`)}</div>
              <p class="reveal-loc-clue">${esc(loc.clue)}</p>
            </div>

            <div>
              <span class="field-label">Round Results</span>
              <div class="reveal-ranks-list">
                ${rev.results
                  .map((r) => {
                    const d = r.distanceKm !== null ? formatDistance(r.distanceKm).primary : '—';
                    return `
                      <div class="reveal-rank-row ${r.playerId === this.playerId ? 'winner' : ''}">
                        <div class="reveal-rank-left">
                          ${renderAvatarBadge(r, 'xs')}
                          <span class="reveal-rank-name">${r.rank ? `#${r.rank} ` : ''}${esc(r.name)}${r.isClosest ? ' 🏆' : ''}</span>
                        </div>
                        <span class="reveal-rank-dist">${esc(d)}</span>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            ${
              this.isVip
                ? `<button class="btn btn-brass" id="p-vip-next-btn">
                    ${isLast ? 'FINAL PODIUM →' : 'NEXT ROUND →'}
                  </button>`
                : `<div style="text-align:center;color:var(--text-muted);font-size:0.86rem;">
                    Check the TV map for everyone’s pins!
                  </div>`
            }
          </div>
        </main>
      </div>
    `;

    document.getElementById('p-vip-next-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.transport?.send({ type: 'VIP_ADVANCE' });
    });
  }

  _renderPodiumScreen(s) {
    const pod = s.podium;
    if (!pod) return;
    const me = pod.standings.find((p) => p.id === this.playerId);

    this.root.innerHTML = `
      <div class="player-shell">
        ${this._renderHeader(s)}
        <main class="player-scroll-main">
          <div class="atlas-panel player-card anim-pop" style="display:flex;flex-direction:column;gap:14px;">
            <div class="player-verdict-banner ${me?.rank === 1 ? 'closest' : ''}">
              <div style="font-size:2rem;line-height:1;">${me?.rank === 1 ? '👑' : me?.rank === 2 ? '🥈' : '🧭'}</div>
              <h1 style="margin:6px 0 2px;font-family:var(--font-display);font-size:1.45rem;">
                ${me?.rank === 1 ? 'Grand Cartographer!' : `Finished #${me?.rank || '-'}`}
              </h1>
              <div style="font-family:var(--font-mono);font-size:1.05rem;color:var(--brass-bright);font-weight:700;">
                ${me ? `${me.score.toLocaleString('en-US')} pts · ${me.roundWins} round wins` : ''}
              </div>
              ${
                me && me.avgDistanceKm !== null
                  ? `<div style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">Average off target: ${esc(formatDistance(me.avgDistanceKm).compact)}</div>`
                  : ''
              }
            </div>

            <div>
              <span class="field-label">Final Standings</span>
              <div class="reveal-ranks-list">
                ${pod.standings
                  .map(
                    (p) => `
                  <div class="reveal-rank-row ${p.id === this.playerId ? 'winner' : ''}">
                    <div class="reveal-rank-left">
                      ${renderAvatarBadge(p, 'sm')}
                      <div>
                        <div class="reveal-rank-name">#${p.rank} ${esc(p.name)}</div>
                        <div class="reveal-rank-dist">${p.roundWins} wins</div>
                      </div>
                    </div>
                    <div class="reveal-pts-delta" style="color:var(--brass-bright);">${p.score.toLocaleString('en-US')} pts</div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>

            ${
              this.isVip
                ? `<button class="btn btn-brass" id="p-vip-again-btn">PLAY AGAIN →</button>`
                : ''
            }
            <button class="btn btn-ghost btn-sm" id="p-podium-leave-btn">Leave Room</button>
          </div>
        </main>
      </div>
    `;

    document.getElementById('p-vip-again-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.transport?.send({ type: 'VIP_PLAY_AGAIN' });
    });
    document.getElementById('p-podium-leave-btn')?.addEventListener('click', () => {
      clearPlayerSession();
      this.joined = false;
      this.transport?.destroy();
      this.renderJoinScreen();
    });
  }
}
