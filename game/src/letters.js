// Echo Words — the letter rack: values, dealing and drawing fresh letters.
import { WORD_SET } from './wordlist.js';

// Letter point values: common letters are cheap, rare letters pay.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

// How often each letter shows up, roughly matching English frequency.
const LETTER_BAG =
  'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUVVWWXYYZ';

export function letterValue(letter) {
  return LETTER_VALUES[letter] ?? 1;
}

export function drawLetter(random = Math.random) {
  return LETTER_BAG[Math.floor(random() * LETTER_BAG.length)];
}

// Deal a fresh rack of 7 letters, then keep swapping until at least one
// dictionary word can be spelled from it, so a round never starts dead.
export function dealRack(random = Math.random) {
  const rack = [];
  for (let i = 0; i < 7; i++) rack.push(drawLetter(random));
  let guard = 0;
  while (!rackCanSpellAnyWord(rack) && guard++ < 200) {
    rack[Math.floor(random() * rack.length)] = drawLetter(random);
  }
  return rack;
}

export function rackCanSpellAnyWord(rack) {
  const counts = {};
  for (const letter of rack) counts[letter] = (counts[letter] ?? 0) + 1;
  for (const word of WORD_SET) {
    if (word.length < 3 || word.length > rack.length) continue;
    const need = {};
    let ok = true;
    for (const ch of word.toUpperCase()) {
      need[ch] = (need[ch] ?? 0) + 1;
      if (need[ch] > (counts[ch] ?? 0)) { ok = false; break; }
    }
    if (ok) return true;
  }
  return false;
}

// Can `word` be built from the rack's currently unused letters?
export function rackCanSpell(rack, usedIndices, word) {
  const counts = {};
  rack.forEach((letter, i) => {
    if (!usedIndices.has(i)) counts[letter] = (counts[letter] ?? 0) + 1;
  });
  for (const ch of word) {
    if (!counts[ch]) return false;
    counts[ch]--;
  }
  return true;
}
