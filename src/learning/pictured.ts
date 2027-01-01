import { LexicalSearch, whitespaceAnalyzer } from "defuss-lexicalsearch"
import { createLexicalOnlySearch } from "defuss-search/strategies"
import { course } from "../courses/chosen"
import { loadedTexts, meaning as meaningOf } from "../i18n"
import { picture, words, type Phrase } from "./content"
import { formsOf, loadDictionary, meaning } from "./dictionary"
import { target, tokens } from "./token"

const { analyzer, silent } = course.search
/** Cards of one word with a picture of their own. The lines of a dialogue share the one of their scene. */
export const pictured = words.filter((card) => !target.headword(card.text).includes(" ") && !silent.has(target.loose(target.headword(card.text))) && picture(card).startsWith("/pictures/"))
const byId = new Map(pictured.map((card) => [card.id, card]))

/**
 * The search index of the pictures. A card is found by its own form first, then by the other forms of its word from the
 * dictionary, such as людей for люди. The stem is a guess: "цена" and "ценят" share it. So it counts only if both mean the same
 * or the dictionary does not know the word.
 */
function build(withForms: boolean) {
  const index = new LexicalSearch({
    fields: { word: { analyzer: whitespaceAnalyzer, weight: 4 }, forms: { analyzer: whitespaceAnalyzer }, stem: { analyzer: { ...analyzer, id: course.language + "-all", stopWords: [] } } },
  })
  index.addAll(
    pictured.map(({ id, text }) => ({ id, fields: { word: target.loose(target.headword(text)), forms: withForms ? (formsOf(target.headword(text)) ?? []).join(" ") : "", stem: target.headword(text) } })),
  )
  const by = (...fields: string[]) => createLexicalOnlySearch(index, { lexical: { search: { fields } } })
  return { known: by("word", "forms"), guess: by("stem") }
}
const own = build(false)
let full: ReturnType<typeof build> | undefined

const find = async (search: typeof own.known, word: string, fits: (card: Phrase) => boolean = () => true) =>
  (await search.search(word, { limit: 10 })).map(({ id }) => byId.get(id)!).find(fits)
/** Whether the dictionary gives the word a meaning of the card. */
function agrees(word: string, card: Phrase) {
  const parts = (text = ""): string[] => text.toLowerCase().match(/\p{L}{3,}/gu) ?? []
  return loadedTexts().some((lang) => {
    const own = parts(meaningOf(card, lang))
    return parts(meaning(word, lang)).some((part) => own.includes(part))
  })
}
/** The cards whose pictures show the words of a text, from left to right. Two words with the same picture count once. */
export async function picturesFor(text: string): Promise<Phrase[]> {
  const found = new Map<string, Phrase>()
  for (const token of tokens(text)) {
    const word = target.loose(token)
    if (silent.has(word)) continue
    let card = await find(own.known, word)
    // Every word of a dialogue has a card. The dictionary is a download, so it waits for a word that has none.
    if (!card) {
      const loaded = await loadDictionary().then(() => true, () => false)
      if (loaded) full ??= build(true)
      card = await find((full ?? own).known, word)
      card ??= await find(own.guess, word, (card) => !formsOf(word) || agrees(word, card))
    }
    if (card && !found.has(picture(card))) found.set(picture(card), card)
  }
  return [...found.values()]
}
