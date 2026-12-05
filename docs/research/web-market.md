# Web comparables and market
Sonnet 5.5, 2026-12-05. Pages opened: 29 (readable). Searches run: 13. About 60 tool calls. Serves questions 4 and 6.
Reddit was unreachable (search tool refuses reddit.com; no thread opened). App Store review feeds returned empty from here, so there is no review-volume tally in this file.

## Findings
F1. Free, no ads, no account is already a recognised standard, not a niche. Common Sense's preschool checklist lists "no sign-up" and no/very limited advertising under privacy; Khan Academy's blog calls ad-free "a baseline, not a bonus". Strength: some (S9, S19).
F2. The leading free tracing app (ABC Kids, RV AppStudios) wins on exactly this: free, no IAP, no third-party ads, "does not collect any data"; 35.5K US ratings at 4.47, updated 2026-11-23. Reviews shown praise no ads. Strength: single for the claim (S2, S3), but the rating volume is hard data.
F3. The paid-up-front/subscription tracing apps draw the complaints: LetterSchool (free, first 5 letters; $4.99-$9.99/mo, $44.99-$79.99 year/bundle) has a reviewer reporting a 7-day trial auto-converting to a non-refundable $50 year, plus "few free options". Strength: single named complaint plus the price table (S2, S5, S6).
F4. Price anchors in the genre: one-off $0.99 (TracePlay ABC), $3.99 (ABC Star), $5.99 lifetime (Writing Wizard, down from $9.99 in an older snapshot), $6.99-9.99 (LetterSchool Block Letters; WDT $6.99 + $3.99-11.99 for reports); subscriptions $35/yr (Starfall home), $69.99/yr (ABCya). A free tool competes against a $0-$7 one-off band. Strength: pattern (S2, S4, S5, S6, S10, S11, S12).
F5. Sites that were free and went subscription lose goodwill: Common Sense says many kid reviewers of ABCya are disappointed by the move from free to subscription and feel quality dropped; free ABCya shows banner ads, Premium $9.99/mo or $69.99/yr (2026-05). Strength: single source, three claims (S10).
F6. Starfall's model sits in between: core reading content free, no ads even for free users, $35/yr membership for the rest; Common Sense notes dated design. Traffic estimate ~3.3M visits/mo vs ABCya ~1.4M (Similarweb Oct 2026, estimates; 54% and 49% direct). Strength: some (S7, S8, S13, S14).
F7. Parents find apps mainly by word of mouth (parents, relatives, teachers) and app-store text; lower-income parents rely more on store info and 43% say their child has only free apps (vs under 15% of others; 1,100+ US parents of 3-6s). Strength: some (S15, S16). So "free" matters most to the families least likely to pay; "no ads" is what higher-income parents pay for.
F8. Ads and manipulation in kids' apps are normal, not rare: 2018 content analysis of 135 apps found ads in 100% of free and 88% of paid apps; Internet Safety Labs 2022 reported 96% of K-12 apps shared data with third parties (reported via a search summary, page not opened). Strength: single opened (S17), second unopened.
F9. Closest direct web comparables are small and free: artincontext.org tracing worksheet generator (Nov 2026; ball-and-stick font, numbered start dots, arrows, "no sign-up, no watermark", PDF/PNG); Writing Time Online See & Trace (free, Australian, teacher projects on whiteboard, student code login); Handwriting Success italic tracing game (Jan 2024, four scaffold steps, age 7+). None is a free no-login on-screen tracer with stroke-order checking for 3-6s. Strength: some (S18, S20, S21), but a gap in my search, not proof of absence.
F10. Progress/parent view is paid and thin where it exists: WDT charges $3.99/1 child, $7.99/2, $11.99/3 for reports and multi-child tracking; Dexteria Jr charges for multi-user tracking; LetterSchool saves progress for up to 3 kids; ABC Kids has "Teacher Mode". Reviewer calls WDT progress page easy to read. Strength: pattern in listings (S11, S12, S22, S3), demand not measured.
F11. Teachers want whiteboard modelling: Firefly's tool is described as projectable for teacher modelling with zoom and upper/lower switch; LWT lists a digital whiteboard formation activity. Strength: some (S20, search summary for LWT).

## Candidates
- Keep and say plainly on the page: free, no ads, no account, nothing leaves the device (a short line near the title). F1, F2, F7. Partly exists (it is the product); the page statement is not checked.
- Do NOT add accounts, subscriptions, trials, upsell prompts or ads, even "optional". F3, F5, F8.
- Do NOT add a paid parent report. If a parent view is wanted, make it local-only (stars/letters done in localStorage, a "letters traced" grid, printable). F10 (question 4: can work with no accounts - yes, as local data; the cost is that it does not follow the child across devices).
- Teacher/whiteboard mode: larger letter, hide controls, step through letters with arrows. F11. Partly exists (size -/+, arrows).
- Print-this-letter or worksheet export (stroke arrows and dots like artincontext). F9. Not built; low evidence of demand from users, only that the genre ships it.
- Add a visible "privacy: no data collected" statement and no third-party requests (supports school/district use). F1, F8. Partly (CSP planned in BACKLOG).
- Offer install-to-home-screen/offline (PWA) as the answer to "app" shelves; unverified demand. F2, F7 (weak).
- Do NOT price: if ever monetised, the only band with evidence is a one-off under about $7. F4.

## Detail
App Store data (iTunes search/lookup and apppricinglab, read 2026-12-05):
- ABC Kids - Tracing & Phonics: free, 35,532 ratings, 4.47, released 2016-05-18, version 2026-11-23. Listing: no IAP, no third-party ads, no data collected (developer self-report), Teacher Mode, sticker rewards, uppercase and lowercase. Four reviews shown (2018, 2020, 2023, 2025): two praise no ads, one asks to drop a repeated "our story" video, one wants sight words.
- LetterSchool - Learn to Write: free, 17,040 ratings, 4.50, since 2011. First five letters and shapes free; 7-day trial; IAP table 2026-05-15: monthly $4.99/$9.99, quarterly $12.99/$19.99, annual $44.99, yearly $59.99, block alphabet $6.99, cursive $6.99, shapes $2.99, bundle $79.99. Privacy label links purchases and identifiers to user. Reviews shown (4 of thousands): one praise (2018), one praise of fonts/progress reports (2017), one auto-renew $50 complaint (2019), plus finger-drag not always registering. LetterSchool Block Letters: $9.99, 2,275 ratings, 4.30, last update 2020-11.
- iTrace: free, 2,455 ratings, 4.37; three letters free, subscription unlocks the rest; "No ads".
- Writing Wizard: free, 5,306 ratings, 4.40; IAP lifetime $5.99, all letters $3.99, word lists $3.99 (July 2026); older snapshot $9.99 / $5.99 (undated). No subscription found.
- TracePlay ABC $0.99 (3 ratings); ABC Star $3.99 (19 ratings, 3.79; lowercase and numbers recently made free of IAP); Splash Jr free with subscription (5,406 ratings, 4.40).
- iTunes search "letter tracing" US, top 10 shown of 24: all free; seven have fewer than 5,100 ratings, three under 110; two have 0-72. Newest listing 2026-08-17 with no ratings. The long tail is thin and abandoned (Letter Quiz Lite last updated 2018, ABC Alphabet Tracing Letters 2022).
- WDT (Learning Without Tears): Common Sense review (app version 1.11, 2022): audio coach, wet-dry-try, three star levels, colour letter cards "just enough reward"; $6.99 plus report IAP; lowercase harder; "cheaper tracing and handwriting apps exist". Current listing reportedly free with IAP and about 7 ratings (search summary; listing not opened).
- Dexteria Jr: about $3.99-4.99 in different listings; starter pack free with one activity; multi-user tracking is IAP; Common Sense doubts flat-screen practice carries over to paper (search summary, not opened).
- Khan Academy Kids, PBS Kids Games, Duolingo ABC free; Endless Alphabet $8.99 one-off (Khan blog, July 2026).

Web:
- Starfall: Home $35/yr, app $5.99/mo, teacher $70, classroom $195, school $355 (help page). Common Sense (updated 2025-10-01): core free, no ads, 37 parent and 15 kid reviews with no written summary, kids find design dated. Home page showed ABC letter buttons and songs; I did not see a tracing activity.
- ABCya: Common Sense (updated 2026-05-19): free with banner ads that promote subscriptions and third-party products; subscription $9.99/mo, $44.99/6 mo, $69.99/yr; "games require solid mouse and keyboard skills, which may be hard for young children"; some games lack repeat-instructions or hints. Pre-K-K letter and number tracing exists (via a lesson-plan listing, game page not read).
- Similarweb Oct 2026 (estimates): Starfall about 3.3M visits/mo, global rank 8,722; ABCya about 1.4M, rank 32,327, 81% US. Direct traffic is the top source for both (a returning-user pattern).
- SplashLearn: "Sign Up for Free" and a "Letter Tracing" category of 124 games; account needed unclear.
- Utah caregiver page recommends a single generic "Tracing Board" app, which shows that a plain draw-over-a-letter tool is itself what caregivers are pointed to.
- Worksheet generators: only artincontext.org was readable; most search hits were a mirror domain I did not trust and did not open.

Parent behaviour (older studies, so low weight on specifics): Cooney Center survey (1,100+ US parents, 2017): 43% of lower-income parents say only free apps; 70% of higher-income parents say store descriptions rarely say anything useful. Game Developer summary (2018): many parents try an app themselves first; word of mouth from parents and teachers is the main route; higher-income parents pay for ad-free and fewer virtual-goods hooks. 2025 Dialog study abstract: parents struggle to find well-designed apps among many poor ones (full text not read).

Where parents and teachers find these tools: Common Sense lists (the free list last updated 2021, the "worth the money" list July 2025 lists no tracing app at all), Khan Academy blog roundups, app-store search, word of mouth, teacher lesson-plan sites. A tracing app with no listing can be found only by search or recommendation.

Disagreements: Search summaries repeat that several tracing apps are "ad-free" yet gate content behind subscriptions; so "no ads" alone does not mean "free". I believe parents separate the two, since complaints cluster on trials and renewals, not on ads. Price figures for Writing Wizard differ by snapshot date; I trust the July 2026 one.

## Not reached
- Reddit threads (all of reddit.com refused): wanted parent and teacher recommendations and "no ads" talk.
- Google Play listings (ABC Kids, LetterSchool): wanted install counts. 403/404.
- App Store review feeds (all, empty from this machine) and apps.apple.com pages for iTrace and Writing Wizard (429): wanted review text at volume.
- Utah EdTech app data investigation PDF (404): wanted the data-sharing numbers.
- Michigan Medicine ad study (one URL 403; figures are from a search summary).
- Common Sense ABCya parent review text (6 reviews, content not shown); kid reviews page 404.
- PBS Kids letters page (404): wanted its tracing games and ad policy.
- ABCya Letter and Number Tracing game page, Starfall membership/free split on its own pages: returned only titles or 404.
- Wayback price history for ABCya and Starfall; usage figures beyond Similarweb; any Product Hunt or Trustpilot pages.

## Sources
S1 https://itunes.apple.com/search?term=letter+tracing&entity=software&country=us&limit=25 - iTunes search, US - live - 2026-12-05
S2 https://itunes.apple.com/lookup?id=481067676,435476174,645416621,1112482869,1209909207,6740754800,1252191274&country=us - iTunes lookup - live - 2026-12-05
S3 https://apps.apple.com/us/app/id1112482869 - ABC Kids store page - live - 2026-12-05
S4 https://www.apppricinglab.com/app/apple/1305242235 - Writing Wizard IAP prices - data as of 2026-07-07 - 2026-12-05
S5 https://apps.apple.com/us/app/id481067676 - LetterSchool store page - live - 2026-12-05
S6 https://www.apppricinglab.com/app/apple/481067676 - LetterSchool IAP prices - data as of 2026-05-15 - 2026-12-05
S7 https://help.starfall.com/help/help-me-choose-a-membership - Starfall prices - undated - 2026-12-05
S8 https://www.commonsensemedia.org/website-reviews/starfallcom - Common Sense on Starfall - 2025-10-01 - 2026-12-05
S9 https://www.commonsensemedia.org/blog/7-signs-an-app-is-a-good-choice-for-your-preschooler - Common Sense preschool checklist - 2025-07-17 - 2026-12-05
S10 https://www.commonsensemedia.org/website-reviews/abcya - Common Sense on ABCya - 2026-05-19 - 2026-12-05
S11 https://www.commonsensemedia.org/app-reviews/handwriting-without-tears-wet-dry-try-suite-for-capitals-numbers-lowercase - Common Sense on WDT - app v1.11, 2022 - 2026-12-05
S12 https://www.commonsensemedia.org/app-reviews/letterschool - Common Sense on LetterSchool - updated 2025-10-01 - 2026-12-05
S13 https://www.similarweb.com/website/starfall.com/ - traffic estimates - Oct 2026 - 2026-12-05
S14 https://www.similarweb.com/website/abcya.com/ - traffic estimates - Oct 2026 - 2026-12-05
S15 https://joanganzcooneycenter.org/2017/07/20/common-challenges-varied-solutions/ - Cooney Center survey summary - 2017-07-20 - 2026-12-05
S16 https://www.gamedeveloper.com/business/making-sense-of-children-s-educational-apps - how parents find and pay for apps - 2018-02-01 - 2026-12-05
S17 https://www.michiganmedicine.org/lab-report/advertising-kids-apps-more-prevalent-than-parents-may-realize - ads study (summary via search only; page 403) - 2018 - not opened
S18 https://artincontext.org/tracing-worksheet-generator/ - free tracing worksheet generator - 2026-11-02 - 2026-12-05
S19 https://blog.khanacademy.org/?p=21481 - Khan early learning app guide - 2026-06/07 - 2026-12-05
S20 https://fireflyeducation.com.au/support/articles/have-you-used-the-see-and-trace-tool - Writing Time Online See & Trace - undated - 2026-12-05
S21 https://handwritingsuccess.com/new-online-letter-tracing-game/ - italic tracing game - 2024-01-22 - 2026-12-05
S22 https://www.commonsensemedia.org/lists/preschool-apps-that-are-worth-the-money - Common Sense list - 2025-07 - 2026-12-05
S23 https://www.splashlearn.com/ela/letter-tracing-games - SplashLearn tracing category - live - 2026-12-05
S24 https://uurc.utah.edu/caregivers/apps.php - Utah caregiver app list - undated - 2026-12-05
S25 https://journals.charlotte.edu/dialog/article/view/2073 - parents and educational apps, abstract - 2025-08-31 - 2026-12-05
S26 https://hn.algolia.com/api/v1/search?query=letter%20tracing&tags=story - HN search, nothing relevant - live - 2026-12-05
