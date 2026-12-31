import { strict as assert } from "node:assert"
import { lessons, spokenWords } from "../../src/learning/content"
import { plain, run, saidText } from "./page"

const [cafe, hello] = ["cafe", "hello"].map((id) => lessons.find((lesson) => lesson.id === id)!)
await run("lessons", {}, async ({ page, url, serveModels, click, quiet, rehearse, say, reads, noOverflow, setting }) => {
  const write = async (text: string) => {
    await page.fill("#lesson-text", text)
    await page.press("#lesson-text", "Enter")
  }
  const replies = page.locator(".reply")
  const said = (index: number) => saidText(replies.nth(index).locator(".bubble-content > span"))
  await serveModels()
  await page.goto(url)
  await page.waitForSelector("#lesson-composer")
  await noOverflow()
  assert.equal(await page.locator("#lesson-session .session-content .line").count(), 2)
  // A new learner starts with the easiest dialogue, here from the first to the last line.
  assert.equal(await page.locator("#heading-note").innerText(), "Как тебя зовут?")
  for (const reply of ["Привет", "меня зовут саша", "Очень приятно!"]) await write(reply)
  await page.waitForSelector(".lesson-done")
  assert.equal(await page.locator("#lesson-composer").count(), 0)
  assert.match((await saidText(page.locator('#rows .message:not([data-align="end"]) .bubble-content').nth(2)))!, /А меня зовут Маша!/)
  assert.equal(await page.locator('.reply[data-match="true"]').count(), 3)
  // Whoever has chosen a dialogue comes back to it.
  await click("choose")
  await reads(cafe.lines[0].ru, () => click("choose-" + lessons.indexOf(cafe)))
  await page.reload()
  await page.waitForSelector("#lesson-composer")
  assert.equal(await page.locator("#heading-note").innerText(), "В кафе")
  assert.equal(await page.locator("#rows [data-align=end].message").count(), 1)
  assert.equal(await page.locator("#rows [data-action=line-2]").count(), 0)
  await page.locator("#translation").uncheck()
  assert.equal(await page.locator(".line .phrasing span").count(), 0)
  await page.locator("#translation").check()

  // Typing: a wrong answer stays visible and is never read as HTML, a right one goes on.
  await write("<b>нет</b>")
  assert.equal(await page.locator(".reply b").count(), 0)
  assert.equal(await said(0), "<b>нет</b>")
  await write("Можно меню пожалуйста")
  assert.equal(await replies.count(), 2)
  assert.equal(await page.locator("#rows [data-action=line-3]").count(), 1)
  await click("restart-lesson")
  // The Russian keyboard sticks to the field and shows only while typing.
  const keys = page.locator("#floating-keys")
  await page.locator("#lesson-text").blur()
  assert.equal(await keys.isVisible(), false)
  await page.locator("#lesson-text").focus()
  assert.equal(await keys.isVisible(), true)
  for (const key of ["д", "а", "space", "erase"]) await keys.locator(`[data-action="key-${key}"]`).click()
  assert.equal(await page.locator("#lesson-text").inputValue(), "да")
  const rows = await keys.locator(".key-row").allInnerTexts()
  assert.deepEqual(rows.slice(0, 4).map((row) => row.replace(/\s/g, "")), ["Ё1234567890-⌫", "ЙЦУКЕНГШЩЗХЪ", "ФЫВАПРОЛДЖЭ", "ЯЧСМИТЬБЮ."])
  assert.match(rows[4], /^,\s*\S+\s*\?$/)
  await page.keyboard.press("Escape")
  assert.equal(await keys.isVisible(), false)
  await page.fill("#lesson-text", "")
  // The settings switch it off for good.
  await setting(() => page.locator("#russian-keys").click())
  assert.equal(await keys.count(), 0)
  assert.equal(await page.locator("#lesson-text").getAttribute("inputmode"), "text")
  await setting(() => page.locator("#russian-keys").click())
  assert.equal(await keys.count(), 1)

  await quiet()
  // The button answers at once, also while its picture changes.
  await reads(cafe.lines[0].ru, () =>
    page.evaluate(() => {
      document.querySelector<HTMLButtonElement>('#transport [data-action="play"]')!.click()
      if (!document.querySelector<SVGGraphicsElement>('#transport [data-icon="Pause"]')?.getBBox().width) throw new Error("Missing SVG after changing the player state")
    }),
  )
  // A tap on the suggestion reads and sends it. The teacher answers afterwards. Its speaker only reads.
  await reads(cafe.lines[1].ru, () => click("line-1"))
  assert.equal(await replies.count(), 0)
  await click("send-line")
  await page.waitForSelector('.reply[data-match="true"]')
  await page.waitForSelector('#rows [data-action="line-2"]')
  assert.equal(await page.locator('#rows .message[data-align="end"] [data-face="maxim"] img').count(), 2)
  // The speaker button opens a slider from silent to 150 percent. The app remembers the volume.
  await click("volume")
  const loudness = page.locator("#volume")
  const heardAt = async (percent: string, sign: string) => {
    await loudness.fill(percent)
    assert.equal(await page.locator("#volume-panel output").innerText(), percent + " %")
    assert.equal(await page.locator(`[data-action="volume"] [data-icon="${sign}"]`).count(), 1)
    assert.equal(await page.evaluate(() => localStorage.getItem("volna:volume")), String(Number(percent) / 100))
  }
  await heardAt("0", "VolumeX")
  await heardAt("150", "Volume2")
  await loudness.press("ArrowDown")
  await heardAt("100", "Volume2")
  assert(await page.evaluate(() => performance.getEntriesByType("resource").some((r) => r.name.endsWith("sidechain_compressor.wasm"))))
  await page.keyboard.press("Escape")
  assert.equal(await loudness.count(), 0)
  await click("volume")
  await page.locator("h1").click()
  assert.equal(await loudness.count(), 0)

  await click("language")
  await click("de")
  assert.equal(await page.locator("html").getAttribute("lang"), "de")
  await click("choose")
  // Starting a lesson reads its first line aloud without another tap.
  await reads(hello.lines[0].ru, () => click("choose-" + lessons.indexOf(hello)))
  assert.equal(await page.locator("#heading-note").innerText(), "Знакомство")
  await click("choose")
  await page.waitForSelector(`[data-action="choose-${lessons.indexOf(hello)}"] [data-icon="Check"]`)
  await page.keyboard.press("Escape")
  // The speaker beside a translation reads it aloud, with the German voice. The words of the lesson open in a list with audio.
  await reads(hello.lines[0].de, () => click("meaning-0"))
  await page.waitForFunction(() => document.querySelector("#speech-status")?.textContent === "" && document.querySelector('#transport [data-icon="Pause"]'))
  await click("lesson-words")
  assert.equal(await page.locator("#words .word-row").count(), spokenWords(hello).length)
  const row = page.locator("#words .word-row").first()
  const [word] = spokenWords(hello)
  for (const [target, text] of [["img", word.ru], ['[data-action^="native-"]', word.de]]) {
    const { x, y, width, height } = (await row.locator(target).boundingBox())!
    await reads(text, () => page.mouse.click(x + width / 2, y + height / 2))
  }
  await page.keyboard.press("Escape")

  // Speech fills the text field. A pause ends the sentence. Nothing is sent before the learner agrees.
  const nice = "Очень приятно!"
  await rehearse(nice, hello.lines[3].ru, hello.lines[5].ru)
  const field = page.locator("#lesson-text")
  const heard = (text: string) =>
    page.waitForFunction(
      (text) => {
        const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\d ]/gu, "").trim()
        const field = document.querySelector<HTMLInputElement>("#lesson-text")
        return field && plain(field.value) === text && document.activeElement === field && !!document.querySelector("#draft-hint")?.textContent
      },
      plain(text),
      { timeout: 45000 },
    )
  const micOn = (on: boolean) => page.waitForSelector(`#lesson-composer [data-action="mic"][aria-pressed="${on}"]`)
  const headerMic = () => page.locator('#tools [data-action="mic"]').getAttribute("aria-pressed")
  await quiet()
  await click("mic")
  await say(nice)
  await heard(nice)
  // The next sentence appears at the cursor. Outside the field it replaces the text that waits.
  await field.evaluate((e) => (e as HTMLInputElement).setSelectionRange(5, 5))
  await say(nice)
  await heard("Очень Очень приятно приятно")
  await field.blur()
  await say(nice)
  await heard(nice)
  assert.equal(await replies.count(), 0)
  // The microphone switched off in the middle of a sentence ends it. Its text still arrives.
  await field.blur()
  const speaking = say(nice)
  await page.waitForFunction(() => !document.querySelector("#draft-hint")?.textContent)
  await page.waitForTimeout(900)
  await click("mic")
  await micOn(false)
  await speaking
  await page.waitForFunction(() => document.querySelector<HTMLInputElement>("#lesson-text")!.value.toLowerCase().startsWith("очень") && !!document.querySelector("#draft-hint")?.textContent)
  await field.fill("")
  await click("mic")
  await say(nice)
  await heard(nice)
  await field.press("Enter")
  await page.waitForSelector('[data-action="take-0"]')
  assert.equal(await field.inputValue(), "")
  assert.equal(plain((await said(0))!), plain(nice))
  assert.equal(await page.locator("#rows [data-action=line-2]").count(), 1)
  assert.equal(await page.locator("#rows [data-action=line-4]").count(), 0)
  await quiet()
  await click("take-0")
  await page.waitForSelector('.note-sent [data-playing="running"]')
  // The silence around the words is gone from the recording.
  const kept = await page
    .locator(".note-sent .note-wave")
    .evaluate((e) => Number.parseFloat((e as HTMLElement).style.getPropertyValue("--step")) * e.childElementCount)
  assert(kept > 0.7 && kept < 2.6, `kept ${kept} s`)
  // With automatic sending the learner finishes the lesson without another tap.
  await setting(() => page.locator("#auto-send").check())
  await say(hello.lines[3].ru)
  await page.waitForSelector('[data-action="take-1"]')
  await micOn(true)
  await say(hello.lines[5].ru)
  await page.waitForSelector(".lesson-done")
  assert.equal(await page.locator('.reply[data-match="true"]').count(), 3)
  // Nothing listens after the last line, but the microphone stays on for the next view.
  assert.equal(await page.locator("#level").count(), 0)
  assert.equal(await headerMic(), "true")
  await click("mic")
  assert.equal(await headerMic(), "false")

  // Search, roles and names.
  await click("choose")
  await page.locator("#topic").selectOption("leisure")
  await page.locator("#lesson-search").fill("Klavier")
  assert.equal(await page.locator("#choices button:visible").count(), 1)
  await page.locator("#choices button:visible").click()
  assert((await page.locator("h1").innerText()).includes("Klavier"))
  // Right after a change Chrome can return an empty innerText for a text that is there and drawn.
  const role = async () => (await page.locator(".line .suggestion .speaker").textContent())?.trim()
  assert.equal(await role(), "Mama")
  assert.equal(await page.locator(".line .suggestion .message-name").innerText(), "Du könntest sagen")
  await setting(() => page.locator("#learner-gender").selectOption("m"))
  assert.equal(await role(), "Papa")
  assert((await saidText(page.locator(".line .phrasing strong").first()))?.startsWith("Пап, "))
  assert.equal(await page.locator(".line rt").first().innerText(), "Papa")
  await page.reload()
  assert.equal(await role(), "Papa")
  await setting(() => page.locator("#learner-gender").selectOption("f"))
  await setting(() => page.locator("#learner-name").fill(" Alex <b> "))
  assert.equal(await page.locator(".line .suggestion .message-name").innerText(), "Alex <b> könnte sagen")
  await page.setViewportSize({ width: 390, height: 844 })
  await noOverflow()
  // Both lines of the title can be heard.
  await reads("За пианино", () => click("title-ru"))
  await reads("Am Klavier", () => click("title-native"))
  // Another teacher brings another portrait, also without WebGL.
  await click("teacher-maxim")
  await page.waitForFunction(() => {
    const images = document.querySelectorAll<HTMLImageElement>("#avatar img, #rows .avatar-image")
    return images.length > 1 && [...images].every((image) => image.naturalWidth === 1334)
  })
  assert.equal(await page.locator("#avatar canvas").count(), 0)
  await reads((await saidText(page.locator("#rows .line strong").first()))!.trim(), () => click("line-0"))
})
