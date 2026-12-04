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
| setup | index.html | `syncControls` | 675-693 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 696-707 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `letterTransform` | 719-723 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 725-728 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 730-733 | Letter space to canvas px |
| render | index.html | `renderLetter` | 738-757 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `resetCoverage` | 759-764 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 766-775 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 777-780 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 783-810 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 812-844 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 848-866 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 941-966 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 869-898 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `drawBlockGuide` | 900-927 | Draws the solid letter to colour in |
| blocks mode | index.html | `toBucket` | 929-933 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 968-992 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 937-939 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 995-1005 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1007-1010 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1013-1016 | Share of ink length that landed on the letter |
| input | index.html | `mousePos` | 1019-1022 | Mouse event to canvas px |
| input | index.html | `touchPos` | 1024-1028 | Touch event to canvas px |
| input | index.html | `startDraw` | 1030-1036 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1038-1042 | Continues the stroke |
| input | index.html | `endDraw` | 1045-1049 | Ends the stroke |
| input | index.html | `paintSegment` | 1051-1081 | Draws one segment on/off colour, logs ink, marks coverage, checks completion |
| input | index.html | `onTouchStart` | 1084-1086 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1089-1094 | Progress bar and star count |
| feedback | index.html | `showMessage` | 1096-1105 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1111-1119 | Star, confetti, message, then the next letter |
| feedback | index.html | `tryAgain` | 1122-1129 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1131-1136 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1138-1160 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1165-1181 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1184-1189 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1193-1194 | Previous / next letter (wraps at 26) |
| controls | index.html | `adjustSize` | 1196-1201 | Letter size step |
| controls | index.html | `toggleCase` | 1203-1208 | Capital / small letters |
| controls | index.html | `pickLetter` | 1210-1215 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1218-1227 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1229-1239 | Opens / closes the letter picker |
| deploy | .github/workflows/deploy.yml | `deploy` | 9-23 | SFTP upload of index.html on push to main (off-limits for the overhaul) |
