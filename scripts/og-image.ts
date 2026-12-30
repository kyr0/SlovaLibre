// The picture that chats and social networks show for a link to the app.
import { chromium } from "playwright-core"

const logo = await Bun.file("vendor/brand/SlovaLibre-Stacked-black.svg").text()
const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : { channel: "chrome" },
)
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(
  `<style>body { margin: 0; height: 100vh; display: grid; place-items: center; background: #fff } svg { height: 400px; width: auto }</style>${logo}`,
)
await page.screenshot({ path: "public/og.png" })
await browser.close()
