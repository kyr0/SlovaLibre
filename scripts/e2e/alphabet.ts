import { strict as assert } from "node:assert"
import { rules } from "../../src/learning/rules"
import { run } from "./page"

await run("alphabet", {}, async ({ page, url, serveModels, find, click, quiet, rehearse, say, reads, noOverflow, setting }) => {
  await serveModels()
  await page.goto(url)
  await page.waitForSelector("#lesson-composer")
  await click("language")
  await click("de")
  // Hear a word, type it, say it without another tap, and stop counting after three a day.
  await click("alphabet")
  assert.equal(await page.locator("#abc tbody tr").count(), 33)
  assert.equal(await page.locator("#russian").innerText(), "арбуз")
  await page.waitForFunction(() => document.querySelector<HTMLImageElement>("#abc-row-0 img")!.naturalWidth > 0)
  // A right word brings recorded praise in the teacher's voice, each time another one.
  const praised: string[] = []
  page.on("request", (r) => {
    const name = /praise-.+\.mp3$/.exec(r.url())?.[0]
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
  const scored = (ru: string) =>
    page.evaluate((ru) => JSON.parse(localStorage.getItem("volna:alphabet") ?? "{}")[ru]?.total ?? 0, ru)
  await page.fill("#abc-text", "код")
  await page.press("#abc-text", "Enter")
  assert.match(await page.locator("#abc-status").innerText(), /„код“/)
  assert.equal(await scored("кот"), 0)
  assert.equal(praised.length, 0)
  await page.fill("#abc-text", "Мёд")
  await page.press("#abc-text", "Enter")
  await page.waitForSelector("#abc-row-6[data-hit]")
  assert.match(await page.locator(".cheer-card").innerText(), /\+1\s+1 \/ 21/)
  assert.equal(await page.inputValue("#abc-text"), "")
  await page.waitForSelector(".cheer", { state: "detached" })
  assert.equal(await scored("мёд"), 1)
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
  // No Russian voice is stored. The praise starts no download for the word and says no translation alone.
  assert.equal((await linesSaid()).length, 2)

  await click("abc-next-0")
  assert.equal(await page.locator("#abc-row-0 .abc-text strong").innerText(), "автобус")
  await page.waitForSelector('#abc-row-0 [data-icon="AudioLines"]')
  await page.waitForSelector('#abc-row-0 [data-icon="Volume2"]')
  await click("abc-prev-0")
  await click("abc-prev-0")
  assert.equal(await page.locator("#russian").innerText(), "ананас")
  await reads("бабушка", () => click("next"))
  assert.equal(await page.locator("#russian").innerText(), "бабушка")
  await reads("кот", () => click("abc-say-11"))
  await page.waitForSelector('#transport [data-icon="Pause"]')
  await quiet()
  // The large text on the portrait has its own speaker right behind it.
  await reads("кот", () => page.locator('#russian [data-action="hear"]').click())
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
  await status("heute sind die 3 voll")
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
  assert.equal(await page.locator("#russian").innerText(), "молоко")
  await reads("Milch", () => click("rule-1-0-native"))
  assert.equal(await page.locator("#abc li .btn").count(), 2 * rules.flatMap((rule) => rule.examples).length)
  await click("tab-letters")
  assert.equal(await page.locator("#abc-row-11 .abc-ring").innerText(), "3")

  await page.setViewportSize({ width: 390, height: 844 })
  for (const tab of ["alphabet", "tab-rules", "tab-letters"]) {
    await click(tab)
    await noOverflow()
  }
  // Every view has a header with a subtitle and the same height, so nothing jumps.
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 844 })
    const heights = new Set<number>()
    for (const view of ["alphabet", "lessons", "chat", "vocab"]) {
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
  assert.equal(saved.alphabet["кот"].total, 3)
  await page.keyboard.press("Escape")
  await page.evaluate(() => localStorage.setItem("volna:alphabet", "{}"))
  await page.reload()
  assert.equal(await scored("кот"), 0)
  const load = (text: string) =>
    setting(() => page.locator("#progress-file").setInputFiles({ name: "progress.json", mimeType: "application/json", buffer: Buffer.from(text) }))
  await load("not a file of the app")
  await page.waitForFunction(() => /keine Lernstand-Datei/.test(document.querySelector("#notice")!.textContent!))
  await load(JSON.stringify(saved))
  await page.waitForFunction(() => /Lernstand geladen/.test(document.querySelector("#notice")!.textContent!))
  assert.equal(await scored("кот"), 3)
})
