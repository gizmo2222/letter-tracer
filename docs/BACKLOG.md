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
| B3 | Protect `main` (require the `test` check) and make `main` the default branch instead of `master` | P4-11, summary #5 | S | 3 | todo |
| B4 | Move the SFTP secrets into a protected `production` environment limited to `main`; add `environment: production` to the `deploy` job | P4-10, summary #4 | S | 3 | needs-decision |
| B5 | Bump `actions/setup-node` from v4 (Node 20, deprecated) to a release on Node 24 and re-pin its SHA | state Deferred | S | 2 | done |
| B6 | Watch a child play a few letters in each mode; tune `DETECT_SHARE` or `STROKE_CSS` if Lines `H` or Blocks `i j l` frustrate, then rerun the balance check | P7-11, summary #3 | S | 2 | needs-decision |
| B7 | Make `Test-DocMap.ps1` require the symbol's declaration on a row's first line, not a mention, and fix its range guess (Nick's shared tool at `C:\Users\User1\.claude\tools`, outside this repo: test it on scratch folders, commit there only if that folder is a git repo) | P9-2, summary #8 | S | 2 | todo |
| B8 | Swap the deploy's SFTP password (`sshpass`) for an SSH key restricted to SFTP into the site folder | P4-7, summary #6 | M | 2 | needs-decision |
| B9 | Run `/research` (phase 8 was skipped): what comparable tracing apps offer, such as sound, numbers or a parent view; do it by invoking the research skill, which adds its findings to this ledger | summary #9 | M | 2 | todo |
| B10 | Move the inline `onclick` handlers to `addEventListener`, then add a Content-Security-Policy and check the live host serves the page unchanged | P4-8, P5-13, summary #10 | M | 1 | todo |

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

## Notes for the next batch (2026-12-05)

- **Not pushed.** The auto-mode classifier blocked `git push origin main` (it deploys) and the `gh api`
  settings call, so B1, B5 and this note are merged on local `main` only. Nick runs `git push origin main`,
  then watches the deploy with `gh run watch`; or he adds a permission rule so sessions can push.
- **B3** is still todo, blocked the same way. The commands: `gh api -X PATCH repos/gizmo2222/letter-tracer
  -f default_branch=main`, then `PUT repos/gizmo2222/letter-tracer/branches/main/protection` with
  `required_status_checks: {strict: false, contexts: [test]}`, `enforce_admins: false` (so Nick can still push
  directly), `required_pull_request_reviews: null`, `restrictions: null`.
- **B7** is still todo. This batch changed `Test-DocMap.ps1` (first line must declare the symbol unless the
  file never declares it; `-Fix` stretches a moved range to the end of the declared block, never shrinks it)
  and added section 9 to `Test-TestDocMap.ps1`, uncommitted. Another session edited the same two files at
  the same time (added `-StartOnly`), so the working copy holds both and 3 checks fail. Settle it with
  whichever session owns that change before committing; do not run two writers on it.

## Hand-over (2026-12-05)

- The orchestrator pushed `main` at fa2a8b0 (B1 and B5), which deploys once CI passes. The batch session
  could not push: auto mode's classifier blocked its `git push` and the B3 `gh api` call.
- Next: run `/backlog` in a new session. B3 needs the `gh api` call run where auto mode allows it, or by Nick;
  B7 waits until no other session is editing `Test-DocMap.ps1`.
