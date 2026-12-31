import { strict as assert } from "node:assert"
import { run } from "./page"

// The scenery behind the page covers the window, and another one follows after a reload and after half a minute.
await run("backdrop", { size: { width: 1280, height: 800 }, microphone: false }, async ({ page, url }) => {
  await page.clock.install()
  await page.goto(url)
  const images = page.locator("#backdrop img")
  const name = () => images.last().getAttribute("src")
  await images.waitFor()
  for (const size of [{ width: 1280, height: 800 }, { width: 390, height: 844 }, { width: 2560, height: 1080 }]) {
    await page.setViewportSize(size)
    const shown = await images.evaluate((e) => ({ width: e.clientWidth, height: e.clientHeight, fit: getComputedStyle(e).objectFit, drawn: (e as HTMLImageElement).naturalWidth > 0 }))
    assert.deepEqual(shown, { ...size, fit: "cover", drawn: true })
  }
  const first = await name()
  await page.reload()
  await images.waitFor()
  const second = await name()
  assert.notEqual(second, first)

  await page.clock.fastForward(30_000)
  await images.nth(1).waitFor()
  const third = await name()
  assert.notEqual(third, second)
  // Both are there while one fades into the other. Then the old one is gone.
  assert.equal(await images.first().getAttribute("src"), second)
  await images.nth(1).waitFor({ state: "detached" })
  assert.deepEqual([await images.count(), await name()], [1, third])

  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.clock.fastForward(90_000)
  await page.waitForTimeout(300)
  assert.deepEqual([await images.count(), await name()], [1, third])
  return { sceneries: [first, second, third] }
})
