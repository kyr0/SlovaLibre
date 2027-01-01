import { strict as assert } from "node:assert"
import { exercises } from "../../src/exercises"
import { run, solve, traceOver } from "./page"

// The workbook in its own window: one sheet of paper per page, the answers of the app, and empty pages or solutions to print.
await run("workbook", { microphone: false, size: { width: 1400, height: 900 } }, async ({ page, url, click, faults }) => {
  await page.goto(url)
  await click("exercises")
  await page.locator(".sheet-card").first().waitFor()
  const [book] = await Promise.all([page.waitForEvent("popup"), click("sheet-book")])
  book.on("pageerror", (error) => faults.push(error.message))
  book.on("console", (message) => {
    if (message.type() === "error") faults.push(message.text())
  })
  const pages = book.locator(".workbook-page")
  const sheets = book.locator("#book .ws-practice")
  await book.locator(".ws-practice-bar").first().waitFor()
  // The title page and two pages of contents stand before the sheets of all levels.
  assert.equal(await pages.count(), exercises.length + 3)
  assert.equal(await sheets.count(), exercises.length)
  assert.equal(await book.locator(".book-contents:not(.book-parts) li").count(), exercises.length)
  /** Pages of paper that the browser prints. */
  const printed = async () => {
    // Two frames after a change every page has its size.
    await book.waitForFunction(() => [...document.querySelectorAll<HTMLElement>("#book .worksheet")].every((page) => page.style.getPropertyValue("--fit")))
    const pdf = await book.pdf({ preferCSSPageSize: true, printBackground: true })
    return { pdf, count: pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length }
  }
  assert.equal((await printed()).count, exercises.length + 3)

  // Answers in the window reach the app at once, also those that are drawn on a smaller page.
  const second = book.locator('[data-sheet="abc-02"]')
  for (const drawing of await second.locator(".ws-trace").all()) await traceOver(book, drawing)
  await solve(second)
  await second.locator(".ws-practice-button[data-main]").click()
  assert.equal(await second.locator(".ws-practice-score").getAttribute("data-result"), "right")
  await page.locator('[data-action="sheet-open-abc-02"] .sheet-score[data-done="true"]').waitFor()

  // The same sheet is open in both windows. What was drawn in one of them survives the solution and a check in the other.
  await click("sheet-open-abc-01")
  const open = page.locator("#sheet-area .worksheet")
  await open.locator(".ws-practice-bar").waitFor()
  const first = book.locator('[data-sheet="abc-01"]')
  await traceOver(page, open.locator(".ws-trace").nth(0))
  await first.locator(".ws-practice-ink[d^=M]").waitFor({ state: "attached" })
  await traceOver(book, first.locator(".ws-trace").nth(1))
  await first.locator(".ws-choice[data-correct]").first().click()
  await open.locator(".ws-choice input:checked").waitFor({ state: "attached" })
  for (const button of ["Show solution", "Check"]) {
    await open.getByRole("button", { name: button }).click()
    for (const sheet of [open, first]) assert.deepEqual([await sheet.locator(".ws-practice-ink[d^=M]").count(), await sheet.locator(".ws-choice input:checked").count()], [2, 1], button)
    assert.equal(await open.locator(".ws-practice-ink[d^=M]").first().evaluate((ink) => getComputedStyle(ink).visibility), "visible")
  }
  await click("sheet-list")

  // The window has a voice of its own. Each language has its reader, and a second tap stops it.
  const speaker = book.locator('[data-sheet="b1-04"] .ws-say[data-meaning="Connect the halves of the sentences."]')
  const heard = () => book.evaluate(() => (window as any).spoken.splice(0) as string[])
  await heard()
  await speaker.click()
  await book.waitForFunction(() => (window as any).spoken.length)
  assert.deepEqual(await heard(), ["Connect the halves of the sentences."])
  await book.waitForFunction(() => !document.querySelector("[data-speaking]"))
  await book.locator('[data-sheet="b1-04"] .ws-word-bank .ws-say[data-say="заблудился"]').click()
  await book.waitForFunction(() => (window as any).spoken.length)
  assert.deepEqual(await heard(), ["заблудился"])
  await book.locator('[data-sheet="b1-04"] .ws-word-bank .ws-say[data-speaking]').click()
  assert.equal(await book.locator("[data-speaking]").count(), 0)

  // Without the answers of the learner, and with the solutions.
  await book.locator("#book-pages").selectOption("a1")
  assert.equal(await pages.count(), 32)
  await book.locator("#book-answers").selectOption("blank")
  assert.equal(await sheets.count(), 0)
  assert.equal((await printed()).count, 32)
  await book.locator("#book-answers").selectOption("key")
  assert.equal(await book.locator('#book [data-answers="shown"]').count(), 31)
  const { pdf, count } = await printed()
  assert.equal(count, 32)
  await Bun.write("output/workbook-a1-solutions.pdf", pdf)
  assert.match(book.url(), /pages=a1&answers=key/)

  // A single sheet of the app, with what is written on it.
  await click("sheet-open-abc-02")
  const [same] = await Promise.all([book.waitForEvent("framenavigated"), click("sheet-print")])
  assert.match(same.url(), /pages=abc-02/)
  await book.locator(".ws-practice-bar").waitFor()
  assert.equal(await pages.count(), 1)
  assert.equal(await book.locator(".ws-answer-box input").first().inputValue(), await book.locator(".ws-answer-box").first().getAttribute("data-key"))
  assert.equal((await printed()).count, 1)
  let prints = 0
  await book.exposeFunction("printed", () => prints++)
  await book.evaluate(() => (window.print = () => (window as any).printed()))
  await book.locator("#book-print").click()
  assert.equal(prints, 1)
  // A phone shows the pages one below the other.
  await book.setViewportSize({ width: 390, height: 844 })
  assert.equal(await book.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
})
