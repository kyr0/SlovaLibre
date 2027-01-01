import { expect, test } from "bun:test"
import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { habits } from "../src/local/habits"
import { normalize as german } from "../src/local/kartoffel/normalize"

test("the English voice reads names and words at the end of a sentence", async () => {
  // The text rules of the voice itself, from the source of the library.
  const dir = await mkdtemp(join(tmpdir(), "voice-"))
  const rules = "./vendor/kitten/tiny/frontend/"
  try {
    const files = ["pystr.ts", "english/TtsNorm.ts", "english/Num2Words.ts"].map((file) => rules + file)
    expect(Bun.spawnSync(["tar", "xzf", "vendor/speech/source.tar.gz", "-C", dir, ...files]).exitCode).toBe(0)
    const { normalize } = (await import(join(dir, rules, "english/TtsNorm.ts"))) as { normalize(text: string): string }
    const spoken = (text: string) => normalize(habits.en!.say!(text))
    for (const text of ["Your dog is called Max.", "I'm Max. I live in Boston.", 'He said: "Ask Max."'.replace(":", ","), "Nice to meet you, Jan.", "Look at the Sun.", "I ate a fig.", "See you, hon.", "Max! Max, come here. Max?"]) expect(spoken(text)).toBe(text)
    expect(spoken("Max. 10 people, max. weight, 5 Jan. and Jan. 5")).toBe("maximum ten people, maximum weight, five January and January five")
    expect(spoken("Ask Mr. Smith on Mon.")).toBe("Ask Mister Smith on Monday")
  } finally {
    await rm(dir, { recursive: true })
  }
})
test("the German voice reads names at the end of a sentence", () => {
  for (const text of ["Das ist Amira. Ihr Hund heißt Max.", "Ich bin Max. Ich wohne in Boston.", 'Er sagt: "Ich bin Jan."']) expect(german(text)).toBe(text)
  expect(german("Max. 10 Personen, max. zwei Stunden, am 5. Jan. 2026")).toBe("maximal zehn Personen, maximal zwei Stunden, am fünften Januar zweitausendsechsundzwanzig")
})
