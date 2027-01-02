import type { Level } from "../../learning/level"
import type { Idioms } from "../../learning/idioms"
import type { Chat } from "../types"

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
    .replace(/(?<!\p{L})([Ww]ie) gehts(?!\p{L})/gu, "$1 geht’s")
    // In such a clause the last verb changes: "was Sie wissen wollen", but not "Möchten Sie Kaffee haben?".
    .replace(/(?<=(?<!\p{L})(?:[Dd]ass|[Ww](?:as|enn|ie|o|ann|arum|eil|er|en|em|omit|oran|orüber|ährend)|[Oo]b|[Bb]evor|[Nn]achdem|[Ff]alls|[Dd]amit|[Aa]ls|[Ss]obald) )Sie (\p{L}+) (haben|sind|werden|wollen|können|müssen|dürfen|sollen|möchten|würden)(?!\p{L})/gu, (_, word: string, verb: string) => `du ${word} ${withDu(verb)}`)
    .replace(/(?<!\p{L})(?!(?:[Ww](?:enn|ann|en|egen)|[Dd](?:enn?|ann)|[Ss](?:chon|ondern)|[Nn](?:un|eben)|[Kk]ann|[Mm]an|[Bb]in|[Aa]n|[Ii]n|[Vv]on|[Gg]egen|[Zz]wischen) )(\p{L}+n|[Ss]ind) Sie(?!\p{L})/gu, (_, verb: string) => withDu(verb) + " du")
    .replace(/(?<=(?<!\p{L})(?:kann|will|möchte|darf|soll|muss|werde|würde|konnte|wollte|sollte|musste|durfte) )Sie(?= \p{Ll}+n(?!\p{L}))/gu, "dich")
    .replace(/(?<![.!?] |^)Sie (\p{Ll}+n|sind)(?!\p{L})/gu, (_, verb: string) => "du " + withDu(verb))
    .replace(/(?<!\p{L})Ihnen(?!\p{L})/gu, "dir")
    .replace(/(?<![.!?] |^)Ihr(e[nmrs]?)?(?= \p{Lu})/gu, "dein$1")
    .replace(/^Ihr(e[nmrs]?)?(?= \p{Lu})/gu, "Dein$1")

/** Any letter that is not Latin. */
const foreign = /(?=\p{L})\P{Script=Latin}/u

const write: Record<Level, string> = {
  A1: "einen kurzen Satz mit sehr einfachen Wörtern",
  A2: "ein oder zwei kurze Sätze mit einfachen Wörtern",
  B1: "zwei kurze Sätze wie in einer Textnachricht",
  B2: "zwei oder drei Sätze wie in einer Textnachricht",
}

const idioms: Idioms = {
  well: "Und dir?",
  day: "Und bei dir?",
  hello: "Wie geht es dir?",
  you: "Und du?",
  mind: "Woran denkst du gerade?",
  welcome: "Gern geschehen!",
  glad: "Das freut mich!",
  met: "Freut mich!",
  metToo: "Freut mich auch!",
}

export const chat: Chat = {
  system: ({ name }, gender, level, scene) =>
    `Dein Name ist ${name}. Du bist ${gender === "f" ? "Lehrerin und wohnst in Berlin" : "ein junger Mann und wohnst in München"}. Wir sind Freunde und schreiben uns. Sag „ich“ über dich und „du“ zu mir. Beantworte meine Fragen und frag nach dem, was ich erzähle.${scene ? ` Die Szene ist: ${scene}.` : ""} Schreib ${write[level]}.`,
  // VERIFIED: With this exchange in front the model answered 77 of 80 openings such as "Wie geht's?", and 64 with "Hallo! Lass uns reden!" alone.
  // With "Hallo! Wie geht's?" it was all 80, but then a quarter of all answers was odd German such as "Wie geht's auch?". Here it is 6%.
  examples: [["Wie geht es dir heute?", "Mir geht es gut, danke. Ich habe Zeit. Lass uns reden!"]],
  hello: /^\s*(?:Hallo|Hi|Hey|Guten (?:Morgen|Tag|Abend))(?:,? \p{Lu}\p{L}+)?(?:[!.,]+\s*|$)/u,
  fluent: true,
  translate: {
    en: { instruction: "Translate German to English. Output only the translation.", example: ["Ich mag Tee.", "I like tea."], foreign },
  },
  greetings: [
    [/^(hi|hello|hallo|hey|guten (?:tag|morgen|abend)|moin|servus|привет|здравствуй|здравствуйте)$/u, "talk-greeting"],
    [/^((hallo )?wie geht(?: e)?s(?: dir)?|danke gut und dir|gut danke und dir)$/u, "talk-day"],
    [/^(vielen |danke )?(dank|danke)( dir| schön| sehr)?$/u, "talk-welcome"],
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
  friendly: { hint: "My dear friend, ", lead: /^Mein(?:e)? liebe[rs]? Freund(?:in)?[,!.]?\s*/iu, informal, idioms },
}
