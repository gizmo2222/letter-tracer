# Doc map

One row per key symbol. Everything lives in `index.html`: CSS in `<style>`, markup in `<body>`, and one
classic `<script>`, so every function below is a global. Check the ranges with
`& $HOME\.claude\tools\Test-DocMap.ps1 -Fix`.

| Area | File | Symbol | Lines | What it does |
|---|---|---|---|---|
| styles | index.html | `style` | 6-404 | All CSS: layout, bars, overlays, themes via CSS variables, confetti |
| markup | index.html | `body` | 409-467 | Top bar, two stacked canvases, bottom bar, grid / celebration / theme overlays |
| config | index.html | `ALPHABET` | 470-482 | Tuning constants (thresholds, radii, messages, storage key) |
| letters | index.html | `PATHS_UC` | 486-513 | Capital letter paths, 0-100 space; each `M` is one stroke, in writing order |
| letters | index.html | `PATHS_LC` | 516-543 | Small letter paths, same rules |
| themes | index.html | `THEMES` | 546-583 | Colour sets for Night, Paper, Chalk, Candy |
| themes | index.html | `applyThemeVars` | 589-599 | Writes a theme's colours to CSS variables and `themeColors` |
| themes | index.html | `applyTheme` | 601-605 | Switches theme, saves, redraws keeping ink |
| themes | index.html | `buildThemeOptions` | 607-630 | Builds the swatches in the theme overlay |
| state | index.html | `letterIndex` | 656-685 | Global state: letter, case, mode, size, stars, strokes, block buckets, ink log |
| prefs | index.html | `loadPrefs` | 688-699 | Reads and validates saved settings from localStorage |
| prefs | index.html | `savePrefs` | 701-708 | Saves settings; ignores storage errors |
| setup | index.html | `guideCanvas` | 711-715 | Canvas and context handles, capped device pixel ratio |
| setup | index.html | `init` | 718-760 | Start-up: prefs, theme, grid, listeners for resize, touch, mouse, keyboard |
| setup | index.html | `pickRandom` | 769-771 | A random item of a list (messages, confetti) |
| setup | index.html | `syncControls` | 778-796 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 799-816 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `hitRadius` | 828-831 | Finger reach in canvas px: a share of the letter's size, between `DETECT_MIN` and `DETECT_RADIUS` |
| geometry | index.html | `letterTransform` | 834-838 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 840-843 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 845-848 | Letter space to canvas px |
| render | index.html | `renderLetter` | 853-874 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `resetCoverage` | 876-881 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 883-892 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 894-897 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 900-927 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 929-962 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 966-984 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 1077-1117 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 987-1017 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `solidAt` | 1020-1022 | Whether the solid letter covers a canvas pixel |
| blocks mode | index.html | `drawBlockGuide` | 1024-1047 | Draws the solid letter to colour in |
| blocks mode | index.html | `blockStartPoint` | 1051-1064 | Start dot just inside the top of the solid letter |
| blocks mode | index.html | `toBucket` | 1066-1068 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 1119-1147 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 1073-1075 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 1150-1160 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1162-1165 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1168-1171 | Share of ink length that landed on the letter |
| input | index.html | `canvasPos` | 1175-1178 | A mouse event or a Touch to canvas CSS px |
| input | index.html | `startDraw` | 1188-1194 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1196-1200 | Continues the stroke |
| input | index.html | `endDraw` | 1204-1209 | Ends the stroke; the star (or "try again") is judged here, on the finger lifting |
| input | index.html | `paintSegment` | 1211-1241 | Draws one segment on/off colour, counts ink on / off, marks coverage, updates progress |
| input | index.html | `onTouchStart` | 1244-1262 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1265-1272 | Progress bar; celebrates when complete and accurate, but not mid-stroke |
| feedback | index.html | `showMessage` | 1277-1287 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1293-1301 | Star, confetti and a message; the letter stays (the child moves on) |
| feedback | index.html | `tryAgain` | 1304-1311 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1313-1318 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1320-1343 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1348-1364 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1367-1372 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1376-1377 | Previous / next letter (wraps round the alphabet) |
| controls | index.html | `adjustSize` | 1379-1384 | Letter size step |
| controls | index.html | `toggleCase` | 1386-1391 | Capital / small letters |
| controls | index.html | `pickLetter` | 1393-1398 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1401-1410 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1412-1421 | Opens / closes the letter picker |
| controls | index.html | `openOverlay` | 640-653 | Opens an overlay (picker, themes) and moves focus in; `closeOverlay` puts it back; Escape closes both |
| deploy | .github/workflows/deploy.yml | `deploy` | 32-53 | SFTP upload of index.html on push to main, after the `test` job passes |
