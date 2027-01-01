# Rowshift

**A falling-block puzzle where the shape is yours to change.**

[**▶ Play Rowshift in your browser**](https://fc-explorations.github.io/rowshift/)

---

Most falling-block puzzles ask you to find a place for a fixed shape. In Rowshift, you can reshape each piece on its way down. Slide individual rows, rotate the entire piece, and decide how ambitious your next color match should be.

## How to play

1. **Move and rotate** the falling piece to position it on the board.
2. **Select a row** of the piece, then slide it left or right. The glowing white outline shows which row you are editing.
3. **Keep the piece connected.** Its cells must remain edge-connected, fit within a 4 × 4 bounding box, and avoid other blocks.
4. **Choose a match length** before the piece lands. Compatible same-color patterns disappear when a new match is formed.
5. **Create cascades.** After a clear, individual blocks fall into the gaps. This can create new matches and multiply your score.

Keep the top of the board clear. The game ends when a new piece can no longer enter.

## Risk and reward

Change the match length at any time while a piece is falling. Smaller targets make space easier to clear; larger targets reward careful planning.

| Target | Matching patterns | Points per cleared block |
| :--- | :--- | ---: |
| **3** | Horizontal or vertical runs of 3+ | 35 |
| **4** | Horizontal or vertical runs of 4+, or a solid 2 × 2 square | 100 |
| **5** | Horizontal or vertical runs of 5+ | 300 |

**Jackpot:** A full row of ten blocks of the same color clears under any match target and earns 5,000 bonus points on top of the normal reward. Each full row earns its own bonus, and cascades multiply the total reward.

The choice is locked at landing and remains in effect for its cascades. Previously formed patterns do not clear retroactively simply because the match length changes. Overlapping matches count each cleared block only once; successive cascades multiply the reward.

## Controls

Use the on-screen controls on desktop or mobile, or play with the keyboard:

| Action | Keyboard |
| :--- | :--- |
| Move the whole piece | ← / → |
| Rotate clockwise | ↑ |
| Select previous / next row | W / S |
| Slide selected row | A / D |
| Choose Match 3 / 4 / 5 | 3 / 4 / 5 |
| Soft drop | ↓ |
| Hard drop | Space |
| Pause or resume | P / Esc |

The board is **10 columns × 26 rows**. Pieces begin falling at one row every 2.2 seconds; the pace increases gradually as blocks are cleared. Your best score is saved on the device. Open **Scores** to see the Hall of Fame, with the ten best completed games overall or for each number of colors, including their dates. The leaderboard is local to the browser.

## Appearance

Open **Setup** to switch between dark and light modes or choose eight piece palettes: Classic, Jewel, Pastel, Earth, Neon, Acid, Vaporwave and Sunset. Setup also lets you choose 3, 4, 5 or 6 block colors (4 by default). Fewer colors make matches easier; more colors increase the challenge. The color count takes effect when a new game starts. Appearance, palette and color-count preferences are saved on your device; cosmetic changes do not reset the game.

## Run locally

Rowshift is a self-contained HTML, CSS and JavaScript game. There are no dependencies, accounts or server-side services.

Open [`index.html`](index.html) in a browser, or serve the repository with any static web server.

The deterministic game-rule tests use Node.js:

```sh
node test.cjs
```

They check 10,000 generated pieces, connectivity, shifting, rotation, match patterns, overlap handling, gravity and scoring.

---

[**Play Rowshift →**](https://fc-explorations.github.io/rowshift/)
