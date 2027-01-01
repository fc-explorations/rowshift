# Rowshift

A shape-shifting falling-block puzzle.

- Pieces are carved from a 4×4 grid. Select and slide the rows while keeping the piece edge-connected, within four columns and collision-free.
- Rotate or move the entire piece separately.
- Select Match 2, 3 or 4 during the fall (10, 35 or 100 points per cleared block). The selected length is locked at landing and throughout the cascade; unchanged prior runs do not clear retroactively. Match 4 also permits solid 2×2 squares. Overlapping matches clear each cell only once. Individual cells fall after clears, enabling cascades.
- A 10×26 board and a 2.2-second initial fall interval give you time to plan.

Play in a browser by opening `index.html`. No dependencies or network services are required.

Keyboard: **1–4** select a row; **Z/X/C** select Match 2/3/4; **A/D** shift it; **←/→** move; **↑** rotate; **↓** soft drop; **Space** hard drop; **P** pause.

Run `node test.cjs` for deterministic rules tests.
