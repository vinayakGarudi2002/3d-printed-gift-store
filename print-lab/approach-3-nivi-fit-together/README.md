# Approach 3: Nivi fit-together circle

**Goal:** every element of the client's drawing on the existing 170 mm circle, made of separate pieces that fit together like Lego. Black and white PLA, 0.4 mm nozzle, no light.
**Stage:** The fit test passed. POC 2 and 3 are skipped. The final print is [approach 5](../approach-5-nivi-raised/README.md), the same design with raised parts. The flat target is in [`final/FINAL-APPROACH.md`](final/FINAL-APPROACH.md), and the analysis behind it is in [`research/README.md`](research/README.md).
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

Each POC prints real components, or pieces of them, at final size, and each one covers a different kind of problem. Print them in order. POC 2 is built after the POC 1 result, because it needs the right gap. A folder is added under `pocs/` when a POC is built.

| POC | Question | Filament | Status | Result |
|---|---|---|---|---|
| [1. Fit test](pocs/poc-1-fit-test/README.md) | Which gap fits best: 0.1, 0.15 or 0.2 mm? And do fine lines stay sharp? A piece of fringe, a foot and a temple tower | About 3.4 g | Printed | All pieces fit, and the three gaps feel the same. 0.15 mm is used |
| 2. Face and hair | Does the 49 mm face look right, and does one piece sit well inside another? | About 4 g | Skipped | Tested in the final print |
| 3. Temple corner: the right temple wing and the base around it, with sky and water | Do the smallest details and the greys print clean, and do the base pockets work? | About 10 g | Skipped | Tested in the final print |

The POC 2 and 3 weights are rough guesses, without purge.
Approach 1 POC 2 also helps here. It tests 0.3 and 0.4 mm gaps and the grey shades.

### What covers each component

| Component | Tested by |
|---|---|
| Feet | POC 1. The left foot is the real part |
| Shirt, trousers, baby's hands, blessing hand | POC 1. Same white over black, similar lines and joints as the foot |
| Face, hair | POC 2, the real parts |
| Bow tie | POC 2. Like the hair, it is a black piece set inside another piece |
| Right temple wing | POC 3, the real part |
| Left temple wing | POC 3. Same kind of detail as the right wing |
| Sky, water | POC 3, one corner of the base |
| Name, rays | No POC. Simple, bold shapes and lines |
| Ring, full base, all 15 pieces together | Only the complete print |

A part that passes can be used in the final circle, if the gap and the thickness do not change.

## Decision

| If | Then |
|---|---|
| All three pass | Build `final/v1`. Print the base first and check that it is flat before printing the rest |
| Pieces do not fit | Try another gap, or join small pieces into bigger ones |
| Temple or water is messy | Remove more of the smallest lines and repeat |
| The face is messy | Use the [big-face version](research/README.md#other-version-big-face) |
| The client wants a large wall piece | Use the [300 mm version](research/README.md#other-version-300-mm) |

Decision taken: 170 mm is the main plan. 300 mm is too large for most homes.
