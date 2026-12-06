# Doc map

One row per key symbol. Everything lives in `index.html`: CSS in `<style>`, markup in `<body>`, and one
classic `<script>`, so every function below is a global. Check the ranges with
`& $HOME\.claude\tools\Test-DocMap.ps1 -Fix`.

| Area | File | Symbol | Lines | What it does |
|---|---|---|---|---|
| styles | index.html | `style` | 6-404 | All CSS: layout, bars, overlays, themes via CSS variables, confetti |
| markup | index.html | `body` | 420-478 | Top bar, two stacked canvases, bottom bar, grid / celebration / theme overlays |
| config | index.html | `ALPHABET` | 482-494 | Tuning constants (thresholds, radii, messages, storage key) |
| letters | index.html | `PATHS_UC` | 498-525 | Capital letter paths, 0-100 space; each `M` is one stroke, in writing order |
| letters | index.html | `PATHS_LC` | 528-555 | Small letter paths, same rules |
| themes | index.html | `THEMES` | 558-595 | Colour sets for Night, Paper, Chalk, Candy |
| themes | index.html | `applyThemeVars` | 601-611 | Writes a theme's colours to CSS variables and `themeColors` |
| themes | index.html | `applyTheme` | 613-617 | Switches theme, saves, redraws keeping ink |
| themes | index.html | `buildThemeOptions` | 619-642 | Builds the swatches in the theme overlay |
| state | index.html | `letterIndex` | 668-697 | Global state: letter, case, mode, size, stars, strokes, block buckets, ink log |
| prefs | index.html | `loadPrefs` | 700-711 | Reads and validates saved settings from localStorage |
| prefs | index.html | `savePrefs` | 713-720 | Saves settings; ignores storage errors |
| setup | index.html | `guideCanvas` | 723-727 | Canvas and context handles, capped device pixel ratio |
| setup | index.html | `init` | 730-772 | Start-up: prefs, theme, grid, listeners for resize, touch, mouse, keyboard |
| setup | index.html | `pickRandom` | 781-783 | A random item of a list (messages, confetti) |
| setup | index.html | `syncControls` | 790-808 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 811-828 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `hitRadius` | 840-843 | Finger reach in canvas px: a share of the letter's size, between `DETECT_MIN` and `DETECT_RADIUS` |
| geometry | index.html | `letterTransform` | 846-850 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 852-855 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 857-860 | Letter space to canvas px |
| render | index.html | `renderLetter` | 865-886 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `resetCoverage` | 888-893 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 895-904 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 906-909 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 912-939 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 941-974 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 978-996 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 1089-1129 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 999-1029 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `solidAt` | 1032-1034 | Whether the solid letter covers a canvas pixel |
| blocks mode | index.html | `drawBlockGuide` | 1036-1059 | Draws the solid letter to colour in |
| blocks mode | index.html | `blockStartPoint` | 1063-1076 | Start dot just inside the top of the solid letter |
| blocks mode | index.html | `toBucket` | 1078-1080 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 1131-1159 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 1085-1087 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 1162-1172 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1174-1177 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1180-1183 | Share of ink length that landed on the letter |
| input | index.html | `canvasPos` | 1187-1190 | A mouse event or a Touch to canvas CSS px |
| input | index.html | `startDraw` | 1200-1206 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1208-1212 | Continues the stroke |
| input | index.html | `endDraw` | 1216-1221 | Ends the stroke; the star (or "try again") is judged here, on the finger lifting |
| input | index.html | `paintSegment` | 1223-1253 | Draws one segment on/off colour, counts ink on / off, marks coverage, updates progress |
| input | index.html | `onTouchStart` | 1256-1274 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1277-1284 | Progress bar; celebrates when complete and accurate, but not mid-stroke |
| feedback | index.html | `showMessage` | 1289-1299 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1305-1313 | Star, confetti and a message; the letter stays (the child moves on) |
| feedback | index.html | `tryAgain` | 1316-1323 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1325-1330 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1332-1355 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1360-1376 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1379-1384 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1388-1389 | Previous / next letter (wraps round the alphabet) |
| controls | index.html | `adjustSize` | 1391-1396 | Letter size step |
| controls | index.html | `toggleCase` | 1398-1403 | Capital / small letters |
| controls | index.html | `pickLetter` | 1405-1410 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1413-1422 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1424-1433 | Opens / closes the letter picker |
| controls | index.html | `openOverlay` | 652-665 | Opens an overlay (picker, themes) and moves focus in; `closeOverlay` puts it back; Escape closes both |
| deploy | .github/workflows/deploy.yml | `deploy` | 32-53 | SFTP upload of index.html on push to main, after the `test` job passes |
