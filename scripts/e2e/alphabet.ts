import { strict as assert } from "node:assert"
import { rules } from "../../src/learning/rules"
import { sheets } from "../../src/learning/sheets"
import { run } from "./page"

await run("alphabet", {}, async ({ page, url, find, click, choose, quiet, rehearse, say, reads, noOverflow, setting }) => {
  await page.goto(url)
  // The app starts with the basics.
  await page.waitForSelector("#abc")
  assert.equal(await page.locator("nav [aria-current=page]").innerText(), "Basics")
  // A phone with more contrast in its settings shows the same buttons, without thick dark borders.
  const borders = () => page.locator(".btn:visible").evaluateAll((buttons) => buttons.map((button) => getComputedStyle(button).border))
  const usual = await borders()
  assert.ok(usual.length > 20)
  await page.emulateMedia({ contrast: "more" })
  assert.deepEqual(await borders(), usual)
  await page.emulateMedia({ contrast: null })
  await choose("de")
  // Hear a word, type it, say it without another tap, and stop counting after three a day.
  assert.equal(await page.locator("#abc tbody tr").count(), 33)
  assert.equal(await page.locator("#line-text").innerText(), "арбуз")
  await page.waitForFunction(() => document.querySelector<HTMLImageElement>("#abc-row-0 img")!.naturalWidth > 0)
  // A right word brings recorded praise in the teacher's voice, each time another one.
  const praised: string[] = []
  page.on("request", (r) => {
    const name = /voice\/ru\/female\/.+\.mp3$/.exec(r.url())?.[0]
    if (name) praised.push(name)
  })
  // Record when the page starts a sound, and how long that sound is.
  await page.evaluate(() => {
    const started: number[][] = ((window as any).started = [])
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (at = 0) {
      started.push([Math.max(at, this.context.currentTime), this.buffer!.duration])
      return start.call(this, at)
    }
  })
  // The voices load by themselves. Their list in the settings shows when they are there.
  await click("settings")
  await click("settings-models")
  for (const voice of ["tts-ru", "tts-de"]) await page.locator(`[data-pack="${voice}"][data-ready="true"]`).waitFor()
  await page.keyboard.press("Escape")
  const scored = (ru: string) =>
    page.evaluate((ru) => JSON.parse(localStorage.getItem("volna:alphabet") ?? "{}")[ru]?.total ?? 0, ru)
  // The page header counts the words that were right at least once.
  const total = () => page.locator("#heading .highscore").innerText()
  assert.match(await total(), /^0\s*\/ 99$/)
  await page.fill("#abc-text", "код")
  await page.press("#abc-text", "Enter")
  assert.match(await page.locator("#abc-status").innerText(), /„код“/)
  assert.equal(await scored("кот"), 0)
  assert.equal(praised.length, 0)
  // The card is gone after two seconds, so look for it before the word is sent.
  const card = page.waitForFunction(() => document.querySelector("#abc-row-6[data-hit]") && document.querySelector<HTMLElement>(".cheer-card")?.innerText)
  await page.fill("#abc-text", "Мёд")
  await page.press("#abc-text", "Enter")
  assert.match(String(await (await card).jsonValue()), /\+1\s+1 \/ 21/)
  assert.equal(await page.inputValue("#abc-text"), "")
  await page.waitForSelector(".cheer", { state: "detached" })
  assert.equal(await scored("мёд"), 1)
  // The goal glows after the praise and counts up.
  await page.locator('.highscore[data-glow] strong:text-is("1")').waitFor()
  assert.match(await total(), /^1\s*\/ 99$/)
  assert.deepEqual(await page.locator("#heading #challenge span").allInnerTexts(), ["heute 1 geschafft", "noch mindestens 7 Tage"])
  assert.equal(praised.length, 1)
  // The mallet sound comes first and the praise joins in before it has faded.
  const [bell, line] = await page.evaluate(() => (window as any).started as number[][])
  assert.equal(bell[1].toFixed(1), "1.7")
  assert(line[0] - bell[0] > 0.4 && line[0] - bell[0] < 1.2, `Praise after ${line[0] - bell[0]} s`)
  // The echo of a line starts together with it.
  const linesSaid = async () => {
    await quiet()
    const sounds = await page.evaluate(() => (window as any).started as number[][])
    return sounds.filter(([at], i) => sounds.findIndex((other) => other[0] === at) === i)
  }
  // The word and its translation follow the praise. After that the letter shows its next word.
  assert.equal(await page.locator("#abc-row-6 .abc-text strong").innerText(), "мёд")
  assert.equal((await linesSaid()).length, 4)
  await page.waitForFunction(() => document.querySelector("#abc-row-6 .abc-text strong")?.textContent === "ёж")

  await click("abc-next-0")
  assert.equal(await page.locator("#abc-row-0 .abc-text strong").innerText(), "автобус")
  await page.waitForSelector('#abc-row-0 [data-icon="AudioLines"]')
  await page.waitForSelector('#abc-row-0 [data-icon="Volume2"]')
  await click("abc-prev-0")
  await click("abc-prev-0")
  assert.equal(await page.locator("#line-text").innerText(), "ананас")
  await reads("бабушка", () => click("next"))
  assert.equal(await page.locator("#line-text").innerText(), "бабушка")
  await reads("кот", () => click("abc-say-11"))
  await page.waitForSelector('#transport [data-icon="Pause"]')
  await quiet()
  // The large text on the portrait has its own speaker right behind it.
  await reads("кот", () => page.locator('#line-text [data-action="hear"]').click())
  await page.waitForSelector('#transport [data-icon="Pause"]')
  await quiet()
  await reads("бабушка", () => click("abc-say-1"))
  await linesSaid()
  // Now the teacher says the word again after the praise and then the translation, each after half a second.
  await reads("Oma", () => click("translate"))
  await page.waitForFunction(() => document.querySelector("#speech-status")?.textContent === "")
  await linesSaid()
  await page.evaluate(() => ((window as any).started.length = 0))
  await page.fill("#abc-text", "бабушка")
  await page.press("#abc-text", "Enter")
  await page.waitForSelector('#transport [data-icon="Pause"]')
  const again = await linesSaid()
  assert.equal(again.length, 4, `Sound, praise, word and translation: ${JSON.stringify(again)}`)
  for (const i of [2, 3]) {
    const gap = again[i][0] - again[i - 1][0] - again[i - 1][1]
    assert(gap > 0.49 && gap < 1.5, `Line ${i} starts ${gap} s after the one before`)
  }

  // Two spoken tries without a word from the table bring a tip. It leaves by itself.
  await rehearse("здравствуйте", "кот", "Очень приятно!")
  await click("mic")
  const tip = page.locator('#notice[data-kind="tip"]')
  const status = (text: string) => page.waitForFunction((text) => document.querySelector("#abc-status")?.textContent?.includes(text), text)
  await say("здравствуйте")
  await status("дравствуйте")
  await say("здравствуйте")
  await tip.waitFor()
  assert.match(await tip.innerText(), /langsamer/)
  await tip.waitFor({ state: "hidden", timeout: 15000 })
  for (const count of [1, 2, 3, 3]) {
    await say("кот")
    await page.waitForSelector("#abc-row-11[data-hit]")
    await page.waitForSelector("#abc-row-11[data-hit]", { state: "detached" })
    assert.equal(await scored("кот"), count)
  }
  await status("für heute geschafft")
  assert(praised.length >= 4 && new Set(praised).size === praised.length)
  // The microphone stays open from view to view. The browser is asked only once.
  await click("lessons")
  await say("Очень приятно!")
  await page.waitForFunction(() => document.querySelector<HTMLInputElement>("#lesson-text")!.value.toLowerCase().startsWith("очень приятно") && document.querySelector("#draft-hint")?.textContent)
  const asked = () => page.evaluate(() => (window as any).asked)
  const micOn = (on: boolean) => page.waitForSelector(`#lesson-composer [data-action="mic"][aria-pressed="${on}"]`)
  assert.equal(await asked(), 1)
  // M switches it off, even while recognized text waits in the field. In a text of the learner it is a letter.
  const waiting = await page.inputValue("#lesson-text")
  await page.keyboard.press("m")
  await micOn(false)
  assert.equal(await page.inputValue("#lesson-text"), waiting)
  await page.fill("#lesson-text", "")
  await page.keyboard.press("m")
  assert.equal(await page.inputValue("#lesson-text"), "m")
  await micOn(false)
  await page.fill("#lesson-text", "")
  await page.locator("h1").click()
  await page.keyboard.press("m")
  await micOn(true)
  await page.waitForFunction(() => (window as any).asked === 2)
  await page.keyboard.press("m")
  await micOn(false)

  await click("alphabet")
  await click("tab-rules")
  assert.equal(await page.locator("#abc article").count(), rules.length)
  assert.equal(await page.locator("#abc h3").nth(1).innerText(), "2\nBetonung und о")
  await reads("молоко", () => click("rule-1-0"))
  assert.equal(await page.locator("#line-text").innerText(), "молоко")
  await reads("Milch", () => click("rule-1-0-native"))
  assert.equal(await page.locator("#abc li .btn").count(), 2 * rules.flatMap((rule) => rule.examples).length)

  // Numbers, times and prices work the same way. The score stays apart from the letters.
  for (const { id, words } of sheets) {
    await click("tab-" + id)
    assert.equal(await page.locator("#abc th[scope=row]").count(), words.length)
    assert.match(await total(), new RegExp(`^0\\s*/ ${words.length}$`))
    assert.equal(await page.locator("#abc .word-row .btn").count(), 2 * words.length)
    await page.locator("#abc-row-0 img").evaluate((e) => (e as HTMLImageElement).decode())
  }
  await reads("Сколько стоит?", () => click("abc-say-0"))
  await reads("Was kostet das?", () => click("abc-say-0-native"))
  await reads("один рубль", () => click("next"))
  await quiet()
  await click("tab-clock")
  await page.fill("#abc-text", "7:30")
  await page.press("#abc-text", "Enter")
  assert.match(await page.locator("#abc-status").innerText(), /in Wörtern/)
  await page.fill("#abc-text", "Семь тридцать")
  await page.press("#abc-text", "Enter")
  await page.waitForSelector("tr[data-hit] .abc-sign")
  assert.equal(await page.locator("tr[data-hit] .abc-sign").innerText(), "7:30")
  assert.match(await page.locator(".cheer-card").innerText(), /\+1\s+1 \/ 21/)
  assert.equal(await scored("семь тридцать"), 1)
  await quiet()
  // The recognizer may write digits. The rows count all the same, also several at once.
  await rehearse("двадцать пять", "сто рублей")
  await click("tab-numbers")
  await click("mic")
  await say("двадцать пять")
  await page.waitForSelector("tr[data-hit]")
  assert.equal(await page.locator("tr[data-hit] .abc-sign").innerText(), "25")
  assert.equal(await scored("двадцать пять"), 1)
  assert.equal(await scored("пять"), 0)
  await page.waitForSelector(".cheer", { state: "detached" })
  await click("tab-prices")
  await say("сто рублей")
  await page.waitForSelector("tr[data-hit]")
  assert.equal(await page.locator("tr[data-hit] .abc-sign").innerText(), "100 ₽")
  await quiet()
  await click("mic")
  await click("tab-letters")
  assert.equal(await page.locator("#abc-row-11 .abc-ring").innerText(), "3")

  await page.setViewportSize({ width: 390, height: 844 })
  for (const tab of ["alphabet", "tab-rules", "tab-numbers", "tab-clock", "tab-prices", "tab-letters"]) {
    await click(tab)
    await noOverflow()
  }
  // All five tabs fit, also in the narrow panel beside the portrait, in both languages.
  for (const lang of ["en", "de"]) {
    await choose(lang)
    for (const width of [320, 390, 830, 920, 1280]) {
      await page.setViewportSize({ width, height: 844 })
      const cut = await page.locator(".abc-head .tabs").evaluate((tabs) => {
        const { left, right } = tabs.getBoundingClientRect()
        return [...tabs.children].filter((tab) => tab.scrollWidth > tab.clientWidth || tab.getBoundingClientRect().left < left || tab.getBoundingClientRect().right > right).map((tab) => tab.textContent)
      })
      assert.deepEqual(cut, [], `${lang} at ${width}`)
    }
  }
  // Every view has a header with a subtitle and the same height, so nothing jumps.
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 844 })
    const heights = new Set<number>()
    for (const view of ["alphabet", "lessons", "chat", "vocab", "exercises", "tests"]) {
      await click(view)
      assert((await page.locator("#heading-note").innerText()).length > 3)
      await page.locator("#heading-title img").evaluate((e) => (e as HTMLImageElement).decode())
      heights.add(await page.locator("#heading").evaluate((e) => Math.round(e.getBoundingClientRect().height)))
    }
    assert.equal(heights.size, 1)
  }

  // The points move to another browser with a file. There the higher score of each word counts.
  await click("settings")
  const [download] = await Promise.all([page.waitForEvent("download"), find("progress-save").click()])
  assert.match(download.suggestedFilename(), /^slovalibre-\d{4}-\d\d-\d\d\.json$/)
  const saved = await Bun.file((await download.path())!).json()
  assert.equal(saved.courses.ru.alphabet["кот"].total, 3)
  await page.keyboard.press("Escape")
  await page.evaluate(() => localStorage.setItem("volna:alphabet", "{}"))
  await page.reload()
  assert.equal(await scored("кот"), 0)
  const load = (text: string) =>
    setting(() => page.locator("#progress-file").setInputFiles({ name: "progress.json", mimeType: "application/json", buffer: Buffer.from(text) }))
  await load("not a file of the app")
  await page.waitForFunction(() => /keine Lernstand-Datei/.test(document.querySelector("#notice")!.textContent!))
  // A file from the time when Russian was the only course.
  await load(JSON.stringify({ app: saved.app, version: 1, ...saved.courses.ru }))
  await page.waitForFunction(() => /Lernstand geladen/.test(document.querySelector("#notice")!.textContent!))
  assert.equal(await scored("кот"), 3)
})
