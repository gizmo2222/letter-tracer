# Letter Tracer

A letter-tracing app for young children (finger on a phone or tablet, or a mouse). One file,
`index.html`: CSS, markup and one classic `<script>`. No build step, no dependencies, no server code.
Live at metacrystal.com/letter-tracer.html. How it plays and the tuning constants are in `README.md`.

## Run

Open `index.html` in a browser, or serve the folder (the Claude preview config uses this):

```powershell
npx serve -l 5501 .
```

Then browse to http://localhost:5501. Check touch input with the browser's device emulation.

## Test

Playwright loads `index.html` from disk and drives it with mouse and synthetic touch events
(`tests/*.spec.mjs`, shared helpers in `tests/helpers.mjs`). The first time, install the browser:

```powershell
npx playwright install chromium
```

Then run the suite (about 15 seconds; `npm run test:quiet` prints less):

```powershell
npm test
```

Coverage (lines and functions of the script no test reaches; currently 100% of lines):

```powershell
npm run coverage
```

Mutation check (applies each mutant in `tools/mutants.json` to a scratch copy outside the repo and
reruns the suite; about half an hour, see `tools/README.md`):

```powershell
node tools/mutate.mjs --work $env:TEMP\lt-mutants
```

For look and feel, still check by hand in the browser: both cases, both modes, a resize, and a reload
(settings are kept in localStorage under `lettertracer:v1`).

## Deploy

`.github/workflows/deploy.yml` uploads `index.html` over SFTP **on every push to `main`**. So a push to
`main` is a deploy: it needs Nick's OK. Work on branches; never push `main` without asking.

## How the code fits together

- Letters live in a 0-100 square (`PATHS_UC`, `PATHS_LC`). Each `M` sub-path is one stroke, in writing
  order and direction, so the path data is the stroke order.
- Two stacked canvases: `guide-canvas` (the letter, guide, start dot) and `draw-canvas` (the child's ink).
- The child's ink is logged in letter space (`inkLog`) so resizes, rotation, size and theme changes redraw
  it with `replayInk` instead of losing it.
- Lines mode: `buildStrokes` samples points along each stroke; `markCoverageLine` advances the current
  stroke only when traced from its start, in order. Blocks mode: `buildPixelMap` turns the solid letter into
  grid buckets; `markCoverageBlock` marks them.
- `paintSegment` is the hub: it draws, counts ink on / off the letter, marks coverage, and on completion
  calls `celebrate` (accuracy at least `ACCURACY_MIN`) or `tryAgain`.

## Areas

Line ranges for every key symbol are in [docs/DOC-MAP.md](docs/DOC-MAP.md). Check them after editing with
`& $HOME\.claude\tools\Test-DocMap.ps1 -Fix`.

| Area | What | Doc-map rows |
|---|---|---|
| styles, markup | CSS and the HTML skeleton | `style`, `body` |
| config, letters, themes | Constants, letter paths, colour themes | `ALPHABET`, `PATHS_UC`, `PATHS_LC`, `THEMES`, `applyTheme` |
| state, prefs, setup | Globals, localStorage, start-up and resize | `letterIndex`, `loadPrefs`, `init`, `resize` |
| geometry, render | Letter space to canvas, redraws | `letterTransform`, `renderLetter`, `replayInk` |
| lines mode | Stroke order and direction | `buildStrokes`, `drawLineGuide`, `markCoverageLine` |
| blocks mode | Colour-in coverage | `buildPixelMap`, `markCoverageBlock` |
| scoring, input | Pointer handling, completion, accuracy | `paintSegment`, `getCoverage`, `accuracy` |
| feedback, controls | Messages, confetti, buttons, letter picker | `celebrate`, `tryAgain`, `pickLetter` |
| deploy | SFTP upload on push to main | `deploy` |

## Overhaul

A multi-session quality pass is running; its ledger is `docs/overhaul-state.md` and its findings are in
`docs/overhaul-findings.md`.
