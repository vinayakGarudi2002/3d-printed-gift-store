# Approach 3: Nivi fit-together circle

**Goal:** every element of the client's drawing on the existing 170 mm circle, made of separate pieces that fit together like Lego. Black and white PLA, 0.4 mm nozzle, no light.
**Stage:** POCs planned. The POC 1 print file is ready. The target is in [`final/FINAL-APPROACH.md`](final/FINAL-APPROACH.md), and the analysis behind it is in [`research/README.md`](research/README.md).
**Source drawing:** same as approach 1, [`nivi-drawing.jpg`](../approach-1-nivi-stacked/art/nivi-drawing.jpg).

![Computer preview of the target](final/preview.jpg)

## How it differs from approach 1

| | Approach 1 | Approach 3 |
|---|---|---|
| Size | 170 mm | 170 mm |
| Layout | Same as the drawing | Bigger baby, name moved onto the ring |
| Head width | 38 mm | 49 mm |
| Pieces | A few, stacked for depth | 15, each big element is its own piece |
| Main risk | Small face prints messy | Pieces do not fit well |

## POCs

Print POC 1 first. A folder is added under `pocs/` when a POC is built.

| POC | Question | Filament | Status | Result |
|---|---|---|---|---|
| [1. Fit test](pocs/poc-1-fit-test/README.md) | Which gap fits best: 0.1, 0.15 or 0.2 mm? And do fine lines stay sharp? A piece of fringe, a foot and a temple tower | About 3.4 g | File ready, not printed | |
| 2. Baby only | Do the baby's pieces fit, and does the 49 mm face look right? | About 16 g | Planned | |
| 3. Temple and water | Do the smallest temple and water lines print clean on grey? | Not worked out | Planned | |

The POC 2 weight is a rough guess for solid pieces 2 mm thick, without purge.
Approach 1 POC 2 also helps here. It tests 0.3 and 0.4 mm gaps. If 0.4 mm prints clean, more temple and water detail can come back.

## Decision

| If | Then |
|---|---|
| All three pass | Build `final/v1` |
| Pieces do not fit | Try another gap, or join small pieces into bigger ones |
| Temple or water is messy | Remove more of the smallest lines and repeat |
| The face is messy | Use the [big-face version](research/README.md#other-version-big-face) |
| The client wants a large wall piece | Use the [300 mm version](research/README.md#other-version-300-mm) |

Decision taken: 170 mm is the main plan. 300 mm is too large for most homes.
