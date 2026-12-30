// GPL-3.0-only. Written anew after symbols.py and convert.py of dizione (Apache-2.0), see vendor/kartoffel/NOTICE.txt.

/** A German sound with its stress: 0 none, 1 main, 2 secondary. */
export type Phone = readonly [sound: string, stress: number]

const consonants = "p b t d k ɡ f v s z ʃ ʒ ç x h pf ts tʃ dʒ m n ŋ l ʁ j w".split(" ")
const vowels = "a ɛ ɪ ɔ ʊ ʏ œ aː eː ɛː iː oː uː yː øː e i o u y ø ə ɐ aɪ aʊ ɔɪ ɑ̃ ɛ̃ ɔ̃ œ̃".split(" ")
export const marks = [...",.?!;:\"'()—…"]
/** The place of a symbol in this list is its token in the voice model. */
export const symbols = ["<pad>", "<bos>", "<eos>", "<sp>", "<unk>", ...marks, ...consonants, ...vowels]

const sounds = new Set([...consonants, ...vowels])
const vowelSet = new Set(vowels)
export const isVowel = (sound: string) => vowelSet.has(sound)

/** "ʃ t ʁ ˈaː s ə" becomes five sounds, the third one stressed. */
export const parsePhones = (text: string): Phone[] =>
  text.split(" ").map((unit) => {
    const stress = "ˈˌ".indexOf(unit[0]) + 1
    const sound = stress ? unit.slice(1) : unit
    if (!sounds.has(sound)) throw new Error("Unknown German sound: " + unit)
    return [sound, stress]
  })

/** A word has one main stress. Further ones become secondary. */
export function settled(phones: readonly Phone[]) {
  const main = phones.findIndex(([, stress]) => stress === 1)
  return phones.map(([sound, stress], i): Phone => [sound, stress === 1 && i !== main ? 2 : stress])
}
