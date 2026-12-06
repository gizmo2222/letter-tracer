# Doc map

One row per key symbol. Everything lives in `index.html`: CSS in `<style>`, markup in `<body>`, and one
classic `<script>`, so every function below is a global. Check the ranges with
`& $HOME\.claude\tools\Test-DocMap.ps1 -Fix`.

| Area | File | Symbol | Lines | What it does |
|---|---|---|---|---|
| styles | index.html | `style` | 6-454 | All CSS: layout, bars, overlays, themes via CSS variables, confetti |
| markup | index.html | `body` | 467-529 | Top bar, two stacked canvases, bottom bar, grid / celebration / theme overlays |
| config | index.html | `ALPHABET` | 534-546 | Tuning constants (thresholds, radii, messages, storage key) |
| letters | index.html | `PATHS_UC` | 551-578 | Capital letter paths, 0-100 space; each `M` is one stroke, in writing order |
| letters | index.html | `PATHS_LC` | 581-608 | Small letter paths, same rules |
| letters | index.html | `PATHS_DG` | 612-623 | Number paths 0-9, same rules, drawn by hand in school stroke order |
| themes | index.html | `THEMES` | 626-663 | Colour sets for Night, Paper, Chalk, Candy |
| themes | index.html | `applyThemeVars` | 669-679 | Writes a theme's colours to CSS variables and `themeColors` |
| themes | index.html | `applyTheme` | 681-685 | Switches theme, saves, redraws keeping ink |
| themes | index.html | `buildThemeOptions` | 687-710 | Builds the swatches in the theme overlay |
| state | index.html | `word` | 751-754 | Word mode state: the saved word, the place in it, on / off, the move-on timer |
| state | index.html | `letterIndex` | 736-765 | Global state: letter, case, numbers set and digit, mode, size, stars, strokes, block buckets, ink log |
| prefs | index.html | `loadPrefs` | 776-793 | Reads and validates saved settings from localStorage |
| prefs | index.html | `savePrefs` | 795-803 | Saves settings; ignores storage errors |
| setup | index.html | `guideCanvas` | 806-810 | Canvas and context handles, capped device pixel ratio |
| setup | index.html | `init` | 813-859 | Start-up: prefs, theme, grid, listeners for resize, touch, mouse, keyboard |
| setup | index.html | `pickRandom` | 868-870 | A random item of a list (messages, confetti) |
| setup | index.html | `syncControls` | 877-896 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 899-916 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `hitRadius` | 930-933 | Finger reach in canvas px: a share of the letter's size, between `DETECT_MIN` and `DETECT_RADIUS` |
| geometry | index.html | `letterTransform` | 936-940 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 942-945 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 947-950 | Letter space to canvas px |
| render | index.html | `renderLetter` | 955-976 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `updateLetterDisplay` | 978-1001 | The letter at the top, or the whole word with the current letter marked, shrunk to fit |
| render | index.html | `resetCoverage` | 1003-1008 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 1010-1019 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 1021-1024 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 1027-1054 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 1056-1089 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 1093-1111 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 1204-1244 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 1114-1144 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `solidAt` | 1147-1149 | Whether the solid letter covers a canvas pixel |
| blocks mode | index.html | `drawBlockGuide` | 1151-1174 | Draws the solid letter to colour in |
| blocks mode | index.html | `blockStartPoint` | 1178-1191 | Start dot just inside the top of the solid letter |
| blocks mode | index.html | `toBucket` | 1193-1195 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 1246-1274 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 1200-1202 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 1277-1287 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1289-1292 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1295-1298 | Share of ink length that landed on the letter |
| input | index.html | `canvasPos` | 1302-1305 | A mouse event or a Touch to canvas CSS px |
| input | index.html | `startDraw` | 1315-1321 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1323-1327 | Continues the stroke |
| input | index.html | `endDraw` | 1331-1336 | Ends the stroke; the star (or "try again") is judged here, on the finger lifting |
| input | index.html | `paintSegment` | 1338-1368 | Draws one segment on/off colour, counts ink on / off, marks coverage, updates progress |
| input | index.html | `onTouchStart` | 1371-1389 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1392-1399 | Progress bar; celebrates when complete and accurate, but not mid-stroke |
| feedback | index.html | `showMessage` | 1404-1414 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1420-1430 | Star, confetti and a message; the letter stays (the child moves on) |
| feedback | index.html | `tryAgain` | 1433-1440 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1442-1447 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1449-1472 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1477-1493 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1496-1501 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1505-1511 | Previous / next letter (wraps round the alphabet) |
| controls | index.html | `adjustSize` | 1520-1525 | Letter size step |
| controls | index.html | `toggleCase` | 1528-1535 | Cycles capitals, small letters, numbers |
| controls | index.html | `pickLetter` | 1537-1545 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1548-1557 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1559-1570 | Opens / closes the letter picker (ten digits in the numbers set) |
| word | index.html | `applyWordLetter` | 1576-1581 | The current letter of the word sets the letter and its case |
| word | index.html | `stepWord` | 1584-1590 | Moves along the word, wrapping (◀ ▶ and after a star) |
| word | index.html | `traceWord` | 1593-1602 | "Trace it": strips to A-Z / a-z, starts at letter 1; empty turns word mode off |
| controls | index.html | `openOverlay` | 720-733 | Opens an overlay (picker, themes) and moves focus in; `closeOverlay` puts it back; Escape closes both |
| deploy | .github/workflows/deploy.yml | `deploy` | 32-53 | SFTP upload of index.html on push to main, after the `test` job passes |
