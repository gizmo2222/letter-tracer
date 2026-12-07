# Overhaul state

Round 1, branch prefix overhaul/phase-. Each phase branches from the previous phase's branch; phase 1 was
cut from `main` at 64e00c5.

## Phases

| # | Phase | Status | Branch |
|---|---|---|---|
| 1 | Map | done | overhaul/phase-1 |
| 2 | Bug hunt | done | overhaul/phase-2 |
| 3 | Tests | done | overhaul/phase-3 |
| 4 | Security | done | overhaul/phase-4 |
| 5 | Clean-up | done | overhaul/phase-5 |
| 6 | UI | done | overhaul/phase-6 |
| 7 | Simulation or game balance | done | overhaul/phase-7 |
| 8 | Research | skipped (not run by the overhaul; `/research` does it when Nick asks) | |
| 9 | Wrap-up | done | overhaul/phase-9 |
| 10 | Land | done | merged into `main` (39f82d1), phase branches deleted |

## Which phases apply

- Phase 6 (UI) applies: the whole app is a front end (one HTML page with canvases, buttons and overlays).
- Phase 7 (simulation or game) applies: it is a game with win conditions (stars, "Stay on the line!").
  Balance here means scripted tracing runs over all 52 letters in both modes with accurate, sloppy,
  wrong-direction and scribble traces: every letter must be finishable, scribbling must never earn a star,
  and the thresholds (`ACCURACY_MIN`, `STROKE_DONE`, `COVER_THRESHOLD`, `DETECT_RADIUS`) checked for spikes.
- Phase 8 does not run in the overhaul.

## Environment

- One area of code: `index.html` (CSS, markup, one classic script; every function is a global). No
  package.json, no dependencies, no build. Node v24 and npx are installed; Python 3.14 too.
- Run: `npx serve -l 5501 .` (the `.claude/launch.json` preview config does the same).
- Test harness: Playwright (`package.json`, `playwright.config.mjs`, `tests/*.spec.mjs`), the one area
  being `index.html`. `npm test` runs it on a file:// URL; `npx playwright install chromium` the first
  time. Touch is synthetic (`new Touch` with `hasTouch: true`); a pixel-ratio change uses the CDP
  command `Emulation.setDeviceMetricsOverride`. 96 tests in 7 specs, about 30 s on an idle machine (a
  minute or more under load; the per-test timeout is 60 s). `tests/fixtures.mjs` wraps `test`; new specs import from it.
- Coverage: `npm run coverage` (`tools/coverage.mjs`, Chromium JS coverage of the inline script): 100% of
  script lines since phase 3. Mutation: `node tools/mutate.mjs --work <dir outside the repo>` runs the 55
  mutants in `tools/mutants.json` (62 since phase 7) on a scratch copy; the last full run was phase 3's,
  and phases 5-7 ran only the mutants on lines they changed. Balance: `node tools/balance.mjs`; screens:
  `node tools/screens.mjs`.
- Line endings: `.gitattributes` added (LF; CRLF for .ps1 and .cmd). Renormalising changed no files.
- `.playwright-mcp/` is ignored.

## Choices made

- Phase 7 marked as applying (tracing app with stars and pass/fail thresholds), with balance defined above.
- The doc map has one row per top-level function or data block in `index.html`, plus the deploy job.
- No `docs/overhaul-findings.md` rows from phase 1 besides P1-1; bug hunting is phase 2.
- Phase 2 fixed in this session, not in worktrees: every fix is in the one file `index.html`.
- P2-4: a stroke must start near its start point, but a finished stroke still chains into the next, so
  a tap still completes the dot of `i` and `j`.
- P2-1: when a rescale completes the letter, the star waits for the child's next touch instead.
- P2-6: the Blocks brush marks a bucket when the finger's circle touches it (not its centre), a middle
  ground so Blocks does not get much harder; phase 7 may tune it.
- P2-9: lowercase `a` is now two strokes (bowl, then stem), like `d`.
- Phase 3 done in this session, not by workers: one module (`index.html`), and the tests fit here.
- Timer tests use Playwright's fake clock paused after load (`loadPaused`), since an installed clock
  still runs in real time while the mouse traces.
- The README table of tuning constants is now pinned by a test; changing a constant means updating
  README.md too. Phase 7 tuning should expect that test to fail until it does.
- Default test timeout raised to 60 s (P3-7) after a timeout under full CPU from other projects.

- Phase 4 done in this session (one file of app code, two tool scripts); an independent read-only Opus
  sweep agreed and added P4-10/P4-11. The skeptic worker stalled and was stopped; the session checked each
  finding itself (bypasses tried: drive root, junction, case, relative and trailing-separator paths).
- P4-1 fixed though P2-18 refuted the same crash: localStorage is shared by the whole site origin.
- Deploy workflow and GitHub settings findings (P4-4 to P4-7, P4-10, P4-11) are off-limits to the overhaul; left for Nick.

- Phase 5 done in this session: one file of app code, small edits. `blockGeom.m` kept (two tests read the
  letter's box from it) though `drawBlockGuide` no longer uses it.
- M46 and M49 (P5-9, P5-10) survived on the phase 4 base too, so phase 3's 55/55 was not right; fixed here
  with two tests though it is test work, since a clean-up phase must leave the mutation run honest.
- The Environment section's test count (62) is stale; now 70. Left for phase 9's refresh.

- Phase 6 done in this session: one file of app code. Screens shot with the new `tools/screens.mjs` (5 sizes, 13 states).
- Paper palette changed (lighter bar, darker accents) to reach 4.5:1; bar button text now follows `--text`.
  The Lines guide is now 70% of the ink width (P2-15); phase 7 should play with it at that width.
- `user-scalable=no` kept on purpose (P6-11): pinch zoom while tracing would move the letter under the child.
- Tool tests go in `tests/tools.spec.mjs`: `mutate.mjs` leaves that file out of its scratch copy. Test count now 84.

- Phase 7 done in this session: one file of app code. Balance is `node tools/balance.mjs`; its rules live in
  `tests/scenarios.mjs` and each rule that once broke has a fast guard in `tests/balance.spec.mjs`.
- One `ACCURACY_MIN` 0.70 for both modes (was 0.60 Lines / a separate Blocks floor): the lowest that stops
  every square scribble while a 10 px wobble and colouring at a 25 px gap still always star.
- Hit radius: `DETECT_SHARE` 0.09 of the letter's size, between `DETECT_MIN` 12 and `DETECT_RADIUS` 25 px.
  Blocks: ink is on the letter when the brush centre is within `STROKE_CSS/8` of solid; the brush counts
  at most `STROKE_CSS` round the finger; `BUCKETS_PER_LETTER` 25 replaces the fixed `GRID_SIZE`.
- The star is judged when the finger lifts, on all the ink, not mid-stroke (P7-7).
- Scenario judgements: the scribble square is the letter's box plus a tenth of the letter (at least 0.8 of
  it), so wide M is not judged on a square smaller than itself; partial colouring is cut by area, not
  height; colour rows are evenly spaced. The bugs.spec Blocks O test now colours the solid runs, since the
  narrower brush no longer fills O from its centre line.
- Generated scenarios: spiral kept under the scribble rule; spokes logged only (P7-9: counting each cell
  once would stop them but halve stars for 10 px overshoot); random-angle zigzag and grid taps dropped as weak.
- `STROKE_DONE` 0.85 kept (P2-14 declined): need at the star is at least 0.73. The Lines guide at 70% of the
  ink width (P6 note) was played by every Lines scenario; nothing to change.

- Phase 9 done in this session. Doc-map ranges recomputed from the declarations, since the shared check
  script passes a row whose first line only calls the symbol (P9-2); the script itself was left alone.
- P9-1 fixed in a test helper (child processes run without `NO_COLOR`) rather than in the tools.

## Phase notes

### Phase 1 (done)
- Wrote CLAUDE.md (run, test, deploy, how the code fits, areas) and docs/DOC-MAP.md (57 rows, check passes).
- Added .gitattributes and ignored .playwright-mcp/; created this ledger and docs/overhaul-findings.md.
- Next phase: there is no harness, so phase 2 builds it first. Pushing `main` deploys (see P1-1).

### Phase 2 (done)
- Built the Playwright harness, then 20 findings: 13 fixed with a regression test each (seen failing
  first), 3 deferred, 4 refuted. Two guard tests: every letter traced in order, and Blocks colouring, earn a star.
- Deferred to phase 6 (P2-15, Lines guide width) and phase 7 (P2-14 `STROKE_DONE`, P2-16 fixed-px radius).
- Phase 3 can build on `tests/helpers.mjs`; the in-page `startDraw`/`contDraw` loop is the fast way to trace many letters.

### Phase 3 (done)
- Coverage went from 93.1% to 100% of script lines; new specs: controls, scoring, tools (62 tests in all).
- Mutation: 47 of 55 killed at first; the 8 survivors (P3-2 to P3-5) each got a test, now 55 of 55.
- Tools: `tools/coverage.mjs`, `tools/mutate.mjs` and `mutants.json`, indexed in `tools/README.md`.
  When phase 4 or 5 edits a line a mutant targets, update its `find` text (`tests/tools.spec.mjs` fails).

### Phase 4 (done)
- 11 findings: 3 fixed with regression tests (P4-1 saved theme `toString` blanked the app; P4-2/P4-3
  `tools/mutate.mjs` could delete a folder holding the repo, or the repo itself in another case), 6 deploy
  and repo-settings items deferred for Nick (P4-4 to P4-7, P4-10, P4-11), CSP deferred, 1 refuted. npm audit clean; no secrets in git history.
- `mutate.mjs` now only empties a new, empty or marked (`.lt-mutate-work`) folder: an old `$env:TEMP\lt-mutants`
  from phase 3 is refused, so use a fresh folder. 68 tests pass; mutant M8's find text updated.

### Phase 5 (done)
- 13 findings: 10 fixed (duplicate helpers merged into `solidAt`, `canvasPos`, `pickRandom`; dead theme
  labels and initial copy; literal 26; Playwright floor), 1 declined, 2 deferred (P5-12 to phase 6, P5-13).
- Mutation: M46 and M49 had survived since phase 3; two new tests kill them. 70 tests, 100% lines; the 8 mutants on changed lines rerun and killed (not the full 55).
- Phase 6: P5-12 (`#40c4ff` hard-coded in `syncControls`) is yours. Mutant find texts now use `canvasPos`, `solidAt`, `ALPHABET.length`.

### Phase 6 (done)
- 12 findings: 9 fixed (phone top and bottom bars, Paper contrast, Lines guide width P2-15, theme colour P5-12, retry text, 44 px targets, keyboard and screen-reader overlays, reduced motion), 3 declined.
- New `tests/ui.spec.mjs` (13 tests, each seen failing on phase 5 code but the three already-passing themes) and a screens test: 84 tests, 100% lines; the 8 mutants on changed lines killed (M18 find text updated).
- Phase 7: Blocks redraw is ~65 ms at 3x density (P6-10), fine per letter. `node tools/screens.mjs --out <folder>` reshoots every screen.

### Phase 7 (done)
- 11 findings (P7-1 to P7-11): 10 fixed, 1 declined (P7-9, spokes); P2-14 declined, P2-16 fixed. 36,192 scripted
  scenarios (`node tools/balance.mjs`, 5 min): every rule passes, all 52 letters finish in both modes, no scribble stars.
- Spikes left by design: Lines wobble 25 px stars least on H (58%), Blocks 10 px overshoot least on i j l (42%).
  94 tests, 100% lines; mutants M28, M56-M62 run and killed (62 in the list; the full run was not repeated).

### Phase 9 (done)
- CLAUDE.md and README refreshed (README said 60% for the star; scoring is now judged on lift), 30 stale
  doc-map rows fixed (P9-2), two tool tests that failed with `NO_COLOR` set fixed (P9-1). 94 tests, 100% lines.
- `docs/overhaul-summary.md`: what changed per phase, what was left (six deploy items for Nick, P1-1) and
  the top ten next steps. Phase 10: decide P1-1 before the push, since it decides where the deploy goes.

### Phase 10 (done)
- Nick's choices: workflow fixes P4-4 (manual run deploys from `main` only), P4-5 (`permissions: contents:
  read`), P4-6 (actions pinned by SHA) and a `test` job that gates the deploy (bed5e38); P1-1 settled (this
  workflow is the only deploy path); phase 7's stricter scoring ships; the rest deferred (list below).
- Merged `overhaul/phase-9` into `main` with `--no-ff` (39f82d1); the eight phase branches deleted.
- First push: the new `test` job failed on Linux (🎨 button 43 px wide, under the 44 px floor), so nothing
  deployed. Fixed with `min-width: 44px` on `.btn` and a narrow-glyph test (P10-1, af9eea0; 96 tests).
- Second push (run 47398217097): test and deploy succeeded. The live page is byte-identical to `main`'s
  `index.html`, loads with no console errors, and the theme button is 44.9 px wide.
- Full mutation run on 39f82d1: M1-M37 all killed when this was written; the remaining 25 were still
  running (mutants slowed to 1-6 minutes each). Rerun with `node tools/mutate.mjs --work <new folder>`.
- That run ended 60/62: M25 (Blocks done at `>=` vs `>` the cover threshold) and M38 (the `dpr` factor in
  `toLetterSpace`) survived. Backlog B1 (2026-12-05) added two tests that kill both (98 tests).
- Run on 4bc35c2 (2026-12-07): 61/62. M52 (`renderLetter`'s `updateProgress(false)`) survived: test P2-1's
  rescale no longer finished the letter, so it proved nothing. P2-1 now runs in Blocks mode and checks
  the rescale completes the letter; `--only M52` kills it. Still no mutants for B11, B13 or B14 code.

## Deploy steps

Fixes that only take effect after a deploy, a migration or a settings change:

- Any change to `index.html` reaches the live site only when `main` is pushed (the workflow deploys on
  push). Nick's OK is needed for that.
- The phase 2 fixes (P2-1 to P2-13) are in `index.html`, so they go live only with that push.
- Phase 3 changed only tests, tools and docs: nothing new to deploy.
- P4-1 (saved-theme check in `loadPrefs`) is in `index.html`: live only with the push to `main`.
- P4-4 to P4-7, P4-10 and P4-11 are changes to the deploy workflow, GitHub settings and the server's SFTP
  login, for Nick to make (a protected `production` environment for `main` covers P4-4 and P4-10).
- Phase 5's clean-up is in `index.html` and should behave the same; live only with the push to `main`.
- Phase 6's UI fixes (P6-1 to P6-9) are in `index.html`: live only with the push to `main`.
- Phase 7's balance fixes (P7-1 to P7-8: accuracy floor, hit radius, Blocks brush and grid, star on lift)
  are in `index.html`: live only with the push to `main`, which needs Nick's OK.
- Phase 9 changed only docs and a test helper: nothing new to deploy.
- Phase 10: all of the above went live with the push of af9eea0 (run 47398217097, test then deploy).

## Deferred

Left by Nick's choice at phase 10; pick up with `/backlog`. Rows are in `docs/overhaul-findings.md`.

- P4-7: the deploy signs in to SFTP with a password (`sshpass`). Swap it for an SSH key restricted to SFTP into
  the site folder (server change, then a `SFTP_KEY` secret and `sftp -i` in `deploy.yml`).
- P4-8 + P5-13: no Content-Security-Policy. A useful one needs the inline `onclick` attributes moved to
  `addEventListener` (P5-13) or `'unsafe-inline'`, then a check that the live host serves it unchanged.
- P4-10: the SFTP secrets are repo-wide. Move them into a protected `production` environment limited to
  `main` and add `environment: production` to the `deploy` job (GitHub settings plus one workflow line).
- Done in backlog B3 (2026-12-05: `main` protected, default branch). P4-11: `main` had no branch protection or ruleset, and the repo's default branch is still `master` at its
  first commit. The `test` job now gates the deploy, but a direct push still deploys once it passes.
  Settings only: protect `main` (require the `test` check) and make `main` the default branch.
- P7-11 spikes: Lines with a 25 px wobble stars least on H (58%); Blocks with a 10 px overshoot least on
  i, j, l (42%). `node tools/balance.mjs` reproduces both. Left as by design.
- P9-2 follow-up: `Test-DocMap.ps1` (Nick's shared tool, outside this repo) checks only that the symbol's
  name is on a row's first line, so a call site passes. It should check for the declaration. Its `-Fix`
  also guessed the `deploy` row's range wrong at phase 10 (fixed by hand).
- Done in backlog B5 (2026-12-05, now v7.2.0): `actions/setup-node` v4 targets Node 20, which GitHub warns is deprecated. Bump to a release on Node 24 and
  re-pin its SHA (the tools test checks every `uses:` is pinned).
- Declined, for the record: P2-14 (`STROKE_DONE` 0.85 stays), P5-11 (no split bucket helper), P6-10 (Blocks
  redraw ~65 ms per letter change is fine), P6-11 (`user-scalable=no` kept so pinches don't zoom while
  tracing), P6-12 (no `<noscript>`), P7-9 (spokes star 6% on B K N R in Blocks).
