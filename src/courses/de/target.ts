import type { Target } from "../types"

const word = /([a-zäöüßàâçéèêñ]+(?:[-'][a-zäöüßàâçéèêñ]+)*)/iu
const even = (text: string) => text.normalize("NFC").replaceAll("\u0301", "").replace(/[’‘]/g, "'")
const plain = (text: string) => even(text).toLowerCase()
/** "geht's" is "geht es", and recognizers write "10 €" for "zehn Euro". */
const loose = (text: string) => plain(text).replaceAll("ß", "ss").replace(/(\p{L})'s(?!\p{L})/gu, "$1 es").replace(/\s*€/g, " euro")
const article = /^(?:der|die|das) (?=\p{Lu}[^ ]*$)/u

const ones: Record<string, number> = {
  null: 0, ein: 1, eins: 1, eine: 1, einen: 1, einem: 1, einer: 1, zwei: 2, zwo: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9,
  zehn: 10, elf: 11, zwölf: 12, dreizehn: 13, vierzehn: 14, fünfzehn: 15, sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19,
  zwanzig: 20, dreissig: 30, vierzig: 40, fünfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90,
}
/** "zweihundertfünfundzwanzig" is one word. */
function valueOf(word: string): number | undefined {
  if (Object.hasOwn(ones, word)) return ones[word]
  for (const [name, size] of [["tausend", 1000], ["hundert", 100]] as const) {
    const at = word.indexOf(name)
    if (at < 0) continue
    const before = at ? valueOf(word.slice(0, at)) : 1
    const rest = word.slice(at + name.length).replace(/^und/, "")
    const after = rest ? valueOf(rest) : 0
    return before && after !== undefined ? before * size + after : undefined
  }
  const [, unit, ten] = /^(.+?)und(.+zig|dreissig)$/.exec(word) ?? []
  const [low, high] = [ones[unit], ones[ten]]
  return low && high ? low + high : undefined
}
function inDigits(words: string[]) {
  const said = words.map((word) => String(valueOf(word) ?? word))
  // "sieben Uhr dreißig" and "7:30 Uhr" are the same time.
  return said.map((word, i) =>
    word === "uhr" && /^\d+$/.test(said[i - 1] ?? "") && /^\d+$/.test(said[i + 1] ?? "") ? said[i + 1] : said[i - 1] === "uhr" && /^\d+$/.test(word) && /^\d+$/.test(said[i - 2] ?? "") ? "uhr" : word,
  )
}

/** Words that sound the same have the same result: "Rad" and "Rat", "seht" and "set". */
const sound = (word: string) =>
  loose(word)
    .replace(/sch/g, "ʃ")
    .replace(/ph/g, "f")
    .replace(/th|dt/g, "t")
    .replace(/ck/g, "k")
    .replace(/tz/g, "z")
    .replace(/(?:ai|ay|ey)/g, "ei")
    .replace(/äu/g, "eu")
    .replace(/ie|ih|y/g, "i")
    .replace(/([aeiouäöü])h/g, "$1")
    .replace(/(.)\1/g, "$1")
    .replace(/^v/, "f")
    .replace(/[bdg]$/, (c) => ({ b: "p", d: "t", g: "k" })[c]!)
const alike: Record<string, string> = { ä: "e", ö: "e", ü: "i", w: "f", v: "f", z: "s", ʃ: "s", c: "k" }

const names: Record<string, string> = {
  b: "be", c: "ze", d: "de", f: "ef", g: "ge", h: "ha", j: "jot", k: "ka", l: "el", m: "em", n: "en", p: "pe", q: "ku", r: "er", s: "es", t: "te",
  v: "fau", w: "we", x: "iks", y: "üpsilon", z: "zett", ß: "eszett",
}
/** `B`, `B b` and `b, d, g` are letters, not words. */
function spelled(text: string) {
  const letters = plain(text).trim().split(/[\s,;/-]+/).filter(Boolean)
  if (!letters.length || !letters.every((letter) => /^[a-zäöüß]$/.test(letter))) return text
  return [...new Set(letters)].map((letter) => names[letter] ?? letter).join(", ")
}

export const target: Target = {
  split: (text) => even(text).split(word),
  knows: (text) => word.test(text),
  wordId: (surface) => "word-" + plain(surface),
  headword: (text) => text.replace(article, ""),
  plain,
  loose,
  inDigits,
  sound,
  rough: (word) => Array.from(sound(word), (c) => alike[c] ?? c).join("").replace(/s?ch/g, "s"),
  spelled,
  beforeGap: (text) => text,
  // The course knows from its cards which words are nouns, see index.ts.
  inside: (word) => word,
  // VERIFIED: The translator made "Ich bin Lehrer in Boston" of "I'm a teacher in Boston".
  byWoman: (text) => text.replace(/(?<!\p{L})(ich bin )(?:(ein) )?Lehrer(?!\p{L})/giu, (_, am: string, a?: string) => am + (a ? "eine " : "") + "Lehrerin"),
  toWoman: (text) => text,
}
