import { strict as assert } from "node:assert"
import { exercises, parts } from "../../src/exercises"
import { run, solve, traceOver } from "./page"

// The worksheets in the app: solve them by hand, keep answers and points, hear the words, and take all of it to another browser.
await run("exercises", { microphone: false }, async ({ page, url, click, find, quiet, reads, noOverflow }) => {
  await page.goto(url)
  await click("exercises")
  const cards = page.locator(".sheet-card")
  await cards.first().waitFor()
  const letters = await cards.count()
  assert.equal(await page.locator("#heading .highscore").innerText().then((text) => text.replace(/\s/g, "")), `0/${exercises.length}`)
  // Every level has its own tab, also on a phone.
  await page.setViewportSize({ width: 360, height: 740 })
  for (const { id, sheets } of parts) {
    await click("part-" + id)
    assert(sheets.length >= 25)
    assert.equal(await cards.count(), sheets.length)
    await noOverflow()
  }
  // The panel cuts off what is too wide, so the page itself never scrolls.
  for (const width of [320, 860, 1280]) {
    await page.setViewportSize({ width, height: 740 })
    const cut = await page.locator("#panel").evaluate((panel) => [...panel.querySelectorAll('[role="tab"]')].filter((tab) => tab.getBoundingClientRect().right > panel.getBoundingClientRect().right).map((tab) => tab.id))
    assert.deepEqual(cut, [], `at ${width}`)
  }
  // One sheet for each kind of exercise with pictures. The panel is narrower than paper, and a speaker beside the picture must not hide it.
  for (const [part, ids] of [["letters", ["abc-02", "abc-04", "abc-13", "abc-26"]], ["a1", ["a1-14", "a1-23"]]] as const) {
    await click("part-" + part)
    for (const id of ids) {
      await click("sheet-open-" + id)
      await page.locator("#sheet-area .ws-practice-score").waitFor()
      for (const width of [390, 860, 1280]) {
        await page.setViewportSize({ width, height: 740 })
        const faulty = await page.locator("#sheet-area .worksheet").evaluate((sheet) => {
          const speakers = [...sheet.querySelectorAll(".ws-say")].map((e) => e.getBoundingClientRect())
          return [...sheet.querySelectorAll(".ws-picture > img, .ws-picture image")].flatMap((picture) => {
            const box = picture.getBoundingClientRect()
            // A few pixels at the edge show nothing but the background.
            const hidden = speakers.some((e) => Math.min(e.right, box.right) - Math.max(e.left, box.left) > 0 && Math.min(e.bottom, box.bottom) - Math.max(e.top, box.top) > 6)
            return box.width < 70 || hidden ? [`${Math.round(box.width)} px wide${hidden ? ", hidden" : ""}`] : []
          })
        })
        assert.deepEqual(faulty, [], `${id} at ${width}`)
      }
      await click("sheet-list")
    }
  }
  await page.setViewportSize({ width: 920, height: 730 })
  await click("part-letters")

  // First sheet: draw a letter, tick a picture, and check.
  await click("sheet-open-abc-01")
  const sheet = page.locator("#sheet-area .worksheet")
  const bar = sheet.locator(".ws-practice-score")
  await bar.waitFor()
  const drawings = sheet.locator(".ws-trace")
  await traceOver(page, drawings.nth(0))
  await sheet.locator(".ws-choice[data-correct]").first().click()
  const check = sheet.locator(".ws-practice-button[data-main]")
  await check.click()
  assert.equal(await drawings.nth(0).getAttribute("data-result"), "right")
  assert.match(await bar.innerText(), /2/)
  // Two points are not enough to finish a sheet.
  assert.equal(await page.locator(".cheer").count(), 0)
  assert.match(await page.locator("#heading .highscore").innerText(), /^\s*0/)
  for (let i = 1; i < (await drawings.count()); i++) await traceOver(page, drawings.nth(i))
  await solve(sheet)
  // The card stays for two seconds only.
  const cheer = page.waitForFunction(() => document.querySelector(".cheer .roll")?.textContent)
  await check.click()
  assert.equal(await (await cheer).jsonValue(), "01")
  await page.locator(".cheer").waitFor({ state: "detached" })
  await page.locator('.highscore[data-glow] strong:text-is("1")').waitFor()
  await quiet()
  // The button for checking now leads to the next sheet, until the learner changes an answer.
  const onward = sheet.locator(".sheet-onward")
  assert.match(await onward.innerText(), /Next/)
  assert.equal(await check.isVisible(), false)
  await sheet.locator(".ws-choice:not([data-correct])").first().click()
  assert.equal(await onward.count(), 0)
  await sheet.locator(".ws-choice[data-correct]").first().click()
  await check.click()
  await onward.click()
  assert.equal(await sheet.getAttribute("data-sheet"), "abc-02")
  assert.equal(await check.isVisible(), true)
  await click("sheet-prev")

  // The avatar shows and reads a word with its meaning. It keeps the answer of an exercise to itself.
  await reads("мама", () => sheet.locator('.ws-say[data-say="мама"]').first().click())
  assert.match(await page.locator("#subtitles").innerText(), /мама\s*mum/)
  await quiet()
  await reads("mum", () => sheet.locator('.ws-grammar .ws-say[data-action="sheet-meaning"][data-meaning="mum"]').first().click())
  await quiet()
  await reads("торт", () => sheet.locator('.ws-say[data-secret][data-action="sheet-say"][data-say="торт"]').click())
  assert.equal(await page.locator("#line-text").innerText(), "")
  await quiet()

  // A new visit has the answers and the points. The language of the app does not change them.
  const total = await bar.innerText()
  const answers = () => page.evaluate(() => JSON.stringify((document.querySelector("#sheet-area .worksheet") as any).api.getState().config.answers))
  const before = await answers()
  await page.reload()
  await click("language")
  await click("de")
  await click("exercises")
  await cards.first().waitFor()
  assert.match(await cards.first().locator('.sheet-score[data-done="true"]').innerText(), /^(\d+)\/\1$/)
  assert.equal(await cards.nth(1).getAttribute("data-next"), "true")
  await click("sheet-open-abc-01")
  await bar.waitFor()
  assert.equal(await answers(), before)
  assert.notEqual(await bar.innerText(), total)
  assert.match(await sheet.locator(".ws-practice-bar").innerText(), /Prüfen/)

  // A full storage cannot keep an answer, and the app says so.
  await page.evaluate(() => {
    for (let size = 1e5, i = 0; size > 9; i++)
      try {
        localStorage.setItem("full" + i, "x".repeat(size))
      } catch {
        size = Math.floor(size / 2)
      }
  })
  await traceOver(page, drawings.nth(0))
  await page.waitForFunction(() => document.querySelector("#notice")?.textContent?.startsWith("Der Browser hat keinen Platz"))
  await check.click()
  assert.notEqual(await drawings.nth(0).getAttribute("data-result"), null)
  await page.evaluate(() => Object.keys(localStorage).filter((key) => key.startsWith("full")).forEach((key) => localStorage.removeItem(key)))

  // Words are there to tap. The next sheet follows, and the menu leads back to the overview.
  await click("sheet-next")
  await click("sheet-next")
  await click("sheet-next")
  assert.equal(await sheet.getAttribute("data-sheet"), "abc-04")
  const gap = sheet.locator(".ws-picture-gaps .ws-gap").first()
  await gap.locator("input").focus()
  const syllable = await gap.getAttribute("data-solution")
  await sheet.locator(".ws-picture-gaps .ws-word-bank li", { hasText: new RegExp(`^${syllable}\\s*$`) }).first().click()
  assert.equal(await gap.locator("input").inputValue(), syllable)
  assert.equal(await page.locator("#floating-keys").isVisible(), false)
  await click("exercises")
  assert.equal(await cards.count(), letters)

  // Every word has a voice: a letter by its name, a word to choose, an instruction and a picture in the language of the app.
  await click("sheet-open-abc-08")
  await reads("жэ", () => sheet.locator('.ws-say[data-say="Ж ж"], .ws-say[data-say="Ж"], .ws-say[data-say="ж"]').first().click())
  await quiet()
  await click("sheet-list")
  await click("part-b1")
  await click("sheet-open-b1-04")
  await reads("заблудился", () => sheet.locator('.ws-word-bank .ws-say[data-say="заблудился"]').click())
  await quiet()
  await reads("Verbinde die Satzhälften.", () => sheet.locator('.ws-say[data-meaning="Verbinde die Satzhälften."]').click())
  await quiet()
  // An empty gap is a pause. A filled one is read with its sentence.
  const wish = sheet.locator(".ws-line", { hasText: "бы жить у моря" })
  await reads("я бы жить у моря.", () => wish.locator("+ .ws-say").click())
  await quiet()
  await wish.locator("input").fill("хотел")
  await reads("Я хотел бы жить у моря.", () => wish.locator("+ .ws-say").click())
  await quiet()
  await click("sheet-list")

  // Free writing has the Russian keys.
  await click("part-a1")
  await click("sheet-open-a1-02")
  const text = sheet.locator(".ws-writing textarea")
  await text.click()
  for (const key of ["key-д", "key-а"]) await find(key).click()
  assert.equal(await text.inputValue(), "да")
  await noOverflow()

  // The progress file has the worksheets as well.
  await page.locator("#settings, [data-action=settings]").first().click()
  await click("settings-preferences").catch(() => {})
  const download = page.waitForEvent("download")
  await click("progress-save")
  const file = "output/exercises-progress.json"
  await (await download).saveAs(file)
  await page.evaluate(() => {
    for (const key of Object.keys(localStorage)) if (/exercises|sheet/.test(key)) localStorage.removeItem(key)
  })
  await page.reload()
  await click("exercises")
  await cards.first().waitFor()
  assert.equal(await page.locator(".sheet-score").count(), 0)
  await page.locator("[data-action=settings]").first().click()
  await page.locator("#progress-file").setInputFiles(file)
  await page.locator("#heading .highscore strong", { hasText: "1" }).waitFor()
  await page.keyboard.press("Escape")
  await click("part-letters")
  await click("sheet-open-abc-01")
  await bar.waitFor()
  assert.equal(await answers(), before)

  // On a phone the sheet starts at the top of the screen, also from far down in the list.
  await page.setViewportSize({ width: 390, height: 844 })
  await click("sheet-list")
  await click("sheet-open-abc-27")
  await bar.waitFor()
  await noOverflow()
  assert.equal(await page.locator("#panel").evaluate((panel) => panel.getBoundingClientRect().top >= -1), true)
  return { letters, sheets: exercises.length }
})
