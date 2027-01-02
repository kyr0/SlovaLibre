import { $ } from "bun"
import { expect, test } from "bun:test"

// Notes for agents use these words as tags. Public pages state the facts without them.
test("no public page carries the tags of the agent notes", async () => {
  const pages = (await $`git ls-files -co --exclude-standard ${"*.md"}`.text()).trim().split("\n")
  expect(pages).toContain("ARCH.md")
  const found: string[] = []
  for (const page of pages) {
    if (page === "AGENTS.md" || page.startsWith(".vae/") || !(await Bun.file(page).exists())) continue
    const lines = (await Bun.file(page).text()).split("\n")
    for (const [i, line] of lines.entries()) if (/\b(?:VERIFIED|HYPOTHESIS|UNKNOWN)\b/.test(line)) found.push(`${page}:${i + 1}`)
  }
  expect(found).toEqual([])
})
