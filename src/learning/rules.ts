import { words as cards } from "./content"
import type { Phrase } from "./scene"
import { tokens, wordId } from "./token"

/** Example: word with accent, how it sounds, English, German. */
const table = `
# Letters that look familiar | Bekannte Form, anderer Laut
> В, Н, Р, С, У and Х look like Latin letters but stand for v, n, r, s, oo and the ch in “loch”. | В, Н, Р, С, У und Х sehen aus wie lateinische Buchstaben, stehen aber für w, n, r, ß, u und ch.
рестора́н | ристаран | restaurant | Restaurant
вход | фхот | entrance | Eingang
сно́ва | снова | again | wieder
# Stress and о | Betonung und о
> Every word has one stressed vowel. The stress can move in other forms, so learn it with the word. An о without stress sounds like а. | Jedes Wort hat einen betonten Vokal. Die Betonung kann in anderen Formen wandern, also lerne sie mit. Ein unbetontes о klingt wie а.
молоко́ | малако | milk | Milch
хорошо́ | харашо | good | gut
окно́ | акно | window | Fenster
# Unstressed е and я | Unbetontes е und я
> Without stress, е and я come close to a short и. | Ohne Betonung klingen е und я fast wie ein kurzes и.
река́ | рика | river | Fluss
язы́к | йизык | tongue, language | Zunge, Sprache
телефо́н | тилифон | phone | Telefon
# ё is always stressed | ё ist immer betont
> Books often print ё as plain е. You still say ё. | In Büchern steht oft nur е statt ё. Gesprochen wird trotzdem ё.
ёлка | йолка | Christmas tree | Weihnachtsbaum
зелёный | зилёный | green | grün
ещё | йищо | more, still | noch
# Hard and soft consonants | Harte und weiche Konsonanten
> Before а, о, у, э, ы a consonant is hard. Before я, ё, ю, е, и it is soft: raise the tongue as if to say y. The meaning can change. In brackets, ’ marks a soft consonant. | Vor а, о, у, э, ы ist ein Konsonant hart. Vor я, ё, ю, е, и ist er weich: Hebe die Zunge wie bei einem j. Die Bedeutung kann sich ändern. In Klammern steht ’ für einen weichen Konsonanten.
лук | лук | onion | Zwiebel
люк | л’ук | hatch | Luke
нос | нос | nose | Nase
нёс | н’ос | carried | trug
# The soft sign ь | Das Weichheitszeichen ь
> It has no sound. It softens the consonant before it. | Es hat keinen eigenen Laut. Es macht den Konsonanten davor weich.
брат | брат | brother | Bruder
брать | брат’ | to take | nehmen
соль | сол’ | salt | Salz
# ь and ъ as separators | ь und ъ als Trenner
> Before a vowel, both signs separate: you hear a clear y. The hard sign ъ stands only after a prefix or in loanwords. | Vor einem Vokal trennen beide Zeichen: Du hörst ein deutliches j. Das Hartzeichen ъ steht nur nach Vorsilben und in Fremdwörtern.
семья́ | сим’йа | family | Familie
друзья́ | друз’йа | friends | Freunde
подъе́зд | падйэст | entrance | Hauseingang
# е, ё, ю, я with a y sound | е, ё, ю, я mit j-Laut
> At the start of a word and after a vowel you hear ye, yo, yu, ya. After a consonant the y sound becomes softness. | Am Wortanfang und nach einem Vokal hörst du je, jo, ju, ja. Nach einem Konsonanten wird das j zur Weichheit.
я́блоко | йаблака | apple | Apfel
моя́ | майа | my | meine
мяч | м’ач | ball | Ball
# и and ы | и und ы
> For ы, start with и and pull the tongue back, without rounding your lips. | Für ы sprich ein и und zieh die Zunge zurück. Die Lippen bleiben ungerundet.
бить | б’ит’ | to hit | schlagen
быть | быт’ | to be | sein
мы | мы | we | wir
# Voiced letters at the end | Stimmhafte Laute am Wortende
> At the end of a word б, в, г, д, ж, з turn into п, ф, к, т, ш, с. German does the same in “Hund”. | Am Wortende werden б, в, г, д, ж, з zu п, ф, к, т, ш, с. Das kennst du aus „Hund“ und „Tag“.
хлеб | хлеп | bread | Brot
друг | друк | friend | Freund
нож | нош | knife | Messer
# Neighbours adapt | Nachbarn gleichen sich an
> In a group of consonants the last one decides: before a voiceless sound the group turns voiceless, before a voiced one it turns voiced. В, р, л, м, н do not change the sound before them. | In einer Gruppe entscheidet der letzte Konsonant: Vor einem stimmlosen Laut wird die Gruppe stimmlos, vor einem stimmhaften stimmhaft. В, р, л, м, н verändern den Laut davor nicht.
во́дка | вотка | vodka | Wodka
вокза́л | вагзал | station | Bahnhof
футбо́л | фудбол | football | Fußball
# ж, ш, ц are always hard | ж, ш, ц sind immer hart
> After them и sounds like ы, and е without softness. You still write жи and ши. | Danach klingt и wie ы und е ohne Weichheit. Geschrieben wird trotzdem жи und ши.
жить | жыт’ | to live | leben
маши́на | машына | car | Auto
цирк | цырк | circus | Zirkus
# ч, щ, й are always soft | ч, щ, й sind immer weich
> That is why you write ча, ща, чу, щу and never чя or чю. | Deshalb schreibt man ча, ща, чу, щу und nie чя oder чю.
чай | ч’ай | tea | Tee
борщ | борщ’ | borscht | Borschtsch
щётка | щ’отка | brush | Bürste
# No ы after г, к, х | Kein ы nach г, к, х
> After г, к, х, ж, ч, ш, щ you write и, not ы. This matters for plurals. | Nach г, к, х, ж, ч, ш, щ schreibt man и statt ы. Das ist beim Plural wichtig.
кни́ги | - | books | Bücher
но́ги | - | legs | Beine
ключи́ | - | keys | Schlüssel
# -ого and -его with в | -ого und -его mit в
> In the endings -ого and -его the letter г sounds like в. | In den Endungen -ого und -его klingt г wie в.
его́ | йиво | his, him | sein, ihn
сего́дня | сиводня | today | heute
ничего́ | ничиво | nothing | nichts
# чт and чн with ш | чт und чн mit ш
> In some common words ч sounds like ш. | In einigen häufigen Wörtern klingt ч wie ш.
что | што | what | was
коне́чно | канешна | of course | natürlich
ску́чно | скушна | boring | langweilig
# Silent consonants | Stumme Konsonanten
> In groups such as стн, здн, лнц and вств one letter is silent. | In Gruppen wie стн, здн, лнц und вств bleibt ein Buchstabe stumm.
со́лнце | сонцэ | sun | Sonne
ле́стница | лесница | stairs | Treppe
здра́вствуйте | здраствуйте | hello | guten Tag
# -тся and -ться | -тся und -ться
> Both verb endings sound like a long ца. | Beide Verbendungen klingen wie ein langes ца.
нра́вится | нравицца | is pleasing | gefällt
учи́ться | учицца | to learn | lernen
`
/**
 * `sound` stays empty where the word sounds as written.
 * VERIFIED: It uses Cyrillic letters with ’ for a soft consonant, as the page explains. This is the script that the
 * page teaches, while Latin letters stand for different sounds in English and German, and IPA would be a third script.
 */
export type Example = Phrase & { stressed: string; sound: string }
export type Rule = { title: Record<"en" | "de", string>; text: Record<"en" | "de", string>; examples: Example[] }
const known = new Map(cards.map((card) => [card.ru, card.id]))
export const rules: Rule[] = []
for (const row of table.trim().split("\n")) {
  const parts = row.replace(/^[#>] /, "").split(" | ")
  const last = rules.at(-1)
  if (row.startsWith("#")) rules.push({ title: { en: parts[0], de: parts[1] }, text: { en: "", de: "" }, examples: [] })
  else if (row.startsWith(">")) last!.text = { en: parts[0], de: parts[1] }
  else {
    const [stressed, sound, en, de] = parts
    const ru = tokens(stressed).join("")
    last!.examples.push({ id: known.get(ru) ?? wordId(ru), ru, stressed, sound: sound === "-" ? "" : sound, en, de, mood: "neutral" })
  }
}
