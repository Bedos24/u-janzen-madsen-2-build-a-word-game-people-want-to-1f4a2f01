// Echo Words — scoring: letter values, the echo multiplier and the target.
import { letterValue } from './letters.js';

export const ROUND_SECONDS = 90;
export const TARGET_SCORE = 120;
export const MIN_WORD_LENGTH = 3;

// A word's base points are its letters' values plus a length bonus:
// a 3-letter word pays its letters, longer words pay +2 per extra letter.
export function basePoints(word) {
  let points = 0;
  for (const ch of word) points += letterValue(ch);
  if (word.length > MIN_WORD_LENGTH) points += 2 * (word.length - MIN_WORD_LENGTH);
  return points;
}

// The echo chain: chain 0 means no echo running (multiplier x1).
// Each word that uses the echo letter raises the chain by one.
export function echoMultiplier(chain) {
  return 1 + chain;
}

export function scoreWord(word, chain) {
  return basePoints(word) * echoMultiplier(chain);
}
