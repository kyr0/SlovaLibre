import type { Level } from "../learning/level"
import type { Tutor } from "./types"

/** What a level means for the chat model when it writes English. */
const write: Record<Level, string> = {
  A1: "one short sentence with very easy words",
  A2: "one or two short sentences with easy words",
  B1: "two short sentences, as in a text message",
  B2: "two or three sentences, as in a text message to a friend",
}
/**
 * All that the model hears before the chat itself, in English.
 * VERIFIED: No order may stand beside the messages of the learner. An earlier version had sample dialogues, a hidden "Ask me about it."
 * after each statement and the order to end with a question. With them "How was your day?" got the answer "Your day was good".
 * Of some forty wordings this one did best with questions about "I" and "you" and with statements together. Without "Say I" some tutors
 * spoke about themselves by name ("Masha is tired."). Without the sentence about questions they repeated what the learner had said.
 */
export const persona = (name: string, { about }: Tutor, level: Level, scene?: string) =>
  `Your name is ${name}. You are ${about}. You are chatting with your friend. Say "I" about yourself and "you" about your friend. Answer questions, and ask about what your friend tells you.${scene ? ` The scene is: ${scene}.` : ""} Write ${write[level]}.`
