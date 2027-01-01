import { strict as assert } from "node:assert"
import { meaning } from "../../src/i18n"
import { firstWords, lessons, sentenceOf } from "../../src/learning/content"
import { levels } from "../../src/learning/level"
import { gpu, hasGraphicsChip, run, saidText } from "./page"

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
/** How chats begin, and what the answer has to contain. The tutor once answered "Hi, Mary." with "You know, I'm a bit of a coffee lover". */
const openings: Record<"en" | "de", [said: string, right: RegExp][]> = {
  en: [
    ["Hi, NAME.", /^(?:hi|hey|hello)\b/i],
    ["Hello!", /^(?:hi|hey|hello)\b/i],
    ["Good morning!", /^good morning/i],
    ["Hi, how are you?", /\b(?:good|fine|great|well|okay)\b/i],
    ["Hi, my name is Tom.", /^(?!.*I(?:'|’)m Tom).*(?:\b(?:hi|hey|hello|nice)\b|Tom)/i],
  ],
  de: [
    ["Hallo, NAME.", /^(?:hallo|hi|hey)\b/i],
    ["Guten Morgen!", /^guten morgen/i],
    ["Hallo, wie geht es dir?", /\b(?:gut|super|prima|bestens|okay)\b/i],
    ["Hallo, ich heiße Tom.", /^(?!.*ich (?:bin|heiße) Tom).*(?:hallo|freut|Tom)/i],
  ],
}
/** The prompt once called the learner "your friend", and the tutor asked about the day of that friend. */
const stranger = /\byour friend\b|\bfriend(?:'|’)s day\b|\bdein(?:e[mnrs])? Freund(?:e?s)?\b/i
/** "I live in Hamburg." must not get the answer "I live in Hamburg." */
const echoes = (user: string, reply: string) => inWords(user).slice(0, 3).join(" ") === inWords(reply).slice(0, 3).join(" ") && !/\?|\b(?:too|also|auch)\b/i.test(reply)
const keepsSides = (talks: { user: string; reply: string }[][], expected: Exchange[]) => {
  const mixed = expected.flatMap(([, right, wrong], i) => {
    const { user, reply } = talks[i]!.at(-1)!
    return right.test(reply) && !wrong?.test(reply) ? [] : [`${user} → ${reply}`]
  })
  return { mixed, share: 1 - mixed.length / expected.length }
}

/** What the model said in German after an unlucky example in front of the chat. A quarter of its answers sounded like this. */
const odd = /geht(?:'|’)?s? (?:es )?auch|für dich\?|zu sprechen|Assistent/i
const sentencesIn = (text: string) => (text.match(/(?:[^.!?]|\.(?=\d))+[.!?]+/g) ?? []).filter((part) => part.trim().split(/\s+/).length > 2).length
const names = { ru: ["Masha", "Maxim"], de: ["Marie", "Michi"], en: ["Mary", "Max"] }
const openedWell = (answered: { user: string; reply: string }[][], expected: [string, RegExp][]) => {
  const wrong = expected.flatMap(([, right], i) => (right.test(answered[i]![0]!.reply) ? [] : [`${answered[i]![0]!.user} → ${answered[i]![0]!.reply}`]))
  if (wrong.length) console.log(new Date().toISOString(), "INFO odd start", wrong.join(" | "))
  return 1 - wrong.length / expected.length
}

// The browser of the test has no translator, so this part starts behind it. The rest of the chat is in chat.ts.
await run("talk", { args: gpu }, async ({ page, url, click }) => {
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
  const begun: Record<string, number[]> = { ru: [], de: [], en: [] }
  const startsOf = (language: "ru" | "de" | "en", teacher: "f" | "m") => openings[language === "de" ? "de" : "en"].map(([said]) => [said.replace("NAME", names[language][teacher === "f" ? 0 : 1]!)])
  for (const [teacher, level] of [["f", "A1"], ["m", "A2"], ["f", "B1"], ["m", "B2"]] as const) {
    const talks = await page.evaluate(([talks, teacher, level]) => (window as any).talk(talks, teacher, level), [[...topics.map(([said]) => [said]), ...long, ...sides.en.map(([said]) => said), ...startsOf("ru", teacher)], teacher, level] as const)
    const { mixed, share } = keepsSides(talks.slice(topics.length + long.length), sides.en)
    begun.ru!.push(openedWell(talks.slice(-openings.en.length), openings.en))
    clear.ru!.push(share)
    if (mixed.length) console.log(new Date().toISOString(), "INFO mixed up", teacher, level, mixed.join(" | "))
    const all = talks.flat()
    for (const { user, reply, next } of all) {
      console.log(new Date().toISOString(), "INFO", teacher, level, user, "→", reply, "→", next.join(" / "))
      assert(reply, user)
      // The answer must stay English for the translator.
      assert.doesNotMatch(reply, /[а-яё]/i)
      assert(sentencesIn(reply) <= levels[level].sentences, reply)
      assert.doesNotMatch(reply, stranger)
    }
    const missed = topics.filter(([, topic], i) => !topic.test(talks[i][0].reply))
    console.log(new Date().toISOString(), "INFO off the topic", teacher, level, missed.length)
    assert(missed.length <= 2, missed.join())
    copied.ru!.push(all.filter((turn: any) => echoes(turn.user, turn.reply)).length / all.length)
    words[level] = all.reduce((sum: number, turn: any) => sum + turn.reply.split(" ").length, 0) / all.length
    hard[level] = hardShare(all.flatMap((turn: any) => [turn.reply, ...turn.next]))
    // Most answers have a next line that the learner can tap, and many have two.
    const offered = [1, 2].map((n) => all.filter((turn: any) => turn.next.length >= n).length / all.length)
    console.log(new Date().toISOString(), "INFO suggestions", teacher, level, "one", offered[0], "two", offered[1])
    assert(offered[0]! > 0.8 && offered[1]! > 0.4)
  }
  console.log(new Date().toISOString(), "INFO words per answer", JSON.stringify(words), "share of hard words", JSON.stringify(hard))
  assert(words.A1 < words.A2 && words.A2 < words.B2 && words.B1 < words.B2)
  assert(words.A1 < 7 && hard.A1 < 0.3 && hard.A1 < hard.B2)

  // This browser has no translator, so the Russian course loads the one of Firefox between the model and the learner.
  const russian: [said: string[], right: RegExp][] = [
    [["Привет!"], /^(?:привет|здравствуй)/i],
    [["Доброе утро!"], /^добр/i],
    [["Как дела?"], /хорошо|порядке|отлично|неплохо|нормально/i],
    [["У меня есть собака.", "Её зовут Рекс.", "Как зовут мою собаку?"], /Рекс/],
    [["Я живу в Гамбурге."], /Гамбург/],
    [["Сколько тебе лет?"], /\d\d/],
    [["Где ты живёшь?"], /Москв/],
    // In the Russian course the learner may write English as well.
    [["I want to eat pizza."], /пицц/i],
  ]
  let fitting = 0
  let asked = 0
  for (const [teacher, level] of [["f", "A1"], ["m", "B2"]] as const) {
    const answered: { user: string; reply: string; next: { text: string; own?: { en?: string } }[] }[][] = await page.evaluate(([talks, teacher, level]) => (window as any).speak(talks, teacher, level, "en"), [russian.map(([said]) => said), teacher, level] as const)
    for (const { user, reply, next } of answered.flat()) {
      console.log(new Date().toISOString(), "INFO ru", teacher, level, user, "→", reply, "→", next.map(({ text, own }) => `${text} (${own?.en})`).join(" / "))
      for (const text of [reply, ...next.map(({ text }) => text)]) {
        assert.match(text, /[а-яё]/i)
        // The hint for the translator never reaches the learner.
        assert.doesNotMatch(text, /дорогой друг|\b(?:the|you|is)\b/i)
        // "How about you?" word by word.
        assert.doesNotMatch(text, /как насч[её]т (?:тебя|вас)\?/i)
      }
      // The English sentence of the model is the meaning of the line.
      assert(next.every(({ own }) => own?.en))
    }
    fitting += russian.filter(([, right], i) => right.test(answered[i]!.at(-1)!.reply)).length
    asked += russian.length
    const offered = answered.flat().filter(({ next }) => next.length).length / answered.flat().length
    console.log(new Date().toISOString(), "INFO ru fitting", fitting, "of", asked, "suggestions", offered)
    assert(offered > 0.7, String(offered))
  }
  assert(fitting > 0.7 * asked, `${fitting} of ${asked}`)

  // German and English are languages of the model, so there it answers without the translator.
  const own = {
    de: [["Ich habe einen Hund.", "Er heißt Rex."], ["Ich habe gestern einen Film gesehen.", "Er war lustig."], ["Ich arbeite zu viel."], ["Ich möchte Pizza essen."], ["Was hast du heute gegessen?"]],
    en: [["I have a dog.", "His name is Rex."], ["I watched a movie yesterday.", "It was funny."], ["I work too much."], ["I want to eat pizza."], ["What did you eat today?"]],
  }
  for (const [language, talks] of Object.entries(own)) {
    await page.evaluate((language) => {
      localStorage.setItem("learning", language)
      localStorage.setItem("native", "ru")
    }, language)
    await page.reload()
    await load()
    const length: Record<string, number> = {}
    const strange: string[] = []
    let replies = 0
    for (const [teacher, level] of [["f", "A1"], ["m", "A2"], ["f", "B1"], ["m", "B2"]] as const) {
      const expected = sides[language as "de" | "en"]
      const answered: { user: string; reply: string; next: unknown[] }[][] = await page.evaluate(([talks, teacher, level]) => (window as any).speak(talks, teacher, level), [[...talks, ...expected.map(([said]) => said), ...startsOf(language as "de" | "en", teacher)], teacher, level] as const)
      const { mixed, share } = keepsSides(answered.slice(talks.length), expected)
      begun[language]!.push(openedWell(answered.slice(talks.length + expected.length), openings[language as "de" | "en"]))
      clear[language]!.push(share)
      if (mixed.length) console.log(new Date().toISOString(), "INFO mixed up", language, teacher, level, mixed.join(" | "))
      const all = answered.flat()
      // Only the Russian course loads a translator.
      assert(all.every(({ next }) => !next.length))
      for (const { user, reply } of all) {
        console.log(new Date().toISOString(), "INFO", language, teacher, level, user, "→", reply)
        assert(reply, user)
        assert.doesNotMatch(reply, /[а-яё]/i)
        assert.doesNotMatch(reply, stranger)
      }
      copied[language]!.push(all.filter(({ user, reply }) => echoes(user, reply)).length / all.length)
      replies += all.length
      strange.push(...all.filter(({ reply }) => odd.test(reply)).map(({ reply }) => reply))
      length[level] = all.reduce((sum, { reply }) => sum + reply.split(" ").length, 0) / all.length
    }
    console.log(new Date().toISOString(), "INFO words per answer", language, JSON.stringify(length))
    if (language === "de") {
      console.log(new Date().toISOString(), "INFO odd German", strange.length, "of", replies, strange.join(" | "))
      assert(strange.length < 0.12 * replies, strange.join())
    }
    assert(length.A1 < length.B2 && length.A1 < 10)
  }
  // The English course needs no translator, so here the chat runs as the learner sees it, with the suggestions of the model.
  await page.reload()
  await click("chat")
  // The model is stored by now, so it loads by itself.
  await page.waitForSelector("#message", { timeout: 60_000 })
  for (const [i, text] of ["Hi, Mary.", "I have a dog."].entries()) {
    await page.fill("#message", text)
    await page.press("#message", "Enter")
    await page.waitForFunction((count) => document.querySelectorAll("#log .exchange").length === count && !document.querySelector('[data-action="stop"]'), i + 1)
  }
  const offers = page.locator('#log [data-action^="cue-"]')
  await offers.first().waitFor({ timeout: 60_000 })
  const count = await offers.count()
  assert(count === 1 || count === 2, String(count))
  const last = (await saidText(offers.nth(count - 1).locator("strong")))!
  console.log(new Date().toISOString(), "INFO offered", await offers.allInnerTexts())
  await click("cue-" + (count - 1))
  assert.equal(await page.inputValue("#message"), last)

  const mean = (by: Record<string, number[]>) => Object.fromEntries(Object.entries(by).map(([language, all]) => [language, all.reduce((sum, share) => sum + share, 0) / all.length]))
  const shares = mean(clear)
  const repeated = mean(copied)
  console.log(new Date().toISOString(), "INFO share of answers that keep the two sides apart", JSON.stringify(shares), "that repeat the learner", JSON.stringify(repeated), "good starts", JSON.stringify(mean(begun)))
  for (const [language, share] of Object.entries(mean(begun))) assert(share! > 0.85, `${language} starts well in ${share}`)
  // A tutor who takes "your day" for the day of the learner makes a chat impossible.
  for (const [language, share] of Object.entries(shares)) assert(share! > 0.7, `${language} ${share}`)
  for (const [language, share] of Object.entries(repeated)) assert(share! < 0.1, `${language} repeats ${share}`)
})
