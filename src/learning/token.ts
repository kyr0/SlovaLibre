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

/** Number words of the app, without ё. */
const numbers: Record<string, number> = {
  ноль: 0, один: 1, одна: 1, одну: 1, два: 2, две: 2, три: 3, трем: 3, четыре: 4, пять: 5, пяти: 5, шесть: 6, шести: 6, семь: 7,
  восемь: 8, девять: 9, десять: 10, одиннадцать: 11, двенадцать: 12, тринадцать: 13, четырнадцать: 14, пятнадцать: 15, шестнадцать: 16,
  семнадцать: 17, восемнадцать: 18, девятнадцать: 19, двадцать: 20, тридцать: 30, сорок: 40, пятьдесят: 50, шестьдесят: 60, семьдесят: 70,
  восемьдесят: 80, девяносто: 90, сто: 100, двести: 200, триста: 300, пятьсот: 500, тысяча: 1000, тысячи: 1000, тысяч: 1000,
}
/** "две тысячи рублей" becomes "2000 рублей", but "три пять" stays two numbers. */
function inDigits(words: string[]) {
  const out: string[] = []
  let sum = 0
  const close = () => {
    if (sum) out.push(String(sum))
    sum = 0
  }
  for (const word of words) {
    const value = numbers[word]
    if (!value) {
      close()
      out.push(value === 0 ? "0" : word)
    } else if (value === 1000) sum = (sum || 1) * value
    else {
      // Ten takes no ones: "десять пять" is a time or two numbers.
      if (sum % 10 ** String(value).length || sum % 100 === 10) close()
      sum += value
    }
  }
  close()
  return out
}
const parts = (text: string): string[] =>
  text
    .normalize("NFC")
    .toLowerCase()
    .replaceAll("\u0301", "")
    .replaceAll("ё", "е")
    .match(/[\p{L}\d]+/gu) ?? []
/** The words of a spoken text with every number in digits, as recognizers write them. */
export const spokenForm = (text: string) => inDigits(parts(text))

/** Preserve word boundaries when comparing speech. Recognizers often omit ё and hyphens and write numbers as digits. */
export function speechMatches(transcript: string, ru: string, context?: string) {
  const norm = (text: string) => (/\d/.test(transcript) ? spokenForm(text) : parts(text)).join(" ")
  const heard = norm(transcript)
  return heard !== "" && (heard === norm(ru) || (context !== undefined && heard === norm(context)))
}
