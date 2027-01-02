// GPL-3.0-only. Written anew after normalize.py of dizione (Apache-2.0), see vendor/kartoffel/NOTICE.txt.
import abbreviationTable from "../../../vendor/kartoffel/tables/abbreviations.txt" with { type: "text" }
import chatTable from "../../../vendor/kartoffel/tables/chat.txt" with { type: "text" }
import endingTable from "../../../vendor/kartoffel/tables/endings.txt" with { type: "text" }
import unitTable from "../../../vendor/kartoffel/tables/units.txt" with { type: "text" }
import { endingIn } from "../names"
import { cardinal, decimal, ordinal, whole, year } from "./numbers"
import { marks } from "./phones"
import { rows } from "./tables"

const months = "Januar Februar März April Mai Juni Juli August September Oktober November Dezember".split(" ")
const month = (name: string) => months.find((full) => full.toLowerCase().startsWith(name.toLowerCase().slice(0, 3)))!
const monthNames = [...months, "sept", ...months.map((name) => name.slice(0, 3))].join("|")

/** After these words an ordinal ends in -en: am dritten Mai. */
const dative = "am zum vom im beim seit ab den dem des einem einen eines".split(" ")
/** After these it ends in -e: der dritte Mai. Otherwise it ends in -er: dritter Mai. */
const weak = "der die das eine dieser diese dieses jeder jede jedes meine seine ihre".split(" ")
const datePre = "am|zum|vom|im|beim|seit|ab|den|dem|des|der|die|das"
const ordPre = [...dative, ...weak, "ein"].join("|")
function ending(before = "") {
  const word = before.trim().toLowerCase()
  return dative.includes(word) ? "en" : weak.includes(word) ? "e" : "er"
}

const quotes: Record<string, string> = {
  ...Object.fromEntries([..."‘’‚‛`´"].map((c) => [c, "'"])),
  ...Object.fromEntries([..."“”„‟«»"].map((c) => [c, '"'])),
  ...Object.fromEntries([..."–―"].map((c) => [c, "—"])),
  ...Object.fromEntries([..."[{"].map((c) => [c, "("])),
  ...Object.fromEntries([..."]}"].map((c) => [c, ")"])),
  "\u00ad": "",
}
const currencies: Record<string, string> = {
  "€": "Euro",
  EUR: "Euro",
  $: "Dollar",
  USD: "Dollar",
  "£": "Pfund",
  GBP: "Pfund",
  CHF: "Schweizer Franken",
  "¥": "Yen",
  JPY: "Yen",
}
const signs: Record<string, string> = {
  "&": "und",
  "+": "plus",
  "−": "minus",
  "=": "gleich",
  "%": "Prozent",
  "×": "mal",
  "÷": "geteilt durch",
  "±": "plus minus",
  "©": "Copyright",
  "§": "Paragraph",
  "°": "Grad",
  "≥": "größer gleich",
  "≤": "kleiner gleich",
  "≠": "ungleich",
  "≈": "ungefähr",
  "∞": "unendlich",
  "€": "Euro",
  $: "Dollar",
  "£": "Pfund",
  "@": "ät",
}
/** Read letter by letter, although some of them would also pass as words. */
const initialisms = new Set(
  `ARD ZDF NDR WDR SWR MDR BR HR RBB SR ORF SRF SPD CDU CSU FDP AFD BSW EU USA UN WHO EZB IWF BKA BND LKA BGH BGB
  STGB DSGVO GMBH AG KG OHG UG PKW LKW ICE DB ADAC IHK BIP MWST KI AI IT PC CPU GPU SSD HDD USB HDMI
  PDF URL HTTP HTTPS HTML CSS API SDK CLI LLM NLP TTS ASR GPS SMS MMS BIC NFC QR LED LCD OLED TV HD UHD DVD
  CD LP DJ VIP FAQ DIY DNA RNA HIV SCP RPG FPS NPC PVP CEO CTO CFO COO PR NRW DDR BRD NS SS SA RAF CIA FBI NSA`.split(/\s+/),
)
/** Acronyms pronounced as words in German rather than spelled letter by letter. */
const acronyms = new Set("UNO TÜV DEKRA DAX PIN TAN IBAN NASA ESA RAM".split(" "))

const chat = new Map(rows(chatTable).map(([word, meaning]) => [word, meaning.replace("*", "").toLowerCase()]))
const abbreviations = new Map(rows(abbreviationTable).map(([short, when, full]) => [short, { when, full }]))
const endings = new Map(rows(endingTable).map(([name, mode]) => [name, mode === "letters" ? [...name.toUpperCase()].join(" ") : name]))
const units = rows(unitTable).map(([short, one, many, exact]) => ({ short, one, many, exact: !!exact }))
const feminine = /^(Minute|Stunde|Sekunde|Millisekunde|Kilowattstunde)$/

const escaped = (text: string) => text.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")
const longestFirst = (list: string[]) => [...new Set(list)].sort((a, b) => b.length - a.length).map(escaped).join("|")

const letter = "[\\p{L}\\p{N}_]"
/**
 * Like a regular expression literal, but \b and \w know umlauts.
 * VERIFIED: For the \b of JavaScript the ü in "Süden" is a gap, so it finds the word "den" there. "Im Süden 3. Mai" would get the wrong ending.
 */
const pattern = (flags: string) => (source: TemplateStringsArray, ...values: string[]) =>
  new RegExp(
    String.raw(source, ...values)
      .replaceAll("\\b", `(?:(?<=${letter})(?!${letter})|(?<!${letter})(?=${letter}))`)
      .replaceAll("\\w", letter),
    flags + "u",
  )
const exact = pattern("g")
const any = pattern("gi")

/** 1.250 or 1250 */
const amount = String.raw`\d{1,3}(?:\.\d{3})+|\d+`
/** A group that did not take part in the match is undefined. */
type Groups = Record<string, string>
type Rule = [RegExp, string | ((groups: Groups, match: string) => string)]
const minus = (sign?: string) => (sign ? "minus " : "")
const measured = (g: Groups, one: string, many: string) =>
  minus(g.neg) +
  (g.frac ? `${decimal(g.num, g.frac)} ${many}` : `${whole(g.num, feminine.test(one) ? "eine" : "ein")} ${/^0*1$/.test(g.num) ? one : many}`)
const money = ({ num, cents = "", cur }: Groups) => {
  const small = +cents.padEnd(2, "0")
  return `${whole(num, "ein")} ${currencies[cur]}${small ? " " + cardinal(small) : ""}`
}
const clock = ({ h, m }: Groups, match: string) =>
  +h > 24 ? match : `${cardinal(+h, "ein")} Uhr${+m ? " " + cardinal(+m) : ""}`
const longUnits = longestFirst(units.map(({ short }) => short))

/** Applied one after the other. Later rules see the words that earlier ones have written. */
const rules: Rule[] = [
  [/<[^>]{1,40}>/g, " "],
  [/\.{3,}/g, "…"],
  [/\s*[-—]{2,}\s*/g, " — "],
  [/\s+-\s+/g, " — "],
  [any`\bz\.\s*B\.`, "zum Beispiel"],
  [any`\bd\.\s*h\.`, "das heißt"],
  [any`\bu\.\s*a\.`, "unter anderem"],
  [any`\bu\.\s*U\.`, "unter Umständen"],
  [any`\bu\.\s*v\.\s*m\.`, "und vieles mehr"],
  [any`\bi\.\s*d\.\s*R\.`, "in der Regel"],
  [any`\bm\.\s*E\.`, "meines Erachtens"],
  [any`\bo\.\s*ä\.`, "oder Ähnliches"],
  [any`\bv\.\s*Chr\.`, "vor Christus"],
  [any`\bn\.\s*Chr\.`, "nach Christus"],
  [any`\bChr\.`, "Christus"],
  [any`\bCo\.`, "Co"],
  // Web addresses
  [/https?:\/\/(?:www\.)?/gi, ""],
  [any`\bwww\.`, "w w w punkt "],
  [any`\b(?<host>[A-Za-zÄÖÜäöüß0-9_\-]+)\.(?<end>${longestFirst([...endings.keys()])})\b`, ({ host, end }) => `${host} punkt ${endings.get(end.toLowerCase())}`],
  // Dates
  [
    any`(?<pre>\b(?:${datePre})\s+)?(?<day>[1-3]?\d)\.(?<mon>[01]?\d)\.(?<year>\d{4})\b`,
    ({ pre = "", day, mon, year: y }, match) =>
      +day > 0 && +day < 32 && months[+mon - 1] ? `${pre}${ordinal(+day, ending(pre))} ${months[+mon - 1]} ${year(+y)}` : match,
  ],
  [
    any`(?<pre>\b(?:${datePre})\s+)?(?<day>[1-3]?\d)\.\s*(?<mon>${monthNames})\.?(?:\s+(?<year>(?:1\d|20)\d{2}))?\b`,
    ({ pre = "", day, mon, year: y }, match) =>
      +day > 0 && +day < 32 ? `${pre}${ordinal(+day, ending(pre))} ${month(mon)}${y ? " " + year(+y) : ""}` : match,
  ],
  // Times of day
  [exact`\b(?<h>[0-2]?\d)[:.](?<m>[0-5]\d)\s*Uhr\b`, clock],
  [exact`\b(?<h>[0-2]?\d):(?<m>[0-5]\d)\b`, clock],
  // Ranges before money, percentages, units and decimals so "10-15 °C" is not read as a negative number
  [any`(?<!\w|,)(?<a>\d{1,4})\s*[\-—]\s*(?=\d{1,4}(?:,\d+)?\s*(?:€|\$|£|¥|%|\b(?:EUR|USD|GBP|CHF|JPY)\b|${longUnits}(?![A-Za-zÄÖÜäöüß0-9\/])))`, ({ a }) => `${whole(a)} bis `],
  [exact`(?<!\w|,)(?<num>\d+),(?<frac>\d+)\s*[\-—]\s*(?=\d+(?:,\d+)?\b)`, ({ num, frac }) => `${decimal(num, frac)} bis `],
  [exact`(?<!\w|,)(?<a>\d{1,4})\s*[\-—]\s*(?=\d+,\d)`, ({ a }) => `${whole(a)} bis `],
  // Money
  [exact`(?<num>${amount})(?:,(?<cents>\d{1,2}))?\s*(?<cur>€|\$|£|¥|\b(?:EUR|USD|GBP|CHF|JPY)\b)`, money],
  [exact`(?<cur>€|\$|£|¥)\s*(?<num>${amount})(?:,(?<cents>\d{1,2}))?\b`, money],
  [/(?<!\d)1\/2(?!\d)/g, "ein halb"],
  [/(?<!\d)1\/3(?!\d)/g, "ein drittel"],
  [/(?<!\d)2\/3(?!\d)/g, "zwei drittel"],
  [/(?<!\d)1\/4(?!\d)/g, "ein viertel"],
  [/(?<!\d)3\/4(?!\d)/g, "drei viertel"],
  // Amounts with a unit
  [exact`(?<!\w)(?<neg>[-−])?(?<num>${amount})(?:,(?<frac>\d+))?\s*%`, (g) => measured(g, "Prozent", "Prozent")],
  [
    any`(?<!\w)(?<neg>[-−])?(?<num>${amount})(?:,(?<frac>\d+))?\s*(?<unit>${longUnits})(?![A-Za-zÄÖÜäöüß0-9\/])`,
    (g, match) => {
      const unit = units.find(({ short, exact }) => exact && short === g.unit) ?? units.find(({ short, exact }) => !exact && short === g.unit.toLowerCase())
      return unit ? measured(g, unit.one, unit.many) : match
    },
  ],
  // "Ihr Hund heißt Max." is no "maximal"; title/number abbreviations only expand in their matching context.
  [
    exact`\b(?!${endingIn("Max|Min|Jan")})(?<short>[A-Za-zÄÖÜäöüß]{2,5})\.(?=(?<after>\s+[A-Za-zÄÖÜäöüß0-9]|\s*[,;:!?\)]|$))`,
    ({ short, after }, match) => {
      if (short === short.toUpperCase() && initialisms.has(short)) return match
      const entry = abbreviations.get(short.toLowerCase())
      if (!entry) return match
      if (entry.when === "title" && !/^\s+[A-ZÄÖÜ]/.test(after)) return match
      if (entry.when === "number" && !/^\s+\d/.test(after)) return match
      return entry.full
    },
  ],
  // Ranges, ordinals and years. A comma may follow a range: "von 10-12, dann Pause".
  [exact`(?<!\w|,)(?<a>\d{1,4})\s*[\-—]\s*(?<b>\d{1,4})(?!\d|,\d)`, ({ a, b }) => `${near(a, 2099)} bis ${near(b, 2099)}`],
  [
    any`(?<pre>\b(?:${ordPre})\s+)?(?<num>\d{1,3})\.(?=\s+[A-Za-zÄÖÜäöüß])`,
    ({ pre = "", num }, match) => (+num ? pre + ordinal(+num, ending(pre)) : match),
  ],
  [
    any`\b(?<pre>Jahr|Jahre|Jahren|seit|bis|ab|um|zwischen|nach|vor|Ende|Anfang|Mitte)\s+(?<year>(?:1[1-9]|20)\d{2})\b`,
    (g) => `${g.pre} ${year(+g.year)}`,
  ],
  // Whatever is left of numbers and signs
  [exact`\b(?<num>\d{1,3}(?:\.\d{3})+)\b`, ({ num }) => whole(num)],
  [exact`(?<!\w)(?<neg>[-−])?(?<num>\d+),(?<frac>\d+)\b`, ({ neg, num, frac }) => minus(neg) + decimal(num, frac)],
  [exact`(?<!\w)(?<neg>[-−])?(?<num>\d+)\b`, ({ neg, num }) => minus(neg) + near(num, 1999)],
  [new RegExp(`(?<sign>[${Object.keys(signs).map(escaped).join("")}])`, "gu"), ({ sign }) => ` ${signs[sign]} `],
  [/\s+/g, " "],
]
/** Numbers from 1900 are read as years. */
function near(num: string, last: number) {
  return +num >= 1900 && +num <= last ? year(+num) : whole(num)
}

/** Write numbers, dates, abbreviations and signs as words. */
export function normalize(text: string) {
  let out = text.normalize("NFC").replace(/[‘’‚‛`´“”„‟«»–―[\]{}\u00ad]/g, (c) => quotes[c])
  for (const [from, to] of rules)
    out = typeof to === "string" ? out.replace(from, to) : out.replace(from, (match, ...rest) => to(rest.at(-1), match))
  return out.trim()
}

export type Word = { word: string; spelled?: boolean }
const item = new RegExp(`(?<word>\\p{L}+(?:['-]\\p{L}+)*)|(?<mark>[${marks.map(escaped).join("")}])`, "gu")

/** Turns a text into punctuation marks and lists of the words between them. */
export function reader(isWord: (word: string) => boolean) {
  function classify(word: string): Word[] {
    const small = word.toLowerCase()
    if (word.includes("-")) return isWord(small) ? [{ word: small }] : word.split("-").flatMap(classify)
    const meaning = chat.get(small)
    if (meaning) return [{ word: meaning, spelled: true }]
    const capitals = word.length > 1 && word === word.toUpperCase()
    const spelled =
      word.length === 1 ||
      (capitals && initialisms.has(word)) ||
      (!acronyms.has(word) && ((capitals && word.length < 6) || (word.length < 5 && !/[aeiouyäöü]/.test(small))) && !isWord(small))
    return [{ word: spelled ? small : word, spelled }]
  }
  return (text: string) => {
    const out: (string | Word[])[] = []
    for (const { groups } of normalize(text).matchAll(item)) {
      if (groups!.mark) out.push(groups!.mark)
      if (!groups!.word) continue
      const last = out.at(-1)
      const words = classify(groups!.word)
      if (Array.isArray(last)) last.push(...words)
      else out.push(words)
    }
    return out
  }
}
