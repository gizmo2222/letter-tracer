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
| themes | index.html | `applyThemeVars` | 542-551 | Writes a theme's colours to CSS variables and `themeColors` |
| themes | index.html | `applyTheme` | 553-557 | Switches theme, saves, redraws keeping ink |
| themes | index.html | `buildThemeOptions` | 559-581 | Builds the swatches in the theme overlay |
| state | index.html | `letterIndex` | 587-615 | Global state: letter, case, mode, size, stars, strokes, block buckets, ink log |
| prefs | index.html | `loadPrefs` | 618-628 | Reads and validates saved settings from localStorage |
| prefs | index.html | `savePrefs` | 631-638 | Saves settings; ignores storage errors |
| setup | index.html | `guideCanvas` | 641-645 | Canvas and context handles, capped device pixel ratio |
| setup | index.html | `init` | 648-665 | Start-up: prefs, theme, grid, listeners for resize, touch, mouse, keyboard |
| setup | index.html | `pickRandom` | 680-682 | A random item of a list (messages, confetti) |
| setup | index.html | `syncControls` | 689-707 | Sets button labels and states from the globals |
| setup | index.html | `resize` | 710-721 | Resizes canvases to the wrap, redraws keeping ink |
| geometry | index.html | `letterTransform` | 739-743 | Scale and offset from letter space (0-100) to canvas px |
| geometry | index.html | `toLetterSpace` | 745-748 | Canvas px to letter space |
| geometry | index.html | `fromLetterSpace` | 750-753 | Letter space to canvas px |
| render | index.html | `renderLetter` | 758-777 | Clears and redraws the letter, guide and (optionally) the logged ink |
| render | index.html | `resetCoverage` | 768-773 | Resets stroke progress, buckets and on/off ink counts |
| render | index.html | `replayInk` | 786-795 | Redraws logged ink after a resize or theme change, without celebrating |
| render | index.html | `drawGuide` | 775-778 | Picks the line or block guide |
| lines mode | index.html | `buildStrokes` | 803-830 | Samples points along each sub-path with a hidden SVG path |
| lines mode | index.html | `drawLineGuide` | 832-864 | Draws strokes, highlights the current one, places the start dot |
| lines mode | index.html | `drawDirectionArrow` | 858-876 | Arrow showing which way the current stroke goes |
| lines mode | index.html | `markCoverageLine` | 978-1003 | Advances the current stroke's frontier when the finger is near the next points, in order |
| blocks mode | index.html | `buildPixelMap` | 889-918 | Rasterises the solid letter into grid buckets for coverage |
| blocks mode | index.html | `solidAt` | 920-922 | Whether the solid letter covers a canvas pixel |
| blocks mode | index.html | `drawBlockGuide` | 924-951 | Draws the solid letter to colour in |
| blocks mode | index.html | `toBucket` | 966-970 | Canvas px to a grid bucket key |
| blocks mode | index.html | `markCoverageBlock` | 1012-1036 | Marks buckets under the brush as covered |
| scoring | index.html | `markCoverage` | 974-976 | Dispatches to the line or block coverage |
| scoring | index.html | `getCoverage` | 1043-1053 | Share done: strokes traced, or buckets covered |
| scoring | index.html | `isComplete` | 1055-1058 | Whether the letter counts as finished |
| scoring | index.html | `accuracy` | 1061-1064 | Share of ink length that landed on the letter |
| input | index.html | `canvasPos` | 1068-1071 | A mouse event or a Touch to canvas CSS px |
| input | index.html | `startDraw` | 1081-1087 | Starts a finger stroke and a new ink-log entry |
| input | index.html | `contDraw` | 1089-1093 | Continues the stroke |
| input | index.html | `endDraw` | 1096-1100 | Ends the stroke |
| input | index.html | `paintSegment` | 1091-1121 | Draws one segment on/off colour, logs ink, marks coverage, checks completion |
| input | index.html | `onTouchStart` | 1135-1137 | Touch handlers (prevent scrolling) |
| feedback | index.html | `updateProgress` | 1156-1161 | Progress bar and star count |
| feedback | index.html | `showMessage` | 1166-1175 | Celebration or retry message overlay |
| feedback | index.html | `celebrate` | 1182-1190 | Star, confetti and a message; the letter stays (the child moves on) |
| feedback | index.html | `tryAgain` | 1193-1200 | "Stay on the line" path: message, then a fresh letter |
| feedback | index.html | `cancelRetry` | 1202-1207 | Cancels a pending retry timer |
| feedback | index.html | `spawnConfetti` | 1187-1209 | Confetti DOM pieces |
| feedback | index.html | `placeStartHintAt` | 1237-1253 | Positions the pulsing (numbered) start dot |
| controls | index.html | `toggleMode` | 1256-1261 | Lines / Blocks |
| controls | index.html | `prevLetter` | 1265-1266 | Previous / next letter (wraps round the alphabet) |
| controls | index.html | `adjustSize` | 1268-1273 | Letter size step |
| controls | index.html | `toggleCase` | 1275-1280 | Capital / small letters |
| controls | index.html | `pickLetter` | 1282-1287 | Choose a letter from the grid |
| controls | index.html | `buildLetterGrid` | 1290-1299 | Builds the letter picker buttons |
| controls | index.html | `openGrid` | 1301-1311 | Opens / closes the letter picker |
| deploy | .github/workflows/deploy.yml | `deploy` | 9-23 | SFTP upload of index.html on push to main (off-limits for the overhaul) |
