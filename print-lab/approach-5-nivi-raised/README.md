# Approach 5: Nivi raised circle

**Goal:** the final 170 mm Nivi circle, with parts at different heights so the child comes out of the picture.
**Stage:** Final test. Print files ready, not printed yet.
**Download:** [`Nivi-Raised-Print.zip`](Nivi-Raised-Print.zip). One zip with 4 print files.
**Printer:** Bambu Lab A1 mini, 0.4 mm nozzle, black and white PLA.

![How the finished circle should look, computer preview](final-look.jpg)

## 1. Print

Print the files in this order. Look at each print before you start the next one.

| File | What it prints | Colour change | Layer height, mm | Layers | Time | Filament |
|---|---|---|---|---|---|---|
| `Nivi-Raised-1-Child-Hand-Name.3mf` | 9 pieces: face, shirt, 2 trouser legs, 2 feet, baby's hands, blessing hand, name | Black, then white from layer 22 (3.36 mm) | Black 0.16, white 0.08 | 25 | 1 h 50 min | 31.1 g |
| `Nivi-Raised-2-Base.3mf` | 1 piece: sky and water, with pockets | Black, then white from layer 9 (1.36 mm) | Black 0.16, white 0.08 | 10 | 1 h 32 min | 25.0 g |
| `Nivi-Raised-3-Temple-Hair-Bow.3mf` | 4 pieces: 2 temple wings, hair, bow tie | Black, then white from layer 12 (1.84 mm) | Black 0.16, white 0.08 | 15 | 1 h 04 min | 13.7 g |
| `Nivi-Raised-4-Ring.3mf` | 1 piece, open at the bottom | None, black only | 0.20 | 12 | 24 min | 5.2 g |

Total about 75 g plus purge, and about 4 h 50 min. Times and weights are from Bambu Studio.

**Layer height:** already set inside the files. Black is a plain block, so it can be thick. White draws the picture, so it must stay 0.08. On the base, water is one 0.08 layer and sky is two. With 0.16 everywhere, both become the same grey, and the base saves only 2 minutes.

1. Open the `.3mf` in Bambu Studio and choose the A1 mini.
2. Do not change the size, the settings or the position. Do not use auto arrange.
3. Start with **black**. When the printer pauses, change to **white** and continue. File 4 is black only.
4. Let the plate cool before you take the pieces off. Tower tips and hair ends are thin.

![What each file prints](plates.png)

## 2. Put it together

The numbers are the same in both pictures.

![Assembly steps](assembly.png)

1. **Ring (2) on the base (1).** The open part of the ring goes to the bottom.
2. **Temple (3, 4).** Left wing and right wing. The thin tower tips are already on the base.
3. **Blessing hand (5) and trouser legs (6, 7).**
4. **Shirt (8) and baby's hands (9).**
5. **Feet (10, 11).** Toes point outwards.
6. **Face (12).**
7. **Hair (13)** in the pocket on the face. **Bow tie (14)** in the pocket on the shirt.
8. **Name (15)** last. It fills the open part of the ring.

- Try everything **without glue** first. The gap is 0.15 mm on every side.
- If a piece is tight, clean its bottom edge. Do not force it.
- To take a piece out, push it from behind through the small round hole.
- When everything fits, take the pieces out one by one and put a very small drop of glue under each. Keep glue away from the edges.

## 3. After printing

Fill in [`output/README.md`](output/README.md) and put the photos in the same `output` folder.

## Heights

Black top of each part, above the sky. White adds up to 0.3 mm.

| Part | Height |
|---|---|
| Hair | 4 mm |
| Bow tie | 3.5 mm |
| Face, name | 3 mm |
| Shirt, trousers, feet, baby's hands, blessing hand | 2.5 mm |
| Ring | 2 mm |
| Temple | 0.9 mm |
| Sky and water | 0 mm |

## What is proven and what is not

| Proven in the [fit test](../approach-3-nivi-fit-together/pocs/poc-1-fit-test/README.md) | Not proven yet |
|---|---|
| Pieces fit their pockets with a 0.15 mm gap | The full face and the hair piece |
| Foot and fringe lines print clean | The greys of sky and water (1 and 2 white layers) |
| | The 170 mm base staying flat |
| | Small temple arches. They were the weakest part of the fit test |

## Decision

| If | Then |
|---|---|
| Everything fits and looks good | Done. Use this method for the next client |
| One part is bad | Fix and print only that part again |
| The base is not flat | Make the base thicker and print file 2 again |
