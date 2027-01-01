import type { Chat } from "../types"

const good = "(?:good|fine|great|very well|well|okay|ok|not bad|all right|alright|very good|pretty good|super)"
const lead = "(?:(?:oh|yes|yeah|thanks|thank you|i'm|i am|i m|it's|i feel|doing|all|so|also|really) )*"
const back = "(?:(?:and )?(?:you|how are you|how about you|what about you|yourself))"

/** Any letter that is not Latin. */
const foreign = /(?=\p{L})\P{Script=Latin}/u

export const chat: Chat = {
  // The model speaks the language of the course itself, so these rules stand in the same language as its instruction.
  levels: {
    A1: "Your friend has been learning English for three days. Write only one short sentence with easy words in the present tense.",
    A2: "Your friend has been learning English for two weeks. Write at most two short sentences with very easy words. Simple past and future are fine.",
    B1: "Your friend has been learning English for a month. Write at most two sentences and sometimes use harder words.",
    B2: "Your friend has been learning English for three months. Write lively and in detail, up to three sentences, with interesting words.",
  },
  system: ({ name, about }, _, level, scene) => `You are ${name}, ${about}. You are having a normal chat with a friend.${scene ? ` The scene is: ${scene}.` : ""} ${level} Answer in English.`,
  examples: [
    ["Do you like music?", "Yes, I like music. And you?"],
    ["I worked a lot today.", "I see! Was it hard?"],
    ["What do you drink?", "I drink tea."],
  ],
  translate: {
    de: { instruction: "Übersetze Englisch ins Deutsche. Nur die Übersetzung.", example: ["I like tea.", "Ich mag Tee."], foreign },
  },
  greetings: [
    [/^(hi|hello|hallo|hey|hi there|hello there|good (?:morning|afternoon|evening|day)|привет|здравствуй|здравствуйте)$/u, "talk-greeting"],
    [/^((hi |hello |hey )?how are you(?: today)?|(?:i m |i am )?(?:fine|good) thank(?:s| you) and you)$/u, "talk-day"],
    [/^(thanks|thank you)( a lot| so much| very much)?$/u, "talk-welcome"],
  ],
  asksHow: /how are you(?: today)?$/,
  feelings: [
    [new RegExp(`^${lead}${good}(?: thanks| thank you| too)? ${back}$`, "u"), "talk-day"],
    [new RegExp(`^${lead}${good}(?: thanks| thank you| too)?$`, "u"), "talk-glad"],
    [new RegExp(`^${lead}(?:not (?:so |very |too )?(?:good|well|great)|bad|so so|terrible)(?: ${back})?$`, "u"), "talk-sorry"],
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
