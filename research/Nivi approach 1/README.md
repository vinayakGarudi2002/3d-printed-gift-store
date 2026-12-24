# Nivi approach 1: one big face, white over black

Print this one file: [`Nivi-Approach-1.zip`](Nivi-Approach-1.zip). Steps are in its `READ-ME.txt`.

![Art on the left, print simulation on the right](art-vs-print.png)

Left: the art. Right: a computer simulation of the print. Nothing has been printed yet (24 Dec 2026).

## The approach

1. **Print a black plate.** 14 layers, 1.20 mm.
2. **Change to white once.** The file has the pause.
3. **Print only the skin and the light hair in white.** 4 layers, 0.32 mm.
4. **The black lines are gaps.** Eyelids, nose and mouth are places where no white is printed, so the black plate shows.
5. **The face is big: the head is 73 mm wide.** The nozzle stays the same size, so a bigger face loses less detail.

## Why this has the best chance

It uses only things that already printed well in `test steels/TEST-LOG.md`:

| Choice in this file | What the earlier tests showed |
|---|---|
| Lines and gaps of about 0.5 mm or more | Test 3: 0.5 mm is clean, 0.2 mm is messy |
| 4 white layers of 0.08 mm | Test 4: more white adds almost nothing |
| Black and white only, no grey shades | Test 1: the detailed black and white face was the best |
| Same filament, layer heights and process settings as the shades print | Test 4 printed with them |

Simulated difference from the art, measured on the same part of the face:

| Method | Wrong area | Extra black |
|---|---|---|
| Old way: black lines on white, 38 mm head | 2.8% | +22% |
| White over black, 38 mm head, 0.4 mm gaps | 2.2% | +13% |
| **Approach 1: white over black, 73 mm head** | **0.8%** | **+5%** |

## What was changed from the art

- Lines and hair strands thinner than about 0.5 mm were widened. Very small specks were removed, so the hair has fewer strands.
- The white dot in each eye was enlarged to 0.9 mm so it sticks.
- Everything else is traced from `tests/IMG-20261224-WA0002.jpg`. The face was not redrawn.

## File facts

82.3 x 83.9 x 1.52 mm. 18 layers. About 11 g plus purge. One pause before layer 15 (1.28 mm).

## Good print means

- Eyelid, nose and mouth lines are open and unbroken.
- Both white eye dots are there.
- From 1 metre it looks like the art.

Write the result in `test steels/TEST-LOG.md`, test 8.

## If it works

Use this face as the front piece of the stacked portrait in `../04-nivi-stacked-portrait`.
At this size the full sitting baby would be about 183 mm tall. That does not fit a 170 mm ring, so the design becomes head and shoulders, with the temple behind and the name below.

## Not checked

The file was checked by script, layer by layer. It has not been opened in Bambu Studio and has not been printed.
