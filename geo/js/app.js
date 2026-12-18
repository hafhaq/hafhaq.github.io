// Entry Router for PINPOINT (Landing, TV Host, and Phone/Tablet Controller)
import { AudioFX } from './audio.js?v=2';
import { TVController } from './tv-ui.js?v=2';
import { PlayerController } from './player-ui.js?v=2';

const rootEl = document.getElementById('app');
let activeController = null;

function unmountActive() {
  if (activeController) {
    activeController.destroy();
    activeController = null;
  }
}

function startTV() {
  unmountActive();
  const tv = new TVController(rootEl, renderLanding);
  activeController = tv;
  tv.mount();
}

function startPlayer(params = {}) {
  unmountActive();
  const player = new PlayerController(rootEl, params, renderLanding);
  activeController = player;
  player.mount();
}

function renderLanding() {
  unmountActive();
  document.body.className = 'mode-landing';

  rootEl.innerHTML = `
    <div class="landing-shell">
      <div class="atlas-panel landing-card anim-pop">
        <div class="landing-compass" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="38" height="38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="24" stroke="#D89F3C" stroke-width="2.6" />
            <polygon points="32,11 37,27 53,32 37,37 32,53 27,37 11,32 27,27" fill="#D89F3C" fill-opacity="0.22" stroke="#F0C160" stroke-width="2" stroke-linejoin="round" />
            <circle cx="32" cy="32" r="4" fill="#D94E3B" />
          </svg>
        </div>
        <h1 class="landing-title">PINPOINT</h1>
        <div class="landing-subtitle">Family World Explorer</div>
        <p class="landing-tagline">
          Drop anywhere on Earth in 360° street view on your TV. Everyone explores together, secretly pins the world map on their phone before the 2-minute timer runs out—closest pin wins!
        </p>

        <div class="landing-actions">
          <button class="btn btn-brass landing-choice" id="btn-host-tv">
            <span class="landing-choice-icon" aria-hidden="true">📺</span>
            <span class="landing-choice-title">HOST ON TV</span>
            <span class="landing-choice-desc">Open on the laptop plugged into your TV via HDMI. Shows the 360° street view, QR code, and reveal map.</span>
          </button>

          <button class="btn btn-emerald landing-choice" id="btn-join-phone">
            <span class="landing-choice-icon" aria-hidden="true">📱</span>
            <span class="landing-choice-title">JOIN ON PHONE</span>
            <span class="landing-choice-desc">Scan the TV QR code or enter the 4-letter Room Code to drop your pin and compete with family.</span>
          </button>
        </div>

        <div class="landing-meta-strip">
          <span>🧭 2–5 Players</span>
          <span>⏱ 2 Min Rounds</span>
          <span>🌍 ~20 Min Expeditions</span>
          <span>📍 116 Global Spots</span>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-host-tv')?.addEventListener('click', () => {
    AudioFX.unlock();
    startTV();
  });

  document.getElementById('btn-join-phone')?.addEventListener('click', () => {
    AudioFX.unlock();
    startPlayer({});
  });
}

function boot() {
  const qs = new URLSearchParams(window.location.search);
  const room = qs.get('room');
  const broker = qs.get('b');
  if (room) {
    startPlayer({ room, broker });
  } else if (qs.has('tv')) {
    startTV();
  } else {
    renderLanding();
  }
}

boot();
