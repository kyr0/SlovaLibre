import { expect, test } from "bun:test"
import { loadTexts, meaning as cardMeaning } from "../src/i18n"
import { glossary } from "../src/learning/content"
import { meaning, readDictionary } from "../src/learning/dictionary"

await loadTexts("de")
const packed = await Bun.file("public/dictionary/words.dict").bytes()
const source = readDictionary(new TextDecoder().decode(Bun.gunzipSync(packed)))

test("inflected words without a card have a meaning in both languages", () => {
  for (const lang of ["en", "de"] as const)
    for (const line of [
      "Давай разыграем диалог «Где метро?». Начинай!",
      "Как прошёл твой день?",
      "Я хочу путешествовать.",
      "Вчера я купил новую машину и поехал к бабушке.",
      "Мне нравится играть на гитаре.",
      "Какое ваше любимое блюдо? Кому нужна наша помощь?",
    ])
      for (const part of glossary(line)) if (part.word) expect([part.text, (part.card && cardMeaning(part.card, lang)) ?? meaning(part.text, lang, source)]).not.toContain(undefined)
  expect(meaning("Начинай", "de", source)).toContain("anfangen")
  expect(meaning("бабушке", "en", source)).toContain("grandmother")
  expect(meaning("абракадабрище", "de", source)).toBeUndefined()
})
