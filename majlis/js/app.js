// Entry Router for MAJLIS! (Landing, TV Host, and Phone/Tablet Controller)
import { AudioFX } from './audio.js';
import { TVController } from './tv-ui.js';
import { PlayerController } from './player-ui.js';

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
      <div class="brass-frame landing-card anim-pop">
        <div class="landing-arabic" aria-hidden="true">مجلس</div>
        <h1 class="landing-title">MAJLIS!</h1>
        <p class="landing-tagline">
          A 15-minute family game night across four lively rounds of bluffing, estimation, timelines, and Sunni heritage—played on your TV with phones as controllers.
        </p>

        <div class="landing-actions">
          <button class="btn btn-gold landing-choice landing-choice-tv" id="btn-host-tv">
            <span class="landing-choice-icon" aria-hidden="true">📺</span>
            <span class="landing-choice-title">HOST ON TV</span>
            <span class="landing-choice-desc">Open on the laptop plugged into your TV. Displays the Room Code, QR code, and big-screen board.</span>
          </button>

          <button class="btn btn-emerald landing-choice landing-choice-phone" id="btn-join-phone">
            <span class="landing-choice-icon" aria-hidden="true">📱</span>
            <span class="landing-choice-title">JOIN ON PHONE</span>
            <span class="landing-choice-desc">Enter the 4-letter code from the TV to bluff, wager, order timelines, and race for the Golden Lantern.</span>
          </button>
        </div>

        <div class="landing-meta-strip">
          <span>✦ 2–8 Players</span>
          <span>✦ ~15 Minutes</span>
          <span>✦ Traditional Sunni Heritage</span>
          <span>✦ Zero Sign-Up Needed</span>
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
