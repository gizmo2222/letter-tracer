# Check record: Letter Tracer research, 2026-12-05

Four Opus checkers re-tested the candidates (C1-C15) and the do-not-build list (D1-D13). Their four files are joined below unchanged, in order A, B, C, D. The separate files check.md to check.md stay beside this one.

# Check A: stroke order, second style, left-hand option
Checker, Opus 5.5, 2026-12-05. About 60 tool calls. Pages opened again: Little Wandle sheet (school copy), HWT 2008 charts, ZB Practice Masters grade 1 and K samples and grade 2 teacher sample, Neuhaus print chart, HWT sample workbook (exodusbooks), letterpaths repo and data files, This Reading Mama D'Nealian page, growinghandsonkids, Mumsnet 2022 left-hand thread, Wikipedia D'Nealian, letterschool.com. Code read: `PATHS_UC` (index.html 486-513), `PATHS_LC` (516-543), `buildStrokes` (900-927), `markCoverageLine` (1077-1117), markup 408-460.

## C1. Stroke-order fixes (14 of 52 letters differ from Little Wandle)

**Verdict: weakened, but only a little.** 13 of the 14 hold up as bugs: every scheme read agrees the app is wrong on E F I M N T Y d i j q u y. G is a style choice, not a bug (schemes disagree on which way its bar goes). The lift-only letters are false alarms.
**Status here:** exists as a bug (the path data is the stroke order; nothing overrides it).
**Value:** 3. **Size:** S (13 path strings in `PATHS_UC`/`PATHS_LC`, then `node tools/csp-hash.mjs --fix`, the suite and a balance run). The note says tests and mutants pin the path data. They do not: no test, tool or mutant in `tools/mutants.json` contains a path string or reads `PATHS_*` by name, and `tests/scenarios.mjs` only sets `letterIndex`.

### How the schemes were read
- **LW** = Little Wandle capital and lowercase rhymes, full text extracted (S19 school copy). Verified for all 52 letters.
- **HWT** = 2008 HWT charts (S7). For capitals, the chart text gives only the stroke types *in order* (for example T "Big line, Little line"). The lowercase cues are garbled but readable for d, i, j and q. The HWT sample workbook confirms F as "BIG LINE + LITTLE LINE + LITTLE LINE" and E built big line first.
- **ZB** = Zaner-Bloser Practice Masters samples (S21, plus the K and grade 2 samples). Only a, A, c, d, D, e, E, f, F, O have step text. A full ZB list for G I M N T Y was **not reached** (tesd.net PDF 404, schoolinsites 400, Wisconsin verbal-path PDF DNS failure).
- **Neu** = Neuhaus continuous-stroke print, lowercase only (S20, full list, but it leaves out d).
- **lp** = letterpaths print data (C2), as a cross-check only. It is not a school scheme.

### Per-letter table (app line, what it draws, what each scheme says, class)
| Letter | App (index.html line) | LW | HWT | ZB | Neu / lp | Class |
|---|---|---|---|---|---|---|
| E | 491: one stroke top bar R-to-L from top right, down, bottom bar; then middle bar | "From the top, down, back to the top. Across, back", then middle, then bottom | Big line first, then 3 little lines | "Pull down straight. Lift. Slide right" x3 | lp: stem first, bars L-to-R | **Bug** (all 4 start with the stem at top left) |
| F | 492: top bar R-to-L from top right, down; middle bar | "From the top, down, back to the top. Across, back", middle | Big line, little, little | "Pull down straight. Lift. Slide right..." | lp: stem first | **Bug** |
| G | 493: C curve, up, bar R-to-L, one stroke | curl, "carry on up, then straight down. Lift up and across" (adds a spur; bar direction unstated) | Big curve, little line, little line (no direction) | not reached | lp: bar L-to-R; dynamilis (third-party US manuscript): bar to the left; a Wisconsin verbal path (snippet only) says "slide in" | **Style.** US sources pull the bar inward (R-to-L, as the app does); LW and lp go L-to-R |
| I | 495: top bar, stem, bottom bar (serifs, bars first) | "From the top to the bottom and stop" (plain) | Big line, little line, little line (stem first) | not reached | lp: stem first, then 2 bars | **Bug in order** (stem first in every scheme). Serifs or no serifs is a style choice |
| J | 496: down and hook, no bar | down, curl left, no bar | Big line, Turn, Little line (top bar) | J listed among ZB slide-line letters (has a bar) | lp: hook then top bar | Style (bar or no bar). The app matches LW |
| K | 497: stem; arm from middle UP to top right; leg | "down, up to the middle. Diagonally up, back and diagonally down" | Big, little, little | not reached | Neu "Down, slant in, out" (lowercase); lp: arm in from top right | Style (arm direction: LW = app; HWT, Neu, lp go in from the top right) |
| M | 499: one stroke from bottom left UP | "From the top, down, back to the top. Diagonally down, diagonally up. Straight down" | 4 Big lines (direction not in text) | not reached | **lp starts at the bottom, like the app** | **Bug for print** (LW explicit; HWT's capitals start at the top). The one dissenter is lp, whose print is derived from continuous cursive |
| N | 500: from bottom left UP, diagonal down, up | "From the top, down, back to the top. Diagonally down, then straight up" | 3 Big lines | not reached | **lp starts at the bottom** | **Bug for print** (first stroke only; same caveat as M) |
| T | 506: bar first, then stem | "down and stop. Lift up and from the left, make a line across the top" | Big line, Little line (stem first) | not reached | lp: stem first, then bar | **Bug** |
| Y | 511: left arm down, right arm UP (one V stroke), then stem | left arm to middle; space; "From the top diagonally left to the middle"; down | Little line, Big line (right arm drawn down from top right) | not reached | lp: 2 strokes, both down from the top | **Bug** (no scheme draws the right arm upward) |
| A B R | 487/488/504 | fewer lifts | HWT 3 strokes, same as the app | ZB A same as the app | - | False alarm (lifts only) |
| V W | 508/509 | same as the app | HWT big lines (lifted) | - | - | False alarm (lifts only) |
| d | 520: STEM first, then bowl | "Round the duck's body, up to its head and down" | "Magic c, up like a helicopter, back down" | "Circle back all the way around; push up straight. Pull down straight." | lp: bowl first (Neu leaves d out) | **Bug** |
| i | 525: DOT first, then stem | "Down ... then draw a dot" | "Dots for you!" after the down stroke | - | Neu "Down, dot"; lp: stroke then dot mark | **Bug** |
| j | 526: DOT first | "All the way down ... Dot on its head" | dot last | - | Neu "Down, hook, dot"; lp: dot last | **Bug** |
| q | 533: STEM first, then bowl | "Round the queen's face, up ..., down" | Magic c first | - | Neu "Around, up, down"; lp: bowl then down | **Bug** |
| u | 537: down, curve, UP, ends at top right (no last down) | "Down and around ..., stop at the top and down to the bottom" | down, turn, up, down (garbled but readable) | - | Neu "Down, curve up, down" | **Bug** (missing the final down stroke) |
| y | 541: left arm down, right arm UP, lift, separate tail from the bottom of the V | curly u-shape: "Down and round the yo-yo, then follow the string" | two slide-downs | - | Neu "Slant right, slant left"; lp: one stroke from top left | **Bug** (no scheme lifts at the bottom of the V or draws the right arm upward). Straight or curly is a style choice |
| b k m n p r h | 518-534: arch or bowl restarts partway up the stem | one continuous stroke | HWT retraces ("dive down, swim up and over") | ZB "push up" retrace | - | False alarm (the lift replaces a retrace). k's arm direction is a style choice, as for K |
| all others | - | same | same | same where read | - | No difference |

**Every scheme read says these are wrong (fix regardless of style):** E, F, I (order), T, Y, d, i, j, q, u, y, plus M and N for any print style (only lp, a cursive-derived source, starts them at the bottom). That is 13 letters.
**Differ only between schemes (style):** G bar direction and LW's spur, I serifs, J bar, K and k arm direction, y straight or curly, lift counts on A B R V W b h k m n p r.
**False alarms in the note:** G as a "bug". The note's claim that tests and mutants pin the path data.

Fix notes from the code. `markCoverageLine` (1077-1117) takes start and heading from each `M` sub-path, so a fix is only path text. For u, add a separate last stroke `M80,28 L80,82`: a retrace inside one sub-path would put two runs of samples on the same line. For y, use `M15,28 L50,68 M85,28 L50,68 L36,90 Q26,97 15,97`. For i and j, put the dot sub-path last.

**Evidence kept:** S19 https://files.schudio.com/brookfields-primary-school/files/documents/classes/little-wandle-handwriting-formation.reception.pdf ; S7 https://iblog.dearbornschools.org/philpor/wp-content/uploads/sites/12/2010/09/Letter-Formation-Charts.pdf ; S21 https://www.zaner-bloser.com/sites/default/files/image/samples/HW_1_NA_PM_WM.pdf ; https://www.zaner-bloser.com/sites/default/files/image/samples/HW_K_NA_PM_WM.pdf ; S20 https://education.wm.edu/centers/ttac/documents/webinars/languageinstructionsupportdocs/Lesson%207/manuscriptlowercaseletterstokeformationchart.pdf ; https://www.exodusbooks.com/Samples/Hwt/26100sample.pdf ; https://github.com/RobinL/letterpaths (print data folder) ; https://dynamilis.pages.dev/handwriting/manuscript/g (third party, G only).
**What held / broke:** The per-letter observations of the app are exact; every path was re-read. G breaks, because the US sources pull the bar inward as the app does. M and N are slightly weaker than "every scheme": HWT's text gives stroke types without directions, ZB was not reached, and lp disagrees. The note's "u ENDS going up" and "y V then separate tail" are confirmed.
**Pages re-opened:** LW sheet, HWT chart, ZB grade 1, K and grade 2 samples, Neuhaus, HWT sample workbook, letterpaths. **Did not open:** tesd.net ZB stroke PDF (404), schoolinsites ZB PDF (400), Wisconsin verbal-path PDF (DNS), legacyd7.lwtears.com Print pack (connection refused), sonlight HWT teacher PDF (404), rcsdk12 HWT workbook (404). D'Nealian per-letter: not reached.

## C2. Second handwriting style as a parent choice; letterpaths

**Verdict: weakened.** Demand for matching the school's style is real, but it mostly comes from one review set reused across notes. D'Nealian is a full new letter set. A UK print option shrinks to about three letters once C1 lands. letterpaths can be used under its licence but is not a drop-in "school-correct" source.
**Status here:** missing (no style setting; `getPathStr` at 823 picks only between UC and LC).
**Value:** 2 for UK print after C1, 1 for D'Nealian. **Size:** S for a UK variant (I plain, G with spur and L-to-R bar, curly y; J already matches LW). L for D'Nealian (slanted, 52 new paths, no per-letter source reached). M for importing from letterpaths (converter script plus review of each letter).

**letterpaths facts (repo and data opened):**
- MIT licence. Created 2026-04-03, last commit 2026-11-16, 8 stars, no releases. Repo 31.5 MB, but each glyph is one JSON file of about 2-5 KB.
- Data: `packages/letterpaths/src/data/bezier/print/` has all 52 print glyphs (`A-upper-print-bezier.json` ... `z-lower-print-bezier.json`). `entry-high/` and `entry-low/` hold 26 lowercase cursive glyphs each.
- Format: schemaVersion 2.0, with `guides` (xHeight, baseline, sidebearings) and an ordered `strokes` array. Each stroke has a `kind` (stroke or mark, the mark being i and j dots) and cubic Bezier `curves` (p0-p3) in about a 1000-unit space with y down. It is convertible to the app's 0-100 SVG `C` paths: `buildStrokes` (900-927) samples any SVG path.
- The README says print and pre-cursive are derived from the cursive data by filtering segments, and it names no national scheme.
- Its print order agrees with LW on E F I T Y d i j q (stem first, dots last, bowl first), but it starts M and N at the bottom. So it is a useful reference, not an authority.

**Demand:** LetterSchool reviewers praise style options 10 of 50 (leavers-wishers F6). The same RSS set is counted in letterschool F10 and makers-dead F2, so this is one source, not three. Writing Wizard 16 fonts and iTrace 3 styles show competitors ship it. OT and teacher reviewers complain when stroke order differs from their programme (4 reviews, access F14). letterschool.com today names only ZB, HWT and D'Nealian ("drawn in the style of"); the 2021 praise for "uk style and Australian style" was not re-checked, because the RSS feed returned no entries today. Wikipedia corrects the note's F12: D'Nealian print is slanted 85 degrees, but the "monkey tails" are added in a later step. It is still a new path set because of the slant.
**Evidence kept:** https://github.com/RobinL/letterpaths ; https://en.wikipedia.org/wiki/D%27Nealian ; https://www.letterschool.com/ ; S19 (LW).
**Pages re-opened:** letterpaths (page, API, data files), Wikipedia D'Nealian, letterschool.com. **Did not open:** LetterSchool App Store RSS (answered with an empty feed, so treat it as not reached).

## C3. Left-hand option (crossbars pulled right to left, hand-side layout, no mirroring)

**Verdict: weakened.** "Pull crossbars from the right" is real practice advice, but the primary evidence is thinner than the note says. HWT's own print chart covers **t only** ("Directions for crossing t: Left-handed / Right-handed"). The D'Nealian left-hand charts are a blogger's charts (This Reading Mama), not the publisher's, and name only A, E, F ("several different letters"). The full list A E F G H I J T f t comes from one COTA-written blog (growinghandsonkids). Demand is small: single digits.
**Status here:** missing. In Lines mode, `markCoverageLine` (1077-1117) only advances "heading the stroke's way" (the `ahead` check), so a left-hander who crosses t (`M28,32 L68,32`, line 536) from the right gets no credit. Blocks mode has no direction rule. Controls sit in full-width top and bottom bars (markup 412-445), not at a side. The model is the tracing surface itself, so "keep the model out from under the hand" barely applies; only the start dot and guide arrow could be covered.
**Value:** 1. **Size:** S once C1 lands (a second path string for about 10 crossbar letters, chosen in `getPathStr`; one saved pref in `loadPrefs`/`savePrefs` 688-708; one test).

**Counts (demand):** LetterSchool 3 of 50 reviews raise left-handedness (leavers-wishers F7). Writing Wizard: 5 reviews praise its left-hand mode, including a 2018 review "hard to find left handed writing apps" (voice-letterschool-wizard F8). 0 of 112 reviews complain (access F10). StartDOT: 1 request (r2-strictness). Mumsnet 2022 thread re-opened: of 25 replies visible (54 in all), 3 say left-handers form letters differently, 2 explicitly and 2 implicitly say same formation. That is mixed, and one reply describes changed starting points, which goes beyond crossbars. Competitors ship the setting (Writing Wizard, iTrace, Little Writer pro, Cursive Writing Wizard), but nobody documents what it changes (note F1 holds).
**No mirroring:** holds. No source opened recommends mirrored letters. The clockwise-o view stays snippet-only.
**Evidence kept:** S7 HWT chart (t crossing, primary) ; S8 https://thisreadingmama.com/dnealian-handwriting-charts-free/ ; S9 https://growinghandsonkids.com/best-tips-help-left-handed-children-write-better.html ; S19r2 https://www.mumsnet.com/talk/primary/4636934-teaching-left-handed-children-to-write .
**Pages re-opened:** HWT chart, This Reading Mama, growinghandsonkids, Mumsnet 2022. **Did not open:** none attempted beyond these. The HWT left-hand guide, Sassoon and Surrey pages stay not reached, as in the note.


# Check B: recovery, tolerance, watch-it-first, write-from-memory

Checker, Opus 5.5, 2026-12-05. About 35 tool calls. I tried to knock each item down: I re-opened the
cited pages, and read the code through docs/DOC-MAP.md (index.html line numbers as of commit f96be71).
Reddit could not be re-checked: api.pullpush.io returned "rate limit exceeded" and reddit.com refuses the
fetch tool. The App Store RSS feeds came back empty today, so the review counts in
voice-letterschool-wizard.md could not be recounted.

## C4. Forgiving recovery: recover per stroke, not the whole letter

**Verdict: weakened.** Restarts do frustrate children, but less often than the notes say. Letter
Tracer also does not do what the item assumes. A stray never resets anything mid-letter. The only
wipe comes at the end: once the letter is complete, ink accuracy under 70% wipes the whole letter.

**Status here: partly.** Nothing resets mid-letter. The end-of-letter whole-letter wipe exists, and
there is no per-stroke recovery.
**Value: 2.** **Size: M.** Per-stroke ink tallies are needed so that only the failing stroke is
reset, or the off-letter ink is cleared, instead of calling `renderLetter()`.

**What the code does today**
- Lines mode, wrong start: `markCoverageLine` (index.html 1077-1117) only begins a stroke near its
  first point (`if (s.frontier < 0 && !near(s.pts[0])) break;`, line 1101). A wrong start or a jump into
  the middle does nothing. Nothing resets, and the child gets no feedback beyond the ink.
- Lines mode, stray or backwards: the frontier only moves forward (`ahead`, lines 1095-1099), so
  progress already made is never lost. Ink off the letter counts as `inkOff`. Ink near any stroke counts
  as on the letter, even ink drawn in the wrong order (return at line 1116).
- Blocks mode, stray: `markCoverageBlock` (1119-1147) only adds covered buckets. A stray adds `inkOff`
  and takes nothing away.
- The only reset is at the end. `endDraw` (1204-1209) calls `tryAgain()` when the letter is complete
  and `accuracy() < ACCURACY_MIN`. ACCURACY_MIN is 0.70 (line 473). `accuracy` (1168-1171) is the
  on-letter share of all ink. `tryAgain` (1304-1311) shows "Stay on the line!", "Almost! Try again" or
  "Follow the dots!", then `renderLetter()` with keepInk false, which empties `inkLog` and rebuilds every
  stroke (853-874). That is a whole-letter restart.
- The gap worth fixing: `inkOff` only grows. An early scribble off the letter can doom the letter, yet
  the child finds out only after finishing every stroke, and then loses all of it. This app's version of
  "back to square one" is the end-of-letter wipe, not a stray mid-letter.

**What broke or held**
- voice-letterschool-wizard.md F5's "20 reviews" comes from one keyword bucket, "tracing too strict /
  restarts / hard for child" (13 LetterSchool, 7 Writing Wizard; Detail table). It is not 20 restart
  reviews. The quotes that are given do describe restarts. Read F5 as "up to 20, some of them restarts".
- The LetterSchool App Store reviews page, re-opened, shows 10 reviews. One (2020) says the B tracing
  "snaps back to starting point" and the reviewer doubts a 4-year-old would cope. That holds, but it is
  1 of 10.
- The idea that restarting is universally disliked breaks. Writing Wizard 3.0 (2023-02-02, not 3.0.2 /
  Sep 2023 as makers-dead.md says) offers three off-path behaviours, and "Back to the Start of the
  Letter" is one of them. The maker treats a restart as a valid choice for some children. The
  LetterSchool study (Butler 2019) also describes a restart: on misdirection, students "would be
  directed to begin again".
- Per-stroke or step-back recovery exists, but the evidence for it is thin. iTrace "erases incorrect
  tracing back to the previous step" (Common Sense, confirmed). The claim that Little Writer resets only
  the stroke rests on an unopened search snippet: its listing only says the "EASY setting is more
  forgiving". The teacher comment that LetterSchool resets to the start of the stroke is on Reddit and
  could not be reached.
- Praise for strict start and direction holds without Reddit. An iTrace teacher review (2019-06)
  praises the self-correcting stroke order. A LetterSchool review (2018-02) praises learning the order.
  The complaints that apps are too lax (voice-other-apps.md F6) are a separate source. StartDOT's "not
  as error sensitive" (2013) is one reviewer.
- No study compares restart against step-back. r2 F15's gap stands.

**Evidence kept**
- https://apps.apple.com/us/app/letterschool-learn-to-write/id481067676?see-all=reviews
- https://apps.apple.com/us/app/writing-wizard-handwriting/id1305242235 (version notes 3.0, 3.0.1, 3.0.2)
- https://www.commonsensemedia.org/app-reviews/itrace-handwriting-for-kids
- https://journal.alt.ac.uk/index.php/rlt/article/view/2135/2517 (method paragraph)
- https://apps.apple.com/us/app/itrace-handwriting-practice/id645416621 (2019 teacher review)

**Pages re-opened:** LetterSchool App Store reviews, Writing Wizard listing, iTrace listing, Common
Sense iTrace, the Butler 2019 EPUB, the Little Writer listing, StartDOT reviews. **Not reached:** both
pullpush Reddit queries (rate limited), the reddit.com teacher comment (blocked), and the App Store RSS
for LetterSchool and Writing Wizard (empty today).

## C5. Tolerance setting (forgiving / normal), stroke order stays strict

**Verdict: weakened.** Many makers ship a strictness setting, but few users ask for one. The best
example, Wet-Dry-Try, shows that a setting did not end the complaints.

**Status here: partly.** No tolerance setting exists. The only lever is letter size: `hitRadius`
(828-831) is DETECT_SHARE 0.09 of the letter's size, between 12 and 25 CSS px, so a bigger size step
gives more reach until the 25 px cap. ACCURACY_MIN (0.70) and STROKE_DONE (0.85) are fixed, and prefs
(`loadPrefs` 688-699) hold no level.
**Value: 2.** **Size: S to M.** One saved pref that scales the DETECT_* reach and ACCURACY_MIN, plus a
control. The README tuning table is pinned to the constants, so the README and tests have to change too.

**What broke or held**
- Wet-Dry-Try, re-opened: the 3.0.3 notes (2020-12-17) do add three sensitivity levels for personal
  mode and an easier classroom default. But the complaints are dated 2021-07 and 2021-10, after that
  change. One says the app will not approve letters "after multiple tries" even on the easiest setting.
  An OT calls it "more picky". makers-dead.md F4 says the setting came "after reviewers said...", and
  the dates show the reverse. The setting did not cure the false rejections. The lesson is to get
  detection right first: a dial does not fix a detector that is too picky.
- Writing Wizard's off-path options are confirmed (3.0, 2023-02). They choose what happens after a
  stray, not how wide the path is. That is a recovery setting (C4), not a tolerance setting.
- "iTrace users ask for adjustable tolerance" rests on one teacher review (2019-06), who wants "some
  control over how much they have to stay within the letter". It is a single review and asks to make
  the app harder, not more forgiving. No iTrace version note adds tolerance. Its 3.0.3 "Large Letters
  mode" is the size lever, which this app already has.
- hanzi-writer, confirmed in its docs: `leniency` (float, default 1.0, lower is stricter),
  `showHintAfterMisses` (default 3), `markStrokeCorrectAfterMisses`, and `acceptBackwardsStrokes`
  (default false, so order and direction stay strict while leniency varies). This supports splitting
  strict order from loose drift. It is library design, not user demand.
- Little Writer has EASY/MED/HARD, with EASY "more forgiving" (listing; last update 2017-05).
- Pattern: maker practice is a pattern (Wet-Dry-Try, Writing Wizard, Little Writer, hanzi-writer, ABC
  Kids "accuracy settings"). User requests are single or some.

**Evidence kept**
- https://apps.apple.com/us/app/wet-dry-try-handwriting/id1527186072
- https://apps.apple.com/us/app/writing-wizard-handwriting/id1305242235
- https://apps.apple.com/us/app/itrace-handwriting-practice/id645416621
- https://hanziwriter.org/docs.html
- https://apps.apple.com/app/little-writer-tracing-app-trace-letters-numbers/id635143885

**Pages re-opened:** all five above. **Not reached:** none.

## C6. Watch-it-first: animated pen in stroke order, before tracing and after a wrong start or pause

**Verdict: weakened.** Leading apps and teaching practice use it, and one small qualitative study
liked a demo after an error. No user asks for it, and the one outcome study of an app that has it found
no handwriting gain.

**Status here: partly.** `drawLineGuide` (929-962) shows every stroke dashed and the current stroke
brighter and bolder. `placeStartHintAt` (1348-1364) adds a pulsing start dot, numbered when the letter
has more than one stroke. `drawDirectionArrow` (964-985) adds a static arrowhead about 30% along the
current stroke. Nothing moves along the path, there is no demo, and a wrong start gets no feedback
(see C4). The only animations are CSS: the start-dot pulse, the message pop-in and the confetti. All of
them stop under prefers-reduced-motion (398-405).
**Value: 2.** **Size: M.** Animate a pen dot along `strokes[i].pts` with requestAnimationFrame, skip
it under reduced motion, and make it skippable. A trigger after a wrong start or a pause also needs a
new detector, because today a wrong start is silent.

**What broke or held**
- That makers use it holds. Common Sense says iTrace kids "watch the hand trace the letter" before
  tracing. The Butler study says LetterSchool students "would watch an illustrated representation"
  first. Writing Wizard 2.0 / 2.0.1 (2020) added "New animation to show the tracing" with an auto-repeat
  option.
- Demo after an error: Energetic Alpha (Frontiers 2018, re-opened) added a trace hint after children
  struggled with error feedback. Study 2 found it "provided a much better user experience". The study
  is qualitative (10 children, then 14, plus 3 teachers), the effect was not measured, and the authors
  say the results do not generalise. One LetterSchool parent (2018-12) praises "helpful animations"
  when the child goes off track. Both are single sources.
- Outcome evidence breaks the claim. In Butler 2019 (125 kindergartners, not randomised by child) the
  LetterSchool group, with watch, trace and write steps, showed no significant gain over worksheets on
  any handwriting measure. Only manual dexterity improved. The demo cannot be shown to help.
- Risk holds. Common Sense says LetterSchool's animations "could be a little distracting for some
  early learners", so draw the demo as a plain pen or dot, not a character.
- Users: no review re-opened asks for a demo. r2 F6's asks are from Reddit, which could not be reached.

**Evidence kept**
- https://www.commonsensemedia.org/app-reviews/itrace-handwriting-for-kids
- https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.02277/full
- https://journal.alt.ac.uk/index.php/rlt/article/view/2135/2517
- https://www.commonsensemedia.org/app-reviews/letterschool
- https://apps.apple.com/us/app/writing-wizard-handwriting/id1305242235

**Pages re-opened:** Common Sense iTrace, Frontiers (first 100k characters), the Butler EPUB, Common
Sense LetterSchool, Writing Wizard listing, LetterSchool reviews. **Not reached:** the Reddit sources
behind r2 F6 and F10 (rate limited).

## C7. Optional write-from-memory step after tracing

**Verdict: weakened.** The 2025 trial is weaker than reported. It also tests copying from a visible
model on paper, not writing from memory after tracing. No user asks for the step.

**Status here: missing.** No mode hides the guide. A memory mode could reuse Lines judging, because
`markCoverageLine` scores against `strokes` whether or not the dashes are drawn. It would draw only
the start dot, with a flag in `drawLineGuide` to skip the dashes and arrow. Without a visible path,
the 12-25 px reach will feel strict, so it ties in with C5.
**Value: 1.** **Size: M.**

**What broke or held**
- Ibaibarriaga, Acha and Perea 2025 (JECP 253, 106195; the authors' PDF was opened). 50 children of
  mean age 5.4, 13 copying and 13 tracing, 3 days, nine unfamiliar Georgian and Armenian letters,
  pencil and paper. Copying beat tracing clearly only on letter naming (99.1% vs 85.5%). Elsewhere the
  gaps were "numerical", and the paper itself speaks of "the absence of differences between
  hand-copying and tracing on most tasks". r2 F11's "most on writing from dictation" follows the press
  write-up, not the paper. The paper's dictation gap is between handwriting and typing. The copying
  group also had the model printed on the page, so this was not recall. The main result is that both
  handwriting groups beat typing.
- In Butler 2019, the LetterSchool package with its final write step gave no handwriting gain over
  worksheets (see C6).
- Users: r2 F12 holds by absence. The only ask is one Writing Wizard review (2019) for "a quiz for the
  words without the tracing", which is about words.
- What holds: the trace, then copy, then write-from-memory ladder is standard teaching practice (HWT,
  OT handouts), and LetterSchool has the step. That supports an optional step, but not a high value.

**Evidence kept**
- https://www.uv.es/mperea/HandwritingJECP.pdf (lines on letter naming and on "absence of differences")
- https://www.psypost.org/new-study-shows-handwriting-boosts-early-reading-skills-more-than-typing/
- https://journal.alt.ac.uk/index.php/rlt/article/view/2135/2517

**Pages re-opened:** the PsyPost write-up, the authors' PDF of the paper, the Butler EPUB.
**Not reached:** the HWT/OT handout (handyhandouts) was not re-opened, and the Reddit
r/OccupationalTherapy thread was rate limited.


# Check C: items C8-C12
Checker, Opus 5.5, 2026-12-05. About 40 tool calls. Method: findings and sources read from the notes, at
least two cited pages re-opened per item, code read through docs/DOC-MAP.md. The App Store RSS feed served one
page (Writing Wizard, 50 reviews) and then returned empty feeds, so I recounted from justuseapp mirrors and
store listings instead.

## C8. Trace your own name or word

- **Verdict:** confirmed. The counts hold, and they show praise for a feature that already exists elsewhere,
  not requests. The name is a teaching goal, not a request in app reviews.
- **Status here:** missing. Only `ALPHABET` (index.html 470) and `PATHS_UC` / `PATHS_LC` (486-543) exist.
  Prefs keep only theme, case, mode, size, stars and letter (`loadPrefs` 688-699, `savePrefs` 701-708).
- **Value:** 2
- **Size:** M (a parent text box in an overlay, limited to A-Z and a-z, then stepping through letters with
  mixed case, kept in localStorage, plus tests)
- **Evidence kept:**
  - https://www.justuseapp.com/en/app/1305242235/writing-wizard-learn-to-write/reviews
  - https://www.justuseapp.com/en/app/1143818023/trace-letters-sight-words/reviews
  - https://www.justuseapp.com/en/app/1112482869/abc-kids-tracing-phonics/reviews
  - https://www.mumsnet.com/talk/parenting/4944403-how-old-were-your-children-when-they-could-write-their-name
- **What broke or held:**
  - Held: Writing Wizard mirror, 27 reviews: 5 praise its own-word lists ("add word lists of our own"),
    0 clear asks and 0 mentions of a name. Trace Letters mirror, 23 reviews: 3 praise sight words or custom
    words, 0 asks. ABC Kids mirror: 1 explicit ask ("option to add personalized lists of words").
  - Held: this matches r2-after-az F2 (about 5 asks, 0 asks for the name) and voice-letterschool-wizard F8
    (40 mentions, 33 of them Writing Wizard, mostly praise).
  - Held: Mumsnet 2023 thread. 17 replies give an age for writing the first name (mostly 3 to 4). None
    mentions an app or tracing.
  - Weakened: round one called this the "strongest ask". It is the strongest content signal, but the signal
    is praise for Writing Wizard's custom lists, not unmet demand.
  - Not a single loud voice: the signal comes from two apps' reviews plus the forum threads.
  - Writing Wizard pairs the feature with a parent voice recording. Do not copy that part (a voice recording
    is personal data; access-input-sound F13).
- **Pages re-opened:** the 3 justuseapp mirrors and the Mumsnet thread above. App Store RSS for LetterSchool,
  ABC Kids and Trace Letters returned empty feeds (counted as not reached).

## C9. Optional spoken letter name, visible remembered mute, started from a touch

- **Verdict:** weakened. The design rules hold (start from a touch, mute, pair with a visual) and the facts
  about recorded clips hold. Two Web Speech facts are overstated for English, and the demand is thin.
- **Status here:** missing. index.html has no speech or Audio code (grep finds no `speechSynthesis` and no
  `Audio`). The CSP (index.html line 6, `default-src 'none'`) would block `media-src` for clips loaded from a
  URL. Base64 `data:` clips would need a `media-src data:` entry and a CSP update.
- **Value:** 2
- **Size:** M with speechSynthesis (button, pref, call from the touch handler, cancel and onerror handling,
  tests). L with recorded clips (sourcing, licence, transcoding, inlining about 270 KB).
- **Evidence kept:**
  - https://readium.org/speech/docs/WebSpeech.html
  - https://developer.apple.com/forums/thread/764438
  - https://bugs.webkit.org/show_bug.cgi?id=223473
  - https://groups.google.com/a/chromium.org/g/blink-dev/c/WsnBm53M4Pc
  - https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService
  - https://apps.apple.com/us/app/id583678381
  - https://www.commonsensemedia.org/app-reviews/itrace-handwriting-for-kids
  - https://github.com/gcompris/GCompris-voices (en/alphabet/README)
  - https://github.com/glmaljkovich/lettertracer
- **What broke or held:**
  - Held: Chrome desktop's 19 Google voices "require online access". Android voices vary by maker, device
    and version. Edge on Android "returns an empty list of voices". The Readium page dates only some of its
    data (April 2024).
  - Broke (iOS): the iOS 18 forum thread is about two Spanish voices that disappeared. It is not about
    English. Readium says iOS exposes the same preloaded voices as macOS but not downloadable ones. So the
    English letter names on iOS are not shown to be at risk. No fix is reported for the Spanish loss.
  - Broke (Chrome): only the Google voices need the network. Chrome on Windows and macOS also lists the
    system's local voices. Pick a voice with `localService === true` (MDN: a remote voice may add latency,
    bandwidth or cost).
  - Privacy clash with C12: a remote voice sends the text to the vendor's server. Use local voices only, or
    word the C12 line to allow for it.
  - Held: the touch rule. WebKit bug 223473 (fixed 2021-03) says iOS "always requires a gesture". Chrome
    deprecated `speak()` without user activation in M70 for removal in M71 (2018-09). That page does not say
    whether the removal shipped.
  - Demand is thin but consistent:
    - iTrace 2017 review: "would be awesome if it would say the letter". Common Sense now says iTrace speaks
      letter names, so that ask was met later.
    - Common Sense wants iTrace to add letter SOUNDS, not names.
    - ABC Kids mirror: 1 praise for verbal encouragement, 9 sound complaints (5 sound not working, 3 fixed
      with the silent switch, 1 "ba" for b).
    - So when an app has sound, the complaints are about it failing, not about it existing. 0 reviews asked
      for a mute on that page.
  - Held (clips):
    - Go repo: 26 letter mp3s totalling 200,189 bytes; repo licence GPL-3.0.
    - GCompris English a-z: 26 Ogg files, 217,944 bytes, each credited "Julia Wycherley 2011 / GPL"; digits
      0-9 are present too.
    - Commons U.S. letters category: 34 files.
    - The Ogg files need transcoding for older Safari (r2-build-oss F10; not rechecked).
  - Held (phonics): my own search found no CC0, public-domain or CC BY / BY-SA phonics set. The nearest is
    the Western Cape portal, which search results list as CC BY-NC-ND (page returned 403, not reached), plus
    paid packs.
  - Clips are the better route only for quality. Every free set found is GPL or share-alike, the same
    licence question as C10. Recording your own voice avoids it.
- **Pages re-opened:** Readium, the Apple forum thread, the WebKit bug, blink-dev, MDN localService, the iTrace
  App Store page, Common Sense on iTrace and on Alphabet Tracing, the GCompris repo, licence and README, the Go
  repo tree through the API, the Commons API, and the ABC Kids mirror. Not opened: the Western Cape portal
  (403).

## C10. Numbers 0-9 as a separate set

- **Verdict:** confirmed as a low-pull parity item. Requests are near zero, and the KanjiVG licence is CC
  BY-SA 3.0 as stated. Share-alike binds the adapted digit data. Whether it binds the whole page is unclear,
  and it can be avoided.
- **Status here:** missing. No digit paths: `ALPHABET` (470) and `PATHS_UC` / `PATHS_LC` (486-543) are
  letters only.
- **Value:** 1
- **Size:** M (draw 10 paths on the 0-100 grid, a set switch, picker and prefs changes, balance and scenario
  rules, tests)
- **Evidence kept:**
  - https://raw.githubusercontent.com/KanjiVG/kanjivg/master/COPYING
  - https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/00035.svg
  - https://creativecommons.org/faq/
  - https://www.justuseapp.com/en/app/1305242235/writing-wizard-learn-to-write/reviews
  - https://www.justuseapp.com/en/app/1143818023/trace-letters-sight-words/reviews
- **What broke or held:**
  - Held: demand. Writing Wizard mirror 0 clear asks (1 ambiguous "letters numbers shapes and words"). Trace
    Letters 1 passing mention. ABC Kids mirror 0 asks. voice-letterschool-wizard F12 says numbers come up
    mostly as locked free-tier content. This agrees with r2-after-az F1 (26 of 828 mention numbers, 1 asks).
  - Held: KanjiVG.
    - COPYING is the CC BY-SA 3.0 legal code. The 00035.svg header says "Attribution-Share Alike 3.0" and
      asks you to distribute under the same or a similar licence.
    - The repo has 1,421 stars, last push 2026-11-28.
    - The digit 5 has the bowl stroke first, then the top bar, as the note says. The data uses KanjiVG's own
      coordinate box, not 0-100.
  - Licence reach:
    - Under 3.0 a "Collection" must include the work "in its entirety in unmodified form". Rescaled digit
      paths inside the script are an Adaptation, so that data block would have to be CC BY-SA with credit.
    - The CC FAQ says SA does not extend to a whole collection or to independent parts. Whether one script
      file holding BY-SA data counts as one adaptation is not settled there. The FAQ recommends against CC
      licences for software.
    - The repo has no licence of its own (no LICENSE file; README has none).
    - Safe route: draw the digits by hand and take only the stroke ORDER from school practice. CC licences
      apply only where copyright exists, and an order is not expression.
- **Pages re-opened:** KanjiVG COPYING, 00035.svg and the repo API, the CC FAQ (both halves), and 2 justuseapp
  mirrors. The App Store RSS recount was not reached (empty feeds).

## C11. Per-letter star / done grid in the letter picker

- **Verdict:** weakened. The demand is praise for progress history in paid apps, not asks. No forum asks
  for it. Keep it only as a cheap extra, never as a parent view.
- **Status here:** missing. Only a running total exists: `totalStars` (659) is saved in prefs (696, 705).
  The bar shows 1-5 stars cycling (`syncControls` 792-795). The picker marks only the current letter
  (`openGrid` 1412-1421, `buildLetterGrid` 1401-1410).
- **Value:** 1
- **Size:** M (a per-case, per-mode done record in prefs with validation, marks in the picker, a reset,
  tests; possibly S without the reset)
- **Evidence kept:**
  - https://www.justuseapp.com/en/app/1305242235/writing-wizard-learn-to-write/reviews
  - https://www.justuseapp.com/en/app/1112482869/abc-kids-tracing-phonics/reviews
  - https://apps.apple.com/app/wet-dry-try-handwriting/id1527186072
  - https://apps.apple.com/us/app/id583678381
- **What broke or held:**
  - Held: Writing Wizard mirror, 2 of 27 praise progress history ("keeps tabs on the progress history"),
    0 ask. iTrace 2022 review praises that it "keeps a record". ABC Kids mirror 0 asks. This matches
    voice-letterschool-wizard F11 (17 mentions), voice-other-apps F10 (0.7%) and r2-reddit-forums F10 (none).
  - Broke: voice-other-apps F10 cites Wet-Dry-Try's reports as praised and as costing $3.99-$11.99 more. The
    listing today names no reports. Its only purchase is a "3 Student Pack" at $5.99, and the 4 reviews
    shown do not mention reports. Changed since, or it was a misread.
  - It is a pattern across apps that show progress, but it is always a mention, never a demand.
- **Pages re-opened:** 2 justuseapp mirrors, the Wet-Dry-Try listing and the iTrace listing.

## C12. Plain on-page line: free, no ads, nothing to buy, no account, nothing leaves the device

- **Verdict:** confirmed. "Free, no ads" is the top praise for the free leader (ABC Kids), though not across
  the paid leaders. The app's claim is true as built, with two wording caveats.
- **Status here:** partly. The product already behaves this way. The line is on neither the page nor the
  README.
- **Value:** 2
- **Size:** S (one line of markup and CSS, plus a test that the page makes no request besides itself)
- **Evidence kept:**
  - https://www.justuseapp.com/en/app/1112482869/abc-kids-tracing-phonics/reviews
  - https://apps.apple.com/us/app/abc-kids-tracing-phonics/id1112482869
  - https://apps.apple.com/us/app/id583678381
  - https://metacrystal.com/letter-tracer.html (live copy fetched and compared)
- **What broke or held:**
  - Held:
    - ABC Kids mirror: 11 of 27 reviews praise free, no ads or no purchases ("full version is free, not just
      one or two letters"). The note had 8 of 27.
    - ABC Kids App Store: 3 of the 4 reviews shown mention free or no ads. The listing says it is "free from
      in-app purchases and third party advertisements" and shows "Data Not Collected" (4.5 from about 36K
      ratings).
    - iTrace 2024 review praises no data collection and no ads.
    - These are independent sources, not one vendor.
  - Limit: for LetterSchool and Writing Wizard, "no ads" is rare in praise (voice-letterschool-wizard F15).
    The point that carries across the genre is "the whole thing is free", not "no ads".
  - Held (code):
    - index.html line 6 CSP: `default-src 'none'`, script by hash only, `img-src 'self' data:`,
      `form-action 'none'`. No `connect-src`, so fetch, XHR, beacons and sockets are blocked.
    - grep finds no fetch, XHR or external URL apart from the SVG namespace string.
    - Storage is only localStorage (`loadPrefs` 688-699, `savePrefs` 701-708).
    - The live page (HTTP 200, 51,240 bytes) is byte-identical to the repo's index.html once CRLF is ignored.
  - Caveats:
    - Loading the page is itself a request to metacrystal.com, so the server logs the visit. The browser may
      also ask for /favicon.ico, which `img-src 'self'` allows.
    - With no service worker, "works offline" holds only for a saved copy.
    - Word it as "nothing you do here is sent anywhere".
    - If C9 uses a remote speech voice, the line is no longer true.
    - tests/smoke.spec.mjs checks for CSP violations, but no test asserts zero outbound requests.
- **Pages re-opened:** the ABC Kids mirror and App Store listing, the iTrace listing, and the live page
  (curl). The Google Play bulk count (257 of 1,881) was not redone, because the scraper is a download I did
  not run.


# Check D: C13-C15 and the do-not-build list (D1-D13)

Checker, Opus, 2026-12-05. About 45 tool calls. Pages re-opened: 27. App Store review RSS feeds
(itunes.apple.com/.../customerreviews) for LetterSchool 481067676 and 435476174, Writing Wizard 1305242235
and ABC Kids 1112482869 came back empty today (0 entries, curl and WebFetch both), so counts that rest only on
those feeds (voice-letterschool-wizard F1, F2, F14; makers-dead F3) could not be re-counted. Google Play
pages did not render through WebFetch. Code read through docs/DOC-MAP.md ranges only.

---

## C13. Printable sheet of the current letter or name from the same paths

- **Verdict:** weakened
- **Status here:** missing (no `@media print` rule in `style` 6-404, no print control in `body` 409-467)
- **Value:** 1
- **Size:** M (print stylesheet plus an SVG built from `PATHS_UC`/`PATHS_LC` with dasharray, start dots and
  numbers; a name sheet adds layout of several letters)
- **Evidence kept:** https://www.letterschool.com/worksheets (free maker: names, words, sentences, start
  dots and arrows); https://github.com/domsson/tracedletters (CC0, static per-letter PDFs, no generator);
  https://hn.algolia.com/api/v1/items/43902921 (one parent built a line-tracing sheet generator);
  r2-after-az.md F4, F5, F11.
- **What broke or held:** Held: the supply side is real (LetterSchool's free maker, Writing Wizard and iTrace
  ship worksheets) and the build is cheap-ish because the paths already exist. Broke: no user asks for it.
  r2-after-az F4 found 7 of 828 reviews mention worksheets, all praise, none a request; F5 says free no-sign-up
  makers already exist; the HN generator is one person and is about pre-writing lines, not letters. It is a
  convenience, not a gap. If built, keep it to a print view of the current letter (one page), so it does not
  become "worksheets only" (r2-after-az C2).
- **Pages re-opened:** letterschool.com/worksheets (opened; does not say whether sign-up is needed),
  github.com/domsson/tracedletters (opened; no date shown), hn.algolia item 43902921 (opened).

## C14. Teaching-order option (L F E H T I first, diagonals last) alongside A-Z

- **Verdict:** weakened
- **Status here:** missing. `buildLetterGrid` (1401-1410) lays the picker out from `ALPHABET` (470);
  `prevLetter`/`nextLetter` (1376-1377) step and wrap in A-Z order.
- **Value:** 1
- **Size:** S for capitals (a second index order and a picker toggle saved in prefs); M if lowercase families
  and arrow stepping by family are added and tested.
- **Evidence kept:** https://theottoolbox.com/handwriting-without-tears-letter-order;
  https://www.theottoolbox.com/letter-formation/;
  https://www.commonsensemedia.org/app-reviews/handwriting-without-tears-wet-dry-try-suite-for-capitals-numbers-lowercase;
  craft-handwriting.md F5; r2-after-az.md F9.
- **What broke or held:** Held: two OT Toolbox pages and the HWT app (via Common Sense, which says letters can be
  ordered "HWT Order" or alphabetical) all start capitals with L F E H T I and end with diagonals. Broke: (a) it
  is one blog plus one vendor, not independent teachers; (b) the HWT page itself cites no study for the order
  and admits some children do fine alphabetically; (c) the two orders disagree after the first six (HWT: U C O
  Q G S J D P B R then K A N M V W X Y Z; OT Toolbox: D B P U J, then C O G Q S, then R A K M N V W X Y Z), so
  "the" teaching order does not exist; (d) 0 of about 930 reviews ask for it (r2-after-az F9). Cheap option at
  best; pick HWT's capital order and say so.
- **Pages re-opened:** all three above opened.

## C15. Pen-only toggle: ignore finger touches when a stylus is used

- **Verdict:** weakened
- **Status here:** partly. Input is Touch Events plus mouse, not Pointer Events: `init` (718-760) adds
  `touchstart/touchmove/touchend/touchcancel` and `mousedown/mousemove/mouseup`; there is no `pointerdown` and no
  `pointerType` or `touchType` anywhere in the file. `onTouchStart` (1244-1262) takes the FIRST touch and
  follows it by `identifier` (`touchId`, `findTouch`, 1180-1186); later touches are ignored. So today a pen is
  treated exactly like a finger: on iPad Safari the Apple Pencil arrives as a Touch, and whichever lands first
  (pen or palm) owns the stroke. If the palm lands first, the pen draws nothing until the palm lifts. On
  Chrome/Windows a pen that arrives as mouse events can be cut off by a palm, because `mousemove` returns early
  once `touchId !== null` and a palm `touchstart` starts its own stroke (my reading of the code, not tested on a
  device).
- **Value:** 1
- **Size:** S on iPad (check `t.touchType === 'stylus'` in `onTouchStart`; MDN compat data says `touchType` is
  supported only in Safari on iOS, from 10; Chrome and Firefox: no). M for all platforms (move input to Pointer
  Events and filter on `pointerType === 'pen'`, then re-run the touch and palm tests).
- **Evidence kept:** https://apps.apple.com/us/app/writing-wizard-handwriting/id1305242235 (review 2022-08-05
  asks to disable touch "in favor of the pen only"; developer shipped "only allow the Apple pencil" in 2.8,
  2022-10-13); https://kidsot.substack.com/p/hand-righter (OT authors: palm rejection is "typically the
  sticking point with therapy apps"); https://developer.mozilla.org/en-US/docs/Web/API/Touch/touchType and
  mdn/browser-compat-data api/Touch.json; access-input-sound.md F9; leavers-wishers.md F11.
- **What broke or held:** Held: the need is real for a stylus user whose palm rests on the glass, and a
  maker shipped it after one request. Broke: the user ask is one review (2022) in one app; leavers F11 and
  access F9 cite the same review. Most of the app's users are 3-6 and finger-first (see D11). Also a correction
  to the notes: makers-dead.md dates "pencil-only input" to 3.0 (2023-02) and "disable failure sound" to 2.6;
  the listing today shows pencil-only in 2.8 (2022-10-13) and the failure-sound switch in 2.5 (2021-05-08).
  The C15 wording "pointerType" assumes Pointer Events, which this app does not use.
- **Pages re-opened:** Writing Wizard US listing (opened), kidsot substack (opened), MDN touchType (opened; compat
  table empty in page text, taken from browser-compat-data JSON instead).

---

## Do-not-build list

### D1. Paywalls, subscriptions, partial free tier, locked letters, restore-purchase flows
- **Verdict:** confirmed
- **Evidence:** LetterSchool listing today: 7-day trial auto-charges, no cancellation in a period, a 2019 review
  of a trial that became a non-refundable yearly plan, and restore bugs still being fixed in 3.0.4/3.0.5 (2026);
  Wet-Dry-Try review 2021-10-29: had to re-purchase, letters "locked and need to be unlocked and go in order";
  Writing Wizard IAP $2.49/month to $9.99 lifetime; ABC Kids (free, whole) praised for it in 10 of 27 justuseapp
  reviews and in App Store reviews 2018, 2020, 2025. Independent apps, still true in 2026. Repo: no purchase code;
  CSP `default-src 'none'` (line 6) blocks any network.
- Re-opened: apps.apple.com LetterSchool id481067676, Wet-Dry-Try id1527186072, Writing Wizard id1305242235,
  ABC Kids id1112482869, justuseapp ABC Kids reviews. The ~124 of 369 count (voice-letterschool F1) not
  re-countable (feeds empty).

### D2. Accounts, sign-in, sync, emailed reports
- **Verdict:** confirmed
- **Evidence:** Common Sense: Khan Kids needs a confirmed parent email and child profiles "with name, avatar, and
  age"; Duolingo ABC requires the child's name and asks for an email. Account failures sit inside the money
  complaints (D1). Demand for a parent view is low (r2-reddit-forums F10: 0 asks; voice-letterschool F11: 17
  mentions), so nothing pulls the other way. Repo: localStorage only (`loadPrefs` 688-699), no network (CSP).
- Re-opened: CSM Khan Academy Kids, CSM Duolingo ABC. Weak spot: "emailed reports" are seen only as an opt-in
  email, not as a complaint.

### D3. Ads, cross-promotion, promo or "our story" videos
- **Verdict:** confirmed for ads; weakened for cross-promotion and videos
- **Evidence:** "No ads" is the most repeated praise (10 of 27 ABC Kids reviews; App Store reviews). The "our
  story" video is ONE review (ABC Kids, 2023-10-26: child taps it "over and over" and stopped tracing). The
  Duolingo cross-promotion claim rests on unstar.app only (adjacent-apps F10, one publisher); Common Sense's
  Duolingo ABC review does not mention it. Keep the rule (it costs nothing) but cite it as single-source.
- Re-opened: ABC Kids listing, justuseapp ABC Kids, CSM Duolingo ABC.

### D4. Phonics SOUNDS through text-to-speech (added schwa, "buh")
- **Verdict:** confirmed (the complaint); the TTS part is inference
- **Evidence:** Independent sources on added vowels: Common Sense on Preschoolers ABC Playground ("puh"); ABC
  Tracing (Dave and Ava) review 2019-09-29 ("/s/, not /suh/"); an ABC Kids teacher review ("ta" for t). All of
  those apps use recorded audio, so the schwa problem exists even with humans; TTS reading a lone letter gives
  its NAME, and access-input-sound F3 says no source tested isolated phonemes through TTS. So: never TTS for
  sounds is sound reasoning; any sounds must be clean recordings (r2-build-oss F9: no open phonics recordings).
  Repo: no audio at all (no `speechSynthesis`, `Audio` or `AudioContext` in index.html).
- Re-opened: CSM preschoolers-abc-playground-pro, apps.apple.com id1280283742, justuseapp ABC Kids.

### D5. Voice input or any recording
- **Verdict:** confirmed for the child's voice and voice input; weakened for "any recording"
- **Evidence:** FTC COPPA FAQ F.6: a child's voice audio is personal information "in and of themselves" and needs
  parental consent; Common Sense notes Khan Kids activities need microphone access (adjacent F6: a parent
  disliked a sudden record prompt). But FAQ F.5 says data that stays on the device and is never sent is not
  "collected", and Writing Wizard's parent-recorded sounds and words are among its most praised features
  (voice-letterschool notes: 33 of 40 custom-word mentions). A parent recording letter sounds kept on-device is
  legal and wanted; it is a bigger build (MediaRecorder, IndexedDB, a mic prompt), not a forbidden one.
  Browser speech recognition is out: in Chrome it sends audio to a server.
- Re-opened: FTC COPPA FAQ (first 100,000 of 141,756 characters), CSM Khan Kids.

### D6. A math "grown-up gate"
- **Verdict:** confirmed (nothing to guard), evidence count not re-checked
- **Evidence:** The 12 negatives (voice-letterschool F14) come from Play and RSS reviews that did not open today.
  A search found only one anecdotal "too hard" quote (unstar.app). The rule holds anyway: gates exist to guard
  purchases and outbound links, and this app has neither (CSP line 6; no links in `body` 409-467). If a link
  or reset-stars button is ever added, use a long-press, not arithmetic.
- Re-opened: none of the cited pages (Play not rendered, feeds empty). Not reached: Writing Wizard Google Play.

### D7. Mini-games or videos that bury tracing
- **Verdict:** weakened
- **Evidence:** Real as a vendor drift: ABC Kids' version history is almost all new modes (puzzle, trampoline,
  bubble, sorting, car parking, aeroplane, scale, Apr-Nov 2026). But no visible review complains about the
  games, and ABC Kids is the traffic leader with them. The user evidence is one video review (D3) and Common
  Sense saying LetterSchool's animations "could be a little distracting". Keep as a design rule (scribble-paying
  rewards are the real risk, r2-reddit-forums C7), not as a user-voiced complaint.
- Re-opened: ABC Kids listing, CSM LetterSchool.

### D8. A forced linear path or levels the child must unlock
- **Verdict:** confirmed
- **Evidence:** Common Sense on Duolingo ABC: "kids can't choose where to start on that path" and must finish
  each game to unlock the next; Wet-Dry-Try review 2021-10-29: letters locked in order, could not jump to a
  trouble letter. Two independent apps. Repo already avoids it: `pickLetter` (1393-1398) opens any letter.
- Re-opened: CSM Duolingo ABC, Wet-Dry-Try listing.

### D9. Changing a letter's shape between versions without telling parents
- **Verdict:** weakened
- **Evidence:** makers-dead F3 rests on two LetterSchool Block reviews (2020, 2022) that I could not re-open (feed
  empty), and letterschool F10 reads the same complaint as an unexpected STYLE (slant, diagonal start), not a
  change between versions. What does hold: parents want letters to match school (LetterSchool Block review
  2018-12-25 praises a font that "matches up with what she's learning"; leavers-wishers F6 pattern).
  **Tension with C1 and how to do it safely:** a stroke-order fix (for example `d` and `q`, where
  r2-lefthand-style's table has this app drawing the stem first while Zaner-Bloser and HWT draw the bowl first)
  is exactly this kind of change, but it moves toward what schools teach, which is what parents ask for. Do it
  as: one batch, not drip changes; a dated line in the README and on the page's footer ("d and q now start with
  the round part, as most schools teach"); a one-time dismissible note on the first load after the change,
  keyed by a version number in the `lettertracer:v1` prefs; and no change to letters that already match the
  school sources. The tests that pin stroke counts and the balance run (tools/balance.mjs) must pass after.
- Re-opened: LetterSchool Block listing (no shape-change complaints visible; 0 RSS entries).

### D10. A loud buzzer or failure sound
- **Verdict:** confirmed
- **Evidence:** Energetic Alpha study (Frontiers 2018, 14 children, 5 aged 4-6): children called the
  game-show buzzer "upsetting and distracting noise" and preferred a lower tone. Writing Wizard shipped "a new
  setting to disable the failure sound" (2.5, 2021-05-08), a maker acting on it. Small study plus one vendor,
  but they agree and the rule is free. Repo: no sound; the failure path is the gentle message in `tryAgain`
  (1304-1311).
- Re-opened: Frontiers fpsyg.2018.02277, Writing Wizard listing.

### D11. Requiring or defaulting to a stylus
- **Verdict:** confirmed
- **Evidence:** Kirkorian et al. 2019 (73 children 2-5): codable drawings 66% finger, 61% marker, 59% stylus,
  no quality difference; it cites Patchan and Puranik 2016 for finger helping preschoolers learn letters. The
  pro-stylus side (NHA handwriting page: use "a stylus instead of a finger") cites no study and is about grip
  for older children. Repo: any touch or mouse draws (`init` 718-760); keep it that way. C15, if built, must be
  an opt-in toggle, off by default.
- Re-opened: PMC7069367, nha-handwriting.org.uk apps page.

### D12. A mode with no feedback where scribbling wins
- **Verdict:** confirmed
- **Evidence:** Common Sense on Alphabet Tracing: nothing tells the child whether a letter was traced right, and
  drawing anywhere "takes away from the tool's purpose"; r2-after-az F11 ("Only sheets. That's it."); r2-reddit-
  forums F2 (lenient apps called colouring-in, 4 of 12 threads). Repo already blocks it: `accuracy` (1168-1171)
  and `endDraw` (1204-1209) send a complete but inaccurate letter to `tryAgain`; `ACCURACY_MIN` 0.70 (473).
- Re-opened: CSM alphabet-tracing.

### D13. A native app wrapper instead of the one web file
- **Verdict:** confirmed
- **Evidence:** TidBITS 2017: Apple deletes apps not updated in years and 32-bit apps stopped at iOS 11; Speech
  with Milo's maker: "The last iOS update took them down"; makers-dead F10 adds store lookups of vanished
  apps. Platform upkeep, not reviews, killed small makers' apps. Counterweight, not a reversal: the one tracing
  postmortem (makers-dead F11) says the failure was reaching people, which a store listing helps with; a PWA
  manifest (web-market C) would add files beyond the one HTML file, so it is a separate decision.
- Re-opened: tidbits.com 2017-07-17, omazingkidsllc.com good-apps-disappearing.

---

## Not reached
- itunes.apple.com RSS customer reviews for ids 481067676, 435476174, 1305242235, 1112482869: 0 entries today
  (wanted: re-count of money complaints, grown-up gate and shape-change reviews).
- play.google.com Writing Wizard (com.lescapadou.tracingfree): page text did not render (wanted: child-lock
  complaints).
- FTC COPPA FAQ characters 100,000-141,756 not read (not needed for F.5/F.6).


