/**
 * Look for mistakes in a course: words without a card, missing meanings and pictures, worksheets and tests that reject their own answer.
 * Usage: bun scripts/check-course.ts <language> [part…]
 * A part is words, files, letters, a1, a2, b1, b2 or tests. Without one it checks everything.
 * Each problem is one line. Without any the program ends with 0.
 */
import "./bun-version"
import { existsSync } from "node:fs"
import { choose } from "./course"

const [language = "ru", ...only] = Bun.argv.slice(2)
const wanted = (part: string) => !only.length || only.includes(part)
choose(language)
const { course, from, script } = await import("../src/courses/chosen")
if (course.language !== language) throw Error("No such course: " + language)
const { loadTexts, meaning, told, t } = await import("../src/i18n")
const { languages } = await import("../src/languages")
const problems: string[] = []
const check = (fine: unknown, problem: string) => void (fine || problems.push(problem))
for (const lang of from) await loadTexts(lang)
const cyrillic = (text: string) => /\p{Script=Cyrillic}/u.exec(text)
/** A learner who does not read Russian meets Cyrillic letters only as the words of the Russian course. */
const unread = (text: string, lang: string) => lang !== "ru" && language !== "ru" && cyrillic(text) && text.slice(Math.max(0, cyrillic(text)!.index - 30)).slice(0, 80)

const { firstWords, highlights, lessons, picture, phrases, sentenceOf, spokenLines, words } = await import("../src/learning/content")
const { letters, letterWords } = await import("../src/learning/alphabet")
const { rules } = await import("../src/learning/rules")
const { sheets: tables } = await import("../src/learning/sheets")
const { praises } = await import("../src/learning/praise")
const { target, tokens, spokenForm } = await import("../src/learning/token")
const { annotate } = await import("../src/learning/notes")

if (wanted("words")) {
// Words
check(lessons.length === 136 && highlights.length === 6 * 136, `words: ${highlights.length} words to learn with the dialogues`)
const spelled = new Map<string, string>()
for (const { id, text } of words) {
  const key = target.loose(target.headword(text))
  check(!spelled.has(key), `words: "${text}" has two cards, ${id} and ${spelled.get(key)}`)
  spelled.set(key, id)
}
const everything = [...phrases, ...letterWords, ...tables.flatMap((table) => table.words), ...rules.flatMap((rule) => rule.examples)]
for (const p of everything) {
  check(target.knows(p.text) || /\d/.test(p.text), `words: "${p.text}" has letters of another language`)
  for (const lang of from) check(meaning(p, lang) && !!cyrillic(meaning(p, lang)) === (lang === "ru"), `words: no meaning of "${p.text}" in ${lang}: ${meaning(p, lang)}`)
}
for (const p of [...words, ...letterWords, ...tables.flatMap((table) => table.words)]) check(existsSync("public" + picture(p)), `pictures: ${picture(p)} for "${p.text}" is missing, run bun scripts/illustrate.ts ${language}`)
check(firstWords.length >= 240, `words: only ${firstWords.length} first words`)
const met = new Set<string>()
const groups = Map.groupBy(firstWords, (word) => sentenceOf(word)!.id.split("-")[1])
for (const [group, list] of groups) {
  for (const word of list) met.add(target.plain(target.headword(word.text)))
  for (const word of list) {
    const used = tokens(sentenceOf(word)!.text)
    check(used.includes(target.plain(target.headword(word.text))), `first words, ${group}: "${sentenceOf(word)!.text}" lacks "${word.text}"`)
    for (const token of used) check(met.has(token), `first words, ${group}: "${token}" comes later than "${sentenceOf(word)!.text}"`)
  }
}
for (const lesson of lessons)
  for (const line of spokenLines(lesson)) for (const { text, note } of annotate(line.text, from[0], { line: line.id, sentence: meaning(line) })) check(note || !target.knows(text), `words: nothing explains "${text}" in ${line.id}`)

// Letters, rules and tables
for (const { letter, hint, words } of letters) {
  check(hint && words.length === 3, `letters: ${letter} needs a hint and three words`)
  for (const word of words) check(word.text.toLowerCase().includes(letter.toLowerCase()), `letters: "${word.text}" has no ${letter}`)
}
for (const { title, text, examples } of rules) check(text && examples.length > 1, `rules: "${title}" needs a text and two examples`)
const explained = [...letters.map(({ hint }) => hint), ...rules.flatMap(({ title, text, examples }) => [title, text, ...examples.map(({ sound }) => `[${sound}]`)]), ...tables.flatMap((table) => table.groups.map(({ rule }) => rule))]
for (const lang of from) for (const text of explained) check(!unread(told(text, lang), lang), `letters: no text in ${lang} for "${text}"`)
for (const table of tables) check(table.groups.length > 2 && table.groups.every(({ rule, words }) => rule && words.length), `tables: ${table.id} lacks a rule or rows`)
for (const { id } of praises) check(script.texts.has(id), `praise: ${id} is missing`)
for (const pattern of [...course.chat.greetings, ...(course.chat.feelings ?? []), ...course.chat.topics]) check(script.texts.has(pattern[1]), `chat: no line ${pattern[1]}`)
check(cardOfWinner(), `winner: "${course.winner}" has no card`)
function cardOfWinner() {
  return words.some((word) => word.text === course.winner)
}

}

if (wanted("files")) {
  const { praiseClip } = await import("../src/learning/praise")
  const { meaning: looked, readDictionary } = await import("../src/learning/dictionary")
  const { sceneries } = await import("../src/sceneries")
  const files = [
    `dictionary/${language}.dict`,
    ...(["f", "m"] as const).flatMap((teacher) => [`avatar/${course.tutors[teacher].files}.glb.br`, `avatar/${course.tutors[teacher].files}.webp.br`, `backdrops/${course.tutors[teacher].id}.webp`, ...praises.map((praise) => praiseClip(praise, teacher))]),
    ...(sceneries[language] ?? []).map((name) => `scenery/${name}.svg`),
  ]
  check((sceneries[language]?.length ?? 0) >= 20, `files: only ${sceneries[language]?.length ?? 0} sceneries`)
  const missing = files.filter((file) => !existsSync("public/" + file))
  for (const file of missing) check(false, `files: public/${file} is missing`)
  if (!missing.includes(files[0]!)) {
    // The dialogues contain everyday words in many forms, so they show whether the dictionary fits.
    const source = readDictionary(new TextDecoder().decode(Bun.gunzipSync(await Bun.file("public/" + files[0]).bytes())))
    const used = [...new Set(phrases.flatMap(({ text }) => tokens(text)))].filter((word) => target.knows(word))
    for (const lang of from) {
      const unknown = used.filter((word) => !looked(word, lang, source))
      check(unknown.length < used.length / 10, `files: the dictionary lacks ${unknown.length} of ${used.length} words in ${lang}, such as ${unknown.slice(0, 20).join(", ")}`)
    }
  }
}

// Worksheets
const { exercises, frontPage, onScreen, parts } = await import("../src/exercises")
check(parts.map(({ level }) => level).join() === "A0,A1,A2,B1,B2", "worksheets: the levels are not A0 to B2")
for (const { id, level, sheets } of parts) if (wanted(id)) check(sheets.length >= 25, `worksheets: ${level} has only ${sheets.length} sheets`)
check(new Set(exercises.map(({ id }) => id)).size === exercises.length, "worksheets: two sheets have the same ID")
for (const sheet of parts.flatMap(({ id, sheets }) => (wanted(id) ? sheets : [])))
  for (const lang of from) {
    let html: string
    try {
      html = onScreen(sheet, lang)
    } catch (error) {
      problems.push(`worksheets: ${sheet.id}: ${(error as Error).message}`)
      continue
    }
    check(!unread(html, lang), `worksheets: ${sheet.id} has no text in ${lang}: ${unread(html, lang)}`)
    check(!html.includes("undefined"), `worksheets: ${sheet.id} shows "undefined": ${/.{60}undefined/s.exec(html)?.[0]}`)
    const groups = new Map<string, number>()
    for (const [, correct, name] of html.matchAll(/<label class="ws-choice" (data-correct)?[^>]*><input type="radio" name="([^"]+)"/g)) groups.set(name, (groups.get(name) ?? 0) + (correct ? 1 : 0))
    for (const [name, right] of groups) check(!name.startsWith(sheet.id + "-") || right === 1, `worksheets: ${name} has ${right} right options`)
    check((html.match(/data-solution="|data-key="|data-correct|--ws-picture-x:|ws-draw/g)?.length ?? 0) > 5, `worksheets: ${sheet.id} has too little to answer`)
    for (const section of html.split("<section ").slice(1)) {
      const bank = /<ul class="ws-word-bank".*?<\/ul>/s.exec(section)?.[0]
      if (!bank) continue
      const given = Array.from(bank.matchAll(/<li[^>]*>([^<]*?) ?<button/g), ([, word]) => word)
      for (const [, word] of section.matchAll(/class="ws-gap"[^>]*data-solution="([^"]*)"/g)) {
        check(given.includes(word), `worksheets: ${sheet.id}: the words for the gaps lack "${word}"`)
        given.splice(given.indexOf(word), 1)
      }
    }
    for (const [, file] of html.matchAll(/(?:src|href)="(pictures[^"]+)"/g)) check(existsSync("public/" + file), `worksheets: ${sheet.id}: no picture ${file}`)
  }
if (!only.length)
  for (const lang of from) {
    const page = frontPage(exercises, lang)
    check(!page.includes("undefined") && !unread(page, lang), `worksheets: the title page lacks a text in ${lang}`)
  }

// Tests
const { questionsOf } = await import("../src/tests/questions")
const { levelIds } = await import("../src/tests/results")
const fields = { words: 3, listen: 4, reply: 4, say: 4, gap: 2, form: 3, order: 2, text: 5 }
for (const [level, kinds] of wanted("tests") ? Object.entries(course.bank.levels) : [])
  for (const [kind, text] of Object.entries(kinds))
    for (const row of text.trim().split("\n")) {
      const parts = row.split("|")
      check(parts.length === fields[kind as keyof typeof fields] && parts.every(Boolean), `tests: ${level} ${kind} needs ${fields[kind as keyof typeof fields]} fields: ${row}`)
      if (kind === "words") check(tokens(parts[2] ?? "").includes(target.plain(target.headword(parts[0]))), `tests: ${level}: "${parts[2]}" lacks "${parts[0]}"`)
      if (kind === "gap" || kind === "form") check(parts[0].match(/\{[^{}]+\}/g)?.length === 1, `tests: ${level} ${kind} needs one gap: ${row}`)
    }
const seen = new Set<string>()
for (const level of wanted("tests") ? levelIds : [])
  for (let seed = 0; seed < 60; seed++) {
    const asked = questionsOf(level, seed * 7919)
    check(asked.length === 20 && new Set(asked.map(({ id }) => id)).size === 20, `tests: ${level} has ${asked.length} different questions instead of 20`)
    for (const question of asked) {
      if (seen.has(question.id)) continue
      seen.add(question.id)
      const answer = question.input === "choice" ? "0" : typeof question.solution === "string" ? question.solution : ""
      check(question.accepts(answer, false), `tests: ${question.id} rejects its own answer "${answer}"`)
      if (question.input === "speak") check(question.accepts(answer, true), `tests: ${question.id} rejects its own spoken answer "${answer}"`)
      if (question.input !== "choice") check(!question.accepts(spokenForm("xyz").join(), false), `tests: ${question.id} accepts nonsense`)
      for (const lang of from) {
        const shown = question.options?.map((option) => ("text" in option ? option.text : told(option.say, lang)))
        if (shown) check(new Set(shown).size === shown.length, `tests: ${question.id} has two equal options in ${lang}: ${shown.join(" / ")}`)
        for (const text of [question.ask, question.meaning, ...(question.options ?? [])])
          if (text && "say" in text) check(!unread(told(text.say, lang), lang), `tests: ${question.id} has no text in ${lang}: ${text.say}`)
      }
    }
  }
console.log(problems.slice(0, 200).join("\n") || `The course in ${t(languages[course.language].english, undefined, "en")} ${only.length ? `has no problems in ${only.join(", ")}` : "is complete"}.`)
process.exit(problems.length ? 1 : 0)
