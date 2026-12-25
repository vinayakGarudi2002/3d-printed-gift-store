# Research: three full-length boys in one circle

All numbers are computer checks. Nothing here is a print result.

## Three layouts

![Three layouts](layouts.png)

Face area that differs from the traced picture, with the same line method.

| Layout | Heads | Left | Middle | Right | |
|---|---|---|---|---|---|
| A. Client's layout, only shrunk | 37 to 40 mm | 1.1% | 0.7% | 1.0% | Weakest faces |
| **B. Bigger heads** | 45 to 48 mm | 0.6% | 0.4% | 0.6% | **Chosen** |
| C. Biggest heads | 50 to 54 mm | 0.4% | 0.2% | 0.4% | Bodies look too small |

## Accuracy of layout B

| Area | Black lines kept | White gaps kept | Area that differs |
|---|---|---|---|
| Faces: left / middle / right | 100 / 100 / 100% | 100 / 100 / 97% | 0.7 / 0.6 / 0.8% |
| Heads with hair | 100 / 100 / 100% | 97 / 99 / 98% | 1.4 / 1.2 / 1.2% |
| Shirts | 100 / 100 / 100% | 88 / 92 / 80% | 2.8 / 2.3 / 3.4% |
| Trousers and shoes | 100 / 99 / 100% | 95 / 95 / 95% | 2.3 / 2.4 / 4.2% |
| Football | 100% | 67% | 3.3% |

- These numbers are for the complete design. The layout table is a quicker test of the faces alone.
- They compare the design with a cleaned black and white tracing, not with the grey picture. Changes in size and place are not counted.
- The background is redrawn, so it has no accuracy number.

## Nozzle paths

Six parts were sliced in PrusaSlicer and compared with the same tracing.

| Part | Area that differs | Black lines kept | White gaps kept |
|---|---|---|---|
| Heads: left / middle / right | 2.4 / 2.3 / 2.1% | 98 / 99 / 100% | 96 / 98 / 98% |
| Bodies: left / middle / right | 3.3 / 3.3 / 3.7% | 100 / 97 / 99% | 94 / 93 / 87% |

The flower shirt is the weakest part. That is why it is in POC 1.

## Necks

The first version had the side bodies 4 to 5 mm away from the middle of the chin. That is fixed.

| Neck away from the chin middle | Left boy | Right boy |
|---|---|---|
| First version | 4.1 mm | 4.6 mm |
| Now | 0.3 mm | 0.2 mm |

## How the grey picture became line art

1. Smooth the picture along its own strokes. This removes the woven texture and keeps the lines.
2. Keep dark areas, dark lines, and light strokes inside dark areas.
3. Trace with `potrace`.
4. Widen thin lines to 0.40 mm in the middle and keep the thin ends, as in [approach 3](../../approach-3-nivi-fit-together/research/README.md#line-method-why-the-first-files-looked-rough).
