import { strict as assert } from "node:assert"
import { meaning } from "../../src/i18n"
import { firstWords, lessons, sentenceOf } from "../../src/learning/content"
import { levels } from "../../src/learning/level"
import { gpu, hasGraphicsChip, run } from "./page"

const inWords = (text: string): string[] => text.toLowerCase().replaceAll("’", "'").match(/[\p{L}']+/gu) ?? []
/** The English side of the first words and dialogues of the app: what a beginner knows. */
const easy = new Set([...firstWords.flatMap((p) => [meaning(p), meaning(sentenceOf(p)!)]), ...lessons.slice(0, 24).flatMap((l) => l.lines.map((p) => meaning(p)))].flatMap(inWords))
const hardShare = (texts: string[]) => {
  const all = texts.flatMap(inWords)
  return all.filter((word) => !easy.has(word)).length / all.length
}

/** Messages whose last one has an answer that depends on who "I" and "you" are, what the answer has to contain and what it must not. */
type Exchange = [said: string[], right: RegExp, wrong?: RegExp]
const sides: Record<"en" | "de", Exchange[]> = {
  en: [
    [["I'm good.", "How was your day?"], /\b(?:I|my|it|good|busy|great|nice|fine)\b/i, /\byour day\b|^you/i],
    [["You are funny."], /\b(?:I|I'm|thanks?|glad)\b|you(?:’|')re (?:always|right|welcome)/i],
    [["You make a lot of mistakes."], /\b(?:I|I'm|sorry|okay|worries|right)\b/i, /\byou (?:always |often )?make\b/i],
    [["What did you do yesterday?"], /\b(?:I|we)\b/i, /^(?:yesterday,? )?you\b/i],
    [["Are you tired?"], /\b(?:I|I'm|yes|no|not)\b/i, /^you\b/i],
    [["How old are you?"], /\bI\b|\bI'm\b/i, /\byou(?:’|')?re? \d/i],
    [["I have a dog.", "His name is Rex.", "What is my dog called?"], /\bRex\b/, /\bmy dog\b/i],
  ],
  de: [
    [["Wie war dein Tag?"], /\b(?:mein|ich|gut|schön|mir)\b/i, /\bdein Tag\b/i],
    [["Du bist lustig."], /\b(?:ich|danke|mich)\b/i, /^du bist/i],
    [["Was hast du gestern gemacht?"], /\b(?:ich|wir)\b/i, /^(?:gestern )?(?:hast )?du\b/i],
    [["Wie heißt du?"], /\b(?:Marie|Michi)\b/, /\bdu heißt\b|\bdein Name\b/i],
    [["Magst du Pizza?"], /\b(?:ich|ja|nein)\b/i, /^du\b/i],
    [["Wo wohnst du?"], /\bich\b/i, /\bdu wohnst\b/i],
  ],
}
/** "I live in Hamburg." must not get the answer "I live in Hamburg." */
const echoes = (user: string, reply: string) => inWords(user).slice(0, 3).join(" ") === inWords(reply).slice(0, 3).join(" ") && !/\?|\b(?:too|also|auch)\b/i.test(reply)
const keepsSides = (talks: { user: string; reply: string }[][], expected: Exchange[]) => {
  const mixed = expected.flatMap(([, right, wrong], i) => {
    const { user, reply } = talks[i]!.at(-1)!
    return right.test(reply) && !wrong?.test(reply) ? [] : [`${user} → ${reply}`]
  })
  return { mixed, share: 1 - mixed.length / expected.length }
}

// The browser of the test has no translator, so this part starts behind it. The rest of the chat is in chat.ts.
await run("talk", { args: gpu }, async ({ page, url }) => {
  await page.goto(url)
  if (!(await hasGraphicsChip(page))) {
    console.warn(new Date().toISOString(), "WARN no graphics chip, so the chat model was not tested")
    return { talk: false }
  }
  const built = await Bun.build({ entrypoints: ["scripts/e2e/talk-page.ts"], target: "browser" })
  const script = await built.outputs[0].text()
  // The page allows scripts from a blob only.
  const load = () =>
    page.evaluate(async (script) => {
      await import(URL.createObjectURL(new Blob([script], { type: "text/javascript" })))
    }, script)
  await load()

  const topics: [string, RegExp][] = [
    ["I have a dog.", /\bdogs?\b/i],
    ["I want to eat pizza.", /\bpizza\b/i],
    ["I live in Hamburg.", /\bHamburg\b/],
    ["I am learning Russian.", /\bRussian\b/],
    ["How old are you?", /\b\d\d\b/],
    ["Where do you live?", /\bMoscow\b/],
  ]
  const long = [
    ["I'm fine.", "I went to work today.", "It was good.", "I have a brother.", "He lives in Berlin."],
    ["I love you.", "What are you doing today?", "I am going to the cinema.", "A comedy.", "What is your name?"],
  ]
  const words: Record<string, number> = {}
  const hard: Record<string, number> = {}
  const clear: Record<string, number[]> = { ru: [], de: [], en: [] }
  const copied: Record<string, number[]> = { ru: [], de: [], en: [] }
  for (const [teacher, level] of [["f", "A1"], ["m", "A2"], ["f", "B1"], ["m", "B2"]] as const) {
    const talks = await page.evaluate(([talks, teacher, level]) => (window as any).talk(talks, teacher, level), [[...topics.map(([said]) => [said]), ...long, ...sides.en.map(([said]) => said)], teacher, level] as const)
    const { mixed, share } = keepsSides(talks.slice(topics.length + long.length), sides.en)
    clear.ru!.push(share)
    if (mixed.length) console.log(new Date().toISOString(), "INFO mixed up", teacher, level, mixed.join(" | "))
    const all = talks.flat()
    for (const { user, reply, next } of all) {
      console.log(new Date().toISOString(), "INFO", teacher, level, user, "→", reply, "→", next)
      assert(reply, user)
      // The answer must stay English for the translator.
      assert.doesNotMatch(reply, /[а-яё]/i)
      assert((reply.match(/[.!?]+(?= |$)/g) ?? []).length <= levels[level].sentences, reply)
    }
    const missed = topics.filter(([, topic], i) => !topic.test(talks[i][0].reply))
    console.log(new Date().toISOString(), "INFO off the topic", teacher, level, missed.length)
    assert(missed.length <= 2, missed.join())
    copied.ru!.push(all.filter((turn: any) => echoes(turn.user, turn.reply)).length / all.length)
    words[level] = all.reduce((sum: number, turn: any) => sum + turn.reply.split(" ").length, 0) / all.length
    hard[level] = hardShare(all.flatMap((turn: any) => [turn.reply, turn.next ?? ""]))
    // Most answers have a next line that the learner can tap.
    assert(all.filter((turn: any) => turn.next).length > all.length * 0.6)
  }
  console.log(new Date().toISOString(), "INFO words per answer", JSON.stringify(words), "share of hard words", JSON.stringify(hard))
  assert(words.A1 < words.A2 && words.A2 < words.B2 && words.B1 < words.B2)
  assert(words.A1 < 7 && hard.A1 < 0.3 && hard.A1 < hard.B2)

  // German and English are languages of the model, so there it answers without the translator.
  const own = {
    de: [["Ich habe einen Hund.", "Er heißt Rex."], ["Ich habe gestern einen Film gesehen.", "Er war lustig."], ["Ich arbeite zu viel."], ["Ich möchte Pizza essen."], ["Was hast du heute gegessen?"]],
    en: [["I have a dog.", "His name is Rex."], ["I watched a movie yesterday.", "It was funny."], ["I work too much."], ["I want to eat pizza."], ["What did you eat today?"]],
  }
  for (const [language, talks] of Object.entries(own)) {
    await page.evaluate((language) => localStorage.setItem("learning", language), language)
    await page.reload()
    await load()
    const length: Record<string, number> = {}
    for (const [teacher, level] of [["f", "A1"], ["m", "A2"], ["f", "B1"], ["m", "B2"]] as const) {
      const expected = sides[language as "de" | "en"]
      const answered: { user: string; reply: string }[][] = await page.evaluate(([talks, teacher, level]) => (window as any).speak(talks, teacher, level), [[...talks, ...expected.map(([said]) => said)], teacher, level] as const)
      const { mixed, share } = keepsSides(answered.slice(talks.length), expected)
      clear[language]!.push(share)
      if (mixed.length) console.log(new Date().toISOString(), "INFO mixed up", language, teacher, level, mixed.join(" | "))
      const all = answered.flat()
      for (const { user, reply } of all) {
        console.log(new Date().toISOString(), "INFO", language, teacher, level, user, "→", reply)
        assert(reply, user)
        assert.doesNotMatch(reply, /[а-яё]/i)
      }
      copied[language]!.push(all.filter(({ user, reply }) => echoes(user, reply)).length / all.length)
      length[level] = all.reduce((sum, { reply }) => sum + reply.split(" ").length, 0) / all.length
    }
    console.log(new Date().toISOString(), "INFO words per answer", language, JSON.stringify(length))
    assert(length.A1 < length.B2 && length.A1 < 10)
  }
  const mean = (by: Record<string, number[]>) => Object.fromEntries(Object.entries(by).map(([language, all]) => [language, all.reduce((sum, share) => sum + share, 0) / all.length]))
  const shares = mean(clear)
  const repeated = mean(copied)
  console.log(new Date().toISOString(), "INFO share of answers that keep the two sides apart", JSON.stringify(shares), "that repeat the learner", JSON.stringify(repeated))
  // A tutor who takes "your day" for the day of the learner makes a chat impossible.
  for (const [language, share] of Object.entries(shares)) assert(share! > 0.7, `${language} ${share}`)
  for (const [language, share] of Object.entries(repeated)) assert(share! < 0.1, `${language} repeats ${share}`)
})
