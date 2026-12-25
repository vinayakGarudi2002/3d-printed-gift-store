# Approach 1: Nivi stacked portrait

**Goal:** an accurate, premium-looking Nivi piece, 170 mm wide, in black and white PLA with a 0.4 mm nozzle and no light.
**Stage:** POCs planned. The target is in [`final/FINAL-APPROACH.md`](final/FINAL-APPROACH.md). Source drawing: [`art/nivi-drawing.jpg`](art/nivi-drawing.jpg).

![Computer preview of the target](final/preview.jpg)

## POCs

| POC | Question | Filament | Status | Result |
|---|---|---|---|---|
| [1. Paper](pocs/poc-1-paper/README.md) | Is the face big enough, and does the depth look good? | 0 g | Planned | |
| [2. Face and shades](pocs/poc-2-face-and-shades/README.md) | Does a 38 mm face print clean, and do the greys look right? | About 3.6 g | File ready, not printed | |
| [3. Stacking](pocs/poc-3-stacking/README.md) | Do the heights, shadows and glue joints look premium? | About 3.1 g | File ready, not printed | |

Weights are without purge.
Print POC 3 before POC 2. POC 3 is all black and POC 2 starts black, so both need only one filament change.

## Decision

| If | Then |
|---|---|
| All three pass | Build `final/v1` |
| The face is messy at 38 mm | Use the backup: head and shoulders with a 73 mm face ([`backup-big-face`](backup-big-face/README.md)) |
| Only the greys are wrong | Change the number of white layers and reprint the patch |
| Only the depth is wrong | Use the other spacers from POC 3, or change the height and repeat |

Decision taken:
