# Doc map

One row per key symbol. Everything lives in `index.html`: CSS in `<style>`, markup in `<body>`, and one
classic `<script>`, so every function below is a global. Check the ranges with
`& $HOME\.claude\tools\Test-DocMap.ps1 -Fix`.

| Area | File | Symbol | Lines | What it does |
|---|---|---|---|---|
| styles | index.html | `style` | 7-405 | All CSS: layout, bars, overlays, themes via CSS variables, confetti |
| markup | index.html | `body` | 408-466 | Top bar, two stacked canvases, bottom bar, grid / celebration / theme overlays |
| config | index.html | `ALPHABET` | 469-481 | Tuning constants (thresholds, radii, messages, storage key) |
| letters | index.html | `PATHS_UC` | 485-512 | Capital letter paths, 0-100 space; each `M` is one stroke, in writing order |
| letters | index.html | `PATHS_LC` | 515-542 | Small letter paths, same rules |
| themes | index.html | `THEMES` | 545-582 | Colour sets for Night, Paper, Chalk, Candy |
| themes | index.html | `applyThemeVars` | 588-598 | Writes a theme's colours to CSS variables and `themeColors` |
| themes | index.html | `applyTheme` | 600-604 | Switches theme, saves, redraws keeping ink |
| themes | index.html | `buildThemeOptions` | 606-629 | Builds the swatches in the theme overlay |
| state | index.html | `letterIndex` | 655-684 | Global state: letter, case, mode, size, stars, strokes, block buckets, ink log |
| prefs | index.html | `loadPrefs` | 687-698 | Reads and validates saved settings from localStorage |
| prefs | index.html | `savePrefs` | 700-707 | Saves settings; ignores storage errors |
| setup | index.html | `guideCanvas` | 710-714 | Canvas and context handles, capped device pixel ratio |
| setup | index.html | `init` | 717-743 | Start-up: prefs, theme, grid, listeners for resize, touch, mouse, keyboard |
| setup | index.html | `pickRandom` | 752-754 | A random item of a list (messages, confetti) |
| setup | index.html | `syncControls` | 761-779 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 782-799 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `hitRadius` | 811-814 | Finger reach in canvas px: a share of the letter's size, between `DETECT_MIN` and `DETECT_RADIUS` |
| geometry | index.html | `letterTransform` | 817-821 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 823-826 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 828-831 | Letter space to canvas px |
| render | index.html | `renderLetter` | 836-857 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `resetCoverage` | 859-864 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 866-875 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 877-880 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 883-910 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 912-945 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 949-967 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 1060-1100 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 970-1000 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `solidAt` | 1003-1005 | Whether the solid letter covers a canvas pixel |
| blocks mode | index.html | `drawBlockGuide` | 1007-1030 | Draws the solid letter to colour in |
| blocks mode | index.html | `blockStartPoint` | 1034-1047 | Start dot just inside the top of the solid letter |
| blocks mode | index.html | `toBucket` | 1049-1051 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 1102-1130 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 1056-1058 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 1133-1143 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1145-1148 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1151-1154 | Share of ink length that landed on the letter |
| input | index.html | `canvasPos` | 1158-1161 | A mouse event or a Touch to canvas CSS px |
| input | index.html | `startDraw` | 1171-1177 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1179-1183 | Continues the stroke |
| input | index.html | `endDraw` | 1187-1192 | Ends the stroke; the star (or "try again") is judged here, on the finger lifting |
| input | index.html | `paintSegment` | 1194-1224 | Draws one segment on/off colour, counts ink on / off, marks coverage, updates progress |
| input | index.html | `onTouchStart` | 1227-1245 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1248-1255 | Progress bar; celebrates when complete and accurate, but not mid-stroke |
| feedback | index.html | `showMessage` | 1260-1270 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1276-1284 | Star, confetti and a message; the letter stays (the child moves on) |
| feedback | index.html | `tryAgain` | 1287-1294 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1296-1301 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1303-1326 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1331-1347 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1350-1355 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1359-1360 | Previous / next letter (wraps round the alphabet) |
| controls | index.html | `adjustSize` | 1362-1367 | Letter size step |
| controls | index.html | `toggleCase` | 1369-1374 | Capital / small letters |
| controls | index.html | `pickLetter` | 1376-1381 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1384-1393 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1395-1404 | Opens / closes the letter picker |
| controls | index.html | `openOverlay` | 639-652 | Opens an overlay (picker, themes) and moves focus in; `closeOverlay` puts it back; Escape closes both |
| deploy | .github/workflows/deploy.yml | `deploy` | 32-53 | SFTP upload of index.html on push to main, after the `test` job passes |
