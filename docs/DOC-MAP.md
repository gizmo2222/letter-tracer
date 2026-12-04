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
| prefs | index.html | `savePrefs` | 635-642 | Saves settings; ignores storage errors |
| setup | index.html | `guideCanvas` | 645-649 | Canvas and context handles, capped device pixel ratio |
| setup | index.html | `init` | 652-669 | Start-up: prefs, theme, grid, listeners for resize, touch, mouse, keyboard |
| setup | index.html | `syncControls` | 688-706 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 709-720 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `letterTransform` | 738-742 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 744-747 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 749-752 | Letter space to canvas px |
| render | index.html | `renderLetter` | 757-776 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `resetCoverage` | 767-772 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 785-794 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 774-777 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 802-829 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 831-863 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 857-875 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 979-1004 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 888-917 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `drawBlockGuide` | 919-946 | Draws the solid letter to colour in |
| blocks mode | index.html | `toBucket` | 967-971 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 1013-1037 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 975-977 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 1044-1054 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1056-1059 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1062-1065 | Share of ink length that landed on the letter |
| input | index.html | `mousePos` | 1068-1071 | Mouse event to canvas px |
| input | index.html | `touchPos` | 1081-1085 | Touch event to canvas px |
| input | index.html | `startDraw` | 1086-1092 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1094-1098 | Continues the stroke |
| input | index.html | `endDraw` | 1101-1105 | Ends the stroke |
| input | index.html | `paintSegment` | 1091-1121 | Draws one segment on/off colour, logs ink, marks coverage, checks completion |
| input | index.html | `onTouchStart` | 1140-1142 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1161-1166 | Progress bar and star count |
| feedback | index.html | `showMessage` | 1171-1180 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1187-1195 | Star, confetti and a message; the letter stays (the child moves on) |
| feedback | index.html | `tryAgain` | 1198-1205 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1207-1212 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1192-1214 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1242-1258 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1261-1266 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1270-1271 | Previous / next letter (wraps at 26) |
| controls | index.html | `adjustSize` | 1273-1278 | Letter size step |
| controls | index.html | `toggleCase` | 1280-1285 | Capital / small letters |
| controls | index.html | `pickLetter` | 1287-1292 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1295-1304 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1306-1316 | Opens / closes the letter picker |
| deploy | .github/workflows/deploy.yml | `deploy` | 9-23 | SFTP upload of index.html on push to main (off-limits for the overhaul) |
