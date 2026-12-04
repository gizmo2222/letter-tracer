# Overhaul state

Round 1, branch prefix overhaul/phase-. Each phase branches from the previous phase's branch; phase 1 was
cut from `main` at 64e00c5.

## Phases

| # | Phase | Status | Branch |
|---|---|---|---|
| 1 | Map | done | overhaul/phase-1 |
| 2 | Bug hunt | done | overhaul/phase-2 |
| 3 | Tests | todo | |
| 4 | Security | todo | |
| 5 | Clean-up | todo | |
| 6 | UI | todo | |
| 7 | Simulation or game balance | todo | |
| 8 | Research | skipped (not run by the overhaul; `/research` does it when Nick asks) | |
| 9 | Wrap-up | todo | |
| 10 | Land | todo | |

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
  command `Emulation.setDeviceMetricsOverride`. 19 tests, about 15 s.
- Coverage: none today. Phase 3 can use Playwright's Chromium JS coverage (`page.coverage`) on the inline
  script. Mutation: no tool fits an inline script; phase 3 mutates a scratch copy of `index.html` by script.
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

## Deploy steps

Fixes that only take effect after a deploy, a migration or a settings change:

- Any change to `index.html` reaches the live site only when `main` is pushed (the workflow deploys on
  push). Nick's OK is needed for that.
- The phase 2 fixes (P2-1 to P2-13) are in `index.html`, so they go live only with that push.
