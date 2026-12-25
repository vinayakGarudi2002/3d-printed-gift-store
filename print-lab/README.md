# Print lab

All 3D print work lives here. One folder per approach, from first idea to final print.
What the real prints have taught us: [`LEARNED.md`](LEARNED.md).

## Tracker

| Approach | Goal | Stage | Next step |
|---|---|---|---|
| [1. Nivi stacked portrait](approach-1-nivi-stacked/README.md) | Line art + printed shades + stacked pieces, 170 mm | POCs planned | POC 1 on paper, then print POC 3 and POC 2 |
| [2. Three boys](approach-2-three-boys/README.md) | Same mix on a wide plaque | Waiting for approach 1 | Decide approach 1 first |
| [3. Nivi fit-together circle](approach-3-nivi-fit-together/README.md) | Every element of the client's drawing, 170 mm in 15 pieces | Fit test passed | Continues as approach 5 |
| [4. Three boys circle](approach-4-three-boys-circle/README.md) | Every element of the three boys picture, 170 mm in 9 parts | POCs planned | Print POC 1, the head and body |
| [5. Nivi raised circle](approach-5-nivi-raised/README.md) | Approach 3 with parts at different heights, 15 pieces in 4 print files | Final test | Print the 4 files and put them together |

Stages, in order: `Idea` > `POCs planned` > `POCs running` > `Final test` > `Done` or `Stopped`.

## Folder structure

```text
print-lab/
  README.md                        this page: tracker and rules
  LEARNED.md                       what every real print has taught us
  tools/                           check or repair a print file with Bambu Studio
  approach-1-nivi-stacked/
    README.md                      goal, POC results, decision
    art/                           the source drawing or photo
    pocs/
      poc-1-paper/                 README.md, print zip, photos/
      poc-2-face-and-shades/
      poc-3-stacking/
    backup-big-face/               used if the small face fails
    final/
      FINAL-APPROACH.md            the final approach, updated after each POC
      preview.jpg
      v1/                          print zip, photos/, result
      v2/                          only if v1 needs a fix
  approach-2-three-boys/           same layout
  approach-3-nivi-fit-together/    same layout, plus research/ (size tests, other version)
  approach-4-three-boys-circle/    same layout, plus research/ (layouts, accuracy)
  approach-5-nivi-raised/          final print: one zip, README.md, pictures, output/
archive/                           old work, kept for reference
```

## How an approach moves forward

1. **Plan.** Write the target in `final/FINAL-APPROACH.md`.
2. **POC.** Each POC answers one question, with the smallest print that can answer it.
3. **Record.** Fill in the result in the POC's `README.md` and add a photo.
4. **Decide.** Pass: write what we learned into `FINAL-APPROACH.md`. Fail: change one thing and repeat, or use the backup.
5. **Final test.** When the needed POCs pass, print `final/v1`. If it needs a fix, make `v2`. Never overwrite `v1`.

## Rules

- A new idea for the same product is a new POC. A new product or a new method is a new approach.
- Folder names: small letters, dashes, a number first.
- Every POC README has the same parts: question, print, pass, result, decision.
- Old work goes to `archive/`. Nothing is deleted.
- Check every print file with `tools/bambu.py` before pushing it. How to: [`AGENT_HANDOVER.md`](../AGENT_HANDOVER.md#3d-print-tools-on-this-vm).

## Old work

Old tests, research and photos are in [`archive/`](../archive/README.md), with a list of what moved where. Test rules are in [`LEARNED.md`](LEARNED.md).
