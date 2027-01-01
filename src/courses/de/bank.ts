import type { Bank } from "../types"

/**
 * The questions of the level tests, one per line. Each test draws some of them, so a second try differs from the first.
 * Fields are separated by |. What the learner reads in their own language stands in Russian.
 */

/** The alphabet has kinds of questions of its own. */
const letters = {
  /** Words that the app has a picture of. */
  words: "Apfel Banane Brot Buch Fisch Haus Hund Katze Käse Kaffee Lampe Milch Salat Tee Auto Taxi Zug Wasser Schule Radio Uhr",
  /** Heard. The others are only shown: heard|other|other */
  listen: `
Danke!|Bitte!|Tschüss!
Guten Tag!|Auf Wiedersehen!|Entschuldigung!
Guten Morgen!|Guten Tag!|Guten Abend!
Wie geht’s?|Wie heißt du?|Wo ist die U-Bahn?
Entschuldigung!|Gute Nacht!|Hallo!`,
  /** The teacher says|fits|does not|does not */
  reply: `
Hallo!|Hallo!|Danke!|Nein.
Wie geht’s?|Danke, gut!|Ich heiße Anna.|Auf Wiedersehen!
Danke!|Bitte!|Hallo!|Guten Morgen!
Wie heißt du?|Ich heiße Anna.|Danke, gut!|Tschüss!
Auf Wiedersehen!|Auf Wiedersehen!|Guten Tag!|Entschuldigung!`,
  /** A letter and its sound, then two wrong sounds. */
  sound: `
W|как в в слове «вода»|как ш в слове «школа»|как м в слове «мама»
V|чаще всего как ф в слове «фото»|как у в слове «утро»|как г в слове «год»
Z|как ц в слове «цирк»|как з в слове «зима»|как ж в слове «жук»
H|лёгкий выдох|как н в слове «нос»|как ч в слове «чай»
P|как п в слове «папа»|как р в слове «рыба»|как ф в слове «фото»
B|как б в слове «банан»|как в в слове «вода»|как р в слове «рыба»
J|как й в слове «йогурт»|как г в слове «год»|как л в слове «лампа»
X|как кс в слове «такси»|как х в слове «хлеб»|как ж в слове «жук»
ß|как с в слове «сок»|как в в слове «вода»|как б в слове «банан»
Ö|как э, но с округлёнными губами|как о в слове «дом»|как а в слове «мама»
Ü|как и, но с округлёнными губами|как у в слове «утро»|как й в слове «йогурт»`,
  /** Heard word|its first letter|others */
  first: `
Wasser|W|B|M
Haus|H|N|K
Zug|Z|S|T
Sonne|S|Z|T
Jacke|J|G|L
Pilz|P|R|B
Uhr|U|O|A
Löffel|L|N|J`,
  /** Heard words to put together from their letters. */
  spell: "Hund Fisch Brot Tisch Lampe Regen Buch",
}

const levels: Bank["levels"] = {
  A1: {
    /** word|meaning|a sentence with exactly this form */
    words: `
die Schwester|сестра|Meine Schwester wohnt in Berlin.
die Milch|молоко|Ich trinke gern Milch.
arbeiten|работать|Am Sonntag muss ich arbeiten.
heute|сегодня|Was machst du heute?
der Supermarkt|супермаркет|Wo ist hier der Supermarkt?
kalt|холодно|Im Winter ist es hier kalt.
die Fahrkarte|билет на поезд|Eine Fahrkarte nach Berlin, bitte.
rot|красный|Unser Auto ist rot.
das Frühstück|завтрак|Wann gibt es Frühstück?
der Lehrer|учитель|Mein Bruder ist Lehrer.
rechts|справа|Die Toilette ist rechts.
der Sommer|лето|Im Sommer fahren wir ans Meer.
der Freund|друг|Das ist mein Freund Jonas.
teuer|дорого|Zehn Euro? Das ist sehr teuer!
der Abend|вечер|Am Abend höre ich Musik.
lesen|читать|Ich möchte das Buch lesen.
das Fenster|окно|Kannst du bitte das Fenster öffnen?
der Schlüssel|ключ|Wo ist mein Schlüssel?
müde|усталый|Ich gehe ins Bett, ich bin müde.
kaufen|купить|Wo kann ich hier Brot kaufen?`,
    /** heard|its meaning|two wrong meanings */
    listen: `
Meine Tante hat zwei Hunde und eine Katze.|У моей тёти две собаки и кошка.|У моей тёти собака и две кошки.|У моей тёти нет животных.
Der Zug nach Hamburg fährt um halb acht.|Поезд в Гамбург отходит в половине восьмого.|Поезд в Гамбург отходит в половине девятого.|Поезд из Гамбурга приходит в восемь.
Am Sonntag stehe ich spät auf.|В воскресенье я встаю поздно.|В воскресенье я поздно ложусь спать.|В субботу я встаю рано.
Ich esse kein Fleisch, aber ich mag Käse.|Я не ем мясо, но люблю сыр.|Я ем мясо, но не люблю сыр.|Я не ем ни мясо, ни сыр.
Die Apotheke ist gleich neben der Post.|Аптека прямо рядом с почтой.|Аптека напротив почты.|Аптека далеко от почты.`,
    /** the teacher says|fits|does not|does not */
    reply: `
Woher kommen Sie?|Aus Kasan.|Nach Berlin.|Um acht Uhr.
Was kostet das Brot?|Drei Euro zwanzig.|Halb vier.|Ja, sehr lecker.
Wie spät ist es?|Viertel nach zwei.|Am Mittwoch.|Zwei Euro.
Möchtest du etwas trinken?|Ja, ein Wasser, bitte.|Nein, ich bin dreißig.|Das ist ein Glas.
Wo wohnst du?|In der Nähe vom Bahnhof.|Ich arbeite heute nicht.|Am Freitag.`,
    /** the teacher says|what the learner wants to say|the answer|patterns of all right answers, see fits() */
    say: `
Was möchten Sie?|Кофе с молоком, пожалуйста.|Einen Kaffee mit Milch, bitte.|(Ich) (möchte~nehme~hätte~will) (gern~gerne) (einen~ein) Kaffee mit Milch/(Ich) (möchte~nehme~hätte~will) (gern~gerne) (einen~ein) Milchkaffee
Woher kommst du?|Я из Москвы.|Ich komme aus Moskau.|(Ich) (komme~bin) aus Moskau
Wie geht es dir?|Спасибо, хорошо. А у тебя?|Danke, gut. Und dir?|(mir) (geht) (es) (sehr) gut dir/(mir) (geht) (es) (sehr) gut wie geht (es) dir/(mir) (geht) (es) (sehr) gut selbst
Wie alt bist du?|Мне двадцать лет.|Ich bin zwanzig Jahre alt.|(Ich) (bin) zwanzig (Jahre) (alt)`,
    /** a sentence with {the right form, wrong ones}|its meaning */
    gap: `
Ich {wohne,wohnst,wohnt} in Berlin.|Я живу в Берлине.
Das ist {meine,mein,meinen} Mutter.|Это моя мама.
Wir {sprechen,sprecht,spricht} Deutsch.|Мы говорим по-немецки.
Ich möchte {einen,ein,eine} Apfel.|Я хочу яблоко.
Er {fährt,fahrt,fahren} mit dem Bus.|Он едет на автобусе.
Ich habe {kein,nicht,keinen} Auto.|У меня нет машины.
Heute {gehen wir,wir gehen,wir geht} ins Kino.|Сегодня мы идём в кино.`,
    /** a sentence with {the right form/another right one}|the basic form|its meaning */
    form: `
Sie {liest} ein Buch.|lesen|Она читает книгу.
Ich {habe} zwei Kinder.|haben|У меня двое детей.
Auf dem Tisch stehen drei {Gläser}.|das Glas|На столе стоят три стакана.
{Bist} du schon zu Hause?|sein|Ты уже дома?
Ihr {arbeitet} zu viel.|arbeiten|Вы, ребята, слишком много работаете.
Er {möchte} einen Tee.|möchten|Он хочет чаю.`,
    /** a sentence/other right orders|its meaning */
    order: `
Wo ist hier die Toilette?/Wo ist die Toilette hier|Где здесь туалет?
Ich stehe um sieben Uhr auf./Um sieben Uhr stehe ich auf|Я встаю в семь часов.
Ich spiele am Samstag Fußball./Am Samstag spiele ich Fußball/Fußball spiele ich am Samstag/Ich spiele Fußball am Samstag|В субботу я играю в футбол.
Kannst du mir bitte helfen?/Kannst du bitte mir helfen/Kannst du mir helfen bitte/Bitte kannst du mir helfen|Можешь мне помочь, пожалуйста?
Meine Freundin hat heute keine Zeit./Heute hat meine Freundin keine Zeit/Meine Freundin hat keine Zeit heute/Keine Zeit hat meine Freundin heute/Keine Zeit hat heute meine Freundin|У моей подруги сегодня нет времени.`,
    /** a text|the question|the right answer|two wrong ones */
    text: `
Hallo! Ich heiße Nina und bin zweiundzwanzig. Ich komme aus Graz, aber jetzt wohne ich in Leipzig. Morgens arbeite ich in einer Bäckerei, und abends lerne ich Spanisch.|Что Нина делает вечером?|Учит испанский|Печёт хлеб|Едет в Грац
Schwimmbad am See: Montag bis Freitag von acht bis zwanzig Uhr, am Wochenende erst ab zehn Uhr. Kinder unter sechs Jahren bezahlen nichts.|Кто входит бесплатно?|Маленькие дети|Все в выходные дни|Все до десяти утра
Hallo Papa, der Kühlschrank ist leer. Kannst du bitte Eier und Butter kaufen? Brot haben wir noch. Ich koche heute Abend. Ben|Что папе не нужно покупать?|Хлеб|Яйца|Масло`,
  },
  A2: {
    words: `
die Gesundheit|здоровье|Sport ist gut für die Gesundheit.
pünktlich|вовремя|Der Zug war heute pünktlich.
vergessen|забыть|Diesen Film kann ich nicht vergessen.
die Treppe|лестница|Vorsicht, die Treppe ist nass!
das Geschenk|подарок|Das ist ein Geschenk für meine Mutter.
der Gast|гость|Heute Abend kommt noch ein Gast.
selten|редко|Wir gehen leider selten ins Theater.
verlieren|потерять|Pass auf, du darfst die Karte nicht verlieren!
das Gehalt|зарплата|Sie bekommt ein gutes Gehalt.
manchmal|иногда|Manchmal koche ich für die ganze Familie.
die Nachbarin|соседка|Unsere Nachbarin singt jeden Abend.
umziehen|переехать|Wir wollen im Mai in eine neue Wohnung umziehen.
die Erkältung|простуда|Ich habe eine starke Erkältung.
bequem|удобный|Dieses Sofa ist sehr bequem.
der Urlaub|отпуск|Im August haben wir Urlaub.
einladen|пригласить|Ich möchte dich zum Essen einladen.
das Gewitter|гроза|Heute Nacht gab es ein Gewitter.
plötzlich|вдруг|Plötzlich ging das Licht aus.
die Brille|очки|Ohne Brille sehe ich fast nichts.
gewinnen|выиграть|Unser Team kann heute gewinnen.`,
    listen: `
Früher ist Nils mit dem Auto gefahren, jetzt nimmt er das Rad.|Раньше Нильс ездил на машине, а теперь на велосипеде.|Раньше Нильс ездил на велосипеде, а теперь на машине.|Нильс ездит и на машине, и на велосипеде.
Wenn es morgen schneit, fällt der Ausflug aus.|Если завтра пойдёт снег, поездка не состоится.|Вчера шёл снег, поэтому поездки не было.|Поездка состоится, даже если пойдёт снег.
Ihr Zimmer ist leider erst ab fünfzehn Uhr fertig.|Ваш номер будет готов только в три часа дня.|Ваш номер свободен только до трёх часов дня.|Ваш номер уже готов.
Clara hat gerade geduscht, als das Telefon geklingelt hat.|Телефон зазвонил, когда Клара была в душе.|Клара позвонила после душа.|Клара пошла в душ после звонка.
Die blaue Jacke ist wärmer, aber die grüne steht dir besser.|Синяя куртка теплее, но зелёная тебе больше идёт.|Зелёная куртка теплее, и она тебе больше идёт.|Синяя куртка тебе больше идёт, но она холоднее.`,
    reply: `
Warum warst du gestern nicht beim Training?|Ich hatte Fieber.|Ich gehe morgen ins Kino.|Das Training war toll.
Hast du Lust, am Samstag schwimmen zu gehen?|Gern, aber erst am Nachmittag.|Ja, ich war am Samstag dort.|Ja, das Wasser war kalt.
Kann ich Ihnen helfen?|Ja, ich suche einen Mantel.|Ja, ich habe Ihnen geholfen.|Nein, das ist nicht mein Mantel.
Wie gefällt dir die neue Arbeit?|Ganz gut, die Kollegen sind nett.|Ich arbeite bis sechs.|Seit einem Monat.
Hast du schon etwas gegessen?|Nein, ich habe großen Hunger.|Ja, ich esse gern Fisch.|Nein, ich möchte nichts trinken.`,
    say: `
Was habt ihr am Wochenende gemacht?|Мы ездили к бабушке.|Wir sind zu unserer Oma gefahren.|(Wir) sind (am) (Wochenende) zu~zur (meiner~unserer~der) Oma~Großmutter gefahren/(Wir) waren (am) (Wochenende) bei (meiner~unserer~der) Oma~Großmutter/(Wir) haben (am) (Wochenende) (meine~unsere~die) Oma~Großmutter besucht
Wann fängt der Film an?|В половине восьмого.|Um halb acht.|(Der) (Film) (Er) (fängt~beginnt) (an) (um) halb acht/(Der) (Film) (Er) (fängt~beginnt) (an) (um) sieben~neunzehn Uhr dreißig
Was machst du in deiner Freizeit am liebsten?|Больше всего я люблю готовить с друзьями.|Am liebsten koche ich mit Freunden.|(Ich) am liebsten koche mit (meinen) Freunden/(Ich) (mag) am liebsten kochen mit (meinen) Freunden
Wo treffen wir uns?|Давай встретимся в шесть у входа.|Treffen wir uns um sechs am Eingang.|(Lass~lasst) (wir) (können~könnten~wollen) (uns) (treffen) um sechs~achtzehn (Uhr) am~beim Eingang/(Lass~lasst) (wir) (können~könnten~wollen) (uns) (treffen) um sechs~achtzehn (Uhr) vor dem Eingang`,
    gap: `
Ich schenke {meiner,meine,meinen} Schwester ein Buch.|Я дарю сестре книгу.
Das Bild hängt {an der,an die,auf der} Wand.|Картина висит на стене.
Wir {sind,haben,werden} gestern nach Bremen gefahren.|Вчера мы ездили в Бремен.
Berlin ist {größer,mehr groß,am größten} als Bonn.|Берлин больше Бонна.
Ich bleibe im Bett, {weil,deshalb,denn} ich krank bin.|Я остаюсь в постели, потому что болею.
Setz {dich,dir,sich} bitte neben mich.|Сядь, пожалуйста, рядом со мной.
{Wenn,Wann,Ob} du Zeit hast, ruf mich an.|Если у тебя будет время, позвони мне.`,
    form: `
Gestern haben wir lange {geschlafen}.|schlafen|Вчера мы долго спали.
Im Park spielen viele {Kinder}.|das Kind|В парке играет много детей.
Ich fahre mit {meinem} Bruder nach Wien.|mein|Я еду с братом в Вену.
Früher {war} hier ein Kino.|sein|Раньше здесь был кинотеатр.
Heute ist es {wärmer} als gestern.|warm|Сегодня теплее, чем вчера.
{Nimm} deinen Schirm mit!|nehmen|Возьми с собой зонт!`,
    order: `
Ich weiß nicht, wann der Bus kommt./Wann der Bus kommt weiß ich nicht|Я не знаю, когда придёт автобус.
Wir müssen heute noch einkaufen gehen./Heute müssen wir noch einkaufen gehen/Wir müssen noch heute einkaufen gehen/Heute noch müssen wir einkaufen gehen/Noch heute müssen wir einkaufen gehen/Einkaufen gehen müssen wir heute noch|Сегодня нам ещё нужно сходить за покупками.
Meine Schwester ist zwei Jahre älter als ich./Zwei Jahre älter als ich ist meine Schwester|Моя сестра на два года старше меня.
Hat er sich schon die Zähne geputzt?/Hat er sich die Zähne schon geputzt/Hat er schon sich die Zähne geputzt|Он уже почистил зубы?
Kannst du mir morgen dein Fahrrad leihen?/Kannst du mir dein Fahrrad morgen leihen/Kannst du morgen mir dein Fahrrad leihen/Kannst du dein Fahrrad mir morgen leihen/Kannst du dein Fahrrad morgen mir leihen|Можешь одолжить мне завтра свой велосипед?`,
    text: `
Achtung an Gleis vier: Der Zug nach Dresden fährt heute nicht von Gleis vier, sondern von Gleis sieben. Die Abfahrt ist zehn Minuten später, um 16:25 Uhr.|Откуда отправляется поезд?|С седьмого пути|С четвёртого пути|С десятого пути
Liebe Mira, danke für die Einladung! Zum Essen am Samstag komme ich sehr gern, aber ich kann nicht lange bleiben: Am Sonntag laufe ich meinen ersten Marathon. Soll ich einen Salat mitbringen? Liebe Grüße, Omar|Почему Омар уйдёт рано?|На следующий день у него забег.|Ему нужно готовить салат.|Он плохо себя чувствует.
Fahrrad zu verkaufen! Das Rad ist drei Jahre alt und fährt sehr gut, nur das Licht ist kaputt. Preis: neunzig Euro. Bitte nur abends anrufen.|Что не так с велосипедом?|Не работает фара.|Он плохо едет.|Он слишком маленький.`,
  },
  B1: {
    words: `
der Eindruck|впечатление|Die Stadt hat auf uns einen guten Eindruck gemacht.
die Erfahrung|опыт|Sie hat viel Erfahrung mit Kindern.
die Auswahl|выбор|Der Laden hat eine große Auswahl an Schuhen.
schaffen|справиться|Das kannst du auch allein schaffen!
überzeugt|убеждён|Er ist davon überzeugt, dass wir recht haben.
ablehnen|отклонить|Wir müssen Ihr Angebot leider ablehnen.
zufällig|случайно|Wir haben uns zufällig im Zug getroffen.
besprechen|обсудить|Wir sollten den Plan morgen in Ruhe besprechen.
der Fortschritt|прогресс|Die Ärztin sieht einen deutlichen Fortschritt.
die Verantwortung|ответственность|Als Chefin trägt sie viel Verantwortung.
rechtzeitig|заблаговременно|Bitte melden Sie sich rechtzeitig an.
die Umgebung|окрестности|Die Umgebung von Salzburg ist wunderschön.
obwohl|хотя|Wir gingen spazieren, obwohl es regnete.
die Unterstützung|поддержка|Vielen Dank für Ihre Unterstützung!
verhindern|предотвратить|Niemand konnte den Unfall verhindern.
die Gelegenheit|удобный случай|Das ist eine gute Gelegenheit zum Üben.
enttäuscht|разочарован|Er war von dem Film sehr enttäuscht.
die Ausbildung|обучение профессии|Er macht eine Ausbildung zum Koch.
die Umfrage|опрос|Die Umfrage dauert nur fünf Minuten.
der Mut|смелость|Für so eine Reise braucht man viel Mut.`,
    listen: `
Paul hätte gern mitgespielt, aber er hatte sich den Fuß verletzt.|Пауль хотел играть, но у него была травма ноги.|Пауль играл, несмотря на травму ноги.|Пауль повредил ногу во время игры.
Trotz der Verspätung haben wir den Anschluss noch bekommen.|Несмотря на опоздание, мы успели на пересадку.|Из-за опоздания мы не успели на пересадку.|Мы приехали вовремя, но пересадку отменили.
Statt zu fliegen, haben sie den Nachtzug genommen.|Они поехали ночным поездом, а не полетели.|Они полетели, потому что опоздали на ночной поезд.|Они летели ночью, а потом ехали на поезде.
Sie hat gekündigt, bevor sie eine neue Stelle gefunden hatte.|Она уволилась, ещё не найдя новой работы.|Она уволится, как только найдёт новую работу.|Она нашла новую работу и поэтому уволилась.
Nachdem der Regen aufgehört hatte, ging das Konzert weiter.|Когда дождь кончился, концерт продолжился.|Концерт отменили из-за дождя.|Дождь начался после концерта.`,
    reply: `
Könntest du die Musik etwas leiser machen?|Klar, ich nehme Kopfhörer.|Ja, ich höre gern Musik.|Nein, ich spiele kein Klavier.
Was würdest du an meiner Stelle tun?|Ich würde noch einmal mit ihr reden.|Meine Stelle ist in Köln.|Ich tue dir nichts.
Schade, dass ihr nicht kommen konntet.|Ja, leider war unser Sohn krank.|Gut, wir kommen sofort.|Kein Problem, wir waren pünktlich da.
Ich habe morgen mein erstes Bewerbungsgespräch.|Ich drücke dir die Daumen!|Und, hast du die Stelle bekommen?|Ja, das Gespräch war kurz.
Weißt du, ob der Laden sonntags offen hat?|Soviel ich weiß, ist er geschlossen.|Ja, am Sonntag war ich zu Hause.|Nein, der Laden ist billig.`,
    say: `
Warum bist du zu spät gekommen?|Потому что не зазвонил будильник.|Weil mein Wecker nicht geklingelt hat.|(Weil) (mein~der) Wecker nicht geklingelt~funktioniert hat/(Weil) (mein~der) Wecker nicht klingelte~funktionierte
Was wünschst du dir?|Чтобы у меня было больше времени.|Ich hätte gern mehr Zeit.|(Ich) (ich) (wünschte) hätte (gern~gerne) (dass) mehr Zeit/(Ich) (ich) wünsche~wünschte (mir) (dass) mehr Zeit (habe~hätte)/Dass ich mehr Zeit habe~hätte/Mehr Zeit
Seit wann lernst du Deutsch?|Уже два года.|Seit zwei Jahren.|(Ich) (lerne) (Deutsch) (es) (schon~bereits) seit zwei Jahren/(Ich) (lerne) (Deutsch) (es) schon~bereits zwei Jahre (lang)
Wollen wir heute ins Kino gehen?|Сегодня не могу, мне нужно учиться.|Heute kann ich nicht, ich muss lernen.|(Nein) (ich) (ich) (leider) heute kann nicht (mitkommen~gehen) (weil~denn) muss lernen/(Nein) (ich) (leider) heute geht (es) nicht (weil~denn) muss lernen`,
    gap: `
Das ist der Kollege, mit {dem,den,der} ich arbeite.|Это коллега, с которым я работаю.
Sie hat vergessen, mich {anzurufen,anrufen,zu anrufen}.|Она забыла мне позвонить.
{Als,Wenn,Wann} Mia klein war, wohnte sie am Meer.|Когда Миа была маленькой, она жила у моря.
Er lernt viel, {um,damit,dass} die Prüfung zu bestehen.|Он много учится, чтобы сдать экзамен.
Das Haus {wurde,hat,würde} 1920 gebaut.|Дом построили в 1920 году.
Ich interessiere mich {für,an,über} Geschichte.|Я интересуюсь историей.
Wir gehen spazieren, {obwohl,trotzdem,trotz} es regnet.|Мы идём гулять, хотя идёт дождь.`,
    form: `
Das ist einer der {schönsten} Orte am Rhein.|schön|Это одно из самых красивых мест на Рейне.
Er spricht gern mit {alten} Leuten.|alt|Он любит разговаривать с пожилыми людьми.
Wegen des {Regens} blieben wir zu Hause.|der Regen|Из-за дождя мы остались дома.
Als sie ankam, war der Zug schon {abgefahren}.|abfahren|Когда она пришла, поезд уже уехал.
Wenn wir mehr Zeit {hätten}, würden wir öfter kochen.|haben|Если бы у нас было больше времени, мы бы чаще готовили.
Sie freut sich auf {ihren} Urlaub.|ihr|Она с нетерпением ждёт своего отпуска.`,
    order: `
Kannst du mir sagen, wo meine Brille liegt?|Можешь сказать мне, где лежат мои очки?
Ich habe heute keine Lust zu kochen./Heute habe ich keine Lust zu kochen/Ich habe keine Lust heute zu kochen/Heute zu kochen habe ich keine Lust/Zu kochen habe ich heute keine Lust/Keine Lust habe ich heute zu kochen/Lust zu kochen habe ich heute keine|Мне сегодня не хочется готовить.
Er hat mir erzählt, dass er umziehen will./Mir hat er erzählt dass er umziehen will/Dass er umziehen will hat er mir erzählt|Он рассказал мне, что хочет переехать.
Das Fahrrad muss noch repariert werden./Noch muss das Fahrrad repariert werden/Repariert werden muss das Fahrrad noch/Repariert werden muss noch das Fahrrad|Велосипед ещё нужно починить.
Ich rufe dich an, bevor wir losfahren./Bevor wir losfahren rufe ich dich an/Dich rufe ich an bevor wir losfahren|Я позвоню тебе, прежде чем мы выедем.`,
    text: `
Meine Großmutter ist mit siebzig noch einmal zur Universität gegangen. Am Anfang lachten manche Studenten über ihren alten Rucksack, aber nach einem Semester wollten alle ihre Notizen kopieren. Heute ist sie vierundsiebzig und schreibt ihre Abschlussarbeit über Bienen.|За что студенты стали ценить бабушку?|За хорошие записи|За старый рюкзак|За мёд от её пчёл
Wegen Bauarbeiten bleibt die Turnhalle im Oktober geschlossen. Die Yogakurse finden in dieser Zeit im Gemeindehaus statt, die Uhrzeiten bleiben gleich. Bitte bringen Sie eigene Matten mit, denn dort gibt es keine.|Что изменится для тех, кто ходит на йогу?|Место занятий|Время занятий|Цена занятий
Vor zwei Jahren hat Tobias seinen Fernseher verkauft. Zuerst wusste er abends nicht, was er tun sollte. Dann fing er an, mit seinem Nachbarn Schach zu spielen. Inzwischen gibt es im Haus eine kleine Schachgruppe, und den Fernseher vermisst niemand.|К чему привело решение Тобиаса?|Соседи теперь играют вместе.|Тобиас скучает по телевизору.|Сосед купил себе новый телевизор.`,
  },
  B2: {
    words: `
übertreiben|преувеличивать|Man sollte die Gefahr nicht übertreiben.
der Widerspruch|противоречие|In seiner Aussage steckt ein Widerspruch.
die Zustimmung|одобрение|Der Vorschlag fand breite Zustimmung.
die Behauptung|утверждение|Für diese Behauptung gibt es keine Beweise.
überzeugend|убедительный|Ihr Argument klingt überzeugend.
der Schaden|ущерб|Der Sturm hat großen Schaden angerichtet.
vernachlässigen|пренебрегать|Du darfst deine Gesundheit nicht vernachlässigen.
zurückhaltend|сдержанный|Im Gespräch wirkte er sehr zurückhaltend.
zweifeln|сомневаться|Langsam beginne ich an dem Plan zu zweifeln.
die Ungleichheit|неравенство|Die soziale Ungleichheit wächst.
verschärfen|обострить|Dieser Brief könnte den Streit noch verschärfen.
beitragen|способствовать, вносить вклад|Jeder kann etwas dazu beitragen.
gewissenhaft|добросовестно|Sie erledigt jede Aufgabe gewissenhaft.
die Branche|отрасль|Die ganze Branche sucht Personal.
der Irrtum|заблуждение|Das ist ein weitverbreiteter Irrtum.
veraltet|устаревший|Diese Methode ist längst veraltet.
die Rücksicht|внимание к другим|Nehmen Sie bitte Rücksicht auf Ihre Nachbarn!
vorläufig|предварительный|Das Ergebnis ist nur vorläufig.
erwähnen|упомянуть|Das möchte ich nur kurz erwähnen.
die Ausnahme|исключение|Heute machen wir eine Ausnahme.`,
    listen: `
Ohne Ihren Hinweis wäre uns der Fehler nie aufgefallen.|Без вашей подсказки мы бы никогда не заметили ошибку.|Вы не сказали нам об ошибке, поэтому мы её не заметили.|Мы заметили ошибку раньше, чем вы нам сказали.
Die Veranstaltung dürfte kaum vor Mitternacht zu Ende sein.|Мероприятие вряд ли закончится до полуночи.|Мероприятие нужно закончить до полуночи.|Мероприятие, скорее всего, закончится до полуночи.
Er behauptet, den Brief nie bekommen zu haben.|Он утверждает, что не получал этого письма.|Он утверждает, что письмо пришло слишком поздно.|Он признаёт, что получил это письмо.
Selbst wenn wir sofort losfahren, kommen wir nicht mehr rechtzeitig an.|Даже если мы сейчас же выедем, мы всё равно опоздаем.|Если мы сейчас же выедем, мы ещё успеем.|Мы выехали сразу и приехали вовремя.
Das Stück wurde so oft verschoben, dass kaum noch jemand mit der Premiere rechnete.|Спектакль переносили так часто, что в премьеру уже почти никто не верил.|Премьеру перенесли, потому что билеты почти никто не купил.|Спектакль играли так часто, что на него уже почти никто не ходил.`,
    reply: `
Findest du nicht, dass wir die Miete fairer aufteilen sollten?|Doch, dein Zimmer ist ja viel kleiner.|Ja, ich habe die Miete gefunden.|Nein, die Wohnung liegt zentral.
Stört es Sie, wenn ich kurz telefoniere?|Nein, überhaupt nicht.|Ja, das Telefon ist neu.|Ich rufe Sie morgen zurück.
Sollten wir die Entscheidung nicht lieber vertagen?|Einverstanden, mir fehlen auch noch Zahlen.|Stimmt, die Tage werden kürzer.|Nein, ich habe mich nicht verspätet.
Das hättest du mir auch früher sagen können!|Stimmt, das war nicht in Ordnung von mir.|Gern, ich komme morgen früher.|Danke, ich stehe immer früh auf.
Ich fürchte, wir reden aneinander vorbei.|Dann erkläre ich noch einmal, was ich meine.|Ich komme gern bei dir vorbei.|Keine Angst, der Hund ist lieb.`,
    say: `
Was halten Sie von dem Vorschlag?|Я считаю его разумным.|Ich halte ihn für vernünftig.|(Ich) halte ihn~den (Vorschlag) für (sehr) vernünftig~sinnvoll/(Ich) finde ihn~den (Vorschlag) (sehr) vernünftig~sinnvoll/(Ich) (denke~finde~glaube) (dass) (meiner) (Meinung) (nach) er~der (Vorschlag) ist (sehr) vernünftig~sinnvoll
Kommst du am Wochenende mit?|Это зависит от погоды.|Das hängt vom Wetter ab.|(Das~es) hängt vom Wetter ab/(Das~es) kommt auf das Wetter an/(Das~es) kommt aufs Wetter (drauf) an/(Das~es) ist vom Wetter abhängig/Je nach Wetter
Warum ist Clara noch nicht da?|Наверное, она опоздала на автобус.|Sie hat wohl den Bus verpasst.|(Sie~Clara) hat wohl~wahrscheinlich~vermutlich~vielleicht~sicher~bestimmt den~ihren Bus verpasst/(Sie~Clara) wird~muss~dürfte~könnte~kann (wohl) den~ihren Bus verpasst haben
Schaffen Sie das bis Montag?|Да, если мне кто-нибудь поможет.|Ja, wenn mir jemand hilft.|(ich) (schaffe) (das~es) wenn~falls~sofern mir jemand hilft/(ich) (schaffe) (das~es) wenn~falls~sofern mir jemand helfen kann~würde/(ich) (schaffe) (das~es) (ich) wenn~falls~sofern Hilfe bekomme~habe`,
    gap: `
Das vor einem Jahr {eröffnete,eröffnende,eröffneten} Café ist schon wieder geschlossen.|Кафе, открытое год назад, уже снова закрыто.
Der Antrag {hätte,wäre,würde} früher gestellt werden müssen.|Заявление нужно было подать раньше.
Sie sagt, sie {habe,hast,haben} davon nichts gewusst.|Она говорит, что ничего об этом не знала.
Je länger er sprach, {desto,sondern,als} müder wurden wir.|Чем дольше он говорил, тем сильнее мы уставали.
{Aufgrund,Obwohl,Weil} des Streiks fallen viele Flüge aus.|Из-за забастовки отменены многие рейсы.
Das Problem lässt {sich,es,man} leicht lösen.|Эту проблему легко решить.
Alles, {was,das,wer} er sagt, klingt vernünftig.|Всё, что он говорит, звучит разумно.`,
    form: `
Die ständig {steigenden} Preise machen vielen Sorgen.|steigen|Постоянно растущие цены беспокоят многих.
Ohne deine Hilfe {hätten} wir das nie geschafft.|haben|Без твоей помощи мы бы никогда не справились.
Die Brücke muss dringend {repariert} werden.|reparieren|Мост нужно срочно отремонтировать.
Trotz {starker/starken} Schmerzen lief sie weiter.|stark|Несмотря на сильную боль, она побежала дальше.
Er tut so, als {wäre/sei} er krank.|sein|Он делает вид, что болен.
Von den Nachbarn wurde niemand {gefragt}.|fragen|Никого из соседей не спросили.`,
    order: `
Das hätten wir nicht von dir erwartet./Das hätten wir von dir nicht erwartet/Wir hätten das nicht von dir erwartet/Wir hätten das von dir nicht erwartet/Von dir hätten wir das nicht erwartet|Такого мы от тебя не ожидали.
Das ist, soweit ich weiß, nicht erlaubt./Soweit ich weiß ist das nicht erlaubt/Das ist nicht erlaubt soweit ich weiß|Насколько я знаю, это не разрешено.
Es lohnt sich nicht, darüber zu streiten./Darüber zu streiten lohnt es sich nicht/Darüber lohnt es sich nicht zu streiten|Спорить об этом нет смысла.
Wir haben weder Hunger noch Durst./Wir haben weder Durst noch Hunger/Weder Hunger noch Durst haben wir/Weder Durst noch Hunger haben wir|Мы не хотим ни есть, ни пить.
Das Paket dürfte morgen ankommen./Morgen dürfte das Paket ankommen/Ankommen dürfte das Paket morgen|Посылка, скорее всего, придёт завтра.`,
    text: `
Die Stadt Tiefenbach hat ihre Straßenlaternen so umgebaut, dass sie nachts nur noch leuchten, wenn jemand vorbeigeht. Kritiker hatten befürchtet, die Einwohner könnten sich unsicher fühlen. Nach einem Jahr zeigt eine Befragung jedoch das Gegenteil. Viele schlafen sogar besser, und der Stromverbrauch ist um ein Drittel gesunken.|Что показал опрос?|Опасения критиков не подтвердились.|Жители боятся выходить ночью.|Расходы на свет выросли.
Wer eine Sprache lernt, sollte Fehler nicht um jeden Preis vermeiden. Oft merken wir uns gerade das besonders gut, was wir zunächst falsch gemacht und dann korrigiert haben. Entscheidend ist allerdings, dass die Rückmeldung schnell kommt. Bleibt sie aus, kann sich der Fehler festsetzen.|Когда ошибка полезна?|Если её быстро исправить|Если её никто не заметит|Если повторить её много раз
Zwanzig Jahre lang führte Renate Lorenz die kleine Buchhandlung am Markt. Als sie in Rente gehen wollte, fand sich zunächst kein Nachfolger. Daraufhin gründeten siebzig Kunden einen Verein, kauften den Laden gemeinsam und verkaufen nun abwechselnd selbst. Frau Lorenz kommt immer noch jeden Tag, inzwischen allerdings nur zum Lesen.|Кто теперь продаёт книги?|Бывшие покупатели|Дочь госпожи Лоренц|Никто, магазин закрыт`,
  },
}
export const bank: Bank = { letters, levels, extras: "und also na ja nun bitte danke" }
