# Approach 4: three boys circle

**Goal:** every element of the client's picture of three boys in one 170 mm circle, made of 9 parts. Black and white PLA, 0.4 mm nozzle, no light.
**Stage:** POCs planned. The POC 1 print file is ready. The target is in [`final/FINAL-APPROACH.md`](final/FINAL-APPROACH.md), and the analysis behind it is in [`research/README.md`](research/README.md).
**Source picture:** kept out of this repo, because it is public.

![Computer preview of the target](final/preview.jpg)

## How it differs from the other approaches

| | [Approach 2](../approach-2-three-boys/README.md) | [Approach 3](../approach-3-nivi-fit-together/README.md) | Approach 4 |
|---|---|---|---|
| Picture | Three boys, waist up | Nivi | Three boys, full body |
| Shape | 173 x 119 mm plaque | 170 mm circle | 170 mm circle |
| Elements | Stadium, ball and legs left out | All | All |
| Head width | 54 to 58 mm | 49 mm | 45 to 48 mm |
| Parts | 1 | 15 | 9 |
| Heads | Part of the plaque | Face and hair are two pieces | One piece each |

## POCs

Print in this order.

| POC | Question | Filament | Status | Result |
|---|---|---|---|---|
| [Approach 3 POC 1](../approach-3-nivi-fit-together/pocs/poc-1-fit-test/README.md) | Which gap fits best, and are 0.40 mm lines clean? Shared by both approaches | About 3.4 g | File ready, not printed | |
| [1. Head and body](pocs/poc-1-head-and-body/README.md) | Does a one-piece face print clean at 46 mm, and do the smallest details on the flower shirt survive? | About 5.2 g | File ready, not printed | |
| 2. Base corner: crowd, trees, grass and one pocket | Do the greys and the small crowd print clean, and does a part sit well in its pocket? | About 3 g, rough guess | Waits for the fit test | |

POC 1 does not need the fit test result, so it can be printed at any time.

### What covers each part

| Part | Tested by |
|---|---|
| Right head, right body | POC 1, the real parts |
| Left head, middle head | POC 1. Same method and almost the same size |
| Left body, middle body, football | POC 1. Same method. These have more black |
| Sky, trees, crowd, pitch, grass | POC 2 |
| Floodlights, ring, full base, all 9 parts together | Only the complete print |

## Decision

| If | Then |
|---|---|
| All pass | Build `final/v1`. Print the base first and check that it is flat |
| The face is messy | Try 0.45 mm lines, or use the bigger heads of [layout C](research/README.md#three-layouts) |
| Only the flower shirt is messy | Fewer and bigger flowers, then repeat only the body |
| Parts do not fit | Use another gap from the fit test |

Decision taken: layout B, and each head is one piece.
