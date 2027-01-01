import { script } from "../courses/chosen"
import type { Lesson, Phrase } from "./scene"
import { target, tokens } from "./token"

type Said = { user: string; reply: string }
const phrase = (id: string): Phrase => ({ id, text: script.texts.get(id)!, mood: "happy" })
/** Free practice needs simpler sentences than some lessons. The tutor speaks first, then both take turns. */
export const rehearsals = [...script.texts.keys()].filter((id) => /-p\d$/.test(id)).map(phrase)
export const done = phrase("rehearsal-done")

export function rehearsal(lesson: Lesson): Lesson {
  const lines = rehearsals.filter((p) => p.id.startsWith(lesson.id + "-p"))
  return lines.length ? { ...lesson, lines } : lesson
}

/** Most words of a line are enough. Speech recognition and learners drop small ones and write е for ё. */
function resembles(said: string, line: Phrase) {
  const bare = (text: string) => tokens(target.loose(text))
  const heard = new Set(bare(said))
  const words = bare(line.text)
  return words.filter((w) => heard.has(w)).length / words.length >= 0.6
}

/** The scripted line that is still open, judging by the last scripted line that either side has said. */
function openLine(scene: Lesson, turns: Said[]): Phrase | undefined {
  const latest = (text: string, side: number) =>
    scene.lines.findLastIndex((line, i) => i % 2 === side && resembles(text, line))
  for (const turn of turns.toReversed()) {
    const reply = turn.user ? latest(turn.reply, 0) : 0
    if (reply >= 0) return scene.lines[reply + 1]
    const said = latest(turn.user, 1)
    if (said >= 0) return scene.lines[said + 2]
  }
  return undefined
}

/** What the learner could say next in the scene, as long as the tutor's last message belongs to it. */
export function nextLine(scene: Lesson, turns: Said[]): Phrase | undefined {
  const last = turns.at(-1)
  // The tutor opened the scene, or said a line word for word. Two lines of a scene can resemble each other.
  const exact = last && (last.user ? scene.lines.findLastIndex((line, i) => i % 2 === 0 && line.text === last.reply) : 0)
  const at = exact !== -1 ? exact : scene.lines.findLastIndex((line, i) => i % 2 === 0 && resembles(last!.reply, line))
  return at === undefined || at < 0 ? undefined : scene.lines[at + 1]
}

/** The tutor's scripted answer, if the learner stayed with the scene or returns to it. */
export function answerTo(scene: Lesson, turns: Said[], input: string): Phrase | undefined {
  const expected = openLine(scene, turns)
  if (!expected || !resembles(input, expected)) return undefined
  return scene.lines[scene.lines.indexOf(expected) + 1] ?? done
}
