# Doc map

One row per key symbol. Everything lives in `index.html`: CSS in `<style>`, markup in `<body>`, and one
classic `<script>`, so every function below is a global. Check the ranges with
`& $HOME\.claude\tools\Test-DocMap.ps1 -Fix`.

| Area | File | Symbol | Lines | What it does |
|---|---|---|---|---|
| styles | index.html | `style` | 7-405 | All CSS: layout, bars, overlays, themes via CSS variables, confetti |
| markup | index.html | `body` | 407-465 | Top bar, two stacked canvases, bottom bar, grid / celebration / theme overlays |
| config | index.html | `ALPHABET` | 468-480 | Tuning constants (thresholds, radii, messages, storage key) |
| letters | index.html | `PATHS_UC` | 484-511 | Capital letter paths, 0-100 space; each `M` is one stroke, in writing order |
| letters | index.html | `PATHS_LC` | 514-541 | Small letter paths, same rules |
| themes | index.html | `THEMES` | 544-581 | Colour sets for Night, Paper, Chalk, Candy |
| themes | index.html | `applyThemeVars` | 587-597 | Writes a theme's colours to CSS variables and `themeColors` |
| themes | index.html | `applyTheme` | 599-603 | Switches theme, saves, redraws keeping ink |
| themes | index.html | `buildThemeOptions` | 605-628 | Builds the swatches in the theme overlay |
| state | index.html | `letterIndex` | 654-683 | Global state: letter, case, mode, size, stars, strokes, block buckets, ink log |
| prefs | index.html | `loadPrefs` | 686-697 | Reads and validates saved settings from localStorage |
| prefs | index.html | `savePrefs` | 699-706 | Saves settings; ignores storage errors |
| setup | index.html | `guideCanvas` | 709-713 | Canvas and context handles, capped device pixel ratio |
| setup | index.html | `init` | 716-742 | Start-up: prefs, theme, grid, listeners for resize, touch, mouse, keyboard |
| setup | index.html | `pickRandom` | 751-753 | A random item of a list (messages, confetti) |
| setup | index.html | `syncControls` | 760-778 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 781-798 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `hitRadius` | 810-813 | Finger reach in canvas px: a share of the letter's size, between `DETECT_MIN` and `DETECT_RADIUS` |
| geometry | index.html | `letterTransform` | 816-820 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 822-825 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 827-830 | Letter space to canvas px |
| render | index.html | `renderLetter` | 835-856 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `resetCoverage` | 858-863 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 865-874 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 876-879 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 882-909 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 911-944 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 948-966 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 1059-1099 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 969-999 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `solidAt` | 1002-1004 | Whether the solid letter covers a canvas pixel |
| blocks mode | index.html | `drawBlockGuide` | 1006-1029 | Draws the solid letter to colour in |
| blocks mode | index.html | `blockStartPoint` | 1033-1046 | Start dot just inside the top of the solid letter |
| blocks mode | index.html | `toBucket` | 1048-1050 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 1101-1129 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 1055-1057 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 1132-1142 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1144-1147 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1150-1153 | Share of ink length that landed on the letter |
| input | index.html | `canvasPos` | 1157-1160 | A mouse event or a Touch to canvas CSS px |
| input | index.html | `startDraw` | 1170-1176 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1178-1182 | Continues the stroke |
| input | index.html | `endDraw` | 1186-1191 | Ends the stroke; the star (or "try again") is judged here, on the finger lifting |
| input | index.html | `paintSegment` | 1193-1223 | Draws one segment on/off colour, counts ink on / off, marks coverage, updates progress |
| input | index.html | `onTouchStart` | 1226-1244 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1247-1254 | Progress bar; celebrates when complete and accurate, but not mid-stroke |
| feedback | index.html | `showMessage` | 1259-1269 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1275-1283 | Star, confetti and a message; the letter stays (the child moves on) |
| feedback | index.html | `tryAgain` | 1286-1293 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1295-1300 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1302-1325 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1330-1346 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1349-1354 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1358-1359 | Previous / next letter (wraps round the alphabet) |
| controls | index.html | `adjustSize` | 1361-1366 | Letter size step |
| controls | index.html | `toggleCase` | 1368-1373 | Capital / small letters |
| controls | index.html | `pickLetter` | 1375-1380 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1383-1392 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1394-1403 | Opens / closes the letter picker |
| controls | index.html | `openOverlay` | 638-651 | Opens an overlay (picker, themes) and moves focus in; `closeOverlay` puts it back; Escape closes both |
| deploy | .github/workflows/deploy.yml | `deploy` | 9-23 | SFTP upload of index.html on push to main (off-limits for the overhaul) |
