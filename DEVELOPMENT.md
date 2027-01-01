# Development and hosting

[README](README.md) explains how to run SlovaLibre on your computer. This page is for people who change or publish it.

## Commands

- `make setup` installs the pinned Bun and the locked dependencies.
- `make start` builds the site and serves it in the background, `make stop` ends it, and `make log` shows its messages.
- `make verify` runs TypeScript, oxlint, the unit tests, coverage and Chromium against a fresh build. Install the browser with `bunx playwright-core install chromium`, or set `CHROMIUM_PATH` to one that you have. The first run downloads the speech and chat models from Hugging Face into `tmp/models/`. The chat parts need a graphics chip. Without one they say so and test only the tutors.
- `make gate` runs the same checks with the pinned defuss-vae verifier, which also checks the documentation. It needs Python 3.9 or later.
- `bun scripts/check-course.ts de` looks for mistakes in one course, such as words without a card or worksheets that reject their own answer.

`scripts/e2e.ts` runs every browser part in `scripts/e2e/`. A single part runs with `bun scripts/e2e/courses.ts` after `bun scripts/build.ts`.

## Change a course

Each course has a folder in `src/courses/`.

| File | Content |
| --- | --- |
| `letters.ts`, `rules.ts`, `tables.ts` | alphabet, reading rules, numbers, times and prices |
| `first-words.ts`, `lexicon.ts` or `lexicon/` | cards and their pictures |
| `sheets/` | worksheets, one file per level |
| `bank.ts` | questions of the level tests |
| `chat.ts` | instructions, examples and prepared lines of the chat |
| `target.ts` | how the language splits words, compares speech and writes numbers |
| `told/` | meanings and explanations, one file per language of the learner |

- Keep the IDs of cards, lines and worksheets and the order of the answers. Stored progress belongs to them.
- *Stars* in an explanation mark the words of the course, so that the right voice reads them.
- `src/dialogues/` holds the dialogues: `scenes.ts` lists topics and roles, and `ru.ts`, `en.ts` and `de.ts` hold the lines. A new line needs the same name in all three. `changes.ts` in the German and the English course replaces lines that only fit Russia.
- If the Russian voice stresses a word wrongly, add the text with an accent mark to `src/courses/ru/stress.ts`.

## Add a language

- **For explanations:** an entry in `src/languages.ts`, a file in `src/i18n/`, one in `src/dialogues/`, and its texts in `told/` of each course that it explains. Then add it to `from` in `src/courses/chosen.ts`. The key of an interface text is the English text in `t("…")`.
- **To learn:** a folder in `src/courses/` that fits `types.ts`, an entry in `src/courses/chosen.ts`, two tutors, sceneries and a dictionary. The language also needs a voice that runs in the browser. [The plan](plans/multilang.md) has the details.

## Build pictures, voices and dictionaries

The results are in the repository. Run these scripts only after a change.

- `bun scripts/illustrate.ts` writes the pictures in `public/pictures` and `public/scenes`. `scripts/header-art.ts` draws the header pictures, `scripts/sheet-art.ts` numbers, clocks and money.
- `bun scripts/scenery.ts` draws the sceneries behind the page. Each course has a file in `scripts/scenery/`, and `scripts/scenery-art.ts` holds the parts, such as domes and trees.
- `bun scripts/praise.ts de` records the praise of both tutors with the voices of the app. It needs `lame` and a finished build. It prints what the speech recognition understood.
- `bun scripts/dictionary/wikdict.ts de de-ru.sqlite3 en-ru.sqlite3` builds the German dictionary from WikDict databases, and `en en-ru.sqlite3 de-ru.sqlite3` the English one. `bun scripts/dictionary/openrussian.ts` builds the Russian one. The other two need it to connect German and English, so build that first.
- `bun scripts/backdrop.ts mary` has the place behind a tutor painted. It needs a signed-in [Codex](https://github.com/openai/codex) command line and `cwebp`, and it sends only the description in the script.
- `sh tutor_models/make.sh` builds the tutors for German and English. [tutor_models](tutor_models/README.md) explains the steps.

## Publish the site

`.github/workflows/pages.yml` publishes the site on GitHub Pages after every push to `main`. Switch it on once in the settings of the repository: under **Pages**, choose **GitHub Actions** as the source.

For another host, run `bun run build` and publish the contents of `dist/`, including `.nojekyll`, to an HTTPS address. Any static server works, also under a path such as `/learn/`. Opening the files via `file://` does not work.

To show the logo when someone shares a link, set `SITE_URL` in `.env` to the public address before building. The workflow uses the address of GitHub Pages, or the repository variable `SITE_URL` if you have your own domain.

## Local data

The browser keeps cards, points, worksheets, test results and settings. Each address and each browser profile has its own. **Settings** saves the progress of all courses to one JSON file. When you load a file, the better result wins, and answers that already stand on a worksheet stay. Files from earlier versions still load.

SlovaLibre was called Volna before, and the service in `make` still has that name.
