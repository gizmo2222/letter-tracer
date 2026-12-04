# Doc map

One row per key symbol. Everything lives in `index.html`: CSS in `<style>`, markup in `<body>`, and one
classic `<script>`, so every function below is a global. Check the ranges with
`& $HOME\.claude\tools\Test-DocMap.ps1 -Fix`.

| Area | File | Symbol | Lines | What it does |
|---|---|---|---|---|
| styles | index.html | `style` | 7-363 | All CSS: layout, bars, overlays, themes via CSS variables, confetti |
| markup | index.html | `body` | 407-464 | Top bar, two stacked canvases, bottom bar, grid / celebration / theme overlays |
| config | index.html | `ALPHABET` | 468-477 | Tuning constants (thresholds, radii, messages, storage key) |
| letters | index.html | `PATHS_UC` | 481-508 | Capital letter paths, 0-100 space; each `M` is one stroke, in writing order |
| letters | index.html | `PATHS_LC` | 511-538 | Small letter paths, same rules |
| themes | index.html | `THEMES` | 541-582 | Colour sets for Night, Paper, Chalk, Candy |
| themes | index.html | `applyThemeVars` | 584-593 | Writes a theme's colours to CSS variables and `themeColors` |
| themes | index.html | `applyTheme` | 596-600 | Switches theme, saves, redraws keeping ink |
| themes | index.html | `buildThemeOptions` | 602-624 | Builds the swatches in the theme overlay |
| state | index.html | `letterIndex` | 651-679 | Global state: letter, case, mode, size, stars, strokes, block buckets, ink log |
| prefs | index.html | `loadPrefs` | 682-692 | Reads and validates saved settings from localStorage |
| prefs | index.html | `savePrefs` | 598-605 | Saves settings; ignores storage errors |
| setup | index.html | `guideCanvas` | 705-709 | Canvas and context handles, capped device pixel ratio |
| setup | index.html | `init` | 712-729 | Start-up: prefs, theme, grid, listeners for resize, touch, mouse, keyboard |
| setup | index.html | `pickRandom` | 747-749 | A random item of a list (messages, confetti) |
| setup | index.html | `syncControls` | 716-734 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 717-728 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `letterTransform` | 806-810 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 812-815 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 817-820 | Letter space to canvas px |
| render | index.html | `renderLetter` | 788-807 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `resetCoverage` | 837-842 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 855-864 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 844-847 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 872-899 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 901-933 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 928-946 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 1048-1073 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 959-988 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `solidAt` | 990-992 | Whether the solid letter covers a canvas pixel |
| blocks mode | index.html | `drawBlockGuide` | 994-1021 | Draws the solid letter to colour in |
| blocks mode | index.html | `toBucket` | 1036-1040 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 1082-1106 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 1044-1046 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 1113-1123 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1125-1128 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1131-1134 | Share of ink length that landed on the letter |
| input | index.html | `canvasPos` | 1138-1141 | A mouse event or a Touch to canvas CSS px |
| input | index.html | `startDraw` | 1151-1157 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1159-1163 | Continues the stroke |
| input | index.html | `endDraw` | 1166-1170 | Ends the stroke |
| input | index.html | `paintSegment` | 1156-1186 | Draws one segment on/off colour, logs ink, marks coverage, checks completion |
| input | index.html | `onTouchStart` | 1205-1207 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1226-1231 | Progress bar and star count |
| feedback | index.html | `showMessage` | 1238-1247 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1254-1262 | Star, confetti and a message; the letter stays (the child moves on) |
| feedback | index.html | `tryAgain` | 1265-1272 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1274-1279 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1259-1281 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1309-1325 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1328-1333 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1337-1338 | Previous / next letter (wraps round the alphabet) |
| controls | index.html | `adjustSize` | 1340-1345 | Letter size step |
| controls | index.html | `toggleCase` | 1347-1352 | Capital / small letters |
| controls | index.html | `pickLetter` | 1354-1359 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1362-1371 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1373-1383 | Opens / closes the letter picker |
| controls | index.html | `openOverlay` | 635-640 | Opens an overlay (picker, themes) and moves focus in; `closeOverlay` puts it back; Escape closes both |
| deploy | .github/workflows/deploy.yml | `deploy` | 9-23 | SFTP upload of index.html on push to main (off-limits for the overhaul) |
