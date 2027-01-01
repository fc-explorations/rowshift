# Rowshift

A shape-shifting falling-block puzzle.

- Pieces are carved from a 4×4 grid. Select and slide the rows while keeping the piece edge-connected, within four columns and collision-free.
- Rotate or move the entire piece separately.
- Match four or more identical colors in a horizontal or vertical run, or a solid 2×2 square. Overlapping matches clear each cell only once. Individual cells fall after clears, enabling cascades.
- A 10×26 board and a 2.2-second initial fall interval give you time to plan.

Play in a browser by opening `index.html`. No dependencies or network services are required.

Keyboard: **1–4** select a row; **A/D** shift it; **←/→** move; **↑** rotate; **↓** soft drop; **Space** hard drop; **P** pause.

Run `node test.cjs` for deterministic rules tests.
