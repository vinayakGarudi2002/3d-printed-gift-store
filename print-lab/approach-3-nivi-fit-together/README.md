# Approach 3: Nivi fit-together circle

**Goal:** the client's full drawing on one 300 mm circle, made of separate pieces that fit together like Lego. Nothing the client drew is removed. Black and white PLA, 0.4 mm nozzle, no light.
**Stage:** POCs planned. No print file yet. The target is in [`final/FINAL-APPROACH.md`](final/FINAL-APPROACH.md), and the analysis behind it is in [`research/README.md`](research/README.md).
**Source drawing:** same as approach 1, [`nivi-drawing.jpg`](../approach-1-nivi-stacked/art/nivi-drawing.jpg).

![Computer preview of the full circle](final/preview.jpg)

## How it differs from approach 1

| | Approach 1 | Approach 3 |
|---|---|---|
| Size | 170 mm | 300 mm |
| Head width | 38 mm | 66 mm |
| Pieces | A few, stacked for depth | 28, each element is its own piece |
| Main risk | Small face prints messy | Pieces do not fit well, visible seams |

## POCs

No print files are made yet. A folder is added under `pocs/` when a POC is built.

| POC | Question | Filament | Status | Result |
|---|---|---|---|---|
| 1. Fit test | Which gap fits best: 0.1, 0.15 or 0.2 mm? One eye, a piece of hairline and a temple edge | About 5 g | Planned | |
| 2. Baby only | Do the baby's pieces fit, and does the face look right? | About 35 g | Planned | |
| 3. Seam and water | Does the base seam show, and do the water lines print clean on grey? | Not worked out | Planned | |

Weights are rough guesses, without purge.

## Decision

| If | Then |
|---|---|
| All three pass | Build `final/v1` |
| Eyes do not fit | Print the eyes as part of the face |
| Other pieces do not fit | Try another gap, or join small pieces into bigger ones |
| The seam shows too much | Move the seam under the baby and the name, or add a cover piece |
| The full circle is too large or too costly | Use the big-face version in [`research`](research/README.md#other-version-big-face) |

Decision taken:
