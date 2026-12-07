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
(`tests/*.spec.mjs`, 147 tests; shared helpers in `tests/helpers.mjs`, and new specs import `test` from
`tests/fixtures.mjs`). Timer tests pause Playwright's fake clock after load. The first time, install the browser:

```powershell
npx playwright install chromium
```

Then run the suite (about 30 seconds; `npm run test:quiet` prints less):

```powershell
npm test
```

Coverage (lines and functions of the script no test reaches; currently 100% of lines):

```powershell
npm run coverage
```

Mutation check (applies each of the 62 mutants in `tools/mutants.json` to a scratch copy outside the
repo and reruns the suite; half an hour to an hour, see `tools/README.md`). It only empties a folder that
is new, empty or one it made, so give it a fresh one:

```powershell
node tools/mutate.mjs --work $env:TEMP\lt-mutants-new
```

Balance run (traces all 52 letters and 10 digits in both modes at three screens and four sizes, about 43,000
scenarios in 6 minutes; checks the rules in `tests/scenarios.mjs`, exit 2 when one breaks):

```powershell
node tools/balance.mjs --out $env:TEMP\lt-balance.json
```

Screenshots of every screen at five sizes, for a UI review:

```powershell
node tools/screens.mjs --out $env:TEMP\lt-screens
```

Rules the tests hold you to: the README's tuning table is pinned to the constants (change both); a
line a mutant targets keeps its `find` text in step (`tests/tools.spec.mjs` fails otherwise); the CSP meta in `index.html` names the script's SHA-256, so
after any edit to the script run `node tools/csp-hash.mjs --fix` (a test fails otherwise); tool tests
go in `tests/tools.spec.mjs`, which the mutation run leaves out.

For look and feel, still check by hand in the browser: both cases, both modes, a resize, and a reload
(settings are kept in localStorage under `lettertracer:v1`).

## Deploy

`.github/workflows/deploy.yml` uploads `index.html` over SFTP **on every push to `main`**, once its `test`
job (`npm test`) passes; a manual run deploys only from `main`. So a push to `main` is a deploy: it needs
Nick's OK. Work on branches; never push `main` without asking.

## How the code fits together

- Letters live in a 0-100 square (`PATHS_UC`, `PATHS_LC`). Each `M` sub-path is one stroke, in writing
  order and direction, so the path data is the stroke order.
- Two stacked canvases: `guide-canvas` (the letter, guide, start dot) and `draw-canvas` (the child's ink).
- The child's ink is logged in letter space (`inkLog`) so resizes, rotation, size and theme changes redraw
  it with `replayInk` instead of losing it.
- The finger's reach, `hitRadius()`, is a share of the letter's size (`DETECT_SHARE`, between
  `DETECT_MIN` and `DETECT_RADIUS` CSS px), so a resize keeps the same reach in letter terms.
- Lines mode: `buildStrokes` samples points along each stroke; `markCoverageLine` advances the current
  stroke only when traced from its start, in order and heading the stroke's way. Blocks mode:
  `buildPixelMap` turns the solid letter into `BUCKETS_PER_LETTER` buckets across; `markCoverageBlock`
  marks the ones the brush touches (at most `STROKE_CSS` round the finger), and ink counts as on the
  letter only when the brush centre is close to solid (`solidAt`).
- `paintSegment` is the hub: it draws one segment, counts ink on / off the letter, marks coverage and
  updates the progress bar. The star is judged when the finger lifts (`endDraw`), on all the ink:
  complete with accuracy at least `ACCURACY_MIN` calls `celebrate`, complete but below it `tryAgain`
  (a message, then a fresh letter). A rescale that completes the letter waits for the next touch.
- Touch input follows one finger by identifier; a second finger or palm is ignored. Overlays (picker,
  themes) are dialogs that take focus and close on Escape.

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
| word | Trace a name or word typed in the picker | `word`, `traceWord`, `stepWord`, `updateLetterDisplay` |
| deploy | SFTP upload on push to main | `deploy` |

## Overhaul

A multi-session quality pass (round 1) ran phases 1-7 and 9 on branches `overhaul/phase-N` and landed on
`main` in phase 10 (deferred items: the "Deferred" list in the state file, picked up with `/backlog`). Its ledger is `docs/overhaul-state.md`, its findings `docs/overhaul-findings.md`, and what
changed, what was left and what to do next are in `docs/overhaul-summary.md`.

## Research

`docs/research.md` (under 400 lines; read it whole) is the product research: comparables, what users say, the ranked
features R1-R22 and the do-not-build list. Evidence is in `docs/research/` (notes per angle, `check.md`), and each run
has an entry in `docs/research/log.md`, newest first. Backlog rows built from it name their R id as source.
