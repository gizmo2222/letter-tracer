# LetterSchool (direct comparable)
Sonnet 5.5, 2026-12-05. About 17 pages and feeds read in full, 11 web searches, 2 Apple JSON feeds. Briefs 1, 2, 6.
Big limit: the current app's own App Store review feed returned zero entries, Reddit and Google Play never opened, and the Wayback Machine is blocked here, so price history is rebuilt from sibling listings and review dates.

## Findings
F1. Money is the loudest complaint on the current free-plus-subscription app, and it is mostly billing bugs, not price. In the 22 reviews on justuseapp, 6 are about billing (restore purchase, "start free trial" shown to subscribers, double charge). Single aggregator, undated: S3. Strength: some (S3, S1 release notes).
F2. The developer's two latest releases (3.0.4 on 29 Oct and 3.0.5 on 19 Nov 2026) only fix "restoring full access for subscribers". Two releases in a month for one bug shows how much a paywall costs to run. Strength: some (S1, S5).
F3. Price now: free download; first 5 letters per case, 5 shapes and 3 word cards free; 7-day trial. Month $4.99-$9.99, quarter $12.99-$19.99, year $44.99-$59.99, all-in-one $79.99, one-off unlocks $6.99 (block), $6.99 (cursive), $2.99 (shapes). Strength: single listing (S5), matched by S17.
F4. History: it began as separate paid apps ("Block Letters" 2011, "Cursive Letters" 2016, both $9.99, last updated Nov 2020), plus a free "Lite". It then became one free app with subscriptions. I found no dated announcement or reason for the switch. Strength: some (S8, S10; the switch itself is inferred).
F5. The switch hurt people who had paid: "wasted my money", asked to pay monthly for a version they bought, purchase lost after an update. The developer's reply: earlier buyers should email support. A 2019 reviewer called a non-refundable ~$50 yearly plan a "hidden fee". Strength: pattern (S3, S5 reviews, S10 for the earlier buyers).
F6. Letter formation is the product, and users split on strictness. 22 reviews: 2 (one an OT) say formation is wrong (diagonal starts, backwards x); 2012-14 paid-era reviews: one OT said "THAT IS THE POINT" about strictness, while a parent of a 4-year-old called it too restrictive. Strength: pattern (S3, S10; 3 sources).
F7. Strict tracing frustrates when it is glitchy, not when it is strict: B "snaps back before completion", the H freeze (3 of 50 reviews, 2018-2023), curves needing several tries ("a little more forgiving", 2012), and a "slightly too rigid for absolute beginners" summary. Strength: pattern (S3, S7, S10).
F8. Difficulty gating bites: kids open advanced levels "because they look neat" and get frustrated. Two reviews (S3 #5, #21 on difficulty or gating). The 3-step ladder (watch, trace with dots, write from memory with hints) is what OTs and teachers praise most. Strength: pattern (S2, S3, S10, S6).
F9. Sound: it has spoken letter name, sound and an example word, plus sound effects. Reviewers asked for MORE letter-name repetition and clearer phonics (2012 and 2017), complained about "uh" sounds (Buh, Duh), the long-i / x-as-z examples, a "Sounds don't always work" bug, and OTs asked for a way to skip repeated animations and noises ("bypass some of the animations and noises", 2013). 12 of 50 paid-era reviews mention sound. Strength: pattern (S3, S10; 4+ sources). Answers brief Q1 partly: sound is expected, quality and skippability matter.
F10. Handwriting styles are a draw: three (Zaner-Bloser, Handwriting Without Tears, D'Nealian); reviewers praise matching school, UK and Australian styles ("new styles like the uk style and Australian style"), and a diagonal-start complaint shows what happens with an unexpected style. Strength: pattern (S3, S4, S10). Q5.
F11. After A-Z users ask for: numbers (done in LetterSchool; "2 digits", "numbers up to 30"), shapes, cursive, more languages (Russian, Greek, Thai, Hebrew), words (CVC spelling, sight words). The one thing LetterSchool gives away free that has a name in it is a printable worksheet maker for names, words, sentences. Strength: pattern (S3, S7, S10, S13). Q2.
F12. Left-handers: clockwise "O" forced counter-clockwise; repeated 2012-2014 request for a left-hand setting. Strength: some (S10, 2 reviews).
F13. Users who stay are OTs, special-education teachers and parents of autistic or fine-motor-delayed children (about 8 of 22 current, 7 of 50 paid-era), valuing progress from guided to independent, calm feedback, and no ads. Strength: pattern (S2, S3, S10, S6).
F14. Adult needs: progress tracking for up to 3 players; an OT wants more than 3 profiles; a teacher wants per-child accounts; the UK OT list notes a parent/teacher progress portal. Strength: some (S10, S11, S2). Q4.
F15. Ads and data: LetterSchool markets "no ads, no chat, no social, strict privacy"; reviewers do not complain about either. Do-not-build list: ads, forced trial prompts, restore-purchase friction. Strength: some (S4, S6).
F16. Stylus guidance from OTs: a UK OT list says use a stylus rather than a finger "to encourage good posture, pencil grip"; a US school OT says screens without resistance suit some kids. Strength: some (S11, S12).

## Candidates
- Keep it free, no accounts: LetterSchool's loudest pain (billing bugs, paywall regret) is something the project avoids by design. Say so on the page. (F1-F5) Exists.
- Make strictness forgiving on curves and snaps; never "snap back" a stroke. Check tuning with a child. (F7) Partly (accuracy rule exists; see BACKLOG tuning item).
- Optional sound with a mute and an "adult skip": letter name then sound then word, one clear voice; off by default or one tap to silence. (F9) Not built.
- Print a free tracing sheet of a child's name from the same stroke data. (F11) Not built; LetterSchool offers this free as a draw.
- Stroke-order styles: at least a second style (D'Nealian/slanted or UK entry-stroke), chosen by the parent. Only if asked after play-testing. (F6, F10) Not built.
- Left-hand mode (clockwise O etc.). (F12) Not built.
- Number tracing 0-9, then shapes. (F11) Not built.
- Do not build levels that the child can open themselves; keep one clear ladder (watch, trace, from memory). A "from memory" step is the thing OTs praise. (F8) Not built.
- Light progress view, no accounts: stars per letter on the device, one tap to show a parent page. (F14) Partly (star count only).
- Never build: forced free trials, accounts for tracking, ads, restore-purchase flows. (F1, F5, F15)

## Detail

Current app (S1, S5, S8): "LetterSchool - Learn to Write!" id 481067676, free, 166 MB, v3.0.5 on 2026-11-19, first released 2011-12-04, 17,040 ratings at 4.5. Languages: 12. 3 handwriting styles, block and cursive, upper and lower case, numbers 1-10, 24 shapes, CVC/CVCC/long-vowel words, 3 player profiles, Silver (guided) and Gold (free) levels, "27 games" (S4), Chromebook too. Appfollow (S7): 3.6/5 over 497 written reviews: 260 five-star, 46 four, 35 three, 28 two, 128 one star; so 1-star reviews are about a quarter of written ones, against a 4.5 headline. This gap suggests the low scores are mostly paywall and bugs. App Trust Index 81/100 (2026-11-30). 1M+ downloads (S7). Company says over 7 million kids (S4) and, on an older Dutch listing, 2 million toddlers and 5,000+ preschools (search snippet only).

Version notes (S5): the visible list is unreliable (dates out of order). 2.1.x added a "Learn to Spell" category of 150+ words; 2.5.0 added downloadable languages (12); the last two versions fix subscriber access. Oldest listed version 1.5.5 (2018-04-24).

Price history I could pin down:
- 2011-12: Block Letters launches. Rating-feed dates start 2012-01-05. Paid, ~$9.99 in the US, $14.99 Australia (S17, S9).
- A free "Lite" existed in 2012 (S10: "We started out with the lite version", then bought).
- 2016-01-04: Cursive Letters launches, $9.99 (S8).
- 2020-11: both paid apps last updated (iOS 14 compatibility; new icon, intro) (S8).
- Later: single free app with monthly, quarterly, annual passes and a 7-day trial; all-in-one $79.99 and $6.99 one-off unlocks remain (S5).
- Conflicting source: Screenwise (S6, undated) says one-time purchase, no subscriptions, and 5,000+ preschools. That matches the older era and is out of date; I believe the store listing.
- Why it changed: not found. A guess (not evidence): a one-off app earns nothing after the first sale, but it needs new content and languages.
- Paid-era reviews of Block Letters, most-helpful 50 (S10): 28 five-star, 13 four, 1 three, 3 two, 5 one; the 2020-2026 ones complain of "waste of $10" because of letter form, and "not worth money" (2026-01-18).

Paid-era tallies (50 most-helpful reviews of Block Letters, 2012-2026, S10): sound mentioned 12, "teacher" 5, "therapist" 3, "autis*" 3, "frustrat*" 5, glitch 3, crash 1, "strict" 3, language 1, shapes 3, cursive 2, numbers 8, left-hand 3 (counting lefty and left-handed). These are keyword counts, not careful coding.

Quotes (under 15 words, no usernames):
- "I wish it was just a one-time fee on the App Store." (S3, undated)
- "THAT IS THE POINT!!" - school OT on strict formation, 2014-09 (S10).
- "very restrictive in how to write each letter" - parent of a 4-year-old, 2014-07 (S10).
- "give the adult the choice to bypass some of the animations and noises" - OT, 2013-07 (S10).
- "a little more wiggle room" on curved letters - parent of a 3-year-old, 2012-11 (S10).
- "Kids click on the advanced levels because they look neat." (S3)
- "the letter is there faintly" idea: a teacher wanted a 4th, faint-guide step before fully invisible tracing (2013-09, S10); another said the invisible step is "a bit frustrating" but hints after a few tries help (2012-10, S10).
- "add vibrations as they trace" - parent of an autistic child, 2024-02 (S10).
- "lines for the lowercase letters" - kindergarten teacher, 2015-01 (S10): wants letter placement on lines taught.
- A reading specialist (2017-08, 2 stars, S10) said the example words give inconsistent phonics.

Who is complaining (weighting): billing complaints come from parents who paid or subscribed (high investment, e.g. long users of the old paid app); "waste of $10" comes from people who had used the old version on a friend's iPad. Praise comes from OTs and teachers with years of use (2012-2019 mostly). Trial-only refund complaints (S3 #1, #2) are low-investment.

Teaching guidance seen (S11, S12): stylus over finger; practise afterwards with pencil and paper; "errorless learning" alongside letter formation; the screen is a supplement. The UK list says the block version is preferred because cursive follows an American style.

Free marketing tools (S13): worksheet maker takes spelling words, sight words, a name or a sentence; styles Zaner-Bloser, HWT, D'Nealian; start dots and arrows; free; "so practice at home matches the classroom". Page says its letters are drawn to match these programs and are not official fonts.

Awards cited by the maker (S4, not checked): About.com Readers' Choice 2012, Children's Technology Review 2012, Tabby Awards 2014.

Common Sense Media (S2): age 4+, "paid", updated 2025-10-01; cons: animations may distract early learners (a lawnmower writing F); 4 parent and 1 kid review counted on the page.

Reviews of third-party sites that I counted as promotional: bestappsforkids (redirected), Brighterly (S14, sells tutoring; says Writing Wizard is "not a good fit for the youngest", iTrace $3.99 premium, Writing Wizard ~$4.99).

## Not reached
- Current app's own review feed: Apple's RSS for id 481067676 returned an empty feed on 6 tries (us, gb) via fetch tool and curl. Wanted: 100+ dated recent reviews to tally.
- apps.apple.com page for Block Letters (435476174): rate-limited (429) three times. Wanted: its version history for the price date.
- Wayback Machine (web.archive.org): blocked by the fetch tool. Wanted: dated price pages and the announcement of the switch.
- Google Play (id com.letterschool.lite) page: content truncated. Appfollow's Android page timed out. Wanted: Android rating, review text, IAP range.
- appshunter.io reviews: 403. bridgingapps.org review: 403. apptail.io: 403.
- Reddit and forums: search never returned a LetterSchool thread; no thread opened.
- No founder interview or maker post-mortem found; the maker's site gives no history.

## Sources
S1 https://itunes.apple.com/lookup?id=481067676&country=us - Apple lookup JSON: price, version, notes - live - opened 2026-12-05
S2 https://www.commonsensemedia.org/app-reviews/letterschool - Common Sense Media review - updated 2025-10 - 2026-12-05
S3 https://justuseapp.com/en/app/481067676/letterschool-learn-to-write/reviews - aggregator, 22 reviews of the current app, mostly undated - undated (one 2025-06-05) - 2026-12-05
S4 https://www.letterschool.com/ - the maker's home page - 2026 - 2026-12-05
S5 https://apps.apple.com/app/id481067676 - US App Store page: IAP list, versions, 4 old reviews (2017-2019) - live - 2026-12-05
S6 https://screenwiseapp.com/media/letterschool-app - review site, says one-time purchase (out of date) - undated - 2026-12-05
S7 https://mwm.ai/apps/letterschool-learn-to-write/481067676 - rating split, review topics (AI summary), downloads - 2026-11-30 - 2026-12-05
S8 https://itunes.apple.com/lookup?id=1069306150,435476174,504846700&country=us - Apple lookup JSON for the cursive and block paid apps - live - 2026-12-05
S9 https://itunes.apple.com/search?term=letterschool&entity=software&country=us&limit=3 - Apple search JSON, 3 apps - live - 2026-12-05
S10 https://itunes.apple.com/us/rss/customerreviews/page=1/id=435476174/sortby=mosthelpful/json - 50 most helpful reviews of paid Block Letters, 2012-01 to 2026-01 - 2026-12-05
S11 https://nha-handwriting.org.uk/handwriting/providing-help/apps-and-tips-for-teaching-or-helping-with-handwriting/ - UK paediatric OT list of apps - undated - 2026-12-05
S12 https://www.wrentham.k12.ma.us/Our-District/Student-Services/Student-Support-Services/Occupational-Therapy/Handwriting/index.html - US school OT handwriting page - undated - 2026-12-05
S13 https://www.letterschool.com/worksheets - free worksheet maker page - 2026 - 2026-12-05
S14 https://brighterly.com/blog/handwriting-apps-for-kids - promotional roundup - 2026-05-10 - 2026-12-05
S15 https://www.readingrockets.org/resources/literacy-apps/letterschool-learn-write - Reading Rockets app listing (12 languages) - undated - 2026-12-05
S16 https://id.nl/huis-en-entertainment/computer-en-gaming/software/leren-schrijven-was-nog-nooit-zo-leuk-56127 - Dutch review, fixed letter order - 2012-04-18, updated 2022-11-16 - 2026-12-05
S17 web search snippets (not opened): App Store listings give $4.99 / $6.49 monthly and $59.99 yearly; used only to cross-check F3.
