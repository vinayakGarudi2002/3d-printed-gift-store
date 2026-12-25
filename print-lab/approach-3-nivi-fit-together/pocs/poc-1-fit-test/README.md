# POC 1: fit test, version 2

**Question:** which gap between pieces fits best: 0.10, 0.15 or 0.20 mm on every side? And do fine lines stay sharp?
**File:** [`Nivi-A3-POC-1-Fit-Test.zip`](Nivi-A3-POC-1-Fit-Test.zip). Steps are in its `READ-ME.txt`.
**Filament:** about 3.4 g, plus one purge. Black, then white, with one pause.

Version 2 replaces the all-black version 1, which showed only rough outlines. Do not print version 1.

![Print plate and steps](preview.png)

![Client's drawing, old test and new test](compare.png)

## Print

Three trays, each with three loose copies of the same piece. All shapes come from the 170 mm design at real size.

| Piece | Size | What it tests |
|---|---|---|
| Foot, with the trouser cuff on the tray | 27 x 16 mm | A normal piece, with toes and lines |
| Fringe | 21 x 13 mm | Hair strands. The thin tips are printed on the tray, not on the loose piece |
| Temple tower | 9 x 17 mm | The smallest detail. The spire tip is printed on the tray |

Dots are on the back: one dot is 0.10 mm, two dots 0.15 mm, three dots 0.20 mm.
15 layers: 11 black and 4 white, one pause before layer 12 (1.04 mm). A seated piece stands 0.3 mm above its tray.

## Pass when

- For each shape, at least one copy goes in with finger pressure and sits flat in the tray.
- The lines inside the pieces are open and unbroken: toes, hair strands and dome lines.

## How to use the result

| Result | Then |
|---|---|
| One gap holds in all three trays | Use it everywhere. The pieces press in, and glue is only for safety |
| Goes in, but is loose | Use the smallest gap that goes in, and glue the pieces |
| 0.20 mm does not go in | Repeat with 0.25 and 0.30 mm |
| Fine lines close up | Widen the thinnest lines from 0.40 to 0.45 or 0.50 mm |

## Result

Write one of these in each box: holds / loose / does not go in.

| Piece | 1 dot, 0.10 mm | 2 dots, 0.15 mm | 3 dots, 0.20 mm |
|---|---|---|---|
| Foot | | | |
| Fringe | | | |
| Temple tower | | | |

- Date:
- Lines (clear / some closed / many closed):
- Any setting changed:
- Photo: put it in [`output/`](output/README.md)

**Decision (gap to use / repeat):**

## How close is it to the drawing

The file was sliced and the nozzle paths were compared with the client's drawing.

| Piece | Area that differs | Drawn black lines kept |
|---|---|---|
| Foot | 2.5% | 100% |
| Fringe | 8.6% | 99% |
| Temple tower | 11.9% | 98% |

The tower and the fringe differ more because their lines are very small at this size. They get a little thicker, but almost none are lost.

## Not checked

- Opened and sliced in Bambu Studio 2.9.2.65 without errors, about 38 minutes. It has not been printed yet.
- Thin lines are 0.40 mm wide in the middle and get thinner at the ends. Only 0.5 mm has printed clean so far, so this test also checks 0.40 mm.
- The two smallest toes may show tiny dark specks where the white does not fully close.
