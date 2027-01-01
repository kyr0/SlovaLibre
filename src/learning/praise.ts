import { script } from "../courses/chosen"
import { teachers, type Teacher } from "./dialogue"
import type { Phrase } from "./scene"

/** What the teacher says after a right answer. */
export type Skill = "say" | "write"
export type Praise = Phrase & { skill?: Skill }

const praise = (names: string, skill?: Skill): Praise[] =>
  names.split(/\s+/).map((name) => {
    const id = "praise-" + name
    return { id, text: script.texts.get(id)!, mood: "happy", skill }
  })
export const praises: Praise[] = [
  ...praise(`great well-done correct super cool right wonderful exactly bravo class clever very-good magnificent marvellous keep-it-up just-so
    you-did-it wow talent go-on yes all-right perfect good next proud progress so-good`),
  ...praise("well-said pronunciation sounds-great clear understood speak-well", "say"),
  ...praise("well-written write-well spelled letters excellent-writing not-one", "write"),
]
/** So many other phrases come before one repeats. */
export const variety = 18

/** A random phrase that fits the exercise and is not among the last ones. `recent` starts with the newest ID. */
export function pickPraise(skill: Skill | undefined, recent: string[], random = Math.random) {
  const old = new Set(recent.slice(0, variety))
  const fitting = praises.filter((line) => (!line.skill || line.skill === skill) && !old.has(line.id))
  return fitting[Math.floor(random() * fitting.length)]
}
/** Both voices are recorded, so that the praise sounds at once and before a voice is downloaded. */
export const praiseClip = ({ id }: Praise, teacher: Teacher) => `voice/${teachers[teacher].files}/${id.replace("praise-", "")}.mp3`
