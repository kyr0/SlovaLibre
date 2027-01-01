import { persona } from "../levels"
import type { Chat } from "../types"

/** Any letter that is not Latin. */
const foreign = /(?=\p{L})\P{Script=Latin}/u

export const chat: Chat = {
  system: (tutor, _, level, scene) => persona(tutor.name, tutor, level, scene),
  fluent: true,
  examples: [],
  translate: {
    de: { instruction: "Übersetze Englisch ins Deutsche. Nur die Übersetzung.", example: ["I like tea.", "Ich mag Tee."], foreign },
  },
  greetings: [
    [/^(hi|hello|hallo|hey|hi there|hello there|good (?:morning|afternoon|evening|day)|привет|здравствуй|здравствуйте)$/u, "talk-greeting"],
    [/^((hi |hello |hey )?how are you(?: today)?|(?:i m |i am )?(?:fine|good) thank(?:s| you) and you)$/u, "talk-day"],
    [/^(thanks|thank you)( a lot| so much| very much)?$/u, "talk-welcome"],
  ],
  topics: [
    [/your name|как тебя зовут/u, "hello-l0"],
    [/how are you|how was your|как дела/u, "talk-day"],
    [/travel|путешеств/u, "talk-travel"],
    [/dinner|ужин/u, "talk-food"],
  ],
  again: "talk-again",
  answers: {
    whole: [
      [/^((hi|hello|yes|thanks|thank you|i'm|i am|very|doing|also|all) )*(good|fine|great|well|okay|ok)( thanks| thank you| too)? ((and|how about|what about) you|how are you)$/u, "reply-fine"],
      [/(^| )how (are you|are you doing|is it going|have you been)( today| doing)*$/u, "reply-good"],
    ],
    farewell: [[/^((well|okay|ok|so|all right) )*(bye|bye bye|goodbye|see you|see ya|talk to you (?:soon|later)|good night|take care)( |$)/u, "reply-bye"]],
    last: [
      [/^(thanks|thank you)( a lot| so much| very much)?$/u, "reply-welcome"],
      [/^(?!.*(?:not|n't)).*(?<!\p{L})help( |$)/u, "reply-thanks"],
    ],
    statement: ["reply-interesting", "reply-see", "reply-really"],
    question: "reply-undecided",
  },
  announcement: /here(?:'s| is) (?:an example|the answer|an answer|the translation)|answer to the question/iu,
  foreign: /[^ a-zàâçéèêñ\d!?.,—–'’‘"“”…$-]/iu,
  unreadable: foreign,
  learner: "a student from Moscow",
}
