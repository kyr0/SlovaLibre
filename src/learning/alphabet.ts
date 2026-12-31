import { words as cards } from "./content"
import type { Phrase } from "./scene"
import { tokens, wordId } from "./token"

/** The accent stands after the stressed vowel. New pictures name their Twemoji or their own drawing. */
const table = `
А|wie a in „Vater“|like a in “father”
 арбу́з 🍉 watermelon|Wassermelone
 авто́бус - bus|Bus
 анана́с 🍍 pineapple|Ananas
Б|wie b in „Ball“|like b in “ball”
 ба́бушка - grandma|Oma
 бык 🐂 bull|Bulle
 биле́т - ticket|Fahrkarte
В|wie w in „Wasser“|like v in “vase”
 вода́ - water|Wasser
 ви́лка 🍴 fork|Gabel
 ваго́н - carriage|Waggon
Г|wie g in „gut“|like g in “good”
 го́род - city|Stadt
 гита́ра 🎸 guitar|Gitarre
 гриб 🍄 mushroom|Pilz
Д|wie d in „Dach“|like d in “door”
 дождь - rain|Regen
 дверь - door|Tür
 де́рево 🌳 tree|Baum
Е|wie je in „jetzt“|like ye in “yes”
 еда́ - food|Essen
 ель 🌲 spruce|Fichte
 ено́т 🦝 raccoon|Waschbär
Ё|wie jo in „Joch“, immer betont|like yo in “yo-yo”, always stressed
 ёж 🦔 hedgehog|Igel
 ёлка 🎄 Christmas tree|Weihnachtsbaum
 мёд 🍯 honey|Honig
Ж|wie das zweite g in „Garage“|like s in “pleasure”
 жук 🪲 beetle|Käfer
 жира́ф 🦒 giraffe|Giraffe
 лы́жи 🎿 skis|Ski
З|wie s in „Sonne“|like z in “zoo”
 зонт - umbrella|Regenschirm
 звезда́ ⭐ star|Stern
 зима́ ❄️ winter|Winter
И|wie i in „Igel“|like ee in “see”
 игра́ 🎮 game|Spiel
 кит 🐋 whale|Wal
 и́мя - name|Name
Й|kurz, wie i in „Mai“|short, like y in “boy”
 чай - tea|Tee
 музе́й - museum|Museum
 трамва́й - tram|Straßenbahn
К|wie k in „Skat“, ohne Hauch|like k in “sky”
 кот - tomcat|Kater
 кни́га 📖 book|Buch
 ко́фе ☕ coffee|Kaffee
Л|dunkel, wie l im englischen „full“|like l in “full”
 лук - onion|Zwiebel
 лимо́н 🍋 lemon|Zitrone
 ла́мпа 💡 lamp|Lampe
М|wie m in „Mama“|like m in “mama”
 ма́ма - mum|Mama
 молоко́ - milk|Milch
 мост - bridge|Brücke
Н|wie n in „Nase“|like n in “nose”
 нос 👃 nose|Nase
 ночь - night|Nacht
 нож - knife|Messer
О|offen, wie o in „Sonne“|like o in “more”
 о́блако ☁️ cloud|Wolke
 о́сень 🍂 autumn|Herbst
 окно́ 🪟 window|Fenster
П|wie p in „Spaß“, ohne Hauch|like p in “spin”
 па́па - dad|Papa
 парк - park|Park
 по́езд - train|Zug
Р|gerollt mit der Zungenspitze|rolled with the tip of the tongue
 ры́ба - fish|Fisch
 ро́за 🌹 rose|Rose
 рука́ ✋ hand|Hand
С|wie ß in „Fuß“|like s in “sun”
 сок - juice|Saft
 соба́ка 🐕 dog|Hund
 сыр - cheese|Käse
Т|wie t in „Stein“, ohne Hauch|like t in “stop”
 торт 🎂 cake|Torte
 такси́ - taxi|Taxi
 телефо́н - phone|Telefon
У|wie u in „Uhr“|like oo in “moon”
 у́тка - duck|Ente
 у́тро - morning|Morgen
 у́хо 👂 ear|Ohr
Ф|wie f in „Foto“|like f in “photo”
 фильм - film|Film
 флаг 🚩 flag|Flagge
 футбо́л 🥅 football|Fußball
Х|wie ch in „Bach“|like ch in Scottish “loch”
 хлеб - bread|Brot
 хомя́к 🐹 hamster|Hamster
 му́ха 🪰 fly|Fliege
Ц|wie z in „Zirkus“|like ts in “cats”
 цирк 🎪 circus|Zirkus
 цвето́к 🌸 flower|Blume
 огуре́ц 🥒 cucumber|Gurke
Ч|wie tsch in „Tschüss“|like ch in “cheese”
 часы́ ⌚ watch|Uhr
 чемода́н - suitcase|Koffer
 очки́ 👓 glasses|Brille
Ш|wie sch in „Schule“|like sh in “shop”
 ша́пка 🧢 cap|Mütze
 шар 🎈 balloon|Ballon
 шко́ла 🏫 school|Schule
Щ|langes, weiches sch|long, soft sh
 щётка - brush|Bürste
 щено́к 🐶 puppy|Welpe
 о́вощи 🥦 vegetables|Gemüse
Ъ|Hartzeichen: stumm, trennt|hard sign: silent, it separates
 подъе́зд - entrance|Hauseingang
 въезд 🛣️ way in|Einfahrt
 подъём 🧗 climb|Aufstieg
Ы|dumpfes i, Zunge weit hinten|like i in “ill”, tongue far back
 мы́ло - soap|Seife
 мышь 🐁 mouse|Maus
 сын - son|Sohn
Ь|Weichheitszeichen: stumm, macht weich|soft sign: silent, it softens
 соль - salt|Salz
 письмо́ ✉️ letter|Brief
 день - day|Tag
Э|wie e in „Ende“|like e in “end”
 экра́н 🖥️ screen|Bildschirm
 эта́ж - floor|Stockwerk
 э́хо 🗣️ echo|Echo
Ю|wie ju in „Jugend“|like u in “use”
 ю́бка skirt skirt|Rock
 ключ - key|Schlüssel
 салю́т 🎆 fireworks|Feuerwerk
Я|wie ja in „Jacke“|like ya in “yard”
 я́блоко - apple|Apfel
 язы́к - tongue|Zunge
 мяч - ball|Ball
`
export type Word = Phrase & {
  /** Written with the accent. */
  stressed: string
}
export type Letter = { letter: string; en: string; de: string; words: Word[] }

/** What the new pictures show. The other words share their picture with a vocabulary card. */
export const letterCues = new Map<string, string>()
const known = new Map(cards.map((card) => [card.ru, card]))
function word(row: string): Word {
  const [, stressed, cue, en, de] = row.match(/^ (\S+) (\S+) ([^|]+)\|(.+)$/) ?? []
  if (!stressed) throw Error("Incomplete row " + row)
  const ru = tokens(stressed).join("")
  const id = (cue === "-" && known.get(ru)?.id) || wordId(ru)
  if (cue !== "-") letterCues.set(id, cue)
  else if (!known.has(ru)) throw Error("No card shows " + ru)
  return { id, ru, stressed, en, de, mood: "neutral" }
}
export const letters: Letter[] = []
for (const row of table.trim().split("\n")) {
  if (row.startsWith(" ")) letters.at(-1)!.words.push(word(row))
  else {
    const [letter, de, en] = row.split("|")
    letters.push({ letter, en, de, words: [] })
  }
}
export const letterWords = letters.flatMap((entry) => entry.words)

/** How a word is written, with ё and е alike. */
const spelling = (ru: string) => ru.replaceAll("ё", "е")
/** Words that sound the same share a key: a final б, в, г, д, ж or з turns voiceless, and ь is silent after ж and ш. */
const devoiced: Record<string, string> = { б: "п", в: "ф", г: "к", д: "т", ж: "ш", з: "с" }
export const sound = (ru: string) =>
  spelling(ru)
    .replace(/([жшчщ])ь$/, "$1")
    .replace(/(.)\1/g, "$1")
    .replace(/[бвгджз]$/, (c) => devoiced[c])
const bySpelling = new Map(letterWords.map((word) => [spelling(word.ru), word]))
const bySound = new Map(letterWords.map((word) => [sound(word.ru), word]))
/** Table words in a text, each once. A recognizer may write a spoken word like another one that sounds the same. */
export function wordsIn(text: string, spoken = false) {
  const found = tokens(text).map((ru) => bySpelling.get(spelling(ru)) ?? (spoken ? bySound.get(sound(ru)) : undefined))
  return [...new Set(found)].filter((word) => word !== undefined)
}

/** Vowels and consonants that recognizers and learners mix up fall together. */
const alike: Record<string, string> = { я: "а", о: "а", ю: "у", э: "е", ы: "и", щ: "ш", ч: "ш", ь: "", ъ: "" }
const rough = (ru: string) => Array.from(sound(ru), (c) => alike[c] ?? c).join("")
/** How many letters must be added, removed or replaced to turn one word into the other. */
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    row = next
  }
  return row[b.length]
}
/**
 * Whether a spoken text comes close to the word on display. Recognizers miss single sounds in short words,
 * for example "Сэр" for сыр. One sound may differ, in long words two.
 */
export function nearly(text: string, word: Word) {
  const goal = rough(word.ru)
  return tokens(text).some((ru) => distance(rough(ru), goal) <= (goal.length > 6 ? 2 : 1))
}
