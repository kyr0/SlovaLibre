import {
  board, build, check, choose, dialogue, draw, fill, forms, match, nothing, order, paradigm, pictureGaps, read, rule, say, sort, story, truth, write,
  type Sheet,
} from "../../../exercises/sheet"

const pickForm = say("Какая форма верна?")
const pickWord = say("Какое слово подходит?")
const inOrder = say("Расставь реплики по порядку.")
const halves = say("Соедини половинки предложений.")
/** The past, the dative and longer talks, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const a2Sheets: Sheet[] = [
  {
    id: "a2-01", text: "Was machst du gern?", title: say("Хобби: *gern, lieber, am liebsten*"), cover: "Gitarre", tone: "teal",
    tasks: [
      rule({ title: say("«Люблю» одним словом"), text: say("Чтобы сказать, что тебе нравится какое-то занятие, поставь *gern* после глагола. *Lieber* значит «больше нравится», *am liebsten* «больше всего нравится»."), examples: ["Ich koche gern.|Я люблю готовить.", "Ich schwimme lieber im See.|Мне больше нравится плавать в озере.", "Am liebsten lese ich Krimis.|Больше всего я люблю читать детективы."] }),
      pictureGaps(["das Klavier: Jonas spielt {Klavier}.|Йонас играет на пианино.", "Fußball: Kira spielt {Fußball}.|Кира играет в футбол.", "Buch: Amira liest ein {Buch}.|Амира читает книгу.", "Fahrrad: Omar fährt {Fahrrad}.|Омар катается на велосипеде."], { how: say("После *spielen* не нужны ни предлог, ни артикль. Допиши предложения."), size: "sm", extra: ["Zeitung"] }),
      choose([["Von allen Sportarten mag ich Tennis …", "gern", "lieber", "+am liebsten"], ["Ich spiele … Schach als Karten.", "gern", "+lieber", "am liebsten"], ["Tanzt du? – Ja, sehr …!", "+gern", "lieber", "am liebsten"], ["Jonas badet im Winter nicht …, das Wasser ist ihm zu kalt.", "+gern", "lieber", "am liebsten"]], pickWord),
      write({ how: say("Чем тебе нравится заниматься в свободное время?"), help: ["In meiner Freizeit …", "Ich … gern …", "Am liebsten …"], lines: 3, model: "In meiner Freizeit höre ich gern Musik. Ich spiele auch Gitarre, aber noch nicht gut. Am Wochenende fahre ich gern Rad. Am liebsten treffe ich meine Freunde." }),
    ],
  },
  {
    id: "a2-02", text: "Was hast du gemacht?", title: say("Прошедшее время с *haben*"), cover: "Pizza", tone: "teal",
    tasks: [
      rule({ title: say("Глагол из двух частей"), text: say("*Haben* стоит на втором месте, причастие в самом конце. Многие причастия начинаются с *ge-*. Глаголы с *be-, ver-* и на *-ieren* обходятся без него."), examples: ["Wir haben Suppe gekocht.|Мы сварили суп.", "Sie hat einen Brief geschrieben.|Она написала письмо.", "Er hat die Pizza bezahlt.|Он заплатил за пиццу."] }),
      forms(["machen – {!gemacht}", "kaufen – {gekauft}", "arbeiten – {gearbeitet}", "verkaufen – {verkauft}", "besuchen – {besucht}", "telefonieren – {telefoniert}"], { how: say("Напиши причастие: с *ge-* или без?") }),
      match([["essen", "gegessen"], ["trinken", "getrunken"], ["lesen", "gelesen"], ["nehmen", "genommen"], ["sehen", "gesehen"], ["finden", "gefunden"]], { how: say("Эти причастия нужно запомнить. Соедини пары."), variant: "across" }),
      build(["Ich habe heute viel gelernt.;Heute habe ich viel gelernt.;Viel habe ich heute gelernt.|Сегодня я много занимался.", "Wir haben einen Film gesehen.;Einen Film haben wir gesehen.|Мы посмотрели фильм.", "Hast du meine Nachricht gelesen?|Ты прочитала моё сообщение?"]),
    ],
  },
  {
    id: "a2-03", text: "Wohin bist du gefahren?", title: say("Прошедшее время с *sein*"), cover: "Zug", tone: "teal",
    tasks: [
      rule({ title: say("Движение и перемена"), text: say("Если кто-то перемещается или меняет состояние, вместо *haben* стоит *sein*. Так же ведут себя *bleiben, passieren* и само *sein*."), examples: ["Wir sind nach Köln gefahren.|Мы съездили в Кёльн.", "Das Baby ist eingeschlafen.|Малыш уснул.", "Ich bin zu Hause geblieben.|Я остался дома."] }),
      sort([["er hat …", ["geschlafen", "gelacht", "gefrühstückt", "geschrieben"]], ["er ist …", ["gereist", "aufgestanden", "gekommen", "gestorben"]]], { how: say("*Hat* или *ist*? Распредели причастия.") }),
      story("Am Samstag {sind} wir früh aufgestanden und mit dem Zug nach Bremen {gefahren}. Dort {haben} wir in einem kleinen Café gefrühstückt. Danach {bin} ich zu Fuß durch die Altstadt {gegangen}, und Jonas {hat} ein Museum besucht. Am Ende {ist} er drei Stunden dort geblieben!", { extra: ["seid"] }),
      write({ how: say("Напиши, как прошли твои выходные."), help: ["Am Samstag bin ich …", "Danach habe ich …", "Wir sind …"], lines: 3, model: "Am Samstag bin ich lange im Bett geblieben. Danach habe ich die Wohnung geputzt. Am Sonntag sind wir an den See gefahren und haben dort gegrillt." }),
    ],
  },
  {
    id: "a2-04", text: "Wo warst du?", title: say("*War* и *hatte*"), cover: "Schule", tone: "teal",
    tasks: [
      rule({ title: say("Был и было"), text: say("По-русски «был» и «у меня был» похожи, а по-немецки это два глагола: *ich war* и *ich hatte*. В прошлом их чаще всего ставят именно в этой короткой форме."), examples: ["Ich war gestern krank.|Вчера я болел.", "Ich hatte Fieber.|У меня была температура."] }),
      paradigm([nothing, "sein", "haben"], [["ich", "{!war}", "{hatte}"], ["du", "{warst}", "{hattest}"], ["er, sie, es", "{war}", "{hatte}"], ["wir", "{waren}", "{hatten}"], ["ihr", "{wart}", "{hattet}"], ["sie, Sie", "{waren}", "{hatten}"]]),
      choose([[say("У меня была собака."), "Ich war ein Hund.", "+Ich hatte einen Hund."], [say("Мы были на море."), "+Wir waren am Meer.", "Wir hatten am Meer."], [say("У неё не было времени."), "Sie war keine Zeit.", "+Sie hatte keine Zeit."], [say("Вы были на работе?"), "+Wart ihr bei der Arbeit?", "Hattet ihr bei der Arbeit?"]], say("Какой перевод верный?")),
      dialogue(["Kate: Wo {warst} du am Wochenende?|Где ты был на выходных?", "Omar: Bei meinen Eltern. Meine Mutter {hatte} Geburtstag.|У родителей. У мамы был день рождения.", "Kate: Schön! {Hattet} ihr viele Gäste?|Здорово! У вас было много гостей?", "Omar: Ja, wir {waren} zwanzig Personen!|Да, нас было двадцать человек!"], { extra: ["hattest"] }),
    ],
  },
  {
    id: "a2-05", text: "Wem hilfst du?", title: say("Дательный падеж: кому?"), cover: "Oma", tone: "rose",
    tasks: [
      rule({ title: say("Меняется артикль"), text: say("По-русски меняется конец слова, а по-немецки прежде всего артикль. Во множественном числе существительное получает ещё и *-n*."), table: { head: [nothing, "der", "das", "die", say("мн. число")], rows: [[say("кто?"), "der Freund", "das Kind", "die Nachbarin", "die Kinder"], [say("кому?"), "dem Freund", "dem Kind", "der Nachbarin", "den Kindern"]] } }),
      forms(["der Bruder – {!dem} Bruder", "die Tochter – {der} Tochter", "das Mädchen – {dem} Mädchen", "die Freunde – {den} Freunden", "mein Vater – {meinem} Vater", "meine Mutter – {meiner} Mutter"], { how: say("Кому? Допиши слово в дательном падеже.") }),
      fill(["Lukas hilft {seinem Opa} im Garten.|Лукас помогает своему дедушке в саду.", "Die Kette gehört {meiner Schwester}.|Цепочка принадлежит моей сестре.", "Wir danken {den Nachbarn} für die Hilfe.|Мы благодарим соседей за помощь.", "Die Suppe schmeckt {dem Kind} nicht.|Ребёнку не нравится суп.", "Ich gratuliere {der Kollegin} zum Geburtstag.|Я поздравляю коллегу с днём рождения."], { how: say("Эти глаголы всегда требуют *wem?*, даже если по-русски «кого?». Допиши."), extra: ["das Kind"] }),
      choose([["Ich rufe … an.", "meiner Mutter", "+meine Mutter"], ["Sie hilft …", "+dem Mann", "den Mann"], ["Wir besuchen …", "dem Onkel", "+den Onkel"], ["Kate antwortet …", "+dem Lehrer", "den Lehrer"]], say("По-русски мы звоним «кому?», а *anrufen* требует *wen?*. Какая форма верна?")),
    ],
  },
  {
    id: "a2-06", text: "Mit dem Bus zur Arbeit", title: say("Предлоги с дательным падежом"), cover: "Bus", tone: "rose",
    tasks: [
      rule({ title: say("*Aus, bei, mit, nach, seit, von, zu*"), text: say("После этих предлогов всегда дательный падеж. Некоторые сливаются с артиклем: *bei dem* даёт *beim*, *von dem* даёт *vom*, *zu dem* даёт *zum*, *zu der* даёт *zur*."), examples: ["Ich fahre mit dem Bus.|Я еду на автобусе.", "Sie wohnt bei ihrer Tante.|Она живёт у тёти."] }),
      fill(["Er schneidet das Brot {mit} dem Messer.|Он режет хлеб ножом.", "{Seit} einem Jahr lerne ich Deutsch.|Я уже год учу немецкий.", "Ich komme gerade {vom} Zahnarzt.|Я только что от зубного врача.", "Im Sommer wohnen wir {bei} meinen Eltern.|Летом мы живём у моих родителей.", "Die Tomaten sind {aus} dem Garten.|Помидоры из сада."], { how: say("Какой предлог подходит?"), extra: ["für"] }),
      sort([["zum …", ["Bahnhof", "Arzt", "Supermarkt", "Rathaus"]], ["zur …", ["Arbeit", "Post", "Apotheke", "Haltestelle"]]], { how: say("*Zum* или *zur*? Вспомни артикль и распредели слова.") }),
      choose([["Ich fahre morgen … Berlin.", "+nach", "zu", "bei"], ["Ich gehe heute … meiner Freundin.", "nach", "+zu", "bei"], ["Wann kommst du … Hause?", "+nach", "zu", "in"], ["Wir müssen schnell … Supermarkt.", "nach", "zu", "+zum"]], say("Куда? Перед городами и странами без артикля стоит *nach*, перед людьми и местами *zu*.")),
    ],
  },
  {
    id: "a2-07", text: "Wo? Wohin?", title: say("Где и куда: один предлог, два падежа"), cover: "Sofa", tone: "rose",
    tasks: [
      rule({ title: say("На столе и на стол"), text: say("После *in, an, auf, unter, über, vor, hinter, neben, zwischen* решает вопрос. *Wo?* требует дательного падежа, *wohin?* винительного."), examples: ["Das Buch liegt auf dem Tisch.|Книга лежит на столе.", "Ich lege das Buch auf den Tisch.|Я кладу книгу на стол."] }),
      fill(["Die Jacke {hängt} im Schrank.|Куртка висит в шкафу.", "Ich {stelle} die Milch in den Kühlschrank.|Я ставлю молоко в холодильник.", "Die Katze {liegt} auf dem Sofa.|Кошка лежит на диване.", "Jonas {legt} den Schlüssel auf die Kommode.|Йонас кладёт ключ на комод.", "Die Vase {steht} am Fenster.|Ваза стоит у окна."], { how: say("Стоит, лежит, висит или ставит, кладёт? Допиши глагол."), extra: ["sitze"] }),
      choose([["Der Hund schläft unter … Tisch.", "den", "+dem", "der"], ["Häng das Bild bitte an … Wand!", "der", "+die", "den"], ["Die Kinder spielen hinter … Haus.", "das", "+dem", "den"], ["Wir gehen heute Abend in … Theater.", "dem", "+das", "den"], ["Stell die Blumen auf … Balkon!", "+den", "dem", "das"]], say("*Wo?* или *wohin?* Выбери артикль.")),
      draw(["Der Ball liegt unter dem Stuhl.", "Der Vogel sitzt auf dem Haus.", "Die Katze sitzt zwischen zwei Bäumen."], say("Прочитай и нарисуй.")),
    ],
  },
  {
    id: "a2-08", text: "Mich oder mir?", title: say("Местоимения в разных падежах"), cover: "Spiegel", tone: "rose",
    tasks: [
      rule({ title: say("Глагол решает"), text: say("На вопрос *wen?* отвечают *mich, dich, ihn*, на вопрос *wem?* отвечают *mir, dir, ihm*. Но немецкие глаголы не всегда ведут себя как русские."), examples: ["Ich brauche dich.|Ты мне нужен.", "Ich höre dir zu.|Я тебя слушаю."] }),
      paradigm(["wer?", "wen?", "wem?"], [["ich", "{!mich}", "{mir}"], ["du", "{dich}", "{dir}"], ["er", "{ihn}", "{ihm}"], ["sie", "{sie}", "{ihr}"], ["wir", "{uns}", "{uns}"], ["ihr", "{euch}", "{euch}"]]),
      choose([["Kannst du … bitte helfen?", "mich", "+mir"], ["Das Kleid steht … gut.", "sie", "+ihr"], ["Wir haben … zum Essen eingeladen.", "ihm", "+ihn"], ["Ich danke … für die Blumen!", "+dir", "dich"], ["Hörst du …? Die Verbindung ist schlecht.", "+mich", "mir"]], pickForm),
      dialogue(["Anna: Lukas, ich brauche {dich}!|Лукас, ты мне нужен!", "Lukas: Was ist los? Kann ich {dir} helfen?|Что случилось? Тебе помочь?", "Anna: Mein Bruder kommt. Ich muss {ihn} abholen.|Приезжает мой брат. Мне нужно его встретить.", "Lukas: Kein Problem. Wo wartet er auf {uns}?|Без проблем. Где он нас ждёт?", "Anna: Am Bahnhof. Ich schreibe {ihm} schnell.|На вокзале. Я быстро ему напишу."], { extra: ["mir"] }),
    ],
  },
  {
    id: "a2-09", text: "Ich rufe dich an", title: say("Глаголы с отделяемой приставкой"), cover: "Telefon", tone: "blue",
    tasks: [
      rule({ title: say("Приставка уходит в конец"), text: say("Ударная приставка отрывается от глагола и стоит в самом конце. С модальным глаголом слово снова целое. В причастии *ge* оказывается в середине."), examples: ["Der Film fängt um acht an.|Фильм начинается в восемь.", "Ich muss morgen früh aufstehen.|Завтра мне нужно рано встать.", "Ich habe meine Oma angerufen.|Я позвонила бабушке."] }),
      forms(["aufmachen – {!aufgemacht}", "einkaufen – {eingekauft}", "aufräumen – {aufgeräumt}", "abholen – {abgeholt}", "mitbringen – {mitgebracht}", "einladen – {eingeladen}"], { how: say("Напиши причастие.") }),
      fill(["Mach bitte das Fenster {zu}, mir ist kalt!|Закрой, пожалуйста, окно, мне холодно!", "Der Zug kommt um neun Uhr {an}.|Поезд прибывает в девять часов.", "Ich hole dich vom Flughafen {ab}.|Я встречу тебя в аэропорту.", "Kommst du heute Abend {mit}?|Пойдёшь сегодня вечером с нами?", "Wir ziehen im Mai {um}.|В мае мы переезжаем."], { how: say("Какой приставки не хватает?"), extra: ["vor"] }),
      build(["Er steht jeden_Tag um_sechs auf.;Jeden_Tag steht er um_sechs auf.;Um_sechs steht er jeden_Tag auf.;Er steht um_sechs jeden_Tag auf.|Он каждый день встаёт в шесть.", "Kannst du mich heute abholen?|Ты можешь меня сегодня забрать?", "Hast du schon eingekauft?|Ты уже купила продукты?"]),
    ],
  },
  {
    id: "a2-10", text: "Darf ich? Muss ich?", title: say("Можно, нужно, нельзя"), cover: "stopp", tone: "blue",
    tasks: [
      rule({ title: say("Осторожно: *nicht müssen*"), text: say("*Du musst nicht* не значит «нельзя». Это «не обязательно», а «нельзя» будет *du darfst nicht*."), table: { head: [say("глагол"), say("смысл"), say("пример")], rows: [["müssen", say("нужно"), "Ich muss arbeiten."], ["dürfen", say("можно, разрешено"), "Hier dürfen Kinder spielen."], ["nicht dürfen", say("нельзя"), "Man darf hier nicht parken."], ["nicht müssen", say("не обязательно"), "Du musst nicht warten."], ["sollen", say("кто-то велел"), "Ich soll viel trinken."]] } }),
      paradigm([nothing, "dürfen", "sollen", "müssen"], [["ich", "{!darf}", "{soll}", "{muss}"], ["du", "{darfst}", "{sollst}", "{musst}"], ["er, sie", "{darf}", "{soll}", "{muss}"], ["wir", "{dürfen}", "{sollen}", "{müssen}"], ["ihr", "{dürft}", "{sollt}", "{müsst}"]]),
      match([["Eintritt frei", "Man muss nichts bezahlen."], ["Bitte leise!", "Man darf nicht laut sprechen."], ["Hunde verboten", "Hunde dürfen nicht hinein."], ["Bitte klingeln", "Man soll auf die Klingel drücken."]], { how: say("Что означает табличка?") }),
      choose([["Bei Rot … man nicht über die Straße gehen.", "+darf", "muss"], ["Bleib liegen! Heute ist Sonntag, du … nicht aufstehen.", "+musst", "darfst"], ["Ich bin immer müde. Mein Arzt sagt, ich … mehr schlafen.", "darf", "+soll"], ["Mama, … ich noch ein Eis haben?", "+darf", "muss"], ["Wir … uns beeilen, der Bus fährt gleich ab!", "dürfen", "+müssen"]], say("Какой глагол подходит?")),
    ],
  },
  {
    id: "a2-11", text: "Was hast du vor?", title: say("Планы на будущее"), cover: "Koffer", tone: "blue",
    tasks: [
      rule({ title: say("Будущее: два способа"), text: say("О планах чаще говорят в настоящем времени и добавляют *morgen* или *nächste Woche*. *Werden* с инфинитивом подходит для прогнозов и обещаний. Без инфинитива *werden* значит «становиться»."), examples: ["Nächste Woche fliegen wir nach Rom.|На следующей неделе мы летим в Рим.", "Es wird bald regnen.|Скоро пойдёт дождь.", "Mia wird Ärztin.|Мия станет врачом."] }),
      forms(["ich {!werde}", "du {wirst}", "er, sie, es {wird}", "wir {werden}", "ihr {werdet}", "sie, Sie {werden}"], { how: say("Допиши формы глагола *werden*."), columns: 3 }),
      order(["heute Abend|сегодня вечером", "morgen früh|завтра утром", "übermorgen|послезавтра", "in einer Woche|через неделю", "in einem Monat|через месяц", "nächstes Jahr|в следующем году"], say("Что наступит раньше? Расставь по порядку.")),
      write({ how: say("Какие у тебя планы на лето?"), help: ["Im Juli fahre ich …", "Vielleicht werde ich …", "Ich möchte auch …"], lines: 3, model: "Im Juli fahre ich mit meiner Schwester nach Georgien. Wir möchten in den Bergen wandern. Im August bleibe ich zu Hause. Vielleicht werde ich endlich schwimmen lernen." }),
    ],
  },
  {
    id: "a2-12", text: "Kommst du zu meiner Party?", title: say("Пригласить и ответить"), cover: "Kuchen", tone: "blue",
    tasks: [
      read([{ kind: "chat", title: "Amira", text: "Hi Jonas! Am Freitag grillen wir bei uns im Garten. Bring bitte etwas zu trinken mit. Kommst du?" }, { kind: "mail", title: "Unsere Hochzeit", text: "Liebe Frau Krüger, wir laden Sie herzlich zu unserer Hochzeit am 6. Juni ein. Bitte antworten Sie bis Ende April. Lena und Paul Brandt" }, { kind: "notice", title: "Liebe Nachbarn!", text: "Am Sonntag um 15 Uhr trinken wir zusammen Kaffee im Hof. Kuchen ist da! Bringen Sie bitte nur eine Tasse mit. Familie Yilmaz" }], [[say("Здесь нужно ответить до определённого срока."), "B"], [say("Здесь просят принести напитки."), "A"], [say("Здесь понадобится своя посуда."), "C"]], say("Прочитай приглашения. Какое подходит?")),
      sort([[say("Соглашаешься"), ["Ja, sehr gern!", "Super, ich bin dabei!", "Vielen Dank, ich komme!"]], [say("Отказываешься"), ["Leider kann ich nicht.", "Schade, da arbeite ich.", "Vielleicht beim nächsten Mal."]]], { how: say("Согласие или отказ? Распредели ответы.") }),
      order(["Hallo Omar! Hast du am Samstag Zeit?|Привет, Омар! У тебя есть время в субботу?", "Ja, warum?|Да, а что?", "Ich habe Geburtstag und mache eine Party.|У меня день рождения, я устраиваю вечеринку.", "Toll! Wann soll ich kommen?|Здорово! Когда приходить?", "Um acht. Bring gute Laune mit!|В восемь. Захвати хорошее настроение!"], inOrder),
      write({ how: say("Ответь на приглашение."), situation: "Hallo! Ich mache am Sonntag ein Picknick im Park. Kommst du auch?", points: [say("Поблагодари."), say("Скажи, что придёшь."), say("Спроси, во сколько встреча и что принести.")], lines: 2, model: "Hallo Mia! Danke für die Einladung, ich komme sehr gern. Um wie viel Uhr treffen wir uns? Soll ich etwas mitbringen? Bis Sonntag!" }),
    ],
  },
  {
    id: "a2-13", text: "Wann hast du Geburtstag?", title: say("Даты и дни рождения"), cover: "Geburtstag", tone: "violet",
    tasks: [
      rule({ title: say("Какое число? Какого числа?"), text: say("Дата это порядковое число: до 19 с *-te*, от 20 с *-ste*. «Какого числа?» это *am* и окончание *-ten* или *-sten*."), table: { head: [nothing, say("Какое число?"), say("Какого числа?")], rows: [["1.", "der erste Mai", "am ersten Mai"], ["3.", "der dritte Mai", "am dritten Mai"], ["7.", "der siebte Mai", "am siebten Mai"], ["20.", "der zwanzigste Mai", "am zwanzigsten Mai"]] } }),
      match([["der erste Januar", say("Новый год")], ["der erste Mai", say("День труда")], ["der dritte Oktober", say("День немецкого единства")], ["der vierundzwanzigste Dezember", say("Сочельник в Германии")]], { how: say("Какой это праздник?") }),
      choose([[{ heard: "Mein Zug fährt am dritten Mai." }, "+3.5.", "13.5.", "30.5."], [{ heard: "Lena hat am sechzehnten August Geburtstag." }, "6.8.", "+16.8.", "26.8."], [{ heard: "Der Kurs beginnt am zwölften Februar." }, "2.2.", "+12.2.", "20.2."], [{ heard: "Heute ist der achtundzwanzigste Juni." }, "8.6.", "18.6.", "+28.6."]], say("Послушай. Какая это дата?")),
      fill(["Heute ist der {zehnte} August.|Сегодня десятое августа.", "Mein Sohn ist am {fünften} März geboren.|Мой сын родился пятого марта.", "Das Fest geht vom ersten {bis} zum vierten Juli.|Праздник идёт с первого по четвёртое июля.", "Herzlichen Glückwunsch {zum} Geburtstag!|Поздравляю с днём рождения!", "Ich wünsche dir viel {Glück}!|Желаю тебе счастья!"], { extra: ["zehnten"] }),
    ],
  },
  {
    id: "a2-14", text: "Größer, schneller, besser", title: say("Сравниваем"), cover: "Elefant", tone: "violet",
    tasks: [
      rule({ title: say("Быстрее, чем …"), text: say("К прилагательному добавляется *-er*, а короткие слова часто получают умлаут. Слово *mehr* здесь не нужно. «Чем» это *als*, а «такой же, как» это *so … wie*."), examples: ["Der Zug ist schneller als der Bus.|Поезд быстрее автобуса.", "Mein Zimmer ist so groß wie deins.|Моя комната такая же большая, как твоя."] }),
      forms(["klein – {!kleiner}", "billig – {billiger}", "alt – {älter}", "kalt – {kälter}", "teuer – {teurer}", "dunkel – {dunkler}"], { how: say("Напиши сравнительную степень.") }),
      match([["gut", "besser"], ["viel", "mehr"], ["gern", "lieber"], ["hoch", "höher"], ["nah", "näher"]], { how: say("Эти формы особые. Соедини пары."), variant: "across" }),
      truth([["Elefant: Ein Elefant ist schwerer als ein Löwe.|Слон тяжелее льва.", true], ["Mond: Der Mond ist größer als die Sonne.|Луна больше Солнца.", false], ["Erdbeere: Eine Erdbeere ist kleiner als eine Ananas.|Клубника меньше ананаса.", true], ["Fahrrad: Ein Fahrrad ist so schnell wie ein Flugzeug.|Велосипед такой же быстрый, как самолёт.", false]]),
    ],
  },
  {
    id: "a2-15", text: "Der höchste Berg", title: say("Самый, самая, самое"), cover: "Hügel", tone: "violet",
    tasks: [
      rule({ title: say("С артиклем или с *am*"), text: say("Перед существительным стоит *der, die, das* и форма на *-ste*. Без существительного говорят *am* и форма на *-sten*."), examples: ["Das ist der schönste Platz der Stadt.|Это самая красивая площадь города.", "Im Juli ist es am wärmsten.|Теплее всего в июле."] }),
      paradigm([nothing, say("сравнительная"), say("превосходная")], [["schnell", "{!schneller}", "am {schnellsten}"], ["warm", "{wärmer}", "am {wärmsten}"], ["lang", "{länger}", "am {längsten}"], ["gut", "{besser}", "am {besten}"], ["viel", "{mehr}", "am {meisten}"], ["hoch", "{höher}", "am {höchsten}"]]),
      read([{ kind: "news", title: "Rekorde in Deutschland", text: "Der höchste Berg in Deutschland ist die Zugspitze: Sie ist 2962 Meter hoch. Der größte See heißt Bodensee. An ihm liegen drei Länder: Deutschland, Österreich und die Schweiz. Die größte Stadt ist Berlin mit fast vier Millionen Menschen. Am ältesten ist vielleicht Trier. Diese Stadt gibt es schon seit mehr als 2000 Jahren!" }], [], say("Прочитай о рекордах.")),
      choose([[say("Что такое *Zugspitze*?"), "ein Fluss", "+ein Berg", "ein Zug"], [say("Сколько стран лежит у озера *Bodensee*?"), "zwei", "+drei", "vier"], [say("Чем известен Трир?"), "+Die Stadt ist sehr alt.", "Die Stadt ist sehr groß.", "Die Stadt liegt sehr hoch."]]),
    ],
  },
  {
    id: "a2-16", text: "Was fehlt Ihnen?", title: say("У врача"), cover: "Arzt", tone: "violet",
    tasks: [
      match([["Ich habe Husten.", "Trinken Sie warmen Tee."], ["Ich kann abends nicht einschlafen.", "Trinken Sie nach 15 Uhr keinen Kaffee."], ["Ich habe mich geschnitten.", "Hier ist ein Pflaster."], ["Mein Rücken tut weh.", "Sitzen Sie nicht so viel."]], { how: say("Какой совет подходит?") }),
      dialogue(["Ärztin: Guten Tag! Was {fehlt} Ihnen?|Здравствуйте! Что вас беспокоит?", "Omar: Ich habe {Halsschmerzen} und Fieber.|У меня боль в горле и температура.", "Ärztin: {Seit} wann haben Sie das?|Давно это у вас?", "Omar: Seit drei {Tagen}.|Уже три дня.", "Ärztin: Ich schreibe Ihnen ein {Rezept}. Bleiben Sie bitte im Bett.|Я выпишу вам рецепт. Оставайтесь, пожалуйста, в постели."], { extra: ["Tage"] }),
      choose([["Meine Beine … weh.", "tut", "+tun"], ["… tut der Kopf weh.", "+Mir", "Ich", "Mich"], ["Ich … Rückenschmerzen.", "+habe", "bin", "tue"], ["Nehmen Sie die Tabletten … dem Essen.", "+nach", "seit", "von"]], pickWord),
      write({ how: say("Ты болеешь. Напиши на работу."), help: ["Leider bin ich krank.", "Ich habe …", "Ich kann bis … nicht kommen."], lines: 3, model: "Guten Morgen, Frau Lang! Leider bin ich krank. Ich habe Fieber und gehe heute zum Arzt. Ich kann bis Mittwoch nicht kommen. Viele Grüße, Anna" }),
    ],
  },
  {
    id: "a2-17", text: "Am Bahnhof", title: say("На вокзале"), cover: "Fahrkarte", tone: "orange",
    tasks: [
      read([{ kind: "notice", text: "Der Zug nach Leipzig fährt heute von Gleis 7 und nicht von Gleis 4." }, { kind: "notice", text: "Wegen Bauarbeiten fahren heute keine Züge nach Potsdam. Bitte nehmen Sie den Bus vor dem Bahnhof." }, { kind: "notice", text: "Dieser Automat nimmt nur Karten und kein Bargeld." }], [[say("С наличными здесь билет не купить."), "C"], [say("Здесь нужно перейти на другой путь."), "A"], [say("Здесь придётся ехать другим транспортом."), "B"]], say("Прочитай объявления. Какое подходит?")),
      fill(["Einmal nach Dresden, hin und {zurück}, bitte.|Один билет до Дрездена, туда и обратно, пожалуйста.", "Von welchem {Gleis} fährt der Zug ab?|С какого пути отправляется поезд?", "Der Zug hat zehn Minuten {Verspätung}.|Поезд опаздывает на десять минут.", "Muss ich in Hannover {umsteigen}?|Мне нужно пересаживаться в Ганновере?", "Entschuldigung, ist dieser {Platz} noch frei?|Извините, это место свободно?"], { extra: ["Fahrplan"] }),
      build(["Wann fährt der nächste Zug nach_Köln?;Wann fährt nach_Köln der nächste Zug?|Когда идёт следующий поезд до Кёльна?", "Ich möchte gern am_Fenster sitzen.;Am_Fenster möchte ich gern sitzen.;Gern möchte ich am_Fenster sitzen.|Я бы хотела сидеть у окна.", "Kommt der Zug pünktlich an?|Поезд прибудет вовремя?"]),
      order(["Omar kauft am Automaten eine Fahrkarte.|Омар покупает билет в автомате.", "Dann sucht er das richtige Gleis.|Потом он ищет нужный путь.", "Der Zug kommt, und Omar steigt ein.|Приходит поезд, и Омар садится в него.", "Während der Fahrt zeigt er seine Fahrkarte.|В дороге он показывает билет.", "Nach zwei Stunden steigt er in Ulm aus.|Через два часа он выходит в Ульме."], say("Расставь этапы поездки по порядку.")),
    ],
  },
  {
    id: "a2-18", text: "Im Hotel", title: say("В гостинице"), cover: "Zimmerschlüssel", tone: "orange",
    tasks: [
      dialogue(["Rezeption: Herzlich willkommen! Haben Sie {reserviert}?|Добро пожаловать! Вы бронировали номер?", "Kate: Ja, ein {Einzelzimmer} für drei Nächte.|Да, одноместный номер на три ночи.", "Rezeption: Füllen Sie bitte dieses {Formular} aus.|Заполните, пожалуйста, этот бланк.", "Kate: Gern. Ist das {Frühstück} inklusive?|Хорошо. Завтрак включён?", "Rezeption: Ja, von sieben {bis} zehn Uhr.|Да, с семи до десяти часов."], { extra: ["Doppelzimmer"] }),
      match([["Die Dusche ist kaputt.", say("Помыться не получится.")], ["Es gibt keine Handtücher.", say("Нечем вытереться.")], ["Die Heizung geht nicht.", say("В номере холодно.")], ["Nebenan ist es sehr laut.", say("Уснуть невозможно.")], ["Das WLAN funktioniert nicht.", say("Нет интернета.")]], { how: say("Что не так? Соедини жалобу и проблему.") }),
      board(say("Гостья звонит в отель: *Ich habe meine Kamera, mein Buch, meine Zahnbürste, meine Jacke, mein Ladegerät und meinen Schirm vergessen.* Отметь её вещи."), ["die Kamera", "Buch", "die Zahnbürste", "die Jacke", "das Ladegerät", "der Schirm"], ["der Koffer", "das Handy", "der Spiegel", "die Seife", "Uhr", "die Mütze"]),
      write({ how: say("Напиши в отель: тебе нужен номер."), points: [say("Сколько вас?"), say("С какого по какое число?"), say("Задай один вопрос.")], lines: 4, model: "Guten Tag! Ich möchte ein Doppelzimmer vom 3. bis zum 6. August reservieren. Haben Sie einen Parkplatz? Vielen Dank und freundliche Grüße, Anna Wolkowa" }),
    ],
  },
  {
    id: "a2-19", text: "Die blaue Hose", title: say("Одежда и окончания прилагательных"), cover: "Hose", tone: "orange",
    tasks: [
      rule({ title: say("Род нужно показать один раз"), text: say("После *der, die, das* прилагательное получает *-e*. Слово *ein* рода не показывает, и это делает прилагательное: *ein roter Rock*. На вопрос *wen?* в мужском роде и во множественном числе после *die* стоит *-en*."), table: { head: [nothing, "der", "die", "das"], rows: [["wer? was?", "der rote Rock", "die rote Jacke", "das rote Kleid"], ["wer? was?", "ein roter Rock", "eine rote Jacke", "ein rotes Kleid"], ["wen? was?", "einen roten Rock", "eine rote Jacke", "ein rotes Kleid"]] } }),
      pictureGaps(["Hemd: ein neu{es} Hemd|новая рубашка", "Mütze: eine warm{e} Mütze|тёплая шапка", "Schirm: ein groß{er} Schirm|большой зонт", "Rucksack: ein klein{er} Rucksack|маленький рюкзак", "Jacke: eine leicht{e} Jacke|лёгкая куртка", "T-Shirt: ein dünn{es} T-Shirt|тонкая футболка"], { how: say("Допиши окончания.") }),
      choose([["Ich suche einen … Mantel.", "langer", "+langen", "langes"], ["Die … Schuhe sind mir zu klein.", "braune", "+braunen", "brauner"], ["Wo ist meine … Brille?", "+neue", "neuer", "neues"], ["Der … Schal kostet nur zehn Euro.", "+grüne", "grüner", "grünen"]], pickForm),
      fill(["Kann ich das Kleid {anprobieren}?|Можно примерить платье?", "Haben Sie die Bluse auch in {Größe} 38?|У вас есть эта блузка 38-го размера?", "Der Rock {passt} mir nicht, er ist zu eng.|Юбка мне не подходит, она узкая.", "Rot {steht} dir sehr gut!|Красный тебе очень идёт!", "Das ist mir zu {teuer}.|Это для меня слишком дорого."], { extra: ["kostet"] }),
    ],
  },
  {
    id: "a2-20", text: "Weil, denn, deshalb", title: say("Причина и следствие"), cover: "Schirm", tone: "orange",
    tasks: [
      rule({ title: say("Следи за глаголом"), text: say("*Weil* и *denn* называют причину, *deshalb* следствие. Смысл у *weil* и *denn* один, а порядок слов разный."), table: { head: [say("слово"), say("где глагол?"), say("пример")], rows: [["weil", say("в самом конце"), "Ich schlafe, weil ich müde bin."], ["denn", say("на обычном месте"), "Ich schlafe, denn ich bin müde."], ["deshalb", say("сразу после *deshalb*"), "Ich bin müde, deshalb schlafe ich."]] } }),
      choose([["Ich esse nichts, … ich keinen Hunger habe.", "+weil", "denn", "deshalb"], ["Es schneit, … nehme ich die U-Bahn.", "weil", "denn", "+deshalb"], ["Wir bleiben hier, … das Wetter ist schlecht.", "weil", "+denn", "deshalb"], ["Er lernt Spanisch, … seine Frau aus Peru kommt.", "+weil", "denn", "deshalb"]], pickWord),
      match([["Amira ist glücklich,", "weil sie die Prüfung geschafft hat."], ["Der Kühlschrank ist leer,", "deshalb müssen wir einkaufen."], ["Jonas bleibt heute im Bett,", "denn er hat hohes Fieber."], ["Lukas hat den Bus verpasst,", "deshalb kommt er eine Stunde später."]], { how: halves }),
      build(["Ich lerne Deutsch, weil ich in_Wien arbeite.|Я учу немецкий, потому что работаю в Вене.", "Er ist krank, deshalb bleibt er zu_Hause.|Он болеет, поэтому остаётся дома.", "Wir gehen nicht raus, weil es zu_kalt ist.|Мы не идём на улицу, потому что слишком холодно."]),
    ],
  },
  {
    id: "a2-21", text: "Ich hoffe, dass du kommst", title: say("*Dass* и *wenn*"), cover: "Idee", tone: "red",
    tasks: [
      rule({ title: say("Глагол ждёт в конце"), text: say("*Dass* значит «что», *wenn* значит «если» или «когда». После них глагол стоит в самом конце. Если предложение начинается с *wenn*, то сразу после запятой идёт второй глагол."), examples: ["Ich weiß, dass du recht hast.|Я знаю, что ты прав.", "Wenn es regnet, bleiben wir hier.|Если пойдёт дождь, мы останемся здесь."] }),
      choose([["Ich glaube, … Mia heute arbeitet.", "+dass", "was"], ["Weißt du, … er morgen macht?", "dass", "+was"], ["Schön, … du da bist!", "+dass", "was"], ["Ich verstehe nicht, … du sagst.", "dass", "+was"]], say("Русское «что» бывает разным. *Dass* или *was*?")),
      match([["Wenn ich Kopfschmerzen habe,", "nehme ich eine Tablette."], ["Wenn die Ampel rot ist,", "muss man stehen bleiben."], ["Wenn du so laut singst,", "wacht das Baby auf."], ["Wenn es schneit,", "bauen die Kinder einen Schneemann."]], { how: halves }),
      build(["Ich glaube, dass der Film um_acht beginnt.|Я думаю, что фильм начинается в восемь.", "Sag ihm, dass ich später komme.|Скажи ему, что я приду позже.", "Wenn du Zeit hast, ruf mich an.|Если будет время, позвони мне."]),
    ],
  },
  {
    id: "a2-22", text: "Ich freue mich", title: say("Возвратные глаголы"), cover: "Seife", tone: "red",
    tasks: [
      rule({ title: say("Наше «-ся» меняется"), text: say("Русское «-ся» одинаково для всех, а немецкое *mich, dich, sich* зависит от лица. Если в предложении есть ещё и предмет, стоит дательный падеж: *mir, dir*."), examples: ["Ich wasche mich.|Я моюсь.", "Ich wasche mir die Hände.|Я мою руки."] }),
      paradigm([nothing, say("радоваться"), say("чистить зубы")], [["ich", "freue {!mich}", "putze {mir} die Zähne"], ["du", "freust {dich}", "putzt {dir} die Zähne"], ["er, sie", "freut {sich}", "putzt {sich} die Zähne"], ["wir", "freuen {uns}", "putzen {uns} die Zähne"], ["ihr", "freut {euch}", "putzt {euch} die Zähne"]]),
      match([["sich erkälten", say("простудиться")], ["sich ausruhen", say("отдыхать")], ["sich unterhalten", say("беседовать")], ["lachen", say("смеяться")], ["lernen", say("учиться")]], { how: say("*Sich* и «-ся» совпадают не всегда. Соедини слова с переводом.") }),
      fill(["Beeil {dich}, der Zug wartet nicht!|Поторопись, поезд ждать не будет!", "Ich interessiere {mich} für Musik.|Я интересуюсь музыкой.", "Habt ihr {euch} schon kennengelernt?|Вы уже познакомились?", "Jonas hat {sich} den Arm gebrochen.|Йонас сломал себе руку.", "Kannst du {dir} das vorstellen?|Ты можешь себе это представить?"], { extra: ["ihn"] }),
    ],
  },
  {
    id: "a2-23", text: "Komm! Kommen Sie!", title: say("Просим и советуем"), cover: "Tür", tone: "red",
    tasks: [
      rule({ title: say("Три способа попросить"), text: say("К другу обращаются без *du* и без *-st*, к нескольким друзьям с *-t*, но без *ihr*. Вежливая просьба выглядит как вопрос: *Kommen Sie!*"), table: { head: [nothing, "du", "ihr", "Sie"], rows: [["nehmen", "Nimm!", "Nehmt!", "Nehmen Sie!"], ["schlafen", "Schlaf!", "Schlaft!", "Schlafen Sie!"], ["sein", "Sei leise!", "Seid leise!", "Seien Sie leise!"]] } }),
      paradigm([nothing, "du", "ihr", "Sie"], [["warten", "{!Warte}!", "{Wartet}!", "{Warten} Sie!"], ["lesen", "{Lies}!", "{Lest}!", "{Lesen} Sie!"], ["helfen", "{Hilf}!", "{Helft}!", "{Helfen} Sie!"], ["fahren", "{Fahr/Fahre}!", "{Fahrt}!", "{Fahren} Sie!"]]),
      match([["Bedien dich!", say("Ты угощаешь друга.")], ["Pass auf!", say("Кто-то не смотрит под ноги.")], ["Mach dir keine Sorgen!", say("Кто-то волнуется.")], ["Lass mich in Ruhe!", say("Кто-то тебе надоел.")]], { how: say("Когда так говорят?") }),
      order(["Fenster zu!|Закрыть окно!", "Mach das Fenster zu.|Закрой окно.", "Mach bitte das Fenster zu.|Закрой, пожалуйста, окно.", "Könntest du bitte das Fenster zumachen?|Ты не мог бы закрыть окно?"], say("От самой резкой просьбы к самой вежливой: расставь по порядку.")),
    ],
  },
  {
    id: "a2-24", text: "Liebe Anna, …", title: say("Письмо подруге"), cover: "E-Mail", tone: "green",
    tasks: [
      read([{ kind: "mail", title: "Viele Grüße aus Freiburg", text: "Liebe Anna,\nwie geht es dir? Ich wohne jetzt seit zwei Monaten in Freiburg. Die Stadt ist kleiner als Berlin, aber viel grüner. Meine Wohnung liegt im dritten Stock, und vom Balkon kann ich die Berge sehen. Ich arbeite in einer Bäckerei. Leider muss ich schon um vier Uhr aufstehen! Am Wochenende wandere ich oft mit meiner Nachbarin Amira. Wann besuchst du mich? Du kannst bei mir auf dem Sofa schlafen.\nLiebe Grüße\nMia" }], [], say("Прочитай письмо Мии.")),
      truth([["Mia wohnt seit einem Jahr in Freiburg.|Мия уже год живёт во Фрайбурге.", false], ["Vom Balkon sieht man die Berge.|С балкона видны горы.", true], ["Mia kann morgens lange schlafen.|Утром Мия может долго спать.", false], ["Anna darf bei Mia übernachten.|Анна может переночевать у Мии.", true]]),
      order(["Liebe Mia,|Дорогая Мия,", "danke für deine E-Mail!|спасибо за твоё письмо!", "Ich habe mich sehr darüber gefreut.|Оно меня очень обрадовало.", "Im Mai habe ich Urlaub und komme gern zu dir.|В мае у меня отпуск, и я с удовольствием приеду к тебе.", "Bis bald und viele Grüße, Anna|До скорой встречи и всего хорошего, Анна"], say("Расставь части ответа по порядку.")),
      write({ how: say("Расскажи в письме о своём городе."), points: [say("Какой он: большой, зелёный, шумный?"), say("Что тебе там нравится?"), say("Пригласи друга или подругу в гости.")], lines: 5, model: "Lieber Paul, ich wohne in einer kleinen Stadt am Meer. Im Sommer ist es hier laut, aber im Winter ist es wunderbar ruhig. Am besten gefällt mir der alte Hafen. Dort gibt es den besten Fisch! Komm mich bald besuchen. Viele Grüße, Lena" }),
    ],
  },
  {
    id: "a2-25", text: "Das kann ich!", title: say("Вот что ты теперь умеешь"), cover: "super", tone: "green",
    tasks: [
      choose([["Gestern … ich nach Hamburg gefahren.", "habe", "+bin", "war"], ["Ich helfe … Tochter bei den Hausaufgaben.", "meine", "+meiner", "meinen"], ["Leg den Brief bitte auf … Tisch.", "+den", "dem", "der"], ["Mein Koffer ist schwerer … deiner.", "wie", "+als", "dass"], ["Ich freue …, dass du hier bist.", "mir", "+mich", "sich"], ["Wir sind müde, weil wir so lange …", "haben gearbeitet", "+gearbeitet haben", "gearbeitet"]], pickForm),
      fill(["Wann {holst} du mich ab?|Когда ты за мной заедешь?", "Als Kind {hatte} ich lange Haare.|В детстве у меня были длинные волосы.", "Das war der {schönste} Tag des Jahres!|Это был самый прекрасный день года!", "Hier {darf} man nicht rauchen.|Здесь нельзя курить."], { extra: ["muss"] }),
      check([say("рассказать, что было вчера и что будет завтра."), say("пригласить в гости и ответить на приглашение."), say("объяснить врачу, что болит."), say("сравнить две вещи и объяснить почему.")]),
    ],
  },
]
