import { strict as assert } from "node:assert"
import { run, saidText, solve } from "./page"

/** What a learner meets in each course: tutors, first letter and word, first line, and a sentence for the microphone. */
const courses = {
  de: { tutors: ["Marie", "Michi"], letters: 30, word: "Apfel", hello: "Hallo!", said: "de:Hallo!", files: "de/" },
  en: { tutors: ["Mary", "Max"], letters: 26, word: "apple", hello: "Hi!", said: "Hi!", files: "en/" },
}

// A Russian speaker learns German, then English, then looks at Russian. Each course keeps its own progress.
await run("courses", { size: { width: 1280, height: 800 }, locale: "ru-RU" }, async ({ page, url, click, choose, quiet, rehearse, say, reads, noOverflow, setting }) => {
  await page.goto(url)
  // On the first visit the app asks such a reader in Russian and proposes a course that is explained in Russian.
  await page.waitForSelector("#language[open]")
  assert.equal(await page.locator("#learn-title").innerText(), "Изучаемый язык")
  const pressed = () => page.locator("#language [aria-pressed=true]").evaluateAll((all) => all.map((button) => (button as HTMLElement).dataset.action))
  assert.deepEqual(await pressed(), ["learn-de", "explain-ru"])
  // Russian is not explained in Russian, so the other choice follows.
  await click("learn-ru")
  await page.waitForSelector('[data-action="explain-en"][aria-pressed=true]')
  await click("explain-ru")
  await page.waitForSelector('[data-action="learn-de"][aria-pressed=true]')
  const load = page.waitForEvent("load")
  await click("languages-apply")
  await load

  const points = async () => parseInt(await page.locator("#heading .highscore").innerText())
  for (const [language, { tutors, letters, word, hello, said, files }] of Object.entries(courses)) {
    if (language !== "de") await choose("ru", language)
    const taught = page.locator(`[lang="${language}"]`)
    await page.waitForSelector("html[lang=ru] #abc")
    assert.equal(await page.locator("#language[open]").count(), 0)
    assert.deepEqual(await page.locator('#teacher [role="tab"]').allInnerTexts(), tutors)
    assert.equal(await page.locator("#abc tbody tr").count(), letters)
    assert.equal(await page.locator("#line-text").innerText(), word)
    assert((await taught.count()) > letters)
    await page.waitForFunction(() => document.querySelector<HTMLImageElement>("#abc-row-0 img")!.naturalWidth > 0)
    // Every table opens: rules, numbers, times and prices.
    for (const tab of ["rules", "numbers", "clock", "prices", "letters"]) {
      await click("tab-" + tab)
      await page.waitForFunction((tab) => document.querySelector(`[data-action="tab-${tab}"][aria-selected="true"]`) && document.querySelectorAll("#abc article, #abc th[scope=row], #abc .abc-row, #abc tbody tr").length > 4, tab)
      await noOverflow()
    }
    await noOverflow()

    // The tutor reads in the language of the course. A right word counts and brings recorded praise of this tutor.
    await reads(word, () => click("abc-say-0"))
    await quiet()
    assert.equal(await points(), 0)
    const praise = page.waitForRequest((request) => request.url().includes(`voice/${files}female/`))
    await page.fill("#abc-text", word)
    await page.press("#abc-text", "Enter")
    await praise
    await page.locator('.highscore strong:text-is("1")').waitFor()
    await quiet()

    // The first dialogue, spoken into the microphone. The recognizer listens in the language of the course.
    await click("lessons")
    await quiet()
    assert.equal(await page.locator("#lesson-text").getAttribute("lang"), language)
    if (language === "de") {
      // The tutor is happy to meet the learner, and the voice knows it: 2 is joy in the German model.
      await click("line-0")
      await page.waitForFunction(() => (window as any).manner.text.startsWith("Hallo"))
      await quiet()
      const { emotion, strength } = await page.evaluate(() => (window as any).manner)
      assert.equal(emotion, 2)
      assert(strength > 0.2)
    }
    await rehearse(said)
    await click("mic")
    await say(said)
    await page.waitForFunction(() => document.querySelector(".reply") || document.querySelector<HTMLInputElement>("#lesson-text")?.value, undefined, { timeout: 45000 })
    if (!(await page.locator(".reply").count())) await page.press("#lesson-text", "Enter")
    await page.locator('.reply[data-match="true"]').waitFor()
    assert.match((await saidText(page.locator(".reply .bubble-content > span").first()))!, new RegExp(hello.slice(0, -1), "i"))
    await quiet()
    await click("mic")

    // A card, a worksheet and a test open with content of this course.
    await click("vocab")
    await page.waitForSelector("#panel [data-action=grade-good], #panel [data-action=reveal], #panel [data-action=take-0]")
    assert((await page.locator(`#panel [lang="${language}"]`).count()) > 0)
    await click("exercises")
    await click("part-a1")
    await click("sheet-open-a1-02")
    const sheet = page.locator("#sheet-area .worksheet")
    await sheet.locator(".ws-practice-score").waitFor()
    await solve(sheet)
    assert.equal(await sheet.locator(".ws-practice-button[data-main]").innerText(), "Проверить")
    await sheet.locator(".ws-practice-button[data-main]").click()
    await page.locator('.highscore strong:text-is("1")').waitFor()
    await quiet()
    await click("tests")
    await click("test-start-A1")
    await page.waitForSelector(".test-count")
    assert.match(await page.locator(".test-count").innerText(), /1 \/ 20/)
    await noOverflow()
  }

  // Each course has its own progress. German still has its point.
  await choose("ru", "de")
  await page.waitForSelector("#abc")
  assert.equal(await points(), 1)
  await page.reload()
  await page.waitForSelector("#abc")
  assert.equal(await points(), 1)
  assert.deepEqual(await page.locator('#teacher [role="tab"]').allInnerTexts(), courses.de.tutors)
  const inLatin = async () => {
    const shown = await page.evaluate(() => [document.body.innerText, ...Array.from(document.querySelectorAll("[aria-label], [title], [placeholder]"), (at) => ["aria-label", "title", "placeholder"].map((name) => at.getAttribute(name) ?? "").join(" "))].join("\n"))
    assert.equal(/.*\p{Script=Cyrillic}.*/u.exec(shown)?.[0], undefined)
  }
  // English explains German too, and German explains English. The progress stays, and no Russian is left anywhere.
  for (const [native, language, check] of [["en", "de", "Check"], ["de", "en", "Prüfen"]] as const) {
    // German is open already, and only another course reloads the page.
    await choose(native, language === "de" ? undefined : language)
    // A notice from before the switch still shows in Russian for a moment.
    await page.reload()
    await page.waitForSelector(`html[lang=${native}] #abc`)
    assert.deepEqual(await page.locator('#teacher [role="tab"]').allInnerTexts(), courses[language].tutors)
    assert.equal(await points(), 1)
    for (const tab of ["rules", "numbers", "clock", "prices", "letters"]) {
      await click("tab-" + tab)
      await page.waitForSelector(`[data-action="tab-${tab}"][aria-selected="true"]`)
      await inLatin()
      await noOverflow()
    }
    await click("lessons")
    await quiet()
    await inLatin()
    await click("vocab")
    await page.waitForSelector("#panel [data-action=grade-good], #panel [data-action=reveal], #panel [data-action=take-0]")
    await inLatin()
    await click("exercises")
    for (const part of ["letters", "a1", "a2", "b1", "b2"]) {
      await click("part-" + part)
      await inLatin()
    }
    await click("part-a1")
    await click("sheet-open-a1-02")
    const sheet = page.locator("#sheet-area .worksheet")
    await sheet.locator(".ws-practice-score").waitFor()
    await inLatin()
    await solve(sheet)
    assert.equal(await sheet.locator(".ws-practice-button[data-main]").innerText(), check)
    // The test that began in Russian goes on in the other language.
    await click("tests")
    await inLatin()
    await click("test-resume")
    await page.waitForSelector(".test-count")
    await inLatin()
  }

  // Russian, now explained in English, starts at zero.
  await choose("en", "ru")
  await page.waitForSelector("#abc")
  assert.equal(await points(), 0)
  assert.deepEqual(await page.locator('#teacher [role="tab"]').allInnerTexts(), ["Маша", "Максим"])
  // The file with the progress holds all courses.
  const download = page.waitForEvent("download")
  await setting(() => click("progress-save"))
  const saved = JSON.parse(await Bun.file(await (await download).path()).text())
  assert.equal(saved.version, 2)
  assert(saved.courses.de && saved.courses.en)
  return { courses: Object.keys(courses) }
})
