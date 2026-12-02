// Echo Words — bootstrap: screens, timer, buttons and the screenshot presets.
import { newRound, tickSecond } from './game.js';
import { addLetter } from './game.js';
import { renderAll, renderEndScreen, showScreen } from './render.js';
import { attachInput } from './input.js';
import { applyShotPreset } from './shots.js';

let state = null;
let timerId = null;

function render(shake = false) {
  if (state) renderAll(state, handleTileClick, shake);
}

function handleTileClick(index) {
  if (!state || state.phase !== 'playing') return;
  if (addLetter(state, index)) render();
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function startRound() {
  stopTimer();
  state = newRound();
  showScreen('play');
  render();
  timerId = setInterval(() => {
    tickSecond(state);
    if (state.phase === 'ended') {
      stopTimer();
      renderEndScreen(state);
      showScreen('end');
      return;
    }
    render();
  }, 1000);
}

// A tiny debug hook for automated playtests: the live round state, read-only
// from outside. It changes nothing about how the game plays.
window.__echoWords = {
  get state() { return state; },
  startRound,
};
attachInput(() => state, render);

document.getElementById('btn-start').addEventListener('click', startRound);
document.getElementById('btn-again').addEventListener('click', startRound);

// Screenshot presets (?shot=start|play|end) seed a fixed state for the maker.
const preset = applyShotPreset(window.location.search);
if (preset) {
  if (preset.screen === 'start') {
    showScreen('start');
  } else if (preset.screen === 'play' && preset.state) {
    state = preset.state;
    showScreen('play');
    render();
  } else if (preset.screen === 'end' && preset.state) {
    state = preset.state;
    renderEndScreen(state);
    showScreen('end');
  }
} else {
  showScreen('start');
}
