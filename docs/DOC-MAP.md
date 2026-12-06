# Doc map

One row per key symbol. Everything lives in `index.html`: CSS in `<style>`, markup in `<body>`, and one
classic `<script>`, so every function below is a global. Check the ranges with
`& $HOME\.claude\tools\Test-DocMap.ps1 -Fix`.

| Area | File | Symbol | Lines | What it does |
|---|---|---|---|---|
| styles | index.html | `style` | 6-454 | All CSS: layout, bars, overlays, themes via CSS variables, confetti |
| markup | index.html | `body` | 456-518 | Top bar, two stacked canvases, bottom bar, grid / celebration / theme overlays |
| config | index.html | `ALPHABET` | 522-534 | Tuning constants (thresholds, radii, messages, storage key) |
| letters | index.html | `PATHS_UC` | 538-565 | Capital letter paths, 0-100 space; each `M` is one stroke, in writing order |
| letters | index.html | `PATHS_LC` | 568-595 | Small letter paths, same rules |
| themes | index.html | `THEMES` | 598-635 | Colour sets for Night, Paper, Chalk, Candy |
| themes | index.html | `applyThemeVars` | 641-651 | Writes a theme's colours to CSS variables and `themeColors` |
| themes | index.html | `applyTheme` | 653-657 | Switches theme, saves, redraws keeping ink |
| themes | index.html | `buildThemeOptions` | 659-682 | Builds the swatches in the theme overlay |
| state | index.html | `word` | 721-724 | Word mode state: the saved word, the place in it, on / off, the move-on timer |
| state | index.html | `letterIndex` | 708-737 | Global state: letter, case, mode, size, stars, strokes, block buckets, ink log |
| prefs | index.html | `loadPrefs` | 746-761 | Reads and validates saved settings from localStorage |
| prefs | index.html | `savePrefs` | 763-771 | Saves settings; ignores storage errors |
| setup | index.html | `guideCanvas` | 774-778 | Canvas and context handles, capped device pixel ratio |
| setup | index.html | `init` | 781-827 | Start-up: prefs, theme, grid, listeners for resize, touch, mouse, keyboard |
| setup | index.html | `pickRandom` | 836-838 | A random item of a list (messages, confetti) |
| setup | index.html | `syncControls` | 845-864 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 867-884 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `hitRadius` | 896-899 | Finger reach in canvas px: a share of the letter's size, between `DETECT_MIN` and `DETECT_RADIUS` |
| geometry | index.html | `letterTransform` | 902-906 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 908-911 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 913-916 | Letter space to canvas px |
| render | index.html | `renderLetter` | 921-942 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `updateLetterDisplay` | 944-965 | The letter at the top, or the whole word with the current letter marked, shrunk to fit |
| render | index.html | `resetCoverage` | 967-972 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 974-983 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 985-988 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 991-1018 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 1020-1053 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 1057-1075 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 1168-1208 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 1078-1108 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `solidAt` | 1111-1113 | Whether the solid letter covers a canvas pixel |
| blocks mode | index.html | `drawBlockGuide` | 1115-1138 | Draws the solid letter to colour in |
| blocks mode | index.html | `blockStartPoint` | 1142-1155 | Start dot just inside the top of the solid letter |
| blocks mode | index.html | `toBucket` | 1157-1159 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 1210-1238 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 1164-1166 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 1241-1251 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1253-1256 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1259-1262 | Share of ink length that landed on the letter |
| input | index.html | `canvasPos` | 1266-1269 | A mouse event or a Touch to canvas CSS px |
| input | index.html | `startDraw` | 1279-1285 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1287-1291 | Continues the stroke |
| input | index.html | `endDraw` | 1295-1300 | Ends the stroke; the star (or "try again") is judged here, on the finger lifting |
| input | index.html | `paintSegment` | 1302-1332 | Draws one segment on/off colour, counts ink on / off, marks coverage, updates progress |
| input | index.html | `onTouchStart` | 1335-1353 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1356-1363 | Progress bar; celebrates when complete and accurate, but not mid-stroke |
| feedback | index.html | `showMessage` | 1368-1378 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1384-1394 | Star, confetti and a message; the letter stays (the child moves on) |
| feedback | index.html | `tryAgain` | 1397-1404 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1406-1411 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1413-1436 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1441-1457 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1460-1465 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1469-1474 | Previous / next letter (wraps round the alphabet) |
| controls | index.html | `adjustSize` | 1482-1487 | Letter size step |
| controls | index.html | `toggleCase` | 1489-1494 | Capital / small letters |
| controls | index.html | `pickLetter` | 1496-1503 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1506-1515 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1517-1526 | Opens / closes the letter picker |
| word | index.html | `applyWordLetter` | 1531-1535 | The current letter of the word sets the letter and its case |
| word | index.html | `stepWord` | 1538-1544 | Moves along the word, wrapping (◀ ▶ and after a star) |
| word | index.html | `traceWord` | 1547-1556 | "Trace it": strips to A-Z / a-z, starts at letter 1; empty turns word mode off |
| controls | index.html | `openOverlay` | 692-705 | Opens an overlay (picker, themes) and moves focus in; `closeOverlay` puts it back; Escape closes both |
| deploy | .github/workflows/deploy.yml | `deploy` | 32-53 | SFTP upload of index.html on push to main, after the `test` job passes |
