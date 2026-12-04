# Overhaul findings

| id | file:line | what | status | reason |
|---|---|---|---|---|
| P1-1 | .github/workflows/deploy.yml:3 | The workflow deploys `index.html` to the live site on every push to `main`, while the overhaul brief says the site is deployed from the separate `metacrystal-site` repo. Two deploy paths may disagree; which one is real, and whether this workflow should stay, is Nick's call. | deferred | needs-nick |
| P2-1 | index.html:774 | Rescaling (size buttons, rotation, resize) replays the kept ink and re-scores it; if the replay finishes the letter, a star is awarded with nobody drawing. Found three times (state, lines, blocks); merged. | fixed | |
| P2-2 | index.html:721 | A resize mid-stroke leaves `lastX`/`lastY` at the old layout, so the next move draws and scores a stray segment across the canvas. | fixed | |
| P2-3 | index.html:648 | `dpr` was read once at load, so browser zoom or a move to another monitor left the canvases blurry and mis-scaled. Now re-read on every resize and on a resolution media change. | fixed | |
| P2-4 | index.html:995 | Lines mode started a stroke from any of its first four sample points, so a tap mid-stroke (or on a short stroke such as the I bars) advanced it. A stroke now starts only near its start point. | fixed | |
| P2-5 | index.html:1009 | The on-letter test only looked at sample points; on big screens they are farther apart than the hit radius, so ink exactly on the line counted as off (accuracy 0.82 on `l` at 2560x1440). Now uses distance to the segment between samples. | fixed | |
| P2-6 | index.html:1019 | The Blocks brush marked a square of buckets far larger than the hit radius (plus one extra ring), so one tap on `I` coloured 90% of it on a phone. Buckets now count only when the finger's circle touches them. | fixed | |
| P2-7 | index.html:950 | The Blocks start dot was placed from the text box, off the letter for round glyphs (A C G J O Q S d t). It now sits just inside the top of the letter. | fixed | |
| P2-8 | index.html:482 | Lowercase `m` had no middle leg below y 48, so tracing it counted as off the letter. | fixed | |
| P2-9 | index.html:470 | Lowercase `a` had a gap on its right side (y 35 to 52). Now a bowl and a stem, like `d`. | fixed | |
| P2-10 | index.html:1073 | A second finger or resting palm restarted, hijacked or ended the stroke. The drawing touch is now tracked by identifier. | fixed | |
| P2-11 | index.html:664 | Any mouse button started a stroke, and a mouseup missed outside the window kept the pen down. Only the left button draws; a move with no button held ends the stroke. | fixed | |
| P2-12 | index.html:663 | No `touchcancel` handler, so a cancelled touch (system gesture, alert) left the pen down. | fixed | |
| P2-13 | index.html:1167 | Celebration timers were not tracked: an old hide timer closed a later "try again" message, and an old wipe cleared a later confetti burst. | fixed | |
| P2-14 | index.html:1001 | `STROKE_DONE` 0.85 means the last 15% of a stroke is never needed (the G bar, the a stem, the g hook). Threshold tuning is phase 7's job. | deferred | risky-surface |
| P2-15 | index.html:833 | The Lines guide width is almost always the `4 * dpr` floor, since `scale * 0.055` is under a pixel. Visual; phase 6 decides. | deferred | risky-surface |
| P2-16 | index.html:978 | The hit radius is fixed in CSS px, so rotating or resizing changes how much of the kept ink counts and progress can drop. Threshold work for phase 7. | deferred | risky-surface |
| P2-17 | index.html:756 | Claimed: `renderLetter` mid-stroke makes `contDraw` throw on an empty `inkLog`. Unreachable from real input (a reset needs a button press, which ends the stroke). Found twice; merged. | refuted | |
| P2-18 | index.html:622 | Claimed: a saved theme named `toString` crashes `loadPrefs`. Only a hand edit of localStorage produces it. | refuted | |
| P2-19 | index.html:887 | Claimed: a zero-height canvas makes `getImageData` throw. Needs a viewport under about 120 px or a hidden iframe. Found twice; merged. | refuted | |
| P2-20 | index.html:1093 | Claimed: dragging off the canvas and back paints a jump line. It stays in the margin and does not change scoring. | refuted | |
| P3-1 | tests/ | Coverage before phase 3: 93.1% of script lines; never called were the theme overlay, mode toggle, Clear, both letter arrows and the picker, plus the try-again reset timer. New `controls.spec.mjs` and `scoring.spec.mjs` bring it to 100% of lines (`npm run coverage`). | fixed | |
| P3-2 | index.html:427 | Mutants M1-M4 (the tuning constants changed) survived: the tests read the constants from the page, so they follow any change. A test now pins the page to the README table. | fixed | |
| P3-3 | index.html:701 | Mutant M20 (`totalStars % 5` for the star row) survived: no test showed exactly five stars, where the row would go blank. Test added. | fixed | |
| P3-4 | index.html:996 | Mutant M42 (a stroke may also start at its second sample point) survived: no test started a stroke just out of reach of its first point. In-page test added. | fixed | |
| P3-5 | index.html:995 | Mutants M47 and M48 (Blocks colours buckets off the letter; off-letter ink counts as on) survived: no test put Blocks ink far from the letter. Test added. | fixed | |
| P3-6 | docs/DOC-MAP.md:53 | The `celebrate` row said it moves to the next letter; it does not (the child moves on). Description corrected. | fixed | |
| P3-7 | playwright.config.mjs:9 | The default 30 s test timeout failed a two-trace test while the machine was at full CPU. Raised to 60 s; no test asserts on timing. | fixed | |
