# Letter Tracer research

- **Date:** 2026-12-05
- **Workers:** 15 Sonnet search workers in 2 rounds (10 in round one, 5 in round two), 4 Opus checkers, 1 Opus writer
- **Rounds:** 2
- **Pages opened:** about 390 by the search workers, plus about 70 that the checkers opened again. This is the sum
  of the counts the notes give, and several of those counts are themselves "about", so treat it as approximate.
  On top of that, several thousand store reviews (roughly 7,500, with overlap) were counted by keyword.
- **Before this:** first report, nothing before it.
- **Evidence:** the notes in [research/](research/), the brief in [research/brief.md](research/brief.md), and the
  check record in [research/check.md](research/check.md) (the four checker files joined). Verbatim review quotes
  are kept in the notes. This report paraphrases them and quotes only one.

## Summary

1. The workers covered about 20 comparable apps and sites, several thousand store reviews, about 20 Mumsnet threads and the main school handwriting schemes.
2. People leave tracing apps over money, not over tracing: about a third of LetterSchool and Writing Wizard 1-2 star reviews are about paywalls, trials or lost purchases.
3. ABC Kids is free, whole and ad-free, it leads the store on rating volume, and "free, no ads" is the top praise. Letter Tracer already works that way, but its page does not say so (R6).
4. Teachers and parents who think like OTs praise apps that enforce the start point, direction and order. Letter Tracer already does this.
5. The best single fix: 13 of 52 letters are drawn in an order that no school scheme teaches (E F I M N T Y d i j q u y). The fix is path text only (R1, value 3, size S).
6. The strongest content signal after A-Z is the child's own name or word (R2, confirmed). It shows up as praise for apps that have it, not as loud requests.
7. Children get frustrated when they lose work, not because the app is strict. Here the risk is that the whole letter is wiped at the end when accuracy is below 70% (R4).
8. Makers answer strictness with a setting, but one app's setting did not stop its detector being too picky. Tune the detection first (R5), after watching a child.
9. Sound is liked when it is there and blamed when it breaks, and nobody leaves an app for the lack of it. A spoken letter name with a visible mute is the safe form (R3). Phonics sounds through text-to-speech are not (D4).
10. Numbers, a progress grid, printing, a left-hand option, a teaching order, pen-only input and writing from memory all have low pull (value 1): comparables ship them, but few users ask.
11. The checkers weakened most claims and dropped none. Counts that rested on review feeds that came back empty could not be recounted.
12. Reddit and Google Play pages were never opened. The Play counts come from one scraper run that nobody repeated, and no child has been watched yet.

## Comparables

| Name | Kind | Price | Status | What it does best | Top complaint |
|---|---|---|---|---|---|
| LetterSchool | direct app | free, then $4.99-9.99 a month, $44.99-59.99 a year, $79.99 for everything | active (3.0.5, 2026-11) | a watch, trace, write-from-memory ladder; praised by OTs | trials that auto-charge and failed purchase restores (two releases in a month fixed only that) |
| Writing Wizard (L'Escapadou) | direct app | 5-7 letters free; $2.49 a month, $5.99 all letters, $9.99 lifetime | active | custom word lists, 16 handwriting styles, many settings | free tier stops at a few letters; a paid unlock lost on other devices |
| iTrace | direct app | 3 letters free; $3.99, $4.99 a month, $19.99 lifetime | active (3.0.10, 2026-10) | accepts only correct formation (teachers praise it); left- and right-hand modes | stray labels like "too shaky"; paywall |
| ABC Kids - Tracing & Phonics (RV AppStudios) | direct app | free, no purchases, no ads | active (2026-11-23); 35.5K US ratings at 4.47 | free and whole, collects no data | crashes after updates, sound bugs, drifting into mini-games |
| Wet-Dry-Try (Learning Without Tears) | direct app | free, plus $5.99 for a 3-student pack | last update Dec 2020; 2.4 from 41 ratings | HWT letter order, sensitivity levels | rejects correct letters even on the easiest level; letters locked in order |
| Dexteria Jr. | direct app | not recorded | active; local profiles added 2026-08 | levels, time and accuracy kept on the device | Common Sense says its data gives little help to interpret |
| Little Writer | direct app | free plus a pro tier | stale (last update 2017-05) | EASY / MED / HARD tolerance | no reviews reached |
| Alphabet Tracing and a same-named "Letter Tracer" app | tracing apps | free | listed | - | no feedback, so scribbling passes (Common Sense) |
| Khan Academy Kids | adjacent app | free | active | broad curriculum for ages 2-8 | bugs; needs a parent account |
| Duolingo ABC | adjacent app | free | active | writing the child's own name; guided-then-free tracing (one sponsored source) | forced linear path; cross-promotion (one source) |
| Endless Alphabet (Originator) | adjacent app | $8.99 | active | vocabulary through animated monsters | the price; needs internet and about 1 GB |
| Starfall | web | core free, $35 a year | active | free core with no ads | dated design |
| ABCya | web | free with ads; $9.99 a month or $69.99 a year | active | breadth | moved from free to subscription and lost goodwill |
| artincontext generator, LetterSchool worksheet maker | web print | free, no sign-up | active (2026-11) | name and word sheets with start dots and arrows | paper only, no feedback |
| hanzi-writer, letterpaths | open-source libraries | free (MIT) | active | stroke engine with leniency and miss settings; Latin print stroke data | CJK only; letterpaths follows no school scheme |
| Letter Taps, Speech with Milo, HWT's original apps | dead apps | - | gone | - | died of reach and platform upkeep, not of reviews |

Sources: [tracing-apps](research/tracing-apps.md), [letterschool](research/letterschool.md),
[adjacent-apps](research/adjacent-apps.md), [web-market](research/web-market.md), [makers-dead](research/makers-dead.md),
[r2-build-oss](research/r2-build-oss.md).

## What users say

Counts are keyword tallies checked by reading. Most are upper bounds. "Reviews" means App Store and Google Play
unless a line says otherwise.

1. **Money mechanics drive people away (pattern).** About 124 of 369 negative LetterSchool and Writing Wizard reviews
   are about price, paywalls, billing or purchases that stopped working. About 37 say they paid and were locked out anyway
   (restore failed, or the app was locked on a new device), and 78 complain about a free tier that stops after a few
   letters. In ad-supported rivals, ads are the top cause of 1-star reviews (18 of 223 and 25 of 332 low reviews).
   [voice-letterschool-wizard](research/voice-letterschool-wizard.md), [voice-other-apps](research/voice-other-apps.md),
   [LetterSchool listing](https://apps.apple.com/us/app/letterschool-learn-to-write/id481067676).
2. **"Free and whole" is the praise (pattern).** ABC Kids: 11 of 27 reviews on a mirror site (checker recount), 48 of 141
   on iOS and up to 257 of 1,881 on Play. One review praises that the "full version is free, not just one or two
   letters". [voice-other-apps](research/voice-other-apps.md),
   [ABC Kids reviews](https://www.justuseapp.com/en/app/1112482869/abc-kids-tracing-phonics/reviews).
3. **Enforced formation is wanted (pattern).** 5 of 50 LetterSchool reviews from OTs and teachers praise the enforced
   start and order. 9 of 18 archived Reddit comments that name iTrace say it accepts only correct formation, and 4 of
   them say the child took the app's correction when they would not take a parent's. 4 of 12 Mumsnet threads say the
   same. The opposite complaint (too lax, scribbling passes) appears in 9 of 242 reviews of one app.
   [r2-strictness-recovery](research/r2-strictness-recovery.md), [leavers-wishers](research/leavers-wishers.md),
   [iTrace listing](https://apps.apple.com/us/app/itrace-handwriting-practice/id645416621).
4. **Losing work frustrates (some).** Up to 20 of 1,491 reviews fall in a "too strict, restarts, hard for the child" bucket,
   and the checker found that only some of these are about restarts. On LetterSchool's review page, 1 of 10 says a
   stroke snaps back to the start. Wet-Dry-Try is called picky even on its easiest level.
   [voice-letterschool-wizard](research/voice-letterschool-wizard.md), [check B](research/check.md).
5. **Sound is liked, and breakage is what gets blamed (pattern).** About 31 positive reviews name sound as a reason the
   child stays, against 12 of 1,491 that complain (accent, "zee" for "zed", too loud, no sound). ABC Kids: 9 sound
   complaints on its mirror, 5 of them "not working" (often the silent switch). An added "uh" on phonics sounds: 4 of
   112 reviews, all from teachers or parents who know phonics. Asks for a full mute: 3 of 1,881.
   [access-input-sound](research/access-input-sound.md), [voice-other-apps](research/voice-other-apps.md).
6. **Own words and names (some).** 40 reviews mention own words, names or spelling lists, 33 of them Writing Wizard and
   mostly praise. Round two found 29 of 828 mentions, about 5 explicit asks and none for the name. On forums the name is a
   teaching goal for ages 3-4 (5 threads), not an app request.
   [r2-after-az](research/r2-after-az.md),
   [Writing Wizard reviews](https://www.justuseapp.com/en/app/1305242235/writing-wizard-learn-to-write/reviews).
7. **Match the school's letters (pattern).** 43 reviews mention style (30 of them LetterSchool, asking for UK, South
   Australian and D'Nealian styles). 10 of 50 praise LetterSchool's styles. 8 say some formation is wrong. Teachers on
   4 Mumsnet threads say match the school's script.
   [voice-letterschool-wizard](research/voice-letterschool-wizard.md), [r2-reddit-forums](research/r2-reddit-forums.md).
8. **Breakage (pattern).** ABC Kids' largest low-review class is crashes and freezes (16 of 186), clustered after updates.
   LetterSchool on Play has 40 crash or freeze negatives, many in language packs. About 25 negatives say support
   never replied. [voice-other-apps](research/voice-other-apps.md),
   [voice-letterschool-wizard](research/voice-letterschool-wizard.md).
9. **Paper comes first (pattern).** 6 of 12 Mumsnet threads put paper and tactile play first, and none says an app should
   replace paper. Parents use foam, sand and wipe-clean books, with an app as a supplement.
   [r2-reddit-forums](research/r2-reddit-forums.md),
   [Mumsnet 2019](https://www.mumsnet.com/talk/_chat/3524997-Handwriting-practice-game-that-actually-practices-writing-neatly-slowly).
10. **Small asks.** Left hand: 3 of 50 LetterSchool reviews, 5 that praise Writing Wizard's mode, 4 asks for ABC Kids.
    Stylus-only: 1 review. Progress view: 17 of 1,491 and 14 of 1,881, with no asks on the forums. The grown-up maths gate
    draws 12 negatives (not recounted). [leavers-wishers](research/leavers-wishers.md),
    [voice-other-apps](research/voice-other-apps.md).

## What the makers learned

- **A paywall costs upkeep.** LetterSchool's last two releases (3.0.4 in October and 3.0.5 in November 2026) only fix
  restoring access for subscribers. Wet-Dry-Try buyers had to buy again after a platform change.
  [letterschool](research/letterschool.md)
- **Strictness became a setting, and a setting is not a cure.** Wet-Dry-Try added three sensitivity levels in Dec 2020,
  yet the "rejects correct letters" complaints are dated 2021. Writing Wizard 3.0 (2023-02) offers three off-path
  behaviours, one of them going back to the start of the letter. hanzi-writer splits `leniency` from
  `acceptBackwardsStrokes`, so order stays strict while drift is forgiven. [check B](research/check.md)
- **Style choice is the most copied paid feature.** Writing Wizard added UK, Queensland, German, Swiss, Quebec and
  Scandinavian fonts one at a time between 2021 and 2024. [makers-dead](research/makers-dead.md)
- **After A-Z, makers add custom words** (Writing Wizard, iTrace's 350 words and My Name, LetterSchool's Learn to Spell),
  then worksheets and sight words. [makers-dead](research/makers-dead.md)
- **One review can be enough.** Writing Wizard shipped pencil-only input (2.8, 2022-10) after one request, and an off
  switch for the failure sound (2.5, 2021-05). [check D](research/check.md)
- **The dead died of upkeep and reach.** iOS updates and Apple's removal of stale apps killed small makers' apps. The one
  tracing postmortem (Letter Taps, 2017) says the product was fine and the failure was reaching people. That maker
  recorded the voices himself. [makers-dead](research/makers-dead.md)
- **Makers test with 3-5 children** (their own and a classroom); Originator says that few already shows the main problems.
  [makers-dead](research/makers-dead.md)
- **Free leaders drift.** Almost every recent ABC Kids release adds a mini-game rather than tracing, and it still leads.
  [tracing-apps](research/tracing-apps.md)
- **The demo animation is one known technique.** Three unrelated projects animate each stroke's own path with
  `stroke-dashoffset`, one stroke after another. [r2-build-oss](research/r2-build-oss.md)

## Where this project is already ahead

- **Free and whole, with nothing to buy, no account, no ads and no network.** The CSP is `default-src 'none'` with no
  `connect-src`, and the live page matches the repo byte for byte. This avoids the top complaint class in the genre
  (D1, D2, D3).
- **Any letter, any time.** `pickLetter` opens any letter, which answers the locked-path complaints about Duolingo ABC
  and Wet-Dry-Try (D8).
- **Scribbling never wins.** The accuracy gate (`ACCURACY_MIN` 0.70) is what Common Sense found missing in free tracers
  (D12).
- **Strict start, direction and order in Lines mode**, which is what teachers praise in iTrace and LetterSchool.
- **A gentle failure message with no buzzer and no judgement words** (D10; iTrace is marked down for "too shaky").
- **No mid-letter reset.** A stray never wipes progress while the child is still drawing. Only the end-of-letter check
  can (see R4).
- **Palm and second finger ignored; ink kept across resize and rotation.** Rivals collect reviews for layout breakage
  on new phones (6 reviews across 4 apps).
- **One web file, no store binary.** Nothing for an OS update or a store purge to remove (D13), and no language packs or
  restore flows to crash.

## Ranked features

Ranked by evidence and fit after the check. Value (1-3) and size come from the check files. R16 onward were not
checked: their value and size are the writer's estimates (marked est.), and they rank below the checked rows.
None was dropped. "Who has it" names comparables, not a judgement of quality.

| id | feature | evidence | who has it | status here | value | size | check |
|---|---|---|---|---|---|---|---|
| R1 | Fix stroke order on 13 letters (E F I M N T Y d i j q u y): stem first, dots last, bowl first, u gets its last down stroke | 4 school schemes agree (Little Wandle, HWT, Zaner-Bloser, Neuhaus) plus letterpaths; 4 OT or teacher reviews and 8 formation complaints. [check A](research/check.md), [r2-lefthand-style](research/r2-lefthand-style.md), [Little Wandle sheet](https://files.schudio.com/brookfields-primary-school/files/documents/classes/little-wandle-handwriting-formation.reception.pdf) | every school scheme; LetterSchool, Writing Wizard, iTrace follow schemes | partly (13 letters wrong) | 3 | S | weakened (slightly: G is a style choice, not a bug) |
| R6 | One plain line on the page: free, no ads, nothing to buy, no account, nothing you do here is sent anywhere | 4 independent sources: ABC Kids mirror 11 of 27, its App Store reviews and listing, an iTrace review, Common Sense checklist. [check C](research/check.md), [voice-other-apps](research/voice-other-apps.md), [ABC Kids listing](https://apps.apple.com/us/app/abc-kids-tracing-phonics/id1112482869) | ABC Kids (store text), LetterSchool (marketing) | partly (true as built, not stated) | 2 | S | confirmed |
| R2 | Trace your own name or word: a parent types it once (A-Z, a-z), the child traces letter by letter, kept in localStorage | 3 review sets (Writing Wizard 5 of 27 praise, Trace Letters 3 of 23, ABC Kids 1 ask), 5 Mumsnet threads on the name as a goal, Duolingo ABC. [check C](research/check.md), [r2-after-az](research/r2-after-az.md), [Mumsnet 2023](https://www.mumsnet.com/talk/parenting/4944403-how-old-were-your-children-when-they-could-write-their-name) | Writing Wizard (paid), iTrace (My Name), Duolingo ABC, LetterSchool | missing | 2 | M | confirmed |
| R4 | Per-stroke recovery: an early off-letter scribble should not doom the letter; reset only the failing stroke or clear off-letter ink, not the whole letter | up to 20 reviews in a mixed bucket, 1 of 10 on LetterSchool's page, iTrace's step back, Writing Wizard's three modes. [check B](research/check.md), [r2-strictness-recovery](research/r2-strictness-recovery.md), [Common Sense iTrace](https://www.commonsensemedia.org/app-reviews/itrace-handwriting-for-kids) | iTrace, LetterSchool, Writing Wizard | partly (no mid-letter reset; whole-letter wipe at the end) | 2 | M | weakened |
| R5 | Tolerance setting (forgiving / normal) that scales reach and `ACCURACY_MIN`; stroke order stays strict | 5 makers ship one (Wet-Dry-Try, Writing Wizard, Little Writer, ABC Kids, hanzi-writer); user asks are single. [check B](research/check.md), [makers-dead](research/makers-dead.md), [hanzi-writer docs](https://hanziwriter.org/docs.html) | Wet-Dry-Try, Little Writer, ABC Kids, Writing Wizard | partly (letter size is the only lever) | 2 | S-M | weakened (tune detection first) |
| R3 | Optional spoken letter name, started from a touch, local voices only, with a visible remembered mute | 4 of 112 reviews plus Common Sense; design guides; the browser rules check out (gesture needed, remote voices). [check C](research/check.md), [access-input-sound](research/access-input-sound.md), [MDN localService](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService) | LetterSchool, Writing Wizard, iTrace, ABC Kids, Wet-Dry-Try | missing | 2 | M (speech) / L (recorded clips) | weakened |
| R7 | Watch it first: a pen dot runs along the current stroke before tracing, skippable, off under reduced motion | 3 apps ship it; one small qualitative study liked a demo after an error; no user asks; one outcome study found no handwriting gain. [check B](research/check.md), [r2-build-oss](research/r2-build-oss.md), [Frontiers 2018](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.02277/full) | iTrace, LetterSchool, Writing Wizard | partly (static start dot and arrow) | 2 | M | weakened |
| R12 | Second handwriting style: a UK print variant after R1 (plain I, G with spur, curly y); not D'Nealian | 43 style mentions, mostly from one review set; competitors ship 3-16 styles. [check A](research/check.md), [voice-letterschool-wizard](research/voice-letterschool-wizard.md), [letterpaths](https://github.com/RobinL/letterpaths) | Writing Wizard (16), LetterSchool (3), iTrace (3) | missing | 2 UK / 1 D'Nealian | S UK / L D'Nealian | weakened |
| R8 | Numbers 0-9 as a separate set, digits drawn by hand, order from school practice | supply parity: every comparable has them; 1 of 828 reviews asks. [check C](research/check.md), [r2-after-az](research/r2-after-az.md), [KanjiVG licence](https://raw.githubusercontent.com/KanjiVG/kanjivg/master/COPYING) | all six direct comparables | missing | 1 | M | confirmed (low pull) |
| R10 | Left-hand option: crossbars may be pulled right to left (t certain; A E F G H I J T f per blogs); no mirroring | HWT chart (t only), a blogger's D'Nealian charts, one OT blog; demand in single digits. [check A](research/check.md), [r2-lefthand-style](research/r2-lefthand-style.md), [HWT chart](https://iblog.dearbornschools.org/philpor/wp-content/uploads/sites/12/2010/09/Letter-Formation-Charts.pdf) | Writing Wizard, iTrace, Little Writer pro | missing | 1 | S (after R1) | weakened |
| R13 | Teaching-order option in the picker (HWT capitals: L F E H T I first, diagonals last) | one blog plus one vendor; the orders disagree after six letters; 0 of about 930 reviews ask. [check D](research/check.md), [craft-handwriting](research/craft-handwriting.md), [OT Toolbox](https://theottoolbox.com/handwriting-without-tears-letter-order) | Wet-Dry-Try (HWT order) | missing | 1 | S | weakened |
| R9 | Per-letter star or done marks in the letter picker (no parent view) | praise for progress history in paid apps (2 of 27, an iTrace review); no forum asks. [check C](research/check.md), [makers-dead](research/makers-dead.md) | Writing Wizard, iTrace, LetterSchool, Dexteria Jr. | missing (running total only) | 1 | M | weakened |
| R11 | Print view of the current letter as a dotted SVG with start dots and numbers | 7 of 828 mention worksheets, all praise; free makers exist. [check D](research/check.md), [r2-build-oss](research/r2-build-oss.md), [LetterSchool worksheets](https://www.letterschool.com/worksheets) | Writing Wizard, iTrace, LetterSchool (web), artincontext | missing | 1 | M | weakened |
| R15 | Pen-only toggle, off by default (iPad: `touchType === 'stylus'`) | one 2022 review that the maker acted on; OTs name palm rejection. [check D](research/check.md), [access-input-sound](research/access-input-sound.md), [Writing Wizard listing](https://apps.apple.com/us/app/writing-wizard-handwriting/id1305242235) | Writing Wizard (2.8) | partly (first touch wins; palm ignored after) | 1 | S iPad / M all | weakened |
| R14 | Optional write-from-memory step: only the start dot shows, judged as in Lines mode | standard teaching ladder; the 2025 trial is weaker than reported and is not about recall; no user asks. [check B](research/check.md), [craft-handwriting](research/craft-handwriting.md), [Ibaibarriaga 2025](https://www.uv.es/mperea/HandwritingJECP.pdf) | LetterSchool, Writing Wizard (hide letter), Little Writer HARD | missing | 1 | M | weakened |
| R16 | Shapes and pre-writing lines warm-up (lines, circle, cross, square, triangle) with the same stroke engine | Scholastic order, 3 of 50 LetterSchool reviews, 1 of 828 asks. [r2-after-az](research/r2-after-az.md), [leavers-wishers](research/leavers-wishers.md) | Writing Wizard, LetterSchool, HWT | missing | 1 est. | M est. | not checked |
| R17 | Parent-adjustable rewards and animation, and a soft tone (never a buzzer) if sound comes | Writing Wizard parent controls praised; Energetic Alpha study; Writing Wizard's failure-sound switch. [voice-letterschool-wizard](research/voice-letterschool-wizard.md), [craft-handwriting](research/craft-handwriting.md) | Writing Wizard | partly (confetti respects reduced motion) | 1 est. | S est. | not checked |
| R18 | Guide that fades: hide the dashes after clean strokes, bring them back after a miss | LetterSchool's documented design (2019 study), Little Writer HARD. [r2-strictness-recovery](research/r2-strictness-recovery.md) | LetterSchool, Little Writer | missing | 1 est. | M est. | not checked |
| R19 | Install to home screen and offline (PWA manifest and service worker) | no measured demand; adds files beyond the one HTML file. [web-market](research/web-market.md), [check D](research/check.md) D13 | most store apps (as native) | missing | 1 est. | M est. | not checked |
| R20 | Whiteboard or teacher mode: big letter, controls hidden, step with arrows | 2 teacher tools offer it. [web-market](research/web-market.md) | Writing Time Online, LWT | partly (size and arrows) | 1 est. | S est. | not checked |
| R21 | Recorded phonics sounds in Nick's own voice (no open set exists; text-to-speech is unsafe) | no CC0 or CC BY phonics set found; schwa complaints. [r2-build-oss](research/r2-build-oss.md), [check D](research/check.md) D4 | LetterSchool, Writing Wizard, ABC Kids | missing | 1 est. | L est. | not checked |
| R22 | A "bridge to paper" note for parents on the page | 6 of 12 forum threads, UK OT guide. [r2-reddit-forums](research/r2-reddit-forums.md), [leavers-wishers](research/leavers-wishers.md) | NHA OT guide (advice) | missing | 1 est. | S est. | not checked |

Build notes from the checks: for R1, `u` needs a separate last stroke (`M80,28 L80,82`), and the i and j dot sub-paths
go last. No test or mutant pins the path data, contrary to the round-two note. Run `node tools/csp-hash.mjs --fix`, the
suite and a balance run afterwards. For R3, a remote voice would make the R6 line untrue. For R5, the README tuning table
is pinned to the constants.

## Do not build

All 13 items were confirmed or weakened, and none was dropped.

| id | Do not build | Check | Evidence |
|---|---|---|---|
| D1 | Paywalls, subscriptions, a partial free tier, locked letters, restore-purchase flows | confirmed | LetterSchool trials that auto-charge and restore fixes still shipping in 2026; Wet-Dry-Try re-purchase and locked letters; ABC Kids praised for being whole (10 of 27 reviews) |
| D2 | Accounts, sign-in, sync, emailed reports | confirmed | Khan Kids and Duolingo ABC ask for a child's name and a parent email; account failures sit inside the money complaints; low demand for a parent view |
| D3 | Ads; cross-promotion and promo or "our story" videos | confirmed for ads; weakened for the rest | "no ads" is the most repeated praise; the video complaint is one review, the cross-promotion claim one source |
| D4 | Phonics sounds through text-to-speech | confirmed (the TTS part is inference) | added-vowel complaints in 3 independent apps, all using recordings; text-to-speech reads a lone letter as its name |
| D5 | Voice input or recording the child | confirmed for the child's voice; weakened for "any recording" | FTC COPPA FAQ: a child's voice is personal information; data kept only on the device is not "collected", so a parent recording kept locally would be legal |
| D6 | A maths "grown-up gate" | confirmed (nothing to guard); count not rechecked | gates guard purchases and links, and this app has neither; if a reset or link is ever added, use a long press |
| D7 | Mini-games or videos that bury tracing | weakened | a vendor drift (ABC Kids) more than a user complaint; keep it as a design rule against rewards that pay for scribbling |
| D8 | A forced linear path or levels to unlock | confirmed | Duolingo ABC and Wet-Dry-Try, two independent apps; already avoided |
| D9 | Changing letter shapes without telling parents | weakened | rests on two reviews that could not be re-opened; parents do want letters to match school (see the open question on R1) |
| D10 | A loud buzzer or failure sound | confirmed | Energetic Alpha study (children found it upsetting) plus Writing Wizard's switch to turn it off |
| D11 | Requiring or defaulting to a stylus | confirmed | Kirkorian 2019 (73 children aged 2-5): no quality difference; finger helped preschoolers in Patchan and Puranik 2016 |
| D12 | A mode with no feedback where scribbling wins | confirmed | Common Sense on Alphabet Tracing; lenient apps called colouring-in on 4 of 12 forum threads; already blocked |
| D13 | A native app wrapper instead of the one web file | confirmed | TidBITS on Apple removing stale apps; Speech with Milo taken down by an iOS update; a store listing would help reach, so a PWA is a separate decision |

## Pricing and positioning

- **Price: none.** Free with no ads is the norm for the free leaders (ABC Kids, Khan Kids, Duolingo ABC), so "free" by
  itself does not stand out. Paid rivals sit in a $0-7 one-off band, with subscriptions at $35-70 a year. The only band
  with evidence, if Nick ever charged, is a one-off price under about $7. Nothing suggests he should.
- **Who free matters to:** in a survey of 1,100+ US parents of 3-6 year olds, 43% of lower-income parents said their
  child has only free apps, against under 15% of other parents. Parents find apps by word of mouth, teachers and store
  text. [web-market](research/web-market.md)
- **Position:** a free tracer on the open web that needs no install or login and checks stroke order for ages 3-6.
  The web-market worker found no other such tool (a search gap, not proof). With R1 it can add that the letters match
  what schools teach, and with R6 it can say in plain words that nothing leaves the device.
- **The real risk is reach, not features** (Letter Taps postmortem). ABC Kids is the direct free rival. Its weak spots
  are breakage after updates, sound bugs and mini-game drift.

## Open questions for Nick

1. **Share-alike or GPL material inside the one file.** The repo has no licence. Digits from KanjiVG are CC BY-SA 3.0,
   letter-name clips from GCompris are GPL, and most Commons letter recordings are CC BY-SA. Putting any of them in
   `index.html` makes at least that data block share-alike, and GPL audio may pull in the whole page. Are you happy
   with that, or should the rule be: hand-drawn digits, Nick's own voice, or local speech voices only?
2. **How to change letter shapes safely (R1 against D9).** The checker's suggestion: do all 13 letters in one batch,
   put a dated line in the README and the page footer, show a one-time dismissible note keyed by a version number in
   the `lettertracer:v1` prefs, and leave alone the letters that already match. Is that enough, or do you want the old
   order kept as an option?
3. **A UK or a US scheme?** The 13 fixes hold for both. They differ on G's bar, I's serifs, J's bar, K's arm and a
   curly or straight y, and on whether capitals or lowercase come first. Which school will your child (and your users)
   follow?
4. **Is sound wanted at all?** If so, should it be letter names only, through local voices, with a visible mute, off
   until tapped? Phonics sounds only as your own recordings? Should it offer "zed" or "zee"?
5. **Watch a child first?** The backlog already plans a child-watching session. Should R4, R5 and R7 wait for it,
   since all three are tuning questions?
6. **Count real requests?** A feedback link on the page would settle R2 against R8, which reviews cannot. It adds a
   link, and so the D6 question of what a child can tap.

## Gaps and limits

- **Reddit was never read directly.** `www.reddit.com/....json` returned 403, `old.reddit.com/....json` returned 302,
  the fetch tool refuses reddit.com, and `site:reddit.com` searches returned no threads. `api.pullpush.io` answered about
  8 queries for one round-two worker (18 iTrace comments, archive text only) and then returned 429 for every later call,
  including the checkers'. Thread titles worth reading by hand are listed in
  [r2-reddit-forums](research/r2-reddit-forums.md).
- **Google Play pages were never opened.** `play.google.com/store/apps/details?...` (including `showAllReviews`)
  returned 403, 404 or no text for every worker and checker. Play review text came only through two round-one workers,
  who used the google-play-scraper package (1,231 LetterSchool and Writing Wizard reviews; about 5,000 for ABC Kids and
  rivals). No checker re-ran it, so every Play count in this report is unverified.
- **App Store review feeds were mostly empty.** `itunes.apple.com/.../rss/customerreviews/...` returned feeds with no
  entries for most apps and every checker, and `apps.apple.com` often returned 429. The money counts (about 124 of 369),
  the grown-up gate count (12) and the shape-change reviews could not be recounted.
- **Other pages not reached:** the Wayback Machine (blocked), Common Sense parent-review text (only counts render), the
  Writing Wizard maker's Medium history (403), the Patchan and Puranik 2016 paper (403), the full Zaner-Bloser
  formation list, D'Nealian per-letter charts, and the Sassoon and HWT left-hand guides.
- **Sample sizes:** an App Store page shows only 8-10 reviews, and the mirror pages hold 22-37. Keyword counts are upper
  bounds. The forums are Mumsnet only, so the voice is UK. The studies are small: Energetic Alpha (10 and then 14
  children), Ibaibarriaga 2025 (50), Kirkorian 2019 (73) and Butler 2019 (125, not randomised by child).
- **Not checked:** R16-R22. Nobody listened to an audio file, looked at KanjiVG digits rendered, or tried pen and palm on
  a device (the Chrome-on-Windows palm case is from reading the code). No child has been watched.
- **Corrections the checkers made to the notes:** Wet-Dry-Try's setting came before its complaints, not after. Writing
  Wizard's version dates were wrong (pencil-only 2.8, failure-sound switch 2.5, off-path modes 3.0). No test pins the
  path data. The lost iOS 18 voices were Spanish, not English. Wet-Dry-Try's listing names no reports today. Duolingo
  ABC's guardrail mode rests on one sponsored article.
