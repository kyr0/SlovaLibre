import type { Target } from "../types"

const word = /([a-zàâçéèêñ]+(?:[-'][a-zàâçéèêñ]+)*)/iu
const even = (text: string) => text.normalize("NFC").replaceAll("\u0301", "").replace(/[’‘]/g, "'")
const plain = (text: string) => even(text).toLowerCase()
/** "I'm" and "I am" count as the same, and recognizers write "$10" for "ten dollars". */
const loose = (text: string) =>
  plain(text)
    .replace(/\bcan't\b|\bcannot\b/g, "can not")
    .replace(/\bwon't\b/g, "will not")
    .replace(/\blet's\b/g, "let us")
    .replace(/n't\b/g, " not")
    .replace(/'m\b/g, " am")
    .replace(/'re\b/g, " are")
    .replace(/'ve\b/g, " have")
    .replace(/'ll\b/g, " will")
    .replace(/'d\b/g, " would")
    .replace(/\b(it|he|she|that|this|what|where|who|when|how|there|here|everything|name)'s\b/g, "$1 is")
    .replace(/\bokay\b/g, "ok")
    .replace(/\$(\d+(?:[.,]\d+)?)/g, "$1 dollars")

const values: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13,
  fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60,
  seventy: 70, eighty: 80, ninety: 90,
}
/** "two hundred and fifty dollars" becomes "250 dollars", but "seven thirty" stays two numbers. */
function inDigits(words: string[]) {
  const out: string[] = []
  let sum: number | undefined
  const close = () => {
    if (sum !== undefined) out.push(String(sum))
    sum = undefined
  }
  for (const [i, word] of words.entries()) {
    const value = values[word]
    if (word === "hundred" || word === "thousand") {
      const size = word === "hundred" ? 100 : 1000
      // "a hundred" has no number before it.
      if (sum === undefined && out.at(-1) === "a") out.pop()
      sum = word === "hundred" && sum !== undefined && sum >= 1000 ? sum - (sum % 1000) + (sum % 1000 || 1) * size : (sum ?? 1) * size
    } else if (value !== undefined) {
      const fits = sum !== undefined && (sum % 100 === 0 ? sum > 0 : sum % 10 === 0 && sum % 100 >= 20 && value < 10 && value > 0)
      if (!fits) close()
      sum = (sum ?? 0) + value
    } else if (word === "and" && sum !== undefined && sum % 100 === 0 && sum > 0 && values[words[i + 1]] !== undefined) continue
    else {
      close()
      out.push(word)
    }
  }
  close()
  return out
}

/** Words that sound the same and are spelled differently. The first one stands for its row. */
const same = new Map(
  `to too two|son sun|right write|see sea|meet meat|won one|for four|ate eight|no know|hear here|there their|by buy bye|our hour|week weak|would wood
  where wear|pair pear|flower flour|i eye|new knew|read red|blue blew|mail male|plane plain|road rode|sale sail|whole hole|be bee|tea tee|threw through`
    .split(/[|\n]/)
    .flatMap((row) => {
      const [first, ...others] = row.trim().split(" ")
      return others.map((word) => [word, first] as const)
    }),
)
const sound = (word: string) => {
  const text = loose(word)
  return (same.get(text) ?? text)
    .replace(/^kn/, "n")
    .replace(/^wr/, "r")
    .replace(/^wh/, "w")
    .replace(/ph/g, "f")
    .replace(/ck/g, "k")
    .replace(/igh/g, "i")
    .replace(/(.)\1/g, "$1")
}
const alike: Record<string, string> = { v: "w", z: "s", c: "k", y: "i", o: "a", u: "a", e: "i" }

const names: Record<string, string> = {
  a: "ay", b: "bee", c: "see", d: "dee", e: "ee", f: "eff", g: "gee", h: "aitch", i: "eye", j: "jay", k: "kay", l: "ell", m: "em", n: "en", o: "oh",
  p: "pee", q: "cue", r: "are", s: "ess", t: "tee", u: "you", v: "vee", w: "double you", x: "ex", y: "why", z: "zee",
}
/** `B`, `B b` and `b, d, g` are letters, not words. */
function spelled(text: string) {
  const letters = plain(text).trim().split(/[\s,;/-]+/).filter(Boolean)
  if (!letters.length || !letters.every((letter) => /^[a-z]$/.test(letter))) return text
  return [...new Set(letters)].map((letter) => names[letter]).join(", ")
}
/** Names, days and languages keep their capital when they do not start the sentence. */
const proper = /^(?:I(?:'\p{L}+)?|(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|January|February|March|April|May|June|July|August|September|October|November|December|English|Russian|German|American|British|French|Russia|Germany|America|England|London|Moscow|Berlin|Boston|Chicago|York|Anna|Ivan|Sasha|Belov|Belova|Mary|Max|Tom|Emma|Ben|Kate|Jack|Lisa|Alex|Mr|Mrs|Ms|TV|OK|ZIP)$/u

export const target: Target = {
  split: (text) => even(text).split(word),
  knows: (text) => word.test(text),
  wordId: (surface) => "word-" + plain(surface).replaceAll("'", "_"),
  headword: (text) => text,
  plain,
  loose,
  inDigits,
  sound,
  rough: (word) => Array.from(sound(word).replace(/th/g, "s").replace(/[sc]h/g, "s").replace(/e$/, ""), (c) => alike[c] ?? c).join(""),
  spelled,
  beforeGap: (text) => text,
  inside: (word) => (proper.test(even(word)) ? word : word.charAt(0).toLowerCase() + word.slice(1)),
  byWoman: (text) => text,
  toWoman: (text) => text,
}
