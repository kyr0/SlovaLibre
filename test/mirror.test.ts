import { expect, test } from "bun:test"
import { translators } from "../src/local/bergamot"
import { files } from "../src/local/kartoffel/files"
import { lidPack } from "../src/local/language"
import { chatModels, MODEL } from "../src/local/lfm"
import { mirrored, ownFile } from "../src/local/mirror"
import { SILERO } from "../src/voice/silero"

const repository = /^https:\/\/huggingface\.co\/kyr0\/slovalibre\/resolve\/[\da-f]{40}\//

test("every model comes from the repository of the app, in the folder of its author", () => {
  const addresses = [chatModels[0].weights, MODEL.runtime, lidPack.url, SILERO.url, ...Object.values(files).map(({ url }) => url), ...translators.ru!.urls]
  for (const address of addresses) {
    const copy = mirrored(address)
    expect(copy).toMatch(repository)
    expect(copy.replace(repository, "")).toBe(address.replace("https://huggingface.co/", "").replace(/resolve\/[\da-f]{40}\//, ""))
  }
})
test("a file without another origin gets the fixed revision", () => {
  const copy = mirrored(ownFile("avatars/ru/female.glb.br"))
  expect(copy).toMatch(repository)
  expect(copy.replace(repository, "")).toBe("avatars/ru/female.glb.br")
})
test("other addresses stay", () => {
  for (const address of ["http://localhost:4318/right", "https://huggingface.co/a/b/resolve/main/c.bin"]) expect(mirrored(address)).toBe(address)
})
