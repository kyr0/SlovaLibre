import { strict as assert } from "node:assert"
import { meaning } from "../../src/i18n"
import { cardLevel, cardsFor, firstWords, lessons, picture, sentenceOf, spokenWords, words } from "../../src/learning/content"
import { run, saidText } from "./page"

const [cafe, hello] = ["cafe", "hello"].map((id) => lessons.find((lesson) => lesson.id === id)!)
const at = (level: string) => words.filter((card) => cardLevel(card) === level)
await run("vocab", {}, async ({ page, url, find, click, quiet, rehearse, say, reads, setting }) => {
  await page.goto(url)
  const open = async (lesson: string) => {
    await page.evaluate((lesson) => localStorage.setItem("lesson", lesson), lesson)
    await page.reload()
    await page.waitForSelector("#abc")
    await click("lessons")
  }
  await open("hello")
  // The words of level A0 come first, each in a short sentence. The other choices are first words too.
  await click("vocab")
  const [yes] = firstWords
  assert.equal(await page.locator("#line-text").innerText(), meaning(yes))
  assert.equal(await saidText(page.locator(".cloze")), "___, это я.")
  await reads(sentenceOf(yes)!.text, () => click("context"))
  const choices = await page.locator("#trainer .questionnaire-choice-label").allTextContents()
  assert(choices.every((choice) => firstWords.some((word) => word.text === choice)), choices.join())
  // A saved line is due at once, before the new words.
  await click("lessons")
  await click("save-0")
  await page.waitForSelector('[data-action="save-0"][aria-pressed=true]')
  await click("vocab")
  assert.equal(await page.locator("#line-text").innerText(), meaning(hello.lines[0]))
  await page.locator("#scope").selectOption("a0")
  // The list of all cards.
  await click("browse")
  assert.equal(await page.locator("#list .word-row small").count(), firstWords.length)
  assert.equal(await page.locator("#list .word-row").count(), firstWords.length)
  // The sentence can be heard there. Its card is the marked one then.
  await reads(sentenceOf(firstWords[2])!.text, () => click("listen-" + sentenceOf(firstWords[2])!.id))
  assert.equal(await page.locator("#list [aria-current] strong").innerText(), firstWords[2].text)
  await page.locator("#scope").selectOption("")
  assert.equal(await page.locator("#list .word-row").count(), at("A1").length + 1)
  // Beside "All cards" the learner steps through them. The card is read aloud, marked and in view, and the page stays put.
  const step = (way: "prev" | "next") => page.locator(`#heading [data-action="${way}"]`)
  const marked = () => page.locator("#list .word-row").evaluateAll((rows) => rows.findIndex((row) => row.matches("[aria-current]")))
  assert(await step("prev").isDisabled())
  const top = await page.evaluate(() => scrollY)
  for (let i = 0; i < 9; i++) await step("next").click()
  await step("prev").click()
  assert.equal(await marked(), 7)
  const view = await page.locator("#list").evaluate((list) => {
    const [box, row] = [list, list.querySelector("[aria-current]")!].map((e) => e.getBoundingClientRect())
    return { above: Math.min(0, row.top - box.top), below: Math.max(0, row.bottom - box.bottom), scrolled: list.scrollTop > 0, page: scrollY }
  })
  assert.deepEqual(view, { above: 0, below: 0, scrolled: true, page: top })
  assert.equal(await page.locator("#line-text").innerText(), await page.locator("#list [aria-current] strong").innerText())
  await page.locator("#scope").selectOption("health")
  assert.equal(await page.locator("#list .word-row").count(), cardsFor("health", hello, new Map()).filter((card) => cardLevel(card) === "A1").length)
  await page.locator("#word-search").fill("голова")
  assert.equal(await page.locator("#list .word-row").count(), 2)
  // The next card comes from the cards that were found.
  await step("next").click()
  assert.equal(await marked(), 0)
  await step("next").click()
  assert.equal(await marked(), 1)
  assert(await step("next").isDisabled())
  await page.locator("#scope").selectOption("lesson")
  assert.equal(await page.locator("#list .word-row").count(), cardsFor("lesson", hello, new Map()).length + 1)
  await click("browse")
  assert.equal(await page.locator("#scope").inputValue(), "lesson")

  // The scene of the lesson leads to its words, in every exercise in turn.
  await open("cafe")
  await click("scene")
  await page.locator("#scene img").evaluate((e) => (e as HTMLImageElement).decode())
  await page.locator('#scene [data-action="study-words"]').click()
  const mode = page.locator("#practice-mode")
  const form = page.locator("#trainer")
  assert.equal(await mode.locator('[aria-selected="true"]').getAttribute("data-action"), "mode-mixed")
  await page.locator("#card-kind").selectOption("all")
  await page.waitForSelector("#trainer[data-init][data-method=choice]")
  assert.equal(await form.getAttribute("data-state-name"), "default")
  assert.equal(await form.locator(".questionnaire-choice").count(), 4)
  assert.equal(await page.locator("#line-text").innerText(), "good morning")
  const options = await form.locator(".questionnaire-choice-label").allTextContents()
  assert.equal(new Set(options).size, 4)
  assert(options.includes("доброе утро"))
  // The answer is one of the choices, so only the portrait shows it, and only with the translation switched on.
  assert.equal(await form.locator(".text-hint").count(), 0)
  assert.equal(await page.locator('#subtitles [data-action="hear-reference"]').innerText(), "доброе утро")
  assert.equal(await form.locator(".choice-audio button").count(), 4)
  for (const button of await form.locator(".choice-audio button").all()) await button.click()
  assert.equal(await form.locator("input:checked").count(), 0)
  await reads("доброе утро", () => click("hear-reference"))
  await page.locator("#translation").click()
  assert.equal(await page.locator('#subtitles [data-action="hear-reference"]').count(), 0)
  await page.locator("#translation").click()
  assert.deepEqual(await form.locator(".questionnaire-choice-label").allTextContents(), options)
  await click("check")
  await form.locator(".questionnaire-error").waitFor({ state: "visible" })
  await form.locator("input[type=radio]").first().focus()
  await page.keyboard.press(String(options.indexOf("доброе утро") + 1))
  const praise = page.waitForRequest((r) => /voice\/ru\/female\/.+\.mp3$/.test(r.url()))
  await click("check")
  await page.waitForSelector('#trainer[data-state-name="review"] [data-correct="true"]')
  // The same celebration as in the alphabet: picture, praise and a count, gone after two seconds.
  assert.match(await page.locator("#trainer .cheer-card").innerText(), /\+1\s+1 right today/)
  assert.equal(await page.locator("#flash[data-hit]").count(), 1)
  await page.waitForSelector(".cheer", { state: "detached" })
  await praise
  assert.match(await page.locator("#feedback bdi").innerText(), /^[А-Яё][а-яё, ]+!$/)
  assert.equal(await page.locator("#flash h2").innerText(), "доброе утро")
  assert.equal(await page.evaluate(() => localStorage.getItem("mixedCursor")), null)
  // The page header counts the cards whose last answer was right.
  const score = () => page.locator("#heading .highscore").innerText()
  assert.equal((await score()).replace(/\s/g, ""), `0/${at("A1").length.toLocaleString("en")}`)
  await click("grade-good")
  await page.waitForFunction(() => document.querySelector("#heading .highscore strong")!.textContent === "1")

  await page.waitForSelector("#trainer[data-method=type] #typed-answer")
  assert.equal(await page.locator("#line-text").innerText(), "may I")
  assert.equal(await page.locator('#line-text [data-action="hear"]:enabled').count(), 1)
  await page.locator("#typed-answer").fill("   ")
  await page.locator("#typed-answer").press("Enter")
  await form.locator(".questionnaire-error").waitFor({ state: "visible" })
  await page.locator("#typed-answer").fill("")
  // The Russian keyboard is always open here, unless it is switched off in Settings.
  for (const key of ["ё", "space", "erase"]) await click("key-" + key)
  assert.equal(await page.locator("#typed-answer").inputValue(), "ё")
  // The switch and the text still agree on the next card.
  await page.locator("#translation").click()
  for (const [place, way] of [["transport", "next"], ["heading", "next"], ["heading", "prev"], ["transport", "prev"]]) {
    const card = await page.locator("#line-text").innerText()
    await page.locator(`#${place} [data-action="${way}"]`).click()
    await page.waitForFunction((before) => document.querySelector<HTMLElement>("#line-text")!.innerText !== before, card)
    assert.equal(await page.locator("#translation").isChecked(), false)
    assert.equal(await form.locator(".text-hint h3").count(), 0)
  }
  await page.locator("#translation").click()
  await page.locator("#typed-answer").fill("МОЖНО!")
  // Typing and speaking show the Russian too. It can be hidden, but still be heard.
  assert.equal(await form.locator(".text-hint h3").innerText(), "можно")
  await page.locator("#translation").click()
  assert.equal(await form.locator(".text-hint h3").count(), 0)
  assert.equal(await page.locator('#subtitles [data-action="hear-reference"]').count(), 0)
  await reads("можно", () => form.locator('.text-hint [data-action^="listen-"]').click())
  assert.equal(await page.locator("#typed-answer").inputValue(), "МОЖНО!")
  await page.locator("#translation").click()
  await reads("may I", () => click("translate"))
  // Once the English voice is stored, right answers bring the translation too.
  await page.waitForFunction(() => document.querySelector("#speech-status")?.textContent === "" && document.querySelector('#transport [data-icon="Pause"]'))
  await quiet()
  assert.equal(await page.locator("#typed-answer").inputValue(), "МОЖНО!")
  await page.locator("#typed-answer").press("Enter")
  await page.waitForSelector('[data-correct="true"]')
  await click("grade-good")

  await page.waitForSelector("#trainer[data-method=speak]")
  await rehearse("меню", "спасибо", "доброе")
  await click("mic")
  await say("меню")
  await page.waitForFunction(() => document.querySelector("#heard")?.textContent?.startsWith("✓ "))
  assert.equal(await page.locator("#flash h2").innerText(), "меню")
  await page.locator('#tools [data-action="mic"]').click()
  await click("grade-good")
  await page.waitForSelector("#trainer[data-method=choice]")
  assert.equal(await page.evaluate(() => localStorage.getItem("mixedCursor")), "0")

  await page.setViewportSize({ width: 390, height: 844 })
  await form.locator("input[type=radio]").first().waitFor({ state: "attached" })
  // A wrong answer can be tried again. The second one brings a tip, the third shows the solution without praise.
  const tries = async (attempt: () => Promise<unknown>) => {
    await page.locator("#notice").evaluate((e) => ((e as HTMLElement).hidden = true))
    for (const left of ["2 tries left", "1 try left"]) {
      await attempt()
      await page.waitForFunction((left) => document.querySelector("#tries")?.textContent?.includes(left), left)
      assert.equal(await form.locator("#flash").getAttribute("data-answered"), "false")
      assert.equal(await page.locator('#notice[data-kind="tip"]').isVisible(), left === "1 try left")
    }
    await attempt()
    await page.waitForSelector('#feedback [data-correct="false"]')
    assert.equal(await form.locator("#tries").innerText(), "")
    assert.equal(await form.locator(".cheer").count(), 0)
    assert.equal(await form.locator("#feedback bdi").count(), 1)
  }
  await tries(async () => {
    await form.locator('input[type=radio]:enabled:not([value="пожалуйста"])').first().check()
    await click("check")
  })
  assert.equal(await form.locator("input[type=radio]:disabled").count(), 3)
  assert.equal(await page.locator("#flash h2").innerText(), "пожалуйста")
  assert.equal(await form.locator("[data-rating=again]").getAttribute("data-variant"), "default")
  await mode.locator('[data-action="mode-type"]').click()
  await tries(async () => {
    await page.locator("#typed-answer").fill("<b>ответ</b>")
    await click("check")
  })
  assert.equal(await form.locator("#feedback b").count(), 0)
  await mode.locator('[data-action="mode-choice"]').click()
  await click("reveal")
  await form.locator("#feedback").waitFor({ state: "visible" })
  assert.equal(await form.locator("#feedback").innerText(), "Answer revealed")
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
  await page.setViewportSize({ width: 920, height: 730 })

  // Speaking a single word.
  await page.locator("#card-kind").selectOption("words")
  await mode.locator('[data-action="mode-speak"]').click()
  const first = spokenWords(cafe)[0]
  assert.equal(first.text, "доброе")
  assert.equal(await page.locator("#flash h2").innerText(), meaning(first))
  assert.equal(await page.locator("#line-text").innerText(), meaning(first))
  // The gap hides the word but not its meaning, and the sentence can be heard.
  assert.equal(await saidText(page.locator(".cloze")), "___ утро!")
  assert.deepEqual(await page.locator(".cloze rt").allInnerTexts(), ["good", "morning"])
  await reads("Доброе утро!", () => click("context"))
  assert.equal(await page.locator("#flash img").getAttribute("src"), picture(first).slice(1))
  await page.locator("#flash img").evaluate((e) => (e as HTMLImageElement).decode())
  await page.waitForSelector('#transport [data-icon="Pause"]')
  await quiet()
  await click("mic")
  // The word follows after the recorded praise, and then its translation.
  await reads(`${first.text} ${meaning(first)}`, async () => {
    await say("доброе")
    await page.waitForFunction(() => document.querySelector("#heard")?.textContent?.startsWith("✓ "))
  })
  await page.waitForSelector('#flash[data-answered="true"]')
  assert.equal(await page.locator("#flash h2").innerText(), first.text)
  assert.equal(await page.locator("#line-text").innerText(), first.text)
  await quiet()
  await click("take")
  await page.waitForSelector('#transport [data-icon="Pause"]')
  assert.equal((await form.locator('[data-action="context-native"]').innerText()).trim(), "Good morning!")
  await reads("Good morning!", () => click("context-native"))
  await click("grade-good")
  await page.waitForSelector('[data-action="reveal"]')
  assert.equal(await page.locator("#flash h2").innerText(), "morning")
  assert.equal(await page.locator('[data-action="take"]').count(), 0)
  // The microphone is still on, so the next tries need no tap.
  await tries(() => say("спасибо"))
  assert((await page.locator("#heard").innerText()).startsWith("Heard · "))
  assert.equal(await page.locator("#flash h2").innerText(), "утро")
  await page.locator('#tools [data-action="mic"]').click()
  assert.equal(await page.locator('#tools [data-action="mic"]').getAttribute("aria-pressed"), "false")

  // Reading, in German. Only a grade counts, and it stays in this browser.
  await mode.locator('[data-action="mode-read"]').click()
  await click("language")
  await click("de")
  assert.equal(await mode.locator('[aria-selected="true"]').innerText(), "Lesen")
  await click("lessons")
  await page.locator("#app-level").selectOption("A2")
  await click("choose")
  await click("choose-" + lessons.findIndex((lesson) => lesson.id === "free-piano"))
  await click("vocab")
  await page.locator("#scope").selectOption("lesson")
  await page.locator("#card-kind").selectOption("all")
  assert.equal(await page.locator("#flash h2").innerText(), "на пианино")
  await reads("на пианино", () => click("listen-free-piano-w0"))
  // The next card is read aloud.
  await page.evaluate(() => ((window as any).spoken = []))
  await click("next")
  const card = await page.locator("#flash h2").innerText()
  await page.waitForFunction((card) => (window as any).spoken.join(" ").replaceAll("\u0301", "") === card, card)
  await click("prev")
  await click("reveal")
  assert.equal(await page.locator("#flash h3").innerText(), "auf dem Klavier")
  const progress = async () => {
    await click("settings")
    const [download] = await Promise.all([page.waitForEvent("download"), find("progress-save").click()])
    await page.keyboard.press("Escape")
    return ((await Bun.file((await download.path())!).json()) as { courses: { ru: { reviews: { id: string; reps: number }[] } } }).courses.ru
  }
  const { reviews } = await progress()
  const repeated = (id: string) => reviews.find((review) => review.id === id)?.reps
  assert.deepEqual([repeated(hello.lines[0].id), repeated(first.id), repeated(spokenWords(cafe)[1].id), repeated("free-piano-w0")], [0, 1, undefined, undefined])
  // Another browser takes the cards over from the file. The card that was practiced more often wins.
  const file = { app: "SlovaLibre", version: 1, reviews: reviews.map((review) => ({ ...review, reps: review.id === first.id ? 9 : 0 })) }
  await setting(() => page.locator("#progress-file").setInputFiles({ name: "progress.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(file)) }))
  await page.waitForFunction(() => /Aktualisierte Karten: 1\./.test(document.querySelector("#notice")!.textContent!))
  await page.reload()
  assert.equal((await progress()).reviews.find((review) => review.id === first.id)?.reps, 9)
  return { cards: reviews.length }
})
