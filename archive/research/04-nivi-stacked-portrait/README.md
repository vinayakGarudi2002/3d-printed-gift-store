# Nivi: stacked portrait (archived)

Replaced by [the new approach](../../../print-lab/approach-1-nivi-stacked/README.md).

Art: [`nivi-drawing.jpg`](../../../print-lab/approach-1-nivi-stacked/art/nivi-drawing.jpg). Printer: Bambu Lab A1 mini, 0.4 mm nozzle, black and white PLA.
All pictures here are computer simulations. Nothing has been printed yet (24 Dec 2026).

**Short answer:** stacking gives the premium look. White over black gives the accurate face. They are two separate things.

![Stacked look](images/stacked-look.png)

## How the face stays accurate

1. **The black lines are not printed. They are gaps.**
   The plate is black. The nozzle prints only the white skin on top and leaves a thin space where a line should be.
   A 0.4 mm nozzle cannot print a clean line much thinner than 0.4 mm, but two white areas can sit closer together than that.
   Example: the line above the eye is about 0.3 mm in the art. Printed as a black line it grows to about 0.45 mm and touches the eye in places. As a gap it can stay near 0.3 mm.
2. **The face is traced from the original art.** It is not redrawn by AI, so the likeness does not change.
3. **Only what cannot print is changed.** Lines thinner than the gap limit are widened to the limit. White hair strands are at least about 0.4 mm. The white dot in each eye is enlarged to 0.6 mm so it survives.
4. **The white is only 0.32 mm high (4 layers of 0.08 mm).** Low walls stay sharp. The shade test showed that 4 layers already look about 95% white.
5. **The head is 38 mm wide** on the 170 mm piece. The baby is a separate part, so a bad face means one small reprint.

![Face comparison](images/face-comparison.png)

Share of the face area that differs from the art (simulated):

| Method | Wrong area | Extra black |
|---|---|---|
| White over black, 0.3 mm gaps | **1.2%** | +5% |
| White over black, 0.4 mm gaps | 2.2% | +13% |
| Old way: black lines on white, 0.45 mm lines | 2.8% | +22% |
| White over black, 0.5 mm gaps | 3.5% | +23% |

So the method wins only if the printer can hold gaps of 0.4 mm or less. We know 0.5 mm is clean and 0.2 mm is messy (test 3). Nothing between them has been tested. That is what the test tile is for.

## Face test tile

File: [`test steels/Aayam-Nivi-Face-Test.zip`](../../test%20steels/Aayam-Nivi-Face-Test.zip). Steps are in its `READ-ME.txt`.

![Test tile](images/face-test-tile.png)

- The same face three times, with 0.3, 0.4 and 0.5 mm gaps, at final size.
- A gap ruler from 0.2 to 0.5 mm.
- 133.6 x 62 x 1.12 mm, about 9 g, one filament change before layer 10 (0.88 mm).

| Result | Next step |
|---|---|
| 0.3 is clean | Use 0.3 mm gaps for the baby piece |
| Only 0.4 is clean | Use 0.4 mm gaps. Still closer to the art than the old way |
| Only 0.5 is clean | Make the baby bigger, or tune flow and speed and test again |

Write the result in `test steels/TEST-LOG.md`, test 7.

## The stacked piece

| Part | Colour | Height above background | Filament changes |
|---|---|---|---|
| Background: temple, water, hand | 2 white layers over black, so it looks softer | 0 | 1 |
| Name | Black | 3.5 mm | 0 |
| Baby, about 96 mm tall | 4 white layers over black | 5 mm | 1 |
| Ring, 170 mm | Black | 6 mm | 0 |

Hidden spacers lift the baby. Pegs and holes line the parts up before gluing. Heights are starting values.

## Order of work

1. Print the face test tile and pick the gap.
2. Print the baby piece with that gap.
3. Print the background, name and ring, then glue.

## Still open

- Name: the art says "Nivi", the commit that added it says "Jeet". Confirm the spelling before printing the name.
- The tile file was checked by script only. It has not been opened in Bambu Studio.
- Temple and water need some hand cleaning before the background is made.
