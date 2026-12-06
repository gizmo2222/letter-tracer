# Doc map

One row per key symbol. Everything lives in `index.html`: CSS in `<style>`, markup in `<body>`, and one
classic `<script>`, so every function below is a global. Check the ranges with
`& $HOME\.claude\tools\Test-DocMap.ps1 -Fix`.

| Area | File | Symbol | Lines | What it does |
|---|---|---|---|---|
| styles | index.html | `style` | 6-454 | All CSS: layout, bars, overlays, themes via CSS variables, confetti |
| markup | index.html | `body` | 467-529 | Top bar, two stacked canvases, bottom bar, grid / celebration / theme overlays |
| config | index.html | `ALPHABET` | 534-546 | Tuning constants (thresholds, radii, messages, storage key) |
| letters | index.html | `PATHS_UC` | 550-577 | Capital letter paths, 0-100 space; each `M` is one stroke, in writing order |
| letters | index.html | `PATHS_LC` | 580-607 | Small letter paths, same rules |
| themes | index.html | `THEMES` | 610-647 | Colour sets for Night, Paper, Chalk, Candy |
| themes | index.html | `applyThemeVars` | 653-663 | Writes a theme's colours to CSS variables and `themeColors` |
| themes | index.html | `applyTheme` | 665-669 | Switches theme, saves, redraws keeping ink |
| themes | index.html | `buildThemeOptions` | 671-694 | Builds the swatches in the theme overlay |
| state | index.html | `word` | 733-736 | Word mode state: the saved word, the place in it, on / off, the move-on timer |
| state | index.html | `letterIndex` | 720-749 | Global state: letter, case, mode, size, stars, strokes, block buckets, ink log |
| prefs | index.html | `loadPrefs` | 758-773 | Reads and validates saved settings from localStorage |
| prefs | index.html | `savePrefs` | 775-783 | Saves settings; ignores storage errors |
| setup | index.html | `guideCanvas` | 786-790 | Canvas and context handles, capped device pixel ratio |
| setup | index.html | `init` | 793-839 | Start-up: prefs, theme, grid, listeners for resize, touch, mouse, keyboard |
| setup | index.html | `pickRandom` | 848-850 | A random item of a list (messages, confetti) |
| setup | index.html | `syncControls` | 857-876 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 879-896 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `hitRadius` | 908-911 | Finger reach in canvas px: a share of the letter's size, between `DETECT_MIN` and `DETECT_RADIUS` |
| geometry | index.html | `letterTransform` | 914-918 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 920-923 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 925-928 | Letter space to canvas px |
| render | index.html | `renderLetter` | 933-954 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `updateLetterDisplay` | 956-977 | The letter at the top, or the whole word with the current letter marked, shrunk to fit |
| render | index.html | `resetCoverage` | 979-984 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 986-995 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 997-1000 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 1003-1030 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 1032-1065 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 1069-1087 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 1180-1220 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 1090-1120 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `solidAt` | 1123-1125 | Whether the solid letter covers a canvas pixel |
| blocks mode | index.html | `drawBlockGuide` | 1127-1150 | Draws the solid letter to colour in |
| blocks mode | index.html | `blockStartPoint` | 1154-1167 | Start dot just inside the top of the solid letter |
| blocks mode | index.html | `toBucket` | 1169-1171 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 1222-1250 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 1176-1178 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 1253-1263 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1265-1268 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1271-1274 | Share of ink length that landed on the letter |
| input | index.html | `canvasPos` | 1278-1281 | A mouse event or a Touch to canvas CSS px |
| input | index.html | `startDraw` | 1291-1297 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1299-1303 | Continues the stroke |
| input | index.html | `endDraw` | 1307-1312 | Ends the stroke; the star (or "try again") is judged here, on the finger lifting |
| input | index.html | `paintSegment` | 1314-1344 | Draws one segment on/off colour, counts ink on / off, marks coverage, updates progress |
| input | index.html | `onTouchStart` | 1347-1365 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1368-1375 | Progress bar; celebrates when complete and accurate, but not mid-stroke |
| feedback | index.html | `showMessage` | 1380-1390 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1396-1406 | Star, confetti and a message; the letter stays (the child moves on) |
| feedback | index.html | `tryAgain` | 1409-1416 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1418-1423 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1425-1448 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1453-1469 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1472-1477 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1481-1486 | Previous / next letter (wraps round the alphabet) |
| controls | index.html | `adjustSize` | 1494-1499 | Letter size step |
| controls | index.html | `toggleCase` | 1501-1506 | Capital / small letters |
| controls | index.html | `pickLetter` | 1508-1515 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1518-1527 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1529-1538 | Opens / closes the letter picker |
| word | index.html | `applyWordLetter` | 1543-1547 | The current letter of the word sets the letter and its case |
| word | index.html | `stepWord` | 1550-1556 | Moves along the word, wrapping (◀ ▶ and after a star) |
| word | index.html | `traceWord` | 1559-1568 | "Trace it": strips to A-Z / a-z, starts at letter 1; empty turns word mode off |
| controls | index.html | `openOverlay` | 704-717 | Opens an overlay (picker, themes) and moves focus in; `closeOverlay` puts it back; Escape closes both |
| deploy | .github/workflows/deploy.yml | `deploy` | 32-53 | SFTP upload of index.html on push to main, after the `test` job passes |
