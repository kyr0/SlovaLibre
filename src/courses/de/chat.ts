import type { Chat } from "../types"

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

export const chat: Chat = {
  levels: {
    A1: "Er lernt erst seit drei Tagen Deutsch. Schreib nur einen kurzen Satz mit einfachen Wörtern in der Gegenwart.",
    A2: "Er lernt seit zwei Wochen Deutsch. Schreib höchstens zwei kurze Sätze mit ganz einfachen Wörtern. Einfache Vergangenheit und Zukunft sind erlaubt.",
    B1: "Er lernt seit einem Monat Deutsch. Schreib höchstens zwei Sätze und nimm manchmal etwas schwerere Wörter.",
    B2: "Er lernt seit drei Monaten Deutsch. Schreib lebendig und ausführlich, bis zu drei Sätze, mit interessanten Wörtern.",
  },
  system: ({ name }, gender, level, scene) =>
    `Du bist ${name}, ${gender === "f" ? "eine Freundin" : "ein Freund"} aus Berlin. Antworte nur auf Deutsch und sag du. ${level}${scene ? ` Szene: ${scene}.` : ""}`,
  examples: [
    ["Magst du Musik?", "Ja, ich mag Musik. Und du?"],
    ["Ich arbeite heute viel.", "Oh je! Ist es schwer?"],
    ["Was trinkst du?", "Ich trinke Tee."],
  ],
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
