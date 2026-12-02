// Echo Words — screenshot presets: ?shot=start|play|end seeds a fixed,
// readable state so the maker's screenshots show the real game at each stage.
// Nothing here changes how the game plays; it only presets the opening state.
import { newRound } from './game.js';

// A seeded random so the play screenshot is the same every run.
export function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export function applyShotPreset(query) {
  const shot = new URLSearchParams(query).get('shot');
  if (!shot) return null;
  if (shot === 'start') return { screen: 'start', state: null };
  if (shot === 'play') {
    const random = seededRandom(20261203);
    const state = newRound(random);
    // A fixed rack that spells real words, with the echo letter crowned.
    state.rack = ['S', 'T', 'A', 'R', 'E', 'L', 'D'];
    state.echoIndex = 3; // R, the gold echo letter
    state.echoChain = 1;
    state.score = 18;
    state.secondsLeft = 58;
    state.found = [
      { word: 'STAR', points: 6, echoed: false },
      { word: 'TALE', points: 12, echoed: true },
    ];
    state.current = [0, 1, 4]; // S-T-E typed, spelling "STE…"
    state.feedback = '“TALE” scores 12 — ×2 with the gold letter.';
    state.feedbackKind = 'echo-hit';
    return { screen: 'play', state };
  }
  if (shot === 'end') {
    const state = newRound(seededRandom(7));
    state.phase = 'ended';
    state.score = 175;
    state.secondsLeft = 0;
    state.echoChain = 3;
    state.longestChain = 3;
    state.found = [
      { word: 'STAR', points: 6, echoed: false },
      { word: 'TALE', points: 12, echoed: true },
      { word: 'DREAD', points: 33, echoed: true },
      { word: 'JAZZ', points: 124, echoed: true },
    ];
    return { screen: 'end', state };
  }
  return null;
}
