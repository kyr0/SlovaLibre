import { expect, test } from "bun:test"
import { dictionary } from "../src/local/kartoffel/dictionary"
import { normalize, reader } from "../src/local/kartoffel/normalize"
import { cardinal, ordinal, whole, year } from "../src/local/kartoffel/numbers"
import { parts, type Unit } from "../src/local/kartoffel/parts"
import { parsePhones, settled } from "../src/local/kartoffel/phones"
import { rows } from "../src/local/kartoffel/tables"
import { derive } from "../src/local/kartoffel/words"

/** Written text and how it is spoken. */
function spoken(table: string) {
  for (const line of table.trim().split("\n")) {
    const [text, words] = line.split(" → ").map((part) => part.trim())
    expect([text, normalize(text)]).toEqual([text, words])
  }
}

test("numbers become German words", () => {
  const words: [number, string][] = [
    [0, "null"], [1, "eins"], [12, "zwölf"], [17, "siebzehn"], [20, "zwanzig"], [21, "einundzwanzig"], [99, "neunundneunzig"],
    [100, "einhundert"], [101, "einhunderteins"], [342, "dreihundertzweiundvierzig"], [1000, "eintausend"],
    [21000, "einundzwanzigtausend"], [101001, "einhunderteintausendeins"], [1_000_000, "eine Million"],
    [2_000_013, "zwei Millionen dreizehn"], [1_000_000_000, "eine Milliarde"], [21_000_000_001, "einundzwanzig Milliarden eins"],
  ]
  for (const [n, text] of words) expect(cardinal(n)).toBe(text)
  expect([cardinal(1, "ein"), cardinal(201, "eine")]).toEqual(["ein", "zweihunderteine"])
  expect(whole("007")).toBe("sieben")
  expect(whole("1234567890123")).toBe("eins zwei drei vier fünf sechs sieben acht neun null eins zwei drei")
  expect([1099, 1100, 1984, 1999, 2000, 2024].map(year)).toEqual([
    "eintausendneunundneunzig", "elfhundert", "neunzehnhundertvierundachtzig", "neunzehnhundertneunundneunzig", "zweitausend", "zweitausendvierundzwanzig",
  ])
  expect([1, 2, 3, 7, 8, 19, 20, 31, 100, 103, 120].map((n) => ordinal(n, "e"))).toEqual([
    "erste", "zweite", "dritte", "siebte", "achte", "neunzehnte", "zwanzigste", "einunddreißigste", "einhundertste", "einhundertdritte", "einhundertzwanzigste",
  ])
})

test("dates, times, money and measures are read out", () => {
  spoken(`
am 3.5.2024 → am dritten Mai zweitausendvierundzwanzig
15.03.1987 → fünfzehnter März neunzehnhundertsiebenundachtzig
31.13.2024 → einunddreißig.dreizehn.zweitausendvierundzwanzig
am 3. Mai → am dritten Mai
die 2. Okt. 2024 → die zweite Oktober zweitausendvierundzwanzig
1. Sept. kommt → erster September. kommt
am 35. Mai → am fünfunddreißigsten Mai
18:30 Uhr → achtzehn Uhr dreißig
8.05 Uhr → acht Uhr fünf
um 1:00 → um ein Uhr
12,50 € → zwölf Euro fünfzig
1.000 EUR → eintausend Euro
$ 1 → ein Dollar
£3,5 → drei Pfund fünfzig
7 CHF → sieben Schweizer Franken
50 % → fünfzig Prozent
-12,5 % → minus zwölf Komma fünf Prozent
1 km → ein Kilometer
50 km/h → fünfzig Kilometer pro Stunde
1 h → eine Stunde
2 h → zwei Stunden
1.000 h → eintausend Stunden
-3,5 °C → minus drei Komma fünf Grad Celsius
1/2 Liter, 3/4 → ein halb Liter, drei viertel
1/3 1/4 2/3 → ein drittel ein viertel zwei drittel`)
})

test("nothing is lost where the JavaScript port by Martin Rauscher drops or bends words", () => {
  spoken(`
25:30 Uhr → fünfundzwanzig:dreißig Uhr
5 L Milch → fünf L Milch
am 35. Mai 2023 → am fünfunddreißigsten Mai zweitausenddreiundzwanzig
im Süden 3. Mai → im Süden dritter Mai`)
})

test("other numbers, abbreviations and signs are read out", () => {
  spoken(`
10-20 → zehn bis zwanzig
1990–2005 → neunzehnhundertneunzig bis zweitausendfünf
der 3. Tag → der dritte Tag
ein 100. Mal → ein einhundertster Mal
0. Stock → null. Stock
im Jahr 1848 → im Jahr achtzehnhundertachtundvierzig
1984 Leute, 2024 Leute → neunzehnhundertvierundachtzig Leute, zweitausendvierundzwanzig Leute
1.234.567 → eine Million zweihundertvierunddreißigtausendfünfhundertsiebenundsechzig
3,14 → drei Komma vierzehn
-0,05 → minus null Komma null fünf
2,125 → zwei Komma eins zwei fünf
-7 → minus sieben
z.B. d. h. u.a. u. U. u.v.m. i.d.R. m. E. o.ä. → zum Beispiel das heißt unter anderem unter Umständen und vieles mehr in der Regel meines Erachtens oder Ähnliches
50 v. Chr. und 20 n. Chr. → fünfzig vor Christus und zwanzig nach Christus
Meier & Co. → Meier und Co
Dr. Müller, Nr. 5 usw. → Doktor Müller, Nummer fünf und so weiter
Das ist ungefähr. Gut. → Das ist ungefähr. Gut.
https://www.volna.de → volna punkt D E
www.test.info → w w w punkt test punkt info
2 + 2 = 4 → zwei plus zwei gleich vier
≥ @ → größer gleich ät
„Ja“ – [nein] ... → "Ja" — (nein) …
a -- b <lacht> c → a — b c
10-15 °C → zehn bis fünfzehn Grad Celsius
10-20 % → zehn bis zwanzig Prozent
10-20 € → zehn bis zwanzig Euro
1,5-2,5 Millionen → eins Komma fünf bis zwei Komma fünf Millionen
1,5-2 Liter, 1-1,5 Stunden → eins Komma fünf bis zwei Liter, eins bis eins Komma fünf Stunden
Von 10-12, dann Pause. → Von zehn bis zwölf, dann Pause.
Die Jahre 2020-2024, danach nicht. → Die Jahre zweitausendzwanzig bis zweitausendvierundzwanzig, danach nicht.
−5 °C → minus fünf Grad Celsius
10 − 4 = 6 → zehn minus vier gleich sechs
Heute ist der 3.5.2024 → Heute ist der dritte Mai zweitausendvierundzwanzig
beim 1. Versuch → beim ersten Versuch
mein 1. Tag → mein erster Tag
Wir fahren ans Kap. → Wir fahren ans Kap.
Das Auto hat ABS. → Das Auto hat ABS.
Das läuft im HR. → Das läuft im HR.`)
})

test("words are told apart from letters that are spelled", () => {
  const read = reader((word) => ["ob", "hut", "e-mail", "pst", "berlin"].includes(word))
  const show = (text: string) =>
    read(text).map((clause) => (typeof clause === "string" ? clause : clause.map(({ word, spelled }) => (spelled ? word.split("").join(".") : word)).join(" ")))
  expect(show("Ob USA, XYZ? HUT! BERLIN")).toEqual(["Ob u.s.a", ",", "x.y.z", "?", "HUT", "!", "BERLIN"])
  expect(show("E-Mail KI-Modell hbf pst x lol")).toEqual(["e-mail k.i Modell h.b.f pst x l.o.l"])
  expect(show("UNO TÜV DEKRA DAX PIN TAN IBAN NASA ESA RAM")).toEqual(["UNO TÜV DEKRA DAX PIN TAN IBAN NASA ESA RAM"])
  // An apostrophe within a word is no mark.
  expect(show("geht's 'so' 😀")).toEqual(["geht's", "'", "so", "'"])
})

test("the dictionary finds the first, the last and no other word", () => {
  for (const text of ["ab\tA\nbc\tB\ncd\tC\n", "ab\tA\nbc\tB\ncd\tC"]) {
    const find = dictionary(text)
    expect(["ab", "bc", "cd", "a", "b", "bcd", "zz", ""].map(find)).toEqual(["A", "B", "C", undefined, undefined, undefined, undefined, undefined])
  }
  expect(dictionary("")("ab")).toBeUndefined()
  expect(rows("# note\n\n a  b c\t d \n")).toEqual([["a", "b c", "d"]])
})

test("sounds are checked, and a word keeps one main stress", () => {
  expect(parsePhones("ʃ ˈaː ˌɔɪ")).toEqual([["ʃ", 0], ["aː", 1], ["ɔɪ", 2]])
  expect(() => parsePhones("k ä")).toThrow("Unknown German sound: ä")
  expect(settled(parsePhones("ˈa ˌɛ ˈɪ"))).toEqual([["a", 1], ["ɛ", 2], ["ɪ", 2]])
})

test("unknown words are built from known ones", () => {
  const words: Record<string, string> = {
    tag: "t ˈaː k", hund: "h ˈʊ n t", haus: "h ˈaʊ s", berg: "b ˈɛ ʁ k", lob: "l ˈoː p", reise: "ʁ ˈaɪ z ə", tasche: "t ˈa ʃ ə", schiff: "ʃ ˈɪ f",
    fahrt: "f ˈaː ɐ t", arbeit: "ˈa ʁ b aɪ t", amt: "ˈa m t", nuss: "n ˈʊ s", der: "d eː ɐ", kürze: "k ˈʏ ʁ ts ə", ohr: "ˈoː ɐ", ein: "aɪ n",
  }
  const known = (word: string) => (Object.hasOwn(words, word) ? parsePhones(words[word]) : undefined)
  const say = (word: string) => derive(word, known)?.map(([sound, stress]) => ["", "ˈ", "ˌ"][stress] + sound).join(" ")
  const table: Record<string, string | undefined> = {
    // Endings: b, d, g and s get their voice back before a vowel, ss does not.
    tage: "t ˈaː ɡ ə", hunde: "h ˈʊ n d ə", lobes: "l ˈoː b ə s", hauses: "h ˈaʊ z ə s", nussig: "n ˈʊ s ɪ ç", tags: "t ˈaː k s", bergt: "b ˈɛ ʁ k t",
    reisen: "ʁ ˈaɪ z ə n", taschig: "t ˈa ʃ ɪ ç", kürzlich: "k ˈʏ ʁ ts l ɪ ç", schiffs: "ʃ ˈɪ f s",
    // Compounds: the main stress is on the first part, a doubled consonant is spoken once, links stay audible.
    hundehaus: "h ˈʊ n t ə h ˌaʊ s", schifffahrt: "ʃ ˈɪ f ˌaː ɐ t", arbeitsamt: "ˈa ʁ b aɪ t s ˌa m t", arbeitsamtshaus: "ˈa ʁ b aɪ t s ˌa m t s h ˌaʊ s",
    einohr: "ˈaɪ n ˌoː ɐ", derhund: "d ˈeː ɐ h ˌʊ n t",
    // Too short, or no part is known.
    abc: undefined, xyzzyx: undefined, tagxyz: undefined, xyzende: undefined, quarzen: undefined, xyzee: undefined,
  }
  expect(Object.fromEntries(Object.keys(table).map((word) => [word, say(word)]))).toEqual(table)
})

test("text is divided at sentence ends, or at pauses if a sentence is too long", () => {
  const word = parsePhones("a a a a")
  const cut = (text: string, limit?: number) =>
    parts([...text].map((c): Unit => (c === "w" ? word : c)), limit).map(({ symbols }) => symbols.slice(1, -1).join("").replaceAll("aaaa", "w").replaceAll("<sp>", ""))
  expect(cut("")).toEqual([])
  expect(cut("?!…")).toEqual([])
  expect(cut("ww.w!")).toEqual(["ww.w!"])
  // Repeated and closing marks stay with their sentence. The model reads the same mark only once in a row.
  expect(cut('w..!"w.', 11)).toEqual(['w.!"', "w."])
  // Marks without words go to the next sentence, or nowhere at the end.
  expect(cut("…w.w.?", 9)).toEqual(["…w.", "w.?"])
  expect(cut("w.\"?w", 9)).toEqual(["w.\"?", "w"])
  // 10 words take 51 tokens. The comma after the eighth unit is better than the limit, one after the second is not.
  expect(cut("wwwwwww,wwwwwwwwww", 60)).toEqual(["wwwwwww,", "wwwwwwwwww"])
  expect(cut("w,wwwwwwwwwwwwww", 60)).toEqual(["w,wwwwwwwwww", "wwww"])
  // Even a single word above the limit is kept.
  expect(cut("ww", 3)).toEqual(["w", "w"])
})
