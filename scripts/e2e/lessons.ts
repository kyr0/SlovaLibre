import { strict as assert } from "node:assert"
import { loadTexts, meaning } from "../../src/i18n"
import { lessons, lessonsAt, spokenWords } from "../../src/learning/content"
import { plain, run, saidText, shows } from "./page"

await loadTexts("de")
const [cafe, hello] = ["cafe", "hello"].map((id) => lessons.find((lesson) => lesson.id === id)!)
await run("lessons", {}, async ({ page, url, click, choose, quiet, rehearse, say, reads, noOverflow, setting }) => {
  const write = async (text: string) => {
    await page.fill("#lesson-text", text)
    await page.press("#lesson-text", "Enter")
  }
  const replies = page.locator(".reply")
  const said = (index: number) => saidText(replies.nth(index).locator(".bubble-content > span"))
  await page.goto(url)
  await page.waitForSelector("#abc")
  await click("lessons")
  await noOverflow()
  assert.equal(await page.locator("#lesson-session .session-content .line").count(), 2)
  // A new learner starts with the easiest dialogue, here from the first to the last line.
  assert.equal(await page.locator("#heading-note").innerText(), "Как тебя зовут?")
  const score = async () => (await page.locator("#heading .highscore").innerText()).replace(/\s/g, "")
  assert.equal(await score(), `0/${lessonsAt("A1").length}`)
  await shows(page, "привет")
  const praised: string[] = []
  page.on("request", (request) => /voice\/ru\//.test(request.url()) && praised.push(request.url()))
  const cheer = page.waitForFunction(() => document.querySelector<HTMLElement>("#lesson-cheer .cheer-card")?.innerText)
  for (const reply of ["Привет", "меня зовут саша", "Очень приятно!"]) await write(reply)
  await page.waitForSelector(".lesson-done")
  // The portrait shows the words of the latest line only.
  await shows(page, "очень", "приятно")
  // A dialogue ends with a praise, spoken and on a card. After it the goal counts up and glows.
  assert.match(String(await (await cheer).jsonValue()), /Dialogue completed!|Dialog geschafft!/)
  assert.equal(praised.length, 1)
  assert.equal(await score(), `0/${lessonsAt("A1").length}`)
  await page.locator('.highscore[data-glow] strong:text-is("1")').waitFor()
  assert.equal(await page.locator(".cheer").count(), 0)
  assert.equal(await page.locator("#lesson-composer").count(), 0)
  assert.match((await saidText(page.locator('#rows .message:not([data-align="end"]) .bubble-content').nth(2)))!, /А меня зовут Маша!/)
  assert.equal(await page.locator('.reply[data-match="true"]').count(), 3)
  // The page header counts the dialogues that were played through, each one once.
  assert.equal(await score(), `1/${lessonsAt("A1").length}`)
  await click("restart-lesson")
  for (const reply of ["Привет", "меня зовут саша", "Очень приятно!"]) await write(reply)
  await page.waitForSelector(".lesson-done")
  assert.equal(await score(), `1/${lessonsAt("A1").length}`)
  // Whoever has chosen a dialogue comes back to it.
  await click("choose")
  await reads(cafe.lines[0].text, () => click("choose-" + lessons.indexOf(cafe)))
  await page.reload()
  await page.waitForSelector("#abc")
  await click("lessons")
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
  // After a wrong answer the suggestion stays for another try.
  assert.equal(await page.locator("#rows [data-action=line-1]").count(), 1)
  await write("Можно меню пожалуйста")
  assert.equal(await replies.count(), 2)
  // After a right one it goes at once. The next one waits until the teacher has answered.
  const suggested = page.locator("#rows .suggestion")
  assert.equal(await suggested.count(), 0)
  await page.waitForSelector("#rows [data-action=line-2]")
  await page.waitForSelector("#rows [data-action=line-3]")
  assert.equal(await page.locator('#transport [data-icon="Pause"]').count(), 0)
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
  await setting(() => page.locator("#keys-switch").click())
  assert.equal(await keys.count(), 0)
  assert.equal(await page.locator("#lesson-text").getAttribute("inputmode"), "text")
  await setting(() => page.locator("#keys-switch").click())
  assert.equal(await keys.count(), 1)

  await quiet()
  // The button answers at once, also while its picture changes.
  await reads(cafe.lines[0].text, () =>
    page.evaluate(() => {
      document.querySelector<HTMLButtonElement>('#transport [data-action="play"]')!.click()
      if (!document.querySelector<SVGGraphicsElement>('#transport [data-icon="Pause"]')?.getBBox().width) throw new Error("Missing SVG after changing the player state")
    }),
  )
  // Its speaker only reads the suggestion. A tap writes it into the message field, and it stays until the learner sends it.
  await reads(cafe.lines[1].text, () => click("line-1"))
  assert.equal(await replies.count(), 0)
  await click("line")
  assert.equal(await page.inputValue("#lesson-text"), cafe.lines[1].text)
  assert.equal(await page.locator("#floating-keys").count(), 0)
  assert.equal(await page.locator("#draft-hint").innerText(), "Enter sends it.")
  assert.deepEqual([await replies.count(), await suggested.count()], [0, 1])
  await page.keyboard.press("Enter")
  assert.deepEqual([await replies.count(), await suggested.count()], [1, 0])
  await page.waitForSelector('.reply[data-match="true"]')
  await page.waitForSelector('#rows [data-action="line-3"]')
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

  await choose("de")
  assert.equal(await page.locator("html").getAttribute("lang"), "de")
  await click("choose")
  // Starting a lesson reads its first line aloud without another tap.
  await reads(hello.lines[0].text, () => click("choose-" + lessons.indexOf(hello)))
  assert.equal(await page.locator("#heading-note").innerText(), "Знакомство")
  await click("choose")
  await page.waitForSelector(`[data-action="choose-${lessons.indexOf(hello)}"] [data-icon="Check"]`)
  await page.keyboard.press("Escape")
  // The speaker beside a translation reads it aloud, with the German voice. The words of the lesson open in a list with audio.
  await reads(meaning(hello.lines[0], "de"), () => click("meaning-0"))
  await page.waitForFunction(() => document.querySelector("#speech-status")?.textContent === "" && document.querySelector('#transport [data-icon="Pause"]'))
  await click("lesson-words")
  assert.equal(await page.locator("#words .word-row").count(), spokenWords(hello).length)
  const row = page.locator("#words .word-row").first()
  const [word] = spokenWords(hello)
  for (const [target, text] of [["img", word.text], ['[data-action^="native-"]', meaning(word, "de")]]) {
    const { x, y, width, height } = (await row.locator(target).boundingBox())!
    await reads(text, () => page.mouse.click(x + width / 2, y + height / 2))
  }
  await page.keyboard.press("Escape")

  // Speech fills the text field. A pause ends the sentence. Nothing is sent before the learner agrees.
  const nice = "Очень приятно!"
  const english = "How did you sleep?"
  await rehearse(nice, hello.lines[3].text, hello.lines[5].text, english)
  const field = page.locator("#lesson-text")
  const heard = (text: string) =>
    page.waitForFunction(
      (text) => {
        const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\d ]/gu, "").trim()
        const field = document.querySelector<HTMLInputElement>("#lesson-text")
        return field && plain(field.value) === text && document.activeElement === field && !!document.querySelector("#draft-hint")?.textContent?.startsWith("Stimmt")
      },
      plain(text),
      { timeout: 45000 },
    )
  const micOn = (on: boolean) => page.waitForSelector(`#lesson-composer [data-action="mic"][aria-pressed="${on}"]`)
  const headerMic = () => page.locator('#tools [data-action="mic"]').getAttribute("aria-pressed")
  await quiet()
  await click("mic")
  // Everything that the field shows, also between two pictures on the screen.
  await page.evaluate(() => {
    const shown: string[] = ((window as any).shown = [])
    const look = () => {
      const text = document.querySelector<HTMLInputElement>("#lesson-text")?.value
      if (text !== undefined && text !== shown.at(-1)) shown.push(text)
      setTimeout(look, 4)
    }
    look()
  })
  await say(nice)
  await heard(nice)
  // Only the finished sentence appears, nothing before it.
  assert.deepEqual((await page.evaluate(() => (window as any).shown as string[])).map(plain), ["", plain(nice)])
  // The next sentence appears at the cursor. Outside the field it replaces the text that waits.
  await field.evaluate((e) => (e as HTMLInputElement).setSelectionRange(5, 5))
  await say(nice)
  await heard("Очень Очень приятно приятно")
  await field.blur()
  await say(nice)
  await heard(nice)
  assert.equal(await replies.count(), 0)
  // While a recording becomes text, a veil with an animation covers the page, and keys do nothing. Escape or its button gives up the sentence.
  await page.evaluate(() => {
    const w = window as any
    w.veils = []
    const veil = document.querySelector("#veil")!
    new MutationObserver(() => {
      if (!veil.hasAttribute("data-on")) return
      const box = document.querySelector('nav [data-action="chat"]')!.getBoundingClientRect()
      const key = (name: string) => !document.querySelector("#lesson-text")!.dispatchEvent(new KeyboardEvent("keydown", { key: name, bubbles: true, cancelable: true }))
      w.veils.push({
        covers: document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2) === veil,
        text: veil.querySelector(".interpreting")!.textContent,
        bars: veil.querySelector("i")!.getAnimations().length,
        blocked: key("a"),
        exit: getComputedStyle(veil.querySelector(".btn")!).visibility,
      })
      if (w.gives === "key") key("Escape")
      if (w.gives === "button") veil.querySelector<HTMLElement>(".btn")!.click()
    }).observe(veil, { attributes: true })
  })
  await field.fill("")
  await field.blur()
  await say(nice)
  await heard(nice)
  const veiled = { covers: true, text: "Deine Worte werden erkannt…", bars: 1, blocked: true, exit: "hidden" }
  assert.deepEqual(await page.evaluate(() => (window as any).veils), [veiled])
  await page.waitForSelector("#veil", { state: "hidden" })
  for (const [i, way] of ["key", "button"].entries()) {
    await page.evaluate((way) => ((window as any).gives = way), way)
    await say(nice)
    await page.waitForFunction((count) => (window as any).veils.length === count, i + 2)
    await page.waitForSelector("#veil", { state: "hidden" })
    await page.waitForTimeout(1500)
  }
  // The earlier sentence still waits, and the microphone goes on listening.
  assert.equal(plain(await field.inputValue()), plain(nice))
  await page.evaluate(() => ((window as any).gives = ""))
  await field.evaluate((e) => (e as HTMLInputElement).setSelectionRange(5, 5))
  await field.focus()
  await say(nice)
  await heard("Очень Очень приятно приятно")
  await page.evaluate(() => ((window as any).veils = []))
  // The microphone switched off in the middle of a sentence ends it. Its text still arrives.
  await field.blur()
  const speaking = say(nice)
  await page.waitForFunction(() => document.querySelector("#draft-hint .interpreting")?.textContent === "Deine Worte werden erkannt…")
  await page.waitForTimeout(900)
  await click("mic")
  await micOn(false)
  await speaking
  await page.waitForFunction(() => document.querySelector<HTMLInputElement>("#lesson-text")!.value.toLowerCase().startsWith("очень") && !!document.querySelector("#draft-hint")?.textContent?.startsWith("Stimmt"))
  await field.fill("")
  await click("mic")
  // The recognizer knows Russian only. Another language gives Russian letters or a request to repeat, never Latin letters.
  await page.evaluate(() => (document.querySelector("#notice")!.textContent = ""))
  await say(english)
  await page.waitForFunction(() => /[а-яё]/i.test(document.querySelector<HTMLInputElement>("#lesson-text")!.value) || /noch einmal/.test(document.querySelector("#notice")!.textContent!), undefined, { timeout: 45000 })
  assert.doesNotMatch((await page.evaluate(() => (window as any).shown as string[])).join(" "), /[a-z]/i)
  await field.fill("")
  // The sent voice message is in view with its waveform.
  const waveInView = (reply: number) =>
    page.locator(`[data-message-id="reply-${reply}"] .note-wave`).evaluate((wave) => {
      const [box, view] = [wave.getBoundingClientRect(), document.querySelector("#rows")!.getBoundingClientRect()]
      return box.height > 0 && box.top >= view.top && box.bottom <= view.bottom
    })
  await say(nice)
  await heard(nice)
  // A tap into the field to correct the text keeps the recording. After sending, the Russian keyboard does not push the message away.
  await field.click()
  await field.press("Enter")
  await page.waitForSelector('[data-action="take-0"]')
  await page.waitForTimeout(300)
  assert(await waveInView(0))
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
  assert(kept > 0.7 && kept < 1.6, `kept ${kept} s`)
  // The enlarged portrait covers the text field, so there a sentence goes by itself. A typed draft stays out of it and comes back.
  await quiet()
  await field.fill("мой текст")
  await click("expand")
  await say(hello.lines[3].text)
  await page.waitForSelector('[data-action="take-1"]', { state: "attached" })
  assert.equal(plain((await said(1))!), plain(hello.lines[3].text))
  // The sent voice message is in view with its waveform while the teacher answers. No suggestion pushes it away.
  await page.waitForFunction(() => document.querySelector('#transport [data-icon="Pause"]'))
  assert.equal(await suggested.count(), 0)
  await page.waitForTimeout(300)
  assert(await waveInView(1))
  assert.equal(await field.inputValue(), "")
  await click("expand")
  assert.equal(await field.inputValue(), "мой текст")
  await field.fill("")
  // The wrong words, then a tap on the suggestion: the recording stays with the last reply too. Enter sends it without the cursor in the field.
  await field.blur()
  await say(nice)
  await heard(nice)
  await page.locator(".suggestion .offer-take").click()
  assert.equal(await field.inputValue(), hello.lines[5].text)
  assert.equal(await field.evaluate((e) => e === document.activeElement), false)
  await page.keyboard.press("Enter")
  await page.waitForSelector(".lesson-done")
  await page.waitForTimeout(300)
  assert(await waveInView(2))
  // An animation stands in the empty field while the learner speaks. Whoever sends at once does not have to wait for the text.
  await click("restart-lesson")
  await say(nice)
  await page.waitForFunction(() => document.querySelector(".draft .interpreting")?.textContent === "Deine Worte werden erkannt…")
  await page.waitForTimeout(700)
  await field.press("Enter")
  await page.waitForSelector('[data-action="take-0"]')
  assert.equal(plain((await said(0))!), plain(nice))
  assert.equal(await page.locator("#panel .interpreting").count(), 0)
  // It is also there below a suggestion that the learner reads from the field. A tap into the field does not interrupt the sentence.
  await page.waitForSelector(".suggestion .offer-take:not([disabled])")
  await page.locator(".suggestion .offer-take").click()
  await say(hello.lines[3].text)
  await page.waitForSelector("#draft-hint .interpreting")
  await field.click()
  await page.waitForFunction(() => document.querySelector("#draft-hint")?.textContent?.startsWith("Sende"))
  await field.press("Enter")
  await page.waitForSelector('[data-action="take-1"]')
  // The setting itself did not change. With it, the learner finishes the lesson without another tap in the normal view too.
  assert.equal(await page.evaluate(() => localStorage.getItem("volna:autoSend")), null)
  await setting(async () => {
    assert.equal(await page.locator("#auto-send").isChecked(), false)
    await page.locator("#auto-send").check()
  })
  await micOn(true)
  await say(hello.lines[5].text)
  await page.waitForSelector(".lesson-done")
  assert.equal(await page.locator('.reply[data-match="true"]').count(), 3)
  // Nothing listens after the last line, but the microphone stays on for the next view.
  assert.equal(await page.locator("#level").count(), 0)
  assert.equal(await headerMic(), "true")
  await click("mic")
  assert.equal(await headerMic(), "false")

  // Search, roles and names.
  // The level in the header counts for the whole app. The page opens a dialogue of that level.
  const level = page.locator("#app-level")
  await level.selectOption("B2")
  assert.equal(await page.locator("#heading-note").innerText(), lessonsAt("B2")[0].title)
  assert.equal(await score(), `0/${lessonsAt("B2").length}`)
  assert(!(await page.locator("#topic option").evaluateAll((all) => all.map((option) => (option as HTMLOptionElement).value))).includes("leisure"))
  await click("choose")
  assert.equal(await page.locator("#choices button:visible").count(), lessonsAt("B2").length)
  await page.locator("#choices button").last().click()
  await page.locator("#choose").waitFor({ state: "hidden" })
  assert.equal(await page.locator("#heading-note").innerText(), lessonsAt("B2").at(-1)!.title)
  await level.selectOption("A2")
  await click("choose")
  await page.locator("#topic").selectOption("leisure")
  // The search also knows the English text. Its file arrives after the start.
  await page.locator("#lesson-search").fill("piano")
  assert.equal(await page.locator("#choices button:visible").count(), 1)
  await page.locator("#lesson-search").fill("Klavier")
  assert.equal(await page.locator("#choices button:visible").count(), 1)
  await page.locator("#choices button:visible").click()
  assert((await page.locator("h1").innerText()).includes("Klavier"))
  // Right after a change Chrome can return an empty innerText for a text that is there and drawn.
  const role = async () => (await page.locator(".line .suggestion .speaker").textContent())?.trim()
  assert.equal(await role(), "Mama")
  assert.equal(await page.locator(".line .suggestion .message-name").innerText(), "Sprich genau nach")
  await setting(() => page.locator("#learner-gender").selectOption("m"))
  assert.equal(await role(), "Papa")
  assert((await saidText(page.locator(".line .phrasing strong").first()))?.startsWith("Пап, "))
  assert.equal(await page.locator(".line rt").first().innerText(), "Papa")
  await page.reload()
  await click("lessons")
  assert.equal(await role(), "Papa")
  await setting(() => page.locator("#learner-gender").selectOption("f"))
  await setting(() => page.locator("#learner-name").fill(" Alex <b> "))
  assert.equal(await page.locator(".line .suggestion .message-name").innerText(), "Sprich genau nach")
  await page.setViewportSize({ width: 390, height: 844 })
  await noOverflow()
  // Both lines of the title can be heard.
  await reads("За пианино", () => click("title-text"))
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
