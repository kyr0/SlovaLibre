// GPL-3.0-only. Written anew after morphology.py of dizione (Apache-2.0), see vendor/kartoffel/NOTICE.txt.
import { isVowel, parsePhones, type Phone } from "./phones"

type Known = (word: string) => Phone[] | undefined

/** Endings with their sounds. The first one that fits a known stem counts. */
const endings = `
schaften ʃ a f t ə n|schaft ʃ a f t|keiten k aɪ t ə n|heiten h aɪ t ə n|ungen ʊ ŋ ə n|innen ɪ n ə n
liche l ɪ ç ə|lichen l ɪ ç ə n|licher l ɪ ç ɐ|liches l ɪ ç ə s|lichem l ɪ ç ə m
ische ɪ ʃ ə|ischen ɪ ʃ ə n|ischer ɪ ʃ ɐ|isches ɪ ʃ ə s|keit k aɪ t|heit h aɪ t|lich l ɪ ç|isch ɪ ʃ
chen ç ə n|lein l aɪ n|bare b aː ʁ ə|baren b aː ʁ ə n|bar b aː ɐ|ung ʊ ŋ
ige ɪ ɡ ə|igen ɪ ɡ ə n|iger ɪ ɡ ɐ|iges ɪ ɡ ə s|ig ɪ ç|in ɪ n|ern ɐ n|en ə n|er ɐ|es ə s|em ə m
te t ə|ten t ə n|st s t|e ə|n n|s s|t t`
  .trim()
  .split(/[\n|]/)
  .map((entry) => {
    const [, ending, sounds] = entry.match(/^(\S+) (.+)$/)!
    return { ending, sounds: parsePhones(sounds) }
  })
/** Letters between the parts of a compound: Arbeit-s-amt. */
const links = ["", "s s", "es ə s", "n n", "en ə n", "er ɐ", "e ə"].map((entry) => {
  const [letters, ...sounds] = entry.split(" ")
  return { letters, sounds: sounds.length ? parsePhones(sounds.join(" ")) : [] }
})
/** A final b, d, g or s is voiceless, but sounds voiced before a vowel: Tag, Tage. */
const voiced: Record<string, [letter: string, sound: string]> = { p: ["b", "b"], t: ["d", "d"], k: ["g", "ɡ"], s: ["s", "z"] }

/** The same consonant on both sides of a seam is spoken once. */
function join(left: Phone[], right: Phone[]) {
  const last = left.at(-1)![0]
  return [...(last === right[0]?.[0] && !isVowel(last) ? left.slice(0, -1) : left), ...right]
}

/** Stress the first full vowel if nothing else is stressed. */
function stressed(phones: Phone[]) {
  if (phones.some(([, stress]) => stress === 1)) return phones
  const main = phones.findIndex(([sound]) => isVowel(sound) && !"əɐ".includes(sound))
  return phones.map(([sound, stress], i): Phone => [sound, i === main ? 1 : stress])
}
const secondary = (phones: Phone[]) => phones.map(([sound, stress]): Phone => [sound, stress && 2])

/** Two known parts of at least three letters. The second one may be a compound itself. The main stress is on the first. */
function compound(word: string, known: Known, nested = false): Phone[] | undefined {
  let best: Phone[] | undefined
  let top = 0
  for (let cut = 3; cut <= word.length - 3; cut++) {
    const first = known(word.slice(0, cut))
    if (!first) continue
    for (const { letters, sounds } of links) {
      const rest = word.slice(cut + letters.length)
      if (!word.startsWith(letters, cut) || rest.length < 3) continue
      const second = known(rest) ?? (!nested && rest.length > 6 ? compound(rest, known, true) : undefined)
      // Parts without a link come first, then parts of similar length, then the longer second part.
      const score = (letters ? 0 : 1e8) + Math.min(cut, rest.length) * 1e4 + rest.length
      if (!second || score <= top) continue
      top = score
      best = join(join(stressed(first), sounds), secondary(second))
    }
  }
  return best
}

function inflected(word: string, known: Known) {
  for (const { ending, sounds } of endings) {
    if (word.length < ending.length + 3 || !word.endsWith(ending)) continue
    const stem = word.slice(0, -ending.length)
    let base = known(stem)
    if (!base) {
      // The stem may have lost an e: Reise, Reisen.
      if (/^(s|n|t|st)$/.test(ending) || stem.endsWith("e")) continue
      base = known(stem + "e")
      if (!base) continue
      if (base.at(-1)![0] === "ə") base = base.slice(0, -1)
    }
    const [letter, sound] = voiced[base.at(-1)![0]] ?? []
    if (letter && isVowel(sounds[0][0]) && stem.endsWith(letter) && !stem.endsWith("ss")) base = [...base.slice(0, -1), [sound!, 0]]
    return join(base, sounds)
  }
}

/** Build a word that is not in the dictionary from words that are. */
export function derive(word: string, known: Known) {
  if (word.length < 4) return
  // Short words are more often an inflected form than a compound.
  if (word.length > 6) return compound(word, known) ?? inflected(word, known)
  return inflected(word, known) ?? compound(word, known)
}
