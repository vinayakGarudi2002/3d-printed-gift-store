# Card research

Ideas for Aayam cards in black and white PLA. Card size: 85.6 x 54 mm. All names and lines are samples.
The images are computer renders. Nothing here has been printed yet.

| Folder | Idea | What is inside |
|---|---|---|
| `01-line-art-story-cards` | Flat line art with a short message | One sheet, 6 designs |
| `02-3d-story-cards` | Cards that do something: tilt, light, pop-up, two halves | One sheet and 8 images |
| `03-character-cards` | Name + animal that shows who the person is | One sheet, 6 images and the lion STL |
| `04-nivi-stacked-portrait` | Portrait from stacked pieces, and how the face stays accurate | Guide, 3 images. Test file: `test steels/Aayam-Nivi-Face-Test.zip` |
| `Nivi approach 1` | **Print this one first.** One big face, white over black | Guide, 1 image and the print zip |
| `Three boys approach 1` | Three faces on one wide plaque, same method. Print after `Nivi approach 1` | Guide, 1 image and the print zip |

## Lion test print

Easiest way: use `test steels/Aayam-Lion-Card.zip`. Its 3MF already has the settings and the pause.
To set it up by hand from the STL:

File: `03-character-cards/stl/Aayam-Lion-Card.stl` (85.6 x 54 x 4.3 mm, about 8 g)

1. Use the A1 mini with a 0.4 mm nozzle, 0.16 mm first layer and 0.08 mm other layers. No supports, no ironing.
2. Layers 1 to 14 are the black base and end at 1.20 mm.
3. Add one pause before layer 15 (top at 1.28 mm). An STL cannot store the pause, so add it in Bambu Studio.
4. At the pause, load white, purge until clean, then resume.

Check on the print: eye dots stick, small letters stay open, sloped pieces look smooth.
Write the result in `test steels/TEST-LOG.md`, test 6.
