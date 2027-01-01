import { strict as assert } from "node:assert"
import { plain, run, saidText, shows } from "./page"

// The quick translator in a dialogue. This browser has no translator of its own, so only the checked sentences of the app get one.
await run("quick", {}, async ({ page, url, click, quiet, rehearse, say, reads, noOverflow }) => {
  await page.goto(url)
  await click("language")
  await click("de")
  await click("lessons")
  await quiet()
  const field = page.locator("#lesson-text")
  const notes = page.locator("#rows .quick")
  const on = () => page.locator("#lesson-composer[data-quick]").count()
  const button = page.locator('[data-action="quick"]')
  const russian = () => notes.last().locator('[lang="ru"]').evaluate((e) => [...e.querySelectorAll("rt")].map((note) => note.textContent))
  // It stands left of the switch for the translations.
  const left = (target: string) => page.locator(target).evaluate((e) => e.getBoundingClientRect().left)
  assert((await left('[data-action="quick"]')) < (await left('label[for="translation"]')))

  // The draft makes room and comes back. The Russian keyboard is of no use for German.
  await field.fill("Прив")
  await click("quick")
  assert.deepEqual([await on(), await field.inputValue(), await field.getAttribute("lang"), await page.locator("#floating-keys").count()], [1, "", "de", 0])
  assert.equal(await button.getAttribute("aria-pressed"), "true")
  await click("quick")
  assert.deepEqual([await on(), await field.inputValue(), await field.getAttribute("lang")], [0, "Прив", "ru"])

  // The translation is read aloud. It is no answer, so the dialogue stays where it is.
  await click("quick")
  await field.fill("Mir ist kalt")
  await reads("Мне холодно.", () => field.press("Enter"))
  assert.deepEqual([await on(), await field.inputValue()], [0, "Прив"])
  assert.equal(await notes.count(), 1)
  assert.equal(await page.locator(".reply, .retry").count(), 0)
  assert.match(await notes.locator(".message-header").innerText(), /Mascha\s*Schnellübersetzung/)
  assert.deepEqual(await russian(), ["mir", "kalt"])
  assert.equal(await notes.locator(".message[data-align=end]").count(), 0)
  // It stands before the line that the learner says next, and the portrait shows it as well.
  assert.deepEqual(await page.locator("#messages > *").evaluateAll((rows) => rows.map((row) => row.classList.contains("quick"))), [false, true, false])
  assert.match((await page.locator("#subtitles").textContent())!, /Мне холодно\.\s*Mir ist kalt/)
  // Both texts can be heard again.
  await quiet()
  await reads("Мне холодно.", () => notes.locator('[data-action^="read-"]').click())
  await quiet()
  await reads("Mir ist kalt", () => notes.locator('[data-action^="own-"]').click())
  await quiet()

  // Without a translator an unknown sentence stays in the field.
  await click("quick")
  await field.fill("Ich möchte morgen ins Museum gehen.")
  await field.press("Enter")
  await page.waitForFunction(() => /Übersetzer/.test(document.querySelector("#notice:not([hidden])")?.textContent ?? ""))
  assert.deepEqual([await on(), await field.inputValue(), await notes.count()], [1, "Ich möchte morgen ins Museum gehen.", 1])
  await click("quick")
  assert.equal(await field.inputValue(), "Прив")

  // The microphone understands German while the mode is on, and Russian again afterwards.
  await field.fill("")
  await rehearse("de:Mir ist kalt.", "Привет!")
  await click("mic")
  await click("quick")
  // The microphone stays on, also when the learner types a sentence with an M.
  await page.keyboard.type("Mm")
  assert.equal(await field.inputValue(), "Mm")
  assert.equal(await page.locator('#top [data-action="mic"]').getAttribute("aria-pressed"), "true")
  await field.fill("")
  await say("de:Mir ist kalt.")
  await page.waitForFunction(() => document.querySelector<HTMLInputElement>("#lesson-text")!.value && !document.querySelector(".interpreting"), undefined, { timeout: 60000 })
  assert.equal(plain(await field.inputValue()), "mir ist kalt")
  await page.keyboard.press("Enter")
  await notes.nth(1).waitFor()
  assert.equal(await page.locator(".reply").count(), 0)
  await say("Привет!")
  await page.waitForFunction(() => document.querySelector<HTMLInputElement>("#lesson-text")!.value && !document.querySelector(".interpreting"), undefined, { timeout: 60000 })
  assert.equal(plain(await field.inputValue()), "привет")
  await page.keyboard.press("Enter")
  await page.locator('.reply[data-match="true"]').waitFor()
  await quiet()
  // The enlarged portrait sends by itself. Its subtitles show the translation.
  await click("quick")
  await click("expand")
  await say("de:Mir ist kalt.")
  await page.waitForFunction(() => document.querySelector("#line-text")?.textContent?.startsWith("Мне холодно."), undefined, { timeout: 60000 })
  await shows(page, "холодно")
  await page.keyboard.press("Escape")
  await shows(page, "холодно")
  assert.deepEqual([await notes.count(), await page.locator(".reply").count(), await on()], [3, 1, 0])
  await quiet()
  await click("mic")

  // Taking a suggestion ends the mode. Another view does too, and the draft of the dialogue stays.
  await click("quick")
  await page.locator(".suggestion .offer-take").click()
  assert.deepEqual([await on(), await field.inputValue()], [0, await saidText(page.locator(".suggestion strong"))])
  await click("quick")
  await click("vocab")
  await click("lessons")
  assert.equal(await on(), 0)
  await page.setViewportSize({ width: 320, height: 640 })
  await noOverflow()
  await click("restart-lesson")
  assert.equal(await notes.count(), 0)
})
