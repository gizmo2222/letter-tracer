# Round two: left-hand mode and handwriting style
Sonnet 5.5, 2026-12-05. About 45 pages opened (about 14 returned nothing usable), 14 searches. Round-one files read: Findings/Candidates of craft-handwriting, leavers-wishers, voice-letterschool-wizard. The app's own stroke data (`PATHS_UC`, `PATHS_LC`, index.html lines 486-545) was read to compare against.

Method line (endpoints): old.reddit.com refused (WebFetch policy block); api.pullpush.io answered but ignored the query (returned unrelated posts); `apps.apple.com/.../id...?see-all=reviews` ANSWERED but shows only about 10 reviews per app (Writing Wizard: 1 left-hand mention; iTrace: 0); itunes RSS and Google Play not retried; Wayback not retried; site:reddit.com search returned no reddit results; appfollow/justuseapp/appagg not tried. Two PDFs (HWT charts, Little Wandle) only opened because WebFetch saved the binary and `pdftotext` read it.

## Findings

F1. Nobody documents what a left-hand mode changes. Writing Wizard's own parent guide only lists "left-handed mode" among settings (S1); iTrace's store page says "Left- and right-handed modes" with no detail (S2); Cursive Writing Wizard lists it, no detail (S3). Strength: pattern (S1, S2, S3, S4). The only descriptions are secondary: Writing Wizard "repositions interface elements and adjusts stroke guides", iTrace "flips demonstration animations" (S5, an affiliate-style roundup, unverified). Do not treat these as facts.

F2. The one concrete app-side fact: Common Sense Media says iTrace has an alternate version of every letter "including one for lefties" (S6, review undated, app last updated 2021-09). So at least one app ships different letter forms, not just a moved button. Which letters differ is not stated. Strength: single (S6).

F3. What the left-hand variants of the big US schemes actually change is the DIRECTION OF HORIZONTAL STROKES, nothing else. Handwriting Without Tears' own lowercase chart has a two-column "Directions for crossing t: Left-handed / Right-handed" and a second "Left-handed? You may cross this way." note (S7, 2008 chart, text extraction garbled, so which second letter and which way is not certain). D'Nealian's free left-handed charts tell the child to "pull their pencil from right to left", naming A, E and F (S8). Strength: some (S7, S8), and OT blogs agree (F4).

F4. OTs and teachers who say anything about stroke direction say: keep the same formation as right-handers, except crossbars are pulled right to left. A: letter-by-letter blog says letters with crossings (A E F G H I J T, f, t) should be crossed from the right and that left-handers' natural reverse crossing "shouldn't be discouraged" (S9, S10); a teacher on a 2015 Mumsnet thread says the only difference is the cross stroke right to left (S11). Strength: pattern (S7, S8, S9, S10, S11; mostly blogs and one forum, no study).

F5. Nobody found recommends mirroring a letter, reversing a circle, or starting a letter elsewhere. One teaching-site writer says left-handers should form "o" counterclockwise like everyone else (S12, snippet only, page returned 403). The opposite view appears in snippets only: some left-handers find anticlockwise strokes hard and may draw o clockwise (Sassoon pupil sheet, Victorian school guide; both unopened, S13, S14). Round-one Scholastic (counterclockwise circles) stands. Strength: some for "same circles" (S12 plus round one); the clockwise-o view is single and unverified.

F6. What left-handers need from a SCREEN, as far as sources say, is about the hand covering the model, not about stroke rules. OT Toolbox: put copy models on the RIGHT of the page so the left hand does not cover them, hold the pencil higher so the line stays visible (S15). Mumsnet: double-spaced lines so the hand does not cover the text (S11). A Writing Wizard reviewer (2024-01) thanked the developer for left-hand mode while looking for a way to teach a left-handed child to form letters without segmenting (S16). Strength: some (S11, S15; S16 single).

F7. HWT says its student books are "lefty-friendly" and a vertical cursive style works for both hands (S17, search snippet only; the guide page itself did not open). No source says a tracing app must treat left-handers differently for print circles or verticals. Strength: single, snippet.

F8. The app's own data already has two quirks that matter here (S18, read from index.html). E draws its top bar right to left, then down, then the bottom bar in ONE stroke; F starts at the top-right going left; G's last bar is drawn right to left; T draws the bar first. No scheme read here teaches those (F10). They are accidentally left-hand-like and wrong for right-handers.

F9. Verified against Little Wandle (S19, a full lowercase + capital sheet) and a US print chart (S20), plus ZB samples (S21): the app's i and j draw the dot FIRST. Every source puts the dot last. Strength: pattern (S19, S20, S7). Cheapest fix on this page.

F10. The app's d and q draw the stem first, then the bowl. Little Wandle, Zaner-Bloser and HWT all draw the bowl first (round, up, down), as the app already does for a (S19, S21, S7). Strength: pattern.

F11. Style differences between schemes are mostly NOT start points. Count in the table below: against Little Wandle (the only scheme with a complete verified sheet) the app differs in start point, order, direction or shape on 14 of 52 letters (E F G I M N T Y, d i j q u y). Another 10 differ only in lifts (A B K R, b k m n p r). The other 28 are the same. Strength: single scheme fully verified (S19); ZB and HWT verified only for a handful (S20, S21, S7).

F12. D'Nealian is a different problem: it is slanted, continuous-stroke and adds "monkey tails" that lead into cursive (S22). The change is letter SHAPE (slant, lead-in/out tails), not just start order, so it is a new set of 52 paths, not a few edits. No per-letter D'Nealian source opened (publisher charts are images or paid). Strength: some (S22, S23).

F13. UK is the opposite case: no national style, schools pick (round one F9); Little Wandle teaches lowercase from the picture rhymes in a fixed order (s a t p i n m d g o c k e u r h b f l j v w x y z q) (S24, snippet) and capitals separately (S19). Letter-join Print Plus ships alternative forms for f and k (S25); the Reading Framework 2023, via a school policy, says no lead-in strokes in early print (S26, second-hand). For the app's print style, a UK scheme means the same shapes with a few order changes, plus optional lead-in strokes which sources argue against. Strength: some.

F14. Round-one's "mirror the hint / hand rests outside the letter" (voice-letterschool-wizard candidates) is not supported: nobody mirrors letters. What is supported is (a) crossbar direction for A E F G H I J T f t, (b) keeping the hint and start dot out from under the hand, (c) possibly the demo animation's hand. Strength: pattern for (a), some for (b).

## Candidates

- Left-hand option = "cross from the right" for crossbar letters only (A, E, F, G, H, I, J, T, f, t), plus a setting to move the on-screen controls/progress away from the writing hand. Not built. Do NOT mirror letters or reverse circles. (F3, F4, F5, F14). Cost: about 10 letters' paths in a second set (see table), one setting, and a rule in `markCoverageLine`: start point and heading already come from the path data, so the path edit is the feature.
- Fix before any style work: i and j dot-last; d and q bowl-first; T stem-first with bar left to right; E and F stem first then bars left to right; G bar left to right; M and N start at the top going down; u final down-stroke. Not built / bug in the paths. (F8, F9, F10, F11). This is correctness against all verified schemes, and it is where a 4-year-old copying school writing would be taught differently. Tests pin path data (mutants.json, tests/scenarios.mjs) so edits need the doc-map and mutant `find` text updated.
- Style picker (US ball-and-stick = current, UK = Little Wandle order): about 14 letters of order or shape changes against the current paths, if the shapes stay vertical ball-and-stick. Not built, moderate cost. (F11, F13). Do it only if a user in the UK asks; round one says this was asked by LetterSchool reviewers.
- D'Nealian: do NOT build as a toggle; it is a new letter set (slant, tails). Not built. (F12)
- Show the demo hand/animation on the same side as the writing hand if a "watch first" demo is ever built (craft-handwriting candidate). (F2, F14) Not built, depends on that feature.
- Do not add a 'left-hand mode' badge claim until a left-handed child has tried it; sources are blogs and one forum. (F4, F5)

## Detail

### 1. Left-hand mode in the three apps

- Writing Wizard (L'Escapadou): parent guide lists "font, left-handed mode, sounds, colors, game time limit" and nothing more (S1, opened). App Store review 2024-01-24 praises the left-hand mode (S16, opened via see-all). Secondary claim (S5, affiliate style): moves interface elements, adjusts stroke guides, flips demo animations. Unverified.
- iTrace: store page "Left- and right-handed modes", three letter styles (Zaner-Bloser, HWT, D'Nealian) plus cursive and block (S2, opened; round one has pricing). Common Sense Media: each letter has an alternate version "including one for lefties", settings "left- or right-hand preference" (S6). 10 reviews visible on the store page: none mention hand (S2b).
- Cursive Writing Wizard (free and -School, $8.99-9.99): listing names left-handed mode, no description (S3).
- Little Writer (Innovative Mobile Apps, $1.99): "Pro" feature to customise tracing paths for a left-handed child; a 2019 reviewer says other apps have a "leftie mode" and "certain letters are written differently by left handed kids" without saying which (S27).
- "Left handed handwriting" (Touchscreen Learning, $1.99, cursive): "designed specially for left-handed users", no detail; 3 ratings, 1.3 stars (S28).
- Printed D'Nealian packs come in separate right- and left-handed chart versions (S8). HWT's chart has t crossing in two ways (S7).
- Not found: any app or scheme documenting circle direction for lefties.

### 2. What OT and teacher sources say (left-handed children)

- Paper tilt clockwise 30-40 degrees, pencil held higher, models to the right so the hand does not cover them, slant board, seat on the left of desk (S15).
- Grip 2-3 cm from tip; paper edge parallel to writing arm; crossing strokes "reverse" naturally and should not be discouraged (S10). Same article (growinghandsonkids) says pull crossings from the right for A E F G H I J T f t (S9).
- Mumsnet 2015: "the cross stroke is made right to left"; no one named other letters; mirror writing not more common in left-handers (S11).
- BJU Press (snippet, 403): form letters the same as right-handers, o counterclockwise (S12).
- Snippet-only, not opened: Sassoon "letters and joins for left handers" (anticlockwise movements can be hard; some may find o "almost impossible" the usual way round); a Victorian school guide (some left-handers draw o clockwise, f crossed right to left); a London practice (clockwise circles, left-handers find d easier than b) (S13, S14, S29). These are the only circle-direction claims and I did not read them.
- HWT: all student editions "lefty-friendly" (S17 snippet).

Disagreement: crossbar direction has support from a publisher chart, a second publisher's chart, two blogs and a forum, but no study. Circle direction: majority and Scholastic say same as right-handers; minority snippets say clockwise o. I believe "same circles, crossbars from the right" as the safest product rule, flagged as practice wisdom.

### 3. Style comparison method and confidence

Verified fully: Little Wandle (UK), lowercase rhymes and capital rhymes for all 26 (S19). Verified for part: Zaner-Bloser a A c d e E f F (S21, Practice Masters sample, quoted steps like "Circle back all the way around; push up straight. Pull down straight."); Neuhaus continuous-stroke print, all lowercase, given as descriptions such as "Down, up, around" (S20; this is a US dyslexia programme's print, NOT D'Nealian, though the William and Mary page's source search snippet linked it to D'Nealian; do not rely on that); HWT capitals as stroke counts (big line, little line, curve) (S30) and lowercase group names (S31). Not verified: D'Nealian per letter; ZB letters other than those above; Letter-join print.

Starts and directions that all schemes read share with the app (so no table row): C S O and G's C part start at top right/top going counterclockwise; a c e g o s same; L P U X Z H same; h l t same; o v w x z same.

### 4. Per-letter table (app vs the schemes)

"App" = what `PATHS_UC`/`PATHS_LC` draw now. "LW" = Little Wandle (S19). "HWT", "ZB" only where read; "?" = not read, not guessed. "Order/start" means a different start point, direction or stroke order; "lifts" means same movement drawn with a different number of lifts.

Capitals
| Letter | App | LW (UK) | HWT / ZB | Difference |
|---|---|---|---|---|
| A | apex to left foot, apex to right foot, bar left to right (3) | down left, back up, down right as one stroke; lift; across (2) | HWT 3 strokes; ZB slant left, slant right, slide right (3) | lifts (LW only) |
| B | stem, bowl, bowl (3) | down, back to top, round to middle, round to bottom (2) | HWT big line, curve, curve (3) | lifts (LW only) |
| C | from near top right, counterclockwise | from the top, curl left | HWT big C curve | none |
| D | stem, bowl (2) | down, back to top, curve right (2) | HWT line + curve | none |
| E | ONE stroke: top bar right to left, down, bottom bar left to right; then mid bar | down; back to top, across; lift, middle; lift, bottom (4) | HWT 4 strokes; ZB pull down, then three slides right | order/start (large) |
| F | top bar right to left, then down; mid bar | down, back to top, across, back; lift, middle (3) | HWT 3; ZB pull down, slide right, slide right | order/start (large) |
| G | C curve, up, then bar RIGHT to LEFT, one stroke | curl round to the line, on up; lift; across | HWT big curve + 2 little lines | direction of last bar |
| H | down, down, bar left to right | down; space; down; lift, across | HWT 3 | none |
| I | top bar, stem, bottom bar (serifs) | top to bottom and stop (plain, 1 stroke) | HWT stem + 2 bars | shape and order (serifed I) |
| J | down then hook left, no top bar | down, short curl left | HWT line, turn, little line | none vs LW |
| K | stem; arm from middle up-right; leg from middle down-right (3) | down; up to the middle; arm up, back, leg down (continuous after stem) | HWT 3 | lifts (LW only) |
| L | down, across | down and across | same | none |
| M | ONE stroke from bottom-left UP | down, back to top, diagonal down, diagonal up, down (starts at top) | HWT 4 big lines from top | start and direction |
| N | ONE stroke from bottom-left UP, down, up | down, back to top, diagonal down, straight up | HWT 3 | start and direction of first stroke |
| O | top, counterclockwise | from top all round | HWT C curve then keep going | none |
| P | stem, bowl | down, back up, curve right halfway | HWT 2 | none |
| Q | O then tail from inside | o, lift, short diagonal | HWT same | none |
| R | stem, bowl, leg (3) | down, back up, curve to halfway, diagonal leg (2) | HWT 3 | lifts |
| S | top right, counterclockwise | from top, under snake's chin | HWT curve, turn, curve | none |
| T | bar first, then stem | stem first; lift; across from the left | HWT big line, little line (stem first) | order |
| U | down, curve, up | down, curve right, up | HWT same | none |
| V | one stroke down and up | one stroke | HWT 2 lifted | lifts (HWT) |
| W | one zigzag | one zigzag | HWT 4 lifted | lifts (HWT) |
| X | two strokes | two strokes | same | none |
| Y | left arm to centre and up to right as ONE stroke (V shape), then stem | left arm to middle; lift; right arm to middle; straight down | HWT little line, big line | order/shape |
| Z | across, diagonal, across, one stroke | same | HWT 3 | none |

Lowercase
| Letter | App | LW (UK) | Others read | Difference |
|---|---|---|---|---|
| a | bowl counterclockwise from top right, then stem | around the helmet, down | ZB circle back, push up, pull down; HWT magic c | none |
| b | stem; then bowl from mid-stem (2) | down, up and round the tummy (1) | HWT dive down, swim up and over | lifts |
| c | counterclockwise | curl round | ZB circle back | none |
| d | STEM first, then bowl | bowl first, up, down | ZB, HWT magic c: bowl first | order |
| e | bar left to right, then counterclockwise | rhyme: round the eye and down the trunk (bar not mentioned) | ZB slide right, circle back | none vs ZB; LW unclear |
| f | hook down, then bar left to right | down the neck, across the wings (hook unstated) | ZB curve back, pull down, lift, slide right; HWT "tricky start"; Letter-join Print Plus has alt form | none vs ZB; alt forms exist |
| g | bowl, stem, hook | round the face, up, down and curl | HWT magic c | none |
| h | stem, arch | down, up and over | HWT dive letter | none |
| i | DOT first, then stem | down, then dot | Neuhaus down, dot; HWT dot later | order |
| j | DOT first, then stem and hook | all the way down; dot | Neuhaus down, hook, dot | order |
| k | stem, upper arm from mid-stem, leg from arm (3) | down; up and across, back and down (one movement) | Print Plus alt form; HWT from capital K | lifts, alt forms |
| l | down | down | same | none |
| m | stem, hump, hump (3 strokes starting mid-stem) | down, up over, flick (1) | HWT dive, swim over, again | lifts |
| n | stem, hump (2) | down, up and over the net | HWT n one hump | lifts |
| o | counterclockwise from top | around | same | none |
| p | stem down, then bowl from mid-stem | down, up, round the head | HWT dive | lifts |
| q | STEM first, then bowl | round the face, up, down, flick | HWT magic c (taught late) | order |
| r | stem, branch from mid-stem | cloud to ground, up the arch, over | Neuhaus down, up, over | lifts |
| s | from top right | under the chin, round the tail | same | none |
| t | stem, bar left to right | down, then across | HWT: separate left- and right-handed crossing | none (left-hand crossing differs) |
| u | down, curve, up (ENDS going up; no last down) | down, round, up, DOWN, flick | Neuhaus down, curve up, down | missing last stroke |
| v | one stroke | one stroke | same | none |
| w | one zigzag | one zigzag | same | none |
| x | two diagonals | two diagonals | same | none |
| y | V shape then separate tail with hook | u-shape with descender ("yo-yo") | Neuhaus two slants | shape/form |
| z | across, diagonal, across | same | same | none |

Tally against LW (the table is the count): start/order/direction/shape differences on 14 letters (capitals E F G I M N T Y; lowercase d i j q u y); lift-only differences on 10 (A B K R; b k m n p r), plus V and W against HWT only; 28 identical.

### 5. Non-letter findings worth knowing

- Round one F8 (ZB vs D'Nealian): the KU 2011 paper found D'Nealian kindergarteners scored better on missing/extra strokes, distortions and open letters (S32 search snippet, page 403) - contradicts the ERIC 1997 summary used in round one (ball-and-stick easier). Neither opened in full; treat as unresolved. Strength: single each.
- D'Nealian's 85-degree slant and "13 letters change shape between print and cursive" (S22).
- HWT's own capital teaching order (L F E H T I first, diagonals last) is already in round one F5.

## Not reached

- Sassoon "letters and joins for left-handers" pupil PDF (studysites.uk.sagepub.com): DNS failure. Wanted: circle direction and letter list for lefties.
- Surrey County Council "Helping left handed writers": 404 on the path. NHS GGC left-hander sheet: redirected away.
- BJU Press blog, Twinkl left-handed blog, Simply Charlotte Mason ZB vs D'Nealian, KU D'Nealian/Sunform paper: 403 or empty.
- Victorian school letter-formation .docx: opened as binary, unreadable.
- HWT "Left-Handed Handwriting Tips & Guide" page and support entry: not returned. HWT print posters (legacy site): connection refused.
- D'Nealian official stroke videos (Savvas), This Reading Mama D'Nealian charts (images): not readable as text.
- Reddit (old.reddit.com refused; no search hits); Google Play; Wayback; itunes RSS not retried. Little Wandle capital/lowercase sheet came from a school's PDF copy, not the publisher.
- Zaner-Bloser full manuscript formation list: only the sample chapter with a, A, c, d, e, E, f, F.

## Sources

S1 https://lescapadou.com/tracing/Tracing-forParents-EN.html - Writing Wizard parent guide - undated - 2026-12-05
S2 https://apps.apple.com/us/app/itrace-handwriting-practice/id645416621 - iTrace store page; S2b same with ?see-all=reviews - 2026-12-05
S3 https://apps.apple.com/us/app/id1412628587 - Cursive Letters Writing Wizard listing (search snippet; id757843896 -School) - 2026-12-05
S4 https://apps.apple.com/us/app/writing-wizard-handwriting/id1305242235 - Writing Wizard listing (search snippet) - 2026-12-05
S5 https://digikidz-com.pages.dev/best-apps-left-handed-kids - affiliate-style roundup, claims unverified - undated - 2026-12-05
S6 https://www.commonsensemedia.org/app-reviews/itrace-handwriting-for-kids - Common Sense Media review - updated 2021-09-09 - 2026-12-05
S7 https://iblog.dearbornschools.org/philpor/wp-content/uploads/sites/12/2010/09/Letter-Formation-Charts.pdf - HWT lowercase and capital charts, (c) 2008 Jan Olsen, read with pdftotext - 2026-12-05
S8 https://thisreadingmama.com/dnealian-handwriting-charts-free/ - D'Nealian left-handed charts note - undated - 2026-12-05
S9 https://growinghandsonkids.com/best-tips-help-left-handed-children-write-better.html - OT blog - undated - 2026-12-05
S10 https://abcdoes.substack.com/p/handwriting-for-left-handed-children - guest post on left-handed handwriting - undated - 2026-12-05
S11 https://www.mumsnet.com/talk/primary/2336394-Teaching-left-handers-to-write - forum thread - 2015-03-20 - 2026-12-05
S12 https://blog.bjupress.com/blog/2020/10/27/teaching-left-handed-writers/ - search snippet only (403) - 2020-10-27
S13 https://studysites.uk.sagepub.com/sassoon/files/pupilpages/letters and joins for left-handers.pdf - snippet only
S14 https://www.portps.vic.edu.au/uploaded_files/media/letterformation.docx - snippet only
S15 https://www.theottoolbox.com/left-handed-writing-tips/ - OT Toolbox - undated - 2026-12-05
S16 https://apps.apple.com/us/app/writing-wizard-handwriting/id1305242235?see-all=reviews - review dated 2024-01-24 - 2026-12-05
S17 https://www.lwtears.com (node/1040 and support-search) - HWT left-handed teaser, snippet only - 2020-06-30
S18 F:\dev\letter-tracer\index.html lines 486-545 - the app's own paths - read 2026-12-05
S19 https://files.schudio.com/brookfields-primary-school/files/documents/classes/little-wandle-handwriting-formation.reception.pdf - school copy of Little Wandle lowercase and capital rhymes, read with pdftotext; lowercase also via pinewood.notts.sch.uk copy - 2026-12-05
S20 https://education.wm.edu/centers/ttac/documents/webinars/languageinstructionsupportdocs/Lesson%207/manuscriptlowercaseletterstokeformationchart.pdf - Neuhaus continuous-stroke print descriptions, 2012 file - 2026-12-05
S21 https://www.zaner-bloser.com/sites/default/files/image/samples/HW_1_NA_PM_WM.pdf - ZB Practice Masters sample, 2020 - 2026-12-05
S22 https://en.wikipedia.org/wiki/D%27Nealian - D'Nealian overview - 2026-12-05
S23 https://www.savvas.com/dnealian - publisher page via search - 2026-12-05
S24 school pdf via search (handwriting-guidance, Reception order) - snippet only
S25 https://www.letterjoin.co.uk/features.html - Letter-join features - 2026-12-05
S26 school handwriting policy quoting Reading Framework 2023 - via search snippet
S27 https://apps.apple.com/app/little-writer-tracing-app-trace-letters-numbers/id635143885 - Little Writer listing - 2026-12-05
S28 https://apps.apple.com/us/app/id1019144037 - "Left handed handwriting" listing - 2026-12-05
S29 https://ravivpracticelondon.squarespace.com/blog/the-key-to-helping-handwriting-is-to-go-clockwise - snippet only
S30 same file as S7 (capitals) - HWT stroke-type chart
S31 https://theottoolbox.com/handwriting-without-tears-letter-order - HWT groups and order - 2026-12-05
S32 https://kuscholarworks.ku.edu/bitstream/handle/1808/8820/DNealian%20and%20Sunform%20published%202011.pdf - snippet only (403)
