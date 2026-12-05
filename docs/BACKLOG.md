# Backlog

Open work left by overhaul round 1 (`docs/overhaul-state.md` "Deferred", the deferred rows of
`docs/overhaul-findings.md`, the top ten in `docs/overhaul-summary.md`, and the round's closing mutation
run). There is no `docs/research.md` yet. Items the overhaul declined (P2-14, P5-11, P6-10, P6-11, P6-12,
P7-9) are not listed, and neither is anything already done at landing (P1-1, P4-4 to P4-6, the test gate).

Size: S under an hour, M a session, L several sessions. Value: 3 high, 1 low. Status: todo,
needs-decision (Nick's call, settings or hands), done, blocked.

| id | item | source | size | value | status |
|---|---|---|---|---|---|
| B1 | Tests that kill the two surviving mutants, M25 (coverage `'=` vs `'`) and M38 (the `dpr` factor in screen-to-letter), and record the 60/62 result in the state file | land mutation run | S | 3 | done |
| B2 | Check the live site by hand on a phone and a tablet: both cases, both modes, a resize, a reload | summary #2 | S | 3 | needs-decision |
| B3 | Protect `main` (require the `test` check) and make `main` the default branch instead of `master` | P4-11, summary #5 | S | 3 | done |
| B4 | Move the SFTP secrets into a protected `production` environment limited to `main`; add `environment: production` to the `deploy` job | P4-10, summary #4 | S | 3 | needs-decision |
| B5 | Bump `actions/setup-node` from v4 (Node 20, deprecated) to a release on Node 24 and re-pin its SHA | state Deferred | S | 2 | done |
| B6 | Watch a child play a few letters in each mode; tune `DETECT_SHARE` or `STROKE_CSS` if Lines `H` or Blocks `i j l` frustrate, then rerun the balance check | P7-11, summary #3 | S | 2 | needs-decision |
| B7 | Make `Test-DocMap.ps1` require the symbol's declaration on a row's first line, not a mention, and fix its range guess (Nick's shared tool at `C:\Users\User1\.claude\tools`, outside this repo: test it on scratch folders, commit there only if that folder is a git repo) | P9-2, summary #8 | S | 2 | done |
| B8 | Swap the deploy's SFTP password (`sshpass`) for an SSH key restricted to SFTP into the site folder | P4-7, summary #6 | M | 2 | needs-decision |
| B9 | Run `/research` (phase 8 was skipped): what comparable tracing apps offer, such as sound, numbers or a parent view; do it by invoking the research skill, which adds its findings to this ledger | summary #9 | M | 2 | todo (round one done, see Hand-over) |
| B10 | Move the inline `onclick` handlers to `addEventListener`, then add a Content-Security-Policy and check the live host serves the page unchanged | P4-8, P5-13, summary #10 | M | 1 | done (not pushed) |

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

## Hand-over (2026-12-05, second batch)

- **Not pushed:** auto mode refused `git push origin main` twice. `main` holds B10 (merge `7fcc8dc`) and
  this ledger commit, ahead of origin; Nick pushes (that deploys), then checks the run with `gh run watch`
  and that the live page has the CSP meta and works (buttons, picker backdrop, theme dialog).
- B10's mutation check was not rerun: the machine was loaded (124 node processes) and the baseline timed out
  on one long test that passes alone. When quiet: `node tools/mutate.mjs --work $env:TEMP\lt-mutants-b10`.
- **B9** stopped at the 150k context line after research round one: 10 notes files in `docs/research/`
  (brief.md plus one per angle), committed on `main`. Next session: `/backlog work` takes B9 first; run the
  research skill and resume at step 4 (round two, gaps) from those notes' Findings and Candidates blocks.
  Known gaps: the App Store review RSS returned no entries, Google Play, Reddit and Wayback did not open
  (so `references/sources.md` needs those endpoints fixed); one worker still tallied 369 reviews.
