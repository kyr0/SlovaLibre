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
2026-12-30T21:36:04Z s=8db47078 FINDING src/learning/followup.ts learn=test: test/followup.test.ts
2026-12-30T21:36:04Z s=8db47078 FINDING src/learning/rehearsal.ts, src/learning/glosses.ts learn=test: test/rehearsal.test.ts, test/glosses.test.ts
2026-12-30T21:36:04Z s=8db47078 FINDING src/learning/dictionary.ts, starters.ts, rules.ts, scene.ts learn=none: language facts cannot be checked mechanically
2026-12-30T21:36:04Z s=8db47078 FINDING src/ui.ts accessibility, src/licenses.ts, scripts/build.ts learn=test: scripts/static-test.ts fetches every linked license text
2026-12-30T21:36:04Z s=8db47078 FINDING src/licenses.ts, ASSETS.md:5, public/avatar/NOTICE.txt learn=none: a decision of the owner, not a check
2026-12-30T21:36:04Z s=8db47078 FINDING scripts/vad-check.ts:39 learn=none: needs ffmpeg and the model, run by hand
2026-12-30T21:36:04Z s=8db47078 FINDING scripts/e2e.ts, Makefile, .env.example, .gitignore learn=test: scripts/e2e.ts compares the spoken text; the gate checks .env.example
2026-12-30T21:36:04Z s=8db47078 FINDING README.md, ARCH.md, ASSETS.md, PROVIDERS.md learn=none: statements about behavior need a reader
2026-12-30T23:19:48Z s=8db47078 DONE fp=a4b51a529645 cov=85.4% paths=ARCH.md,ASSETS.md,README.md,package.json(+41)
2026-12-30T23:19:48Z s=8db47078 FINDING src/learning/stress.ts learn=test: test/stress.test.ts checks that each entry is a text of the app with one accent; the sounds were checked once in the browser
2026-12-30T23:19:48Z s=8db47078 FINDING src/app.ts:say, src/local/speech.ts:voiceStored learn=test: scripts/e2e.ts counts the sounds after praise with and without a stored voice
2026-12-30T23:19:48Z s=8db47078 FINDING src/app.ts:provided learn=none: one rule for all views, read in review; the e2e run always has a provider
2026-12-30T23:19:48Z s=8db47078 FINDING src/local/kartoffel/normalize.ts:81 learn=test: test/german-text.test.ts
2026-12-30T23:19:48Z s=8db47078 FINDING src/local/kartoffel/german.ts, words.ts, network.ts, normalize.ts, numbers.ts, parts.ts, dictionary.ts, phones.ts, tables.ts learn=test: reference values of both versions are in test/german-voice.test.ts; functions and lines are covered completely
2026-12-30T23:19:48Z s=8db47078 FINDING scripts/model-cache.ts:9 learn=none: found by a checksum failure in a measuring script, repeated without failure
2026-12-30T23:19:48Z s=8db47078 FINDING scripts/e2e.ts:quiet learn=test: scripts/e2e.ts measures the length of the kept recording
2026-12-30T23:19:48Z s=8db47078 FINDING test/dsp.test.ts:150 percent learn=test: test/dsp.test.ts
2026-12-30T23:19:48Z s=8db47078 FINDING src/avatar/motion.ts, src/local/delivery.ts learn=test: test/motion.test.ts
2026-12-30T23:19:48Z s=8db47078 FINDING LICENSE, package.json, README.md, ASSETS.md, src/licenses.ts, vendor/kartoffel/NOTICE.txt learn=none: decisions of the owner, not a check
2026-12-30T23:19:48Z s=8db47078 FINDING README.md, ARCH.md, ASSETS.md learn=none: statements about behavior need a reader
2026-12-31T00:00:38Z s=8db47078 DONE fp=a0e304fc5c4e cov=85.9% paths=ARCH.md,ASSETS.md,PROVIDERS.md,README.md(+28)
2026-12-31T00:00:38Z s=8db47078 FINDING src/local/kartoffel/clear.ts, edges.ts learn=test: test/german-voice.test.ts
2026-12-31T00:00:38Z s=8db47078 FINDING src/local/kartoffel/edges.ts learn=test: test/german-voice.test.ts
2026-12-31T00:00:38Z s=8db47078 FINDING src/licenses.ts learn=test: test/licenses.test.ts bundles app and server and compares
2026-12-31T00:00:38Z s=8db47078 FINDING src/insert.ts, src/app.ts:dictate learn=test: test/insert.test.ts and scripts/e2e.ts
2026-12-31T00:00:38Z s=8db47078 FINDING src/ui.ts:input, src/app.ts:provided learn=none: old keys need no test, the new ones are used in scripts/e2e.ts
2026-12-31T00:00:38Z s=8db47078 FINDING src/browser.ts, src/settings.ts, src/voice/direct.ts learn=test: scripts/static-test.ts
2026-12-31T00:00:38Z s=8db47078 FINDING README.md, ARCH.md, PROVIDERS.md, ASSETS.md learn=none: statements about behavior need a reader
2026-12-31T00:15:50Z s=8db47078 DONE fp=7adf7cd9deeb cov=86.0% paths=ARCH.md,ASSETS.md,PROVIDERS.md,README.md(+31)
2026-12-31T00:15:50Z s=8db47078 FINDING src/local/delivery.ts, src/local/kartoffel/style.ts, vendor/speech learn=test: test/german-voice.test.ts and test/motion.test.ts check bounds and pace, the speech library its own input check
2026-12-31T00:15:50Z s=8db47078 FINDING src/ui.ts:neighbor, heading, markCard learn=test: scripts/e2e.ts steps through due cards, the list and a search
2026-12-31T00:42:21Z s=8db47078 DONE fp=30fddb1ba085 cov=86.4% paths=ARCH.md,ASSETS.md,PROVIDERS.md,README.md(+51)
2026-12-31T00:42:21Z s=8db47078 FINDING src/learning/token.ts:speechMatches learn=test: test/illustrations.test.ts and test/practice.test.ts
2026-12-31T00:42:21Z s=8db47078 FINDING src/local/asr.ts:hearings learn=test: test/asr.test.ts
2026-12-31T00:42:21Z s=8db47078 FINDING src/learning/basics.ts learn=test: test/curriculum.test.ts, test/dialogue.test.ts and test/gender.test.ts
2026-12-31T00:42:21Z s=8db47078 FINDING scripts/e2e.ts learn=test: scripts/e2e.ts
2026-12-31T00:42:21Z s=8db47078 FINDING src/alphabet-view.ts, src/theme.css learn=test: scripts/e2e.ts hears both, the color was checked in a screenshot
2026-12-31T01:17:48Z s=8db47078 DONE fp=19e66c977447 cov=86.9% paths=ARCH.md,ASSETS.md,Makefile,PROVIDERS.md(+89)
2026-12-31T01:17:48Z s=8db47078 FINDING vendor/defuss-backplane, src/voice/link.ts, src/local-data.ts learn=test: test/local-data.test.ts and scripts/e2e/vocab.ts
2026-12-31T01:17:48Z s=8db47078 FINDING src/learning/backup.ts learn=test: test/backup.test.ts, scripts/e2e/alphabet.ts and scripts/e2e/vocab.ts
2026-12-31T01:17:48Z s=8db47078 FINDING scripts/site.ts, scripts/start.ts learn=test: test/site.test.ts and scripts/e2e/server.ts
2026-12-31T01:17:48Z s=8db47078 FINDING src/ui.ts:packList learn=test: scripts/e2e/settings.ts checks sizes and width
2026-12-31T01:17:48Z s=8db47078 FINDING src/theme.css:#abc learn=none: checked in screenshots at 390, 920 and 1280 pixels
2026-12-31T01:17:48Z s=8db47078 FINDING src/licenses.ts learn=test: test/licenses.test.ts bundles the app and compares
2026-12-31T01:24:18Z s=8db47078 DONE fp=69e905fbdaf8 cov=86.9% paths=ARCH.md,ASSETS.md,Makefile,PROVIDERS.md(+89)
2026-12-31T01:24:18Z s=8db47078 FINDING public/icons, .agents, scripts/build.ts, src/local/asr.ts learn=none: nothing refers to them, the browser test loads all icons and pages
2026-12-31T01:54:41Z s=8db47078 DONE fp=7ed926d56ce2 cov=86.9% paths=ARCH.md,scripts/e2e/chat.ts,scripts/e2e/redraw.ts,src/alphabet-view.ts(+6)
2026-12-31T01:54:41Z s=8db47078 FINDING src/draw.ts, src/ui.ts:dialogs, panel learn=test: scripts/e2e/redraw.ts and scripts/e2e/chat.ts, each check failed on the version before
2026-12-31T01:54:41Z s=8db47078 FINDING src/ui.ts:following learn=test: scripts/e2e/chat.ts
2026-12-31T01:54:41Z s=8db47078 FINDING src/app.ts:mode learn=test: scripts/e2e/redraw.ts and scripts/e2e/vocab.ts
2026-12-31T02:13:52Z s=8db47078 DONE fp=33d82e683e3b cov=86.9% paths=ARCH.md,scripts/e2e/chat.ts,scripts/e2e/redraw.ts,src/alphabet-view.ts(+6)
2026-12-31T02:47:36Z s=8db47078 DONE fp=f8255c1e4b50 cov=87.3% paths=ARCH.md,README.md,scripts/e2e/lessons.ts,scripts/e2e/vocab.ts(+21)
2026-12-31T02:47:36Z s=8db47078 FINDING src/learning/essentials.ts learn=test: test/essentials.test.ts, the listening check ran outside the project
2026-12-31T02:47:36Z s=8db47078 FINDING src/learning/glosses.ts learn=test: test/essentials.test.ts and test/glosses.test.ts
2026-12-31T02:47:36Z s=8db47078 FINDING src/learning/token.ts:inDigits learn=test: test/essentials.test.ts
2026-12-31T02:47:36Z s=8db47078 FINDING src/app.ts:selectLine, src/ui.ts:lines learn=test: scripts/e2e/lessons.ts
2026-12-31T02:47:36Z s=8db47078 FINDING src/voice/note.ts:speechOnly learn=test: test/note.test.ts and test/mic.test.ts
2026-12-31T02:47:36Z s=8db47078 FINDING src/learning/alphabet.ts learn=test: scripts/illustrate.ts refuses equal pictures
2026-12-31T02:47:40Z s=8db47078 FAIL tests.e2e.1
2026-12-31T02:52:20Z s=8db47078 DONE fp=8d68eac523f0 cov=87.3% paths=ARCH.md,README.md,scripts/e2e/lessons.ts,scripts/e2e/redraw.ts(+22)
2026-12-31T03:25:25Z s=8db47078 DONE fp=756080425739 cov=87.5% paths=ARCH.md,ASSETS.md,README.md,scripts/e2e/alphabet.ts(+34)
2026-12-31T03:25:25Z s=8db47078 FINDING scripts/e2e/redraw.ts learn=test: scripts/e2e/redraw.ts
2026-12-31T03:25:25Z s=8db47078 FINDING src/ui.ts:sendsSpeech, src/app.ts:expand learn=test: scripts/e2e/lessons.ts and scripts/e2e/chat.ts
2026-12-31T03:25:25Z s=8db47078 FINDING src/learning/sheets.ts, src/alphabet-view.ts, scripts/sheet-art.ts learn=test: test/sheets.test.ts and scripts/e2e/alphabet.ts
2026-12-31T03:25:25Z s=8db47078 FINDING src/theme.css:.abc-head learn=test: scripts/e2e/alphabet.ts measures five widths in both languages
2026-12-31T03:25:25Z s=8db47078 FINDING vendor/tinyasr learn=test: scripts/e2e/lessons.ts speaks English and fails with the old runtime
2026-12-31T03:25:25Z s=8db47078 FINDING src/local/asr.ts:Recognizer, src/app.ts:dictate learn=test: scripts/e2e/lessons.ts records everything that the field shows
2026-12-31T03:58:27Z s=8db47078 DONE fp=bcb6a6a06750 cov=86.5% paths=ARCH.md,ASSETS.md,README.md,scripts/e2e.ts(+45)
2026-12-31T03:58:27Z s=8db47078 FINDING src/local/tutor.ts:instruction, src/local/conversation.ts learn=test: scripts/e2e/talk.ts with the real model and test/conversation.test.ts
2026-12-31T03:58:27Z s=8db47078 FINDING src/local/translate.ts:interpreter learn=test: test/conversation.test.ts for the forms, the translator itself was tried in Chrome 159
2026-12-31T03:58:27Z s=8db47078 FINDING src/learning/gender.ts:about learn=test: test/conversation.test.ts
2026-12-31T03:58:27Z s=8db47078 FINDING src/learning/followup.ts:usableAnswer learn=test: test/conversation.test.ts
2026-12-31T03:58:34Z s=8db47078 DONE fp=9ab31a139176 cov=86.5% paths=ARCH.md,ASSETS.md,README.md,scripts/e2e.ts(+45)
2026-12-31T14:02:10Z s=8db47078 DONE fp=4d186522a397 cov=86.5% paths=ARCH.md,ASSETS.md,README.md,scripts/e2e.ts(+47)
2026-12-31T14:02:10Z s=8db47078 FINDING src/local/tutor.ts:instruction learn=test: scripts/e2e/talk.ts with the real model and test/local-tutor.test.ts
2026-12-31T14:02:10Z s=8db47078 FINDING src/app.ts:take, src/ui.ts:log learn=test: scripts/e2e/chat.ts and scripts/e2e/lessons.ts
2026-12-31T14:02:10Z s=8db47078 FINDING src/ui.ts:highscore, src/theme.css learn=test: scripts/e2e/alphabet.ts, scripts/e2e/vocab.ts, test/reviews.test.ts and screenshots at eight widths
2026-12-31T14:02:10Z s=8db47078 FINDING src/local/translate.ts:interpreter learn=test: test/local-tutor.test.ts for the forms, the translator itself was tried in Chrome 159
2026-12-31T14:02:10Z s=8db47078 FINDING src/learning/gender.ts:about learn=test: test/local-tutor.test.ts
2026-12-31T14:02:10Z s=8db47078 FINDING src/learning/followup.ts:usableAnswer learn=test: test/local-tutor.test.ts
2026-12-31T14:16:15Z s=8db47078 DONE fp=362d9746dad7 cov=86.5% paths=ARCH.md,ASSETS.md,README.md,scripts/e2e.ts(+51)
2026-12-31T14:16:15Z s=8db47078 FINDING src/learning/dialogue.ts:succeeded, src/app.ts:completed learn=test: test/dialogue.test.ts, test/backup.test.ts and scripts/e2e/lessons.ts
2026-12-31T14:16:22Z s=8db47078 DONE fp=362d9746dad7 cov=86.5% paths=ARCH.md,ASSETS.md,README.md,scripts/e2e.ts(+51)
2026-12-31T14:31:13Z s=8db47078 DONE fp=99f1b69f31a1 cov=86.5% paths=ARCH.md,ASSETS.md,README.md,scripts/e2e.ts(+51)
2026-12-31T14:31:13Z s=8db47078 FINDING src/app.ts:dictate, take, sendWhenHeard, src/ui.ts:interpreting learn=test: scripts/e2e/lessons.ts covers each case with real speech
2026-12-31T14:31:24Z s=8db47078 DONE fp=99f1b69f31a1 cov=86.5% paths=ARCH.md,ASSETS.md,README.md,scripts/e2e.ts(+51)
2026-12-31T14:43:29Z s=8db47078 FAIL tests.e2e.1
2026-12-31T14:43:45Z s=8db47078 FAIL tests.e2e.1
2026-12-31T14:47:23Z s=8db47078 DONE fp=356387d56daa cov=86.7% paths=ARCH.md,ASSETS.md,README.md,scripts/e2e.ts(+52)
2026-12-31T14:47:23Z s=8db47078 FINDING src/learning/level.ts, src/local/tutor.ts:instruction, englishReply learn=test: scripts/e2e/talk.ts checks all four levels with the real model, test/local-tutor.test.ts the cut, scripts/e2e/chat.ts the choice
2026-12-31T15:36:38Z s=8db47078 DONE fp=c38b3d9981e0 cov=86.8% paths=ARCH.md,ASSETS.md,README.md,scripts/e2e.ts(+57)
2026-12-31T15:36:38Z s=8db47078 FINDING src/learning/level.ts:examples, src/local/tutor.ts:learnerPart learn=test: scripts/e2e/talk.ts and test/local-tutor.test.ts
2026-12-31T15:36:38Z s=8db47078 FINDING src/local/translate.ts:translator, waiting learn=none: the browser of the test has no translator
2026-12-31T15:36:38Z s=8db47078 FINDING src/local/asr.ts:corrected learn=test: test/asr.test.ts
2026-12-31T15:36:38Z s=8db47078 FINDING src/app.ts:sendQuick, startQuick, endQuick, src/ui.ts:quicksAfter learn=test: scripts/e2e/quick.ts and scripts/e2e/chat.ts
