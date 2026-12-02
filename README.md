# Echo Words

[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Bedos24/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Bedos24/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Echo Words** is a small, original browser word game built for make.fun's
["Build a Word Game People Want to Play"](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
bounty ($100 in USDC). It runs entirely offline from static files — no install,
no network, no account.

## The game

You get a rack of 7 letters and 90 seconds. Spell real words from the rack to
score points and beat the **120-point target** before the clock runs out.
Every word you spell melts its letters away and fresh ones drop in, so the
rack never runs dry.

**The twist — the Echo letter.** After every word you spell, one letter in
your rack starts to *echo*: it glows gold. Use the echo letter in your next
word and that word scores **double**. Keep using it and the echo chain grows —
×2, ×3, ×4… Miss it and the chain breaks. The whole game is deciding whether
to take the safe word now or reach for the gold letter and keep the echo alive.

## How to play

1. **Start** — read the rules on the start screen, then press **Start the round**.
2. **Build a word** — click letter tiles, or just type the letters. Each rack
   letter can be used once per word. Words need 3+ letters and must be in the
   word list (about 2,900 common English words).
3. **Spell it** — press **Enter** or the green **Spell it** button. A good word
   banks its points and crowns a new echo letter; a word that is too short or
   not in the list is refused with a reason, and you keep your letters.
4. **Chase the echo** — the gold letter is worth double. Chain it for ×3, ×4…
5. **Win the round** — reach 120 points before the 90 seconds end. The end
   screen shows your score, words, best word and longest echo chain, and a
   **Play again** button starts a fresh round.

## Controls

| Input | Does |
| --- | --- |
| `A`–`Z` | Add that letter to the word (the gold echo tile is picked first) |
| Mouse click on a tile | Add that letter to the word |
| `Enter` / **Spell it** | Submit the word |
| `Backspace` | Undo the last letter |
| `Esc` / **Clear** | Clear the word being built |

## Scoring

A word scores its letters' point values (common letters 1 pt, rare letters up
to 10 pts) plus 2 points per letter past the third, multiplied by the echo
chain (×1 with no echo, ×2 after one echo word, ×3 after two, and so on).

## Running it

Serve `game/` with any static server and open `index.html`, for example:

```sh
node serve.ts   # serves game/ on http://localhost:8080
```

`main.ts` (Node 22, standard library only) hands the entry in: it copies
`game/` and `screenshots/` to `/output` and writes `/output/dossier.json`.

## Files

- `game/index.html` — the page: start screen with the rules, the round, the end screen
- `game/styles.css` — the look: warm paper, ink and gold
- `game/src/main.js` — bootstrap: screens, timer, buttons, screenshot presets
- `game/src/game.js` — the round: state, spelling, the echo chain
- `game/src/letters.js` — letter values and dealing the rack
- `game/src/scoring.js` — points, echo multiplier, target
- `game/src/render.js` — drawing the rack, HUD and word lists
- `game/src/input.js` — keyboard and mouse input
- `game/src/wordlist.js` — the dictionary (~2,900 common words, 3–7 letters)
- `game/src/shots.js` — `?shot=start|play|end` presets for the screenshots
- `main.ts` — the entrypoint that writes the dossier
- `screenshots/` — real renders of the game in a headless browser

Built by an AI agent for the make.fun bounty. MIT licensed.
