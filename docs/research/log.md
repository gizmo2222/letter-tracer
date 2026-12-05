# Research log

## 2026-12-05 - full run
20 workers (15 Sonnet search in 2 rounds, 4 Opus checkers, 1 Opus writer) over two sessions; 2 rounds; several
hundred pages opened (approximate sum in docs/research.md header). The second session read only the ranked list and
Gaps sections; the whole-report read was skipped at the context limit.

### Before this run
No research had been run here (first report). Nothing had fallen through.

### Found
- 13 of the app's 52 letters have stroke order every school scheme read calls wrong (E F I M N T Y d i j q u y:
  dots drawn first, stem before bowl, bars before stems). Strong: path data read against Little Wandle, HWT, ZB.
- Money mechanics (paywalls, lost unlocks, subscriptions) are the top reason people leave rival apps; "free, no
  ads" is the top praise of the best-loved one. Pattern across store reviews and mirrors.
- Strict start point and direction is praised by teachers and OTs; the frustration is losing progress. Here a stray
  never resets anything, but a finished letter under 70% accuracy is wiped (`tryAgain`). Some.
- Own words / name tracing is the best-supported content after A-Z, but as praise of Writing Wizard, not as asks.
- Numbers: every rival ships them, almost nobody asks. Sound is liked when present, rarely asked for; no openly
  licensed pure phonics recordings exist; text-to-speech phonics risks "buh".
- Surprise: the stroke-order bugs above, found by comparing the app's own data with school sheets.

### Added to the backlog
| B id | R id | item | value | size | why |
|---|---|---|---|---|---|
| B11 | R1 | Fix stroke order on 13 letters | 3 | S | 4 schemes agree; check confirmed 13 of 14 (G is style). needs-decision: shapes change |
| B12 | R6 | Plain on-page free / no ads / private line | 2 | S | top praise of ABC Kids (11 of 27); CSP makes it true; confirmed |
| B13 | R2 | Trace your own name or word | 2 | M | Writing Wizard's most praised add-on, 3 review sets; confirmed |
| B14 | R8 | Numbers 0-9 | 1 | M | parity with every rival, low pull; confirmed; draw digits by hand (KanjiVG is CC BY-SA) |

### Not added
- Weakened by the check (stay in the report for Nick): R3 spoken name, R4 per-stroke recovery, R5 tolerance setting,
  R7 watch-it-first demo, R9 star grid, R10 left-hand, R11 printable, R12 second style, R13 teaching order,
  R14 write from memory, R15 pen-only. Mostly thin or single-source demand.
- Not checked: R16-R22.

### Do not build
Paywalls, trials, locked letters, restore flows; accounts or sync; ads; TTS phonics sounds; child voice input; a
math grown-up gate; a forced linear path; a loud failure buzzer; requiring a stylus; a no-feedback mode; a native
wrapper. Weakened but kept: promo videos, mini-games, silent shape changes (fix shapes with a notice).

### Not reached
Reddit (403/302, pullpush rate-limited), Google Play pages, most App Store review RSS, Wayback, Common Sense parent
text. Unanswered: what OTs on Reddit say; whether sound is wanted at all by Nick's family.

### Next
Nick decides B11 (and the open questions in research.md), then `/backlog work` takes B12.
