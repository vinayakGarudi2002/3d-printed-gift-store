# POC 2: face and shades

**Question:** does a 38 mm face print clean, and do the greys look right?
**File:** [`Nivi-POC-2-Face-And-Shades.zip`](Nivi-POC-2-Face-And-Shades.zip). Steps are in its `READ-ME.txt`.
**Filament:** about 3.6 g, plus one purge. Print POC 3 first, so black is already loaded.

![Preview drawn from the print file](preview.png)

## Print

| Piece | What it tests | Layers |
|---|---|---|
| Head with one notch | 0.3 mm gaps. 1.2% of the face differs from the art (simulated) | 5 black + 4 white |
| Head with two notches | 0.4 mm gaps. 2.2% of the face differs from the art (simulated) | 5 black + 4 white |
| Background, temple | Light grey | 5 black + 2 white |
| Background, water | Darker grey | 5 black + 1 white |

9 layers, one pause before layer 6 (0.56 mm). The base is thinner than in the final piece, only to save filament.

## Pass when

- The eyelid, nose and mouth lines are open and unbroken on at least one face.
- Both white eye dots are there.
- Temple and water are two clearly different greys, and both are darker than the face.

## Result

- Date:
- Cleaner face (0.3 / 0.4 / none):
- White eye dots (both / one / none):
- Greys (good / too light / too dark):
- Any setting changed:
- Photo: put it in [`output/`](output/README.md)

**Decision (pass / repeat / use the backup):**

## Not checked

Opened and sliced in Bambu Studio 2.9.2.65 without errors, about 34 minutes. It has not been printed yet.
