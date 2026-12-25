# Research: how to keep every element

All numbers are computer checks on the client's drawing. Nothing here is a print result.

## The idea

A [video](https://www.youtube.com/shorts/9NUJJDNE-ww) shows a model printed as separate one-colour parts that are then put together. We use the same idea for the big shapes. Fine face lines (nose, mouth, eyelids) stay printed on the face piece, because they are too thin to be loose parts.

## Plain scaling: what size keeps the detail

The thinnest line that has printed clean is 0.5 mm. We scaled the drawing to four sizes, widened everything to 0.5 mm, and measured what was left.

| Circle | Head | White gaps kept: temple | Water | Face | Area that differs: temple | Water | Face |
|---|---|---|---|---|---|---|---|
| 170 mm | 38 mm | 78% | 66% | 76% | 11.5% | 19.1% | 5.5% |
| 260 mm | 59 mm | 99% | 93% | 93% | 2.8% | 5.5% | 1.8% |
| 300 mm | 68 mm, 66 mm after trimming | 99% | 97% | 95% | 1.6% | 3.2% | 1.1% |
| 340 mm | 77 mm | 99% | 98% | 99% | 0.9% | 2.0% | 0.6% |

- Black lines stay at 98% or more at every size. Small sizes fail because the white gaps close up.
- Plain scaling needs about 300 mm. That is too large for most homes, so we rearranged the drawing instead.

## Main plan: rearranged at 170 mm

The baby is bigger and the name moves onto the ring. Thin lines are widened to 0.40 mm.

| Area | Black lines kept | White gaps kept | Area that differs |
|---|---|---|---|
| Face | 100% | 96% | 1.4% |
| Hair | 100% | 92% | 4.6% |
| Body | 100% | 99% | 0.9% |
| Blessing hand | 100% | 97% | 0.7% |
| Temple | 100% | 97% | 6.2% |
| Water | 100% | 88% | 5.5% |

- These numbers use the new line method below. With the old lines, the temple differed by 11.5%, the hair by 9.4% and the water by 9.2%.
- They compare the design with the drawing. The nozzle paths of the full circle are not checked yet.
- The face, body and blessing hand stay close to the drawing. The temple, hair and water are a little simpler.
- Each area is compared with the drawing at its new size. The change in layout is not counted.
- 150 mm is not planned. The head would drop to about 43 mm and more gaps would close.

## Line method: why the first files looked rough

We sliced the 49 mm face and compared the nozzle paths with the client's drawing. The nozzle followed the file well. The file was the problem: every line had been made 0.5 mm wide with round ends.

| Line method | Face area that differs, nozzle paths |
|---|---|
| Old: every line at least 0.5 mm, round ends | 4.7% |
| **New: smooth curves, 0.40 mm in the middle, thin ends** | **1.3%** |
| New, 0.30 mm in the middle | 0.9% |

0.40 mm is the choice, because 0.30 mm is riskier to print. Neither is proven yet. Tools: `potrace` for smooth curves and PrusaSlicer to check the nozzle paths.

## Other version: 300 mm

The client's own layout with nothing moved, in 28 pieces. It keeps the most detail, but it is large, needs about 280 g by the same rough guess, and its base prints in four pieces with a seam that shows a little.

| Area | Black lines kept | White areas kept | Area that differs |
|---|---|---|---|
| Sky and rays | 100% | 98.5% | 0.1% |
| Blessing hand | 100% | 93.8% | 2.6% |
| Temple | 99.8% | 98.9% | 2.6% |
| Water and swirls | 99.9% | 97.5% | 2.2% |
| Baby | 99.9% | 95.6% | 0.8% |

Part of the blessing hand's difference is the black edge we added around it.

![300 mm version](300mm-preview.jpg)

![300 mm parts](300mm-parts.png)

## Other version: big face

The first try was a 170 mm circle zoomed in on the face. The head is 91 mm wide, and the main face area differs from the drawing by 0.4%. It has 9 pieces.

It is the more accurate face, but it loses the blessing hand, rays, water, trousers and feet. It is not the choice, because the client's elements must stay. Keep it as the backup.

![Big face version](big-face-preview.jpg)

![Big face parts](big-face-parts.png)

## Not checked yet

- Fit between pieces, seams and glue.
- The real grey shades.
- Print time, filament and purge.
- Nothing has been opened in Bambu Studio.
