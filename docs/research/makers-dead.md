# Makers and the dead
Claude Sonnet 5.5, 2026-12-05. 24 pages opened and read (plus 6 that refused or were the wrong page), about 20 searches, 1 App Store review pull (50 reviews), 11 iTunes lookups, 4 HN comment searches. Serves questions 1, 4, 6 (and touches 2, 3, 5).

## Findings
F1. Parent view without accounts is wanted but only as a light thing: Writing Wizard (500k+ sold) ships progress reports with replay/export, unlimited local profiles and a solve-to-enter parent gate; a 2026 solo maker was asked for "which letters are mastered" and answered with a star per letter. Strength: some (S9, S13; S11 5 of 50 reviews mention progress/profiles).
F2. Letter-style choice is the most-copied "pro" feature: Writing Wizard has 16 fonts (UK, Queensland, German, Swiss, Quebec, Scandinavian added one by one 2021-2024); LetterSchool offers HWT, D'Nealian, Zaner-Bloser; iTrace offers the same three. Strength: pattern (S9, S10, S16, S11 9 of 50 reviews).
F3. Changing a letter's shape without telling parents backfires: two paying LetterSchool reviewers (2020, 2022) called slanted or diagonal-start block letters "wrong" and wanted refunds. A UK/Australian style praised in 2021. Strength: some (S11).
F4. Strictness is the fault line, and makers answered it with a setting, not a fixed number: Wet-Dry-Try shipped a 3-level sensitivity plus an easier classroom default in 3.0.3 (Dec 2020) after reviewers said letters "often weren't approved" even on easiest (2.4 stars from 41 ratings); Writing Wizard 3.0.2 (Sep 2023) added three off-path behaviours (stay in place, back to last validated point, back to start of letter); iTrace users ask for adjustable tolerance. Strength: pattern (S9, S15, S16).
F5. Too strict versus "that is the point": a school OT wrote that complaints about the app forcing correct formation miss the point (2014); another parent called it "very restrictive" (2014). Teachers and OTs favour enforced stroke order; some parents of 4-year-olds who already write do not. Strength: some (S11, 2 reviews, opposite sides).
F6. Sound: wanted and a source of complaints. LetterSchool top-50 reviews: 12 touch voice/sound/phonics, including an OT asking to skip "animations and noises" (2013) and a reading specialist doubting the sounds (2017). Writing Wizard later added a phonics-versus-letter-name switch (2018), separate upper/lower recordings were requested (2024) and an off switch for the failure sound (2021). Pok Pok's makers aimed for sound "heard a number of times without becoming fatiguing". Strength: pattern (S9, S11, S23; regex count, not all read).
F7. After A-Z, the thing makers keep adding is custom words / the child's own words: Writing Wizard (paid unlock, 3 reviews praise), iTrace (350 words + custom words with photo and voice, 2 reviews praise), LetterSchool "Learn to Spell" (150+ words, v2.2 2019). Writing Wizard's other headline add-ons: printable PDF worksheets, sight-word lists (2024-25), shapes. Strength: pattern (S9, S10, S16, S11).
F8. Printable worksheets from the same letters is a core feature of the two schoolroom leaders (Writing Wizard, iTrace); iTrace fixed a worksheet spacing bug in 3.0.10 (Oct 2026). Strength: some (S9, S16).
F9. What users leave over is money mechanics, not content: LetterSchool 2019 review of a 7-day trial that converted to a non-refundable $50 yearly plan; LetterSchool price ladder from $2.99 to $79.99 with up to 10 IAPs; Wet-Dry-Try reviewers forced to repurchase a "same app" and hit letters locked until the earlier ones are done, so they could not jump to a trouble letter (2021). Strength: some (S10, S15; S12 for the price ladder).
F10. The dead mostly did not die of bad reviews. Evidence of cause: iOS update broke them and the maker could not afford to update (Speech with Milo, one maker); Apple removes apps not updated for years and 32-bit apps stopped at iOS 11 (TidBITS); a studio cut a game for cost (Toca Boca Days, Aug 2025). In the US store lookup HWT's original Wet-Dry-Try apps and Montessorium Intro to Words are gone; Little Writer last updated 2017, LetterSchool Cursive 2020. Strength: pattern for "platform and upkeep kills" (S17, S18, S19, S20), single for any one app.
F11. The one tracing maker who wrote a postmortem (Letter Taps, 2017) said his failure was reaching people, not the product; sales were tiny, one of the promo codes was redeemed. He avoided ads, tracking and outside links and had a smooth store review; he and his wife recorded the voices themselves. Strength: single (S6).
F12. Makers test with their own children and a classroom: L'Escapadou's daughters test every app; Letter Taps ran about 10 school demos; Originator says 3-5 kids give "pretty clear headlines". Strength: some (S1, S6, S8). This matches the planned child-watching task.
F13. Writing Wizard's maker earned about $1M profit in 2013 across Montessori-style apps (after Apple's cut, solo, expenses $30-40k, mostly a text-to-speech licence); commenters said $2.99 was now a high price and parents pay if the child engages. Not evidence about tracing, only that parents pay for quality. Strength: single (S2).

## Candidates
1. Optional spoken letter name and phonics sound with a clear mute, nothing loud, no failure buzzer, remembered in localStorage. Not built. (F6; and F11 shows one person can record voices.)
2. A tracing strictness setting (e.g. three levels) instead of one fixed 70% line; "partly" (ACCURACY_MIN exists, no choice). (F4, F5)
3. A per-letter star/mastery grid in the picker as the whole "parent view", no accounts, stored in localStorage; "partly" (star count exists, no per-letter record). (F1)
4. Printable worksheet (browser print of the current letter in the chosen style), after A-Z the most repeated add-on; not built. (F7, F8)
5. Child's name / custom word tracing as the post-A-Z step; not built. (F7)
6. Do not build: trials, subscriptions, accounts, letters locked behind earlier ones, a silent change of letter shape between versions, ads or tracking. (F3, F9, F11)
7. Style choice (pre-cursive/D'Nealian/HWT/UK) only with a visible label of which style is on; one style today. (F2, F3)
8. Keep the single HTML file, no native wrapper: what died was store-bound binaries and upkeep. Exists. (F10)

## Detail
### Writing Wizard / L'Escapadou (Pierre Abel)
- About page (S1): family studio since 2010, Montessori-based, homeschooling family; daughters test apps; dad programs, mum translates. No pricing or lessons stated.
- HN 2013 thread (S2, 329 points, 80 comments, 2013-12-19), the maker answers himself: early on the iPad education shelf with no competition; Apple featuring gave visibility but "apps doesn't stay for long featured"; word of mouth is the best marketing "but the issue is really to get a large user base"; text-to-speech engine is Acapela, "impossible to build your own ... if you want quality" (so speech is licensed, not DIY); great kids apps "disappear from the charts in 2 weeks"; localising a literacy app is hard (language, culture, way of teaching).
- Commenters in S2: a parent says $2.99 is a good price for a decent app, $0.99 days gone; parents will pay if a tool engages the child, often played together with the parent; restaurants use it to calm kids; a Montessori teacher commenter said real sandpaper letters should not be replaced by an app (disagreement, the maker calls the iPad "just another tool").
- Current listing (S9): 4.4 from 5.3K ratings; "500,000+ units sold including 300,000+ to schools" (store text, unverified). Free: shapes, first 7 letters, numbers, words. Paid: lifetime $9.99, all letters+numbers $5.99, monthly $2.49, own words $5.99. Collects no user data (stated).
- Version notes (S9, dated): 1.2 (2018-09) phonics vs name sound setting; 2.2 (2020-09) very small letter size, auto-repeat model; 2.5 (2021-05) improved Apple Pencil; 2.6 (2021-09) disable failure sound; 2.8 (2022-10) word lists import; 3.0 (2023-02) pencil-only input, guideline settings; 3.0.2 (2023-09) off-path behaviours, child lock; 3.1 (2024-04) simple shapes, tiny font in 5-Stars mode; 3.5 (2025) sight-word lists; 3.3 (2025-10) iOS 26 and Brazilian Portuguese.
- Reviews shown (S9): 2024-01 praise from a parent of a child with multiple disabilities, left-hand mode; asked for separate upper/lower audio, dev replied how. 2022-08 a father asked to disable finger touch so only the pen works, dev said next release (then shipped as 3.0 pencil-only setting, 2023-02). 2019-10 asked for a word quiz without tracing and voice recognition. A teacher of ages 4-9 calls it one of the few that teach formation correctly.
- Not reached: the maker's own retrospective "The Life of Writing Wizard App" on Medium (403), and the 2013/2014 reports on blog.lescapadou.com (socket closed). I did not use proxy or archive routes.

### LetterSchool (Letterschool Enabling Learning B.V.)
- Listing (S10): 4.5 from 17K ratings; block and cursive, 24 shapes, CVC words; HWT, D'Nealian, Zaner-Bloser; each letter traced three times with parameters changing; up to three players; "no ads". Free: 5 upper and 5 lower letters, 5 shapes, 3 flashcards. Pricing ladder $2.99 to $79.99; weekly-to-yearly passes with 7-day trial.
- Adapty (S12, estimate): about $5K a month revenue, under 1K downloads a month, Oct 2026; treat as an estimate.
- Version notes (S10): 2.2.0 (2019-09) "Learn to Spell" 150+ words; 2.1.3 "biggest update yet"; 2.5.0 (2025-12) 12 downloadable languages. Subscribers unable to restore access fixed in 3.0.4/3.0.5.
- Review pull (S11): 50 most-helpful US reviews of "LetterSchool - Block Letters", 2012-2025. Regex tallies: sound/voice/phonics 12, glitch/bug/crash/freeze 12, fonts/styles 9, progress/profile/player 5. The money regex matched everything, ignore it. I read the matches.
  - OT 2014: complaint that app is restrictive "THAT IS THE POINT!!" (S11).
  - Parent 2014: "very restrictive", not child friendly for a 4-year-old who already writes (3 stars).
  - Left-handed parent 2014: letter O forced counter-clockwise, asked for a way round it.
  - 2013 OT: wants the adult to be able to bypass some animations and noises.
  - 2015 teacher: wants guide lines for lowercase so children learn placement (the app does not teach it).
  - Praise pattern: support fading across three phases (demo, pull, independent) named by 4 reviewers; special-needs and dyslexia parents and OTs praise "won't allow bad habits"; lefties named by 5.
  - Bugs: letter H freezing (2021, 2023), crash on new iOS (2024).
  - 2019 one-star style: auto-converted trial to $50 yearly, support address in the dev reply is misspelled.
- Phase-3 "invisible letter" step frustrates some 3-year-olds but hints after a few failures rescue it (2012 review).

### Other direct comparables (S15, S16, S13, S14)
- Wet-Dry-Try Handwriting (S15), No Tears Learning, 2.4 from 41 ratings, last update 3.0.3 2020-12-17. Has a spoken coach "Marcy". Reviews 2021-2022: letters not approved on easiest setting; must repurchase after the platform change; letters locked in order; account creation failing; needs relaunching between letters. Developer replies shown: none.
- iTrace (S16, DEVPOCKET): 4.4 from 2.5K, free + $3.99 unlock / $4.99 month / $19.99 lifetime; left and right hand modes, 3 styles, worksheets; 3.0.2 (2026-03) major redesign; 3.0.3 Large Letters mode. A 2019 teacher wanted guide lines and adjustable tracing tolerance. Its maker is quoted in a search snippet saying no other app lets a child write a letter several times in a row; I could not open that interview (techli link 404 and the first link was a different article).
- Letter tracing ABC kids (S13, Product Hunt 2026, solo maker): reviewer asked for per-letter mastery view, maker answered stars already; asked about cross-device sync, "not currently tracked". TinyTraces (S14): launched 2026, 3 upvotes, no comments.
- Show HN projects (S4, S5): Early Reader (2026, free, no accounts/ads, offline, 340MB bundle, only comment about size); Coolphabets (2026-10, on-device handwriting feedback, one comment asking for German). Neither is a tracing app for 3-6; both claim no ads, tracking, COPPA.

### The dead and the fading
- iTunes lookup, country US, 2026-12-05 (S17): empty for Wet-Dry-Try for Capitals/Numbers/Lowercase (548753732, 623327604), Montessorium Intro to Words (394038232), LetterSchool School Editie (504846700). Empty means not in the US store; I do not know the cause or the date. Alive but stale: Little Writer (515890480) last update 2017-04, $0.99, 26 ratings; Little Writer Tracing App (635143885) 2017-05; LetterSchool Cursive 2020-11 (4.55 from 424).
- HWT: original apps replaced by a 2020 relaunch that reviewers rate 2.4 (S15). The replacement is the case study of a trusted brand losing goodwill by changing the platform.
- Speech with Milo apps (S19): maker says "The last iOS update took them down"; the maker is not able to update. Single maker, a speech-therapy not tracing app.
- TidBITS 2017 (S20): Apple removes apps not updated in years, 32-bit stops on iOS 11, removed paid apps cannot be re-downloaded. No children's apps named.
- Toca Boca Days (S18): soft launched 2024-05, closed 2025-08-25, "focus efforts on other projects", layoffs earlier in 2025; no refunds from the maker.
- Letter Taps (S6, 2017 postmortem): solo maker, LOVE/Lua tooling hard on iOS, missed dates, marketing failed, paid ads came too late; kept free of tracking, ads, links.
- Fingerprint (S7, 2018-ish): COPPA limits ad tactics; parents respond to "the option to buy content packs"; parents mostly decide whether to pay at all and then buy everything at once.
- Originator (S8): launch small and add content; "one size doesn't fit all" on subscription vs one-off; learned pricing the hard way.
- Pok Pok (S23): sound designed to avoid being fatiguing; consistent sound rules; iterated with in-house child testers.

## Not reached
- https://medium.com/@PierreAbel/the-life-of-the-writing-wizard-app-472b2eab07cd - 403. Wanted: maker's own history of Writing Wizard, what he added and why. I tried no archive or proxy route.
- http://blog.lescapadou.com (root and 2013/12 post) - socket closed. Wanted: 2013 and 2014 revenue reports.
- https://www.commonsensemedia.org/... (LetterSchool, Writing Wizard, Letter Tracer reviews) - the fetch tool refused the domain. Wanted: parent reviews and cons.
- https://www.techspot.com/news/87278-... (Google removing three kids' apps for data collection, 2020) - 403, so not used.
- https://www.indiehackers.com/post/how-we-built-a-hindi-english-kids-learning-app... - 403.
- https://www.techli.com/?p=47958 (iTrace founder interview) - 404; the other techli link was a wind-power article.
- Reddit threads: search with site:reddit.com returned no reddit pages. Not reached.
- No LetterSchool founder interview found; only listing and company-data pages.
- Little Writer App Store page - 429.
- Apple's "App Store Improvements" page and the 2022 removals coverage appeared only as search results, not opened.

## Sources
S1 https://lescapadou.com/~lescapad/LEscapadou_-_Fun_and_Educational_applications_for_iPad_and_IPhone/About.html - L'Escapadou about page - undated - 2026-12-05
S2 https://news.ycombinator.com/item?id=6934352 (and hn.algolia.com/api/v1/items/6934352) - "My Experience in the Educational Apps Market, 2013 report", maker answering - 2013-12-19 - 2026-12-05
S3 https://news.ycombinator.com/item?id=6755740 - Ask HN how to succeed in educational apps market - 2013-11-18 - 2026-12-05
S4 https://news.ycombinator.com/item?id=47762556 - Show HN Early Reader - 2026-04-14 - 2026-12-05
S5 https://news.ycombinator.com/item?id=50022532 - Show HN Coolphabets - 2026-10-09 - 2026-12-05
S6 https://www.gamedeveloper.com/business/letter-taps---an-educational-indie-game-postmortem - Letter Taps postmortem - 2017 - 2026-12-05
S7 https://gamesbeat.com/5-lessons-from-fingerprint-on-kids-educational-games-for-ios-and-android/ - Fingerprint lessons - undated - 2026-12-05
S8 https://joanganzcooneycenter.org/?p=18237 - App Fairy talks to Originator transcript - undated - 2026-12-05
S9 https://apps.apple.com/us/app/writing-wizard-handwriting/id1305242235 - Writing Wizard listing, version history, reviews - live - 2026-12-05
S10 https://apps.apple.com/us/app/letterschool-learn-to-write/id481067676 - LetterSchool listing - live - 2026-12-05
S11 https://itunes.apple.com/us/rss/customerreviews/page=1/id=435476174/sortby=mosthelpful/json - 50 reviews of LetterSchool Block Letters, 2012-2025 - 2026-12-05
S12 https://adapty.io/paywall-library/letterschool-learn-to-write/ - paywall and revenue estimate - Oct-Nov 2026 - 2026-12-05
S13 https://www.producthunt.com/products/letter-tracing-abc-kids - Product Hunt launch and comments - about mid 2026 - 2026-12-05
S14 https://www.producthunt.com/products/tinytraces/reviews - Product Hunt TinyTraces - 2026 - 2026-12-05
S15 https://apps.apple.com/us/app/wet-dry-try-handwriting/id1527186072 - Wet-Dry-Try listing and reviews - live - 2026-12-05
S16 https://apps.apple.com/us/app/itrace-handwriting-practice/id645416621 - iTrace listing, notes, reviews - live - 2026-12-05
S17 https://itunes.apple.com/lookup?id=<id>&country=us (11 ids) - presence and last-update dates - 2026-12-05
S18 http://www.pocketgamer.biz/toca-boca-days-shuts-down-after-16-months-in-soft-launch/ - Toca Boca Days closure - 2025-08 - 2026-12-05
S19 https://omazingkidsllc.com/tag/good-apps-disappearing/ - Speech with Milo farewell - undated - 2026-12-05
S20 https://tidbits.com/2017/07/17/the-problem-with-abandoned-apps/ - abandoned apps - 2017-07-17 - 2026-12-05
S21 https://github.com/RobinL/letterpaths - FOSS TS library for cursive/handwriting geometry (MIT) - 2026 - 2026-12-05 (not used in findings; useful if a pre-cursive style is ever built)
S22 https://news.ycombinator.com/item?id=44717666 - author comment on designing for children - 2025-07-29 - 2026-12-05
S23 https://developer.apple.com/news/?id=5bcex7xf - Behind the Design: Pok Pok Playroom - undated - 2026-12-05
