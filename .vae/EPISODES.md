# Episodes

<!-- Newest last. The gate appends FAIL|DONE|FINDING; past 100 entries it trims only its own oldest DONE|FAIL|learned
FINDING (git keeps them). Leads (LESSON, FINDING learn=none) stay until wrap settles them; doctor fails above 30.
Agents append `<UTC ISO> s=<session> LESSON <VAE-DIALECT>` only for a falsified HYPOTHESIS, a dead end, or a root cause.
Session start injects the 3 newest open entries: LESSON, FINDING learn=none, FAIL without a later DONE.
Wrap: EVERY lead becomes a test | .vae/VERIFY.py rule | one MEMORY line with BC, then delete; OR delete BC evidence. -->

2026-12-30T21:36:04Z s=8db47078 FINDING src/app.ts:listenForSpeech learn=none: checked once by hand; the e2e run has no access to the audio contexts
2026-12-30T21:36:04Z s=8db47078 FINDING src/app.ts:blocked, hearWord, tune, hear, receive, dictate, say, stop learn=none: races between provider replies and taps, found by reading; no deterministic test written
2026-12-30T21:36:04Z s=8db47078 FINDING src/voice/mic.ts:startMic, src/local/asr.ts:borrow, src/browser.ts learn=none: leak found with a probe, not kept as a test
2026-12-30T21:36:04Z s=8db47078 FINDING src/local-data.ts, src/voice/silero.ts, src/local/speech.ts, src/local/kartoffel, src/local/lfm.ts learn=none: failure paths of browser storage and downloads, not reproduced in the test suite
2026-12-30T21:36:04Z s=8db47078 FINDING src/local/packs.ts:voiceFiles, src/local/chat.ts, src/local/translate.ts learn=none: patterns checked against the library manifest by a probe
2026-12-30T21:36:04Z s=8db47078 FINDING src/learning/dictionary.ts, starters.ts, rules.ts, scene.ts learn=none: language facts cannot be checked mechanically
2026-12-30T21:36:04Z s=8db47078 FINDING src/licenses.ts, ASSETS.md:5, public/avatar/NOTICE.txt learn=none: a decision of the owner, not a check
2026-12-30T21:36:04Z s=8db47078 FINDING scripts/vad-check.ts:39 learn=none: needs ffmpeg and the model, run by hand
2026-12-30T21:36:04Z s=8db47078 FINDING README.md, ARCH.md, ASSETS.md, PROVIDERS.md learn=none: statements about behavior need a reader
2026-12-30T23:19:48Z s=8db47078 FINDING src/app.ts:provided learn=none: one rule for all views, read in review; the e2e run always has a provider
2026-12-30T23:19:48Z s=8db47078 FINDING scripts/model-cache.ts:9 learn=none: found by a checksum failure in a measuring script, repeated without failure
2026-12-30T23:19:48Z s=8db47078 FINDING LICENSE, package.json, README.md, ASSETS.md, src/licenses.ts, vendor/kartoffel/NOTICE.txt learn=none: decisions of the owner, not a check
2026-12-30T23:19:48Z s=8db47078 FINDING README.md, ARCH.md, ASSETS.md learn=none: statements about behavior need a reader
2026-12-31T00:00:38Z s=8db47078 FINDING src/ui.ts:input, src/app.ts:provided learn=none: old keys need no test, the new ones are used in scripts/e2e.ts
2026-12-31T00:00:38Z s=8db47078 FINDING README.md, ARCH.md, PROVIDERS.md, ASSETS.md learn=none: statements about behavior need a reader
2026-12-31T01:17:48Z s=8db47078 FINDING src/theme.css:#abc learn=none: checked in screenshots at 390, 920 and 1280 pixels
2026-12-31T01:24:18Z s=8db47078 FINDING public/icons, .agents, scripts/build.ts, src/local/asr.ts learn=none: nothing refers to them, the browser test loads all icons and pages
2026-12-31T15:36:38Z s=8db47078 FINDING src/local/translate.ts:translator, waiting learn=none: the browser of the test has no translator
2026-12-31T16:17:46Z s=8db47078 FINDING src/exercises.css learn=none: layout, measured with a script and seen in screenshots
2026-12-31T17:03:17Z s=8db47078 FINDING src/exercises, src/learning/rules.ts, essentials.ts, praise.ts, family.ts, lexicon, glosses.ts, src/ui.ts learn=none: wording, read by a person's eye, no rule can check it
2026-12-31T17:03:17Z s=8db47078 FINDING src/theme.css:nav learn=none: layout, measured with a script and seen in screenshots
2026-12-31T18:52:15Z s=8db47078 FINDING src/local/speech.ts:synthesize learn=none: found by reading all texts of all sheets with the real voice
2026-12-31T18:52:15Z s=8db47078 FINDING src/theme.css:heading learn=none: layout, measured with a script and seen in screenshots
2026-12-31T18:52:15Z s=8db47078 FINDING scripts/e2e.ts learn=none: the run itself shows it
2026-12-31T21:53:17Z s=8db47078 FINDING src/theme.css:heading learn=none: measured on all sceneries with a script, and the pictures only change with the generator
2026-12-31T21:53:17Z s=8db47078 FINDING scripts/scenery.ts learn=none: seen on a sheet with all sceneries
2026-12-31T23:23:12Z s=8db47078 FINDING plans/multilang.md:36 B learn=none: a count in a plan, no code depends on it
2026-12-31T23:23:12Z s=8db47078 FINDING plans/multilang.md:43 P learn=none: a statement about a test run, only a reader can judge it
2026-12-31T23:45:03Z s=8db47078 FINDING plans/multilang.md, Many languages, L learn=none: a design decision, tested by a probe before the code exists
2026-12-31T23:45:03Z s=8db47078 FINDING plans/multilang.md, What one more language costs, L learn=none: a statement in a plan, only a reader can judge it
2027-01-01T00:45:03Z s=8db47078 FINDING tutor_models/lids.py:fit_opening learn=none: build.py stops if more than two pixels are left, and only a build with the portraits can check it
2027-01-01T00:45:03Z s=8db47078 FINDING tutor_models/head.py:teeth learn=none: seen in pictures of open mouths, README.md names the poses to look at
2027-01-01T00:45:03Z s=8db47078 FINDING tutor_models/head.py:tongue learn=none: a matter of looks, seen in pictures
2027-01-01T00:45:03Z s=8db47078 FINDING tutor_models/head.py:skin learn=none: ruff finds undefined names, the message needs a texture without room
2027-01-01T00:45:03Z s=8db47078 FINDING tutor_models/segment.py learn=none: compared by checksum after two builds
2027-01-01T00:45:03Z s=8db47078 FINDING tutor_models/pack.ts learn=none: tsc covers tutor_models
2027-01-01T00:45:03Z s=8db47078 FINDING tutor_models/README.md, Proportions learn=none: a statement about measurements, only a reader can judge it
2027-01-01T00:45:03Z s=8db47078 FINDING plans/multilang.md, step 7 learn=none: a plan, no code depends on it
2027-01-01T01:05:20Z s=8db47078 FINDING tutor_models/head.py:eyes learn=none: a matter of looks, README.md names the poses to look at
2027-01-01T01:05:20Z s=8db47078 FINDING tutor_models/lips.py:reshape learn=none: a matter of looks, seen in pictures of speech in the app
2027-01-01T01:05:20Z s=8db47078 FINDING tutor_models/lips.py:close learn=none: seen in pictures of closed and open mouths of all four
2027-01-01T01:05:20Z s=8db47078 FINDING tutor_models/head.py:lower_jaw learn=none: seen in pictures of speech in the app
2027-01-01T01:54:04Z s=8db47078 FINDING src/app.ts:explainIn learn=none: tried in Chromium, WebKit and Firefox with a slow file
2027-01-01T01:54:04Z s=8db47078 FINDING src/app.ts:keydown learn=none: one condition, no French keyboard to test with
2027-01-01T01:54:04Z s=8db47078 FINDING src/start.ts learn=none: 16 starts in WebKit and 16 in Firefox, CI has Chromium only
2027-01-01T01:54:04Z s=8db47078 FINDING src/local/chat.ts, src/local/tutor.ts learn=none: a comparison with the version before, which only makes sense once
2027-01-01T01:54:04Z s=8db47078 FINDING src learn=none: a comparison with the version before
2027-01-01T01:54:04Z s=8db47078 FINDING .vae/checks/languages.py learn=none: it is the rule itself
2027-01-01T03:31:19Z s=8db47078 FINDING src/courses/de/sheets, src/courses/en/sheets learn=none: a measurement of the printed size, read once by eye
2027-01-01T04:00:57Z s=8db47078 FINDING src/courses/de/told/ru-notes.ts, everyday learn=none: wordings, read once by eye
2027-01-01T05:07:59Z s=8db47078 DONE fp=fd2e63f0e1ed cov=89.1% paths=ARCH.md,ASSETS.md,DEVELOPMENT.md,README.md(+41)
2027-01-01T05:07:59Z s=8db47078 FINDING src/local/tutor.ts, src/courses/levels.ts learn=test: test/local-tutor.test.ts compares what the model hears, and scripts/e2e/talk.ts checks with the real model that answers keep the sides apart and do not repeat t
2027-01-01T05:07:59Z s=8db47078 FINDING src/courses/chosen.ts, courses learn=test: test/courses.test.ts chooses every pair, scripts/check-course.ts looks for missing texts, and scripts/e2e/courses.ts opens every view of both
2027-01-01T05:07:59Z s=8db47078 FINDING src/courses/en/sheets/letters.ts, abc-23 learn=test: scripts/check-course.ts fails on Cyrillic letters in a worksheet for German
2027-01-01T05:07:59Z s=8db47078 FINDING scripts/dictionary/through-russian.ts, cards learn=none: counted once in both built files: none left
2027-01-01T05:07:59Z s=8db47078 FINDING src/theme.css, #teacher learn=none: a color, looked at once
2027-01-01T05:08:13Z s=8db47078 DONE fp=fd2e63f0e1ed cov=89.1% paths=ARCH.md,ASSETS.md,DEVELOPMENT.md,README.md(+41)
2027-01-01T06:10:07Z s=8db47078 DONE fp=0f82588934cb cov=89.1% paths=ARCH.md,scripts/e2e/chat.ts,scripts/e2e/talk-page.ts,scripts/e2e/talk.ts(+15)
2027-01-01T06:10:07Z s=8db47078 FINDING src/courses/levels.ts, src/local/tutor.ts learn=test: scripts/e2e/talk.ts demands a fitting answer to greetings in three languages and no answer about your friend, test/local-tutor.test.ts compares what the model h
2027-01-01T06:10:07Z s=8db47078 FINDING src/learning/followup.ts, src/local/tutor.ts learn=test: test/followup.test.ts checks what is left out, scripts/e2e/talk.ts counts the suggestions and taps one in the page
2027-01-01T06:10:07Z s=8db47078 FINDING src/local/tutor.ts, translatedText learn=test: test/local-tutor.test.ts passes the same sentence
2027-01-01T06:10:07Z s=8db47078 FINDING src/local/speech.ts, voiceOf learn=none: both voices measured once in the browser
2027-01-01T06:10:13Z s=8db47078 DONE fp=0f82588934cb cov=89.1% paths=ARCH.md,scripts/e2e/chat.ts,scripts/e2e/talk-page.ts,scripts/e2e/talk.ts(+15)
2027-01-01T06:33:33Z s=8db47078 DONE fp=7a0e4931e42d cov=89.1% paths=ARCH.md,scripts/e2e/talk.ts,src/courses/de/chat.ts
2027-01-01T06:33:33Z s=8db47078 FINDING src/courses/de/chat.ts, examples learn=test: scripts/e2e/talk.ts counts such sentences in 68 German answers of the real model
2027-01-01T06:33:44Z s=8db47078 DONE fp=7a0e4931e42d cov=89.1% paths=ARCH.md,scripts/e2e/talk.ts,src/courses/de/chat.ts
2027-01-01T06:46:26Z s=8db47078 DONE fp=4a6372273cb1 cov=89.1% paths=ARCH.md,scripts/e2e/talk.ts,src/courses/de/chat.ts,src/courses/ru/chat.ts(+1)
2027-01-01T06:46:26Z s=8db47078 FINDING src/courses/ru/chat.ts, friendly.lead learn=test: test/local-tutor.test.ts removes both forms
2027-01-01T06:59:09Z s=8db47078 DONE fp=cb2106854694 cov=89.7% paths=ARCH.md,ASSETS.md,README.md,bun.lock(+20)
2027-01-01T06:59:09Z s=8db47078 FINDING src/local/bergamot.ts, src/local/chat.ts learn=test: scripts/e2e/talk.ts lets both Russian tutors answer through it and checks answers and suggestions
2027-01-01T06:59:09Z s=8db47078 FINDING src/local/bergamot.ts, stop learn=none: seen in the review, a crash of the worker cannot be caused from outside
2027-01-01T06:59:09Z s=8db47078 FINDING src/local/files.ts learn=test: test/files.test.ts loads right, changed, long and missing files from a server
2027-01-01T06:59:09Z s=8db47078 FINDING src/courses/ru/chat.ts, informal learn=test: test/local-tutor.test.ts
2027-01-01T06:59:15Z s=8db47078 DONE fp=cb2106854694 cov=89.7% paths=ARCH.md,ASSETS.md,README.md,bun.lock(+20)
2027-01-01T08:20:04Z s=8db47078 DONE fp=87889b77be28 cov=89.5% paths=ARCH.md,scripts/e2e/talk.ts,src/courses/de/chat.ts,src/courses/de/target.ts(+5)
2027-01-01T08:20:04Z s=8db47078 FINDING src/local/translate.ts, src/learning/idioms.ts learn=test: test/idioms.test.ts checks the parts, scripts/e2e/talk.ts looks for the literal form in Russian
2027-01-01T08:20:04Z s=8db47078 FINDING src/courses/de/chat.ts, informal learn=test: test/idioms.test.ts, with questions such as Möchten Sie Kaffee haben? that must keep their last verb
2027-01-01T08:20:04Z s=8db47078 FINDING src/courses/de/target.ts, byWoman learn=test: test/idioms.test.ts
2027-01-01T17:41:41Z s=8db47078 DONE fp=fb16016f38fa cov=88.5% paths=ARCH.md,src/local/habits.ts,src/local/kartoffel/normalize.ts,src/local/names.ts(+1)
2027-01-01T17:41:41Z s=8db47078 FINDING src/local/habits.ts, src/local/names.ts learn=test: test/names.test.ts runs the text rules of the voice library itself
2027-01-01T17:41:41Z s=8db47078 FINDING src/local/kartoffel/normalize.ts learn=test: test/names.test.ts
2027-01-01T17:57:37Z s=8db47078 DONE fp=1851e9818ac8 cov=88.5% paths=ARCH.md,scripts/build.ts,scripts/e2e/alphabet.ts,src/local/habits.ts(+3)
2027-01-01T17:57:37Z s=8db47078 FINDING scripts/build.ts learn=test: scripts/e2e/alphabet.ts compares the borders of all visible buttons with and without that request
2027-01-01T19:01:14Z s=8db47078 DONE fp=874f2213ba0e cov=88.5% paths=ARCH.md,scripts/e2e/lessons.ts,scripts/e2e/quick.ts,src/app.ts(+3)
2027-01-01T19:01:14Z s=8db47078 FINDING src/ui.ts, src/app.ts, src/theme.css learn=test: scripts/e2e/lessons.ts checks what lies on top, the animation, blocked keys and both ways to give up
2027-01-01T19:01:14Z s=8db47078 FINDING src/app.ts, dictate learn=none: seen in the review, a change of the view stops the recognition first
2027-01-01T19:37:16Z s=8db47078 DONE fp=4b27f98c9913 cov=88.6% paths=ARCH.md,ASSETS.md,scripts/e2e/courses.ts,scripts/e2e/page.ts(+18)
2027-01-01T19:37:16Z s=8db47078 FINDING src/local/speech.ts, src/local/delivery.ts, src/local/kartoffel/style.ts learn=test: test/german-voice.test.ts and scripts/e2e/courses.ts
2027-01-01T19:37:16Z s=8db47078 FINDING src/local/delivery.ts learn=test: test/motion.test.ts checks every mood against the limits
2027-01-01T19:37:16Z s=8db47078 FINDING src/courses/ru/questions.ts, src/local/habits.ts learn=test: test/questions.test.ts, melody measured for all lines
2027-01-01T19:37:16Z s=8db47078 FINDING src/courses/ru/chat.ts, src/local/translate.ts learn=test: test/idioms.test.ts
2027-01-01T19:37:16Z s=8db47078 FINDING scripts/models.ts learn=none: ran once, all 74 files compared again after the upload
2027-01-01T20:29:45Z s=8db47078 FAIL tests.e2e.1
2027-01-01T20:33:49Z s=8db47078 DONE fp=2e290ad4b2f0 cov=87.3% paths=ARCH.md,ASSETS.md,scripts/build.ts,scripts/e2e.ts(+31)
2027-01-01T20:33:49Z s=8db47078 FINDING src/local/mirror.ts, src/local/files.ts, src/voice/silero.ts, src/local/language.ts, src/local/lfm.ts, vendor/tinyasr, vendor/speech learn=test: test/mirror.test.ts, scripts/e2e/page.ts, and a visit with the models of the version before
2027-01-01T20:33:49Z s=8db47078 FINDING src/avatar/files.ts, scripts/build.ts learn=test: test/tutors.test.ts compares size and checksum with the originals
2027-01-01T20:33:49Z s=8db47078 FINDING src/app.ts, loadTeacher learn=none: a text, seen in the review
2027-01-01T20:33:49Z s=8db47078 FINDING scripts/e2e.ts, scripts/model-list.ts learn=none: the gate failed that way once, the models are fetched before the parts now
2027-01-01T20:43:58Z s=8db47078 DONE fp=029f10cd0dd0 cov=87.3% paths=ARCH.md,ASSETS.md,plans/multilang.md,scripts/build.ts(+33)
2027-01-01T20:43:58Z s=8db47078 FINDING ARCH.md, plans/multilang.md learn=test: test/docs.test.ts, seen failing with a planted tag
