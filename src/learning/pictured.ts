import { LexicalSearch, whitespaceAnalyzer } from "defuss-lexicalsearch"
import ru from "defuss-lexicalsearch/ru"
import { createLexicalOnlySearch } from "defuss-search/strategies"
import { picture, words, type Phrase } from "./content"
import { formsOf, loadDictionary, meaning } from "./dictionary"
import { tokens } from "./token"

/** ё and е are the same letter here, as in the dictionary. */
const plain = (word: string) => word.toLowerCase().replaceAll("ё", "е")
/** Words such as и, в or не. Their pictures would hide the ones that tell something. The stop list also holds words that do. */
const telling = "человек жизнь сегодня сейчас потом всегда никогда хорошо лучше больше много один два три можно нельзя сказать сказал сказала".split(" ")
const small = new Set([...(ru.stopWords ?? []).map(plain).filter((word) => !telling.includes(word)), "это", "эта", "эти", "этому", "всей"])
/** Cards of one word with a picture of their own. The lines of a dialogue share the one of their scene. */
export const pictured = words.filter((card) => !card.ru.includes(" ") && !small.has(plain(card.ru)) && picture(card).startsWith("/pictures/"))
const byId = new Map(pictured.map((card) => [card.id, card]))

/**
 * The search index of the pictures. A card is found by its own form first, then by the other forms of its word from the
 * dictionary, such as людей for люди. The stem is a guess: "цена" and "ценят" share it. So it counts only if both mean the same
 * or the dictionary does not know the word.
 */
function build(withForms: boolean) {
  const index = new LexicalSearch({
    fields: { word: { analyzer: whitespaceAnalyzer, weight: 4 }, forms: { analyzer: whitespaceAnalyzer }, stem: { analyzer: { ...ru, id: "ru-all", stopWords: [] } } },
  })
  index.addAll(
    pictured.map(({ id, ru }) => ({ id, fields: { word: plain(ru), forms: withForms ? (formsOf(ru) ?? []).join(" ") : "", stem: ru } })),
  )
  const by = (...fields: string[]) => createLexicalOnlySearch(index, { lexical: { search: { fields } } })
  return { known: by("word", "forms"), guess: by("stem") }
}
const own = build(false)
let full: ReturnType<typeof build> | undefined

const find = async (search: typeof own.known, word: string, fits: (card: Phrase) => boolean = () => true) =>
  (await search.search(word, { limit: 10 })).map(({ id }) => byId.get(id)!).find(fits)
/** Whether the dictionary gives the word a meaning of the card, in English or German. */
function agrees(word: string, card: Phrase) {
  const parts = (text = ""): string[] => text.toLowerCase().match(/\p{L}{3,}/gu) ?? []
  return (["en", "de"] as const).some((lang) => {
    const own = parts(card[lang])
    return parts(meaning(word, lang)).some((part) => own.includes(part))
  })
}
/** The cards whose pictures show the words of a Russian text, from left to right. Two words with the same picture count once. */
export async function picturesFor(text: string): Promise<Phrase[]> {
  const found = new Map<string, Phrase>()
  for (const token of tokens(text)) {
    const word = plain(token)
    if (small.has(word)) continue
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
