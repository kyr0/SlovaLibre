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
2026-12-31T17:03:17Z s=8db47078 FINDING src/exercises/sheet.ts:meaningSpeaker, src/app.ts:sheetAction learn=test: scripts/e2e/exercises.ts
2026-12-31T17:03:17Z s=8db47078 FINDING src/tests, src/tests-view.ts learn=test: test/tests.test.ts and scripts/e2e/tests.ts
2026-12-31T17:03:17Z s=8db47078 FINDING src/app.ts:listenForSpeech, ear, answerAloud learn=test: scripts/e2e/tests.ts speaks a sentence
2026-12-31T17:03:17Z s=8db47078 FINDING src/theme.css:nav learn=none: layout, measured with a script and seen in screenshots
2026-12-31T17:11:59Z s=8db47078 DONE fp=4bb2a5236fd8 cov=86.9% paths=ARCH.md,ASSETS.md,Makefile,README.md(+50)
2026-12-31T17:41:26Z s=8db47078 DONE fp=c336ffd231bd cov=86.9% paths=ARCH.md,ASSETS.md,Makefile,README.md(+50)
2026-12-31T17:41:26Z s=8db47078 FINDING src/local/kartoffel/clear.ts, edges.ts learn=test: test/german-voice.test.ts
2026-12-31T18:45:41Z s=8db47078 FAIL tests.e2e.1
2026-12-31T18:52:15Z s=8db47078 DONE fp=13ae7c7f150b cov=87.2% paths=ARCH.md,ASSETS.md,Makefile,README.md(+76)
2026-12-31T18:52:15Z s=8db47078 FINDING src/local/kartoffel/edges.ts learn=test: test/german-voice.test.ts
2026-12-31T18:52:15Z s=8db47078 FINDING src/insert.ts, src/app.ts:dictate learn=test: test/insert.test.ts and scripts/e2e.ts
2026-12-31T18:52:15Z s=8db47078 FINDING src/app.ts:data-dialog-close learn=test: scripts/e2e/lessons.ts chooses a dialogue after a change of the level
2026-12-31T18:52:15Z s=8db47078 FINDING src/local/speech.ts:synthesize learn=none: found by reading all texts of all sheets with the real voice
2026-12-31T18:52:15Z s=8db47078 FINDING src/learning/stress.ts learn=test: test/stress.test.ts
2026-12-31T18:52:15Z s=8db47078 FINDING src/workbook.ts:fit, src/exercises.css learn=test: scripts/e2e/workbook.ts counts the printed pages
2026-12-31T18:52:15Z s=8db47078 FINDING src/theme.css:heading learn=none: layout, measured with a script and seen in screenshots
2026-12-31T18:52:15Z s=8db47078 FINDING src/local/downloads.ts learn=test: scripts/e2e/settings.ts
2026-12-31T18:52:15Z s=8db47078 FINDING src/local/speech.ts:coolVoices, src/local/downloads.ts:removePacks learn=test: scripts/e2e/settings.ts checks what is stored after removing
2026-12-31T18:52:15Z s=8db47078 FINDING scripts/e2e.ts learn=none: the run itself shows it
2026-12-31T19:00:37Z s=8db47078 DONE fp=7de9da764315 cov=87.2% paths=ARCH.md,ASSETS.md,Makefile,README.md(+76)
2026-12-31T19:00:37Z s=8db47078 FINDING src/learning/token.ts:speechMatches learn=test: test/illustrations.test.ts and test/practice.test.ts
2026-12-31T19:00:37Z s=8db47078 FINDING src/local/asr.ts:hearings learn=test: test/asr.test.ts
2026-12-31T19:00:37Z s=8db47078 FINDING src/learning/basics.ts learn=test: test/curriculum.test.ts, test/dialogue.test.ts and test/gender.test.ts
2026-12-31T19:00:37Z s=8db47078 FINDING scripts/e2e.ts learn=test: scripts/e2e.ts
2026-12-31T19:00:37Z s=8db47078 FINDING src/alphabet-view.ts, src/theme.css learn=test: scripts/e2e.ts hears both, the color was checked in a screenshot
2026-12-31T19:00:37Z s=8db47078 FINDING src/local/delivery.ts, src/local/kartoffel/style.ts, vendor/speech learn=test: test/german-voice.test.ts and test/motion.test.ts check bounds and pace, the speech library its own input check
2026-12-31T19:00:37Z s=8db47078 FINDING src/ui.ts:neighbor, heading, markCard learn=test: scripts/e2e.ts steps through due cards, the list and a search
2026-12-31T19:00:37Z s=8db47078 FINDING src/theme.css:level-tabs learn=test: scripts/e2e/exercises.ts compares every tab with the panel at three widths
2026-12-31T19:13:54Z s=8db47078 DONE fp=66388da01f43 cov=87.2% paths=ARCH.md,ASSETS.md,Makefile,README.md(+76)
2026-12-31T19:13:54Z s=8db47078 FINDING vendor/defuss-backplane, src/voice/link.ts, src/local-data.ts learn=test: test/local-data.test.ts and scripts/e2e/vocab.ts
2026-12-31T19:13:54Z s=8db47078 FINDING src/learning/backup.ts learn=test: test/backup.test.ts, scripts/e2e/alphabet.ts and scripts/e2e/vocab.ts
2026-12-31T19:13:54Z s=8db47078 FINDING scripts/site.ts, scripts/start.ts learn=test: test/site.test.ts and scripts/e2e/server.ts
2026-12-31T19:13:54Z s=8db47078 FINDING src/ui.ts:packList learn=test: scripts/e2e/settings.ts checks sizes and width
2026-12-31T19:13:54Z s=8db47078 FINDING src/licenses.ts learn=test: test/licenses.test.ts bundles the app and compares
2026-12-31T19:13:54Z s=8db47078 FINDING src/draw.ts, src/ui.ts:dialogs, panel learn=test: scripts/e2e/redraw.ts and scripts/e2e/chat.ts, each check failed on the version before
2026-12-31T19:13:54Z s=8db47078 FINDING src/ui.ts:following learn=test: scripts/e2e/chat.ts
2026-12-31T19:13:54Z s=8db47078 FINDING src/exercises.css:ws-picture, src/exercises/sheet.ts:image, board learn=test: scripts/e2e/exercises.ts checks the width and what covers a picture
2026-12-31T19:40:10Z s=8db47078 FAIL tests.e2e.1
2026-12-31T19:40:20Z s=8db47078 FAIL tests.e2e.1
2026-12-31T19:44:05Z s=8db47078 DONE fp=e2e57502765d cov=86.6% paths=ARCH.md,ASSETS.md,Makefile,README.md(+85)
2026-12-31T19:44:05Z s=8db47078 FINDING src/app.ts:mode learn=test: scripts/e2e/redraw.ts and scripts/e2e/vocab.ts
2026-12-31T19:44:05Z s=8db47078 FINDING src/learning/essentials.ts learn=test: test/essentials.test.ts, the listening check ran outside the project
2026-12-31T19:44:05Z s=8db47078 FINDING src/learning/glosses.ts learn=test: test/essentials.test.ts and test/glosses.test.ts
2026-12-31T19:44:05Z s=8db47078 FINDING src/learning/token.ts:inDigits learn=test: test/essentials.test.ts
2026-12-31T19:44:05Z s=8db47078 FINDING src/app.ts:selectLine, src/ui.ts:lines learn=test: scripts/e2e/lessons.ts
2026-12-31T19:44:05Z s=8db47078 FINDING src/voice/note.ts:speechOnly learn=test: test/note.test.ts and test/mic.test.ts
2026-12-31T19:44:05Z s=8db47078 FINDING src/learning/alphabet.ts learn=test: scripts/illustrate.ts refuses equal pictures
2026-12-31T19:44:05Z s=8db47078 FINDING src/local/tutor.ts:briefing, englishReply learn=test: test/local-tutor.test.ts and scripts/e2e/talk.ts check both
2026-12-31T19:44:05Z s=8db47078 FINDING src/app.ts:startQuick learn=test: scripts/e2e/quick.ts types an M with the microphone on
2026-12-31T19:44:05Z s=8db47078 FINDING src/learning/challenge.ts:summary learn=test: test/alphabet.test.ts covers the pace, breaks and old scores
2026-12-31T19:44:05Z s=8db47078 FINDING src/goal.ts, src/theme.css:highscore learn=test: the browser parts check the width of every view
2026-12-31T21:29:00Z s=8db47078 DONE fp=f914c6b8eac1 cov=87.0% paths=.github/workflows/pages.yml,ARCH.md,README.md,bun.lock(+11)
2026-12-31T21:29:00Z s=8db47078 FINDING scripts/e2e/redraw.ts learn=test: scripts/e2e/redraw.ts
2026-12-31T21:29:00Z s=8db47078 FINDING src/ui.ts:sendsSpeech, src/app.ts:expand learn=test: scripts/e2e/lessons.ts and scripts/e2e/chat.ts
2026-12-31T21:29:00Z s=8db47078 FINDING src/learning/sheets.ts, src/alphabet-view.ts, scripts/sheet-art.ts learn=test: test/sheets.test.ts and scripts/e2e/alphabet.ts
2026-12-31T21:29:00Z s=8db47078 FINDING src/theme.css:.abc-head learn=test: scripts/e2e/alphabet.ts measures five widths in both languages
2026-12-31T21:29:00Z s=8db47078 FINDING vendor/tinyasr learn=test: scripts/e2e/lessons.ts speaks English and fails with the old runtime
2026-12-31T21:29:00Z s=8db47078 FINDING src/local/asr.ts:Recognizer, src/app.ts:dictate learn=test: scripts/e2e/lessons.ts records everything that the field shows
2026-12-31T21:29:00Z s=8db47078 FINDING test/pictured.test.ts learn=test: the whole suite runs in one process and shows it
2026-12-31T21:29:00Z s=8db47078 FINDING src/learning/pictured.ts learn=test: test/pictured.test.ts holds the cases
2026-12-31T21:37:42Z s=8db47078 FAIL tests.e2e.1
2026-12-31T21:53:17Z s=8db47078 DONE fp=d2af454b855b cov=86.5% paths=.github/workflows/pages.yml,ARCH.md,ASSETS.md,README.md(+20)
2026-12-31T21:53:17Z s=8db47078 FINDING src/local/tutor.ts:instruction learn=test: scripts/e2e/talk.ts with the real model and test/local-tutor.test.ts
2026-12-31T21:53:17Z s=8db47078 FINDING src/app.ts:take, src/ui.ts:log learn=test: scripts/e2e/chat.ts and scripts/e2e/lessons.ts
2026-12-31T21:53:17Z s=8db47078 FINDING src/learning/dialogue.ts:succeeded, src/app.ts:completed learn=test: test/dialogue.test.ts, test/backup.test.ts and scripts/e2e/lessons.ts
2026-12-31T21:53:17Z s=8db47078 FINDING src/ui.ts:highscore, src/theme.css learn=test: scripts/e2e/alphabet.ts, scripts/e2e/vocab.ts, test/reviews.test.ts and screenshots at eight widths
2026-12-31T21:53:17Z s=8db47078 FINDING src/local/translate.ts:interpreter learn=test: test/local-tutor.test.ts for the forms, the translator itself was tried in Chrome 159
2026-12-31T21:53:17Z s=8db47078 FINDING src/learning/gender.ts:about learn=test: test/local-tutor.test.ts
2026-12-31T21:53:17Z s=8db47078 FINDING src/learning/followup.ts:usableAnswer learn=test: test/local-tutor.test.ts
2026-12-31T21:53:17Z s=8db47078 FINDING src/ui.ts, src/theme.css:word-pictures learn=test: the browser parts read them there
2026-12-31T21:53:17Z s=8db47078 FINDING src/theme.css:word-pictures learn=test: the browser part redraw found it
2026-12-31T21:53:17Z s=8db47078 FINDING src/theme.css:heading learn=none: measured on all sceneries with a script, and the pictures only change with the generator
2026-12-31T21:53:17Z s=8db47078 FINDING scripts/scenery.ts learn=none: seen on a sheet with all sceneries
2026-12-31T23:09:39Z s=8db47078 DONE fp=ec6dc8e680de cov=86.5% paths=.github/workflows/pages.yml,ARCH.md,ASSETS.md,README.md(+20)
2026-12-31T23:09:39Z s=8db47078 FINDING src/app.ts:dictate, take, sendWhenHeard, src/ui.ts:interpreting learn=test: scripts/e2e/lessons.ts covers each case with real speech
2026-12-31T23:09:39Z s=8db47078 FINDING src/learning/level.ts:examples, src/local/tutor.ts:learnerPart learn=test: scripts/e2e/talk.ts and test/local-tutor.test.ts
2026-12-31T23:09:39Z s=8db47078 FINDING src/local/asr.ts:corrected learn=test: test/asr.test.ts
2026-12-31T23:09:39Z s=8db47078 FINDING src/app.ts:sendQuick, startQuick, endQuick, src/ui.ts:quicksAfter learn=test: scripts/e2e/quick.ts and scripts/e2e/chat.ts
2026-12-31T23:09:39Z s=8db47078 FINDING src/learning/level.ts, src/local/tutor.ts:instruction, englishReply learn=test: scripts/e2e/talk.ts checks all four levels with the real model, test/local-tutor.test.ts the cut, scripts/e2e/chat.ts the choice
2026-12-31T23:09:39Z s=8db47078 FINDING scripts/scenery.ts:perm learn=test: the user saw it behind the page
