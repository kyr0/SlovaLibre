import {
  board, build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, pictureGaps, read, rule, say, sort, story, truth, whichWord, write,
  type Sheet,
} from "../../../exercises/sheet"

const pickForm = say("Какая форма верна?")
const inOrder = say("Расставь реплики по порядку.")
const plural = say("мн. число")
/** From greetings to short notes, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const a1Sheets: Sheet[] = [
  {
    id: "a1-01", text: "Hallo!", title: say("Здороваемся и прощаемся"), cover: "hallo", tone: "teal",
    tasks: [
      rule({
        title: say("*du* или *Sie*"),
        text: say("*Du* это ты, *Sie* это вы. Вежливое *Sie* всегда пишут с большой буквы, и одному человеку, и нескольким."),
        examples: ["Wie geht es dir?|Как у тебя дела?", "Wie geht es Ihnen?|Как у вас дела?"],
      }),
      sort([[say("другу"), ["Hallo!", "Tschüss!", "Und dir?", "Danke dir!"]], [say("вежливо, на «вы»"), ["Guten Tag!", "Auf Wiedersehen!", "Und Ihnen?", "Ich danke Ihnen!"]]], { how: say("Кому ты это скажешь? Разложи фразы.") }),
      match([["Guten Morgen!", say("Восемь часов утра.")], ["Guten Abend!", say("Семь часов вечера.")], ["Gute Nacht!", say("Ты идёшь спать.")], ["Bis morgen!", say("Вы увидитесь завтра.")], ["Schönes Wochenende!", say("Сегодня пятница, уроки кончились.")]], { how: say("Когда так говорят?") }),
      dialogue(["Lukas: Hallo, Amira! Wie {geht} es dir?|Привет, Амира! Как у тебя дела?", "Amira: {Danke}, gut! Und dir?|Спасибо, хорошо! А у тебя?", "Lukas: Mir geht es {auch} gut. Bis morgen!|У меня тоже всё хорошо. До завтра!", "Amira: {Tschüss}, Lukas!|Пока, Лукас!"], { extra: ["schlecht"] }),
    ],
  },
  {
    id: "a1-02", text: "Wie heißt du?", title: say("Знакомимся"), cover: "heißen", tone: "teal",
    tasks: [
      rule({
        title: say("Меня зовут или я зовусь?"),
        text: say("По-русски тебя зовут, а по-немецки ты «зовёшься» сам: *ich heiße, du heißt, er heißt, Sie heißen*. Слово *mich* здесь не нужно."),
        examples: ["Ich heiße Anna.", "Wie heißt er?"],
      }),
      match([["Wie heißt du?", say("Как тебя зовут?")], ["Wie heißen Sie?", say("Как вас зовут?")], ["Wer bist du?", say("Кто ты?")], ["Freut mich sehr!", say("Очень приятно!")], ["Und du?", say("А ты?")]]),
      order(["Hallo! Ich heiße Kate. Wie heißt du?|Привет! Меня зовут Кейт. Как тебя зовут?", "Ich heiße Omar. Freut mich!|Меня зовут Омар. Очень приятно!", "Freut mich auch! Woher kommst du, Omar?|Мне тоже! Откуда ты, Омар?", "Aus Hamburg. Und du?|Из Гамбурга. А ты?", "Ich komme aus London.|Я из Лондона."], inOrder),
      write({ how: say("Познакомься с группой. Напиши три коротких предложения."), help: ["Hallo! Ich heiße …", "Ich komme aus …", "Ich wohne in …", "Freut mich!"], lines: 3, model: "Hallo! Ich heiße Tanja. Ich komme aus Russland und wohne in Köln. Freut mich!" }),
    ],
  },
  {
    id: "a1-03", text: "Wer ist das? Was ist das?", title: say("Кто это? Что это?"), cover: "Hund", tone: "teal",
    tasks: [
      rule({
        title: say("Без *ist* предложения нет"),
        text: say("«Это кот» по-немецки будет *Das ist ein Kater*, с глаголом *ist*. О людях спрашивают *wer*, а о вещах и животных *was*, хотя по-русски про собаку мы спросим «кто это?»."),
        examples: ["Wer ist das?", "Was ist das?"],
      }),
      pictureGaps(["Mann: Das ist ein {Mann}.", "Fisch: Das ist ein {Fisch}.", "Handy: Das ist ein {Handy}.", "Kind: Das ist ein {Kind}.", "Koffer: Das ist ein {Koffer}.", "Ball: Das ist ein {Ball}."], { how: say("Кто или что на картинке?"), size: "sm", extra: ["Frau"] }),
      choose([
        ["Das ist meine Mama.", "+Wer ist das?", "Was ist das?"],
        ["Das ist ein Löwe.", "Wer ist das?", "+Was ist das?"],
        ["Das ist mein Pullover.", "Wer ist das?", "+Was ist das?"],
        ["Das sind meine Freunde.", "+Wer ist das?", "Was ist das?"],
        ["Das ist Apfelsaft.", "Wer ist das?", "+Was ist das?"],
      ], say("На какой вопрос это ответ?")),
      dialogue(["Ben: {Wer} ist das, Papa?|Кто это, папа?", "Papa: Das {ist} deine Oma. Da ist sie zwanzig.|Это твоя бабушка. Ей тут двадцать лет.", "Ben: Und {was} ist das?|А это что?", "Papa: Das ist ein sehr altes {Telefon}.|Это очень старый телефон."], { how: say("Бен и папа смотрят старые фотографии. Дополни диалог."), extra: ["sind"] }),
    ],
  },
  {
    id: "a1-04", text: "Der, die, das", title: say("Три рода"), cover: "Sonne", tone: "violet",
    tasks: [
      rule({
        title: say("Учи слово вместе с артиклем"),
        text: say("*der* мужской род, *die* женский, *das* средний. Род часто не такой, как в русском. Подсказка: слова на *-chen* всегда *das*, слова на *-e* чаще всего *die*."),
        table: { head: ["der", "die", "das"], rows: [["der Tisch", "die Tür", "das Buch"], ["der Apfel", "die Sonne", "das Mädchen"]] },
      }),
      sort([["der", ["Mann", "Hund", "Kaffee", "Löffel"]], ["die", ["Frau", "Milch", "Stadt", "Gabel"]], ["das", ["Kind", "Brot", "Wasser", "Messer"]]], { how: say("Какой артикль? Разложи слова.") }),
      choose([
        ["… Brötchen", "der", "die", "+das"],
        ["… Banane", "der", "+die", "das"],
        ["… Zug", "+der", "die", "das"],
        ["… Auto", "der", "die", "+das"],
        ["… Tasche", "der", "+die", "das"],
        ["… Abend", "+der", "die", "das"],
      ], say("Какой артикль верный?")),
      fill(["Wo ist die Milch? {Sie} ist im Kühlschrank.|Где молоко? Оно в холодильнике.", "Der Apfel ist gut. {Er} ist ganz süß.|Яблоко хорошее. Оно очень сладкое.", "Ich mag das Buch. {Es} ist lustig.|Мне нравится книга. Она смешная.", "Die Tür ist zu. {Sie} ist kaputt.|Дверь закрыта. Она сломана."], { how: say("*er, sie* или *es*? Смотри на немецкий артикль, а не на русский перевод.") }),
    ],
  },
  {
    id: "a1-05", text: "Ein, eine, kein", title: say("Один, какой-то и никакой"), cover: "Apfel", tone: "violet",
    tasks: [
      rule({
        title: say("Новое или знакомое"),
        text: say("*Ein* и *eine* значат какой-то, один из многих. *Der, die, das* говорят о том, что уже известно. *Kein* значит «не» или «нет ни одного»."),
        table: { head: ["der", "die", "das", plural], rows: [["ein Tisch", "eine Lampe", "ein Bett", "Betten"], ["kein Tisch", "keine Lampe", "kein Bett", "keine Betten"]] },
      }),
      pictureGaps(["Schrank: Da ist {ein} Schrank.", "Tasse: Da ist {eine} Tasse.", "Messer: Da ist {ein} Messer.", "Maus: Da ist {eine} Maus.", "Vogel: Da ist {ein} Vogel.", "Tasche: Da ist {eine} Tasche."], { how: say("*ein* или *eine*?"), size: "sm" }),
      story("Hier ist {ein} Haus. {Das} Haus ist sehr alt. Im Haus wohnt {eine} Frau. {Die} Frau heißt Lena. Im Garten schläft {ein} Hund. {Der} Hund heißt Bruno.", { how: say("Впервые или уже знакомо? Дополни рассказ.") }),
      fill(["Das ist {kein} Hund, das ist ein Wolf.|Это не собака, это волк.", "Das ist {keine} Tasse, das ist ein Glas.|Это не чашка, это стакан.", "Hier ist {kein} WLAN.|Здесь нет вай-фая.", "Da sind {keine} Gabeln.|Тут нет вилок."], { how: say("*kein* или *keine*?") }),
    ],
  },
  {
    id: "a1-06", text: "Mein, dein, sein, ihr", title: say("Мой, твой, его, её"), cover: "Schlüssel", tone: "violet",
    tasks: [
      rule({
        title: say("Как *ein*"),
        text: say("С *der* и *das* говорят *mein*, с *die* и во множественном числе *meine*. *Sein* значит его, *ihr* значит её. Вежливое *Ihr* пишут с большой буквы."),
        examples: ["Das ist mein Bruder.", "Ist das deine Schwester?"],
      }),
      paradigm([nothing, "der", "die", "das", plural], [["ich", "{!mein} Opa", "{meine} Oma", "{mein} Kind", "{meine} Eltern"], ["du", "{dein} Opa", "{deine} Oma", "{dein} Kind", "{deine} Eltern"], ["Sie", "{Ihr} Opa", "{Ihre} Oma", "{Ihr} Kind", "{Ihre} Eltern"]]),
      fill(["Das ist Jonas. {Seine} Mutter ist Ärztin.|Это Йонас. Его мама – врач.", "Das ist Amira. {Ihr} Hund heißt Max.|Это Амира. Её собаку зовут Макс.", "Wo sind {meine} Schlüssel?|Где мои ключи?", "Frau Weber, ist das {Ihre} Tasche?|Госпожа Вебер, это ваша сумка?"], { extra: ["mein"] }),
      build(["Wo ist mein Ladegerät?|Где моя зарядка?", "Wie heißt deine Freundin?|Как зовут твою подругу?", "Meine Kinder sind hier.;Hier sind meine Kinder.|Мои дети здесь."]),
    ],
  },
  {
    id: "a1-07", text: "Meine Familie", title: say("Моя семья"), cover: "Familie", tone: "violet",
    tasks: [
      match([["der Vater", "die Mutter"], ["der Sohn", "die Tochter"], ["der Bruder", "die Schwester"], ["der Opa", "die Oma"], ["der Onkel", "die Tante"]], { how: say("Кто с кем в паре?"), variant: "across" }),
      read([{ kind: "forum", title: "Amira", text: "Hallo! Das ist meine Familie. Mein Vater heißt Karim und ist Koch. Meine Mutter heißt Salma. Sie arbeitet in einer Schule. Mein Bruder ist vierzehn und spielt gern Gitarre. Wir haben auch eine Katze. Sie heißt Mimi." }], [], say("Прочитай, что пишет Амира.")),
      truth([[say("Отец Амиры – повар."), true], [say("Её мама работает в больнице."), false], [say("Брату Амиры четырнадцать лет."), true], [say("У них есть собака."), false]]),
      write({ how: say("Расскажи о своей семье."), help: ["Das ist meine Familie.", "Mein Vater heißt …", "Meine Schwester ist … Jahre alt.", "Wir haben einen Hund / eine Katze."], lines: 4, model: "Das ist meine Familie. Mein Vater heißt Oleg und ist Arzt. Meine Mutter heißt Vera. Meine Schwester ist zehn Jahre alt. Wir haben eine Katze." }),
    ],
  },
  {
    id: "a1-08", text: "Zahlen von 0 bis 20", title: say("Числа от 0 до 20"), cover: "Nummer", tone: "rose",
    tasks: [
      match([["drei", say("3")], ["sieben", say("7")], ["elf", say("11")], ["zwölf", say("12")], ["sechzehn", say("16")], ["zwanzig", say("20")]], { how: say("Соедини слово и число."), extra: [say("17")] }),
      story("null, eins, {zwei}, drei, {vier}, fünf, {sechs}, sieben, acht, {neun}, zehn", { how: say("Какие числа пропущены?") }),
      choose([
        ["acht plus sechs", "+vierzehn", "vierzig", "sechzehn"],
        ["zehn minus eins", "acht", "+neun", "sieben"],
        ["neun plus acht", "siebzig", "achtzehn", "+siebzehn"],
        ["drei plus zehn", "dreißig", "+dreizehn", "zwölf"],
        ["zwanzig minus fünf", "+fünfzehn", "fünfzig", "vierzehn"],
      ], say("Посчитай.")),
      choose([
        [{ heard: "sechzehn" }, "6", "+16", "60"],
        [{ heard: "zwölf" }, "+12", "20", "11"],
        [{ heard: "achtzehn" }, "80", "8", "+18"],
        [{ heard: "neunzehn" }, "+19", "90", "9"],
      ], say("Послушай. Какое это число?")),
    ],
  },
  {
    id: "a1-09", text: "Ich bin, du bist", title: say("Глагол *sein*"), cover: "müde", tone: "rose",
    tasks: [
      rule({
        title: say("Маленькое слово, без которого нельзя"),
        text: say("По-русски мы говорим «я дома», а по-немецки «я есть дома»: *Ich bin zu Hause.* Формы глагола *sein* не похожи друг на друга, их учат наизусть."),
        examples: ["Ich bin sehr müde.", "Wir sind zu Hause."],
      }),
      paradigm([nothing, "sein"], [["ich", "{!bin}"], ["du", "{bist}"], ["er, sie, es", "{ist}"], ["wir", "{sind}"], ["ihr", "{seid}"], ["sie, Sie", "{sind}"]]),
      fill(["Wo {seid} ihr?|Где вы, ребята?", "Meine Eltern {sind} in Berlin.|Мои родители в Берлине.", "{Bist} du heute zu Hause?|Ты сегодня дома?", "Der Kaffee {ist} kalt.|Кофе холодный.", "Ich {bin} gleich da.|Я сейчас буду."]),
      match([["Ich", "bin krank."], ["Du", "bist sehr nett."], ["Das Wetter", "ist schön."], ["Anna und Omar", "sind Freunde."], ["Ihr", "seid zu spät."]], { how: say("Соедини начало и конец предложения.") }),
    ],
  },
  {
    id: "a1-10", text: "Ich habe, du hast", title: say("У меня есть: *haben*"), cover: "Fahrrad", tone: "rose",
    tasks: [
      rule({
        title: say("«Я имею»"),
        text: say("По-русски «у меня есть», по-немецки «я имею»: *ich habe*. Если чего-то нет, перед словом ставят *kein* или *keine*."),
        examples: ["Ich habe ein Kind.", "Wir haben keine Milch."],
      }),
      paradigm([nothing, "haben"], [["ich", "{!habe}"], ["du", "{hast}"], ["er, sie, es", "{hat}"], ["wir", "{haben}"], ["ihr", "{habt}"], ["sie, Sie", "{haben}"]]),
      choose([
        ["… du ein Auto?", "+Hast", "Hat", "Habe"],
        ["Meine Oma … ein Klavier.", "hast", "+hat", "habt"],
        ["… ihr Kinder?", "Haben", "Hat", "+Habt"],
        ["Lena und Omar … eine Wohnung.", "+haben", "habt", "hat"],
        ["Ich … heute frei.", "hat", "hast", "+habe"],
      ], pickForm),
      match([["Ich habe Hunger.", say("Я хочу есть.")], ["Ich habe Durst.", say("Я хочу пить.")], ["Ich habe Angst.", say("Мне страшно.")], ["Ich habe recht.", say("Я прав или права.")], ["Ich habe Geburtstag.", say("У меня день рождения.")]], { how: say("Глагол *haben* живёт во многих выражениях. Что они значат?") }),
    ],
  },
  {
    id: "a1-11", text: "Was kostet das?", title: say("Цены"), cover: "Euro", tone: "rose",
    tasks: [
      rule({
        title: say("Евро не склоняется"),
        text: say("*Euro* и *Cent* после числа не меняются: *ein Euro, fünf Euro*. Сначала называют евро, потом центы. Одна вещь *kostet*, несколько *kosten*."),
        table: { head: [say("пишут"), say("говорят")], rows: [["1 €", "ein Euro"], ["3,50 €", "drei Euro fünfzig"], ["0,99 €", "neunundneunzig Cent"]] },
      }),
      match([["zwei Euro zwanzig", "2,20 €"], ["zwölf Euro", "12 €"], ["zwanzig Euro", "20 €"], ["zwei Euro zwölf", "2,12 €"], ["einundzwanzig Euro", "21 €"]], { how: say("Соедини слова и ценники."), extra: ["12,20 €"] }),
      choose([
        ["Was … das Brot?", "+kostet", "kosten"],
        ["Was … die Eier?", "kostet", "+kosten"],
        ["Eine Banane … vierzig Cent.", "+kostet", "kosten"],
        ["Die Schuhe … achtzig Euro.", "kostet", "+kosten"],
      ], pickForm),
      dialogue(["Ben: Entschuldigung, was {kostet} der Käse?|Извините, сколько стоит сыр?", "Verkäuferin: Vier Euro. Er ist heute im {Angebot}.|Четыре евро. На него сегодня скидка.", "Ben: Gut, den {nehme} ich. Und zwei Äpfel, bitte.|Хорошо, беру. И два яблока, пожалуйста.", "Verkäuferin: Das {macht/kostet} zusammen fünf Euro.|Всё вместе пять евро.", "Ben: Kann ich mit {Karte} zahlen?"], { extra: ["Tisch"] }),
    ],
  },
  {
    id: "a1-12", text: "Wie spät ist es?", title: say("Который час?"), cover: "Uhr", tone: "blue",
    tasks: [
      rule({
        title: say("Половина и четверть"),
        text: say("*Halb acht* это половина восьмого, как и по-русски. *Viertel nach* значит «четверть после», *Viertel vor* значит «без четверти». «В семь часов» будет *um sieben Uhr*."),
        table: { head: ["7:15", "7:30", "7:45"], rows: [["Viertel nach sieben", "halb acht", "Viertel vor acht"]] },
      }),
      match([["halb drei", "2:30"], ["Viertel nach neun", "9:15"], ["Viertel vor sechs", "5:45"], ["zehn nach eins", "1:10"], ["fünf vor zwölf", "11:55"]], { how: say("Соедини слова и время."), extra: ["3:30"] }),
      choose([
        [{ heard: "Es ist halb neun." }, "9:30", "+8:30", "9:00"],
        [{ heard: "Es ist Viertel vor fünf." }, "+4:45", "5:15", "5:45"],
        [{ heard: "Es ist Viertel nach zehn." }, "9:45", "10:45", "+10:15"],
        [{ heard: "Es ist zehn vor sieben." }, "+6:50", "7:10", "6:10"],
      ], say("Послушай. Который час?")),
      fill(["Der Film beginnt {um} acht.|Фильм начинается в восемь.", "Es ist halb {fünf}.|Сейчас половина пятого.", "Es ist Viertel {nach} drei.|Сейчас четверть четвёртого.", "Es ist fünf {vor} zwei.|Сейчас без пяти два."], { extra: ["vier"] }),
    ],
  },
  {
    id: "a1-13", text: "Die Woche", title: say("Дни недели"), cover: "Woche", tone: "blue",
    tasks: [
      order(["Montag|понедельник", "Dienstag|вторник", "Mittwoch|среда", "Donnerstag|четверг", "Freitag|пятница", "Samstag|суббота", "Sonntag|воскресенье"], say("Расставь дни недели по порядку.")),
      choose([
        ["Heute ist Mittwoch. Morgen ist …", "Dienstag", "+Donnerstag", "Freitag"],
        ["Heute ist Montag. Gestern war …", "+Sonntag", "Samstag", "Dienstag"],
        ["Morgen ist Sonntag. Heute ist …", "Montag", "+Samstag", "Freitag"],
      ], say("Какой это день?")),
      rule({
        title: say("Три коротких слова о времени"),
        text: say("С днями и частями дня говорят *am*, с часами *um*, с месяцами и временами года *im*. Только ночь особая: *in der Nacht*."),
        table: { head: ["am", "um", "im"], rows: [["am Montag", "um acht Uhr", "im Mai"], ["am Abend", "um halb zwei", "im Winter"]] },
      }),
      fill(["{Am} Samstag schlafe ich lange.|В субботу я долго сплю.", "Der Kurs beginnt {um} sechs.|Занятие начинается в шесть.", "{Im} Juli haben wir Urlaub.|В июле у нас отпуск.", "Was machst du {am} Wochenende?|Что ты делаешь в выходные?"], { how: say("*am, um* или *im*?") }),
    ],
  },
  {
    id: "a1-14", text: "Woher kommst du?", title: say("Страны и языки"), cover: "Deutschland", tone: "blue",
    tasks: [
      rule({
        title: say("*aus* значит из"),
        text: say("Почти все страны стоят без артикля: *aus Polen*. Но есть исключения: *aus der Schweiz, aus der Türkei, aus den USA*. Языки часто кончаются на *-isch*, но немецкий это *Deutsch*."),
        examples: ["Ich komme aus Russland.", "Sie kommt aus der Schweiz.|Она из Швейцарии."],
      }),
      paradigm([say("страна"), "Ich komme aus …", "Ich spreche …"], [["Deutschland", "aus {!Deutschland}", "{Deutsch}"], ["Russland", "aus {Russland}", "{Russisch}"], ["Spanien", "aus {Spanien}", "{Spanisch}"], ["Frankreich", "aus {Frankreich}", "{Französisch}"], ["die Türkei", "aus der {Türkei}", "{Türkisch}"]]),
      dialogue(["Herr Silva: {Woher} kommen Sie, Frau Novak?|Откуда вы, госпожа Новак?", "Frau Novak: Ich komme {aus} Prag. Und Sie?|Я из Праги. А вы?", "Herr Silva: Aus Lissabon, aber ich {wohne} in Bremen.|Из Лиссабона, но живу в Бремене.", "Frau Novak: {Sprechen} Sie zu Hause Deutsch?|Вы дома говорите по-немецки?", "Herr Silva: Nein, {Portugiesisch}.|Нет, по-португальски."], { extra: ["Wo"] }),
      build(["Woher kommen deine Eltern?|Откуда твои родители?", "Welche Sprachen sprichst du?|На каких языках ты говоришь?", "Wo wohnt dein Bruder?|Где живёт твой брат?"]),
    ],
  },
  {
    id: "a1-15", text: "Ich lerne, du lernst", title: say("Правильные глаголы"), cover: "lernen", tone: "orange",
    tasks: [
      rule({
        title: say("У каждого лица своё окончание"),
        text: say("Это похоже на русское «учу, учишь, учит». После *t* и *d* перед окончанием вставляют *-e-*: *du arbeitest*. Местоимение не пропускают: не «учу немецкий», а *Ich lerne Deutsch*."),
        examples: ["Du lernst schnell.|Ты быстро учишься.", "Er arbeitet im Büro.|Он работает в офисе."],
      }),
      paradigm([nothing, "lernen", "arbeiten"], [["ich", "{!lerne}", "{arbeite}"], ["du", "{lernst}", "{arbeitest}"], ["er, sie, es", "{lernt}", "{arbeitet}"], ["wir", "{lernen}", "{arbeiten}"], ["ihr", "{lernt}", "{arbeitet}"], ["sie, Sie", "{lernen}", "{arbeiten}"]]),
      fill(["Anna {trinkt} jeden Morgen Kakao.|Анна каждое утро пьёт какао.", "Ich {höre} oft Musik.|Я часто слушаю музыку.", "Wo {wohnt} ihr jetzt?|Где вы теперь живёте?", "Die Kinder {spielen} im Park.|Дети играют в парке.", "{Kochst} du heute?|Ты сегодня готовишь?"], { extra: ["trinken"] }),
      choose([
        ["Du … sehr schnell.", "antworte", "+antwortest", "antwortet"],
        ["Mein Opa … eine Brille.", "+braucht", "brauchen", "brauchst"],
        ["Jonas und ich … Tennis.", "spielt", "spiele", "+spielen"],
        ["… Sie hier?", "Arbeitet", "+Arbeiten", "Arbeitest"],
      ], pickForm),
    ],
  },
  {
    id: "a1-16", text: "Du fährst, er isst", title: say("Глаголы, где меняется гласная"), cover: "fahren", tone: "orange",
    tasks: [
      rule({
        title: say("Только у *du* и у *er, sie, es*"),
        text: say("У некоторых глаголов в двух формах меняется гласная: *a* становится *ä*, а *e* становится *i* или *ie*. Остальные формы обычные."),
        table: { head: [nothing, "fahren", "essen", "sehen"], rows: [["ich", "fahre", "esse", "sehe"], ["du", "fährst", "isst", "siehst"], ["er, sie, es", "fährt", "isst", "sieht"], ["wir", "fahren", "essen", "sehen"]] },
      }),
      forms(["ich schlafe – er {!schläft}", "ich spreche – er {spricht}", "ich lese – er {liest}", "ich nehme – er {nimmt}", "ich helfe – er {hilft}", "ich laufe – er {läuft}"], { how: say("Я и он. Впиши вторую форму.") }),
      choose([
        ["Du … zu schnell!", "fahrst", "+fährst", "fährt"],
        ["Meine Schwester … kein Fleisch.", "esst", "esse", "+isst"],
        ["Ihr … gut Deutsch.", "+sprecht", "spricht", "sprichst"],
        ["Was … du da?", "+liest", "lest", "lese"],
        ["Wir … im Sommer nach Italien.", "fährt", "+fahren", "fährst"],
      ], pickForm),
      story("Heute ist Sonntag. Omar {schläft} bis zehn. Dann {isst} er ein Brötchen und {liest} die Zeitung. Am Nachmittag {fährt} er mit dem Bus in die Stadt und {trifft} Kate.", { how: say("Воскресенье Омара. Дополни рассказ."), extra: ["treffe"] }),
    ],
  },
  {
    id: "a1-17", text: "Das Verb auf Platz zwei", title: say("Глагол стоит вторым"), cover: "zwei", tone: "orange",
    tasks: [
      rule({
        title: say("Второе место занято"),
        text: say("По-русски порядок слов свободный, а в обычном немецком предложении глагол второй. Если оно начинается со времени или места, подлежащее идёт сразу за глаголом. Слова *und, aber, oder* места не занимают."),
        table: { head: [say("место 1"), say("место 2"), say("дальше")], rows: [["Ich", "trinke", "morgens Tee."], ["Morgens", "trinke", "ich Tee."]] },
      }),
      choose([
        ["Heute …", "ich arbeite nicht.", "+arbeite ich nicht."],
        ["Am Sonntag …", "+schlafen wir lange.", "wir schlafen lange."],
        ["Aber …", "+ich habe keine Zeit.", "habe ich keine Zeit."],
        ["Dann …", "wir gehen nach Hause.", "+gehen wir nach Hause."],
      ], say("Как продолжить предложение?")),
      build(["Heute kocht Jonas eine Suppe.|Сегодня Йонас варит суп.", "Morgen fahren wir nach_Hamburg.|Завтра мы едем в Гамбург.", "In_Berlin wohnt meine Tante.|В Берлине живёт моя тётя."], say("Составь предложения. Начни со времени или места.")),
      write({ how: say("Что ты делаешь в разное время дня? Начинай каждое предложение со времени."), help: ["Am Morgen trinke ich …", "Am Nachmittag …", "Am Abend …", "Heute …"], lines: 3, model: "Am Morgen trinke ich Kaffee. Am Nachmittag lerne ich Deutsch. Am Abend höre ich Musik. Heute habe ich frei." }),
    ],
  },
  {
    id: "a1-18", text: "Fragen", title: say("Задаём вопросы"), cover: "warum", tone: "orange",
    tasks: [
      match([["wer", say("кто")], ["wo", say("где")], ["wohin", say("куда")], ["woher", say("откуда")], ["wann", say("когда")], ["warum", say("почему")]], { how: say("Соедини вопросительные слова."), variant: "across" }),
      rule({
        title: say("Где стоит глагол"),
        text: say("После вопросительного слова глагол идёт вторым. Если такого слова нет, вопрос начинается с глагола. На вопрос с «не» вместо *ja* отвечают *doch*."),
        examples: ["Wo wohnst du?", "Magst du Kaffee?", "Hast du keine Zeit? – Doch!|У тебя нет времени? – Есть!"],
      }),
      fill(["{Wo} ist die Haltestelle? Gleich da drüben.|Где остановка? Вон там.", "{Wann} kommt der Zug? Um vier.|Когда придёт поезд? В четыре.", "{Wohin} geht ihr? In den Zoo.|Куда вы идёте? В зоопарк.", "{Warum} lachst du? Der Film ist so lustig!|Почему ты смеёшься? Фильм такой смешной!", "{Wie} alt ist dein Sohn? Zwölf.|Сколько лет твоему сыну? Двенадцать."], { how: say("Какое вопросительное слово подходит?"), extra: ["Wer"] }),
      build(["Kommst du heute_Abend?|Ты придёшь сегодня вечером?", "Haben Sie einen Stift?|У вас есть ручка?", "Wohnt dein Opa in_Köln?|Твой дедушка живёт в Кёльне?"], say("Построй вопросы. Начни с глагола.")),
    ],
  },
  {
    id: "a1-19", text: "Nicht oder kein?", title: say("Говорим «нет» и «не»"), cover: "kein", tone: "orange",
    tasks: [
      rule({
        title: say("Два отрицания"),
        text: say("*Kein* ставят перед существительным, если без отрицания там стоит *ein* или нет артикля. Во всех остальных случаях говорят *nicht*."),
        examples: ["Ich habe kein Geld.", "Der Tee ist nicht heiß.|Чай не горячий.", "Das ist nicht mein Koffer.|Это не мой чемодан."],
      }),
      choose([
        ["Das Zimmer ist … groß.", "+nicht", "kein"],
        ["Anna isst … Eier.", "nicht", "+keine"],
        ["Ich verstehe das …", "keine", "+nicht"],
        ["Wir haben … Garten.", "nicht", "+keinen"],
        ["Das ist … meine Jacke.", "+nicht", "keine"],
      ], say("*nicht* или *kein*?")),
      fill(["Ist das teuer? Nein, das ist {nicht} teuer.|Это дорого? Нет, это недорого.", "Hast du Fragen? Nein, ich habe {keine} Fragen.|У тебя есть вопросы? Нет, у меня нет вопросов.", "Ist das Ihr Schirm? Nein, das ist {nicht} mein Schirm.|Это ваш зонт? Нет, это не мой зонт.", "Hast du ein Haustier? Nein, ich habe {kein} Haustier.|У тебя есть домашнее животное? Нет, у меня нет животных."], { how: say("Ответь «нет».") }),
      build(["Ich arbeite heute nicht.;Heute arbeite ich nicht.|Я сегодня не работаю.", "Das Wasser ist nicht warm.;Warm ist das Wasser nicht.|Вода не тёплая.", "Ben kommt nicht aus_Berlin.;Aus_Berlin kommt Ben nicht.|Бен не из Берлина."]),
    ],
  },
  {
    id: "a1-20", text: "Ich möchte einen Kaffee", title: say("Кого? Что? Винительный падеж"), cover: "Kaffee", tone: "red",
    tasks: [
      rule({
        title: say("Меняется только *der*"),
        text: say("В винительном падеже *der* становится *den*, *ein* становится *einen*, а *mein* и *kein* получают такое же *-en*. *Die* и *das* не меняются."),
        table: { head: [nothing, "der", "die", "das"], rows: [[say("кто? что?"), "der Salat", "die Suppe", "das Brot"], [say("кого? что?"), "den Salat", "die Suppe", "das Brot"], [say("кого? что?"), "einen Salat", "eine Suppe", "ein Brot"]] },
      }),
      pictureGaps(["Kuchen: Ich möchte {einen} Kuchen.", "Banane: Ich möchte {eine} Banane.", "Brötchen: Ich möchte {ein} Brötchen.", "Tee: Ich möchte {einen} Tee.", "Orange: Ich möchte {eine} Orange.", "Messer: Ich möchte {ein} Messer."], { how: say("*ein, eine* или *einen*?"), size: "sm" }),
      choose([
        ["Ich sehe … Hund.", "der", "+den", "das"],
        ["… Hund schläft.", "+Der", "Den", "Das"],
        ["Kennst du … Film?", "der", "+den", "die"],
        ["Er kauft … Lampe.", "einen", "ein", "+eine"],
        ["Ich suche … Handy.", "+mein", "meinen", "meine"],
      ], pickForm),
      build(["Ich nehme den Salat.;Den Salat nehme ich.|Я возьму салат.", "Möchtest du einen Apfel?", "Wir brauchen einen Tisch.;Einen Tisch brauchen wir.|Нам нужен стол."]),
    ],
  },
  {
    id: "a1-21", text: "Im Café", title: say("Заказываем и платим"), cover: "Café", tone: "red",
    tasks: [
      order(["Guten Tag! Was darf es sein?|Добрый день! Что желаете?", "Ich nehme einen Kaffee und ein Stück Kuchen.|Я возьму кофе и кусок пирога.", "Gern. Mit Milch und Zucker?|С удовольствием. С молоком и сахаром?", "Nur mit Milch, bitte.|Только с молоком, пожалуйста.", "Hier ist Ihr Kaffee. Guten Appetit!|Вот ваш кофе. Приятного аппетита!"], inOrder),
      match([
        ["Die Speisekarte, bitte.", say("Ты хочешь посмотреть меню.")],
        ["Ist hier noch frei?", say("Ты ищешь, куда сесть.")],
        ["Zum Mitnehmen, bitte.", say("Ты хочешь взять кофе с собой.")],
        ["Ohne Zucker, bitte.", say("Сладкий чай тебе не нравится.")],
        ["Kann ich bitte zahlen?", say("Ты хочешь заплатить и уйти.")],
      ], { how: say("Что сказать в кафе?") }),
      dialogue(["Anna: Wir möchten bitte {zahlen}.|Мы хотели бы заплатить.", "Kellner: {Zusammen} oder getrennt?|Вместе или отдельно?", "Anna: Getrennt. Ich zahle den {Tee} und die Suppe.|Отдельно. Я плачу за чай и суп.", "Kellner: Das macht neun Euro {achtzig}.|С вас девять евро восемьдесят.", "Anna: Hier sind zehn Euro. {Stimmt} so!|Вот десять евро. Сдачи не надо!"], { extra: ["Milch"] }),
      write({ how: say("Закажи себе что-нибудь поесть и попить и спроси цену."), situation: "Guten Tag! Was möchten Sie?", help: ["Ich möchte …", "Ich nehme …", "mit / ohne …", "Was kostet …?"], lines: 3, model: "Guten Tag! Ich möchte eine Suppe und einen Tee ohne Zucker, bitte. Was kostet der Apfelkuchen?" }),
    ],
  },
  {
    id: "a1-22", text: "Essen und Trinken", title: say("Еда и напитки"), cover: "Essen", tone: "red",
    tasks: [
      board(say("Что можно пить? Зачеркни."), ["Wasser", "Tee", "Saft", "Milch"], ["Brot", "Käse", "Fisch", "Reis", "Fleisch", "Kartoffeln", "Salat", "Kekse"]),
      sort([["das Obst", ["Apfel", "Banane", "Orange", "Erdbeere"]], ["das Gemüse", ["Karotte", "Kartoffel", "Zwiebel", "Gurke"]]], { how: say("Фрукты и ягоды или овощи? Разложи слова.") }),
      rule({
        title: say("*gern* и *mögen*"),
        text: say("«Люблю» с глаголом это *gern*: *Ich koche gern.* «Люблю» с существительным это *mögen*: *Ich mag Reis.* О еде вообще говорят без артикля."),
        examples: ["Ich esse gern Kartoffeln.", "Ich mag Käse."],
      }),
      fill(["Ich {mag} keine Zwiebeln.|Я не люблю лук.", "Jonas isst {gern} Nudeln.|Йонас любит макароны.", "{Magst} du Schokolade?|Ты любишь шоколад?", "Zum Frühstück {isst} Lena Müsli.|На завтрак Лена ест мюсли."], { extra: ["mögen"] }),
    ],
  },
  {
    id: "a1-23", text: "Meine Wohnung", title: say("Моя квартира"), cover: "Wohnung", tone: "red",
    tasks: [
      match([
        ["die Küche", say("Здесь готовят.")],
        ["das Schlafzimmer", say("Здесь спят.")],
        ["das Bad", say("Здесь принимают душ.")],
        ["der Balkon", say("Здесь сидят на свежем воздухе.")],
        ["der Flur", say("Здесь снимают куртку и обувь.")],
      ], { how: say("Какое это место в квартире?") }),
      pictureGaps(["Schrank: Hier steht ein {Schrank}.", "Regal: Hier steht ein {Regal}.", "Spiegel: Hier hängt ein {Spiegel}.", "Bett: Hier steht ein {Bett}.", "Lampe: Hier steht eine {Lampe}.", "Stuhl: Hier steht ein {Stuhl}."], { how: say("Что есть в комнате?"), size: "sm", extra: ["Tür"] }),
      story("Meine {Wohnung} ist klein, aber schön. Ich habe zwei {Zimmer}, eine Küche und ein Bad. In der Küche steht ein großer {Tisch}. Mein Kater schläft immer auf dem {Sofa}. Nur die {Miete} ist hoch!", { extra: ["Garten"] }),
      truth([["Die Wohnung ist groß.|Квартира большая.", false], ["Die Wohnung hat zwei Zimmer.|В квартире две комнаты.", true], ["Der Tisch steht im Bad.|Стол стоит в ванной.", false], ["Die Miete ist hoch.|Квартплата высокая.", true]], say("Прочитай рассказ ещё раз. Верно или неверно?")),
    ],
  },
  {
    id: "a1-24", text: "Links, rechts, geradeaus", title: say("Спрашиваем дорогу"), cover: "Bahnhof", tone: "green",
    tasks: [
      match([["nach links", say("налево")], ["nach rechts", say("направо")], ["geradeaus", say("прямо")], ["um die Ecke", say("за углом")], ["weit", say("далеко")], ["in der Nähe", say("недалеко")]]),
      rule({
        title: say("*zum* и *zur*"),
        text: say("«Как пройти?» по-немецки *Wie komme ich …?* С *der* и *das* говорят *zum*, с *die* говорят *zur*."),
        examples: ["Wie komme ich zum Museum?|Как пройти к музею?", "Wie komme ich zur U-Bahn?"],
      }),
      choose([
        ["Wie komme ich … Post?", "zum", "+zur"],
        ["Wie komme ich … Flughafen?", "+zum", "zur"],
        ["Gehen Sie bis … Brücke.", "zum", "+zur"],
        ["Ist das der Weg … Hotel?", "+zum", "zur"],
      ], say("*zum* или *zur*?")),
      dialogue(["Omar: {Entschuldigung}, wo ist der Bahnhof?|Извините, где вокзал?", "Frau: Gehen Sie hier {geradeaus} und dann nach links.|Идите здесь прямо, а потом налево.", "Omar: Ist das {weit}?", "Frau: Nein, nur fünf {Minuten}.|Нет, всего пять минут.", "Omar: Vielen {Dank}!"], { extra: ["Uhr"] }),
    ],
  },
  {
    id: "a1-25", text: "Mein Tag", title: say("Мой день и глаголы с отделяемой приставкой"), cover: "Wecker", tone: "green",
    tasks: [
      rule({
        title: say("Приставка убегает в конец"),
        text: say("У глаголов вроде *aufstehen* приставка ударная. В предложении она отделяется и встаёт в самый конец."),
        table: { head: [say("глагол"), say("в предложении")], rows: [["aufstehen", "Ich stehe um sieben auf."], ["einkaufen", "Ich kaufe heute ein."], ["anrufen", "Ich rufe Oma an."], ["fernsehen", "Ich sehe abends fern."]] },
      }),
      fill(["Wann stehst du {auf}?|Когда ты встаёшь?", "Ich rufe dich morgen {an}.|Я позвоню тебе завтра.", "Wir kaufen im Supermarkt {ein}.|Мы закупаемся в супермаркете.", "Mach bitte das Fenster {zu}.|Закрой, пожалуйста, окно."], { how: say("Какой приставки не хватает?"), extra: ["fern"] }),
      read([{ kind: "mail", title: "Hallo aus Bonn!", text: "Hallo, Jonas!\nIch stehe um halb sieben auf. Dann frühstücke ich und fahre mit dem Fahrrad ins Büro. Um fünf kaufe ich ein. Am Abend sehe ich fern oder rufe meine Oma an. Und was machst du?\nKate" }], [], say("Прочитай письмо Кейт.")),
      choose([
        [say("Когда Кейт встаёт?"), "+um 6:30", "um 7:00", "um 7:30"],
        [say("Как она добирается до работы?"), "mit dem Bus", "+mit dem Fahrrad", "mit dem Auto"],
        [say("Что она делает в пять?"), "+Sie kauft ein.", "Sie sieht fern.", "Sie frühstückt."],
      ]),
      write({ how: say("Ответь Кейт: как проходит твой день?"), help: ["Ich stehe um … auf.", "Dann …", "Am Nachmittag …", "Am Abend …"], lines: 4, model: "Hallo, Kate! Ich stehe um acht auf. Dann trinke ich Tee und fahre zur Arbeit. Am Nachmittag kaufe ich ein. Am Abend koche ich und sehe fern." }),
    ],
  },
  {
    id: "a1-26", text: "Wie ist das Wetter?", title: say("Погода и времена года"), cover: "Regen", tone: "green",
    tasks: [
      match([[{ show: "Sonne" }, "Die Sonne scheint."], [{ show: "Regen" }, "Es regnet."], [{ show: "kalt" }, "Es ist kalt."], [{ show: "windig" }, "Es ist windig."], [{ show: "Wolke" }, "Es ist bewölkt."]], { how: say("Какая погода на картинке?") }),
      rule({
        title: say("Кто идёт, когда идёт дождь?"),
        text: say("По-русски «холодно» это целое предложение. По-немецки нужны подлежащее и глагол, поэтому впереди стоит *es*."),
        examples: ["Es schneit.|Идёт снег.", "Heute ist es sehr heiß."],
      }),
      match([["der Frühling", "März, April, Mai"], ["der Sommer", "Juni, Juli, August"], ["der Herbst", "September, Oktober, November"], ["der Winter", "Dezember, Januar, Februar"]], { how: say("Какие месяцы у каждого времени года?") }),
      fill(["Im Winter {schneit} es oft.|Зимой часто идёт снег.", "Im August ist {es} warm.|В августе тепло.", "Heute {scheint} die Sonne.|Сегодня светит солнце.", "Nimm den {Schirm} mit!|Возьми с собой зонт!"], { extra: ["regnen"] }),
    ],
  },
  {
    id: "a1-27", text: "Farben und Adjektive", title: say("Какого цвета? Какой?"), cover: "Ball", tone: "teal",
    tasks: [
      match([["rot", say("красный")], ["blau", say("синий")], ["grün", say("зелёный")], ["gelb", say("жёлтый")], ["schwarz", say("чёрный")], ["weiß", say("белый")]], { how: say("Соедини цвета."), variant: "across" }),
      rule({
        title: say("С окончанием или без"),
        text: say("После *sein* прилагательное не меняется: *Die Lampe ist rot, die Äpfel sind rot.* Перед существительным у него есть окончание, и оно зависит от рода."),
        table: { head: ["der", "die", "das", plural], rows: [["ein roter Ball", "eine rote Lampe", "ein rotes Auto", "rote Äpfel"]] },
      }),
      fill(["Der Schnee ist {weiß}.|Снег белый.", "Das ist ein {grüner} Apfel.|Это зелёное яблоко.", "Wir haben eine {grüne} Küche.|У нас зелёная кухня.", "Das ist ein {grünes} Kleid.|Это зелёное платье.", "Im Sommer ist der Park {grün}.|Летом парк зелёный."], { how: say("Белый один раз, зелёный в четырёх формах. Какая подходит?") }),
      forms(["groß – {klein}", "warm – {kalt}", "teuer – {billig}", "laut – {leise}", "alt – {neu}", "schwer – {leicht}"], { how: say("Впиши противоположное слово.") }),
    ],
  },
  {
    id: "a1-28", text: "Wie geht es dir?", title: say("Самочувствие и настроение"), cover: "krank", tone: "teal",
    tasks: [
      rule({
        title: say("*Mir* или *ich*"),
        text: say("«Мне холодно» и по-немецки начинается с «мне»: *Mir ist kalt.* Но усталость и болезнь говорят *ich bin*: *Ich bin müde.* Фраза *Ich bin kalt* значила бы, что ты холодный человек."),
        table: { head: ["mir", "ich"], rows: [["Mir ist warm.", "Ich bin gesund."], ["Mir geht es gut.", "Ich bin krank."]] },
      }),
      match([[{ show: "kalt" }, "Mir ist kalt."], [{ show: "müde" }, "Ich bin müde."], [{ show: "traurig" }, "Ich bin traurig."], [{ show: "Fieber" }, "Ich habe Fieber."], [{ show: "Kopfschmerzen" }, "Mein Kopf tut weh."]], { how: say("Что скажет этот человек?") }),
      whichWord(["Nase: Nase Mund", "Ohr: Auge Ohr", "Bein: Arm Bein"], say("Какая это часть тела?")),
      dialogue(["Ärztin: Guten Tag! Was {fehlt} Ihnen?|Добрый день! На что жалуетесь?", "Jonas: Mein Hals tut {weh}.|У меня болит горло.", "Ärztin: {Haben} Sie auch Fieber?|Температура тоже есть?", "Jonas: Ja, und mir {ist} immer kalt.|Да, и мне всё время холодно.", "Ärztin: Bleiben Sie drei Tage im {Bett}.|Полежите три дня в постели."], { how: say("Йонас у врача. Дополни диалог."), extra: ["bin"] }),
    ],
  },
  {
    id: "a1-29", text: "Eins und viele", title: say("Множественное число"), cover: "Äpfel", tone: "violet",
    tasks: [
      rule({
        title: say("Пять способов"),
        text: say("Артикль у всех один: *die*. А окончания разные, и часто появляется умлаут, поэтому учи сразу две формы. Слова на *-e* почти всегда получают *-n*."),
        table: { head: [say("+ e"), say("+ er"), say("+ n или en"), say("+ s"), say("ничего")], rows: [["Tag, Tage", "Kind, Kinder", "Frau, Frauen", "Auto, Autos", "Löffel, Löffel"]] },
      }),
      forms(["die Lampe – die {!Lampen}", "der Hund – die {Hunde}", "das Haus – die {Häuser}", "das Handy – die {Handys}", "die Tasche – die {Taschen}", "das Buch – die {Bücher}", "der Stuhl – die {Stühle}", "das Zimmer – die {Zimmer}"], { how: say("Один и много. Впиши множественное число.") }),
      choose([
        ["Ich habe drei …", "Bruder", "+Brüder", "Bruders"],
        ["Wir brauchen vier …", "+Tassen", "Tasse", "Tassens"],
        ["In Deutschland gibt es viele …", "Stadt", "Stadts", "+Städte"],
        ["Wo sind meine …?", "Socke", "+Socken", "Sockes"],
        ["Die … sind süß.", "+Äpfel", "Apfel", "Apfels"],
      ], pickForm),
      fill(["Zum Backen brauche ich sechs {Eier}.|Для выпечки мне нужно шесть яиц.", "Die {Kinder} schlafen schon.|Дети уже спят.", "Hier wohnen viele {Leute}.|Здесь живёт много людей.", "Meine {Eltern} kommen am Samstag.|Мои родители приедут в субботу."], { extra: ["Kind"] }),
    ],
  },
  {
    id: "a1-30", text: "Ich kann, ich muss, ich möchte", title: say("Могу, должен, хочу"), cover: "können", tone: "violet",
    tasks: [
      rule({
        title: say("Второй глагол ждёт в конце"),
        text: say("*Können, müssen* и *möchten* стоят на втором месте, а главный глагол в конце и в начальной форме. У *ich* и *er* форма одна и та же."),
        table: { head: [nothing, "können", "müssen", "möchten"], rows: [["ich, er, sie", "kann", "muss", "möchte"], ["du", "kannst", "musst", "möchtest"], ["wir, sie, Sie", "können", "müssen", "möchten"], ["ihr", "könnt", "müsst", "möchtet"]] },
      }),
      choose([
        ["Ich … heute lange arbeiten.", "+muss", "musst", "müssen"],
        ["… du schwimmen?", "Kann", "+Kannst", "Könnt"],
        ["Er … sehr gut kochen.", "kannt", "können", "+kann"],
        ["Was … ihr trinken?", "+möchtet", "möchte", "möchten"],
        ["Wir … leider gehen.", "muss", "+müssen", "müsst"],
      ], pickForm),
      build(["Ich muss heute einkaufen.;Heute muss ich einkaufen.|Мне сегодня нужно за покупками.", "Kannst du Gitarre spielen?|Ты умеешь играть на гитаре?", "Wir möchten morgen ins_Kino gehen.;Morgen möchten wir ins_Kino gehen.|Мы хотим завтра пойти в кино."]),
      read(
        [
          { kind: "chat", title: "Anna", text: "Kannst du bitte Brot kaufen? Ich muss bis sieben arbeiten." },
          { kind: "chat", title: "Omar", text: "Ich möchte am Samstag schwimmen gehen. Kommst du mit?" },
          { kind: "chat", title: "Lena", text: "Ich kann heute nicht kommen. Ich muss zum Arzt." },
        ],
        [[say("Кто-то отменяет встречу."), "C"], [say("Кто-то просит зайти в магазин."), "A"], [say("Кто-то зовёт тебя с собой."), "B"]],
      ),
    ],
  },
  {
    id: "a1-31", text: "Das kann ich!", title: say("Вот что ты уже умеешь"), cover: "super", tone: "green",
    tasks: [
      choose([
        ["Woher … Sie?", "kommt", "+kommen", "kommst"],
        ["Das ist … Mutter.", "mein", "+meine", "meinen"],
        ["Ich brauche … Termin.", "ein", "eine", "+einen"],
        ["Er … gern Schokolade.", "+isst", "esst", "esse"],
        ["Am Freitag …", "ich habe frei.", "+habe ich frei."],
        ["Das ist … richtig.", "+nicht", "kein"],
      ], pickForm),
      fill(["Am Sonntag stehen wir spät {auf}.|В воскресенье мы встаём поздно.", "Was {kosten} die Tomaten?|Сколько стоят помидоры?", "Heute ist {es} windig.|Сегодня ветрено.", "Wie {spät} ist es?", "Wie komme ich {zum} Park?|Как пройти к парку?"], { extra: ["kostet", "zur"] }),
      write({ how: say("Ты в новой группе по немецкому. Ответь Кате."), situation: "Hallo! Ich bin Katja und lerne auch Deutsch. Wer bist du?", points: [say("Как тебя зовут и откуда ты?"), say("Кто есть в твоей семье?"), say("Что ты любишь делать?")], help: ["Ich heiße …", "Ich habe …", "Ich … gern."], lines: 5, model: "Hallo, Katja! Ich heiße Ilja und komme aus Russland. Ich wohne jetzt in Dresden. Ich habe eine Frau und zwei Kinder. Ich koche gern und höre viel Musik. Und du?" }),
      check([say("познакомиться и рассказать, откуда я."), say("заказать еду и спросить цену."), say("спросить дорогу и время."), say("рассказать о семье и о своём дне.")]),
    ],
  },
]
