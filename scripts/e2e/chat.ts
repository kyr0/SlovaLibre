import { strict as assert } from "node:assert"
import { lessons } from "../../src/learning/content"
import { loadDictionary } from "../../src/learning/dictionary"
import { picturesFor } from "../../src/learning/pictured"
import { gpu, hasGraphicsChip, plain, run, saidText, shows } from "./page"

const piano = lessons.findIndex((lesson) => lesson.id === "free-piano")
await run("chat", { args: gpu, size: { width: 390, height: 844 } }, async ({ page, url, click, choose, quiet, rehearse, say, reads, noOverflow, setting }) => {
  await page.goto(url)
  // The still image fades out above the live model.
  await page.waitForSelector("#avatar[data-teacher=anya] canvas + img", { state: "attached", timeout: 45000 })
  await page.waitForSelector("#avatar img", { state: "detached" })
  await click("teacher-maxim")
  assert.equal(await page.locator('#teacher [aria-selected="true"]').innerText(), "Максим")
  await page.waitForSelector("#avatar[data-teacher=maxim] canvas", { timeout: 45000 })
  await click("lessons")
  await reads("Привет!", () => click("line-0"))
  await quiet()
  assert.equal(await page.locator("#avatar canvas").count(), 1)
  await click("teacher-anya")
  await choose("de")
  await page.reload()

  const usable = await hasGraphicsChip(page)
  await click("chat")
  await page.waitForSelector('[data-action="load-model"]')
  if (!usable) {
    console.warn(new Date().toISOString(), "WARN no graphics chip, so nothing of the chat was tested")
    return { chat: false }
  }
  // The level is chosen in the page header, also before the model is there, and stays.
  const level = page.locator("#app-level")
  assert.equal(await level.inputValue(), "A1")
  assert.deepEqual(await level.locator("option").allInnerTexts(), ["A1", "A2", "B1", "B2"])
  await level.selectOption("B2")
  await page.reload()
  await click("chat")
  assert.equal(await level.inputValue(), "B2")
  await level.selectOption("A1")
  // The translator of Firefox comes with the model, because this browser has none.
  assert.equal(await page.innerText('[data-action="load-model"]'), "Modell laden · 291 MB")
  await click("load-model")
  await page.waitForSelector("#message", { timeout: 60000 })
  await click("settings")
  await click("settings-models")
  for (const id of ["lfm-350m", "mt-ru"]) await page.locator(`[data-pack="${id}"][data-ready="true"]`).waitFor()
  await page.keyboard.press("Escape")
  const turns = page.locator("#log .exchange")
  const answered = (count: number) =>
    page.waitForFunction(
      (count) => {
        const turns = [...document.querySelectorAll("#log .exchange")]
        return turns.length === count && !document.querySelector('[data-action="stop"]') && /[а-яё]/i.test(turns.at(-1)!.querySelector("[data-variant=secondary] p")!.textContent!)
      },
      count,
      { timeout: 60000 },
    )
  // The start of a free chat suggests two sentences. The name of the learner comes from the settings.
  assert.equal(await page.locator("#intro .suggestion .offer-take ruby").first().isVisible(), true)
  assert.equal(await page.locator("#intro .suggestion .message-name").innerText(), "Du könntest sagen")
  await setting(() => page.locator("#learner-name").fill(" Alex <b> "))
  assert.equal(await page.locator("#intro .suggestion .message-name").innerText(), "Alex <b> könnte sagen")
  await setting(() => page.locator("#learner-name").fill(""))
  for (const [gender, face] of [["m", "maxim"], ["f", "anya"]]) {
    await setting(() => page.locator("#learner-gender").selectOption(gender))
    assert.equal(await page.locator(`#log .message[data-align="end"] [data-face="${face}"] img`).count(), 1)
  }
  await page.locator('#log .message[data-align="end"] [data-face] img').evaluate((e) => (e as HTMLImageElement).decode())
  // One switch shows or hides every translation, as in a lesson.
  await page.locator("#translation").uncheck()
  assert.equal(await page.locator("#log [lang=de]").count(), 0)
  await page.locator("#translation").check()
  assert((await page.locator("#log [lang=de]").count()) > 2)
  // A quick translation is no message: the model does not answer it, and the suggestions for a start stay.
  await page.fill("#message", "Да")
  await click("quick")
  assert.equal(await page.locator("#composer[data-quick]").count(), 1)
  await page.fill("#message", "Mir ist kalt.")
  await reads("Мне холодно.", () => page.press("#message", "Enter"))
  assert.deepEqual([await page.locator("#log .quick").count(), await turns.count(), await page.locator("#intro").count()], [1, 0, 1])
  assert.deepEqual([await page.locator("#composer[data-quick]").count(), await page.inputValue("#message")], [0, "Да"])
  await quiet()

  await shows(page, "холодно")

  // The model on this device answers. What the learner writes is never read as HTML.
  await page.fill("#message", "<b>Привет</b>")
  await page.press("#message", "Enter")
  await answered(1)
  // The pictures belong to the answer, or to the message before it if the answer has no word with a picture.
  Object.assign(globalThis, { document: { baseURI: url } })
  await loadDictionary()
  Reflect.deleteProperty(globalThis, "document")
  const answer = await picturesFor((await saidText(turns.last().locator("[data-variant=secondary] p").first()))!)
  await shows(page, ...(answer.length ? answer.map(({ text }) => text) : ["привет"]))
  assert.equal(await page.locator("#log b").count(), 0)
  assert.equal(await page.inputValue("#message"), "")
  // Voice chat fills the message field. Nothing is sent before the learner agrees.
  await quiet()
  const nice = "Очень приятно!"
  await rehearse(nice)
  const heard = (text: string) =>
    page.waitForFunction((text) => document.querySelector<HTMLInputElement>("#message")!.value.toLowerCase().replace(/[^\p{L}\d ]/gu, "").trim() === text && !!document.querySelector("#draft-hint")?.textContent, plain(text), { timeout: 45000 })
  await click("mic")
  await say(nice)
  await heard(nice)
  assert.equal(await page.locator("#floating-keys").count(), 0)
  // The cursor stands behind the text, so the next sentence follows it. Text of the learner takes in spoken words as well.
  await say(nice)
  await heard(`${nice} ${nice}`)
  await page.fill("#message", "Да!")
  await say(nice)
  await heard(`Да! ${nice}`)
  // Outside the field it is safe from the microphone.
  await page.locator("#message").blur()
  const own = await page.inputValue("#message")
  await say(nice)
  await page.waitForTimeout(2500)
  assert.equal(await page.inputValue("#message"), own)
  assert.equal(await turns.count(), 1)
  // The enlarged portrait covers the field, so there a sentence goes by itself. The text comes back afterwards.
  await click("expand")
  await say(nice)
  await answered(2)
  assert.equal(plain((await saidText(turns.nth(1).locator('[data-variant="tinted"] p[lang=ru]')))!), plain(nice))
  await page.keyboard.press("Escape")
  assert.equal(await page.inputValue("#message"), own)
  assert.equal(await page.evaluate(() => localStorage.getItem("volna:autoSend")), null)
  await quiet()
  await click("mic")
  assert.equal(await page.inputValue("#message"), own)
  assert.equal(await turns.count(), 2)
  await page.press("#message", "Enter")
  await answered(3)
  assert.equal(await saidText(turns.nth(2).locator('[data-variant="tinted"] p[lang=ru]')), own)
  await quiet()
  // In the middle of the talk it stands behind the last message.
  await click("quick")
  await page.fill("#message", "Mir ist kalt.")
  await page.press("#message", "Enter")
  await page.locator("#log .exchange + .quick").waitFor()
  assert.equal(await turns.count(), 3)
  await click("restart-chat")
  assert.equal(await turns.count(), 0)
  assert.equal(await page.locator("#log .quick").count(), 0)

  // A scene: the tutor opens with its first line and the learner gets a suggestion.
  await click("lessons")
  await level.selectOption("A2")
  await click("choose")
  await click("choose-" + piano)
  await click("chat")
  await click("roleplay")
  await page.waitForSelector('[data-action="cue-0"]:enabled')
  assert.equal(await turns.count(), 1)
  assert.match((await saidText(page.locator('#log [data-variant="secondary"] p[lang="ru"]')))!, /сыграем вместе на пианино/)
  assert.equal(await page.locator('#log .exchange [data-variant="tinted"]').count(), 0)
  // The suggestion is the one from the lesson: role, word meanings and translation.
  const hint = page.locator("#log .suggestion")
  assert.equal(await hint.locator(".message-name").innerText(), "Du könntest sagen")
  assert.equal((await hint.locator(".speaker").textContent())?.trim(), "Mama")
  assert((await hint.locator("rt").count()) > 1)
  assert.equal(await page.locator("#log .exchange .message:not([data-align]) > .message-avatar img").count(), 1)
  await quiet()
  // A suggestion has a speaker right behind the Russian text and one behind its translation. Neither sends it.
  const offer = (await saidText(page.locator('[data-action="cue-0"] strong')))!
  await reads(offer, () => page.locator("#log .offer-line > [data-action=hear-cue-0]").click())
  await page.locator("#log .offer-line > [data-action=listen-cue-0]").click()
  assert.equal(await turns.count(), 1)
  // A tap writes the suggestion into the message field. It stays there until the learner sends the text, and then it goes at once.
  await page.locator("#message").focus()
  assert.equal(await page.locator("#floating-keys").isVisible(), true)
  await click("cue-0")
  assert.equal(await page.inputValue("#message"), offer)
  assert.equal(await page.locator("#floating-keys").count(), 0)
  assert.deepEqual([await turns.count(), await hint.count()], [1, 1])
  await page.keyboard.press("Enter")
  assert.deepEqual([await turns.count(), await hint.count()], [2, 0])
  // The next one waits until the teacher has spoken.
  await quiet()
  await hint.waitFor()
  await answered(2)
  assert.equal(await saidText(page.locator('#log [data-variant="tinted"] p[lang=ru]')), offer)
  // Both sides show word meanings, and each speaker stands behind the text that it reads.
  assert((await page.locator('#log [data-variant="tinted"] ruby').count()) > 1)
  assert.equal(await page.locator('[data-action="listen-said-1"]').count(), 1)
  assert.equal(await page.locator('.message-header [data-action^="listen-"]').count(), 0)
  assert.equal(await page.locator('p[lang="ru"] [data-action^="listen-reply-"]').count(), 2)
  // The meaning of a suggestion stays below the learner's message and can be read aloud.
  await page.waitForSelector('[data-action="listen-mine-1"]:enabled')
  const mine = (await saidText(page.locator('#log .exchange p[lang="de"]:has([data-action="listen-mine-1"])')))!
  await reads(mine, () => click("listen-mine-1"))
  await noOverflow()

  // The conversation keeps its elements while a switch or a visit to another view changes the page.
  const parts = ["#log .exchange", "#log .message-avatar img", "#message"]
  const kept = () => page.evaluate((parts) => parts.filter((part) => !(document.querySelector(part) as any)?.marked), parts)
  await page.evaluate((parts) => parts.forEach((part) => ((document.querySelector(part) as any).marked = true)), parts)
  for (const checked of [false, true]) {
    await page.locator("#translation").setChecked(checked)
    assert.deepEqual(await kept(), [])
  }

  // The words of the chat that have a card become a deck.
  await click("collect")
  await page.waitForSelector("#collect[open]")
  const count = await page.locator("#collect .word-row").count()
  assert(count > 3)
  assert.equal(await page.locator('#collect .word-row [data-action^="native-"]').count(), count)
  await click("collect-now")
  await page.waitForSelector("#flash h2")
  assert.equal(await page.locator("#scope").inputValue(), "chat")
  await click("browse")
  assert.equal(await page.locator("#list .word-row").count(), count)
  // Restarting leaves the scene and offers topics again.
  await click("chat")
  assert.equal(await page.locator(".chat-role").count(), 1)
  assert.deepEqual(await kept(), [])
  assert.ok((await page.locator("#log").evaluate((e) => e.scrollHeight - e.scrollTop - e.clientHeight)) < 2)
  await click("restart-chat")
  await page.waitForSelector('[data-action="topic-0"]')
  assert.equal(await page.locator("#log .exchange, .chat-role").count(), 0)
  // The stored model shows its size in the settings and loads by itself the next time.
  await click("settings")
  await click("settings-models")
  await page.waitForSelector('#pack-list [data-pack="lfm-350m"][data-ready="true"]')
  assert.match(await page.locator('#pack-list [data-pack="lfm-350m"] small').innerText(), /219\sMB/)
  await page.reload()
  await click("chat")
  await page.waitForSelector("#message", { timeout: 60000 })
  return { chat: true, lesson: piano }
})
