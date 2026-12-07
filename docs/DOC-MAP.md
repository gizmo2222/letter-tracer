# Doc map

One row per key symbol. Everything lives in `index.html`: CSS in `<style>`, markup in `<body>`, and one
classic `<script>`, so every function below is a global. Check the ranges with
`& $HOME\.claude\tools\Test-DocMap.ps1 -Fix`.

| Area | File | Symbol | Lines | What it does |
|---|---|---|---|---|
| styles | index.html | `style` | 6-454 | All CSS: layout, bars, overlays, themes via CSS variables, confetti |
| markup | index.html | `body` | 484-546 | Top bar, one-time stroke-order note (B11), two stacked canvases, bottom bar, grid / celebration / theme overlays |
| config | index.html | `ALPHABET` | 557-569 | Tuning constants (thresholds, radii, messages, storage key) |
| letters | index.html | `PATHS_UC` | 577-604 | Capital letter paths, 0-100 space; each `M` is one stroke, in writing order |
| letters | index.html | `PATHS_LC` | 607-634 | Small letter paths, same rules |
| letters | index.html | `PATHS_DG` | 638-649 | Number paths 0-9, same rules, drawn by hand in school stroke order |
| themes | index.html | `THEMES` | 652-689 | Colour sets for Night, Paper, Chalk, Candy |
| themes | index.html | `applyThemeVars` | 695-705 | Writes a theme's colours to CSS variables and `themeColors` |
| themes | index.html | `applyTheme` | 707-711 | Switches theme, saves, redraws keeping ink |
| themes | index.html | `buildThemeOptions` | 713-736 | Builds the swatches in the theme overlay |
| state | index.html | `word` | 778-781 | Word mode state: the saved word, the place in it, on / off, the move-on timer |
| state | index.html | `letterIndex` | 762-791 | Global state: letter, case, numbers set and digit, mode, size, stars, strokes, block buckets, ink log |
| prefs | index.html | `loadPrefs` | 803-823 | Reads and validates saved settings from localStorage |
| prefs | index.html | `savePrefs` | 825-833 | Saves settings; ignores storage errors |
| setup | index.html | `guideCanvas` | 836-840 | Canvas and context handles, capped device pixel ratio |
| setup | index.html | `init` | 843-891 | Start-up: prefs, theme, grid, listeners for resize, touch, mouse, keyboard |
| setup | index.html | `dismissShapesNote` | 894-899 | B11's one-time stroke-order note: OK saves `shapes`, hides it, resizes the canvas |
| setup | index.html | `pickRandom` | 908-910 | A random item of a list (messages, confetti) |
| setup | index.html | `syncControls` | 917-936 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 939-956 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `hitRadius` | 970-973 | Finger reach in canvas px: a share of the letter's size, between `DETECT_MIN` and `DETECT_RADIUS` |
| geometry | index.html | `letterTransform` | 976-980 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 982-985 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 987-990 | Letter space to canvas px |
| render | index.html | `renderLetter` | 995-1016 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `updateLetterDisplay` | 1018-1041 | The letter at the top, or the whole word with the current letter marked, shrunk to fit |
| render | index.html | `resetCoverage` | 1043-1048 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 1050-1059 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 1061-1064 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 1067-1094 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 1096-1129 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 1133-1151 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 1244-1284 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 1154-1184 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `solidAt` | 1187-1189 | Whether the solid letter covers a canvas pixel |
| blocks mode | index.html | `drawBlockGuide` | 1191-1214 | Draws the solid letter to colour in |
| blocks mode | index.html | `blockStartPoint` | 1218-1231 | Start dot just inside the top of the solid letter |
| blocks mode | index.html | `toBucket` | 1233-1235 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 1286-1314 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 1240-1242 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 1317-1327 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1329-1332 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1335-1338 | Share of ink length that landed on the letter |
| input | index.html | `canvasPos` | 1342-1345 | A mouse event or a Touch to canvas CSS px |
| input | index.html | `startDraw` | 1355-1361 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1363-1367 | Continues the stroke |
| input | index.html | `endDraw` | 1371-1376 | Ends the stroke; the star (or "try again") is judged here, on the finger lifting |
| input | index.html | `paintSegment` | 1378-1408 | Draws one segment on/off colour, counts ink on / off, marks coverage, updates progress |
| input | index.html | `onTouchStart` | 1411-1429 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1432-1439 | Progress bar; celebrates when complete and accurate, but not mid-stroke |
| feedback | index.html | `showMessage` | 1444-1454 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1460-1470 | Star, confetti and a message; the letter stays (the child moves on) |
| feedback | index.html | `tryAgain` | 1473-1480 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1482-1487 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1489-1512 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1517-1533 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1536-1541 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1545-1551 | Previous / next letter (wraps round the alphabet) |
| controls | index.html | `adjustSize` | 1560-1565 | Letter size step |
| controls | index.html | `toggleCase` | 1568-1575 | Cycles capitals, small letters, numbers |
| controls | index.html | `pickLetter` | 1577-1585 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1588-1597 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1599-1610 | Opens / closes the letter picker (ten digits in the numbers set) |
| word | index.html | `applyWordLetter` | 1616-1621 | The current letter of the word sets the letter and its case |
| word | index.html | `stepWord` | 1624-1630 | Moves along the word, wrapping (◀ ▶ and after a star) |
| word | index.html | `traceWord` | 1633-1642 | "Trace it": strips to A-Z / a-z, starts at letter 1; empty turns word mode off |
| controls | index.html | `openOverlay` | 746-759 | Opens an overlay (picker, themes) and moves focus in; `closeOverlay` puts it back; Escape closes both |
| deploy | .github/workflows/deploy.yml | `deploy` | 32-53 | SFTP upload of index.html on push to main, after the `test` job passes |
