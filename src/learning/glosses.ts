import { glossary, meaningIn, plain, type Native } from "./content"
import { meaning } from "./dictionary"

/**
 * What an ambiguous word means in each lesson sentence, written by a language model that saw the whole
 * sentence. "German|English" under "" is the usual meaning, also in chat. Other keys are lesson lines, and "a0" stands for
 * all sentences of the first words.
 * A semicolon separates the meanings of a word that occurs twice in its line.
 */
export const senses: Record<string, Record<string, string>> = {
  а: { "": "und|and", "teen-maths-l4": "ach|oh", "home-teeth-l2": "aber|but", "town-hair-l3": "aber|but", "free-dog-l5": "aber|but" },
  на: {
    "": "auf|on",
    ...at("für|for", "station-l2 station-l3 teen-phone-l2 trip-holiday-l4 trip-hotel-l2"),
    ...at("auf|for", "teen-money-l0 teen-money-l1"),
    ...at("zu|for", "food-breakfast-l0 food-lunch-l0 trip-gate-l0"),
    ...at("zu|to", "teen-dance-l0 trip-taxi-l0"),
    ...at("an|at", "trip-bus-l3 trip-metro-l2 trip-flight-l5"),
    ...at("auf|to", "food-courier-l4 food-courier-l5 free-sofa-l2 care-allergy-l1"),
    "trip-metro-l3": "an|at;auf|to",
    "trip-holiday-l1": "an|to",
    "home-clean-l4": "in|in",
    "free-park-l1": "mit|by",
    "town-clothes-l3": "um|by",
    "town-work-l5": "bei|at",
    "trip-hotel-l1": "auf|under",
    "kid-tired-l2": "auf|in",
    "teen-friends-l0": "auf|at",
  },
  в: {
    "": "in|in",
    ...at("in|to", "weather-l0 weather-l3 kid-toilet-l0 teen-privacy-l1 couple-date-l3 food-lunch-l2 free-park-l0 trip-bus-l0 town-post-l1"),
    ...at("in|into", "home-laundry-l3 home-tidy-l2 home-shower-l0 food-breakfast-l5 food-dishes-l4 trip-packing-l5"),
    ...at("nach|to", "town-post-l2 trip-platform-l0 trip-holiday-l2 trip-checkin-l1 trip-gate-l0"),
    ...at("um|at", "teen-plans-l4 teen-game-l3 trip-boat-l1 free-guest-l2 care-appointment-l3"),
    ...at("an|on", "couple-date-l0 free-guest-l0 care-appointment-l1"),
    "trip-holiday-l0": "in|on",
    "teen-friends-l5": "beim|on",
  },
  во: { "": "in|in", "kid-outside-l0": "in|to" },
  у: {
    "": "bei|with",
    ...at("an|by", "station-l4 free-dog-l2 care-clinic-l5"),
    ...at("an|at", "teen-plans-l4 trip-taxi-l4"),
    "care-clinic-l2": "bei|at",
  },
  давай: {
    "": "lass uns|let’s",
    ...at("gerne|sure", "teen-plans-l3 couple-date-l4 home-clean-l1 food-lunch-l1 free-piano-l1 trip-holiday-l3"),
    ...at("komm|come on", "kid-tired-l3 food-dishes-l2"),
    "kid-toilet-l5": "gib|give",
    "kid-boundary-l5": "klar|sure",
    "teen-friends-l5": "gut|okay",
  },
  с: { "": "mit|with", ...at("von|from", "market-l4 food-checkout-l2 food-bill-l3 trip-platform-l0") },
  со: { "": "mit|with", "trip-platform-l1": "von|from", "care-doctor-l3": "seit|since" },
  есть: { "": "es gibt|there is", "kid-snack-l0": "essen|to eat", "kid-dark-l2": "ist|is", a0: "es gibt|there is", "a0-can-1": "essen|to eat" },
  что: { "": "was|what", "kid-boundary-l3": "dass|that" },
  ещё: {
    "": "noch|more",
    ...at("noch|still", "kid-tired-l4 couple-late-l1 home-shower-l3 food-dinner-l2 food-bakery-l1 trip-bus-l4 trip-platform-l5 trip-flight-l4"),
    "trip-gate-l5": "noch|yet",
    "food-bill-l5": "wieder|again",
    "care-pharmacy-l3": "noch|else",
  },
  пожалуйста: { "": "bitte|please", "town-work-l5": "gern geschehen|you’re welcome" },
  хорошо: { "": "gut|okay", ...at("gut|good", "kid-school-l1 couple-morning-l1 home-hands-l5 food-dinner-l5"), a0: "gut|good", "a0-hello-12": "gut|well" },
  по: {
    "": "nach|on",
    ...at("nach|for", "kid-comfort-l2 couple-affection-l2"),
    ...at("an|on", "teen-dance-l2 teen-dance-l4"),
    "teen-test-l1": "in|in",
    "teen-test-l4": "nach|by",
    "home-rubbish-l0": "auf|on",
    "food-groceries-l5": "mit|at",
    "free-tv-l0": "im|on",
    "trip-tram-l3": "laut|according to",
    "care-clinic-l0": "nach|by",
  },
  за: {
    "": "hinter|behind",
    ...at("an|by", "kid-toilet-l5 trip-metro-l5"),
    ...at("für|for", "food-bill-l2 food-dishes-l5"),
    ...at("um|around", "town-repeat-l3 town-repeat-l4"),
    "teen-plans-l2": "nach|for",
  },
  до: { "": "bis|until", ...at("bis|to", "metro-l2 station-l1 kid-tired-l4 trip-boat-l3") },
  к: { "": "zu|to", "kid-outside-l5": "bis|by", "couple-listen-l5": "um|by", "free-weather-l5": "gegen|by", "free-guest-l4": "zu|with" },
  сколько: {
    "": "wie viel|how much",
    ...at("wie lange|how long", "trip-flight-l4 trip-boat-l2"),
    "food-table-l1": "wie viele|how many",
    "free-weather-l2": "wie viel|how many",
  },
  она: { "": "sie|she", ...at("sie|it", "home-bath-l4 free-guitar-l1 town-clothes-l2 trip-bag-l4") },
  он: { "": "er|he", ...at("er|it", "food-groceries-l5 free-dog-l2 free-dog-l5 trip-tram-l2 trip-tram-l4 trip-bag-l1") },
  дома: { "": "zu Hause|at home", "kid-tired-l4": "Haus|home" },
  раз: { "": "Mal|time" },
  учитель: { "": "Lehrer|teacher" },
  сестры: { "": "Schwester|sister", "care-allergy-l5": "meiner Schwester|of my sister" },
  люблю: { "": "ich liebe|I love", ...at("ich mag|I like", "basic-like-l1 basic-like-l2 basic-like-l4") },
  русский: { "": "Russisch|Russian", "basic-this-l4": "Russe|Russian" },
  правда: { "": "wirklich|really", a0: "Wahrheit|truth" },
  ничего: { "": "schon gut|it’s okay", "town-repeat-l1": "nichts|nothing" },
  её: { "": "sie|it", "kid-outside-l2": "ihr|her" },
  прямо: { "": "geradeaus|straight", "kid-comfort-l4": "gleich|right", "food-breakfast-l5": "direkt|right" },
  какое: { "": "was für ein|what a", "market-l1": "wie|how", "trip-hotel-l1": "welchen|what" },
  какая: { "": "was für eine|what", "kid-blocks-l5": "wie|how", a0: "welche|which" },
  номер: { "": "Nummer|number", "trip-hotel-l4": "Zimmer|room" },
  держи: { "": "halte|hold", "kid-snack-l5": "hier bitte|here you go" },
  сама: { "": "selbst|yourself", "kid-sorry-l5": "selbst|myself" },
  сам: { "": "selbst|yourself", "kid-sorry-l5": "selbst|myself" },
  больше: { "": "mehr|more", "kid-boundary-l1": "mehr|anymore", "town-clothes-l3": "größer|bigger" },
  машинку: { "": "Spielzeugauto|toy car", "home-laundry-l3": "Waschmaschine|washing machine" },
  свободен: { "": "frei|free" },
  же: { "": "denn|then", "free-sofa-l5": "doch|really" },
  ним: { "": "ihm|him", "town-repeat-l5": "ihm|it" },
  просто: { "": "einfach|just" },
  всё: { "": "alles|everything", "home-wake-l5": "das war’s|that’s it" },
  убрать: { "": "wegräumen|to put away", "town-hair-l2": "wegnehmen|to take off" },
  самый: { "": "ganz|the very" },
  очереди: { "": "Reihe|turn" },
  задачу: { "": "Aufgabe|problem" },
  напиши: { "": "schreib|write" },
  классное: { "": "toll|great" },
  его: { "": "ihn|him", "teen-privacy-l1": "es|it" },
  дела: { "": "Dinge|things" },
  сил: { "": "Kraft|strength" },
  письмо: { "": "Brief|letter", "town-work-l2": "E-Mail|email" },
  нет: { "": "nein|no", "basic-family-l5": "nein|no;gibt es nicht|there is no", ...at("gibt es nicht|there is no", "trip-bag-l0 trip-beach-l5"), "couple-keys-l2": "nicht da|not there", a0: "nein|no", "a0-logic-1": "nicht|not" },
  вот: { "": "hier ist|here is", ...at("hier|here", "kid-fall-l2 free-guitar-l3 free-piano-l5 care-dentist-l2 food-groceries-l5") },
  можно: { "": "darf ich|may I", "station-l3": "möglich|possible", ...at("kann man|can one", "trip-sights-l2 a0-time-2 a0-shopping-0 a0-shopping-10 a0-shopping-12") },
  о: { "": "über|about", ...at("oh|oh", "hello-l4 free-radio-l2") },
  возьми: { "": "nimm|take" },
  ладно: { "": "na gut|all right", ...at("okay|okay", "home-wake-l3 couple-quiet-l4") },
  нам: { "": "uns|us" },
  один: { "": "ein|one", "a0-numbers-14": "einer|one" },
  какой: { "": "welcher|which", "trip-sights-l0": "was für eine|what a" },
  пока: { "": "tschüss|bye", ...at("erst mal|for now", "home-laundry-l1 care-dentist-l5"), "free-piano-l2": "noch|still" },
  твоя: { "": "deine|your", "home-teeth-l1": "deine|yours" },
  знаю: { "": "ich weiß|I know", "free-radio-l2": "ich kenne|I know" },
  плохо: { "": "schlecht|bad", "town-repeat-l0": "schlecht|badly" },
  было: { "": "es gab|there was", a0: "es war|it was" },
  будет: { "": "es wird geben|there will be", a0: "wird|will be" },
  еду: { "": "ich bin unterwegs|I’m on my way", a0: "ich fahre|I’m going" },
  идём: { "": "wir gehen|we’re going", a0: "gehen wir|let’s go" },
  хочешь: { "": "möchtest du|would you like", "a0-logic-3": "du möchtest|you want" },
  выход: { "": "Ausgang|exit", ...at("Gate|gate", "trip-gate-l1 trip-gate-l2") },
  осторожно: { "": "vorsichtig|carefully", a0: "Vorsicht|careful" },
  температура: { "": "Temperatur|temperature", "care-doctor-l4": "Fieber|fever" },
}
/** Two words with one meaning. Taken apart they would mislead. */
const idioms: Record<string, string> = {
  "как раз": "gerade|just",
  "во сколько": "um wie viel Uhr|what time",
  "до свидания": "auf Wiedersehen|goodbye",
  "рядом с": "neben|next to",
  "по очереди": "abwechselnd|in turns",
  "как дела": "wie geht’s|how are things",
  "за дело": "los geht’s|let’s get started",
  "по секрету": "im Vertrauen|in confidence",
  "потому что": "weil|because",
  "на себя": "zu sich hin|toward you",
  "от себя": "von sich weg|away from you",
  "было бы": "es wäre|it would be",
  "хотел бы": "möchte gern|would like",
  "хотела бы": "möchte gern|would like",
  "могли бы": "könnten|could",
  "что такое": "was ist los|what’s wrong",
  "ух ты": "wow|wow",
  "хотя бы": "wenigstens|at least",
  "чуть не": "beinahe|almost",
  "не надо": "nicht nötig|no need",
  "у меня": "bei mir|with me",
  "у тебя": "bei dir|with you",
  "у вас": "bei Ihnen|with you",
  "у нас": "bei uns|with us",
  "с вас": "von Ihnen|from you",
  "карманные деньги": "Taschengeld|pocket money",
  "зубная щётка": "Zahnbürste|toothbrush",
  "посадочный талон": "Bordkarte|boarding pass",
  "ручная кладь": "Handgepäck|hand luggage",
  "багажную бирку": "Gepäckanhänger|baggage tag",
  "почтовый индекс": "Postleitzahl|postal code",
}
function at(meaning: string, lines: string) {
  return Object.fromEntries(lines.split(" ").map((line) => [line, meaning]))
}

/** `words` holds translations of single forms, which a dictionary only lists by their base form. */
type Hint = { line?: string; sentence?: string; words?: Map<string, string> }
const pick = (pair: string, lang: Native) => pair.split("|")[lang === "de" ? 0 : 1]
// A 1:1 translation shows one meaning. Dictionaries list the most common one first.
const separator = /, | oder | or /
const closing = /^[,.!?…:;»)]+/

/**
 * Split Russian text into words with one meaning each. In a lesson `line` the meaning is written for it.
 * Elsewhere the translated `sentence` picks one of the known meanings, else the usual one applies.
 * `missing` names a word that has neither a card nor a written meaning.
 * Punctuation stays with its word.
 */
export function annotate(text: string, lang: Native, hint: Hint = {}) {
  const parts = glossary(text)
  const seen = new Map<string, number>()
  const out: { text: string; note?: string; missing?: string }[] = []
  for (let i = 0; i < parts.length; i++) {
    const { text, word, card } = parts[i]
    const last = out.at(-1)
    if (!word) {
      const end = last?.note ? (text.match(closing)?.[0] ?? "") : ""
      if (last) last.text += end
      if (text.length > end.length) out.push({ text: text.slice(end.length) })
      continue
    }
    const key = plain(text)
    const idiom = parts[i + 1]?.text === " " && parts[i + 2]?.word && idioms[key + " " + plain(parts[i + 2].text)]
    if (idiom) {
      // "Что такое?" asks what is wrong. "Что такое борщ?" asks for an explanation.
      const defines = key === "что" && parts[i + 3]?.text === " " && parts[i + 4]?.word
      out.push({ text: text + " " + parts[i + 2].text, note: pick(defines ? "was ist|what is" : idiom, lang) })
      i += 2
      continue
    }
    const sense = senses[key]
    const nth = seen.get(key) ?? 0
    seen.set(key, nth + 1)
    const written = (sense?.[hint.line ?? ""] ?? (hint.line?.startsWith("a0-") ? sense?.a0 : undefined))?.split(";")
    const usual = sense && pick(sense[""], lang)
    const listed = (card?.[lang] ?? meaning(text, lang))?.split(separator) ?? []
    const others = Object.values(sense ?? {}).flatMap((s) => s.split(";").map((pair) => pick(pair, lang)))
    const note =
      (hint.line && written && pick(written[nth] ?? written[0], lang)) ||
      (hint.sentence && meaningIn(hint.sentence, [...listed, ...others])) ||
      (usual ?? (card ? undefined : hint.words?.get(key)) ?? listed[0])
    out.push({ text, note, missing: card || sense ? undefined : key })
  }
  return out
}
