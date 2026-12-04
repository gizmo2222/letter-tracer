# Overhaul state

Round 1, branch prefix overhaul/phase-. Each phase branches from the previous phase's branch; phase 1 was
cut from `main` at 64e00c5.

## Phases

| # | Phase | Status | Branch |
|---|---|---|---|
| 1 | Map | done | overhaul/phase-1 |
| 2 | Bug hunt | todo | |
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
- Test harness: **none, in any area.** Phase 2 builds the smallest one before fixing anything. Suggested:
  a `package.json` with Playwright as the only dev dependency and `tests/*.spec.mjs` that load
  `index.html` (file:// or the serve URL), drive it with synthetic touch/mouse events along letter paths,
  and read the globals (`strokes`, `currentStroke`, `inkOn`, `inkOff`, `totalStars`, `getCoverage()`) with
  `page.evaluate`. Run with `npm test`. A Playwright browser cache exists under
  `$HOME\AppData\Local\ms-playwright` but may need `npx playwright install chromium`.
- Coverage: none today. Phase 3 can use Playwright's Chromium JS coverage (`page.coverage`) on the inline
  script. Mutation: no tool fits an inline script; phase 3 mutates a scratch copy of `index.html` by script.
- Line endings: `.gitattributes` added (LF; CRLF for .ps1 and .cmd). Renormalising changed no files.
- `.playwright-mcp/` is ignored.

## Choices made

- Phase 7 marked as applying (tracing app with stars and pass/fail thresholds), with balance defined above.
- The doc map has one row per top-level function or data block in `index.html`, plus the deploy job.
- No `docs/overhaul-findings.md` rows from phase 1 besides P1-1; bug hunting is phase 2.

## Phase notes

### Phase 1 (done)
- Wrote CLAUDE.md (run, test, deploy, how the code fits, areas) and docs/DOC-MAP.md (57 rows, check passes).
- Added .gitattributes and ignored .playwright-mcp/; created this ledger and docs/overhaul-findings.md.
- Next phase: there is no harness, so phase 2 builds it first. Pushing `main` deploys (see P1-1).

## Deploy steps

Fixes that only take effect after a deploy, a migration or a settings change:

- Any change to `index.html` reaches the live site only when `main` is pushed (the workflow deploys on
  push). Nick's OK is needed for that.
