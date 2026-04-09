## Phase 0 — Project Scaffolding

**Deliverable:** TS project compiles and canvas is visible in the browser.

Acceptance criteria:

- `npm run dev` starts a local server
- A black canvas of 300×600px is visible on screen
- No TypeScript errors in the console

---

## Phase 1 — The Board

**Deliverable:** 10×20 grid rendered with visible cells.

Acceptance criteria:

- `Board` is a class with a 2D number matrix
- The renderer draws each cell with a visible border
- A cell can be painted manually (hardcoded) and is visible on screen

---

## Phase 2 — The Pieces (Tetrominoes)

**Deliverable:** All 7 pieces defined and one appears on screen.

Acceptance criteria:

- Each piece has its shape (2D matrix) and color
- A hardcoded piece is rendered at position (0,0) of the board
- All 7 pieces are defined: I, O, T, S, Z, J, L

---

## Phase 3 — Movement and Collisions

**Deliverable:** The piece moves with the keyboard and does not go through walls or the floor.

Acceptance criteria:

- ← → move left and right
- ↓ accelerates the fall
- The piece cannot leave the board (left, right, down)
- The piece cannot overlap with occupied board cells

---

## Phase 4 — Game Loop and Gravity

**Deliverable:** The piece falls by itself every X ms without user input.

Acceptance criteria:

- The piece falls automatically (e.g. 1 cell/second)
- When touching the floor or a fixed piece, it "locks" into the board
- A new piece immediately appears at the top
- If the new piece collides on spawn → **Game Over** (just log for now)

---

## Phase 5 — Rotation

**Deliverable:** The piece rotates with ↑ or Z, respecting collisions.

Acceptance criteria:

- Rotation does not go through walls or fixed pieces
- Basic wall kick: if it rotates against a wall, it is pushed inward
- The O piece does not rotate (it is square)
- The I piece rotates correctly (special width case)

---

## Phase 6 — Line Clearing

**Deliverable:** Complete lines disappear and the board falls.

Acceptance criteria:

- When a piece locks, complete lines are detected
- Complete lines are removed
- Upper rows fall to fill the gap
- Multiple lines can be completed at once (up to 4 — Tetris)

---

## Phase 7 — Scoring and Levels

**Deliverable:** HUD with score, lines, and level. Speed increases.

Acceptance criteria:

- Score: 100 × level for 1 line, 300 for 2, 500 for 3, 800 for 4
- Level increases every 10 lines
- Fall speed increases with level
- HUD is rendered outside the canvas or as an overlay

---

## Phase 8 — Next Piece and Real Game Over

**Deliverable:** Preview of the next piece and Game Over screen.

Acceptance criteria:

- The next piece is shown in a separate canvas/panel
- On Game Over, a message with the final score is shown
- The game can be restarted without reloading the page

---

## Phase 9 — Final Polish

**Deliverable:** Complete and playable game.

Acceptance criteria:

- Hard drop with spacebar (the piece falls instantly)
- Ghost piece: shadow shows where the piece will land
- Basic sounds optional (lock, clear, game over)
- The game looks good on screen (centered, colors, typography)
