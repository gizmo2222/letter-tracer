# Backlog

Open work left by overhaul round 1 (`docs/overhaul-state.md` "Deferred", the deferred rows of
`docs/overhaul-findings.md`, the top ten in `docs/overhaul-summary.md`, and the round's closing mutation
run). Items the overhaul declined (P2-14, P5-11, P6-10, P6-11, P6-12,
P7-9) are not listed, and neither is anything already done at landing (P1-1, P4-4 to P4-6, the test gate).
2026-12-05: B11-B14 added by /research, see docs/research/log.md.

Size: S under an hour, M a session, L several sessions. Value: 3 high, 1 low. Status: todo,
needs-decision (Nick's call, settings or hands), done, blocked.

| id | item | source | size | value | status |
|---|---|---|---|---|---|
| B1 | Tests that kill the two surviving mutants, M25 (coverage `'=` vs `'`) and M38 (the `dpr` factor in screen-to-letter), and record the 60/62 result in the state file | land mutation run | S | 3 | done |
| B2 | Check the live site by hand on a phone and a tablet: both cases, both modes, a resize, a reload | summary #2 | S | 3 | needs-decision |
| B3 | Protect `main` (require the `test` check) and make `main` the default branch instead of `master` | P4-11, summary #5 | S | 3 | done |
| B4 | Move the SFTP secrets into a protected `production` environment limited to `main`; add `environment: production` to the `deploy` job | P4-10, summary #4 | S | 3 | needs-decision |
| B11 | Fix stroke order on 13 letters every school scheme read agrees the app has wrong (E F I M N T Y d i j q u y: dots last, bowl first, stem first); G stays (a style choice) | R1 | S | 3 | done |
| B5 | Bump `actions/setup-node` from v4 (Node 20, deprecated) to a release on Node 24 and re-pin its SHA | state Deferred | S | 2 | done |
| B6 | Watch a child play a few letters in each mode; tune `DETECT_SHARE` or `STROKE_CSS` if Lines `H` or Blocks `i j l` frustrate, then rerun the balance check | P7-11, summary #3 | S | 2 | needs-decision |
| B7 | Make `Test-DocMap.ps1` require the symbol's declaration on a row's first line, not a mention, and fix its range guess (Nick's shared tool at `C:\Users\User1\.claude\tools`, outside this repo: test it on scratch folders, commit there only if that folder is a git repo) | P9-2, summary #8 | S | 2 | done |
| B12 | One plain line on the page: every letter free, no ads, nothing to buy, no account, nothing you do here is sent anywhere | R6 | S | 2 | done |
| B8 | Swap the deploy's SFTP password (`sshpass`) for an SSH key restricted to SFTP into the site folder | P4-7, summary #6 | M | 2 | needs-decision |
| B9 | Run `/research` (phase 8 was skipped): what comparable tracing apps offer, such as sound, numbers or a parent view; do it by invoking the research skill, which adds its findings to this ledger | summary #9 | M | 2 | done |
| B13 | Trace your own name or word: a parent types it once, kept in localStorage, the child traces it letter by letter | R2 | M | 2 | done |
| B10 | Move the inline `onclick` handlers to `addEventListener`, then add a Content-Security-Policy and check the live host serves the page unchanged | P4-8, P5-13, summary #10 | M | 1 | done |
| B14 | Numbers 0-9 as a separate set, digits drawn by hand with school stroke order (not KanjiVG paths: CC BY-SA) | R8 | M | 1 | done |

No row is L, so nothing needs splitting.

## Decisions (Nick, 2026-12-05)

- Each row is merged into `main` and pushed as it lands. Every push to `main` redeploys the live site once
  `npm test` passes in CI; Nick approved that for this backlog run. Check the deploy run with `gh run list`.
- Nothing struck. B3 (via `gh api`), B7 and B9 are for sessions to do.
- Still Nick's: B2 and B6 need his hands and a child; B4 and B8 touch secrets or the server login.

## Done

- **B1** (2026-12-05): `tests/scoring.spec.mjs` checks 8 of 10 buckets (exactly 0.8) completes Blocks,
  killing M25; `tests/bugs.spec.mjs` (phone, dpr 3) checks logged ink maps back under the finger, killing
  M38. `--only M25,M38` kills both; 98 tests. The 60/62 result is recorded in `docs/overhaul-state.md`.
- **B5** (2026-12-05): `deploy.yml` pins `actions/setup-node` v7.2.0 (`8fccf15`, runs on `node24`) in
  place of v4. A tools test checks every `uses:` names its tag and setup-node is v5 or later; 99 tests.
  Takes effect on the next push to `main`; check that run's log for the Node 20 warning gone.
- **B3** (2026-12-05): with Nick's go-ahead, `gh api` made `main` the default branch and protected it:
  the `test` check is required, force pushes and deletion are off, `enforce_admins` is off so Nick (admin)
  can still push directly. `master` is left as it was.

- **B7** (2026-12-05): `$HOME\.claude\tools` commit `03b048a` (local, not pushed; that repo was already
  ahead of origin). A row's first line must declare its symbol (a call is drift), `-Fix` stretches a moved
  range to the declared block; `Test-TestDocMap.ps1` case 9 passes. warcardgame's map now shows 5 real drifts.
- **B10** (2026-12-05): inline `onclick`s moved to `addEventListener` in `init`; CSP meta allows only the
  script by SHA-256 (`img-src 'self' data:` for the favicon). `node tools/csp-hash.mjs --fix` after any script
  edit (a test fails otherwise); `mutate.mjs` rehashes each mutant. 103 tests. Live host sends no CSP header.

- **B9** (2026-12-05): research done in two sessions: 15 Sonnet search workers in 2 rounds, 4 Opus checkers, 1 Opus
  writer. `docs/research.md` (264 lines, R1-R22), notes and `check.md` in `docs/research/`, run entry in
  `docs/research/log.md`. Confirmed rows added as B11-B14; the weakened rest stays in the report for Nick.

- **B12** (2026-12-06): the letter picker carries one line (`#promise`): every letter free, no ads, nothing to buy,
  no account, nothing sent, settings stay on this device; same words in a meta description and the README. Two tests:
  shown and readable at 320x568, and no request beyond the page plus a CSP with no connect-src. No script change; 105 tests.

- **B13** (2026-12-06): the letter picker has a word box ("Your child's name or a word", A-Z a-z, 12 at most) and
  "Trace it"; the word is traced with its case as typed, ◀ ▶ move in it, a star moves on, the last letter says "You wrote
  Sam!" and wraps. Saved as `word`, `wordPos`, `wordOn`. `tests/word.spec.mjs`; 126 tests, 100% lines. No mutants yet for it.

- **B14** (2026-12-06): `PATHS_DG` holds 0-9 drawn by hand (0 from the top anticlockwise, 5 down-round-hat); the case
  button cycles Aa / aA / 12, with `digits` and `digit` saved; word mode leaves numbers. Balance run covers digits (43,152
  scenarios, exit 0). `tests/digits.spec.mjs`; 140 tests, 100% lines. M16's find text is now `i === cur`.

- **B11** (2026-12-06): E F I M N T Y d i j q u y redrawn in school order (stems first, d q bowl first, i j dot last, u's
  last stroke down, no arm drawn upward); G untouched. Returning visitors see a dated note above the canvas until OK
  (`shapes` pref, `SHAPES_VERSION`); README dated. `tests/shapes.spec.mjs`; 147 tests, 100% lines; balance exit 0.

## Mutation check (2026-12-07)

- 61/62 on `4bc35c2`; the survivor M52 is now killed by a reworked P2-1 (see `docs/overhaul-state.md`).
  B11, B13 and B14 still have no mutants of their own.

## Hand-over (2026-12-06, fifth batch: B11)

- B11 is merged into local `main` (`c6e8c89`, with this ledger after it). **Not pushed:** auto mode refused `git push origin
  main` twice. Push `main` from outside this session (it deploys once CI's `test` passes), then `gh run watch` the deploy.
- No todo rows remain. Still Nick's: B2, B4, B6, B8. For B2, also check the B11 note on a phone (it wraps to 3 lines at 320 px).
- Not run: the mutation check; B11, B13 and B14 have no mutants yet (`node tools/mutate.mjs --work $env:TEMP\lt-mutants-b11`).
  `npm run coverage` timed out twice at 100% CPU (other sessions); with `--workers=3` it passes.

## Hand-over (2026-12-06, fourth batch)

- B12, B13 and B14 are done and merged into `main`. Auto mode refused this session's `git push`; `main` reached origin
  up to the B13 merge by a push from outside this session, and both deploys passed. B14 (`38146bf`) and this ledger
  are committed locally only unless the push below went through: check `git status -sb`, then push `main` (it deploys).
- No todo rows remain. Waiting on Nick: B2, B4, B6, B8 and B11 (stroke order on 13 letters).
- Not run: the mutation check (`node tools/mutate.mjs --work $env:TEMP\lt-mutants-b14`); B13 and B14 added no mutants for
  word mode or digits. Still to check by hand: the word box with a real phone keyboard, and digits in both modes.

## Hand-over (2026-12-05, third batch)

- B10 turned out pushed (`main` level with origin at the start of this batch).
- **B11 needs Nick first** (letter shapes change); next todo is **B12**, then B13, B14. B2, B4, B6, B8 stay Nick's.
- Research endpoints that failed (Reddit, Google Play, App Store RSS) are listed in research.md "Gaps and limits";
  `references/sources.md` in Nick's research skill still names them as working.
- Not run: the B10 mutation check (`node tools/mutate.mjs --work $env:TEMP\lt-mutants-b10`) when the machine is quiet.
