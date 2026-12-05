# Onboarding, accessibility, platform and input (sound, handedness, stylus, motor skill, kids privacy)
Model Sonnet 5.5, 2026-12-05. Pages opened: 37 (14 App Store product pages read through their embedded reviews, 8 reviews each = 112 reviews; 23 other pages). Searches run: 14. About 55 tool calls.
Review counts are of the 8 reviews an App Store page embeds, not of all reviews. Reddit, Google Play and the iTunes review feed did not answer (see Not reached), so parent voice here is App Store only.

## Findings
F1. Letter-name speech is expected and its absence is asked for (4 of 112 reviews read, plus 1 Common Sense page). pattern - S10, S11, S12, S13, S6
F2. Letter SOUNDS spoken wrongly are the specific sound complaint: an added "uh" (/suh/, /buh/, /fah/). 4 of 112 reviews across 3 apps, all from teachers or phonics-aware parents, plus Common Sense on a fourth. pattern - S14, S15, S16, S17
F3. Web Speech (speechSynthesis) cannot be trusted for phonics sounds and is uneven even for names: iOS exposes only some voices and lost good ones in iOS 18, Chrome desktop voices need the internet, Android varies by phone, Edge on Android returns no voices. Isolated phonemes via TTS are my inference (no source tested it). pattern - S1, S2, S3, S4
F4. Speech needs a tap first: Safari on iOS always required a user gesture, and Chrome moved to the same rule for autoplay. Speak from the touch handler, never on load. some - S5, S3
F5. Sound that breaks or cannot be muted is a real complaint: "No sound even though ticked", "I can't get the sound to come on", audio ignoring the device volume. 3 reviews of 112 plus one search snippet (unopened). some - S10, S18
F6. Guidance for pre-readers agrees: pair every spoken cue with a visual, keep sound essential only, and children may not know how to turn sound back on once muted; give narration an off switch. some (2 design guides, 1 Common Sense page) - S7, S8, S6
F7. Pre-readers need the first screen to show what to do. One 2026-11 review: the app "doesn't do a good job of explaining" the task, parent had to sit beside the child. Letter Tracer already has the pulsing numbered start dot; no review asked for text help. single - S19
F8. Finger versus stylus is contested. OT sources say use a stylus (posture, grip). The one RCT-style result I could find (secondhand, abstract only) says preschoolers who practised with a finger wrote more letters correctly on paper than the stylus group; a second study found stylus no better than marker or finger for ages 2-5. I believe the research for ages 3-6: keep finger first, treat stylus as a bonus. some - S20, S21, S22, S23
F9. Stylus-only demand is tiny: 1 review (2022) asked to disable touch so a child's palm does not mark the canvas while using an Apple Pencil. Palm rejection is the thing OTs name as the sticking point. Letter Tracer already ignores a second finger or palm (exists). some - S12, S24
F10. Left-handed support exists as a setting in several paid apps (iTrace, Little Writer pro tier, Cursive Writing Wizard) and Common Sense calls iTrace's "alternate version for lefties" impressive; 0 of 112 reviews complain about left-hand use. OT advice is physical (page tilt, put the model on the right). Demand is low, evidence of need is thin. some - S25, S26, S27, S28
F11. Do-not-build signals seen in these reviews: re-purchase after reinstall or update (4 reviews, 3 apps), misleading "membership" button (1), a promo video the child keeps tapping (1), "no ads", "no data", "full version is free" cited as the reason for a 5 star (5 reviews). pattern - S10, S13, S29, S30
F12. Layout breakage on new phones and sizes makes children stuck: letters zoomed past the screen, "can't exit" on iPhone X, a home button easy to hit by accident (6 reviews across 4 apps). Letter Tracer's resize and rotation handling is already built (exists). pattern - S13, S29, S30, S31
F13. Privacy: law and parent worry both point to "collect nothing". FTC guidance says an app that only uses data stored on the device and never sends it is not collecting personal information; a child's voice recording is personal information (so no voice input). Common Sense 2023: about 73 percent of 200+ popular apps monetise kids' data. 1 App Store review thanked an app for no data and no ads. some - S32, S33, S19
F14. OT and teacher reviewers value correct stroke order and complain when it differs from their program (4 reviews: HWT lowercase b, an OTR/L on an uppercase M, diagonal block letters, "misformed"). Serves Q5; for this angle it means a handwriting-style note, not a sound feature. some - S10, S15, S34

## Candidates
C1. Spoken letter NAME on show and on completion (speechSynthesis, tap-started, feature-detected, silent if no voice). Not built. F1, F3, F4
C2. Spoken PRAISE as short fixed phrases, not generated per event. Not built. F1, F6
C3. Letter SOUNDS only as recorded clips, never TTS, and only if a clean /s/ not /suh/ can be recorded (26 short clips; check file size against the one-file rule). Otherwise skip. Not built. F2, F3
C4. A visible sound on/off button, remembered in localStorage, default on at first tap but never autoplay; always pair speech with the existing visual cue. Not built. F5, F6
C5. Speak inside the pointer handler and handle cancel and onerror, with a timeout to recover when iOS leaves speech stuck. Not built. F3, F4
C6. Do not add stylus-only mode or a left-hand mode yet; consider a one-line option later to stop touch ink when a pen is used (pointerType check). Partly exists (palm and second finger ignored). F8, F9, F10
C7. Keep finger as the default input. Do not require or advertise a stylus. F8
C8. Do not add voice input or recording of any kind (child's voice is personal data). F13
C9. Keep the no-account, no-ads, no-purchase, no-network promise visible on the page itself; it is a reason people give for 5 stars. Exists in the product, not stated in the app. F11, F13
C10. Do not add promo or "our story" links or videos inside the tracing screen. F11
C11. Test first-run on a phone-size, notched and rotated viewport; keep the exit and navigation controls away from the bottom edge where wrists rest. Partly exists (resize and rotation tests; not the wrist-edge point). F12, S8
C12. A handwriting-style choice is an OT/teacher ask; leave to the Q5 angle. F14

## Detail

### Sound: what users said (App Store reviews opened)
Missing or wanted:
- iTrace (583678381), 2017-05: parent of a 3 year old, "would be awesome if it would say the letter she's working on". iTrace 2020-03: "The letter name and sound after each writing would be a good bonus option."
- ABC Letter Tracing (416326981), 2012-08: "Maybe add sound or a sticker page for when they get something correct." 2011-10: asks for "Good job!" or "Try again" feedback.
- Common Sense on iTrace: kids hear only the letter name; "doesn't sound it out"; reviewer says sounds would add learning value (S11).
- Common Sense on Letter Tracer Preschool (S6): narrator can be man, woman, child, or off. Common Sense also notes it gives no feedback on formation.
Wrong sounds:
- Dave and Ava ABC Tracing (1280283742): 2019-09 first and second grade phonics teacher, "many of the sounds have the schwa". 2020-05: "They are teaching the kids to say duance instead of dance." Both rate 2 stars.
- Phonics Island (554102317), 2022-11, 1 star: "B says buh is incorrect".
- Endless Alphabet (591626572), 2019-04, 3 stars: letter F "Fah" instead of just an F.
- Common Sense on ABC Playground Pro (S16): p should not have a vowel after it; no long vs short vowels.
Sound broken:
- Little Writer (515890480), 2018-05, 2 stars: "I can't get the sound to come on". ABC Kids, ie storefront, 2017-05: "No sound even though ticked in settings?" (1 star, same page also has a 2021 "No picture just sound?").
- Search snippet only (page not opened): an EduKitty review said audio ignores system volume and narration vanishes until reboot. Not counted.
Weighing: the schwa complaints come from teachers (phonics, 1st/2nd grade, OTR/L in another), so they matter more than the count suggests. Praise for sound was rare in this sample; the strong 5-star reviews praise "no ads", "teaches correct strokes", "free".

### Web Speech facts (what each browser does)
- Readium compatibility notes (S1, April 2024 data): iOS uses the Safari engine for every browser; Safari hides downloadable voices and reports every voice as default; Chrome desktop has 19 preloaded voices, online only, bug with utterances over 14 seconds (names and letters are far shorter); Android Chrome lists voices whose packs are not installed and falls back to an English voice; Edge on Android returns an empty list; Firefox ships no voices of its own on desktop.
- Apple developer forum (S2): September and October 2024, voices present on iOS 17 and in the iOS 18 simulator were missing on real iOS 18 phones; no Apple answer on the page. Two reporters.
- MDN (S3): voices load asynchronously, so use the voiceschanged event; baseline widely available since 2018.
- WebKit bug 223473 (S5, 2021-03, fixed): speech on iOS always required a user gesture. Chromium blink-dev (S35, 2018-09): speak() would fail without prior user activation because the API was "actively being abused" (about 30 popular origins autoplaying, mostly ads).
- Search snippets, pages not opened: WebKit bugs about onend not firing after cancel on iOS 13.4.1, and events unreliable when speaking right after cancel. Treat as leads for testing.
- My inference (not sourced): TTS engines say "ay" for the letter A and tend to add a vowel to isolated consonants, so names are workable but phonics need recordings. The Dave and Ava reviews show that even a commercial app with recordings gets this wrong.

### Input: finger, stylus, palm, motor skill
- Kirkorian et al. 2019, Developmental Psychology (S22): 73 children aged 2-5 copied shapes with marker, stylus, finger. Codable drawings 61 percent marker, 59 stylus, 66 finger; finger closed the gap for younger boys. High-quality drawings did not differ by medium (31, 27, 25 percent). Adults did better with marker or stylus. Not a letter study; feedback not tested.
- Patchan and Puranik 2016, Computers and Education (S21 is only a forum repost of the abstract; paper not opened): ages 41-65 months, 8 weeks, paper vs tablet finger vs tablet stylus; finger group wrote more letters correctly on a paper post-test than stylus group; stylus about equal to paper; immediate iPad feedback did not help. Single, secondhand.
- OT guidance (S24 NHA, S23 Hand Righter authors, 2023-08): use a stylus for grip and posture; palm rejection is "typically the sticking point with therapy apps"; Hand Righter deliberately does not support finger. Understood (S36): HWT Wet-Dry-Try starts with finger, stylus later.
- Disagreement: OTs (grip, posture, school-age children) versus preschool data (finger better or equal). Letter Tracer's users are 3-6, so I follow the data; I would still not block a stylus.
- Writing Wizard review 2022-08: asked for pen-only mode because the child kept resting a hand on the screen.
- Motor-skill pages: Dexteria Jr (624918435) OT reviews (2013, 4 of 8) value levels and a choice of starting level for tracing ("choose the starting level for the tracing"); iTrace progress terms "too shaky", "out of bounds", "overextended" were called unhelpful for children (S11). NHS Cambridgeshire (S37): children "make the movements without tracing or copying to learn them"; apps are a fun supplement; NHS and OT pages push multisensory practice and paper transfer.

### Left-handed
- iTrace: parent chooses left or right preference; each letter has an alternate for lefties (S11, S27). Little Writer lets lefties customise paths in a paid tier (search snippet). A 2020 iTrace AU review praises that it "doesn't let you form the letter incorrectly" and shows start and direction.
- OT Toolbox (S28): lefties tend to work right to left; keep the model on the right so the hand does not cover it; tilt paper 30-40 degrees. NHS (S37): sticker on the left of the page to mark the start. Nothing about screens.
- 0 of 112 reviews mention left-handedness as a problem. A $1.99 left-handed cursive app has 3 ratings, average 1.3 (S26).
- Implication: the hand covering the model is the real issue on a phone; Letter Tracer draws the guide under the finger. Not a tallied complaint, so no candidate beyond a note.

### Onboarding and exits
- LetterSchool (481067676) 2026-11-30, 1 star: kindergartener, app "doesn't do a good job of explaining what children are supposed to do". Same app 2020-05: B drag snaps back to the start after half way, an adult tried for 5 minutes. LetterSchool block (435476174) 2018 and 2021: letter H freezes, child frustrated (2 reviews).
- ABC Kids 2020: parent praised that the exit X is faded and must be dragged (so a child cannot leave by accident); 2023-10: a promo video on the home page the child taps over and over.
- Endless Alphabet 2023-09: home button easy to hit while dragging letters. Phonics Island 2019 and Dexteria 2018: "can't exit" on iPhone X. Dave and Ava 2018 and 2026: zoomed letters, child "can't see where you're dragging".
- Google building-for-kids (S7): avoid text-only buttons, keep navigation visible, use visual hints (arrows, pulses) not text after a wrong answer, avoid multi-finger and pinch gestures. Sesame Workshop 2012 (S8): tap as core gesture, keep hotspots off the bottom edge where wrists rest, spoken dialogue with visual reinforcement; narration on or off. NN/g and Google Cooney snippets were search results only.

### Privacy and kids rules
- FTC COPPA FAQ (S32, opened first 100,000 of 141,863 characters): covers online services directed to children under 13 that collect personal information; F.5 says an app that only interacts with data on the device that is never transmitted is not collecting; persistent identifiers (cookies, IP, device ids) and audio of a child's voice are personal information; the old audio exception is for replacing typed words and prompt deletion.
- Amended rule (search results only, Federal Register not opened): published 2025-04-22, effective 2025-06-23, full compliance by 2026-04-22. I did not verify details.
- Common Sense 2023 (S33): over 200 apps, about 73 percent monetise kids' data in some way.
- Letter Tracer: no accounts, no network calls, localStorage only. Consequence for sound: speechSynthesis with a remote-capable voice may send the text to the browser vendor's server (my general knowledge, not MDN-confirmed); the text is only a letter name, so low risk, but say so in the README if added. Do not use microphone features.

### Alternatives praised or named for no-ads and free
ABC Kids - Tracing & Phonics: four 5-star reviews (2018, 2020, 2025, 2026) cite no ads, full version free, teaches strokes; one 2023 teacher (30 years, reading disorders) praised "correct strokes" and says preschools often do not teach strokes. Writing Wizard and iTrace reviews from teachers, COTAs and special-education staff praise stroke-order, adjustable arrows and word lists.

## Not reached
- Reddit threads (site:reddit.com searches returned no reddit URLs; direct access refused per sources.md). Wanted: parent threads on sound, mute, left-handed tracing.
- iTunes review RSS (`/us/rss/customerreviews/.../json` and xml): returns the feed shell with zero entries for every app tried (Writing Wizard, iTrace, Little Writer, LetterSchool, ABC Kids, Khan Academy Kids, Instagram), on 2026-12-05. sources.md says it answers; it does not now. I used the product pages' embedded 8 reviews instead. Other storefronts (gb, ca, au, in, ie) mostly returned no data (rate limit); only 3 extra reviews read.
- WebFetch of apps.apple.com returned HTTP 429 several times; curl to the same pages worked.
- Google Play pages and reviews not tried. Wanted: Android voice and sound complaints.
- Patchan and Puranik 2016 paper itself (ScienceDirect, doi 10.1016/j.compedu.2016.07.007): only secondhand abstract text seen.
- Federal Register COPPA final rule text and law-firm summaries: seen only as search snippets.
- WebKit bugs 211776, 218815, 191745 and the EduKitty review page: search snippets only.
- NN/g children's website article and Joan Ganz Cooney Center page reached only as search results (the Sesame Workshop paper at joanganzcooneycenter.org/?p=19607 was opened).

## Sources
S1 https://readium.org/speech/docs/WebSpeech.html - browser and OS voice compatibility notes - data April 2024 - opened 2026-12-05
S2 https://developer.apple.com/forums/thread/764438 - iOS 18 voices missing from Web Speech in Safari - 2024-09/10 - opened 2026-12-05
S3 https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis - API reference - undated - opened 2026-12-05
S4 https://developer.apple.com/forums/thread/723503 and https://caniuse.com/mdn-api_speechsynthesis_getvoices - search-result leads only, not opened
S5 https://bugs.webkit.org/show_bug.cgi?id=223473 - iOS speech needs user gesture - 2021-03-18 - opened
S6 https://www.commonsensemedia.org/app-reviews/letter-tracer-preschool-letters-writing-practice - Common Sense review, voice selectable or off, no formation feedback - undated - opened
S7 https://developers.google.com/building-for-kids/designing-engaging-apps - Google kids app design guidance - undated - opened
S8 https://joanganzcooneycenter.org/?p=19607 - Sesame Workshop best practices for preschool touch apps - 2012-12-17 - opened
S9 (unused)
S10 https://apps.apple.com/us/app/id515890480 - Little Writer reviews (8) - 2017-2024 - opened via curl
S11 https://www.commonsensemedia.org/app-reviews/itrace-handwriting-for-kids - Common Sense on iTrace - undated - opened
S12 https://apps.apple.com/us/app/id1305242235 - Writing Wizard reviews (8) - 2019-2026 - opened via curl
S13 https://apps.apple.com/us/app/id481067676 - LetterSchool reviews (8) - 2017-2026 - opened via curl; also https://apps.apple.com/us/app/id435476174 (LetterSchool Block, 8 reviews, 2018-2024)
S14 https://apps.apple.com/us/app/id1280283742 - ABC Tracing from Dave and Ava reviews (8) - 2018-2026 - opened via curl
S15 https://apps.apple.com/us/app/id554102317 - Phonics Island reviews (8) - 2016-2024 - opened via curl
S16 https://www.commonsensemedia.org/app-reviews/preschoolers-abc-playground-pro - Common Sense on letter sound accuracy - app updated 2025-10-01 - opened
S17 https://apps.apple.com/us/app/id591626572 - Endless Alphabet reviews (8) - 2019-2026 - opened via curl
S18 https://apps.apple.com/us/app/id1112482869 (ABC Kids) plus ie storefront - reviews (8, plus 2 ie) - 2017-2026 - opened via curl
S19 https://apps.apple.com/us/app/id583678381 - iTrace reviews (8) - 2016-2024 (the 2024-07 review thanks it for no data and no ads) - opened via curl; the 2026-11-30 "doesn't explain" review is on LetterSchool S13
S20 https://nha-handwriting.org.uk/handwriting/providing-help/apps-and-tips-for-teaching-or-helping-with-handwriting/ - paediatric OT app list, stylus advice - undated - opened
S21 https://forums.freebsd.org/goto/post?id=429155 - forum repost of Patchan and Puranik abstract (search result only, not opened)
S22 https://pmc.ncbi.nlm.nih.gov/articles/PMC7069367 - Kirkorian et al. Drawing Across Media - 2019 - opened
S23 https://kidsot.substack.com/p/hand-righter - OT authors on palm rejection and stylus - 2023-08-22 - opened
S24 same as S12 (2022-08 pen-only request) and S23
S25 https://apps.apple.com/us/app/id645416621 (iTrace, left and right modes) - search result only, not opened
S26 https://apps.apple.com/us/app/id1019144037 - Left handed handwriting app, 3 ratings, 1.3 - opened
S27 same as S11 plus the iTrace AU storefront review 2020-03-29 (opened via curl)
S28 https://www.theottoolbox.com/left-handed-writing-tips/ - OT tips for lefties - undated - opened
S29 https://apps.apple.com/us/app/id624918435 (Dexteria Jr, 8 reviews 2013-2022) - opened via curl
S30 https://apps.apple.com/us/app/id395623983 (Starfall ABCs, 8 reviews) and https://apps.apple.com/us/app/id416326981 (ABC Letter Tracing, 8) and https://apps.apple.com/us/app/id1378467217 (Khan Academy Kids, 8) and https://apps.apple.com/us/app/id1440502568 (Duolingo ABC, 8) - opened via curl
S31 as S13, S14, S15, S17
S32 https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions - FTC COPPA FAQ - undated - opened (first 100,000 chars)
S33 https://about.commonsensemedia.org/press-room/press-releases/most-apps-used-by-kids-are-likely-sharing-and-selling-their-data - State of Kids' Privacy - 2023-06-28 - opened
S34 as S12 (HWT b 2021-11), S15 (OTR/L 2017-05), S13 (diagonal lines 2022-09 on LetterSchool Block S13b)
S35 https://groups.google.com/a/chromium.org/g/blink-dev/c/WsnBm53M4Pc - intent to remove speak() without user activation - 2018-09-13 - opened
S36 https://www.understood.org/en/articles/8-tools-for-kids-with-dysgraphia - Understood on tools and Wet-Dry-Try - undated - opened
S37 https://cambspborochildrenshealth.nhs.uk/child-development-and-growing-up/hand-skills/handwriting-and-typing/ - NHS Cambridgeshire - undated - opened
S38 https://www.commonsensemedia.org/app-reviews/handwriting-without-tears-wet-dry-try-suite-for-capitals-numbers-lowercase/user-reviews/adult - one parent review, text not shown - opened
