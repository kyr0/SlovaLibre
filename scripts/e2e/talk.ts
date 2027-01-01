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

  // Every talk starts after the prepared greeting.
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
  for (const [teacher, level] of [["f", "A1"], ["m", "A2"], ["f", "B1"], ["m", "B2"]] as const) {
    const talks = await page.evaluate(([talks, teacher, level]) => (window as any).talk(talks, teacher, level), [[...topics.map(([said]) => [said]), ...long], teacher, level] as const)
    const all = talks.flat()
    for (const { user, reply, next } of all) {
      console.log(new Date().toISOString(), "INFO", teacher, level, user, "→", reply, "→", next)
      assert(reply, user)
      // The instruction for the level is Russian. The answer must stay English for the translator.
      assert.doesNotMatch(reply, /[а-яё]/i)
      assert((reply.match(/[.!?]+(?= |$)/g) ?? []).length <= levels[level].sentences, reply)
    }
    // In a few words "How old is he?" fits a dog as well, so beginners need not hear every topic again.
    const missed = topics.filter(([, topic], i) => !topic.test(talks[i][0].reply))
    assert(missed.length <= (levels[level].sentences === 1 ? 2 : 0), missed.join())
    words[level] = all.reduce((sum: number, turn: any) => sum + turn.reply.split(" ").length, 0) / all.length
    hard[level] = hardShare(all.flatMap((turn: any) => [turn.reply, turn.next ?? ""]))
    // The teacher keeps the conversation going. Most questions have an answer that the learner can tap.
    assert(all.filter((turn: any) => turn.reply.endsWith("?")).length > all.length * 0.6)
    assert(all.filter((turn: any) => turn.next).length > all.length * 0.6)
  }
  console.log(new Date().toISOString(), "INFO words per answer", JSON.stringify(words), "share of hard words", JSON.stringify(hard))
  assert(words.A1 < words.A2 && words.A2 < words.B2 && words.B1 < words.B2)
  assert(words.A1 < 7 && hard.A1 < 0.25 && hard.A1 < hard.B2)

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
      const all: { user: string; reply: string }[] = await page.evaluate(([talks, teacher, level]) => (window as any).speak(talks, teacher, level), [talks, teacher, level] as const)
      for (const { user, reply } of all) {
        console.log(new Date().toISOString(), "INFO", language, teacher, level, user, "→", reply)
        assert(reply, user)
        assert.doesNotMatch(reply, /[а-яё]/i)
      }
      assert(all.filter(({ reply }) => reply.endsWith("?")).length > all.length * 0.6, `${language} ${level}`)
      length[level] = all.reduce((sum, { reply }) => sum + reply.split(" ").length, 0) / all.length
    }
    console.log(new Date().toISOString(), "INFO words per answer", language, JSON.stringify(length))
    assert(length.A1 < length.B2 && length.A1 < 10)
  }
})
