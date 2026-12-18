// TV Host Renderer for PINPOINT (16:9 Living Room Display)
import { renderAvatarBadge, getPlayerColor } from './avatars.js';
import { AudioFX } from './audio.js?v=2';
import { HostTransport, generateRoomCode } from './net.js';
import { formatDistance, unwrapLngNear, greatCirclePath } from './geo-math.js';
import {
  PACKS,
  PACK_CATEGORIES,
  GTA_SUBCATEGORIES,
  GTA_LOCATIONS,
  getPackCount,
  getPackMeta
} from './locations.js';
import {
  GameEngine,
  MIN_PLAYERS,
  MAX_PLAYERS,
  ROUND_OPTIONS,
  TIMER_OPTIONS
} from './engine.js?v=2';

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

function getBaseUrls() {
  const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  if (!isHttp || !window.location.host) {
    return {
      fullBase: 'https://hafhaq.github.io/geo/',
      shortHost: 'hafhaq.github.io/geo'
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

function createBaseTileLayer(L) {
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

export class TVController {
  constructor(rootEl, onBackToLanding) {
    this.root = rootEl;
    this.onBackToLanding = onBackToLanding;
    this.roomCode = generateRoomCode();
    this.netStatus = 'connecting';
    this.brokerIndex = 0;
    this.state = null;

    this.packCategory = 'all';
    this.gtaSubCategory = 'all';
    this.packModalOpen = false;
    this.packSearchQuery = '';
    this._packScrollTop = 0;

    this.renderedViewKey = '';
    this.lastPhaseId = '';
    this.deadlineMs = 0;
    this.durationMs = 0;
    this.lastTickSec = -1;
    this.confettiDoneForPhase = '';

    this.revealMap = null;
    this.journeyMap = null;
    this._curtainTimers = [];

    this.transport = new HostTransport(
      this.roomCode,
      (msg) => this.engine.handleClientMessage(msg),
      (status, bIdx) => {
        const brokerChanged = this.brokerIndex !== bIdx;
        this.netStatus = status;
        this.brokerIndex = bIdx;
        this._patchHudStatus();
        if (brokerChanged && this.state?.phase === 'lobby') {
          this.renderedViewKey = '';
          this.render();
        }
      }
    );

    this.engine = new GameEngine({
      roomCode: this.roomCode,
      transport: this.transport,
      onStateChange: (snap) => this._onState(snap)
    });

    this._onKeyDown = (e) => {
      if (e.key === 'Escape' && this.packModalOpen) {
        this.packModalOpen = false;
        this.render();
        return;
      }
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        if (this.state?.phase === 'reveal' || this.state?.phase === 'podium') {
          e.preventDefault();
          AudioFX.unlock();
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

    this._onState(this.engine.getHostSnapshot());
    this.engine.startHeartbeat();
    await this.transport.connect();
    this.engine.broadcastSync();
    this._startTimerLoop();
  }

  destroy() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('beforeunload', this._onBeforeUnload);
    if (this._timerLoop) clearInterval(this._timerLoop);
    this._clearCurtainTimers();
    this._destroyMaps();
    this.engine.destroy();
    this.transport.destroy();
  }

  _clearCurtainTimers() {
    while (this._curtainTimers.length) {
      clearTimeout(this._curtainTimers.pop());
    }
  }

  _destroyMaps() {
    if (this.revealMap) {
      try { this.revealMap.remove(); } catch (_) {}
      this.revealMap = null;
    }
    if (this.journeyMap) {
      try { this.journeyMap.remove(); } catch (_) {}
      this.journeyMap = null;
    }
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
      if (!this.state || this.state.phase !== 'playing' || this.state.settings?.roundSec === 0) return;
      const fill = document.getElementById('tv-timer-fill');
      const num = document.getElementById('tv-timer-num');
      if (!fill || !num || !this.deadlineMs || !this.durationMs) return;
      const wrap = fill.closest('.tv-timer-wrap');
      const banner = document.getElementById('tv-urgent-banner');
      const rem = Math.max(0, this.deadlineMs - Date.now());
      const pct = Math.max(0, Math.min(100, (rem / this.durationMs) * 100));
      const sec = Math.ceil(rem / 1000);
      const urgent = sec <= 10 && sec > 0;
      fill.style.width = `${pct.toFixed(1)}%`;
      fill.classList.toggle('urgent', urgent);
      num.classList.toggle('urgent', urgent);
      wrap?.classList.toggle('urgent', urgent);
      num.textContent = formatClock(sec);

      if (banner) {
        if (urgent) {
          banner.classList.remove('hidden');
          banner.classList.toggle('critical', sec <= 5);
          banner.textContent = `⏰ ${sec} SECOND${sec === 1 ? '' : 'S'} LEFT — LOCK IN YOUR PIN!`;
        } else {
          banner.classList.add('hidden');
          banner.classList.remove('critical');
        }
      }

      if (urgent && sec !== this.lastTickSec) {
        this.lastTickSec = sec;
        try {
          if (sec === 10) {
            if (typeof AudioFX.warningAlarm === 'function') AudioFX.warningAlarm();
            else AudioFX.tick?.(true);
          } else {
            AudioFX.tick?.(sec <= 3);
          }
        } catch (_) {}
      } else if (sec > 10) {
        this.lastTickSec = -1;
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
          ? 'Connection Error'
          : 'Connecting…';
    }
  }

  _patchMuteButton() {
    const btn = document.getElementById('tv-mute-btn');
    if (btn) btn.textContent = AudioFX.muted ? '🔇 Unmute' : '🔊 Mute';
  }

  _spawnConfetti() {
    const layer = document.getElementById('confetti-layer');
    if (!layer) return;
    layer.innerHTML = '';
    const colors = ['#F0C160', '#D89F3C', '#10B981', '#2563EB', '#E63946', '#F6F0E3'];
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

  _renderHud(s) {
    const roundBadge =
      s.phase === 'lobby'
        ? 'Lobby · Gathering'
        : s.phase === 'podium'
        ? 'Grand Expedition Podium'
        : `Round ${s.roundNum} of ${s.totalRounds}`;

    const isUnlimited = s.settings?.roundSec === 0;
    const timerBlock =
      s.phase === 'playing'
        ? `
          <div class="tv-timer-wrap">
            <span class="tv-timer-num ${isUnlimited ? 'unlimited' : ''}" id="tv-timer-num">${
              isUnlimited ? '∞ No Limit' : formatClock(Math.ceil((s.remainingMs || 0) / 1000))
            }</span>
            <div class="tv-timer-track"><div class="tv-timer-fill ${isUnlimited ? 'unlimited' : ''}" id="tv-timer-fill"></div></div>
          </div>
          <div class="tv-lock-strip" id="tv-lock-strip">
            ${this._renderLockPillsHtml(s.players)}
          </div>
        `
        : '';

    const playingActions =
      s.phase === 'playing'
        ? `
          <button class="btn btn-ghost btn-sm" id="tv-reset-view-btn" title="Reset panorama facing">↺ Reset View</button>
          <button class="btn btn-ghost btn-sm" id="tv-skip-spot-btn" title="Load a different location">Skip Spot</button>
          <button class="btn btn-brass btn-sm" id="tv-force-reveal-btn">Reveal Now</button>
        `
        : '';

    const lobbyExit =
      s.phase === 'lobby'
        ? `<button class="btn btn-ghost btn-sm" id="tv-exit-btn">Exit</button>`
        : '';

    return `
      <header class="tv-hud">
        <div class="tv-hud-left">
          <span class="tv-brand">🧭 PINPOINT</span>
          <span class="tv-round-pill">${esc(roundBadge)}</span>
          <span class="tv-room-chip">ROOM ${esc(s.roomCode)}</span>
        </div>
        <div class="tv-hud-center">${timerBlock}</div>
        <div class="tv-hud-right">
          ${playingActions}
          <div class="tv-net-status">
            <span class="conn-dot conn-${this.netStatus}" id="tv-net-dot"></span>
            <span id="tv-net-label">${
              this.netStatus === 'connected'
                ? 'Live Relay Ready'
                : this.netStatus === 'error'
                ? 'Connection Error'
                : 'Connecting…'
            }</span>
          </div>
          <button class="btn btn-ghost btn-sm" id="tv-mute-btn">${AudioFX.muted ? '🔇 Unmute' : '🔊 Mute'}</button>
          <button class="btn btn-ghost btn-sm" id="tv-fs-btn">⛶</button>
          ${lobbyExit}
        </div>
      </header>
    `;
  }

  _renderLockPillsHtml(players) {
    return players
      .map((p) => {
        const cls = p.lockedIn ? 'locked' : !p.connected && !p.isBot ? 'offline' : '';
        const mark = p.lockedIn ? ' ✓' : '';
        return `
          <span class="tv-lock-pill ${cls}">
            ${renderAvatarBadge(p, 'xs')}
            <span>${esc(p.name)}${mark}</span>
          </span>
        `;
      })
      .join('');
  }

  _patchPlayingHud(s) {
    const strip = document.getElementById('tv-lock-strip');
    if (strip) {
      strip.innerHTML = this._renderLockPillsHtml(s.players);
    }
  }

  _wireHudActions() {
    document.getElementById('tv-mute-btn')?.addEventListener('click', () => {
      AudioFX.toggleMute();
      this._patchMuteButton();
    });
    document.getElementById('tv-fs-btn')?.addEventListener('click', () => {
      this.toggleFullscreen();
    });
    document.getElementById('tv-exit-btn')?.addEventListener('click', () => {
      this.destroy();
      this.onBackToLanding();
    });
    document.getElementById('tv-reset-view-btn')?.addEventListener('click', () => {
      this._reloadStreetViewIframe();
    });
    document.getElementById('tv-skip-spot-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.engine.skipLocation();
    });
    document.getElementById('tv-force-reveal-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.engine.forceReveal();
    });
  }

  _reloadStreetViewIframe() {
    const iframe = document.getElementById('tv-sv-iframe');
    const curtain = document.getElementById('tv-sv-curtain');
    if (!iframe || !this.state?.location?.svUrl) return;
    if (curtain) curtain.classList.remove('hidden');
    iframe.src = this.state.location.svUrl;
    this._scheduleCurtainHide(iframe, curtain);
  }

  _scheduleCurtainHide(iframe, curtain) {
    this._clearCurtainTimers();
    if (!curtain) return;
    let done = false;
    const hide = () => {
      if (done) return;
      done = true;
      curtain.classList.add('hidden');
    };
    iframe?.addEventListener(
      'load',
      () => {
        const t = setTimeout(hide, 650);
        this._curtainTimers.push(t);
      },
      { once: true }
    );
    const fallback = setTimeout(hide, 3800);
    this._curtainTimers.push(fallback);
  }

  render() {
    const s = this.state;
    if (!s) return;

    if (s.phase === 'playing') {
      const viewKey = `playing:${s.roundIndex}:${s.spotSerial}`;
      if (this.renderedViewKey === viewKey) {
        // Keep Street View iframe untouched! Only patch lock-in pills.
        this._patchPlayingHud(s);
        return;
      }
      this._destroyMaps();
      this.renderedViewKey = viewKey;
      this.root.innerHTML = `
        <div class="tv-shell">
          ${this._renderHud(s)}
          <main class="tv-stage">
            <div class="sv-stage">
              <div class="sv-curtain" id="tv-sv-curtain">
                <div class="sv-spinner"></div>
                <div style="font-family:var(--font-display);font-size:1.3rem;font-weight:700;">Dropping into Round ${s.roundNum}…</div>
                <div style="color:var(--text-muted);font-size:0.9rem;">Drag the panorama on the TV or drop your pin from your phone!</div>
              </div>
              <iframe
                id="tv-sv-iframe"
                class="sv-iframe"
                src="${esc(s.location?.svUrl || '')}"
                allowfullscreen
                referrerpolicy="no-referrer-when-downgrade"
                title="360 Street View Panorama"
              ></iframe>
              <div class="sv-urgent-banner hidden" id="tv-urgent-banner" role="alert" aria-live="assertive"></div>
              <div class="sv-floating-tip">🖱 Drag to look around 360° · Use arrows to move · Drop your pin on your phone</div>
            </div>
          </main>
        </div>
      `;
      this._wireHudActions();
      this._scheduleCurtainHide(
        document.getElementById('tv-sv-iframe'),
        document.getElementById('tv-sv-curtain')
      );
      return;
    }

    if (s.phase === 'reveal') {
      const viewKey = `reveal:${s.roundIndex}:${s.spotSerial}`;
      if (this.renderedViewKey === viewKey) return;
      this._destroyMaps();
      this._clearCurtainTimers();
      this.renderedViewKey = viewKey;
      this._renderRevealScreen(s);
      return;
    }

    if (s.phase === 'podium') {
      const viewKey = `podium:${s.phaseSerial}`;
      if (this.renderedViewKey === viewKey) return;
      this._destroyMaps();
      this._clearCurtainTimers();
      this.renderedViewKey = viewKey;
      this._renderPodiumScreen(s);
      return;
    }

    // Lobby phase
    this._destroyMaps();
    this._clearCurtainTimers();
    this.renderedViewKey = 'lobby';
    this._renderLobbyScreen(s);
  }

  _filterPacks(category = 'all', query = '', gtaSub = 'all', { inlineLobby = false } = {}) {
    const q = String(query || '').trim().toLowerCase();
    return PACKS.filter((pk) => {
      if (category === 'all') {
        if (inlineLobby && !q && pk.category === 'gta') return false;
      } else if (pk.category !== category) {
        return false;
      }
      if (category === 'gta' && gtaSub && gtaSub !== 'all' && pk.gtaGroup !== gtaSub) {
        return false;
      }
      if (!q) return true;
      return (
        pk.name.toLowerCase().includes(q) ||
        pk.subtitle.toLowerCase().includes(q) ||
        pk.id.toLowerCase().includes(q) ||
        (pk.pool === 'gta' && 'greater toronto area gta canada'.includes(q))
      );
    });
  }

  _renderPackCardHtml(pk, activeId) {
    const count = getPackCount(pk.id);
    return `
      <button type="button" class="tv-pack-btn ${activeId === pk.id ? 'active' : ''}" data-pack-id="${esc(pk.id)}">
        <span style="font-size:1.3rem;line-height:1;flex-shrink:0;">${pk.icon}</span>
        <span class="tv-pack-body">
          <span class="tv-pack-top">
            <span class="tv-pack-name">${esc(pk.name)}</span>
            <span class="tv-pack-count">${count}</span>
          </span>
          <span class="tv-pack-sub">${esc(pk.subtitle)}</span>
        </span>
      </button>
    `;
  }

  _renderLobbyScreen(s) {
    const prevScroll = document.getElementById('tv-pack-scroll');
    if (prevScroll) this._packScrollTop = prevScroll.scrollTop;

    const { fullBase, shortHost } = getBaseUrls();
    const joinUrl = `${fullBase}?room=${s.roomCode}&b=${this.brokerIndex}`;
    const qrSvg = buildQrSvg(joinUrl);
    const botCount = s.players.filter((p) => p.isBot).length;
    const canStart = s.players.length >= MIN_PLAYERS;

    const slots = [];
    for (let i = 0; i < MAX_PLAYERS; i++) {
      const p = s.players[i];
      if (p) {
        const col = getPlayerColor(p.colorId);
        const role = p.isBot ? 'Bot' : p.isVip ? 'VIP Host' : col.name;
        slots.push(`
          <div class="tv-player-slot filled anim-pop" style="border-color:${col.hex}66;">
            <button class="tv-slot-kick" data-kick-id="${esc(p.id)}" title="Remove ${esc(p.name)}">×</button>
            ${renderAvatarBadge(p, 'md')}
            <div class="tv-slot-name">${esc(p.name)}</div>
            <div class="tv-slot-role" style="color:${col.light};">${esc(role)}</div>
          </div>
        `);
      } else {
        slots.push(`
          <div class="tv-player-slot empty">
            <div style="font-size:1.35rem;opacity:0.45;">📍</div>
            <div style="font-size:0.8rem;font-weight:700;">Slot ${i + 1}</div>
            <div style="font-size:0.72rem;opacity:0.72;">Scan QR to join</div>
          </div>
        `);
      }
    }

    const roundLabel = (r) => {
      if (s.settings.roundSec === 0) return `${r} Rounds`;
      if (s.settings.roundSec === 120) return `${r} (~${r === 5 ? 12 : r === 8 ? 20 : 25}m)`;
      const estMin = Math.round(r * ((s.settings.roundSec / 60) * 0.85 + 0.5));
      return `${r} (~${estMin}m)`;
    };
    const timerLabel = (sec) => {
      if (sec === 0) return '∞ Unlimited';
      if (sec === 60) return '1:00';
      if (sec === 120) return '2:00';
      if (sec === 180) return '3:00';
      if (sec === 300) return '5:00';
      if (sec === 600) return '10:00';
      return `${Math.round(sec / 60)}:00`;
    };

    const shortCatLabel = (cat) => {
      if (cat.id === 'all') return 'All';
      if (cat.id === 'gta') return '🍁 GTA';
      if (cat.id === 'global') return 'Global';
      if (cat.id === 'themes') return 'Themes';
      return cat.label;
    };

    const activePack = PACKS.find((pk) => pk.id === s.settings.packId) || PACKS[0];
    const gtaPacks = PACKS.filter((pk) => pk.category === 'gta');
    const activeIsGta = activePack.category === 'gta';
    const inlinePacks = this._filterPacks(this.packCategory, '', this.gtaSubCategory, {
      inlineLobby: true
    });
    const modalPacks = this._filterPacks(this.packCategory, this.packSearchQuery, this.gtaSubCategory);

    const catCounts = new Map([['all', PACKS.length]]);
    for (const pk of PACKS) {
      catCounts.set(pk.category, (catCounts.get(pk.category) || 0) + 1);
    }

    const gtaSubCounts = new Map([['all', gtaPacks.length]]);
    for (const pk of gtaPacks) {
      gtaSubCounts.set(pk.gtaGroup, (gtaSubCounts.get(pk.gtaGroup) || 0) + 1);
    }

    const gtaFolderCardHtml =
      this.packCategory === 'all'
        ? `
          <button type="button" class="tv-pack-btn tv-pack-collection-card ${activeIsGta ? 'active' : ''}" id="tv-open-gta-folder-btn">
            <span style="font-size:1.5rem;line-height:1;flex-shrink:0;">🍁</span>
            <span class="tv-pack-body">
              <span class="tv-pack-top">
                <span class="tv-pack-name">Greater Toronto Area Destination Pack</span>
                <span class="tv-pack-collection-badge">${gtaPacks.length} Packs ›</span>
              </span>
              <span class="tv-pack-sub">${
                activeIsGta
                  ? `Selected: ${activePack.icon} ${esc(activePack.name)} · Browse all ${gtaPacks.length} GTA packs`
                  : `Toronto, Mississauga, Brampton, Markham, Vaughan, Oakville, Burlington & Durham (${GTA_LOCATIONS.length} spots)`
              }</span>
            </span>
          </button>
        `
        : '';

    const gtaSubbarHtml =
      this.packCategory === 'gta'
        ? `
          <div class="tv-gta-subbar">
            <button type="button" class="tv-gta-sub-pill tv-gta-back-pill" id="tv-gta-back-btn">← All</button>
            ${GTA_SUBCATEGORIES.map(
              (sub) => `
              <button type="button" class="tv-gta-sub-pill ${this.gtaSubCategory === sub.id ? 'active' : ''}" data-gta-sub="${esc(sub.id)}">
                ${esc(sub.label)} (${gtaSubCounts.get(sub.id) || 0})
              </button>
            `
            ).join('')}
          </div>
        `
        : '';

    const modalHtml = this.packModalOpen
      ? `
        <div class="pack-modal-backdrop" id="tv-pack-modal">
          <div class="atlas-panel pack-modal anim-pop" role="dialog" aria-modal="true" aria-label="Destination Pack Atlas">
            <div class="pack-modal-head">
              <div>
                <h2 class="tv-panel-title" style="font-size:1.35rem;">Destination Pack Atlas (${PACKS.length} Packs)</h2>
                <div style="font-size:0.84rem;color:var(--text-muted);">
                  Selected: ${activePack.icon} <strong style="color:var(--parchment);">${esc(activePack.name)}</strong> (${getPackCount(activePack.id)} locations)
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" id="tv-close-pack-modal-btn">✕ Close (Esc)</button>
            </div>

            <div class="pack-modal-controls">
              <div class="tv-cat-pills">
                ${PACK_CATEGORIES.map(
                  (cat) => `
                  <button type="button" class="tv-cat-pill ${this.packCategory === cat.id ? 'active' : ''}" data-cat-id="${esc(cat.id)}">
                    ${esc(cat.label)} (${catCounts.get(cat.id) || 0})
                  </button>
                `
                ).join('')}
              </div>
              <input
                type="search"
                id="tv-pack-search"
                class="pack-search-input"
                placeholder="Search Toronto, Mississauga, country, theme…"
                value="${esc(this.packSearchQuery)}"
              />
            </div>

            ${
              this.packCategory === 'gta'
                ? `
                  <div class="tv-gta-subbar tv-gta-modal-subbar">
                    ${GTA_SUBCATEGORIES.map(
                      (sub) => `
                      <button type="button" class="tv-gta-sub-pill ${this.gtaSubCategory === sub.id ? 'active' : ''}" data-gta-sub="${esc(sub.id)}">
                        ${esc(sub.label)} (${gtaSubCounts.get(sub.id) || 0})
                      </button>
                    `
                    ).join('')}
                  </div>
                `
                : ''
            }

            <div class="pack-modal-grid-wrap">
              <div class="pack-modal-grid" id="tv-modal-pack-grid">
                ${
                  modalPacks.length > 0
                    ? modalPacks.map((pk) => this._renderPackCardHtml(pk, s.settings.packId)).join('')
                    : `<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--text-muted);">No packs match "${esc(this.packSearchQuery)}".</div>`
                }
              </div>
            </div>
          </div>
        </div>
      `
      : '';

    this.root.innerHTML = `
      <div class="tv-shell">
        ${this._renderHud(s)}
        <main class="tv-stage">
          <div class="tv-lobby">
            <section class="atlas-panel tv-join-card">
              <div>
                <h1 style="margin:0 0 4px;font-family:var(--font-display);font-size:1.4rem;">Join on Your Phone</h1>
                <div style="color:var(--text-muted);font-size:0.84rem;">Scan the QR code or visit the link</div>
              </div>
              <div class="tv-qr-box">${qrSvg || '<div style="color:#141B1F;padding:24px;">QR Ready</div>'}</div>
              <div>
                <div class="tv-code-label">4-Letter Room Code</div>
                <div class="tv-code-big">${esc(s.roomCode)}</div>
              </div>
              <div class="tv-url-text">${esc(shortHost)}</div>
              <div style="font-size:0.76rem;color:var(--text-muted);line-height:1.38;">
                Plug laptop into TV via HDMI · 2–5 Explorers · No app or account needed
              </div>
            </section>

            <div class="tv-lobby-right">
              <section class="atlas-panel tv-roster-panel">
                <div class="tv-panel-head">
                  <h2 class="tv-panel-title">Explorers (${s.players.length}/${MAX_PLAYERS})</h2>
                  <div style="display:flex;gap:8px;">
                    ${
                      botCount > 0
                        ? `<button class="btn btn-ghost btn-sm" id="tv-remove-bot-btn">− Remove Bot</button>`
                        : ''
                    }
                    <button class="btn btn-ghost btn-sm" id="tv-add-bot-btn" ${
                      botCount >= 3 || s.players.length >= MAX_PLAYERS ? 'disabled' : ''
                    }>+ Add Bot</button>
                  </div>
                </div>
                <div class="tv-slots-grid">${slots.join('')}</div>
              </section>

              <section class="atlas-panel tv-settings-panel">
                <div class="tv-settings-grid">
                  <div class="tv-pack-col">
                    <div class="tv-pack-toolbar">
                      <span class="tv-config-label">Destination Pack (${PACKS.length}) · ${activePack.icon} ${esc(activePack.name)}</span>
                      <button type="button" class="btn btn-ghost btn-xs" id="tv-open-pack-modal-btn">Browse All ${PACKS.length} ⊞</button>
                    </div>

                    <div class="tv-cat-pills">
                      ${PACK_CATEGORIES.map(
                        (cat) => `
                        <button type="button" class="tv-cat-pill ${this.packCategory === cat.id ? 'active' : ''}" data-cat-id="${esc(cat.id)}">
                          ${esc(shortCatLabel(cat))}
                        </button>
                      `
                      ).join('')}
                    </div>

                    ${gtaSubbarHtml}

                    <div class="tv-pack-scroll" id="tv-pack-scroll">
                      <div class="tv-pack-list" id="tv-lobby-pack-list">
                        ${gtaFolderCardHtml}
                        ${inlinePacks.map((pk) => this._renderPackCardHtml(pk, s.settings.packId)).join('')}
                      </div>
                    </div>
                  </div>

                  <div class="tv-config-col">
                    <div class="tv-config-group">
                      <span class="tv-config-label">Game Length</span>
                      <div class="tv-seg-row">
                        ${ROUND_OPTIONS.map(
                          (r) => `<button class="tv-seg-btn ${s.settings.totalRounds === r ? 'active' : ''}" data-rounds="${r}">${roundLabel(r)}</button>`
                        ).join('')}
                      </div>
                    </div>

                    <div class="tv-config-group">
                      <span class="tv-config-label">Round Timer</span>
                      <div class="tv-timer-grid">
                        ${TIMER_OPTIONS.map(
                          (sec) => `<button class="tv-seg-btn ${s.settings.roundSec === sec ? 'active' : ''}" data-timer="${sec}">${timerLabel(sec)}</button>`
                        ).join('')}
                      </div>
                    </div>

                    <div class="tv-config-group">
                      <span class="tv-config-label">Scoring & Phone View</span>
                      <div class="tv-seg-row">
                        <button class="tv-seg-btn ${s.settings.scoringMode === 'points' ? 'active' : ''}" data-scoring="points">Points (+500 Closest)</button>
                        <button class="tv-seg-btn ${s.settings.scoringMode === 'closest' ? 'active' : ''}" data-scoring="closest">Closest Wins Round</button>
                      </div>
                      <div class="tv-seg-row">
                        <button class="tv-seg-btn ${s.settings.phoneStreetView ? 'active' : ''}" data-phone-sv="1">Phone: Map + 360°</button>
                        <button class="tv-seg-btn ${!s.settings.phoneStreetView ? 'active' : ''}" data-phone-sv="0">Phone: Map Only (TV 360°)</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="tv-lobby-footer">
                  <div class="tv-lobby-hint">
                    ${
                      canStart
                        ? 'Ready to launch! Host or VIP player can start the expedition.'
                        : `Waiting for at least ${MIN_PLAYERS} explorers (or add a bot to test solo).`
                    }
                  </div>
                  <button class="btn btn-brass" id="tv-start-btn" ${canStart ? '' : 'disabled'}>
                    START EXPEDITION →
                  </button>
                </div>
              </section>
            </div>
          </div>
        </main>
        ${modalHtml}
      </div>
    `;

    const scrollEl = document.getElementById('tv-pack-scroll');
    if (scrollEl && this._packScrollTop > 0) {
      scrollEl.scrollTop = this._packScrollTop;
    }

    this._wireHudActions();
    this._wireLobbyActions(s);
  }

  _wireLobbyActions(s) {
    document.getElementById('tv-add-bot-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.engine.addBot();
    });
    document.getElementById('tv-remove-bot-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.engine.removeBot();
    });
    document.querySelectorAll('[data-kick-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.engine.kickPlayer(btn.getAttribute('data-kick-id'));
      });
    });

    const wirePackButtons = (scope = document) => {
      scope.querySelectorAll('[data-pack-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          AudioFX.tap();
          const packId = btn.getAttribute('data-pack-id');
          this.packModalOpen = false;
          this.engine.setPack(packId);
        });
      });
    };
    wirePackButtons(document);

    document.getElementById('tv-open-gta-folder-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.packCategory = 'gta';
      this.gtaSubCategory = 'all';
      this._packScrollTop = 0;
      this._renderLobbyScreen(this.state);
    });

    document.getElementById('tv-gta-back-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.packCategory = 'all';
      this.gtaSubCategory = 'all';
      this._packScrollTop = 0;
      this._renderLobbyScreen(this.state);
    });

    document.querySelectorAll('[data-gta-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.gtaSubCategory = btn.getAttribute('data-gta-sub') || 'all';
        this._packScrollTop = 0;
        this._renderLobbyScreen(this.state);
      });
    });

    document.querySelectorAll('[data-cat-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.packCategory = btn.getAttribute('data-cat-id') || 'all';
        if (this.packCategory !== 'gta') this.gtaSubCategory = 'all';
        this._packScrollTop = 0;
        this._renderLobbyScreen(this.state);
      });
    });

    document.getElementById('tv-open-pack-modal-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.packModalOpen = true;
      this.packSearchQuery = '';
      this._renderLobbyScreen(this.state);
      setTimeout(() => document.getElementById('tv-pack-search')?.focus(), 40);
    });

    document.getElementById('tv-close-pack-modal-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.packModalOpen = false;
      this._renderLobbyScreen(this.state);
    });

    document.getElementById('tv-pack-modal')?.addEventListener('click', (e) => {
      if (e.target && e.target.id === 'tv-pack-modal') {
        this.packModalOpen = false;
        this._renderLobbyScreen(this.state);
      }
    });

    document.getElementById('tv-pack-search')?.addEventListener('input', (e) => {
      this.packSearchQuery = e.target.value || '';
      const grid = document.getElementById('tv-modal-pack-grid');
      if (!grid) return;
      const filtered = this._filterPacks(this.packCategory, this.packSearchQuery, this.gtaSubCategory);
      grid.innerHTML =
        filtered.length > 0
          ? filtered.map((pk) => this._renderPackCardHtml(pk, s.settings.packId)).join('')
          : `<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--text-muted);">No packs match "${esc(this.packSearchQuery)}".</div>`;
      wirePackButtons(grid);
    });

    document.querySelectorAll('[data-rounds]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.engine.setTotalRounds(Number(btn.getAttribute('data-rounds')));
      });
    });
    document.querySelectorAll('[data-timer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.engine.setRoundSec(Number(btn.getAttribute('data-timer')));
      });
    });
    document.querySelectorAll('[data-scoring]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.engine.setScoringMode(btn.getAttribute('data-scoring'));
      });
    });
    document.querySelectorAll('[data-phone-sv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.tap();
        this.engine.setPhoneStreetView(btn.getAttribute('data-phone-sv') === '1');
      });
    });
    document.getElementById('tv-start-btn')?.addEventListener('click', () => {
      AudioFX.unlock();
      this.engine.startGame();
    });
  }

  _renderRevealScreen(s) {
    const rev = s.reveal;
    if (!rev) return;
    const loc = rev.location;
    const closestResults = rev.results.filter((r) => r.isClosest);
    const closestNames = closestResults.length
      ? closestResults.map((r) => r.name).join(' & ')
      : 'No pins placed';
    const bestDistText = closestResults.length
      ? formatDistance(closestResults[0].distanceKm).compact
      : '—';

    const isLast = s.roundNum >= s.totalRounds;
    const bonusBadge = s.settings.scoringMode === 'closest' ? '+1 Round Win' : '+500 Closest Bonus';

    this.root.innerHTML = `
      <div class="tv-shell">
        ${this._renderHud(s)}
        <main class="tv-stage">
          <div class="tv-reveal-grid">
            <div class="tv-reveal-map-wrap">
              <div id="tv-reveal-map" class="leaflet-host"></div>
            </div>

            <aside class="tv-reveal-sidebar">
              <div class="reveal-closest-banner anim-pop">
                <div style="font-size:1.85rem;line-height:1;">🏆</div>
                <div>
                  <div class="reveal-closest-label">Closest Pin · ${esc(bonusBadge)}</div>
                  <div class="reveal-closest-names">${esc(closestNames)}</div>
                  <div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--parchment);opacity:0.9;">${esc(bestDistText)}</div>
                </div>
              </div>

              <div class="parchment-card reveal-loc-card">
                <h1 class="reveal-loc-place">${esc(loc.flag)} ${esc(loc.name)}</h1>
                <div class="reveal-loc-sub">${esc(loc.district ? `${loc.district}, ${loc.city}` : `${loc.city}, ${loc.country}`)} · ${esc(loc.region)}</div>
                <p class="reveal-loc-clue">${esc(loc.clue)}</p>
              </div>

              <div class="reveal-ranks-list">
                ${rev.results
                  .map((r) => {
                    const playerObj = s.players.find((p) => p.id === r.playerId) || r;
                    const dist = r.distanceKm !== null ? formatDistance(r.distanceKm).compact : 'No guess';
                    const ptsText =
                      s.settings.scoringMode === 'closest'
                        ? r.isClosest
                          ? '+1 Win'
                          : '—'
                        : `+${r.roundPoints.toLocaleString('en-US')}`;
                    const totalText =
                      s.settings.scoringMode === 'closest'
                        ? `${playerObj.roundWins || 0} wins · ${(playerObj.score || 0).toLocaleString('en-US')} pts`
                        : `${(playerObj.score || 0).toLocaleString('en-US')} total`;

                    return `
                      <div class="reveal-rank-row ${r.isClosest ? 'winner' : ''}">
                        <div class="reveal-rank-left">
                          ${renderAvatarBadge(playerObj, 'sm')}
                          <div style="min-width:0;">
                            <div class="reveal-rank-name">${r.rank ? `#${r.rank} ` : ''}${esc(r.name)}${r.isClosest ? ' 🏆' : ''}</div>
                            <div class="reveal-rank-dist">${esc(dist)}</div>
                          </div>
                        </div>
                        <div class="reveal-rank-pts">
                          <div class="reveal-pts-delta">${esc(ptsText)}</div>
                          <div class="reveal-pts-total">${esc(totalText)}</div>
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>

              <button class="btn btn-brass" id="tv-next-round-btn" style="margin-top:auto;width:100%;">
                ${isLast ? 'FINAL EXPEDITION PODIUM →' : `NEXT ROUND (${s.roundNum + 1}/${s.totalRounds}) →`}
              </button>
            </aside>
          </div>
        </main>
      </div>
    `;

    this._wireHudActions();
    document.getElementById('tv-next-round-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.engine.nextRound();
    });

    this._initRevealMap(rev);
  }

  _initRevealMap(rev) {
    const L = window.L;
    const container = document.getElementById('tv-reveal-map');
    if (!L || !container) return;

    const loc = rev.location;
    const map = L.map(container, {
      center: [loc.lat, loc.lng],
      zoom: 4,
      worldCopyJump: true,
      zoomControl: true
    });
    this.revealMap = map;
    createBaseTileLayer(L).addTo(map);

    const boundsPts = [[loc.lat, loc.lng]];

    // Draw geodesic arcs and player pins
    for (const r of rev.results) {
      if (!r.guess) continue;
      const col = getPlayerColor(r.colorId);
      const unwrappedLng = unwrapLngNear(r.guess.lng, loc.lng);
      const arc = greatCirclePath(loc.lat, loc.lng, r.guess.lat, r.guess.lng, 40);

      L.polyline(arc, {
        color: col.hex,
        weight: r.isClosest ? 4.2 : 2.8,
        dashArray: r.isClosest ? null : '7 6',
        opacity: 0.92
      }).addTo(map);

      const distLabel = formatDistance(r.distanceKm).primary;
      const pinHtml = `
        <div class="pin-marker">
          <div class="pin-bubble" style="background:${col.hex};">
            <span class="pin-bubble-inner">${esc(r.name.slice(0, 1).toUpperCase())}</span>
          </div>
        </div>
      `;
      const marker = L.marker([r.guess.lat, unwrappedLng], {
        icon: L.divIcon({
          className: '',
          html: pinHtml,
          iconSize: [0, 0],
          iconAnchor: [0, 0]
        })
      }).addTo(map);

      marker.bindTooltip(`${esc(r.name)} · ${esc(distLabel)}`, {
        permanent: true,
        direction: 'top',
        offset: [0, -34],
        className: 'pin-tooltip'
      });

      boundsPts.push([r.guess.lat, unwrappedLng]);
    }

    // Target flag pin on top
    const targetHtml = `
      <div class="target-marker">
        <div class="target-flag">${esc(loc.flag)}</div>
      </div>
    `;
    const targetMarker = L.marker([loc.lat, loc.lng], {
      zIndexOffset: 900,
      icon: L.divIcon({
        className: '',
        html: targetHtml,
        iconSize: [0, 0],
        iconAnchor: [0, 0]
      })
    }).addTo(map);

    const isGta = getPackMeta(this.state?.settings?.packId)?.pool === 'gta';
    targetMarker.bindTooltip(`🎯 ${esc(loc.name)}, ${esc(loc.district ? loc.city : loc.country)}`, {
      permanent: true,
      direction: 'bottom',
      offset: [0, 6],
      className: 'pin-tooltip'
    });

    if (boundsPts.length > 1) {
      map.fitBounds(L.latLngBounds(boundsPts), { padding: [64, 64], maxZoom: isGta ? 15 : 11 });
    } else {
      map.setView([loc.lat, loc.lng], isGta ? 13 : 6);
    }
    setTimeout(() => map.invalidateSize(), 60);
  }

  _renderPodiumScreen(s) {
    const pod = s.podium;
    if (!pod) return;

    if (this.confettiDoneForPhase !== s.phaseId) {
      this.confettiDoneForPhase = s.phaseId;
      this._spawnConfetti();
    }

    const top3 = pod.standings.slice(0, 3);
    const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean);
    const podiumClass = (rank) => (rank === 1 ? 'podium-1' : rank === 2 ? 'podium-2' : 'podium-3');
    const medal = (rank) => (rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉');
    const activePack = getPackMeta(s.settings?.packId);

    this.root.innerHTML = `
      <div class="tv-shell">
        ${this._renderHud(s)}
        <main class="tv-stage">
          <div class="tv-podium-grid">
            <div class="tv-podium-left">
              <section class="atlas-panel podium-stage anim-pop">
                <div class="tv-panel-head">
                  <h1 class="tv-panel-title" style="font-size:1.5rem;">Expedition Champions</h1>
                  <span style="color:var(--brass-bright);font-size:0.86rem;font-weight:700;">
                    ${s.totalRounds} Stops · ${esc(activePack.name)}
                  </span>
                </div>

                <div class="podium-bars">
                  ${podiumOrder
                    .map((p) => {
                      const metric =
                        s.settings.scoringMode === 'closest'
                          ? `${p.roundWins} win${p.roundWins === 1 ? '' : 's'}`
                          : `${p.score.toLocaleString('en-US')} pts`;
                      return `
                        <div class="podium-step ${podiumClass(p.rank)}">
                          ${renderAvatarBadge(p, p.rank === 1 ? 'xl' : 'lg')}
                          <div style="font-weight:800;font-size:0.98rem;">${medal(p.rank)} ${esc(p.name)}</div>
                          <div class="podium-pedestal">
                            <span style="font-size:1.08rem;color:var(--parchment);">${esc(metric)}</span>
                            <span style="font-size:0.74rem;color:var(--text-muted);margin-top:2px;">
                              ${p.avgDistanceKm !== null ? `Avg ${formatDistance(p.avgDistanceKm).primary}` : '—'}
                            </span>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>

                <div class="reveal-ranks-list">
                  ${pod.standings
                    .map((p) => {
                      const avgStr = p.avgDistanceKm !== null ? `Avg ${formatDistance(p.avgDistanceKm).compact}` : 'No guesses';
                      return `
                        <div class="reveal-rank-row ${p.rank === 1 ? 'winner' : ''}">
                          <div class="reveal-rank-left">
                            ${renderAvatarBadge(p, 'sm')}
                            <div>
                              <div class="reveal-rank-name">#${p.rank} ${esc(p.name)}</div>
                              <div class="reveal-rank-dist">${esc(avgStr)} · ${p.roundWins} round win${p.roundWins === 1 ? '' : 's'}</div>
                            </div>
                          </div>
                          <div class="reveal-rank-pts">
                            <div class="reveal-pts-delta" style="color:var(--brass-bright);">${p.score.toLocaleString('en-US')} pts</div>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </section>

              <section class="atlas-panel" style="padding:14px 18px;">
                <div class="tv-config-label" style="margin-bottom:10px;">Expedition Awards</div>
                <div class="awards-grid">
                  ${pod.awards
                    .map(
                      (a) => `
                    <div class="award-card">
                      <div class="award-title">${a.icon} ${esc(a.title)}</div>
                      <div class="award-player">${esc(a.playerName)}</div>
                      <div class="award-detail">${esc(a.detail)}</div>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              </section>
            </div>

            <div class="tv-podium-right">
              <div class="tv-panel-head">
                <h2 class="tv-panel-title">Full Expedition Route</h2>
                <span style="color:var(--text-muted);font-size:0.82rem;">All ${pod.journey.length} visited stops</span>
              </div>
              <div class="tv-journey-map-box">
                <div id="tv-journey-map" class="leaflet-host"></div>
              </div>
              <div style="display:flex;gap:12px;">
                <button class="btn btn-brass" id="tv-play-again-btn" style="flex:1;">PLAY AGAIN →</button>
                <button class="btn btn-ghost" id="tv-back-lobby-btn">Change Pack / Lobby</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    `;

    this._wireHudActions();
    document.getElementById('tv-play-again-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.engine.playAgain();
    });
    document.getElementById('tv-back-lobby-btn')?.addEventListener('click', () => {
      AudioFX.tap();
      this.engine.backToLobby();
    });

    this._initJourneyMap(pod.journey);
  }

  _initJourneyMap(journey) {
    const L = window.L;
    const container = document.getElementById('tv-journey-map');
    if (!L || !container || !journey.length) return;

    const map = L.map(container, {
      center: [20, 0],
      zoom: 2,
      worldCopyJump: true
    });
    this.journeyMap = map;
    createBaseTileLayer(L).addTo(map);

    const pts = [];
    for (let i = 0; i < journey.length; i++) {
      const stop = journey[i];
      const loc = stop.location;
      if (i > 0) {
        const prev = journey[i - 1].location;
        const arc = greatCirclePath(prev.lat, prev.lng, loc.lat, loc.lng, 28);
        L.polyline(arc, {
          color: '#D89F3C',
          weight: 2.5,
          dashArray: '6 5',
          opacity: 0.85
        }).addTo(map);
      }

      const marker = L.marker([loc.lat, loc.lng], {
        icon: L.divIcon({
          className: '',
          html: `<div class="journey-marker">${stop.roundNum}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        })
      }).addTo(map);
      marker.bindTooltip(`${stop.roundNum}. ${esc(loc.flag)} ${esc(loc.name)}, ${esc(loc.district ? loc.city : loc.country)}`, {
        direction: 'top',
        className: 'pin-tooltip'
      });
      pts.push([loc.lat, loc.lng]);
    }

    if (pts.length > 1) {
      const isGta = getPackMeta(this.state?.settings?.packId)?.pool === 'gta';
      map.fitBounds(L.latLngBounds(pts), { padding: [36, 36], maxZoom: isGta ? 13 : 6 });
    }
    setTimeout(() => map.invalidateSize(), 60);
  }
}
