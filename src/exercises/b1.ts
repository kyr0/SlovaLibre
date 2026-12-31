import {
  build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, read, rule, say, sort, story, truth, write,
  type Sheet,
} from "./sheet"

const pickForm = say("Which form is right?", "Welche Form ist richtig?")
const pickWord = say("Which word fits?", "Welches Wort passt?")
const pickVerb = say("Which verb fits?", "Welches Verb passt?")
const halves = say("Connect the halves of the sentences.", "Verbinde die Satzhälften.")
/** Longer sentences, reasons, wishes and stories, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const b1Sheets: Sheet[] = [
  {
    id: "b1-01", ru: "Человек, который…", title: say("Relative clauses", "Relativsätze"), cover: "учительница", tone: "teal",
    tasks: [
      rule({ title: say("Который adds information", "Который gibt mehr Auskunft"), text: say("It stands for the noun before it and has the same gender. A comma goes before it.", "Es steht für das Nomen davor und hat dasselbe Geschlecht. Davor steht ein Komma."), table: { head: ["он", "она", "оно", "они"], rows: [["друг, который", "книга, которая", "письмо, которое", "люди, которые"]] } }),
      choose([["Вот человек, … мне помог.", "+который", "которая", "которые"], ["Где книга, … лежала на столе?", "который", "+которая", "которое"], ["Это дети, … живут рядом.", "которое", "+которые", "который"], ["Покажи письмо, … пришло вчера.", "+которое", "которая", "которые"]], pickForm),
      match([["Врач – это человек,", "который лечит людей."], ["Повар – это человек,", "который готовит еду."], ["Аптека – это место,", "где продают лекарства."], ["Библиотека – это место,", "где можно взять книги."]], { how: say("Who or what is it? Connect.", "Wer oder was ist das? Verbinde.") }),
      build(["Это друг, который живёт в_Москве.|This is the friend who lives in Moscow.|Das ist der Freund, der in Moskau wohnt.", "Вот фильм, который мне понравился.;Вот фильм, который понравился мне.|Here is the film that I liked.|Hier ist der Film, der mir gefallen hat.", "Я знаю девушку, которая говорит по-китайски.|I know a young woman who speaks Chinese.|Ich kenne eine junge Frau, die Chinesisch spricht."]),
    ],
  },
  {
    id: "b1-02", ru: "Друг, которому я звоню", title: say("Который in all cases", "Который in allen Fällen"), cover: "телефон", tone: "teal",
    tasks: [
      rule({ title: say("Gender from the left, case from the right", "Geschlecht von links, Fall von rechts"), text: say("The noun before it gives the gender. The verb behind it gives the case: я звоню другу, so друг, которому я звоню.", "Das Nomen davor bestimmt das Geschlecht, das Verb dahinter den Fall: я звоню другу, also друг, которому я звоню.") }),
      paradigm([say("what follows", "danach kommt"), "друг", "подруга"], [["я вижу", "{!которого}", "{которую}"], ["я звоню", "{которому}", "{которой}"], ["я живу", "с {которым}", "с {которой}"], ["я говорю", "о {котором}", "о {которой}"]]),
      fill(["Это фильм, о {котором} все говорят.|This is the film that everyone is talking about.|Das ist der Film, über den alle sprechen.", "Вот девушка, с {которой} я работаю.|This is the woman I work with.|Das ist die Frau, mit der ich arbeite.", "Где ключи, {которые} я искал?|Where are the keys that I was looking for?|Wo sind die Schlüssel, die ich gesucht habe?", "Это врач, {которому} я доверяю.|This is a doctor whom I trust.|Das ist ein Arzt, dem ich vertraue."], { extra: ["который"] }),
      choose([["Это город. Я в нём родился.", "+Это город, в котором я родился.", "Это город, который я родился."], ["Это подруга. Я ей помог.", "Это подруга, которую я помог.", "+Это подруга, которой я помог."], ["Это книга. Я её ищу.", "+Это книга, которую я ищу.", "Это книга, которой я ищу."]], say("Two sentences become one. Which one is right?", "Aus zwei Sätzen wird einer. Welcher ist richtig?"), "stacked"),
    ],
  },
  {
    id: "b1-03", ru: "Чтобы", title: say("Purpose and wishes", "Zweck und Wunsch"), cover: "ключ", tone: "teal",
    tasks: [
      rule({ title: say("One person or two?", "Eine Person oder zwei?"), text: say("If one person does both, чтобы takes the infinitive: “in order to”. If someone else is to act, it takes the past form.", "Tut eine Person beides, folgt der Infinitiv: „um zu“. Soll jemand anders etwas tun, folgt die Vergangenheitsform: „dass“."), examples: ["Я учусь, чтобы найти работу.|I am studying in order to find a job.|Ich lerne, um Arbeit zu finden.", "Я хочу, чтобы ты пришёл.|I want you to come.|Ich möchte, dass du kommst."] }),
      match([["Я встал рано,", "чтобы успеть на поезд."], ["Он позвонил врачу,", "чтобы записаться на приём."], ["Мы открыли окно,", "чтобы стало свежее."], ["Она копит деньги,", "чтобы купить машину."]], { how: say("What for? Connect.", "Wozu? Verbinde.") }),
      choose([["Мама хочет, чтобы я … комнату.", "убираю", "+убрал", "убрать"], ["Я пришёл, чтобы … тебе.", "+помочь", "помог", "помогу"], ["Скажи ему, чтобы он …", "позвонит", "+позвонил", "позвонить"]], pickForm),
      choose([["Я думаю, … он прав.", "+что", "чтобы"], ["Я хочу, … ты отдохнул.", "что", "+чтобы"], ["Она сказала, … придёт.", "+что", "чтобы"], ["Врач посоветовал, … я больше гулял.", "что", "+чтобы"]], say("Что or чтобы?", "Что oder чтобы?")),
    ],
  },
  {
    id: "b1-04", ru: "Если бы…", title: say("What would be if …", "Was wäre, wenn …"), cover: "облако", tone: "teal",
    tasks: [
      rule({ title: say("Only imagined", "Nur gedacht"), text: say("Бы with the past form shows that something is not real or is only a wish. It works for yesterday, today and tomorrow.", "Бы und die Vergangenheitsform zeigen, dass etwas nicht wirklich ist oder nur gewünscht. Das gilt für gestern, heute und morgen."), examples: ["Если бы у меня было время, я бы пришёл.|If I had time, I would come.|Wenn ich Zeit hätte, würde ich kommen."] }),
      choose([["Если будет время, я приду.", say("+possible", "möglich"), say("only imagined", "nur gedacht")], ["Если бы я знал, я бы сказал.", say("possible", "möglich"), say("+only imagined", "nur gedacht")], ["Если пойдёт дождь, останемся дома.", say("+possible", "möglich"), say("only imagined", "nur gedacht")]], say("Possible or only imagined?", "Möglich oder nur gedacht?")),
      match([["Если бы я был богатым,", "я бы купил дом у моря."], ["Если бы ты позвонил,", "я бы тебя встретил."], ["Если бы не пробка,", "мы бы не опоздали."], ["Если бы она знала испанский,", "она бы жила в Мадриде."]], { how: halves }),
      fill(["На твоём месте я {бы} подождал.|In your place I would wait.|An deiner Stelle würde ich warten.", "Если бы я {знал} адрес, я бы приехал.|If I knew the address, I would come.|Wenn ich die Adresse wüsste, würde ich kommen.", "Я {хотел} бы жить у моря.|I would like to live by the sea.|Ich würde gern am Meer wohnen.", "Если бы не ты, я бы {заблудился}.|Without you I would have got lost.|Ohne dich hätte ich mich verlaufen."], { extra: ["знаю"] }),
    ],
  },
  {
    id: "b1-05", ru: "Он сказал, что…", title: say("Passing on what someone said", "Weitersagen, was jemand gesagt hat"), cover: "сообщение", tone: "rose",
    tasks: [
      rule({ title: say("The tense stays", "Die Zeit bleibt gleich"), text: say("Russian keeps the tense that the person used. A question with yes or no gets ли after the word in question.", "Das Verb behält die Zeit, die die Person benutzt hat. Bei Ja-Nein-Fragen steht ли hinter dem Wort, nach dem gefragt wird."), examples: ["Он сказал, что он занят.|He said that he was busy.|Er hat gesagt, dass er beschäftigt ist.", "Она спросила, дома ли Дима.|She asked whether Dima was at home.|Sie hat gefragt, ob Dima zu Hause ist."] }),
      choose([["Лена: «Я приду завтра.»", "+Лена сказала, что придёт завтра.", "Лена сказала, чтобы пришла завтра."], ["Дима: «Позвони мне!»", "Дима сказал, что позвонил ему.", "+Дима попросил, чтобы я ему позвонил."], ["Аня: «Где музей?»", "+Аня спросила, где музей.", "Аня спросила, что где музей."]], say("How do you pass it on?", "Wie sagst du das weiter?"), "stacked"),
      build(["Он спросил, есть ли у_меня вопросы.|He asked whether I had any questions.|Er hat gefragt, ob ich Fragen habe.", "Я не знаю, открыт ли магазин.|I don’t know whether the shop is open.|Ich weiß nicht, ob der Laden offen ist.", "Она сказала, что уже поела.|She said that she had already eaten.|Sie hat gesagt, dass sie schon gegessen hat."]),
      fill(["Он {обещал}, что вернётся.|He promised that he would come back.|Er hat versprochen, dass er zurückkommt.", "Она {спросила}, когда мы придём.|She asked when we would come.|Sie hat gefragt, wann wir kommen.", "Врач {посоветовал} мне отдохнуть.|The doctor advised me to rest.|Der Arzt hat mir geraten, mich auszuruhen.", "Я {ответил}, что не знаю.|I answered that I didn’t know.|Ich habe geantwortet, dass ich es nicht weiß."], { how: say("Which verb fits?", "Welches Verb passt?"), extra: ["спрашивает"] }),
    ],
  },
  {
    id: "b1-06", ru: "Решал и решил", title: say("Both aspects in one story", "Beide Aspekte in einer Geschichte"), cover: "чайник", tone: "rose",
    tasks: [
      rule({ title: say("In progress or complete", "Im Verlauf oder abgeschlossen"), text: say("Делать is imperfective, сделать perfective. Two things that go on together are both imperfective. What suddenly happens is perfective.", "Делать ist unvollendet, сделать vollendet. Laufen zwei Handlungen nebeneinander, sind beide unvollendet. Was plötzlich passiert, ist vollendet."), examples: ["Пока я готовил, она читала.|While I was cooking, she was reading.|Während ich kochte, las sie.", "Когда я готовил, позвонила мама.|While I was cooking, Mum called.|Als ich kochte, rief Mama an."] }),
      match([["решать", "решить"], ["вставать", "встать"], ["давать", "дать"], ["собирать", "собрать"], ["помогать", "помочь"], ["выбирать", "выбрать"]], { how: say("Imperfective and perfective: connect the pairs.", "Unvollendet und vollendet: Verbinde die Paare."), variant: "across" }),
      choose([["Когда я …, зазвонил телефон.", "заснул", "+спал"], ["Она закрыла окно и … свет.", "+выключила", "выключала"], ["Пока дети играли, мы …", "поговорили", "+разговаривали"], ["Я долго … ключи.", "+искал", "нашёл"]], pickVerb),
      fill(["Он долго {решал} задачу.|He worked on the problem for a long time.|Er hat lange an der Aufgabe gerechnet.", "Наконец он {решил} задачу.|At last he solved the problem.|Endlich hat er die Aufgabe gelöst.", "Мы три часа {сдавали} экзамен.|We sat the exam for three hours.|Unsere Prüfung hat drei Stunden gedauert.", "Ура, мы все {сдали} экзамен!|Hooray, we all passed the exam!|Hurra, wir haben alle die Prüfung bestanden!"], { how: say("In progress or complete?", "Im Verlauf oder abgeschlossen?") }),
    ],
  },
  {
    id: "b1-07", ru: "Начать, забыть, успеть", title: say("Verb and infinitive", "Verb und Infinitiv"), cover: "будильник", tone: "rose",
    tasks: [
      rule({ title: say("Which aspect follows?", "Welcher Aspekt folgt?"), text: say("After начать, продолжать, перестать and привыкнуть comes the imperfective. After забыть, успеть and удалось the perfective.", "Nach начать, продолжать, перестать und привыкнуть steht der unvollendete Aspekt, nach забыть, успеть und удалось der vollendete."), examples: ["Он начал читать.|He started reading.|Er hat angefangen zu lesen.", "Я забыл купить хлеб.|I forgot to buy bread.|Ich habe vergessen, Brot zu kaufen."] }),
      choose([["Он начал … по-русски.", "+говорить", "сказать"], ["Я забыл … дверь!", "закрывать", "+закрыть"], ["Перестань …!", "+кричать", "крикнуть"], ["Мы успели … билеты.", "покупать", "+купить"], ["Она привыкла рано …", "+вставать", "встать"]], pickVerb),
      fill(["Она бросила {курить}.|She has given up smoking.|Sie hat mit dem Rauchen aufgehört.", "Мне удалось {найти} работу.|I managed to find a job.|Es ist mir gelungen, Arbeit zu finden.", "Продолжайте {читать}, пожалуйста.|Please go on reading.|Lesen Sie bitte weiter.", "Не забудь {позвонить} маме!|Don’t forget to call Mum!|Vergiss nicht, Mama anzurufen!"], { extra: ["звонить"] }),
      write({ how: say("What have you started doing? What have you given up?", "Womit hast du angefangen? Womit hast du aufgehört?"), help: ["Я начал / начала …", "Я перестал / перестала …", "Я привык / привыкла …"], lines: 3, model: "Я начала бегать по утрам. Я перестала есть сладкое. Я привыкла рано ложиться спать." }),
    ],
  },
  {
    id: "b1-08", ru: "Скажи! Не говори!", title: say("Requests and bans", "Bitten und Verbote"), cover: "свет", tone: "rose",
    tasks: [
      rule({ title: say("Do it! Don’t do it!", "Mach das! Lass das!"), text: say("A single request is perfective, a ban with не imperfective.", "Eine einmalige Bitte ist vollendet, ein Verbot mit не unvollendet."), examples: ["Закрой окно!|Close the window!|Mach das Fenster zu!", "Не закрывай окно!|Don’t close the window!|Lass das Fenster offen!"] }),
      forms(["закрой – не {!закрывай}", "скажи – не {говори}", "купи – не {покупай}", "возьми – не {бери}", "открой – не {открывай}", "встань – не {вставай}"], { how: say("Turn the request into a ban.", "Mach aus der Bitte ein Verbot.") }),
      match([["Осторожно, не упади!", say("The path is icy.", "Der Weg ist glatt.")], ["Угощайся!", say("You offer biscuits.", "Du bietest Kekse an.")], ["Не волнуйся!", say("Someone is nervous.", "Jemand ist aufgeregt.")], ["Выздоравливай!", say("Someone is ill.", "Jemand ist krank.")]], { how: say("When do you say it?", "Wann sagst du das?") }),
      choose([["Лена, … мне, пожалуйста!", "+помоги", "помогите"], ["Дети, … руки!", "помой", "+помойте"], ["Доктор, … меня, пожалуйста!", "+послушайте", "послушай"]], say("One friend, several people or politely?", "Eine Freundin, mehrere Personen oder höflich?")),
    ],
  },
  {
    id: "b1-09", ru: "Дойти, перейти, зайти", title: say("Prefixes on the way", "Vorsilben unterwegs"), cover: "мост", tone: "blue",
    tasks: [
      rule({ title: say("Five more directions", "Fünf weitere Richtungen"), text: say("They also work with ехать: доехать, переехать.", "Sie passen auch zu ехать: доехать, переехать."), table: { head: [say("prefix", "Vorsilbe"), say("meaning", "Bedeutung"), say("example", "Beispiel")], rows: [["до-", say("as far as", "bis zu"), "дойти до метро"], ["пере-", say("across", "hinüber"), "перейти улицу"], ["за-", say("to drop in", "kurz vorbei"), "зайти в магазин"], ["под-", say("up to", "heran"), "подойти к окну"], ["про-", say("past, through", "vorbei, hindurch"), "пройти мимо школы"]] } }),
      choose([["Осторожно! Здесь нельзя … улицу.", "+переходить", "доходить"], ["Я … к вам после работы.", "+зайду", "перейду"], ["Как … до вокзала?", "+доехать", "уехать"], ["Мы … мимо старой церкви.", "+прошли", "дошли"], ["Он … к кассе и купил билет.", "перешёл", "+подошёл"]], say("Which prefix fits?", "Welche Vorsilbe passt?")),
      story("Утром я {дошёл} до остановки и сел на автобус. Автобус {проехал} мимо парка и {переехал} через мост. Потом я вышел и {зашёл} в магазин за цветами. Когда я {подошёл} к дому Лены, она уже ждала меня.", { extra: ["ушёл"] }),
      build(["Перейдите улицу и идите прямо.|Cross the street and go straight ahead.|Gehen Sie über die Straße und dann geradeaus.", "Как дойти до музея?|How do I get to the museum on foot?|Wie komme ich zu Fuß zum Museum?", "Заходи к_нам на_чай!;Заходи на_чай к_нам!|Drop in for tea!|Komm auf einen Tee vorbei!"]),
    ],
  },
  {
    id: "b1-10", ru: "Нести, вести, везти", title: say("Carrying, leading, driving", "Tragen, führen, fahren"), cover: "сумку", tone: "blue",
    tasks: [
      rule({ title: say("Three ways to bring something", "Dreimal „bringen“"), text: say("What matters is how it moves.", "Es kommt darauf an, wie sich etwas bewegt."), table: { head: [say("verb", "Verb"), say("how?", "wie?"), say("example", "Beispiel")], rows: [["нести", say("in the hands", "in den Händen"), "Я несу сумку."], ["вести", say("walking along together", "zu Fuß nebenher"), "Я веду сына в школу."], ["везти", say("by car, bus, train", "mit Auto, Bus, Zug"), "Я везу сына в школу."]] } }),
      choose([["Папа … дочь в школу на машине.", "ведёт", "+везёт", "несёт"], ["Она … тяжёлую сумку.", "+несёт", "везёт", "ведёт"], ["Мальчик … собаку на поводке.", "везёт", "+ведёт", "несёт"], ["Поезд … туристов в Казань.", "+везёт", "ведёт", "несёт"]], pickVerb),
      forms(["нести – он {!нёс}", "вести – он {вёл}", "везти – он {вёз}", "принести – она {принесла}", "привести – она {привела}", "привезти – она {привезла}"], { how: say("Write the past form.", "Schreib die Vergangenheitsform.") }),
      fill(["{Принеси} мне, пожалуйста, воды.|Please bring me some water.|Bring mir bitte etwas Wasser.", "Что ты {привёз} из отпуска?|What did you bring back from your holiday?|Was hast du aus dem Urlaub mitgebracht?", "Можно {привести} друга?|Can I bring a friend along?|Kann ich einen Freund mitbringen?", "Она {отвезла} бабушку на вокзал.|She drove Grandma to the station.|Sie hat Oma zum Bahnhof gefahren."], { extra: ["несу"] }),
    ],
  },
  {
    id: "b1-11", ru: "Новый, нового, новому", title: say("Adjectives in all cases", "Adjektive in allen Fällen"), cover: "улица", tone: "blue",
    tasks: [
      paradigm([nothing, "новый дом", "новая школа"], [["что?", "новый дом", "{!новую} школу"], ["чего?", "{нового} дома", "{новой} школы"], ["чему?", "{новому} дому", "{новой} школе"], ["чем?", "{новым} домом", "{новой} школой"], ["о чём?", "о {новом} доме", "о {новой} школе"]]),
      fill(["Я живу в {большом} городе.|I live in a big city.|Ich wohne in einer großen Stadt.", "У нас нет {горячей} воды.|We have no hot water.|Wir haben kein heißes Wasser.", "Она купила {красную} юбку.|She bought a red skirt.|Sie hat einen roten Rock gekauft.", "Я позвонил {старому} другу.|I called an old friend.|Ich habe einen alten Freund angerufen."], { extra: ["старый"] }),
      choose([["В … комнате темно.", "маленькая", "+маленькой", "маленькую"], ["Он ждёт … брата.", "+младшего", "младший", "младшему"], ["Я пью кофе с … молоком.", "холодного", "+холодным", "холодное"], ["Я люблю … музыку.", "русская", "русской", "+русскую"]], pickForm),
      build(["Мы встретились в_маленьком кафе.;В_маленьком кафе мы встретились.|We met in a small café.|Wir haben uns in einem kleinen Café getroffen.", "Она работает в_новой школе.;В_новой школе она работает.|She works at a new school.|Sie arbeitet an einer neuen Schule."]),
    ],
  },
  {
    id: "b1-12", ru: "Друзьям, с друзьями, о друзьях", title: say("The plural in all cases", "Der Plural in allen Fällen"), cover: "дети", tone: "blue",
    tasks: [
      rule({ title: say("Three endings for all", "Drei Endungen für alle"), text: say("In the plural он, она and оно words take the same endings: ам, ами, ах. After a soft consonant: ям, ями, ях.", "Im Plural haben он-, она- und оно-Wörter dieselben Endungen: ам, ами, ах. Nach weichem Konsonanten: ям, ями, ях.") }),
      paradigm([nothing, "студенты", "книги", "друзья"], [["кому? чему?", "{!студентам}", "{книгам}", "{друзьям}"], ["кем? чем?", "{студентами}", "{книгами}", "{друзьями}"], ["о ком? о чём?", "о {студентах}", "о {книгах}", "о {друзьях}"]]),
      fill(["Он помогает {соседям}.|He helps the neighbours.|Er hilft den Nachbarn.", "Мы гуляем с {детьми}.|We are out for a walk with the children.|Wir gehen mit den Kindern spazieren.", "В {магазинах} много людей.|There are many people in the shops.|In den Geschäften sind viele Leute.", "Я часто пишу {родителям}.|I often write to my parents.|Ich schreibe meinen Eltern oft."], { extra: ["дети"] }),
      choose([["Я говорил с новыми …", "соседи", "+соседями", "соседей"], ["В старых … нет лифта.", "домами", "+домах", "дома"], ["Мы рады … гостям.", "+нашим", "наши", "наших"], ["Это книга для … детей.", "маленькие", "+маленьких", "маленьким"]], pickForm),
    ],
  },
  {
    id: "b1-13", ru: "Свой и себя", title: say("One’s own, oneself", "Das Eigene und sich selbst"), cover: "рубашка", tone: "violet",
    tasks: [
      rule({ title: say("Whose wife?", "Wessen Frau?"), text: say("Свой always points to the person who acts. Его, её and их point to someone else.", "Свой gehört immer zu der Person, die etwas tut. Его, её und их gehören zu jemand anderem."), examples: ["Дима любит свою жену.|Dima loves his own wife.|Dima liebt seine eigene Frau.", "Дима любит его жену.|Dima loves another man’s wife.|Dima liebt die Frau eines anderen."] }),
      choose([["Я забыл … телефон дома.", "+свой", "себя", "себе"], ["Лена рассказала о … работе.", "+своей", "себе", "своя"], ["Он купил … новую куртку.", "+себе", "себя", "свой"], ["Чувствуй … как дома!", "свой", "себе", "+себя"]], say("Свой or себя? Which form?", "Свой oder себя? In welcher Form?")),
      paradigm([nothing, "себя"], [["кого?", "{!себя}"], ["кому?", "{себе}"], ["с кем?", "с {собой}"], ["о ком?", "о {себе}"]]),
      write({ how: say("Introduce yourself in a new course.", "Stell dich in einem neuen Kurs vor."), situation: "Расскажите немного о себе!", points: [say("your job or your studies", "dein Beruf oder deine Ausbildung"), say("your family", "deine Familie"), say("why you are learning Russian", "warum du Russisch lernst")], lines: 4, model: "Меня зовут Анна, я работаю медсестрой. Я живу со своим мужем и двумя детьми. Я учу русский, чтобы разговаривать со своей бабушкой." }),
    ],
  },
  {
    id: "b1-14", ru: "Мыться, встречаться", title: say("Verbs with ся", "Verben mit ся"), cover: "душ", tone: "violet",
    tasks: [
      rule({ title: say("What ся can mean", "Was ся bedeuten kann"), text: say("After a vowel it is сь: я моюсь.", "Nach einem Vokal steht сь: я моюсь."), table: { head: [say("meaning", "Bedeutung"), say("examples", "Beispiele")], rows: [[say("oneself", "sich selbst"), "мыться, одеваться"], [say("each other", "einander"), "встречаться, обниматься"], [say("it happens by itself", "es passiert von allein"), "открываться, начинаться"]] } }),
      choose([["Фильм … в восемь.", "начинает", "+начинается"], ["Учитель … урок.", "+начинает", "начинается"], ["Мама … ребёнка.", "+моет", "моется"], ["Дверь … сама.", "закрывает", "+закрывается"], ["Мы часто …", "встречаем", "+встречаемся"]], say("With or without ся?", "Mit oder ohne ся?")),
      match([["Они любят", "друг друга."], ["Они помогают", "друг другу."], ["Они разговаривают", "друг с другом."], ["Они думают", "друг о друге."]], { how: say("“Each other” changes too. Connect.", "Auch „einander“ verändert sich. Verbinde.") }),
      fill(["Я {одеваюсь} и иду на работу.|I get dressed and go to work.|Ich ziehe mich an und gehe zur Arbeit.", "Мы {познакомились} в поезде.|We met on the train.|Wir haben uns im Zug kennengelernt.", "Не {волнуйся}, всё будет хорошо!|Don’t worry, everything will be fine!|Keine Sorge, alles wird gut!", "Где {находится} вокзал?|Where is the station?|Wo befindet sich der Bahnhof?"], { extra: ["находит"] }),
    ],
  },
  {
    id: "b1-15", ru: "За час, через час, час назад", title: say("Talking about time", "Zeitangaben"), cover: "часы", tone: "violet",
    tasks: [
      rule({ title: say("Two hours in five ways", "Zwei Stunden auf fünf Arten"), text: say("The small word decides.", "Das kleine Wort entscheidet."), table: { head: [say("Russian", "Russisch"), say("meaning", "Bedeutung")], rows: [["два часа", say("for two hours", "zwei Stunden lang")], ["за два часа", say("within two hours, then it is done", "innerhalb von zwei Stunden, dann ist es fertig")], ["через два часа", say("two hours from now", "in zwei Stunden, von jetzt an")], ["два часа назад", say("two hours ago", "vor zwei Stunden")], ["на два часа", say("for two hours, that is the plan", "für zwei Stunden, so ist es geplant")]] } }),
      choose([["Я прочитал книгу … три дня.", "+за", "через", "до"], ["Мы едем в Сочи … неделю.", "за", "+на", "назад"], ["Поезд отправляется … пять минут.", "+через", "назад", "с"], ["Она уехала год …", "через", "за", "+назад"]], pickWord),
      fill(["Магазин открыт {с} девяти до шести.|The shop is open from nine to six.|Der Laden ist von neun bis sechs geöffnet.", "{Во} время обеда он молчал.|During lunch he was silent.|Während des Mittagessens hat er geschwiegen.", "{По} вечерам она рисует.|In the evenings she draws.|Abends zeichnet sie.", "Приходи {к} шести часам.|Come by six o’clock.|Komm bis sechs Uhr."], { how: say("Which preposition fits?", "Welche Präposition passt?"), extra: ["на"] }),
      build(["Я вернусь через неделю.;Через неделю я вернусь.|I’ll be back in a week.|Ich komme in einer Woche zurück.", "Мы познакомились пять лет назад.;Пять лет назад мы познакомились.|We met five years ago.|Wir haben uns vor fünf Jahren kennengelernt."]),
    ],
  },
  {
    id: "b1-16", ru: "Из-за дождя", title: say("Causes and contrasts", "Gründe und Gegensätze"), cover: "дождь", tone: "violet",
    tasks: [
      rule({ title: say("Whose fault, whose merit?", "Schuld oder Verdienst?"), text: say("Из-за blames something and takes the genitive. Благодаря gives credit and takes the dative.", "Bei из-за ist etwas schuld, danach steht der Genitiv. Bei благодаря hat etwas geholfen, danach steht der Dativ."), examples: ["Из-за дождя мы остались дома.|Because of the rain we stayed at home.|Wegen des Regens sind wir zu Hause geblieben.", "Благодаря другу я нашёл работу.|Thanks to a friend I found a job.|Dank einem Freund habe ich Arbeit gefunden."] }),
      choose([["… снега мы опоздали.", "+Из-за", "Благодаря"], ["… твоей помощи я сдал экзамен.", "Из-за", "+Благодаря"], ["… шума я не спал.", "+Из-за", "Благодаря"], ["… врачам он снова здоров.", "Из-за", "+Благодаря"]], say("Из-за or благодаря?", "Из-за oder благодаря?")),
      forms(["дождь – из-за {!дождя}", "снег – из-за {снега}", "работа – из-за {работы}", "друг – благодаря {другу}", "помощь – благодаря {помощи}", "интернет – благодаря {интернету}"], { how: say("Write the right case.", "Schreib den richtigen Fall.") }),
      match([["Хотя было холодно,", "они купались в озере."], ["Он много работает,", "поэтому у него мало времени."], ["Мы остались дома,", "так как шёл дождь."], ["Она устала,", "но не хотела спать."]], { how: halves }),
    ],
  },
  {
    id: "b1-17", ru: "Собеседование", title: say("A job interview", "Ein Vorstellungsgespräch"), cover: "договор", tone: "orange",
    tasks: [
      match([["зарплата", say("the money you get every month", "das Geld, das du jeden Monat bekommst")], ["отпуск", say("free weeks in the year", "freie Wochen im Jahr")], ["коллега", say("someone who works with you", "jemand, der mit dir arbeitet")], ["опыт", say("what you have already learned at work", "was du bei der Arbeit schon gelernt hast")]], { how: say("What does the word mean?", "Was bedeutet das Wort?") }),
      dialogue(["Начальник: Почему вы хотите у нас {работать}?|Why would you like to work for us?|Warum möchten Sie bei uns arbeiten?", "Мария: Мне {нравится} ваша команда.|I like your team.|Mir gefällt Ihr Team.", "Начальник: Какой у вас {опыт}?|What experience do you have?|Welche Erfahrung haben Sie?", "Мария: Я пять лет {работала} в гостинице.|I worked in a hotel for five years.|Ich habe fünf Jahre in einem Hotel gearbeitet.", "Начальник: Когда вы могли бы {начать}?|When could you start?|Wann könnten Sie anfangen?"], { extra: ["нравлюсь"] }),
      read([{ kind: "notice", title: "Работа в кафе", text: "Кафе «Весна» ищет официанта. Мы предлагаем бесплатные обеды и гибкий график. Опыт не обязателен. Звоните с десяти до шести." }], [], say("Read the job advert.", "Lies die Stellenanzeige.")),
      truth([["Нужен большой опыт.|A lot of experience is needed.|Man braucht viel Erfahrung.", false], ["За обед не нужно платить.|You don’t have to pay for lunch.|Das Mittagessen kostet nichts.", true], ["Можно позвонить в девять вечера.|You can call at nine in the evening.|Man kann um neun Uhr abends anrufen.", false]]),
      write({ how: say("Apply for the job in the café.", "Bewirb dich um die Stelle im Café."), lines: 4, model: "Здравствуйте! Меня зовут Том, я студент. Я хотел бы работать в вашем кафе. Я могу работать по вечерам и в выходные. Когда можно прийти на собеседование?" }),
    ],
  },
  {
    id: "b1-18", ru: "Сдаётся квартира", title: say("Looking for a flat", "Wohnungssuche"), cover: "квартира", tone: "orange",
    tasks: [
      read([{ kind: "notice", text: "Сдаётся комната в центре, рядом с метро. Без животных." }, { kind: "notice", text: "Сдаётся двухкомнатная квартира на пятом этаже. Лифта нет." }, { kind: "notice", text: "Сдаётся дом за городом. Есть сад и гараж. Можно с собакой." }], [[say("You have a dog.", "Du hast einen Hund."), "C"], [say("You need two rooms and don’t mind stairs.", "Du brauchst zwei Zimmer, und Treppen stören dich nicht."), "B"], [say("You have no car and want to live in the centre.", "Du hast kein Auto und möchtest im Zentrum wohnen."), "A"]], say("Read the adverts. Which one suits you?", "Lies die Anzeigen. Welche passt zu dir?")),
      fill(["Сколько стоит квартира в {месяц}?|How much is the flat per month?|Was kostet die Wohnung im Monat?", "Вода и свет {включены} в цену?|Are water and electricity included in the price?|Sind Wasser und Strom im Preis enthalten?", "Когда можно {посмотреть} квартиру?|When can I see the flat?|Wann kann ich die Wohnung ansehen?", "Мы {подписали} договор на год.|We signed a contract for a year.|Wir haben einen Vertrag für ein Jahr unterschrieben."], { extra: ["месяца"] }),
      order(["Сначала я нашёл объявление в интернете.|First I found an advert on the internet.|Zuerst habe ich im Internet eine Anzeige gefunden.", "Потом я позвонил хозяину.|Then I called the landlord.|Dann habe ich den Vermieter angerufen.", "Мы вместе посмотрели квартиру.|We looked at the flat together.|Wir haben uns zusammen die Wohnung angesehen.", "Через два дня мы подписали договор.|Two days later we signed the contract.|Zwei Tage später haben wir den Vertrag unterschrieben.", "Теперь у меня есть ключи!|Now I have the keys!|Jetzt habe ich die Schlüssel!"], say("Put the story in order.", "Bring die Geschichte in die richtige Reihenfolge.")),
      write({ how: say("Write to the landlord of the house in the country.", "Schreib an den Vermieter des Hauses auf dem Land."), points: [say("Who will live there?", "Wer zieht ein?"), say("Ask what it costs.", "Frag nach dem Preis."), say("Suggest a day to look at it.", "Schlag einen Tag für die Besichtigung vor.")], lines: 4, model: "Здравствуйте! Нас двое, и у нас есть собака. Сколько стоит дом в месяц? Можно посмотреть его в субботу? С уважением, Лена Белова" }),
    ],
  },
  {
    id: "b1-19", ru: "Я хочу вернуть товар", title: say("Complaints in a shop", "Reklamieren im Geschäft"), cover: "чек", tone: "orange",
    tasks: [
      match([["Чайник протекает.", say("Water runs out of it.", "Wasser läuft heraus.")], ["Экран разбит.", say("The screen is broken.", "Der Bildschirm ist kaputt.")], ["Не хватает одной детали.", say("A part is missing.", "Ein Teil fehlt.")], ["Размер не подошёл.", say("It is too big or too small.", "Es ist zu groß oder zu klein.")]], { how: say("What is the problem? Connect.", "Was ist das Problem? Verbinde.") }),
      order(["Здравствуйте! Я хочу вернуть этот чайник.|Hello! I’d like to return this kettle.|Guten Tag! Ich möchte diesen Wasserkocher zurückgeben.", "А что с ним не так?|What is wrong with it?|Was stimmt damit nicht?", "Он протекает. Вот чек.|It leaks. Here is the receipt.|Er ist undicht. Hier ist der Kassenbon.", "Обменять его или вернуть деньги?|Shall we exchange it or refund the money?|Möchten Sie ihn umtauschen oder das Geld zurück?", "Верните, пожалуйста, деньги.|The money back, please.|Das Geld zurück, bitte."], say("Put the conversation in order.", "Bring das Gespräch in die richtige Reihenfolge.")),
      sort([[say("politely", "höflich"), ["Будьте добры!", "Вы не поможете?", "Простите, пожалуйста."]], [say("rudely", "unhöflich"), ["Что за ерунда!", "Побыстрее!", "Вы что, спите?"]]], { how: say("How does it sound? Sort.", "Wie klingt das? Sortiere.") }),
      write({ how: say("A lamp from an online shop does not work. Write to the shop.", "Eine Lampe aus dem Internet funktioniert nicht. Schreib an den Shop."), points: [say("When did you buy it?", "Wann hast du sie gekauft?"), say("What is the problem?", "Was ist das Problem?"), say("What do you want?", "Was möchtest du?")], lines: 4, model: "Здравствуйте! Неделю назад я купила у вас лампу. К сожалению, она не работает. Я хотела бы обменять её или вернуть деньги. С уважением, Анна Вебер" }),
    ],
  },
  {
    id: "b1-20", ru: "Полезные привычки", title: say("Healthy habits and advice", "Gesunde Gewohnheiten und Ratschläge"), cover: "яблоко", tone: "orange",
    tasks: [
      sort([["полезно", ["рано ложиться спать", "пить больше воды", "ходить пешком"]], ["вредно", ["мало спать", "курить", "весь день сидеть"]]], { how: say("Good or bad for you? Sort.", "Gesund oder ungesund? Sortiere.") }),
      rule({ title: say("Giving advice", "Einen Rat geben"), text: say("Советую and стоит take the dative and the infinitive.", "Nach советую und стоит stehen Dativ und Infinitiv."), examples: ["Советую вам больше спать.|I advise you to sleep more.|Ich rate Ihnen, mehr zu schlafen.", "Тебе стоит отдохнуть.|You should have a rest.|Du solltest dich ausruhen."] }),
      fill(["Советую тебе {бросить} курить.|I advise you to give up smoking.|Ich rate dir, mit dem Rauchen aufzuhören.", "Вам стоит меньше {работать}.|You should work less.|Sie sollten weniger arbeiten.", "Я {привык} бегать по утрам.|I am used to running in the morning.|Ich bin es gewohnt, morgens zu laufen.", "После спорта я чувствую {себя} лучше.|After sport I feel better.|Nach dem Sport fühle ich mich besser."], { extra: ["себе"] }),
      write({ how: say("A friend sleeps badly. Give three pieces of advice.", "Ein Freund schläft schlecht. Gib ihm drei Ratschläge."), help: ["Советую тебе …", "Тебе стоит …", "Попробуй …"], lines: 3, model: "Советую тебе не пить вечером кофе. Тебе стоит больше гулять. Попробуй выключать телефон в девять часов." }),
    ],
  },
  {
    id: "b1-21", ru: "Кто-то, кто-нибудь, никто", title: say("Someone, anyone, no one", "Jemand, irgendwer, niemand"), cover: "окно", tone: "red",
    tasks: [
      rule({ title: say("То, нибудь and ни", "То, нибудь und ни"), text: say("Кто-то is a certain person, but you don’t know who. Кто-нибудь can be anyone. With никто the verb needs не.", "Кто-то ist eine bestimmte Person, du weißt nur nicht, wer. Bei кто-нибудь ist es egal, wer. Mit никто steht vor dem Verb не."), examples: ["Кто-то звонит.|Someone is calling.|Jemand ruft an.", "Кто-нибудь дома?|Is anybody at home?|Ist irgendjemand zu Hause?", "Никто не знает.|Nobody knows.|Niemand weiß es."] }),
      choose([["Слышишь? … стучит в дверь.", "Кто-нибудь", "+Кто-то", "Никто"], ["Я голоден. Купи … поесть!", "что-то", "+что-нибудь", "ничего"], ["Он … не боится.", "+ничего", "что-то", "что-нибудь"], ["Ты … был в Казани?", "никогда", "+когда-нибудь", "нигде"]], pickWord),
      match([["где-то", say("somewhere", "irgendwo")], ["куда-нибудь", say("to any place", "irgendwohin")], ["нигде", say("nowhere", "nirgends")], ["никогда", say("never", "nie")], ["когда-нибудь", say("some day", "irgendwann")]]),
      build(["Я здесь никого не знаю.;Здесь я никого не знаю.;Я никого здесь не знаю.;Я никого не знаю здесь.|I don’t know anyone here.|Ich kenne hier niemanden.", "Он никогда ничего не забывает.;Он ничего никогда не забывает.|He never forgets anything.|Er vergisst nie etwas.", "Давай пойдём куда-нибудь!;Давай куда-нибудь пойдём!|Let’s go somewhere!|Lass uns irgendwohin gehen!"]),
    ],
  },
  {
    id: "b1-22", ru: "Однажды вечером…", title: say("Telling a story", "Eine Geschichte erzählen"), cover: "собака", tone: "red",
    tasks: [
      match([["сначала", say("at first", "zuerst")], ["потом", say("then", "dann")], ["вдруг", say("suddenly", "plötzlich")], ["к счастью", say("luckily", "zum Glück")], ["в конце концов", say("in the end", "schließlich")]]),
      story("{Однажды} вечером мы гуляли в лесу. Было тихо. {Вдруг} мы услышали странный звук. {Сначала} мы испугались, но {потом} увидели маленькую собаку. Она потерялась. К {счастью}, на ошейнике был номер телефона. Через {час} приехал хозяин и поблагодарил нас.", { extra: ["никогда"] }),
      truth([["Они гуляли утром.|They went for a walk in the morning.|Sie sind morgens spazieren gegangen.", false], ["Собака потерялась.|The dog was lost.|Der Hund hatte sich verlaufen.", true], ["Хозяин приехал на следующий день.|The owner came the next day.|Der Besitzer kam am nächsten Tag.", false]]),
      write({ how: say("Tell a short story that happened to you.", "Erzähl eine kurze Geschichte, die du erlebt hast."), help: ["Однажды …", "Вдруг …", "К счастью, …", "В конце концов …"], lines: 5, model: "Однажды я ехал в поезде и заснул. Вдруг я проснулся и понял, что проехал свою станцию. К счастью, через десять минут шёл поезд обратно. В конце концов я опоздал только на полчаса." }),
    ],
  },
  {
    id: "b1-23", ru: "Новости", title: say("Reading the news", "Nachrichten lesen"), cover: "новости", tone: "red",
    tasks: [
      read([{ kind: "news", title: "Новый парк", text: "В центре города открыли новый парк. В нём есть озеро и детская площадка." }, { kind: "news", title: "Аэропорт закрыт", text: "Из-за сильного снега аэропорт закрыт до вечера. Пассажиров просят проверить свои рейсы." }, { kind: "news", title: "Курс испанского", text: "Библиотека приглашает всех на бесплатный курс. Занятия начинаются в октябре." }], [[say("You are flying to Sochi today.", "Du fliegst heute nach Sotschi."), "B"], [say("You want to learn something new.", "Du möchtest etwas Neues lernen."), "C"], [say("You want to spend the day outside with children.", "Du möchtest mit Kindern nach draußen."), "A"]], say("Which news matters to you?", "Welche Nachricht ist für dich wichtig?")),
      choose([["Почему закрыт аэропорт?", "+из-за снега", "из-за ремонта"], ["Сколько стоит курс?", "тысячу рублей", "+нисколько"], ["Что есть в новом парке?", "+озеро", "кафе"]]),
      fill(["Концерт {состоится} в субботу.|The concert will take place on Saturday.|Das Konzert findet am Samstag statt.", "По {словам} врачей, гриппа стало меньше.|According to doctors, there is less flu.|Laut den Ärzten gibt es weniger Grippe.", "В центре {произошла} авария.|There was an accident in the centre.|Im Zentrum gab es einen Unfall.", "Город {планирует} новую линию метро.|The city is planning a new metro line.|Die Stadt plant eine neue U-Bahn-Linie."], { how: say("Typical for the news. Complete the sentences.", "Typisch für Nachrichten. Ergänze die Sätze."), extra: ["слова"] }),
      write({ how: say("Write a short piece of news about your town.", "Schreib eine kurze Nachricht über deine Stadt."), lines: 3, model: "В нашем городе открыли новую библиотеку. В ней есть кафе и комната для детей. По субботам там проходят концерты." }),
    ],
  },
  {
    id: "b1-24", ru: "Уважаемая Мария Ивановна!", title: say("Formal letters", "Formelle Briefe"), cover: "почтовый", tone: "red",
    tasks: [
      sort([[say("to a friend", "an eine Freundin"), ["Привет!", "Обнимаю", "Пока!"]], [say("to an office", "an ein Amt"), ["Уважаемая госпожа Белова!", "С уважением", "Заранее благодарю"]]], { how: say("Who do you write it to? Sort.", "An wen schreibst du das? Sortiere.") }),
      match([["Напишите мне.", "Сообщите мне, пожалуйста."], ["Я хочу узнать …", "Я хотел бы узнать …"], ["Спасибо!", "Благодарю вас."], ["Вот мои документы.", "Прилагаю документы."]], { how: say("How does it sound in a formal letter? Connect.", "Wie klingt das in einem formellen Brief? Verbinde.") }),
      order(["Уважаемый Иван Петрович!|Dear Ivan Petrovich,|Sehr geehrter Iwan Petrowitsch,", "Я пишу вам по поводу курса русского языка.|I am writing about the Russian course.|ich schreibe Ihnen wegen des Russischkurses.", "Сообщите, пожалуйста, когда он начинается.|Please let me know when it starts.|Bitte teilen Sie mir mit, wann er beginnt.", "Заранее благодарю за ответ.|Thank you in advance for your answer.|Vielen Dank im Voraus für Ihre Antwort.", "С уважением, Том Браун|Yours sincerely, Tom Brown|Mit freundlichen Grüßen, Tom Brown"], say("Put the letter in order.", "Bring den Brief in die richtige Reihenfolge.")),
      write({ how: say("Write to a language school.", "Schreib an eine Sprachschule."), points: [say("Say who you are.", "Sag, wer du bist."), say("Ask about the price and the dates.", "Frag nach Preis und Terminen."), say("Thank them.", "Bedank dich.")], lines: 5, model: "Уважаемая госпожа Белова! Меня зовут Анна Вебер, я учу русский два года. Я хотела бы узнать, сколько стоит летний курс и когда он начинается. Заранее благодарю за ответ. С уважением, Анна Вебер" }),
    ],
  },
  {
    id: "b1-25", ru: "Я это умею!", title: say("What you can do now", "Das kannst du jetzt"), cover: "звезда", tone: "green",
    tasks: [
      choose([["Это друг, … я доверяю.", "который", "+которому", "которого"], ["Я хочу, чтобы ты …", "придёшь", "+пришёл", "прийти"], ["Если бы я знал, я … сказал.", "+бы", "буду", "был"], ["Она начала … по-русски.", "+говорить", "сказать", "скажет"], ["… дождя мы остались дома.", "Благодаря", "+Из-за", "Хотя"], ["Он спросил, дома … Лена.", "если", "+ли", "бы"]], pickForm),
      fill(["Я вернусь {через} час.|I’ll be back in an hour.|Ich bin in einer Stunde zurück.", "Не {открывай} окно, мне холодно!|Don’t open the window, I am cold!|Lass das Fenster zu, mir ist kalt!", "Расскажите немного о {себе}.|Tell us a little about yourself.|Erzählen Sie ein wenig über sich.", "{Хотя} было поздно, мы гуляли.|Although it was late, we went for a walk.|Obwohl es spät war, sind wir spazieren gegangen."], { extra: ["открой"] }),
      check([say("explain why and what for.", "erklären, warum und wozu ich etwas tue."), say("tell a story in the right order.", "eine Geschichte der Reihe nach erzählen."), say("write a formal letter.", "einen formellen Brief schreiben."), say("say what I would do if …", "sagen, was ich tun würde, wenn …")]),
    ],
  },
]
