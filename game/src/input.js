// Echo Words — keyboard and mouse input: typing, clicking tiles, buttons.
import { addLetter, clearCurrent, removeLastLetter, spellCurrentWord } from './game.js';

// A key press picks the first still-free rack tile holding that letter.
// When the letter is the echo letter, the gold tile is picked first, so
// typing the echo letter always counts as using it.
export function pickTileForLetter(state, letter) {
  if (state.echoIndex >= 0 && state.rack[state.echoIndex] === letter && !state.current.includes(state.echoIndex)) {
    return state.echoIndex;
  }
  for (let i = 0; i < state.rack.length; i++) {
    if (state.rack[i] === letter && !state.current.includes(i)) return i;
  }
  return -1;
}

// One listener for the page: getState returns the live round (or null on the
// start screen), render redraws it. Buttons are wired here once.
export function attachInput(getState, render) {
  document.addEventListener('keydown', (event) => {
    const state = getState();
    if (!state || state.phase !== 'playing') return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (/^[a-zA-Z]$/.test(key)) {
      const index = pickTileForLetter(state, key.toUpperCase());
      if (index >= 0) {
        addLetter(state, index);
        render(false);
      }
      event.preventDefault();
    } else if (key === 'Enter') {
      const result = spellCurrentWord(state);
      render(result !== 'ok');
      event.preventDefault();
    } else if (key === 'Backspace') {
      removeLastLetter(state);
      render(false);
      event.preventDefault();
    } else if (key === 'Escape') {
      clearCurrent(state);
      render(false);
      event.preventDefault();
    }
  });

  document.getElementById('btn-spell').addEventListener('click', () => {
    const state = getState();
    if (!state || state.phase !== 'playing') return;
    const result = spellCurrentWord(state);
    render(result !== 'ok');
  });
  document.getElementById('btn-clear').addEventListener('click', () => {
    const state = getState();
    if (!state || state.phase !== 'playing') return;
    clearCurrent(state);
    render(false);
  });
}
