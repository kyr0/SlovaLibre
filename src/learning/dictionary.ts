import type { Native } from "./content"

type Meaning = Record<Native, string>
const plain = (word: string) => word.normalize("NFC").replaceAll("\u0301", "").toLowerCase().replaceAll("ё", "е")

// Short words whose dictionary entries describe grammar instead of a meaning, or favour a rare one.
// A vocabulary card comes first, so a row only shows for forms without a card.
const everyday = new Map<string, Meaning>()
for (const row of `в во|in, to|in, nach
на|on, at|auf, an
с со|with, from|mit, von
к ко|to|zu
о об обо|about|über
у|at, by|bei
из|from, out of|aus
от|from|von
до|until, to|bis
за|behind, for|hinter, für
по|along, by|entlang, nach
для|for|für
и|and|und
а|and, but|und, aber
не|not|nicht
ни|neither, nor|weder, noch
ли|whether|ob
бы|would|würde
же|(emphasis)|doch, denn
меня мне мной|me|mich, mir
тебя тебе тобой|you|dich, dir
его|him, his|ihn, sein
него|him|ihn
ему нему|him|ihm
им ним|them, him|ihnen, ihm
ее нее|her|sie, ihr
ей ней|her|ihr
нас нам нами|us|uns
вас вам вами|you|euch, Sie
их них|them, their|sie, ihr
ими ними|them|ihnen
себя себе собой|oneself|sich
это|this, that|das
есть|there is, to eat|es gibt, essen
нет|no, there is no|nein, kein
день|day|Tag
дня|day|Tages
дней|days|Tage
лет|years|Jahre
лета|summer, years|Sommers, Jahre
лето|summer|Sommer
стал стала стали стало|became|wurde
дела|things, matters|Dinge, Sachen
прошел прошла прошло прошли|passed, went|verging, verlief
ваш ваше|your|Ihr
ваша ваши вашу|your|Ihre
вашего|your|Ihres
вашей ваших|your|Ihrer
вашем вашему вашим|your|Ihrem
наш наше|our|unser
наша наши нашу|our|unsere
нашего|our|unseres
нашей наших|our|unserer
нашем нашему нашим|our|unserem
вся всю|all, whole|ganze
будут|will, will be|werden
кого|whom|wen
кому|to whom|wem
чем чему|what|was
семью|family|Familie
раньше|earlier, before|früher
разыграем разыграть|act out|durchspielen
разыгрываем разыгрывать|act out|durchspielen`.split("\n")) {
  const [forms, en, de] = row.split("|")
  for (const form of forms.split(" ")) everyday.set(form, { en, de })
}

let forms: Map<string, string> | undefined
let loading: Promise<void> | undefined

/** One line per word: English, German and all its forms, separated by tabs. */
export function readDictionary(text: string) {
  const map = new Map<string, string>()
  for (const line of text.split("\n")) for (const form of line.slice(line.lastIndexOf("\t") + 1).split(" ")) map.set(form, line)
  return map
}
/** Load the dictionary once. A failed download is tried again on the next request. */
export function loadDictionary() {
  return (loading ??= (async () => {
    const response = await fetch(new URL("dictionary/words.dict", document.baseURI))
    if (!response.ok || !response.body) throw new Error("Dictionary unavailable")
    forms = readDictionary(await new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).text())
  })().catch((error) => {
    loading = undefined
    throw error
  }))
}
export const dictionaryReady = () => !!forms
/** All forms of a word, or undefined if the dictionary does not know it or is not loaded. */
export function formsOf(word: string, source = forms) {
  const line = source?.get(plain(word))
  return line?.slice(line.lastIndexOf("\t") + 1).split(" ")
}

/** The meaning of a word in any of its forms, or undefined if it is unknown. */
export function meaning(word: string, lang: Native, source = forms) {
  const key = plain(word)
  const known = everyday.get(key)?.[lang]
  if (known) return known
  const [en, de] = source?.get(key)?.split("\t") ?? []
  return (lang === "en" ? en : de) || undefined
}
