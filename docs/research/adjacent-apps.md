# Adjacent apps: Khan Academy Kids, Duolingo ABC, Endless Alphabet
Sonnet 5.5, 2026-12-05. Pages opened: 23 (plus about 10 that returned 403/404/429/500 or an error shell, see Not reached). Searches run: 11. No paid tools used.
Caveat up front: the App Store reviews RSS in sources.md now returns zero entries for all three apps, and Reddit, Google Play and Khan's support forum were not reachable. Individual review text was therefore thin. Most evidence is Common Sense Media summaries, store listings, trade write-ups and one HN comment set. Treat counts as small.

## Findings
F1. All three comparables with tracing (Khan Kids, Duolingo ABC) are free with no ads or purchases; Endless Alphabet is paid ($8.99) and its price is its most-named complaint. Free + no ads is the norm in this niche, not a differentiator. Strength: pattern. S1 S3 S4 S5 S7 S8 S9.
F2. Duolingo ABC's tracing has two modes: a "guardrail" (guided) mode first, then "freehand"; after two failed freehand tries it drops back to guardrail. Strictness is adaptive, not fixed. Strength: single (Duolingo-sponsored article). S10.
F3. Duolingo ABC gives immediate right/wrong feedback, with a voice-over tip on a mistake and an invitation to retry. Rewards are stars, sound effects, animation, and a mission (collect books for Duo). Strength: some. S10 S4 S8.
F4. Letter tracing on Khan Kids is a minor part of a broad curriculum (ages 2-8, to grade 2); Common Sense's review does not mention tracing at all, and an educator review says touch tracing "should not replace writing with pencils". Strength: some. S2 S12.
F5. Common Sense Media faulted a tracing-only app (Alphabet Tracing) because it never checks whether the child traced correctly and lets kids draw anywhere ("lacks feedback"). Letter Tracer's on-line/accuracy check is the thing that review says is missing. Strength: single. S11.
F6. Sound across the three: spoken word/letter sounds are standard. Complaints found are about control, not absence: Endless Alphabet loops each letter sound while held and has no separate mix to quiet the monsters; a Duolingo ABC reviewer asked for a way to reduce correct-answer sounds; a Khan Kids parent disliked a sudden microphone/record prompt. Strength: some (three single-source items, all sound-control). S5 S8 S13.
F7. Parent view: Duolingo ABC emails progress reports to the adult who made the account, and one reviewer (2020) asked for more parent/teacher statistics. Khan Kids has a Parent Section with progress reports, but its progress does not feed Khan's main Parent Dashboard, and one source says it has no real parent dashboard. All need an account. Strength: some. S10 S8 S14 S16.
F8. Account friction: Khan Kids needs a confirmed parent email and a child profile (name, avatar, age) to start; Duolingo ABC asks for child's name and email-based reports. An account-free parent view does not exist in these apps. Strength: some. S2 S4.
F9. After-the-alphabet content seen: Duolingo ABC lets the child practise writing their own name (entered by the parent), then moves on to phonics, sight words and stories; Khan Kids adds words, sentences, storytime and math; Endless Alphabet is vocabulary with animated definitions. Name-writing is the only "next step" that is tied to tracing. Strength: some. S4 S2 S15 S12.
F10. Biggest complaints at volume (aggregated, no counts given): Khan Kids 1-star is "thin and almost entirely about bugs" (freezing, activities fail to load, offline limits); Duolingo ABC: cross-promotion of main Duolingo, occasional freezes, finishing the content fast. Across kids apps generally, about 35% of 1-star reviews cite ads or in-app purchases. Strength: some (same publisher for both numbers, so one independent source). S17 S18.
F11. Pacing and the "can't skip" complaint: Duolingo ABC forces a linear path (kids cannot pick where to start; early levels drag for kids who already know letters; drills in small doses). Letter Tracer already lets a child pick any letter. Strength: some. S4 S10.
F12. Endless Alphabet offline behaviour: needs internet first launch and about 1 GB; blank animations if opened offline. A one-file web app that runs offline avoids this class of complaint. Strength: some. S5 S6 S9.
F13. Khan Kids rewards: children "collect prizes" for their animal friends; one parent calls the "keep going to get a free gift" loop addictive. Strength: single each, sources partly low quality. S7 S13.

## Candidates
- Optional spoken letter name and sound (and a visible, remembered mute), default off or one-tap; not looping while held. F6, F4. Not built.
- Write-your-own-name page typed once, stored in localStorage, traced letter by letter (no account). F9, F8. Not built.
- Keep strictness adaptive: show a guide line after repeated misses, hide it as the child succeeds (guardrail then freehand). F2, F5. Partly (accuracy gate exists; no easing).
- Local-only parent page: stars per letter and last-traced letters, from localStorage, no sign-in. F7, F8. Not built. Pair with the existing star count.
- Light reward beyond stars: a sticker/collection per letter completed, no streaks or "keep going" hooks. F13, F3. Partly (star count and confetti exist).
- Do NOT build: accounts, email reports, ads, cross-promotion, forced linear path, or a paid tier. F1, F8, F10, F11. (Fixed path: exists as free letter choice.)
- Do NOT build: unmutable looping sound or surprise microphone/recording prompts. F6.
- Keep offline-capable single file; mention it as a feature. F12. Exists.

## Detail

Store facts (iTunes lookup API and store pages, opened 2026-12-05):
- Khan Academy Kids: free, rating 4.79 from 133,946 (US); version 9.0.4, updated 3 days before opening; listing says "100% free, no ads, no subscriptions"; Editors' Choice; ages 2-8; stylus-friendly drawing and tracing; parent/teacher settings can turn off seasonal themes. Privacy labels: analytics ids, name and email for app functionality.
- Duolingo ABC (Learn to Read): free, rating 4.25 from 3,887 (US); last update 2023-08-02 (so effectively unmaintained for over 3 years; no evidence it is discontinued); 4+; works offline; no ads or IAP; no accessibility features declared. Google Play aggregate on a third-party page: 4.2 from 18,284 reviews. 
- Endless Alphabet: $8.99, rating 4.65 from 1,431; last update 2022-08-05; 100 words in the base app; no timers or failure states; first launch needs internet. Previous prices seen: $6.99 (older review), $14.99 (a store page). Android listing is "free to try", unlock for the full alphabet (Common Sense). Originator also sells Endless Learning Academy bundle: about $7.99/month, $49.99/year, $89.99 lifetime (US App Store IAP list, via search summary, not opened directly).
- Other prices seen via a roundup (S6): LetterSchool free tier then $4.99/month or $44.99/year; Writing Wizard $4.99 one-off; PocketPhonics about $6.99. (Direct comparables, other worker's angle; noted only for context.)

Common Sense Media (S2, S4, S11, S12, S14):
- Duolingo ABC: age 3+; praised "clear instructions for tapping items and tracing"; cons are linear path, drills, "best in small doses". 16 parent reviews, text not visible; summary says engaging, with a lesson-navigation flaw causing needless repeats. No multiple child profiles (so one device per child).
- Khan Kids: 19 parent reviews, text not visible; summary mentions technical glitches. Review does not mention tracing. Parents get "limited feedback to track progress".
- Endless Alphabet: age 3+; "may be misnamed", more a vocabulary app than a way to learn the alphabet. No tracing. Parent area is behind a gate nonreaders cannot pass.
- Alphabet Tracing (a tracing-only app): animated train shows stroke order; no check on accuracy; no constraints; kids can draw anywhere.

Hacker News, comments mentioning Khan Kids (S19; 19 comments, 2022-05 to 2026-10, none about tracing or sound): about 12 positive or neutral recommendations (free, curated, balance of activities and videos); 3 say kids outgrew it or find it too easy (2023-08, 2023-07, 2026-02); one says it lacks a tight loop (2026-10); one says it holds attention less than CBeebies apps (2022-09). A "HN: Duolingo ABC" search found only a 2019 Wired link, no discussion.

Quotes (verbatim, under 15 words): "should not replace writing with pencils, crayons, markers, and other physical materials" (S12). "kids can't choose where to start on that path" (S4). "does not offer a nuanced audio mixer to quiet the monster vocalizations" (S5, paraphrase of the page; treat as paraphrase). "Out of nowhere it will talk and ask her to record her voice." (S13, low-quality site, see below).

Source quality notes: S13 (toddler-games.pages.dev) reads as AI-assisted, with one quote repeated; weight low. S17/S18 (unstar.app) give no sample sizes. S10 is a Duolingo-sponsored SmartBrief piece. S6 (Pastory) is a vendor-ish roundup. Contradiction: one search snippet said Khan Kids tracing is "aligned to Handwriting Without Tears"; a follow-up search found nothing connecting Khan Kids to HWT, and the page (khanacademy.org/kids/teachers) would not load. I do not believe the HWT claim until the page is read; do not repeat it.

## Not reached
- Reddit threads (none surfaced by site: searches). Wanted: parent threads on Khan Kids / Duolingo ABC / Endless Alphabet tracing, voices, mute.
- itunes.apple.com customer-reviews RSS for ids 1378467217, 1440502568, 591626572 (json and xml): returns feed shell with no entries. sources.md should be updated.
- Google Play pages for Khan Kids (404 with the id I tried) and Duolingo ABC (only a third-party mirror, 3 visible reviews).
- khanacademy.org/kids/ela and /kids/teachers: "required part of the site couldn't load". Wanted: tracing/HWT claims, parent report details.
- support.khanacademy.org community threads (parent dashboard request, letter C photo): 403. Wanted: dates, votes.
- appshunter.io Endless Alphabet review pages: 403. educationworld.com Endless Alphabet review: 403. wired.co.uk: blocked by tool.
- commonsensemedia.org parent-review pages (Khan Kids, Duolingo ABC): only an AI summary rendered, no individual text or stars.
- apps.apple.com Endless Learning Academy and Apple story page: 429.
- gummysearch.com: 500.
- Common Sense Education Duolingo ABC review: reviews paused, content removed.

## Sources
S1 https://itunes.apple.com/lookup?id=1378467217,1440502568,591626572&country=us - App Store metadata API - live - 2026-12-05
S2 https://www.commonsensemedia.org/app-reviews/khan-academy-kids - Common Sense review - undated - 2026-12-05
S3 https://apps.apple.com/us/app/id1378467217 - Khan Kids store page - live - 2026-12-05
S4 https://www.commonsensemedia.org/app-reviews/duolingo-abc-learn-to-read - Common Sense review - undated - 2026-12-05
S5 https://screenwiseapp.com/guides/endless-alphabet-the-noisy-monsters-and-buy-buttons-to-watch-out-for - parent guide - undated - 2026-12-05
S6 https://pastory.app/articles/writing-apps-preschoolers/ - roundup with prices - undated - 2026-12-05
S7 https://apps.apple.com/us/app/learn-to-read-duolingo-abc/id1440502568 - Duolingo ABC store page - live - 2026-12-05
S8 (same as S7, review excerpts 2020-2022 used for F3, F6, F7)
S9 https://apps.apple.com/us/app/endless-alphabet/id591626572 - Endless Alphabet store page - live - 2026-12-05
S10 https://www.smartbrief.com/original/strengthen-early-literacy-skills-with-duolingo-abc - sponsored Q&A - undated - 2026-12-05
S11 https://www.commonsensemedia.org/app-reviews/alphabet-tracing - Common Sense review of tracing-only app - undated - 2026-12-05
S12 https://www.educatorstechnology.com/2026/09/khan-academy-kids-review.html - educator review - 2026-09 - 2026-12-05
S13 https://toddler-games.pages.dev/review/khan-academy-kids-earns-its-educational-claim-with-caveats-teachers-will-recogni - generated review aggregator (low weight) - undated - 2026-12-05
S14 https://www.commonsensemedia.org/app-reviews/duolingo-abc-learn-to-read/user-reviews/adult - parent review summary - undated - 2026-12-05
S15 https://www.commonsensemedia.org/app-reviews/endless-alphabet - Common Sense review - undated - 2026-12-05
S16 https://screenwiseapp.com/guides/khan-academy-kids - parent guide - undated - 2026-12-05
S17 https://unstar.app/blog/abcmouse-khan-academy-kids-duolingo-abc-homer-outschool-learning-apps-ranked-2026 - 1-star analysis - 2026-06-16 - 2026-12-05
S18 https://unstar.app/blog/kids-parenting-app-reviews-what-parents-complain-about-2026 - kids-app complaints analysis - 2026-04-16 - 2026-12-05
S19 https://hn.algolia.com/api/v1/search?query=khan%20academy%20kids&tags=comment - HN comments - 2022-2026 - 2026-12-05
S20 https://unitq.com/unitq-scorecards/khanacademykids - review-sentiment scorecard (Khan Kids 78, 83 reports in 30 days: language, region) - 2026-12-03 - 2026-12-05
S21 https://techcrunch.com/2020/03/26/duolingos-new-app-teaches-children-how-to-read-and-write/ - launch news - 2020-03-26 - 2026-12-05
