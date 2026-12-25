# Print lab

All 3D print work lives here. One folder per approach, from first idea to final print.
**Status of this page: proposal (25 Dec 2026).** The old folders have not been moved yet. See "Move plan" below.

## Tracker

| Approach | Goal | Stage | Next step |
|---|---|---|---|
| [1. Nivi stacked portrait](approach-1-nivi-stacked/README.md) | Line art + printed shades + stacked pieces, 170 mm | POCs planned | POC 1, paper check |
| 2. Three boys | Same mix on a wide plaque | Waiting for approach 1 | Folder is added when the old files move |

Stages, in order: `Idea` > `POCs planned` > `POCs running` > `Final test` > `Done` or `Stopped`.

## Folder structure

```text
print-lab/
  README.md                        this page: tracker and rules
  LEARNED.md                       what every test has taught us (added with the move)
  approach-1-nivi-stacked/
    README.md                      goal, POC results, decision
    art/                           the source drawing or photo
    pocs/
      poc-1-paper/                 README.md, print zip, photos/
      poc-2-face-and-shades/
      poc-3-stacking/
    final/
      FINAL-APPROACH.md            the final approach, updated after each POC
      preview.jpg
      v1/                          print zip, photos/, result
      v2/                          only if v1 needs a fix
  approach-2-three-boys/           same layout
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

## Move plan (waiting for a yes)

| Now | Moves to |
|---|---|
| `research/Nivi approach 1/` | `print-lab/approach-1-nivi-stacked/backup-big-face/` |
| `tests/IMG-20261224-WA0002.jpg` | `print-lab/approach-1-nivi-stacked/art/nivi-drawing.jpg` |
| `research/Three boys approach 1/` | `print-lab/approach-2-three-boys/pocs/poc-1-lines-only-plaque/` |
| Rules in `test steels/TEST-LOG.md` | Copied to `print-lab/LEARNED.md` |
| Rest of `research/` | `archive/research/` |
| `test steels/` | `archive/test steels/` |
| `test prints/` | `archive/test prints/` |

Links inside the moved files are fixed in the same commit.
Tests 5 (37 mm face), 6 (lion card) and 7 (Nivi gap tile) were never logged as printed. They go to the archive marked "parked".

**Not touched:** the website folders `src`, `public`, `server`, `supabase`, `screenshots`, and the test code in `tests`. The website does not use any of the print folders.
