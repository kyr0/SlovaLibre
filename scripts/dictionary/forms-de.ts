/**
 * The forms of German words, so that the dictionary finds "ging" under "gehen". A form too many does no harm:
 * nobody looks up a word that does not exist, and a word that does exist wins over a form made here.
 */

/** Infinitive, "er" form, past, participle. Further columns hold other forms. */
const strong = `
beginnen beginnt begann begonnen|beißen beißt biss gebissen|biegen biegt bog gebogen|bieten bietet bot geboten|binden bindet band gebunden|bitten bittet bat gebeten|bleiben bleibt blieb geblieben|braten brät briet gebraten|brechen bricht brach gebrochen
brennen brennt brannte gebrannt|bringen bringt brachte gebracht brächte|denken denkt dachte gedacht dächte|dürfen darf durfte gedurft dürfte darfst|empfehlen empfiehlt empfahl empfohlen|essen isst aß gegessen|fahren fährt fuhr gefahren|fallen fällt fiel gefallen
fangen fängt fing gefangen|finden findet fand gefunden|fliegen fliegt flog geflogen|fliehen flieht floh geflohen|fließen fließt floss geflossen|fressen frisst fraß gefressen|frieren friert fror gefroren|geben gibt gab gegeben|gehen geht ging gegangen
gelingen gelingt gelang gelungen|gelten gilt galt gegolten|genießen genießt genoss genossen|geschehen geschieht geschah geschehen|gewinnen gewinnt gewann gewonnen|gießen gießt goss gegossen|gleichen gleicht glich geglichen|graben gräbt grub gegraben|greifen greift griff gegriffen
haben hat hatte gehabt hätte hast|halten hält hielt gehalten|hängen hängt hing gehangen|heben hebt hob gehoben|heißen heißt hieß geheißen|helfen hilft half geholfen|kennen kennt kannte gekannt|klingen klingt klang geklungen|kommen kommt kam gekommen|können kann konnte gekonnt könnte kannst
kriechen kriecht kroch gekrochen|laden lädt lud geladen|lassen lässt ließ gelassen|laufen läuft lief gelaufen|leiden leidet litt gelitten|leihen leiht lieh geliehen|lesen liest las gelesen|liegen liegt lag gelegen|lügen lügt log gelogen|meiden meidet mied gemieden|messen misst maß gemessen
mögen mag mochte gemocht möchte magst|müssen muss musste gemusst müsste musst|nehmen nimmt nahm genommen|nennen nennt nannte genannt|pfeifen pfeift pfiff gepfiffen|raten rät riet geraten|reiben reibt rieb gerieben|reißen reißt riss gerissen|reiten reitet ritt geritten|rennen rennt rannte gerannt
riechen riecht roch gerochen|rufen ruft rief gerufen|saufen säuft soff gesoffen|schaffen schafft schuf geschaffen|scheiden scheidet schied geschieden|scheinen scheint schien geschienen|schieben schiebt schob geschoben|schießen schießt schoss geschossen|schlafen schläft schlief geschlafen
schlagen schlägt schlug geschlagen|schließen schließt schloss geschlossen|schmeißen schmeißt schmiss geschmissen|schmelzen schmilzt schmolz geschmolzen|schneiden schneidet schnitt geschnitten|schreiben schreibt schrieb geschrieben|schreien schreit schrie geschrien|schreiten schreitet schritt geschritten
schweigen schweigt schwieg geschwiegen|schwimmen schwimmt schwamm geschwommen|schwören schwört schwor geschworen|sehen sieht sah gesehen|senden sendet sandte gesandt|singen singt sang gesungen|sinken sinkt sank gesunken|sitzen sitzt saß gesessen|sollen soll sollte gesollt|sprechen spricht sprach gesprochen
springen springt sprang gesprungen|stechen sticht stach gestochen|stehen steht stand gestanden|stehlen stiehlt stahl gestohlen|steigen steigt stieg gestiegen|sterben stirbt starb gestorben|stinken stinkt stank gestunken|stoßen stößt stieß gestoßen|streichen streicht strich gestrichen|streiten streitet stritt gestritten
tragen trägt trug getragen|treffen trifft traf getroffen|treiben treibt trieb getrieben|treten tritt trat getreten|trinken trinkt trank getrunken|tun tut tat getan täte tue tust|verderben verdirbt verdarb verdorben|vergessen vergisst vergaß vergessen|verlieren verliert verlor verloren|verschwinden verschwindet verschwand verschwunden
verzeihen verzeiht verzieh verziehen|wachsen wächst wuchs gewachsen|waschen wäscht wusch gewaschen|weisen weist wies gewiesen|wenden wendet wandte gewandt|werben wirbt warb geworben|werden wird wurde geworden würde wirst worden|werfen wirft warf geworfen|wiegen wiegt wog gewogen
wissen weiß wusste gewusst wüsste weißt|wollen will wollte gewollt willst|ziehen zieht zog gezogen|zwingen zwingt zwang gezwungen|sein ist war gewesen wäre bin bist sind seid sei`
  .trim().split(/[|\n]/).map((row) => row.split(" "))
const inseparable = /^(?:be|emp|ent|er|ge|miss|ver|zer|über|unter|wider|hinter)/
const exactInseparable = new RegExp(inseparable.source + "$")
const separable = /^(?:ab|an|auf|aus|bei|dar|ein|empor|entgegen|entlang|fehl|fern|fest|fort|frei|heim|heraus|herein|herunter|herum|hervor|her|hinaus|hinein|hinzu|hin|hoch|kennen|los|mit|nach|nieder|statt|teil|um|voraus|vorbei|vor|weg|weiter|wieder|zurück|zusammen|zu)(?=.{4})/
const mixed = new Set(["hängen", "schaffen", "senden", "wenden"])
const umlaut = (word: string) => word.replace(/(au|[aou])(?=[^aeiouäöü]*(?:e[lnr])?$)/, (v) => ({ au: "äu", a: "ä", o: "ö", u: "ü" })[v]!)
/** Endings of an adjective or a participle. */
const endings = (word: string) => ["e", "en", "em", "er", "es"].map((end) => word.replace(/e$/, "") + end)
const past = (form: string) => (form.endsWith("e") ? ["", "st", "n", "t"] : ["", "st", /[dt]$/.test(form) ? "est" : "st", "en", "t", "et"]).map((end) => form + end)

function present(infinitive: string) {
  const stem = infinitive.replace(/e?n$/, "")
  const link = /(?:[dt]|[^aeiouäöülrh][mn])$/.test(stem) ? "e" : ""
  return [stem, stem + "e", stem + link + "st", stem + link + "t", infinitive, stem.replace(/e([lr])$/, "$1") + "e", ...(/[sßzx]$/.test(stem) ? [stem + "t"] : []), stem + "est", stem + "et"]
}
function simple(verb: string) {
  const row = strong.find(([infinitive]) => infinitive === verb)
  const stem = verb.replace(/e?n$/, "")
  const going = verb + "d"
  const link = /(?:[dt]|[^aeiouäöülrh][mn])$/.test(stem) ? "e" : ""
  const weak = stem + link + "t"
  if (row) {
    const [, er, before, done, ...more] = row
    const you = /(?:ss|ß|z|x|s)t$/.test(er!) ? er! : stem.endsWith("t") && !er!.endsWith("et") && er !== "hat" ? er! + "st" : er!.replace(/t$/, "st")
    const call = er!.replace(/t$/, "")
    const maybe = more.find((form) => form.endsWith("e") && !/^(?:tue)$/.test(form)) ?? umlaut(before!).replace(/e?$/, "e")
    const extraFinite = mixed.has(verb) ? past(weak + "e") : []
    const extraDone = mixed.has(verb) ? ["ge" + weak] : []
    return { finite: [...present(verb), er!, you, call, ...past(before!), ...past(maybe), ...more, ...extraFinite], done: [done!, ...extraDone], going }
  }
  return { finite: [...present(verb), ...past(weak + "e")], done: [/^(?:.*ieren)$/.test(verb) || inseparable.test(verb) ? weak : "ge" + weak], going }
}
function verb(word: string): string[] {
  const inflected = ({ finite, done, going }: ReturnType<typeof simple>) => [...finite, ...done, ...done.flatMap(endings), going, ...endings(going)]
  if (strong.some(([infinitive]) => infinitive === word)) return inflected(simple(word))
  const base = strong.map(([infinitive]) => infinitive!).filter((infinitive) => word.endsWith(infinitive) && word !== infinitive).sort((a, b) => b.length - a.length)[0]
  const front = word === "antworten" ? undefined : separable.exec(word)?.[0]
  if (front && word.length - front.length > 3) {
    const tail = word.slice(front.length)
    const rest = simple(tail)
    const inner = base && tail !== base && tail !== "bereiten" && exactInseparable.test(tail.slice(0, -base.length)) ? withPrefix(tail, base) : rest
    return [...inflected({ finite: inner.finite.map((form) => front + form), done: inner.done.map((form) => front + form), going: front + inner.going }), front + "zu" + tail]
  }
  if (base && word !== "bereiten" && exactInseparable.test(word.slice(0, -base.length))) return inflected(withPrefix(word, base))
  return inflected(simple(word))
}
/** "verstehen" goes like "stehen", without "ge" in the participle. */
function withPrefix(word: string, base: string) {
  const front = word.slice(0, -base.length), { finite, done, going } = simple(base)
  return { finite: finite.map((form) => front + form), done: done.map((form) => front + (form.startsWith("ge") && !/^ge(?:lingen|nießen|schehen|winnen)/.test(base) ? form.slice(2) : form)), going: front + going }
}
function noun(word: string) {
  const changed = umlaut(word)
  const plural = [word, changed].flatMap((stem) => [stem, stem + "e", stem + "en", stem + "n", stem + "er", stem + "ern", stem + "s"])
  return [...plural, word + "es", word + "se", word + "sen", word + "nen", ...(/um$|us$|a$/.test(word) ? [word.replace(/(?:um|us|a)$/, "en")] : [])]
}
const compared: Record<string, string> = { gut: "besser best", viel: "mehr meist", hoch: "höher höchst hoh", nah: "näher nächst", nahe: "näher nächst", gern: "lieber liebst", groß: "größer größt" }
function adjective(word: string) {
  const special = compared[word]?.split(" ") ?? []
  const short = word.replace(/e([lr])$/, "$1")
  const more = [word, umlaut(word)].flatMap((stem) => [stem.replace(/e$/, "") + "er", stem + "st", stem + "est"])
  return [word, short, ...more, ...special].flatMap((form) => [form, ...endings(form)])
}
export const forms: Record<string, (word: string) => string[]> = { verb, noun, adjective, name: (word) => [word, word + "s"] }
