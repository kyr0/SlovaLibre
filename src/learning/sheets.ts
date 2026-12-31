import { sound, type Word } from "./alphabet"
import { spokenForm, tokens, wordId } from "./token"

/** A row: the sign in the first column, the Russian text with its accents, English, German. ">" starts a group with its rule. */
const tables = {
  numbers: `
> The numbers from 0 to 10 come first. | Zuerst die Zahlen von 0 bis 10.
0 | ноль | zero | null
1 | оди́н | one | eins
2 | два | two | zwei
3 | три | three | drei
4 | четы́ре | four | vier
5 | пять | five | fünf
6 | шесть | six | sechs
7 | семь | seven | sieben
8 | во́семь | eight | acht
9 | де́вять | nine | neun
10 | де́сять | ten | zehn
> 11 to 19 all end in -надцать. | 11 bis 19 enden alle auf -надцать.
11 | оди́ннадцать | eleven | elf
12 | двена́дцать | twelve | zwölf
13 | трина́дцать | thirteen | dreizehn
14 | четы́рнадцать | fourteen | vierzehn
15 | пятна́дцать | fifteen | fünfzehn
16 | шестна́дцать | sixteen | sechzehn
17 | семна́дцать | seventeen | siebzehn
18 | восемна́дцать | eighteen | achtzehn
19 | девятна́дцать | nineteen | neunzehn
> Tens come first, then ones: 25 is двадцать пять. | Erst der Zehner, dann der Einer: 25 ist двадцать пять.
20 | два́дцать | twenty | zwanzig
25 | два́дцать пять | twenty-five | fünfundzwanzig
30 | три́дцать | thirty | dreißig
40 | со́рок | forty | vierzig
50 | пятьдеся́т | fifty | fünfzig
60 | шестьдеся́т | sixty | sechzig
70 | се́мьдесят | seventy | siebzig
80 | во́семьдесят | eighty | achtzig
90 | девяно́сто | ninety | neunzig
100 | сто | hundred | hundert
1000 | ты́сяча | thousand | tausend
`,
  clock: `
> How to ask for the time. | So fragst du nach der Uhrzeit.
? | Кото́рый час? | What time is it? | Wie spät ist es?
> The hour changes its ending: час after 1, часа after 2 to 4, часов from 5 to 20. | Das Wort für „Uhr“ ändert die Endung: час bei 1, часа bei 2 bis 4, часов bei 5 bis 20.
1:00 | час | one o’clock | ein Uhr
2:00 | два часа́ | two o’clock | zwei Uhr
5:00 | пять часо́в | five o’clock | fünf Uhr
10:00 | де́сять часо́в | ten o’clock | zehn Uhr
12:00 | двена́дцать часо́в | twelve o’clock | zwölf Uhr
> Just say the minutes after the hour. | Die Minuten sagst du einfach nach der Stunde.
5:15 | пять пятна́дцать | five fifteen | fünf Uhr fünfzehn
7:30 | семь три́дцать | seven thirty | sieben Uhr dreißig
8:45 | во́семь со́рок пять | eight forty-five | acht Uhr fünfundvierzig
> For the half hour, Russian names the next hour: half of the eighth. | Die halbe Stunde nennt wie im Deutschen die nächste Stunde.
7:30 | полови́на восьмо́го | half past seven | halb acht
> Morning, evening, noon and midnight. “At” is в. | Morgens, abends, Mittag und Mitternacht. „Um“ heißt в.
8:00 | во́семь утра́ | eight in the morning | acht Uhr morgens
20:00 | во́семь ве́чера | eight in the evening | acht Uhr abends
12:00 | по́лдень | noon | Mittag
0:00 | по́лночь | midnight | Mitternacht
7:00 | в семь часо́в | at seven o’clock | um sieben Uhr
`,
  prices: `
> How to ask for the price. | So fragst du nach dem Preis.
? | Ско́лько сто́ит? | How much is it? | Was kostet das?
> The ruble changes its ending: рубль after 1, рубля after 2 to 4, рублей from 5 to 20 and after round sums. | Der Rubel ändert die Endung: рубль bei 1, рубля bei 2 bis 4, рублей bei 5 bis 20 und bei runden Summen.
1 ₽ | оди́н рубль | one ruble | ein Rubel
2 ₽ | два рубля́ | two rubles | zwei Rubel
5 ₽ | пять рубле́й | five rubles | fünf Rubel
10 ₽ | де́сять рубле́й | ten rubles | zehn Rubel
> The bank notes. | Die Geldscheine.
50 ₽ | пятьдеся́т рубле́й | fifty rubles | fünfzig Rubel
100 ₽ | сто рубле́й | a hundred rubles | hundert Rubel
200 ₽ | две́сти рубле́й | two hundred rubles | zweihundert Rubel
500 ₽ | пятьсо́т рубле́й | five hundred rubles | fünfhundert Rubel
1000 ₽ | ты́сяча рубле́й | a thousand rubles | tausend Rubel
2000 ₽ | две ты́сячи рубле́й | two thousand rubles | zweitausend Rubel
5000 ₽ | пять ты́сяч рубле́й | five thousand rubles | fünftausend Rubel
> At the checkout. | An der Kasse.
350 ₽ | С вас три́ста пятьдеся́т рубле́й. | That is three hundred and fifty rubles. | Das macht dreihundertfünfzig Rubel.
₽₽₽ | до́рого | expensive | teuer
₽ | дёшево | cheap | billig
? | Мо́жно ка́ртой? | Can I pay by card? | Kann ich mit Karte zahlen?
`,
}
export type SheetId = keyof typeof tables
/** `sign` is what the first column shows, such as 7, 7:30 or 100 ₽. */
export type SheetWord = Word & { sign: string }
type Group = { en: string; de: string; words: SheetWord[] }
export type Sheet = { id: SheetId; groups: Group[]; words: SheetWord[] }

function sheet(id: SheetId): Sheet {
  const groups: Group[] = []
  for (const row of tables[id].trim().split("\n")) {
    const parts = row.replace(/^> /, "").split(" | ")
    if (row.startsWith(">")) {
      groups.push({ en: parts[0], de: parts[1], words: [] })
      continue
    }
    const [sign, stressed, en, de] = parts
    if (!de) throw Error("Incomplete row " + row)
    const ru = stressed.replaceAll("\u0301", "")
    const image = wordId(tokens(ru).join("-")).replace("word", id)
    groups.at(-1)!.words.push({ id: image, sign, ru, stressed, en, de, mood: "neutral" })
  }
  return { id, groups, words: groups.flatMap((group) => group.words) }
}
export const sheets = [sheet("numbers"), sheet("clock"), sheet("prices")]

/** What the learner typed must have the right letters. A spoken number may arrive as digits, and other words as they sound. */
const typed = (text: string) => tokens(text).map((word) => word.replaceAll("ё", "е"))
const heard = (text: string) => spokenForm(text).map((part) => (/^\d/.test(part) ? part : sound(part)))
const keys = new Map(sheets.flatMap(({ words }) => words.map((word) => [word, { typed: typed(word.ru), heard: heard(word.ru) }])))
/** The rows that a text names, each once. The longest one wins, so "двадцать пять" is not also "пять". */
export function rowsIn({ words }: Sheet, text: string, spoken = false) {
  const way = spoken ? "heard" : "typed"
  const parts = (spoken ? heard : typed)(text)
  const found = new Set<SheetWord>()
  for (let at = 0; at < parts.length; ) {
    let best: SheetWord | undefined
    for (const word of words) {
      const key = keys.get(word)![way]
      if (key.every((part, i) => parts[at + i] === part) && key.length > (best ? keys.get(best)![way].length : 0)) best = word
    }
    if (best) found.add(best)
    at += best ? keys.get(best)![way].length : 1
  }
  return [...found]
}
