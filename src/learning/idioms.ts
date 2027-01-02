/** Everyday English that a translator takes word by word: "How about you?" became "Wie wäre es mit dir?". A course says it in its own words. */
const whole = {
  welcome: /^you(?:'re| are) (?:very |so )?welcome$/,
  glad: /^(?:that(?:'s| is) |it(?:'s| is) )?(?:so |really )?(?:good|great|nice|wonderful|lovely|awesome) to hear(?: that)?$/,
  met: /^(?:it(?:'s| is) )?(?:so )?(?:nice|great|good) to meet you$/,
  metToo: /^(?:it(?:'s| is) )?(?:so )?(?:nice|great|good) to meet you,? too$/,
  mind: /^(?:so,? )?what(?:'s| is) on your mind$/,
}
/** "How about you?" depends on the sentence before it. */
const back = /^(?:(?:so|and),? )?(?:how about|what about|and) you$/
const before = {
  /** After "I'm doing well", with the case of "Mir geht es gut". */
  well: /\bi(?:'m| am) (?:(?:not|also|really|pretty|very|just|still|already|always) )?(?:doing |feeling )?(?:well|fine|good|great|okay|ok)(?=$|[,]| (?:too|and|thanks|thank)\b)/,
  /** After a greeting alone. */
  hello: /^(?:hi|hey|hello|good (?:morning|afternoon|evening))\b(?:,? \w+)?$/,
  day: /\bmy (?:\w+ )?(?:day|morning|evening|weekend)\b/,
}
/** `you` stands after everything else. */
export type Idioms = Record<keyof typeof whole | keyof typeof before | "you", string>

const plain = (sentence: string) => sentence.toLowerCase().replaceAll("’", "'").replace(/[.!?\s]+$/, "").trim()

/** The same in words that a translator gets right: "I'm good" became "Ich bin gut", and "thanks for asking" a formal "dass Sie gefragt haben". */
const simpler = (text: string) =>
  text
    .replace(/\bI(['’]m| am) (?:(also) |((?:really|pretty) )|(?:just ))?(?:good|fine|great|well)(?=[,.!?]|$| too\b| and\b| thanks\b)/g, (_, am: string, also?: string, deg = "") => `I${am} ${also ? "also " : ""}doing ${deg}well`)
    .replace(/\b(thanks|thank you) for asking\b/gi, "$1")
    .replace(/(^|[.!?] )You know, (\p{L})/gu, (_, start: string, first: string) => start + first.toUpperCase())

/** Parts of an English text in their order: `text` is for the translator, `own` is ready. */
export function spoken(english: string, idioms: Idioms): ({ text: string } | { own: string })[] {
  const parts: ({ text: string } | { own: string })[] = []
  let last = ""
  for (const sentence of english.match(/(?:[^.!?]|[.](?=\d))+[.!?]*\s*/g) ?? [english]) {
    const said = plain(sentence)
    const key = back.test(said)
      ? ((Object.keys(before) as (keyof typeof before)[]).find((key) => before[key].test(last)) ?? "you")
      : (Object.keys(whole) as (keyof typeof whole)[]).find((key) => whole[key].test(said))
    last = said
    const end = parts.at(-1)
    if (key) parts.push({ own: idioms[key] })
    // Neighbors stay together, because the translator needs them to tell what a sentence is about.
    else if (end && "text" in end) end.text += sentence
    else parts.push({ text: sentence })
  }
  return parts.map((part) => ("text" in part ? { text: simpler(part.text).trim() } : part))
}
/** The translator now and then drops the last sign and starts a later sentence with a small letter. */
export const tidy = (translation: string, english: string) => {
  const sign = /[.!?]$/.exec(english.trim())?.[0] ?? ""
  return (/[.!?…]$/.test(translation.trim()) ? translation.trim() : translation.trim() + sign).replace(/(^|[.!?]\s+)(\p{Ll})/gu, (_, start: string, first: string) => start + first.toUpperCase())
}
