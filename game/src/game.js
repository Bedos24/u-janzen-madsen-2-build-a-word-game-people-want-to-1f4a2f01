// Echo Words — the round itself: state, word checks and the echo chain.
// Pure state machine: render.js draws it, input.js feeds it keystrokes.
import { WORD_SET } from './wordlist.js';
import { dealRack, drawLetter, rackCanSpellAnyWord } from './letters.js';
import { ROUND_SECONDS, TARGET_SCORE, MIN_WORD_LENGTH, echoMultiplier, scoreWord } from './scoring.js';

export const ROUND_SECONDS_VALUE = ROUND_SECONDS;
export const TARGET_SCORE_VALUE = TARGET_SCORE;

export function newRound(random = Math.random) {
  return {
    phase: 'playing',
    rack: dealRack(random),
    echoIndex: -1,          // rack index of the echo letter, -1 when none yet
    echoChain: 0,           // consecutive words that used the echo letter
    longestChain: 0,
    current: [],            // rack indices picked for the word being built
    found: [],              // { word, points, echoed } in spell order
    score: 0,
    secondsLeft: ROUND_SECONDS,
    feedback: '',
    feedbackKind: '',
    random,
  };
}

// Pick a new echo letter: a random rack letter that is not already echoing.
export function crownEchoLetter(state) {
  const candidates = state.rack.map((_, i) => i).filter((i) => i !== state.echoIndex);
  state.echoIndex = candidates[Math.floor(state.random() * candidates.length)];
}

export function currentWord(state) {
  return state.current.map((i) => state.rack[i]).join('');
}

export function addLetter(state, rackIndex) {
  if (state.phase !== 'playing') return false;
  if (state.current.includes(rackIndex)) return false;
  if (state.current.length >= state.rack.length) return false;
  state.current.push(rackIndex);
  state.feedback = '';
  state.feedbackKind = '';
  return true;
}

export function removeLastLetter(state) {
  state.current.pop();
  state.feedback = '';
  state.feedbackKind = '';
}

export function clearCurrent(state) {
  state.current = [];
  state.feedback = '';
  state.feedbackKind = '';
}

// Check the word being built and, when it is good, bank it and refresh the rack.
// Returns 'ok' or a short reason the word was refused.
export function spellCurrentWord(state) {
  const word = currentWord(state);
  if (word.length < MIN_WORD_LENGTH) {
    return refuse(state, `“${word || '…'}” is too short — words need ${MIN_WORD_LENGTH}+ letters.`);
  }
  if (!WORD_SET.has(word.toLowerCase())) {
    return refuse(state, `“${word}” is not in the word list — try another.`);
  }
  const usedEcho = state.echoIndex >= 0 && state.current.includes(state.echoIndex);
  const chainBefore = usedEcho ? state.echoChain + 1 : 0;
  const points = scoreWord(word, chainBefore);
  state.echoChain = chainBefore;
  state.longestChain = Math.max(state.longestChain, chainBefore);
  state.found.push({ word, points, echoed: usedEcho });
  state.score += points;

  // Melt the used letters away and drop fresh ones in their place.
  for (const i of state.current) state.rack[i] = drawLetter(state.random);
  state.current = [];
  crownEchoLetter(state);
  // A rack that spells nothing is a dead rack: swap one letter for a fresh one.
  let guard = 0;
  while (!rackCanSpellAnyWord(state.rack) && guard++ < 200) {
    state.rack[Math.floor(state.random() * state.rack.length)] = drawLetter(state.random);
  }
  state.feedback = usedEcho
    ? `ECHO! “${word}” scores ${points} — ×${echoMultiplier(chainBefore)} with the gold letter.`
    : `“${word}” scores ${points}.`;
  state.feedbackKind = usedEcho ? 'echo-hit' : 'good';
  return 'ok';
}

function refuse(state, message) {
  state.feedback = message;
  state.feedbackKind = 'bad';
  return 'refused';
}

export function tickSecond(state) {
  if (state.phase !== 'playing') return;
  state.secondsLeft -= 1;
  if (state.secondsLeft <= 0) {
    state.secondsLeft = 0;
    state.phase = 'ended';
  }
}

export function bestWord(state) {
  return state.found.reduce((best, entry) => (entry.points > (best?.points ?? -1) ? entry : best), null);
}

export function roundWon(state) {
  return state.score >= TARGET_SCORE;
}
