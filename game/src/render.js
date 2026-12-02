// Echo Words — drawing the game: screens, rack tiles, HUD and word lists.
import { letterValue } from './letters.js';
import { echoMultiplier, TARGET_SCORE } from './scoring.js';
import { bestWord, currentWord, roundWon } from './game.js';

const $ = (id) => document.getElementById(id);

export function showScreen(name) {
  for (const screen of ['start', 'play', 'end']) {
    $(`screen-${screen}`).hidden = screen !== name;
  }
}

export function renderRack(state, onTileClick) {
  const rack = $('rack');
  rack.replaceChildren();
  state.rack.forEach((letter, i) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'tile' + (state.current.includes(i) ? ' used' : '') + (i === state.echoIndex ? ' echo' : '');
    tile.setAttribute('aria-label', `Letter ${letter}, ${letterValue(letter)} points${i === state.echoIndex ? ', echo letter' : ''}`);
    const face = document.createElement('span');
    face.textContent = letter;
    const points = document.createElement('span');
    points.className = 'points';
    points.textContent = `${letterValue(letter)} pt${letterValue(letter) === 1 ? '' : 's'}`;
    tile.append(face, points);
    tile.addEventListener('click', () => onTileClick(i));
    rack.append(tile);
  });
}

export function renderHud(state) {
  $('hud-score').textContent = String(state.score);
  $('hud-time').textContent = String(state.secondsLeft);
  const chainBox = $('hud-chain').closest('.hud-box');
  $('hud-chain').textContent = `×${echoMultiplier(state.echoChain)}`;
  $('hud-chain-sub').textContent = state.echoIndex >= 0
    ? `spell the gold “${state.rack[state.echoIndex]}”`
    : 'spell a word to start the echo';
  chainBox.classList.toggle('hot', state.echoChain > 0);
}

export function renderCurrentWord(state) {
  const box = $('current-word');
  box.replaceChildren();
  const word = currentWord(state);
  if (!word) {
    const hint = document.createElement('span');
    hint.className = 'placeholder';
    hint.textContent = 'Type or click letters…';
    box.append(hint);
    return;
  }
  for (const ch of word) {
    const letter = document.createElement('span');
    letter.textContent = ch;
    box.append(letter);
  }
}

export function renderFeedback(state, shake) {
  const box = $('feedback');
  box.textContent = state.feedback;
  box.className = `feedback${state.feedbackKind ? ` ${state.feedbackKind}` : ''}`;
  if (shake) {
    $('current-word').classList.remove('shake');
    void $('current-word').offsetWidth;
    $('current-word').classList.add('shake');
  }
}

export function renderFoundWords(state) {
  $('found-count').textContent = `(${state.found.length})`;
  $('found-empty').hidden = state.found.length > 0;
  const list = $('found-list');
  list.replaceChildren();
  for (const entry of state.found) appendFoundWord(list, entry);
}

export function appendFoundWord(list, entry) {
  const item = document.createElement('li');
  if (entry.echoed) item.className = 'echo-word';
  const word = document.createElement('span');
  word.textContent = entry.word;
  const points = document.createElement('span');
  points.className = 'pts';
  points.textContent = ` +${entry.points}`;
  item.append(word, points);
  list.append(item);
}

export function renderAll(state, onTileClick, shake = false) {
  renderRack(state, onTileClick);
  renderHud(state);
  renderCurrentWord(state);
  renderFeedback(state, shake);
  renderFoundWords(state);
}

export function renderEndScreen(state) {
  const won = roundWon(state);
  $('end-title').textContent = won ? 'You beat the target!' : 'Time’s up!';
  $('end-line').textContent = won
    ? `You scored ${state.score} points — past the ${TARGET_SCORE} target — with ${state.found.length} word${state.found.length === 1 ? '' : 's'}. The echo is yours.`
    : `You scored ${state.score} of the ${TARGET_SCORE} target with ${state.found.length} word${state.found.length === 1 ? '' : 's'}. The echo chain is waiting for a rematch.`;
  $('end-score').textContent = String(state.score);
  $('end-words').textContent = String(state.found.length);
  const best = bestWord(state);
  $('end-best').textContent = best ? `${best.word} (+${best.points})` : '—';
  $('end-chain').textContent = `×${echoMultiplier(state.longestChain)}`;
  const list = $('end-list');
  list.replaceChildren();
  for (const entry of state.found) appendFoundWord(list, entry);
}
