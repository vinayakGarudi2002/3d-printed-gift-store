# POC 1: fit test

**Question:** which gap between pieces fits best: 0.10, 0.15 or 0.20 mm on every side?
**File:** [`Nivi-A3-POC-1-Fit-Test.zip`](Nivi-A3-POC-1-Fit-Test.zip). Steps are in its `READ-ME.txt`.
**Filament:** about 3.8 g, black only. No pause and no filament change.

![Preview drawn from the print file](preview.png)

## Print

Three trays, each with three loose copies of the same piece. All shapes come from the 170 mm design at real size.

| Piece | Size | What it tests |
|---|---|---|
| Foot, with the trouser cuff on the tray | 27 x 14 mm | A normal piece with small toe curves |
| Fringe | 20 x 10 mm | Thin pointed hair tips |
| Temple tower | 10 x 19 mm | The thinnest part of the design, the spire |

Loose pieces are 1.2 mm thick. One dot is 0.10 mm, two dots 0.15 mm, three dots 0.20 mm.
22 layers, the same layer heights as the other face prints, so the result carries over.

## Pass when

- For each shape, at least one copy goes in with finger pressure and sits level with the tray.
- No spire or hair tip breaks.

## How to use the result

| Result | Then |
|---|---|
| One gap holds in all three trays | Use it everywhere. The pieces press in, and glue is only for safety |
| Goes in, but is loose | Use the smallest gap that goes in, and glue the pieces |
| 0.20 mm does not go in | Repeat with 0.25 and 0.30 mm |
| A spire or hair tip breaks | Print that detail on the base instead of on the loose piece |

## Result

Write one of these in each box: holds / loose / does not go in.

| Piece | 1 dot, 0.10 mm | 2 dots, 0.15 mm | 3 dots, 0.20 mm |
|---|---|---|---|
| Foot | | | |
| Fringe | | | |
| Temple tower | | | |

- Date:
- Broken tips:
- Any setting changed:
- Photo: put it in [`output/`](output/README.md)

**Decision (gap to use / repeat):**

## Good to know

- Very thin tips were rounded, and the spire was thickened to about 1.1 mm, so they can be loose parts. This changes 2.6% of the fringe shape and 1.8% of the tower shape. The final pieces need the same change.
- This test is all black. The final pieces have thin white layers on top, which may change the fit a little. POC 2 checks that.

## Not checked

Checked by script, layer by layer, and the gaps were measured in the print file. Not opened in Bambu Studio and not printed yet.
