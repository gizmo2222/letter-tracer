# User voice: ABC Kids Tracing, iTrace, Wet-Dry-Try, generic ABC-tracing apps
Sonnet 5.5, 2026-12-05. Pages opened: 15 web pages, plus 7 review pulls (Google Play internal review endpoint, free, no key; Apple RSS for one app). About 5,000 unique Play reviews and 141 App Store reviews were read by keyword tally; the 1-3 star ones and the "wish" ones were read by eye. Searches run: 13.

## Findings
F1. "Free, no ads, no purchases" is the top praise for the best-loved comparable. ABC Kids (Play): 257 of 1,881 reviews say it (14%; crude regex, so an upper bound), and 233 of the 1,536 five-star ones. iOS ABC Kids: 48 of 141. Third source: justuseapp (8 of 27) and the store listing itself. Strength: pattern. S1,S2,S3,S4.
F2. Ads in a kids' tracing app is the single biggest reason for 1-star reviews in the ad-supported rivals: BayBee ABC Kids 18 of 223 reviews at 3 stars or below name ads (8%), gamesforkids ABC Tracing Preschool 25 of 332 (7.5%), vs 0 of 186 for ad-free ABC Kids. Named harms: kids tap banners by accident, ads open the browser, ads before the game loads, a "subscribed but still ads" case. Strength: pattern. S2,S5,S6,S7.
F3. The next biggest negative is subscription / lock walls: 16 of 332 low reviews (gamesforkids, "can't unlock worksheets"), 4 of 223 (BayBee); Wet-Dry-Try is 2.4 stars from 41 ratings with a repurchase-after-platform-change complaint, locked letters and "can't create account"; iTrace gives 3 letters free then $3.99 / $4.99 month / $19.99 lifetime. No-account, no-paywall is a differentiator, not a given. Strength: pattern. S5,S6,S8,S9,S10.
F4. For the ad-free leader, low reviews are almost all breakage, not design: crash/freeze/will not open 16 of 186 reviews at 3 stars or below (9%, largest class), clustered on updates (Mar 2023 update removed the Next arrow and broke modes; May 2024 "can't trace capital letters"). Sound not working on iOS: 4-8 reviews, often the silent switch. Lesson: stability and boring reliability beat features. Strength: pattern. S2,S3,S4.
F5. Sound and speech are expected and mostly welcomed (ABC Kids has lion host, "well done", letter sounds), yet the complaints are specific: no way to mute (3 reviews, "wish I could mute it entirely"), a repeated "no no no" the child finds funny or hates (about 5 reviews of 1,881), voice with a vowel on the end ("ba" for b; schwa), short-vowel errors ("A is for ant" taught wrongly), American accent and "zee" for Australian kids. Sound is not a top complaint when missing in the ABC Kids sample (4 of 141 iOS reviews are sound-not-working bugs); the missing-sound complaint in CSM is about Alphabet Tracing giving "no feedback". Strength: some-to-pattern. S2,S3,S11,S12,S13.
F6. Two opposite strictness complaints exist, and the larger one is for too LITTLE checking. In the HWT-style app "123 ABCs Kids Handwriting" 9 of 242 reviews (3.7%) say it lets the child draw anywhere or does not tell right from wrong, and an OT says "wrong way to teach letter formation". CSM calls Alphabet Tracing "nothing checks whether tracing is correct" and Letter Tracer (Niftybrick) "no feedback". The too-strict complaint: Wet-Dry-Try reviewers say it rejects correct letters "even at the easiest sensitivity setting"; iTrace reviewers ask for adjustable difficulty; Australian review of ABC Kids warns very young children may get frustrated if they cannot follow the trace precisely; an OT blog says iWriteWords restarts the child when they stray, "may frustrate". Letter Tracing's best-liked behaviour: ABC Kids iOS 5-star reviewer values that it "only lets the kid trace in the correct motion" and starts over. Strength: pattern. S3,S8,S9,S12,S14,S15,S16,S17.
F7. Language and content asks dominate the "wish" reviews for ABC Kids: other languages 48 of 1,881 (2.6%; German, Tamil, Dutch, Hindi, Spanish), numbers/words/names mention 100 (5%; counts any use of the word, not only requests), custom word lists / spelling (iTrace's Custom Words and photos are praised by a tutor of 4-6s, 2017). Strength: some (the counts are crude). S2,S3,S8.
F8. Left-handed and stylus asks are small but specific: 4 ABC Kids reviews ask for a left-hand option (a left-handed boy confusing where a stroke starts for A; "instructions only for right handed kids"); 3 want the stylus (S Pen) to work; "tripod grip" worries in an Australian review. Strength: some. S2,S12.
F9. Child exit and accidental navigation: 19 of 1,881 ABC Kids reviews (1%) mention the child leaving the game, wanting a harder exit or a parent gate (a "14+3" style gate is praised); "Our story" video on the home page pulls a child away from tracing (single review, 2023). Strength: some. S2,S3.
F10. Parent progress view: wanted but rare. ABC Kids has 14 of 1,881 mentioning progress/report (about 0.7%); one review wishes it would "track progress". Wet-Dry-Try's reports are praised as "easy to read" but multi-child and detail cost $3.99 to $11.99 more. Teacher voice (iTrace, 2019) asks for writing guide lines and adjustable difficulty. Strength: some. S2,S8,S9,S18.
F11. Common Sense Media reviewers mark down feedback wording: iTrace's "too shaky", "out of bounds", "overextended" are "not necessarily helpful to say to kids". Strength: single. S19.
F12. Learning-value claims are checked by parents and teachers: wrong phonics (3 reviews, 2 specific), "bad" words in a matching game (1), a boy-vs-girl colour complaint (1, 2025). Strength: some. S3,S2.

## Candidates
- Keep and say plainly on the page: free, no ads, no accounts, works offline. This is the leading praise (F1) and the leading reason for leaving rivals (F2,F3). Exists in product; add a one-line statement near the top. F1,F2,F3.
- Never add banner ads, upgrade walls, locked letters, or accounts. F2,F3.
- Treat stability as the feature: any change gets the existing test suite and a reload check; keep the Next/previous controls (their removal in a rival is a cited rage point). Exists. F4.
- Optional sound, off by default or with a visible mute, letter name and sound only if the sound is right (pure consonants, no schwa, short vowels; offer UK accent). No sound is built; if added, mute is mandatory. Not a top complaint when missing. F5,F12. Medium priority.
- Tracing strictness as a single child-friendly setting ("easy / normal"), plus keep the gentle "Stay on the line!" wording; avoid shaming terms like "too shaky". Partly exists (70% accuracy rule, fixed). F6,F11.
- Left-hand option (start dot and arrow placement and hint wording) and stylus testing. Not built; small but concrete. F8.
- Parent gate or harder exit if any outbound link or setting is added; keep home screen free of distractions. Partly exists. F9.
- Custom words / the child's name tracing, then numbers: the most repeated next step in the rivals' wish lists (F7). Not built. F7.
- No-account progress view stored in localStorage (stars per letter, last traced); rare ask, cheap. Partly exists (star count). F10.
- Do not build: music-heavy mini-games bolted on (reviewers say they break and annoy); an in-app "meet characters" feed; any real-money or subscription feature. F2,F4,F9.

## Detail
Method. Google Play reviews were pulled with the public review endpoint behind the store page (relevance sort and newest sort, up to 5 pages of 200 each, deduplicated). This sample skews to 5 stars (82% for ABC Kids) because relevance sort favours them; counts are therefore per sample, not per store total. Themes are keyword tallies over review text and will over-count (for example "free" or "words"); I read the 1-3 star ones and the "wish" ones to confirm direction. Store totals: ABC Kids Play about 98K ratings, 4.58, 50M+ installs (S20); iOS 4.5 from 36K.

Per comparable.
- ABC Kids Tracing and Phonics (RV AppStudios), Play, n=1,881 unique, 2018-09 to 2026-12. Stars 1:82, 2:38, 3:66, 4:159, 5:1,536. Among the 186 at 1-3 stars: crash/not loading 16, tracing not accepted or confusing 10, languages 7, numbers/words/names 12, voice 5, paywall 3, ads 0. A string of March 2023 update complaints ("Next arrow gone", "first alphabet mode doesn't progress"). 2025-12 to 2026-06 low reviews: freezes, Tamil and Dutch missing, one "confusing for children to write letters". Some 1-star entries come from kids or siblings ("so angry"), not parents.
- ABC Kids iOS, n=141 (RSS, partly rate-limited), stars 1:9, 2:2, 3:7, 4:5, 5:118. Low ones: glitchy touch screen; "Delete our story" (2023); "no sound"; incorrect phonics ("A is for ant", schwa, 2023-ish); Next arrow removed (1.6.0 era). Developer pages claim no ads, no IAP, 25 languages, Teacher Mode and report cards.
- justuseapp page for ABC Kids (27 reviews): 18 positive, 4 mixed, 5 negative; sound-not-working 8 (several fixed by silent switch).
- BayBee "ABC Kids: Tracing & Learning" (a different app with a similar name), Play, n=898: stars 1:129, 2:32, 3:62, 4:88, 5:587. Ads dominate the low ones; one reviewer subscribed and still sees ads and cannot restore the purchase; "learning games should not be blocked by ads and subscription pay walls" (2026-11).
- gamesforkids "ABC Tracing Preschool Games", Play, n=1,696: stars 1:173, 2:59, 3:100, 4:187, 5:1,177. Low ones: banners, pop-ups to the web, locked worksheets, "ad-free with Play Pass" yet ads (2026-08).
- Piggy Panda "ABC Games: Tracing and phonics" Play n=203 (15 at 1 star; ads 5 of 24 low ones); idz "ABC Phonics Games" Play n=98 (19 at 1 star; paywall 4 of 26 low ones). Small samples.
- TeachersParadise "123 ABCs Kids Handwriting" (HWT-style, not the official Learning Without Tears app) Play n=242 unique, 2015-2019 mostly: stars 1:25, 2:9, 3:16, 4:61, 5:131. Low reviews: no check of correctness (several), no child lock, an OT saying formation is wrong, font changed ("new style of writing is terrible").
- iTrace (DevPocket) iOS: 4.4 from 2.5K ratings; only 4 reviews were readable (2017-2019): clean graphics and custom words praised; "self-correcting" praised by a teacher, who wants adjustable difficulty and guide lines; a mother bought the full app. Pricing now: 3 letters free, $3.99 unlock, $4.99 monthly, $19.99 lifetime. RSS pull failed (empty), so no volume. Version history: "Large Letters mode for easier tracing" added Mar 2023 (a hint children need larger letters).
- Wet-Dry-Try Handwriting (official Learning Without Tears), iOS: 2.4 from 41 ratings; four readable reviews (2021-2022): rejects correct letters even at easiest sensitivity; must close and relaunch; locked letters in order; repurchase after platform change; "Can't Create Account". Common Sense Media (older iPad app): paid $6.99, audio coach, 3-star level that tightens accuracy, progress report with four error categories "easy to read", more reporting and extra students are paid add-ons ($3.99 to $11.99). Reviewer says "worth the price" for consistency.
- No official Learning Without Tears Wet-Dry-Try app was found on Google Play.

Teacher and OT voice (small).
- OT blog (Miss Jaime OT): LetterSchool "very forgiving" (a wobbly line still shows a perfect one) so precision must be practised elsewhere; iWriteWords strict restart, optional ABC song "somewhat distracting"; Dexteria "might be frustrating for little ones"; Writing Wizard offers D'Nealian, Zaner-Bloser and HWT fonts and a "5-star" mode. Date not shown.
- Australian Council on Children and the Media on ABC Kids (2017): very young children may get frustrated if they cannot follow the trace; American accent; letter names over sounds; finger tracing vs pencil grip at 5-6; recommends co-play; "only 10 of the 26 letters were played".
- CSM Alphabet Tracing: shows stroke order with an animated train, but nothing constrains drawing; CSM Letter Tracer (Niftybrick, v2.0.1, 2020): man, woman or child voice, or off; "does not offer feedback on whether the letter... has been formed correctly".

Short quotes (Play, 2018-2026, no names).
- "I wish I could mute it entirely" (ABC Kids, 2019).
- "Please add lefty option" (ABC Kids, 2022).
- "Wish it would track progress" (ABC Kids, 2019).
- "Doesn't tell you if you've written the letter correctly" (HWT-style app, 2016).
- "Kids accidentally touches them every 5 seconds" (gamesforkids, 2024).
- "learning games should not be blocked by ads" (BayBee, 2026).

Disagreement. Sources disagree on strictness: CSM and the HWT-style reviews want correctness checks; Wet-Dry-Try and Australian reviewers report frustration at rejection. I believe both: they split by child age and by false rejections. Complaints about being too strict are mostly about false rejections of correct tracing (reliability), not about demanding correctness; so a checked-but-forgiving mode, tuned by watching a child, matches the existing backlog item.

## Not reached
- Reddit threads: web search (site: and keyword) returned no Reddit pages at all; direct access refused per sources.md. Wanted parent threads on tracing apps.
- Apple RSS reviews for iTrace, ABC Alphabet Tracing, Critical Matter, Wet-Dry-Try returned empty (rate-limited); only ABC Kids gave 141.
- apps.apple.com for KidloLand ABC Kids Tracing Phonics Songs (id 1329898166) and ABC Letter Tracing (id 416326981): HTTP 429. Wanted ratings and IAP.
- Google Play pages themselves: no review text in the fetch result; used the review endpoint only for 7 app ids. No Play id found for iTrace or Wet-Dry-Try.
- justuseapp for Wet-Dry-Try: 404; appfollow page: aborted; educationalappstore: fetched but summary only.
- Common Sense parent review text for Wet-Dry-Try, iTrace, Alphabet Tracing: pages show counts but not text.

## Sources
S1 https://apps.apple.com/us/app/abc-kids-tracing-phonics/id1112482869 - App Store listing and 4 reviews (2018-2025) - opened 2026-12-05.
S2 Google Play review endpoint for com.rvappstudios.abc_kids_toddler_tracing_phonics - 1,881 unique reviews 2018-09 to 2026-12 - pulled 2026-12-05.
S3 https://justuseapp.com/en/app/1112482869/abc-kids-tracing-phonics/reviews - aggregator, 27 reviews - 2026-12-05.
S4 iTunes RSS customer reviews id 1112482869 - 141 reviews - 2026-12-05.
S5 Google Play review endpoint com.gamesforkids.preschoolworksheets.alphabets - 1,696 reviews - 2026-12-05.
S6 Google Play review endpoint com.baybeebrains.abckids - 898 reviews - 2026-12-05.
S7 Google Play review endpoints com.kids.learning.abc.games (203), com.idz.learnenglish (98) - 2026-12-05.
S8 https://apps.apple.com/us/app/itrace-handwriting-practice/id645416621 - listing, pricing, version history, 4 reviews 2017-2019 - 2026-12-05.
S9 https://apps.apple.com/app/wet-dry-try-handwriting/id1527186072 - listing, 4 reviews 2021-2022, 2.4 from 41 ratings - 2026-12-05.
S10 https://www.commonsensemedia.org/app-reviews/handwriting-without-tears-wet-dry-try-suite-for-capitals-numbers-lowercase - CSM review (app released 2013, updated 2022) - 2026-12-05.
S11 https://childrenandmedia.org.au/app-reviews/apps/abc-kids-tracing-phonics - review 2017-02-25 - 2026-12-05.
S12 https://www.commonsensemedia.org/app-reviews/alphabet-tracing - CSM review - 2026-12-05.
S13 https://www.commonsensemedia.org/app-reviews/letter-tracer-preschool-letters-writing-practice - CSM review (v2.0.1, 2020) - 2026-12-05.
S14 https://missjaimeot.com/ten-best-apps-for-handwriting-with-kids/ - OT blog, date not shown - 2026-12-05.
S15 Google Play review endpoint com.teachersparadise.fingertracing004 - 242 unique reviews 2015-2019 - 2026-12-05.
S16 https://www.commonsensemedia.org/app-reviews/wet-dry-try-... (same as S10) - strictness levels.
S17 https://apps.apple.com/us/app/abc-alphabet-tracing-letters/id1205131704 - listing, 4 unrelated reviews, 4.1 from 5.1K - 2026-12-05.
S18 https://www.educationalappstore.com/best-apps/5-best-letter-tracing-apps-for-kids - roundup, no user voice - 2026-12-05.
S19 https://www.commonsensemedia.org/app-reviews/itrace-handwriting-for-kids - CSM review - 2026-12-05.
S20 https://play.google.com/store/apps/details?id=com.rvappstudios.abc_kids_toddler_tracing_phonics - Play page (4.58 from 98,437 ratings via page metadata) - 2026-12-05.
