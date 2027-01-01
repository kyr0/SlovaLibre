import { strict as assert } from "node:assert"
import { asked, questionsOf, type Question } from "../../src/tests/questions"
import type { LevelId, Run } from "../../src/tests/results"
import { plain, run } from "./page"

await run("tests", {}, async ({ page, url, click, find, quiet, reads, rehearse, say, noOverflow }) => {
  await page.goto(url)
  await click("tests")
  assert.equal(await page.locator(".test-step").count(), 5)
  const stored = () => page.evaluate(() => JSON.parse(localStorage.getItem("volna:test-run")!) as Run | null)
  const next = page.locator('#test-form [type="submit"]')
  const count = async () => (await page.locator(".test-count").innerText()).trim()
  /** Answer like someone who knows everything. */
  async function answer(question: Question) {
    const solution = question.solution as string
    if (question.input === "choice") await page.locator('.test-choice input[value="0"]').check()
    else if (question.input === "type") await page.locator("#typed-answer").fill(solution)
    else
      for (const part of question.tiles!.some((tile) => tile.length > 1) ? solution.replace(/[.,!?]/g, "").split(" ") : solution)
        await page.locator(".test-tiles .btn:enabled").filter({ hasText: new RegExp(`^${part}$`, "i") }).first().click()
    await next.click()
  }

  // The alphabet: everything right except one question that the learner does not know.
  await click("test-start-A0")
  const { seed } = (await stored())!
  const letters = questionsOf("A0", seed)
  for (let i = 0; i < 20; i++) {
    assert.equal(await count(), `${i + 1} / 20`)
    if (letters[i].input === "speak") {
      assert(await next.isDisabled())
      await click("test-write")
    }
    const question = asked(letters, (await stored()) ?? { level: "A0", seed, answers: [], written: [] }, i)
    if (letters[i].input === "speak") assert.equal(await page.locator(".test-text").count(), 0, "A dictation does not show its word")
    if (i === 4) {
      // A test survives a visit elsewhere and a reload.
      await page.reload()
      await click("tests")
      await click("test-resume")
      assert.equal(await count(), "5 / 20")
    }
    if (i === 1) {
      // The teacher reads the word, and the portrait keeps it to itself.
      await reads(question.audio!, () => page.locator(".test-listen .btn").click())
      assert.equal(await page.locator("#line-text").innerText(), "")
      await quiet()
    }
    if (i === 6) await click("test-skip")
    else await answer(question.input === "speak" ? { ...question, input: "type" } : question)
  }
  assert.equal(await page.locator(".test-points").innerText(), "19 / 20")
  assert.match(await page.locator(".test-verdict").innerText(), /Passed!/)
  await page.locator("#test-cheer .cheer").waitFor()
  assert.equal(await page.locator(".test-mistakes li").count(), 1)
  // The app starts at A1, so A0 changes nothing.
  assert.equal(await page.locator(".test-level").count(), 0)
  assert.equal(await page.locator("#heading .highscore").innerText(), "A0")
  assert.equal(await stored(), null)

  // Level A1 follows. A spoken sentence counts, and the learner does not know the rest.
  await click("test-start-A1")
  await click("test-list")
  assert.equal(await page.locator('.test-step[data-state="passed"]').count(), 1)
  const from = async (level: LevelId, seed: number, answers: string[]) => {
    await page.evaluate((run) => localStorage.setItem("volna:test-run", JSON.stringify(run)), { level, seed, answers, written: [] })
    await click("tests")
    await click("test-resume")
  }
  const words = questionsOf("A1", 4)
  const spoken = words[2].text!.replace("___", words[2].solution as string)
  await rehearse(spoken)
  await from("A1", 4, ["0", words[1].solution as string])
  await click("mic")
  await say(spoken)
  await page.waitForFunction(() => /·/.test(document.querySelector("#heard")?.textContent ?? ""), undefined, { timeout: 60000 })
  assert.equal(plain((await page.locator("#heard").innerText()).split("·")[1]), plain(spoken))
  await next.click()
  assert.deepEqual((await stored())!.answers.length, 3)
  await reads(words[8].audio!, async () => {
    for (let i = 3; i < 8; i++) await click("test-skip")
  })
  // A phone shows the question together with its buttons.
  await page.setViewportSize({ width: 390, height: 844 })
  for (let i = 8; i < 20; i++) {
    await noOverflow()
    await click("test-skip")
  }
  assert.equal(await page.locator(".test-points").innerText(), "3 / 20")
  assert.match(await page.locator(".test-verdict").innerText(), /Not passed yet/)
  await page.setViewportSize({ width: 920, height: 730 })
  // A translation has a voice of its own.
  await quiet()
  const right = page.locator(".test-right:has([lang=en]) .btn").first()
  await reads((await right.getAttribute("data-say"))!, () => right.click())

  // Every kind of question of the higher levels can be solved on the page.
  for (const level of ["A2", "B1", "B2"] as const) {
    const questions = questionsOf(level, 9)
    await from(level, 9, [])
    for (const question of questions) {
      if (question.input === "speak") await click("test-write")
      await answer(question.input === "speak" ? { ...question, input: "type" } : question)
    }
    assert.equal(await page.locator(".test-points").innerText(), "20 / 20", level)
    // A higher level than that of the app: the learner decides whether the app follows.
    const appLevel = () => page.evaluate(() => localStorage.getItem("volna:level"))
    assert.match(await page.locator(".test-level").innerText(), new RegExp(`Set the whole app to level ${level}\\?`))
    if (level === "B1") {
      await click("test-level-no")
      assert.equal(await page.locator(".test-level button").count(), 0)
      assert.equal(await appLevel(), "A2")
    } else {
      await click("test-level-yes")
      assert.equal(await appLevel(), level)
      assert.match(await page.locator(".test-level").innerText(), new RegExp(`The app is now set to level ${level}\\.`))
    }
  }
  await click("test-list")
  assert.deepEqual(await page.locator(".test-step").evaluateAll((steps) => steps.map((step) => (step as HTMLElement).dataset.state)), ["passed", "included", "passed", "passed", "passed"])

  // The results move to another browser with the progress file.
  await click("settings")
  const [download] = await Promise.all([page.waitForEvent("download"), find("progress-save").click()])
  const file = "output/tests-progress.json"
  await download.saveAs(file)
  assert.equal((await Bun.file(file).json()).courses.ru.tests.B2.right, 20)
  await page.evaluate(() => localStorage.removeItem("volna:tests"))
  await page.reload()
  await click("tests")
  assert.equal(await page.locator("#heading .highscore").count(), 0)
  await click("settings")
  await page.locator("#progress-file").setInputFiles(file)
  await page.keyboard.press("Escape")
  await page.locator("#heading .highscore").waitFor()
  assert.equal(await page.locator("#heading .highscore").innerText(), "B2")
})
