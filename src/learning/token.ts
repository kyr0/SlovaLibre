/** Keep hyphenated forms intact. ё and е can have distinct lexical meanings. */
export function tokens(text: string) {
  return (
    text
      .normalize("NFC")
      .replaceAll("\u0301", "")
      .toLowerCase()
      .match(/[а-яё]+(?:-[а-яё]+)*/gu) ?? []
  )
}
/** Stable ASCII storage keys independent of lesson order or dialogue edits. */
export function wordId(surface: string) {
  const alphabet = "-абвгдеёжзийклмнопрстуфхцчшщъыьэюя"
  return (
    "word-" +
    Array.from(surface, (c) => {
      const index = alphabet.indexOf(c)
      if (index < 0) throw new Error("Unrecognized word character " + c)
      return index.toString(36)
    }).join("")
  )
}

/** Number words of the dialogues, without ё. */
const numbers: Record<string, number> = {
  один: 1, одна: 1, одну: 1, два: 2, две: 2, три: 3, трем: 3, четыре: 4, пять: 5, пяти: 5, шести: 6, семь: 7, девять: 9,
  десять: 10, двадцать: 20, тридцать: 30, двести: 200, пятьсот: 500, тысяча: 1000, тысячи: 1000,
}
/** "две тысячи рублей" becomes "2000 рублей". */
function inDigits(words: string[]) {
  const out: string[] = []
  let sum = 0
  const close = () => sum && out.push(String(sum))
  for (const word of words) {
    const value = numbers[word]
    if (value) sum = value === 1000 ? (sum || 1) * value : sum + value
    else {
      close()
      sum = 0
      out.push(word)
    }
  }
  close()
  return out
}

/** Preserve word boundaries when comparing speech. Recognizers often omit ё and hyphens and write numbers as digits. */
export function speechMatches(transcript: string, ru: string, context?: string) {
  const words = (text: string): string[] =>
    text
      .normalize("NFC")
      .toLowerCase()
      .replaceAll("\u0301", "")
      .replaceAll("ё", "е")
      .match(/[\p{L}\d]+/gu) ?? []
  const digits = /\d/.test(transcript)
  const norm = (text: string) => (digits ? inDigits(words(text)) : words(text)).join(" ")
  const heard = norm(transcript)
  return heard !== "" && (heard === norm(ru) || (context !== undefined && heard === norm(context)))
}
