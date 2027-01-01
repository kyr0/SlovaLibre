import { expect, test } from "bun:test"
import { fileStore } from "../src/local/files"

test("a model file counts only with the right size and checksum", async () => {
  const right = new TextEncoder().encode("weights")
  const server = Bun.serve({
    port: 0,
    fetch: (request) => {
      const { pathname } = new URL(request.url)
      if (pathname === "/missing") return new Response("", { status: 404 })
      return new Response(pathname === "/right" ? right : pathname === "/long" ? "weights and more" : "changed")
    },
  })
  const sha256 = new Bun.CryptoHasher("sha256").update(right).digest("hex")
  const store = (path: string) => fileStore("test", "Model", { weights: { url: new URL(path, server.url).href, bytes: right.length, sha256 } })
  try {
    const seen: number[][] = []
    expect((await store("/right").load((...part) => seen.push(part))).weights).toEqual(right)
    expect(seen.at(-1)).toEqual([right.length, right.length])
    expect(store("/right").bytes).toBe(right.length)
    await expect(store("/changed").load(() => {})).rejects.toThrow("Model: checksum mismatch")
    await expect(store("/long").load(() => {})).rejects.toThrow("Model: file too large")
    await expect(store("/missing").load(() => {})).rejects.toThrow("Model unavailable (HTTP 404)")
    await expect(store("/right").load(() => {}, AbortSignal.abort())).rejects.toThrow()
  } finally {
    await server.stop(true)
  }
})
