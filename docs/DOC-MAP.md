# Doc map

One row per key symbol. Everything lives in `index.html`: CSS in `<style>`, markup in `<body>`, and one
classic `<script>`, so every function below is a global. Check the ranges with
`& $HOME\.claude\tools\Test-DocMap.ps1 -Fix`.

| Area | File | Symbol | Lines | What it does |
|---|---|---|---|---|
| styles | index.html | `style` | 7-363 | All CSS: layout, bars, overlays, themes via CSS variables, confetti |
| markup | index.html | `body` | 365-422 | Top bar, two stacked canvases, bottom bar, grid / celebration / theme overlays |
| config | index.html | `ALPHABET` | 426-435 | Tuning constants (thresholds, radii, messages, storage key) |
| letters | index.html | `PATHS_UC` | 439-466 | Capital letter paths, 0-100 space; each `M` is one stroke, in writing order |
| letters | index.html | `PATHS_LC` | 469-496 | Small letter paths, same rules |
| themes | index.html | `THEMES` | 499-540 | Colour sets for Night, Paper, Chalk, Candy |
| themes | index.html | `applyThemeVars` | 546-555 | Writes a theme's colours to CSS variables and `themeColors` |
| themes | index.html | `applyTheme` | 557-561 | Switches theme, saves, redraws keeping ink |
| themes | index.html | `buildThemeOptions` | 563-585 | Builds the swatches in the theme overlay |
| state | index.html | `letterIndex` | 591-619 | Global state: letter, case, mode, size, stars, strokes, block buckets, ink log |
| prefs | index.html | `loadPrefs` | 622-632 | Reads and validates saved settings from localStorage |
| prefs | index.html | `savePrefs` | 634-641 | Saves settings; ignores storage errors |
| setup | index.html | `guideCanvas` | 644-648 | Canvas and context handles, capped device pixel ratio |
| setup | index.html | `init` | 651-668 | Start-up: prefs, theme, grid, listeners for resize, touch, mouse, keyboard |
| setup | index.html | `syncControls` | 687-705 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 708-719 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `letterTransform` | 737-741 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 743-746 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 748-751 | Letter space to canvas px |
| render | index.html | `renderLetter` | 756-775 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `resetCoverage` | 766-771 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 784-793 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 773-776 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 801-828 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 830-862 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 856-874 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 978-1003 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 887-916 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `drawBlockGuide` | 918-945 | Draws the solid letter to colour in |
| blocks mode | index.html | `toBucket` | 966-970 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 1012-1036 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 974-976 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 1043-1053 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1055-1058 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1061-1064 | Share of ink length that landed on the letter |
| input | index.html | `mousePos` | 1067-1070 | Mouse event to canvas px |
| input | index.html | `touchPos` | 1080-1084 | Touch event to canvas px |
| input | index.html | `startDraw` | 1085-1091 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1093-1097 | Continues the stroke |
| input | index.html | `endDraw` | 1100-1104 | Ends the stroke |
| input | index.html | `paintSegment` | 1090-1120 | Draws one segment on/off colour, logs ink, marks coverage, checks completion |
| input | index.html | `onTouchStart` | 1139-1141 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1160-1165 | Progress bar and star count |
| feedback | index.html | `showMessage` | 1170-1179 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1186-1194 | Star, confetti and a message; the letter stays (the child moves on) |
| feedback | index.html | `tryAgain` | 1197-1204 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1206-1211 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1191-1213 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1241-1257 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1260-1265 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1269-1270 | Previous / next letter (wraps at 26) |
| controls | index.html | `adjustSize` | 1272-1277 | Letter size step |
| controls | index.html | `toggleCase` | 1279-1284 | Capital / small letters |
| controls | index.html | `pickLetter` | 1286-1291 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1294-1303 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1305-1315 | Opens / closes the letter picker |
| deploy | .github/workflows/deploy.yml | `deploy` | 9-23 | SFTP upload of index.html on push to main (off-limits for the overhaul) |
