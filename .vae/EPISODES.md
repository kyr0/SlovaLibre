# Episodes

<!-- Newest last. The gate appends FAIL|DONE|FINDING; past 100 entries it trims only its own oldest DONE|FAIL|learned
FINDING (git keeps them). Leads (LESSON, FINDING learn=none) stay until wrap settles them; doctor fails above 30.
Agents append `<UTC ISO> s=<session> LESSON <VAE-DIALECT>` only for a falsified HYPOTHESIS, a dead end, or a root cause.
Session start injects the 3 newest open entries: LESSON, FINDING learn=none, FAIL without a later DONE.
Wrap: EVERY lead becomes a test | .vae/VERIFY.py rule | one MEMORY line with BC, then delete; OR delete BC evidence. -->

2026-12-30T21:16:35Z s=8db47078 FAIL env.example,tests.e2e.1
2026-12-30T21:19:46Z s=8db47078 FAIL env.example
2026-12-30T21:36:04Z s=8db47078 DONE fp=a61964f3246f cov=83.2% paths=AGENTS.md,ARCH.md,ASSETS.md,Makefile(+125)
2026-12-30T21:36:04Z s=8db47078 FINDING src/theme.css:950 learn=verifier: rule css.selector-before-at-rule
2026-12-30T21:36:04Z s=8db47078 FINDING src/ui.ts:translation switch learn=test: scripts/e2e.ts checks the switch on the next and previous card
2026-12-30T21:36:04Z s=8db47078 FINDING src/app.ts:listenForSpeech learn=none: checked once by hand; the e2e run has no access to the audio contexts
2026-12-30T21:36:04Z s=8db47078 FINDING src/app.ts:blocked, hearWord, tune, hear, receive, dictate, say, stop learn=none: races between provider replies and taps, found by reading; no deterministic test written
2026-12-30T21:36:04Z s=8db47078 FINDING src/voice/mic.ts:startMic, src/local/asr.ts:borrow, src/browser.ts learn=none: leak found with a probe, not kept as a test
2026-12-30T21:36:04Z s=8db47078 FINDING src/local/tutor.ts:beforeAnnouncement learn=test: test/local-tutor.test.ts
2026-12-30T21:36:04Z s=8db47078 FINDING src/local-data.ts, src/voice/silero.ts, src/local/speech.ts, src/local/kartoffel, src/local/lfm.ts learn=none: failure paths of browser storage and downloads, not reproduced in the test suite
2026-12-30T21:36:04Z s=8db47078 FINDING src/local/packs.ts:voiceFiles, src/local/chat.ts, src/local/translate.ts learn=none: patterns checked against the library manifest by a probe
2026-12-30T21:36:04Z s=8db47078 FINDING src/learning/gender.ts learn=test: test/gender.test.ts, test/followup.test.ts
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
