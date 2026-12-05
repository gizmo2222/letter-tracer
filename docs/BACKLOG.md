# Backlog

Open work left by overhaul round 1 (`docs/overhaul-state.md` "Deferred", the deferred rows of
`docs/overhaul-findings.md`, the top ten in `docs/overhaul-summary.md`, and the round's closing mutation
run). There is no `docs/research.md` yet. Items the overhaul declined (P2-14, P5-11, P6-10, P6-11, P6-12,
P7-9) are not listed, and neither is anything already done at landing (P1-1, P4-4 to P4-6, the test gate).

Size: S under an hour, M a session, L several sessions. Value: 3 high, 1 low. Status: todo,
needs-decision (Nick's call, settings or hands), done, blocked.

| id | item | source | size | value | status |
|---|---|---|---|---|---|
| B1 | Tests that kill the two surviving mutants, M25 (coverage `'=` vs `'`) and M38 (the `dpr` factor in screen-to-letter), and record the 60/62 result in the state file | land mutation run | S | 3 | todo |
| B2 | Check the live site by hand on a phone and a tablet: both cases, both modes, a resize, a reload | summary #2 | S | 3 | needs-decision |
| B3 | Protect `main` (require the `test` check) and make `main` the default branch instead of `master` | P4-11, summary #5 | S | 3 | needs-decision |
| B4 | Move the SFTP secrets into a protected `production` environment limited to `main`; add `environment: production` to the `deploy` job | P4-10, summary #4 | S | 3 | needs-decision |
| B5 | Bump `actions/setup-node` from v4 (Node 20, deprecated) to a release on Node 24 and re-pin its SHA | state Deferred | S | 2 | todo |
| B6 | Watch a child play a few letters in each mode; tune `DETECT_SHARE` or `STROKE_CSS` if Lines `H` or Blocks `i j l` frustrate, then rerun the balance check | P7-11, summary #3 | S | 2 | needs-decision |
| B7 | Make `Test-DocMap.ps1` require the symbol's declaration on a row's first line, not a mention, and fix its range guess (Nick's shared tool, outside this repo) | P9-2, summary #8 | S | 2 | needs-decision |
| B8 | Swap the deploy's SFTP password (`sshpass`) for an SSH key restricted to SFTP into the site folder | P4-7, summary #6 | M | 2 | needs-decision |
| B9 | Run `/research` (phase 8 was skipped): what comparable tracing apps offer, such as sound, numbers or a parent view | summary #9 | M | 2 | needs-decision |
| B10 | Move the inline `onclick` handlers to `addEventListener`, then add a Content-Security-Policy and check the live host serves the page unchanged | P4-8, P5-13, summary #10 | M | 1 | todo |

No row is L, so nothing needs splitting.

Why the needs-decision rows wait: B2 and B6 need Nick's hands and a child; B3, B4 and B8 are GitHub
settings, secrets or a server login; B7 changes a tool outside this repo; B9 is Nick's call to start.
