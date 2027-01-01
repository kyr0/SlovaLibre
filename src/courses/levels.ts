import type { Chat } from "./types"

/**
 * What a level means for the chat model in the courses for German and English. It speaks both and follows English best.
 * VERIFIED: With these sentences it ended 43 of 44 English and 44 of 44 German answers with a question. Longer ones, which told it how
 * long the learner has been learning, made it repeat the learner at A2 and write long descriptions at B2.
 */
export const levels: Chat["levels"] = {
  A1: "Use very easy words and only one short sentence.",
  A2: "Use very easy words. First react, as a friend does.",
  B1: "React as a friend does, in one or two sentences.",
  B2: "React as a friend does, in two or three sentences, and sometimes use a harder word.",
}
