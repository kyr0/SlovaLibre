import { strict as assert } from "node:assert"
import { run } from "./page"

// A redraw changes what differs and leaves the rest of the page alone: no blank frame, no jump, no closed window.
await run("redraw", { size: { width: 920, height: 560 }, microphone: false }, async ({ page, url, click }) => {
  await page.goto(url)
  await page.waitForSelector("#abc")
  await click("lessons")
  const mark = (...selectors: string[]) =>
    page.evaluate((selectors) => {
      for (const selector of selectors) (document.querySelector(selector) as any).marked = true
    }, selectors)
  const kept = async (...selectors: string[]) =>
    assert.deepEqual(await page.evaluate((selectors) => selectors.filter((selector) => !(document.querySelector(selector) as any)?.marked), selectors), [])
  /** What still moves or fades in the panel in the first picture after a tap. */
  const moving = (action: string) =>
    page.evaluate(async (action) => {
      document.querySelector<HTMLElement>(`[data-action="${action}"]`)!.click()
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
      return document.getAnimations().flatMap((a) => {
        const target = (a.effect as KeyframeEffect).target
        return target?.closest("#panel, nav") ? [target.className || target.tagName] : []
      })
    }, action)
  const rows = page.locator("#rows")
  const top = () => rows.evaluate((e) => e.scrollTop)
  const fromEnd = () => rows.evaluate((e) => e.scrollHeight - e.scrollTop - e.clientHeight)

  // The conversation stays where the learner reads, whatever changes around it.
  for (const reply of ["Привет", "меня зовут саша"]) {
    await page.fill("#lesson-text", reply)
    await page.press("#lesson-text", "Enter")
  }
  await page.waitForFunction(() => {
    const e = document.querySelector("#rows")!
    return e.scrollHeight - e.clientHeight > 100 && e.scrollHeight - e.scrollTop - e.clientHeight < 2
  })
  await mark("#lesson-session", "#rows .line", "#lesson-text", "#settings", "#choose .scene-thumb")
  // The Russian keyboard would cover the messages.
  await page.locator("#lesson-text").blur()
  await rows.hover()
  await page.mouse.wheel(0, -2000)
  await page.waitForFunction(() => document.querySelector("#rows")!.scrollTop === 0)
  await page.locator("#translation").click()
  await page.locator("#translation").click()
  await click("save-0")
  await click("teacher-maxim")
  await click("language")
  await click("en")
  await page.waitForSelector("#language", { state: "hidden" })
  assert.equal(await top(), 0)
  // The way back to the newest message is still there, and it speaks the new language.
  const latest = page.locator("#rows .session-scroll-button")
  assert.equal(await latest.isVisible(), true)
  assert.equal(await latest.getAttribute("aria-label"), "Latest message")
  await kept("#lesson-session", "#rows .line", "#lesson-text", "#settings", "#choose .scene-thumb")

  // A window stays open while its content changes, on the same tab.
  await click("settings")
  await click("settings-models")
  await page.evaluate(() => document.querySelector<HTMLElement>('[data-action="teacher-anya"]')!.click())
  assert.equal(await page.locator("#settings").evaluate((e) => (e as HTMLDialogElement).open && e.matches(":modal")), true)
  assert.equal(await page.locator("#settings-models").isVisible(), true)
  await page.keyboard.press("Escape")
  await page.waitForSelector("#settings", { state: "hidden" })

  // Views and tabs are there at once. A view that was open before comes back with its elements.
  assert.deepEqual(await moving("alphabet"), [])
  await mark("#abc")
  assert.deepEqual(await moving("tab-rules"), [])
  assert.deepEqual(await moving("tab-letters"), [])
  await kept("#abc")
  assert.deepEqual(await moving("vocab"), [])
  // The first visit loads the worksheets. Afterwards they are there at once.
  await click("exercises")
  await page.locator(".sheet-card").first().waitFor()
  assert.deepEqual(await moving("part-a1"), [])
  assert.deepEqual(await moving("sheet-open-a1-05"), [])
  assert.deepEqual(await moving("sheet-list"), [])
  assert.deepEqual(await moving("tests"), [])
  assert.deepEqual(await moving("test-start-B2"), [])
  assert.deepEqual(await moving("test-list"), [])
  assert.deepEqual(await moving("vocab"), [])
  await mark("#practice-mode")
  for (const mode of ["type", "choice", "read", "mixed"]) assert.deepEqual(await moving("mode-" + mode), [], mode)
  await kept("#practice-mode")
  assert.deepEqual(await moving("chat"), [])
  assert.deepEqual(await moving("lessons"), [])
  await kept("#lesson-session", "#lesson-text")
  assert.ok((await fromEnd()) < 2, "The dialogue comes back with its newest message")
  // A change that adds no message keeps the button away from the newest one.
  // The first message is out of view. A click by Playwright would scroll up to it, and then the button is right to appear.
  await page.locator('[data-action="save-2"]').evaluate((e) => (e as HTMLElement).click())
  await page.waitForSelector('[data-action="save-2"][aria-pressed="true"]', { state: "attached" })
  await page.waitForTimeout(300)
  assert.ok((await fromEnd()) < 2, "The dialogue stays at its newest message")
  assert.equal(await latest.evaluate((e) => (e as HTMLElement).inert), true)
  assert.deepEqual(await moving("nextLesson"), [])
  assert.equal(await page.locator("#panel .session").count(), 1)
})
