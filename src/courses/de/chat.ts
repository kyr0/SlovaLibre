import { levels } from "../levels"
import type { Chat, Exchange } from "../types"

const good = "(?:gut|sehr gut|super|prima|toll|ganz gut|bestens|alles gut|alles klar|alles bestens|nicht schlecht|okay|ok)"
const lead = "(?:(?:na|ja|danke|mir geht es|mir geht's|es geht mir|mir|also|auch|heute) )*"
const back = "(?:und (?:dir|du|wie geht es dir|wie geht's dir|bei dir|ihnen|selbst))"

/** Verbs that change more than their ending after "du". */
const irregular: Record<string, string> = {
  haben: "hast", sind: "bist", werden: "wirst", wissen: "weißt", müssen: "musst", dürfen: "darfst", können: "kannst", wollen: "willst", mögen: "magst",
  essen: "isst", lesen: "liest", sprechen: "sprichst", sehen: "siehst", nehmen: "nimmst", geben: "gibst", helfen: "hilfst", treffen: "triffst",
  fahren: "fährst", schlafen: "schläfst", tragen: "trägst", laufen: "läufst", lassen: "lässt", halten: "hältst", fallen: "fällst", vergessen: "vergisst",
  tun: "tust", wären: "wärst", hätten: "hättest", würden: "würdest", möchten: "möchtest", könnten: "könntest", waren: "warst", hatten: "hattest",
}
const withDu = (verb: string) => {
  const low = verb.toLowerCase()
  const stem = low.replace(/e?n$/, "")
  const form = irregular[low] ?? (/[sßzx]$/.test(stem) ? stem + "t" : /(?:[dt]|[^aeiouäöülrh][mn])$/.test(stem) ? stem + "est" : /el$|er$/.test(low.slice(0, -1)) ? low.slice(0, -1) + "st" : stem + "st")
  return verb[0] === low[0] ? form : form[0].toUpperCase() + form.slice(1)
}
/** "Sie" may remain, although friends say "du". It only follows or precedes a verb in short sentences like these. */
export const informal = (text: string) =>
  text
    .replace(/(\p{L}+n|[Ss]ind) Sie(?!\p{L})/gu, (_, verb: string) => withDu(verb) + " du")
    .replace(/(?<![.!?] |^)Sie (\p{Ll}+n|sind)(?!\p{L})/gu, (_, verb: string) => "du " + withDu(verb))
    .replace(/(?<!\p{L})Ihnen(?!\p{L})/gu, "dir")
    .replace(/(?<![.!?] |^)Ihr(e[nmrs]?)?(?= \p{Lu})/gu, "dein$1")
    .replace(/^Ihr(e[nmrs]?)?(?= \p{Lu})/gu, "Dein$1")

/** Any letter that is not Latin. */
const foreign = /(?=\p{L})\P{Script=Latin}/u

/** A beginner hears short answers. Only A1 needs these: at B1 they made the answers shorter, and 5 of 11 lost their question. */
const answers: Exchange[] = [
  ["Was trinkst du?", "Ich trinke Tee, und du?"],
  ["Hast du ein Auto?", "Nein, und du?"],
  ["Was machst du jetzt?", "Ich lese ein Buch, und du?"],
  ["Wo ist deine Katze?", "Sie ist zu Hause, und deine?"],
]
const questions: Exchange[] = [
  ["Ich mag Suppe.", "Lecker, welche Suppe magst du?"],
  ["Ich wohne in Rom.", "Schön, ist Rom groß?"],
  ["Mir ist kalt.", "Oh nein, wo bist du?"],
  ["Ich lerne Englisch.", "Gut, ist Englisch schwer?"],
  ["Ich habe eine Schwester.", "Toll, wie alt ist sie?"],
  ["Ich habe viel gearbeitet.", "Oh, bist du jetzt müde?"],
  ["Ich habe eine Katze.", "Schön, ist die Katze groß?"],
]
/** Without a greeting before it, the model greets in every answer and repeats the learner. */
const start: Exchange = ["Hallo, wie geht's?", "Gut, danke! Was machst du heute?"]

export const chat: Chat = {
  levels,
  system: ({ name, about }, _, level, scene) => `You are ${name}, ${about}. You are having a normal chat with a friend.${scene ? ` The scene is: ${scene}.` : ""} ${level} Answer in German, then always end with a new question.`,
  examples: (asked, level) => [...(level === "A1" ? (asked ? answers : questions) : []), start],
  fluent: true,
  translate: {
    en: { instruction: "Translate German to English. Output only the translation.", example: ["Ich mag Tee.", "I like tea."], foreign },
  },
  greetings: [
    [/^(hi|hello|hallo|hey|guten (?:tag|morgen|abend)|moin|servus|привет|здравствуй|здравствуйте)$/u, "talk-greeting"],
    [/^((hallo )?wie geht(?: e)?s(?: dir)?|danke gut und dir|gut danke und dir)$/u, "talk-day"],
    [/^(vielen |danke )?(dank|danke)( dir| schön| sehr)?$/u, "talk-welcome"],
  ],
  asksHow: /wie geht(?: e)?s(?: dir)?$/,
  feelings: [
    [new RegExp(`^${lead}${good}(?: danke)? ${back}$`, "u"), "talk-day"],
    [new RegExp(`^${lead}${good}(?: danke)?$`, "u"), "talk-glad"],
    [new RegExp(`^${lead}(?:nicht so gut|nicht gut|schlecht|geht so|so lala|es geht)(?: ${back})?$`, "u"), "talk-sorry"],
  ],
  topics: [
    [/wie (heißt|heisst) du|dein name|your name|как тебя зовут/u, "hello-l0"],
    [/wie geht|wie war dein|how are you|как дела/u, "talk-day"],
    [/reis(e|en)|travel|путешеств/u, "talk-travel"],
    [/abendessen|dinner|ужин/u, "talk-food"],
  ],
  again: "talk-again",
  answers: {
    whole: [
      [/^((hallo|ja|danke|mir geht(?: e)?s|sehr|auch|es geht mir) )*(gut|super|prima|toll|bestens)( danke)? und (dir|du|wie geht(?: e)?s dir|bei dir|ihnen)$/u, "reply-fine"],
      [/(^| )wie geht(?:'s| es| s)?( dir| ihnen| euch)?( heute| denn| so)*$/u, "reply-good"],
    ],
    farewell: [[/^((na|gut|okay|also|dann) )*(tschüss|ciao|bis (?:bald|dann|morgen|später|gleich)|auf wiedersehen|wir sehen uns|gute nacht|mach's gut)( |$)/u, "reply-bye"]],
    last: [
      [/^(vielen |danke )?(dank|danke)( dir| schön| sehr| ihnen)?$/u, "reply-welcome"],
      [/^(?!.*(?:nicht|kein)).*(?<!\p{L})(helfe|helfen|hilfe)( |$)/u, "reply-thanks"],
    ],
    statement: ["reply-interesting", "reply-see", "reply-really"],
    question: "reply-undecided",
  },
  announcement: /hier ist (?:ein beispiel|eine antwort|die antwort|die übersetzung)|antwort auf die frage/iu,
  foreign: /[^ a-zäöüßàâçéèê\d!?.,—–«»'’‘"„“”…-]/iu,
  unreadable: foreign,
  friendly: { hint: "My dear friend, ", lead: /^Mein(?:e)? liebe[rs]? Freund(?:in)?[,!.]?\s*/iu, informal },
  learner: "a student from Moscow",
}
