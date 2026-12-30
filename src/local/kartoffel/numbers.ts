// GPL-3.0-only. Written anew after normalize.py of dizione (Apache-2.0), see vendor/kartoffel/NOTICE.txt.

const small =
  "null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn".split(" ")
const tens = "zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig".split(" ")
/** Size, wording for exactly one, wording for more, and what comes before the rest. */
const scales = [
  [1e9, "eine Milliarde", " Milliarden", " "],
  [1e6, "eine Million", " Millionen", " "],
  [1000, "eintausend", "tausend", ""],
  [100, "einhundert", "hundert", ""],
] as const

/** A whole number below 10^12 in words. `one` is the form of a final 1: eins, ein Euro, eine Minute. */
export function cardinal(n: number, one = "eins"): string {
  for (const [size, single, many, gap] of scales) {
    if (n < size) continue
    const count = Math.floor(n / size)
    const head = count === 1 ? single : cardinal(count, "ein") + many
    return n % size ? head + gap + cardinal(n % size, one) : head
  }
  if (n === 1) return one
  if (n < 20) return small[n]
  return (n % 10 ? cardinal(n % 10, "ein") + "und" : "") + tens[Math.floor(n / 10) - 2]
}

export const digits = (text: string) => [...text].map((digit) => small[+digit]).join(" ")

/** Digits of any length. Beyond the milliards they are read one by one. */
export function whole(text: string, one?: string) {
  const plain = text.replaceAll(".", "").replace(/^0+(?=\d)/, "")
  return plain.length > 12 ? digits(plain) : cardinal(+plain, one)
}

/** 3,14 is "drei Komma vierzehn", 3,05 and 3,141 are read digit by digit. */
export const decimal = (int: string, fraction: string) =>
  whole(int) + " Komma " + (/^[1-9]\d?$/.test(fraction) ? cardinal(+fraction) : digits(fraction))

/** 1984 is "neunzehnhundertvierundachtzig", 2024 is a normal number. */
export function year(n: number) {
  if (n < 1100 || n > 1999) return cardinal(n)
  return cardinal(Math.floor(n / 100)) + "hundert" + (n % 100 ? cardinal(n % 100) : "")
}

const irregular: Record<number, string> = { 1: "erst", 3: "dritt", 7: "siebt", 8: "acht" }

/** 3 and "en" give "dritten". For whole numbers from 1. */
export function ordinal(n: number, ending: string) {
  const last = n % 100
  const head = n > 100 && last ? cardinal(n - last) : ""
  const rest = head ? last : n
  return head + (irregular[rest] ?? cardinal(rest) + (rest < 20 ? "t" : "st")) + ending
}
