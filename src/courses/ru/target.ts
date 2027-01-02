import type { Target } from "../types"
import { toWoman, byWoman } from "./gender"

const accent = "\u0301"
const word = /([а-яё]+(?:-[а-яё]+)*)/iu
const alphabet = "-абвгдеёжзийклмнопрстуфхцчшщъыьэюя"
const plain = (text: string) => text.normalize("NFC").replaceAll(accent, "").toLowerCase()
/** ё and е can have distinct meanings, but most people write е for both. */
const loose = (text: string) => plain(text).replaceAll("ё", "е")

/** Number words of the app, without ё. */
const numbers: Record<string, number> = {
  ноль: 0, один: 1, одна: 1, одну: 1, одной: 1, одному: 1, два: 2, две: 2, двух: 2, двум: 2, три: 3, трех: 3, трем: 3,
  четыре: 4, четырех: 4, четырем: 4, пять: 5, пяти: 5, шесть: 6, шести: 6, семь: 7, семи: 7, восемь: 8, восьми: 8,
  девять: 9, девяти: 9, десять: 10, десяти: 10, одиннадцать: 11, двенадцать: 12, тринадцать: 13, четырнадцать: 14,
  пятнадцать: 15, шестнадцать: 16, семнадцать: 17, восемнадцать: 18, девятнадцать: 19, двадцать: 20, двадцати: 20,
  тридцать: 30, тридцати: 30, сорок: 40, сорока: 40, пятьдесят: 50, пятидесяти: 50, шестьдесят: 60, шестидесяти: 60,
  семьдесят: 70, семидесяти: 70, восемьдесят: 80, восьмидесяти: 80, девяносто: 90, девяноста: 90, сто: 100, ста: 100,
  двести: 200, триста: 300, четыреста: 400, пятьсот: 500, шестьсот: 600, семьсот: 700, восемьсот: 800, девятьсот: 900,
  тысяча: 1000, тысячи: 1000, тысяч: 1000,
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

/** Words that sound the same share a key: a final б, в, г, д, ж or з turns voiceless, and ь is silent after ж and ш. */
const devoiced: Record<string, string> = { б: "п", в: "ф", г: "к", д: "т", ж: "ш", з: "с" }
const sound = (word: string) =>
  loose(word)
    .replace(/([жшчщ])ь$/, "$1")
    .replace(/(.)\1/g, "$1")
    .replace(/[бвгджз]$/, (c) => devoiced[c])
/** Vowels and consonants that recognizers and learners mix up fall together. */
const alike: Record<string, string> = { я: "а", о: "а", ю: "у", э: "е", ы: "и", щ: "ш", ч: "ш", ь: "", ъ: "" }

/** The names of the letters that no voice can read alone. */
const names: Record<string, string> = {
  б: "бэ", в: "вэ", г: "гэ", д: "дэ", ж: "жэ", з: "зэ", й: "и кра́ткое", к: "ка", л: "эль", м: "эм", н: "эн", п: "пэ", р: "эр", с: "эс", т: "тэ",
  ф: "эф", х: "ха", ц: "цэ", ч: "че", ш: "ша", щ: "ща", ъ: "твёрдый знак", ь: "мя́гкий знак",
}
/** `Ж`, `Ж ж` and `г, к, х` are letters, not words. So is a prefix like `в-`. */
function spelled(text: string) {
  const bare = text.toLowerCase().trim()
  // The voice stresses the ending -ее wrong when it stands alone.
  if (/^-?ее$/.test(bare)) return "е\u0301е"
  const letters = bare.split(/[\s,;/-]+/).filter(Boolean)
  if (!letters.length || !letters.every((letter) => /^[а-яё]$/.test(letter))) return text
  return [...new Set(letters)].map((letter) => names[letter] ?? letter).join(", ")
}
/** Names keep their capital when they do not start the sentence. */
const people = /^(?:Анн|Иван|Саш|Белов|Маш|Максим|Том|Ольг|Ол[яеию]|Лен[аыеу]|Дим[аыеу]|Москв|Росси|Германи|Берлин|Австри|Швейцари|Париж|Рим|Казан|Сибир)/

export const target: Target = {
  split: (text) => text.normalize("NFC").replaceAll(accent, "").split(word),
  knows: (text) => word.test(text),
  wordId: (surface) =>
    "word-" +
    Array.from(surface, (c) => {
      const index = alphabet.indexOf(c)
      if (index < 0) throw new Error("Unrecognized word character " + c)
      return index.toString(36)
    }).join(""),
  headword: (text) => text,
  plain,
  loose,
  inDigits,
  sound,
  rough: (word) => Array.from(sound(word), (c) => alike[c] ?? c).join(""),
  spelled,
  // A preposition right before an empty gap belongs to the missing word. Alone it would be read as a letter.
  beforeGap: (text) => text.replace(/(^|\s)[вксуо]\s*$/iu, "$1"),
  inside: (word) => (people.test(word) ? word : word.charAt(0).toLowerCase() + word.slice(1)),
  byWoman,
  toWoman,
}
