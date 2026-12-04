# Overhaul summary (round 1)

A quality pass over Letter Tracer in nine phases, one session each, on branches `overhaul/phase-1` to
`overhaul/phase-9`, each cut from the one before (phase 1 from `main` at 64e00c5). Nothing has been
merged or pushed: pushing `main` deploys the live site, so landing (phase 10) needs Nick's OK. The
ledger is `docs/overhaul-state.md`; every finding, with its status and reason, is in
`docs/overhaul-findings.md` and named here by id.

## What changed, by phase

| Phase | What happened |
|---|---|
| 1 Map | Wrote CLAUDE.md (run, test, deploy, how the code fits, areas) and `docs/DOC-MAP.md`; added `.gitattributes` (renormalising changed nothing). Found a second deploy path to decide on (P1-1). |
| 2 Bug hunt | Built the Playwright harness, then 20 findings: 13 fixed with a regression test each (P2-1 to P2-13: a star with nobody drawing after a resize, stray segments, blurry canvases after zoom, strokes started mid-way, ink on the line counted as off, an over-wide Blocks brush, start dots off round letters, holes in `m` and `a`, second fingers, mouse buttons, cancelled touches, stray timers), 4 refuted, 3 passed on to phases 6 and 7. |
| 3 Tests | Line coverage 93.1% to 100% (`npm run coverage`); new controls and scoring specs; mutation script `tools/mutate.mjs` with 55 mutants, the 8 survivors each given a test (P3-2 to P3-5). The README tuning table is now pinned by a test. |
| 4 Security | 11 findings. Fixed: a saved theme named `toString` (localStorage is shared by the whole site) blanked the app (P4-1); the mutation script could delete the repo or its parent (P4-2, P4-3). Six deploy and GitHub-settings items left for Nick (P4-4 to P4-7, P4-10, P4-11); CSP deferred (P4-8). npm audit clean, no secrets in history. |
| 5 Clean-up | 13 findings, 10 fixed: duplicate helpers merged (`solidAt`, `canvasPos`, `pickRandom`), dead theme labels and copy gone, literal 26 replaced, Playwright floor raised. Two mutants that had survived since phase 3 (M46, M49) killed (P5-9, P5-10). |
| 6 UI | Screenshot tool `tools/screens.mjs` (5 sizes, 13 states). 12 findings, 9 fixed: phone top and bottom bars, Paper theme contrast (all bar text at least 4.7:1), Lines guide width, 44 px touch targets, keyboard and screen-reader support for the overlays and progress, reduced motion. 13 UI tests. |
| 7 Balance | Balance script `tools/balance.mjs` (36,192 scripted traces over 52 letters, 2 modes, 3 screens, 4 sizes). 11 findings, 10 fixed: scribbling a square round many letters earned a star; now one `ACCURACY_MIN` of 0.70, a hit radius that scales with the letter, a narrower Blocks brush on a per-letter grid, strokes that must be traced the right way, and the star judged when the finger lifts. Every letter still finishes in both modes; no scribble stars. |
| 8 Research | Not run by the overhaul; `/research` does it when Nick asks. |
| 9 Wrap-up | CLAUDE.md and README refreshed against the code (the README still said 60% for the star); 30 doc-map rows had stale ranges the check script did not catch, now corrected (P9-2); two tool tests that failed when `NO_COLOR` was set fixed (P9-1). This summary. |

At the end: 94 tests pass (`npm test`, about 30 s), 100% of script lines covered, 62 mutants in the list.

## What was left

For Nick (deploy and repo settings, off-limits to the overhaul):

- P1-1: the workflow deploys `index.html` on every push to `main`, but the site may also be deployed from
  the `metacrystal-site` repo. Which one is real?
- P4-4, P4-10: `workflow_dispatch` can deploy any branch, and the SFTP secrets are repo-wide. A protected
  `production` environment, limited to `main` and holding the secrets, closes both.
- P4-5, P4-6: no `permissions:` block on the job; `actions/checkout` pinned by tag, not SHA.
- P4-7: the upload signs in with a password; an SFTP-only key would limit a leak.
- P4-11: no branch protection on `main` (so no test gate before a deploy); the default branch is still `master`.

Deferred or declined in the code, each with its reason in the findings table:

- P4-8 (no Content-Security-Policy) and P5-13 (inline `onclick`), low value while the page loads nothing
  from outside; they belong together if a CSP is ever added.
- Declined as low value: P2-14 (`STROKE_DONE` kept at 0.85), P5-11, P6-10 (Blocks redraw 65 ms per letter),
  P6-11 (`user-scalable=no` kept so pinching does not move the letter), P6-12 (no `<noscript>`), P7-9 (spokes).
- Known spikes left by design (P7-11): a 25 px wobble stars least on Lines `H` (58%); colouring 10 px over
  the edge stars least on Blocks `i j l` (42%).
- The full mutation run was last done in phase 3 (and two of its kills proved wrong in phase 5); phases
  5 to 7 ran only the mutants on lines they changed.

## Top ten things to do next

1. Decide P1-1 (which deploy path is real) before landing, so the push to `main` goes where it should.
2. Land with Nick's OK, then check the live site by hand on a phone and a tablet: both cases, both modes,
   a resize, a reload. Phase 7 made scoring stricter (0.70 accuracy, a smaller reach on small letters).
3. Watch a real child play a few letters in each mode. If `H` in Lines or `i j l` in Blocks frustrate,
   tune `DETECT_SHARE` or `STROKE_CSS`, and rerun `node tools/balance.mjs` to keep the scribble rules.
4. Set up a protected `production` environment for `main` with the SFTP secrets in it (P4-4, P4-10).
5. Protect `main` and run `npm test` in CI before the deploy job (P4-11); rename the default branch.
6. Add `permissions: contents: read` and pin `actions/checkout` to a SHA (P4-5, P4-6); move the SFTP
   login to a restricted key (P4-7).
7. Run the full mutation check once on the landed code with a fresh folder:
   `node tools/mutate.mjs --work $env:TEMP\lt-mutants-land`.
8. Make `Test-DocMap.ps1` require a declaration on a row's first line, not just a mention: it passed 30
   stale rows here because a call to the function sat on the old line (P9-2).
9. Run `/research` (phase 8 was skipped) to see what comparable tracing apps offer, such as sound, numbers
   or a parent view, before adding features.
10. If the host can send headers, add a CSP and move the inline `onclick` handlers to `addEventListener`
    at the same time (P4-8, P5-13).
