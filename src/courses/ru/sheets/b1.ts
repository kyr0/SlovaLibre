import {
  build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, read, rule, say, sort, story, truth, write,
  type Sheet,
} from "../../../exercises/sheet"

const pickForm = say("Which form is right?")
const pickWord = say("Which word fits?")
const pickVerb = say("Which verb fits?")
const halves = say("Connect the halves of the sentences.")
/** Longer sentences, reasons, wishes and stories, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const b1Sheets: Sheet[] = [
  {
    id: "b1-01", text: "Человек, который…", title: say("Relative clauses"), cover: "учительница", tone: "teal",
    tasks: [
      rule({ title: say("*Который* adds information"), text: say("It stands for the noun before it and has the same gender. A comma goes before it."), table: { head: ["он", "она", "оно", "они"], rows: [["друг, который", "книга, которая", "письмо, которое", "люди, которые"]] } }),
      choose([["Вот человек, … мне помог.", "+который", "которая", "которые"], ["Где книга, … лежала на столе?", "который", "+которая", "которое"], ["Это дети, … живут рядом.", "которое", "+которые", "который"], ["Покажи письмо, … пришло вчера.", "+которое", "которая", "которые"]], pickForm),
      match([["Врач – это человек,", "который лечит людей."], ["Повар – это человек,", "который готовит еду."], ["Аптека – это место,", "где продают лекарства."], ["Библиотека – это место,", "где можно взять книги."]], { how: say("Who or what is it? Connect.") }),
      build(["Это друг, который живёт в_Москве.|This is the friend who lives in Moscow.", "Вот фильм, который мне понравился.;Вот фильм, который понравился мне.|Here is the film that I liked.", "Я знаю девушку, которая говорит по-китайски.|I know a young woman who speaks Chinese."]),
    ],
  },
  {
    id: "b1-02", text: "Друг, которому я звоню", title: say("*Который* in all cases"), cover: "телефон", tone: "teal",
    tasks: [
      rule({ title: say("Gender from the left, case from the right"), text: say("The noun before it gives the gender. The verb behind it gives the case: *я звоню другу*, so *друг, которому я звоню*.") }),
      paradigm([say("what follows"), "друг", "подруга"], [["я вижу", "{!которого}", "{которую}"], ["я звоню", "{которому}", "{которой}"], ["я живу", "с {которым}", "с {которой}"], ["я говорю", "о {котором}", "о {которой}"]]),
      fill(["Это фильм, о {котором} все говорят.|This is the film that everyone is talking about.", "Вот девушка, с {которой} я работаю.|This is the woman I work with.", "Где ключи, {которые} я искал?|Where are the keys that I was looking for?", "Это врач, {которому} я доверяю.|This is a doctor whom I trust."], { extra: ["который"] }),
      choose([["Это город. Я в нём родился.", "+Это город, в котором я родился.", "Это город, который я родился."], ["Это подруга. Я ей помог.", "Это подруга, которую я помог.", "+Это подруга, которой я помог."], ["Это книга. Я её ищу.", "+Это книга, которую я ищу.", "Это книга, которой я ищу."]], say("Two sentences become one. Which one is right?"), "stacked"),
    ],
  },
  {
    id: "b1-03", text: "Чтобы", title: say("Purpose and wishes"), cover: "ключ", tone: "teal",
    tasks: [
      rule({ title: say("One person or two?"), text: say("If one person does both, *чтобы* takes the infinitive: “in order to”. If someone else is to act, it takes the past form."), examples: ["Я учусь, чтобы найти работу.|I am studying in order to find a job.", "Я хочу, чтобы ты пришёл.|I want you to come."] }),
      match([["Я встал рано,", "чтобы успеть на поезд."], ["Он позвонил врачу,", "чтобы записаться на приём."], ["Мы открыли окно,", "чтобы стало свежее."], ["Она копит деньги,", "чтобы купить машину."]], { how: say("What for? Connect.") }),
      choose([["Мама хочет, чтобы я … комнату.", "убираю", "+убрал", "убрать"], ["Я пришёл, чтобы … тебе.", "+помочь", "помог", "помогу"], ["Скажи ему, чтобы он …", "позвонит", "+позвонил", "позвонить"]], pickForm),
      choose([["Я думаю, … он прав.", "+что", "чтобы"], ["Я хочу, … ты отдохнул.", "что", "+чтобы"], ["Она сказала, … придёт.", "+что", "чтобы"], ["Врач посоветовал, … я больше гулял.", "что", "+чтобы"]], say("*Что* or *чтобы*?")),
    ],
  },
  {
    id: "b1-04", text: "Если бы…", title: say("What would be if …"), cover: "облако", tone: "teal",
    tasks: [
      rule({ title: say("Only imagined"), text: say("*Бы* with the past form shows that something is not real or is only a wish. It works for yesterday, today and tomorrow."), examples: ["Если бы у меня было время, я бы пришёл.|If I had time, I would come."] }),
      choose([["Если будет время, я приду.", say("+possible"), say("only imagined")], ["Если бы я знал, я бы сказал.", say("possible"), say("+only imagined")], ["Если пойдёт дождь, останемся дома.", say("+possible"), say("only imagined")]], say("Possible or only imagined?")),
      match([["Если бы я был богатым,", "я бы купил дом у моря."], ["Если бы ты позвонил,", "я бы тебя встретил."], ["Если бы не пробка,", "мы бы не опоздали."], ["Если бы она знала испанский,", "она бы жила в Мадриде."]], { how: halves }),
      fill(["На твоём месте я {бы} подождал.|In your place I would wait.", "Если бы я {знал} адрес, я бы приехал.|If I knew the address, I would come.", "Я {хотел} бы жить у моря.|I would like to live by the sea.", "Если бы не ты, я бы {заблудился}.|Without you I would have gotten lost."], { extra: ["знаю"] }),
    ],
  },
  {
    id: "b1-05", text: "Он сказал, что…", title: say("Passing on what someone said"), cover: "сообщение", tone: "rose",
    tasks: [
      rule({ title: say("The tense stays"), text: say("Russian keeps the tense that the person used. A question with yes or no gets *ли* after the word in question."), examples: ["Он сказал, что он занят.|He said that he was busy.", "Она спросила, дома ли Дима.|She asked whether Dima was at home."] }),
      choose([["Лена: «Я приду завтра.»", "+Лена сказала, что придёт завтра.", "Лена сказала, чтобы пришла завтра."], ["Дима: «Позвони мне!»", "Дима сказал, что позвонил ему.", "+Дима попросил, чтобы я ему позвонил."], ["Аня: «Где музей?»", "+Аня спросила, где музей.", "Аня спросила, что где музей."]], say("How do you pass it on?"), "stacked"),
      build(["Он спросил, есть ли у_меня вопросы.|He asked whether I had any questions.", "Я не знаю, открыт ли магазин.|I don’t know whether the shop is open.", "Она сказала, что уже поела.|She said that she had already eaten."]),
      fill(["Он {обещал}, что вернётся.|He promised that he would come back.", "Она {спросила}, когда мы придём.|She asked when we would come.", "Врач {посоветовал} мне отдохнуть.|The doctor advised me to rest.", "Я {ответил}, что не знаю.|I answered that I didn’t know."], { how: say("Which verb fits?"), extra: ["спрашивает"] }),
    ],
  },
  {
    id: "b1-06", text: "Решал и решил", title: say("Both aspects in one story"), cover: "чайник", tone: "rose",
    tasks: [
      rule({ title: say("In progress or complete"), text: say("*Делать* is imperfective, *сделать* perfective. Two things that go on together are both imperfective. What suddenly happens is perfective."), examples: ["Пока я готовил, она читала.|While I was cooking, she was reading.", "Когда я готовил, позвонила мама.|While I was cooking, Mom called."] }),
      match([["решать", "решить"], ["вставать", "встать"], ["давать", "дать"], ["собирать", "собрать"], ["помогать", "помочь"], ["выбирать", "выбрать"]], { how: say("Imperfective and perfective: connect the pairs."), variant: "across" }),
      choose([["Когда я …, зазвонил телефон.", "заснул", "+спал"], ["Она закрыла окно и … свет.", "+выключила", "выключала"], ["Пока дети играли, мы …", "поговорили", "+разговаривали"], ["Я долго … ключи.", "+искал", "нашёл"]], pickVerb),
      fill(["Он долго {решал} задачу.|He worked on the problem for a long time.", "Наконец он {решил} задачу.|At last he solved the problem.", "Мы три часа {сдавали} экзамен.|We took the exam for three hours.", "Ура, мы все {сдали} экзамен!|Hooray, we all passed the exam!"], { how: say("In progress or complete?") }),
    ],
  },
  {
    id: "b1-07", text: "Начать, забыть, успеть", title: say("Verb and infinitive"), cover: "будильник", tone: "rose",
    tasks: [
      rule({ title: say("Which aspect follows?"), text: say("After *начать, продолжать, перестать* and *привыкнуть* comes the imperfective. After *забыть, успеть* and *удалось* the perfective."), examples: ["Он начал читать.|He started reading.", "Я забыл купить хлеб.|I forgot to buy bread."] }),
      choose([["Он начал … по-русски.", "+говорить", "сказать"], ["Я забыл … дверь!", "закрывать", "+закрыть"], ["Перестань …!", "+кричать", "крикнуть"], ["Мы успели … билеты.", "покупать", "+купить"], ["Она привыкла рано …", "+вставать", "встать"]], pickVerb),
      fill(["Она бросила {курить}.|She has given up smoking.", "Мне удалось {найти} работу.|I managed to find a job.", "Продолжайте {читать}, пожалуйста.|Please go on reading.", "Не забудь {позвонить} маме!|Don’t forget to call Mom!"], { extra: ["звонить"] }),
      write({ how: say("What have you started doing? What have you given up?"), help: ["Я начал / начала …", "Я перестал / перестала …", "Я привык / привыкла …"], lines: 3, model: "Я начала бегать по утрам. Я перестала есть сладкое. Я привыкла рано ложиться спать." }),
    ],
  },
  {
    id: "b1-08", text: "Скажи! Не говори!", title: say("Requests and bans"), cover: "свет", tone: "rose",
    tasks: [
      rule({ title: say("Do it! Don’t do it!"), text: say("A single request is perfective, a ban with *не* imperfective."), examples: ["Закрой окно!|Close the window!", "Не закрывай окно!|Don’t close the window!"] }),
      forms(["закрой – не {!закрывай}", "скажи – не {говори}", "купи – не {покупай}", "возьми – не {бери}", "открой – не {открывай}", "встань – не {вставай}"], { how: say("Turn the request into a ban.") }),
      match([["Осторожно, не упади!", say("The path is icy.")], ["Угощайся!", say("You offer cookies.")], ["Не волнуйся!", say("Someone is nervous.")], ["Выздоравливай!", say("Someone is ill.")]], { how: say("When do you say it?") }),
      choose([["Лена, … мне, пожалуйста!", "+помоги", "помогите"], ["Дети, … руки!", "помой", "+помойте"], ["Доктор, … меня, пожалуйста!", "+послушайте", "послушай"]], say("One friend, several people or politely?")),
    ],
  },
  {
    id: "b1-09", text: "Дойти, перейти, зайти", title: say("Prefixes on the way"), cover: "мост", tone: "blue",
    tasks: [
      rule({ title: say("Five more directions"), text: say("They also work with *ехать*: *доехать, переехать*."), table: { head: [say("prefix"), say("meaning"), say("example")], rows: [["до-", say("as far as"), "дойти до метро"], ["пере-", say("across"), "перейти улицу"], ["за-", say("to drop in"), "зайти в магазин"], ["под-", say("up to"), "подойти к окну"], ["про-", say("past, through"), "пройти мимо школы"]] } }),
      choose([["Осторожно! Здесь нельзя … улицу.", "+переходить", "доходить"], ["Я … к вам после работы.", "+зайду", "перейду"], ["Как … до вокзала?", "+доехать", "уехать"], ["Мы … мимо старой церкви.", "+прошли", "дошли"], ["Он … к кассе и купил билет.", "перешёл", "+подошёл"]], say("Which prefix fits?")),
      story("Утром я {дошёл} до остановки и сел на автобус. Автобус {проехал} мимо парка и {переехал} через мост. Потом я вышел и {зашёл} в магазин за цветами. Когда я {подошёл} к дому Лены, она уже ждала меня.", { extra: ["ушёл"] }),
      build(["Перейдите улицу и идите прямо.|Cross the street and go straight ahead.", "Как дойти до музея?|How do I get to the museum on foot?", "Заходи к_нам на_чай!;Заходи на_чай к_нам!|Drop in for tea!"]),
    ],
  },
  {
    id: "b1-10", text: "Нести, вести, везти", title: say("Carrying, leading, driving"), cover: "сумку", tone: "blue",
    tasks: [
      rule({ title: say("Three ways to bring something"), text: say("What matters is how it moves."), table: { head: [say("verb"), say("how?"), say("example")], rows: [["нести", say("in the hands"), "Я несу сумку."], ["вести", say("walking along together"), "Я веду сына в школу."], ["везти", say("by car, bus, train"), "Я везу сына в школу."]] } }),
      choose([["Папа … дочь в школу на машине.", "ведёт", "+везёт", "несёт"], ["Она … тяжёлую сумку.", "+несёт", "везёт", "ведёт"], ["Мальчик … собаку на поводке.", "везёт", "+ведёт", "несёт"], ["Поезд … туристов в Казань.", "+везёт", "ведёт", "несёт"]], pickVerb),
      forms(["нести – он {!нёс}", "вести – он {вёл}", "везти – он {вёз}", "принести – она {принесла}", "привести – она {привела}", "привезти – она {привезла}"], { how: say("Write the past form.") }),
      fill(["{Принеси} мне, пожалуйста, воды.|Please bring me some water.", "Что ты {привёз} из отпуска?|What did you bring back from your vacation?", "Можно {привести} друга?|Can I bring a friend along?", "Она {отвезла} бабушку на вокзал.|She drove Grandma to the station."], { extra: ["несу"] }),
    ],
  },
  {
    id: "b1-11", text: "Новый, нового, новому", title: say("Adjectives in all cases"), cover: "улица", tone: "blue",
    tasks: [
      paradigm([nothing, "новый дом", "новая школа"], [["что?", "новый дом", "{!новую} школу"], ["чего?", "{нового} дома", "{новой} школы"], ["чему?", "{новому} дому", "{новой} школе"], ["чем?", "{новым} домом", "{новой} школой"], ["о чём?", "о {новом} доме", "о {новой} школе"]]),
      fill(["Я живу в {большом} городе.|I live in a big city.", "У нас нет {горячей} воды.|We have no hot water.", "Она купила {красную} юбку.|She bought a red skirt.", "Я позвонил {старому} другу.|I called an old friend."], { extra: ["старый"] }),
      choose([["В … комнате темно.", "маленькая", "+маленькой", "маленькую"], ["Он ждёт … брата.", "+младшего", "младший", "младшему"], ["Я пью кофе с … молоком.", "холодного", "+холодным", "холодное"], ["Я люблю … музыку.", "русская", "русской", "+русскую"]], pickForm),
      build(["Мы встретились в_маленьком кафе.;В_маленьком кафе мы встретились.|We met in a small café.", "Она работает в_новой школе.;В_новой школе она работает.|She works at a new school."]),
    ],
  },
  {
    id: "b1-12", text: "Друзьям, с друзьями, о друзьях", title: say("The plural in all cases"), cover: "дети", tone: "blue",
    tasks: [
      rule({ title: say("Three endings for all"), text: say("In the plural *он, она* and *оно* words take the same endings: *ам, ами, ах*. After a soft consonant: *ям, ями, ях*.") }),
      paradigm([nothing, "студенты", "книги", "друзья"], [["кому? чему?", "{!студентам}", "{книгам}", "{друзьям}"], ["кем? чем?", "{студентами}", "{книгами}", "{друзьями}"], ["о ком? о чём?", "о {студентах}", "о {книгах}", "о {друзьях}"]]),
      fill(["Он помогает {соседям}.|He helps the neighbors.", "Мы гуляем с {детьми}.|We are out for a walk with the children.", "В {магазинах} много людей.|There are many people in the shops.", "Я часто пишу {родителям}.|I often write to my parents."], { extra: ["дети"] }),
      choose([["Я говорил с новыми …", "соседи", "+соседями", "соседей"], ["В старых … нет лифта.", "домами", "+домах", "дома"], ["Мы рады … гостям.", "+нашим", "наши", "наших"], ["Это книга для … детей.", "маленькие", "+маленьких", "маленьким"]], pickForm),
    ],
  },
  {
    id: "b1-13", text: "Свой и себя", title: say("One’s own, oneself"), cover: "рубашка", tone: "violet",
    tasks: [
      rule({ title: say("Whose wife?"), text: say("*Свой* always points to the person who acts. *Его, её* and *их* point to someone else."), examples: ["Дима любит свою жену.|Dima loves his own wife.", "Дима любит его жену.|Dima loves another man’s wife."] }),
      choose([["Я забыл … телефон дома.", "+свой", "себя", "себе"], ["Лена рассказала о … работе.", "+своей", "себе", "своя"], ["Он купил … новую куртку.", "+себе", "себя", "свой"], ["Чувствуй … как дома!", "свой", "себе", "+себя"]], say("*Свой* or *себя*? Which form?")),
      paradigm([nothing, "себя"], [["кого?", "{!себя}"], ["кому?", "{себе}"], ["с кем?", "с {собой}"], ["о ком?", "о {себе}"]]),
      write({ how: say("Introduce yourself in a new course."), situation: "Расскажите немного о себе!", points: [say("your job or your studies"), say("your family"), say("why you are learning Russian")], lines: 4, model: "Меня зовут Анна, я работаю медсестрой. Я живу со своим мужем и двумя детьми. Я учу русский, чтобы разговаривать со своей бабушкой." }),
    ],
  },
  {
    id: "b1-14", text: "Мыться, встречаться", title: say("Verbs with *ся*"), cover: "душ", tone: "violet",
    tasks: [
      rule({ title: say("What *ся* can mean"), text: say("After a vowel it is *сь*: *я моюсь*."), table: { head: [say("meaning"), say("examples")], rows: [[say("oneself"), "мыться, одеваться"], [say("each other"), "встречаться, обниматься"], [say("it happens by itself"), "открываться, начинаться"]] } }),
      choose([["Фильм … в восемь.", "начинает", "+начинается"], ["Учитель … урок.", "+начинает", "начинается"], ["Мама … ребёнка.", "+моет", "моется"], ["Дверь … сама.", "закрывает", "+закрывается"], ["Мы часто …", "встречаем", "+встречаемся"]], say("With or without *ся*?")),
      match([["Они любят", "друг друга."], ["Они помогают", "друг другу."], ["Они разговаривают", "друг с другом."], ["Они думают", "друг о друге."]], { how: say("“Each other” changes too. Connect.") }),
      fill(["Я {одеваюсь} и иду на работу.|I get dressed and go to work.", "Мы {познакомились} в поезде.|We met on the train.", "Не {волнуйся}, всё будет хорошо!|Don’t worry, everything will be fine!", "Где {находится} вокзал?|Where is the station?"], { extra: ["находит"] }),
    ],
  },
  {
    id: "b1-15", text: "За час, через час, час назад", title: say("Talking about time"), cover: "часы", tone: "violet",
    tasks: [
      rule({ title: say("Two hours in five ways"), text: say("The small word decides."), table: { head: [say("Russian"), say("meaning")], rows: [["два часа", say("for two hours")], ["за два часа", say("within two hours, then it is done")], ["через два часа", say("two hours from now")], ["два часа назад", say("two hours ago")], ["на два часа", say("for two hours, that is the plan")]] } }),
      choose([["Я прочитал книгу … три дня.", "+за", "через", "до"], ["Мы едем в Сочи … неделю.", "за", "+на", "назад"], ["Поезд отправляется … пять минут.", "+через", "назад", "с"], ["Она уехала год …", "через", "за", "+назад"]], pickWord),
      fill(["Магазин открыт {с} девяти до шести.|The shop is open from nine to six.", "{Во} время обеда он молчал.|During lunch he was silent.", "{По} вечерам она рисует.|In the evenings she draws.", "Приходи {к} шести часам.|Come by six o’clock."], { how: say("Which preposition fits?"), extra: ["на"] }),
      build(["Я вернусь через неделю.;Через неделю я вернусь.|I’ll be back in a week.", "Мы познакомились пять лет назад.;Пять лет назад мы познакомились.|We met five years ago."]),
    ],
  },
  {
    id: "b1-16", text: "Из-за дождя", title: say("Causes and contrasts"), cover: "дождь", tone: "violet",
    tasks: [
      rule({ title: say("Whose fault, whose merit?"), text: say("*Из-за* blames something and takes the genitive. *Благодаря* gives credit and takes the dative."), examples: ["Из-за дождя мы остались дома.|Because of the rain we stayed at home.", "Благодаря другу я нашёл работу.|Thanks to a friend I found a job."] }),
      choose([["… снега мы опоздали.", "+Из-за", "Благодаря"], ["… твоей помощи я сдал экзамен.", "Из-за", "+Благодаря"], ["… шума я не спал.", "+Из-за", "Благодаря"], ["… врачам он снова здоров.", "Из-за", "+Благодаря"]], say("*Из-за* or *благодаря*?")),
      forms(["дождь – из-за {!дождя}", "снег – из-за {снега}", "работа – из-за {работы}", "друг – благодаря {другу}", "помощь – благодаря {помощи}", "интернет – благодаря {интернету}"], { how: say("Write the right case.") }),
      match([["Хотя было холодно,", "они купались в озере."], ["Он много работает,", "поэтому у него мало времени."], ["Мы остались дома,", "так как шёл дождь."], ["Она устала,", "но не хотела спать."]], { how: halves }),
    ],
  },
  {
    id: "b1-17", text: "Собеседование", title: say("A job interview"), cover: "договор", tone: "orange",
    tasks: [
      match([["зарплата", say("the money you get every month")], ["отпуск", say("free weeks in the year")], ["коллега", say("someone who works with you")], ["опыт", say("what you have already learned at work")]], { how: say("What does the word mean?") }),
      dialogue(["Начальник: Почему вы хотите у нас {работать}?|Why would you like to work for us?", "Мария: Мне {нравится} ваша команда.|I like your team.", "Начальник: Какой у вас {опыт}?|What experience do you have?", "Мария: Я пять лет {работала} в гостинице.|I worked in a hotel for five years.", "Начальник: Когда вы могли бы {начать}?|When could you start?"], { extra: ["нравлюсь"] }),
      read([{ kind: "notice", title: "Работа в кафе", text: "Кафе «Весна» ищет официанта. Мы предлагаем бесплатные обеды и гибкий график. Опыт не обязателен. Звоните с десяти до шести." }], [], say("Read the job ad.")),
      truth([["Нужен большой опыт.|A lot of experience is needed.", false], ["За обед не нужно платить.|You don’t have to pay for lunch.", true], ["Можно позвонить в девять вечера.|You can call at nine in the evening.", false]]),
      write({ how: say("Apply for the job in the café."), lines: 4, model: "Здравствуйте! Меня зовут Том, я студент. Я хотел бы работать в вашем кафе. Я могу работать по вечерам и в выходные. Когда можно прийти на собеседование?" }),
    ],
  },
  {
    id: "b1-18", text: "Сдаётся квартира", title: say("Looking for an apartment"), cover: "квартира", tone: "orange",
    tasks: [
      read([{ kind: "notice", text: "Сдаётся комната в центре, рядом с метро. Без животных." }, { kind: "notice", text: "Сдаётся двухкомнатная квартира на пятом этаже. Лифта нет." }, { kind: "notice", text: "Сдаётся дом за городом. Есть сад и гараж. Можно с собакой." }], [[say("You have a dog."), "C"], [say("You need two rooms and don’t mind stairs."), "B"], [say("You have no car and want to live in the center."), "A"]], say("Read the ads. Which one suits you?")),
      fill(["Сколько стоит квартира в {месяц}?|How much is the apartment per month?", "Вода и свет {включены} в цену?|Are water and electricity included in the price?", "Когда можно {посмотреть} квартиру?|When can I see the apartment?", "Мы {подписали} договор на год.|We signed a contract for a year."], { extra: ["месяца"] }),
      order(["Сначала я нашёл объявление в интернете.|First I found an ad on the internet.", "Потом я позвонил хозяину.|Then I called the landlord.", "Мы вместе посмотрели квартиру.|We looked at the apartment together.", "Через два дня мы подписали договор.|Two days later we signed the contract.", "Теперь у меня есть ключи!|Now I have the keys!"], say("Put the story in order.")),
      write({ how: say("Write to the landlord of the house in the country."), points: [say("Who will live there?"), say("Ask what it costs."), say("Suggest a day to look at it.")], lines: 4, model: "Здравствуйте! Нас двое, и у нас есть собака. Сколько стоит дом в месяц? Можно посмотреть его в субботу? С уважением, Лена Белова" }),
    ],
  },
  {
    id: "b1-19", text: "Я хочу вернуть товар", title: say("Complaints in a shop"), cover: "чек", tone: "orange",
    tasks: [
      match([["Чайник протекает.", say("Water runs out of it.")], ["Экран разбит.", say("The screen is broken.")], ["Не хватает одной детали.", say("A part is missing.")], ["Размер не подошёл.", say("It is too big or too small.")]], { how: say("What is the problem? Connect.") }),
      order(["Здравствуйте! Я хочу вернуть этот чайник.|Hello! I’d like to return this kettle.", "А что с ним не так?|What is wrong with it?", "Он протекает. Вот чек.|It leaks. Here is the receipt.", "Обменять его или вернуть деньги?|Shall we exchange it or refund the money?", "Верните, пожалуйста, деньги.|The money back, please."], say("Put the conversation in order.")),
      sort([[say("politely"), ["Будьте добры!", "Вы не поможете?", "Простите, пожалуйста."]], [say("rudely"), ["Что за ерунда!", "Побыстрее!", "Вы что, спите?"]]], { how: say("How does it sound? Sort.") }),
      write({ how: say("A lamp from an online shop does not work. Write to the shop."), points: [say("When did you buy it?"), say("What is the problem?"), say("What do you want?")], lines: 4, model: "Здравствуйте! Неделю назад я купила у вас лампу. К сожалению, она не работает. Я хотела бы обменять её или вернуть деньги. С уважением, Анна Вебер" }),
    ],
  },
  {
    id: "b1-20", text: "Полезные привычки", title: say("Healthy habits and advice"), cover: "яблоко", tone: "orange",
    tasks: [
      sort([["полезно", ["рано ложиться спать", "пить больше воды", "ходить пешком"]], ["вредно", ["мало спать", "курить", "весь день сидеть"]]], { how: say("Good or bad for you? Sort.") }),
      rule({ title: say("Giving advice"), text: say("*Советую* and *стоит* take the dative and the infinitive."), examples: ["Советую вам больше спать.|I advise you to sleep more.", "Тебе стоит отдохнуть.|You should have a rest."] }),
      fill(["Советую тебе {бросить} курить.|I advise you to give up smoking.", "Вам стоит меньше {работать}.|You should work less.", "Я {привык} бегать по утрам.|I am used to running in the morning.", "После спорта я чувствую {себя} лучше.|After exercising I feel better."], { extra: ["себе"] }),
      write({ how: say("A friend sleeps badly. Give three pieces of advice."), help: ["Советую тебе …", "Тебе стоит …", "Попробуй …"], lines: 3, model: "Советую тебе не пить вечером кофе. Тебе стоит больше гулять. Попробуй выключать телефон в девять часов." }),
    ],
  },
  {
    id: "b1-21", text: "Кто-то, кто-нибудь, никто", title: say("Someone, anyone, no one"), cover: "окно", tone: "red",
    tasks: [
      rule({ title: say("*То, нибудь* and *ни*"), text: say("*Кто-то* is a certain person, but you don’t know who. *Кто-нибудь* can be anyone. With *никто* the verb needs *не*."), examples: ["Кто-то звонит.|Someone is calling.", "Кто-нибудь дома?|Is anybody at home?", "Никто не знает.|Nobody knows."] }),
      choose([["Слышишь? … стучит в дверь.", "Кто-нибудь", "+Кто-то", "Никто"], ["Я голоден. Купи … поесть!", "что-то", "+что-нибудь", "ничего"], ["Он … не боится.", "+ничего", "что-то", "что-нибудь"], ["Ты … был в Казани?", "никогда", "+когда-нибудь", "нигде"]], pickWord),
      match([["где-то", say("somewhere")], ["куда-нибудь", say("to any place")], ["нигде", say("nowhere")], ["никогда", say("never")], ["когда-нибудь", say("some day")]]),
      build(["Я здесь никого не знаю.;Здесь я никого не знаю.;Я никого здесь не знаю.;Я никого не знаю здесь.|I don’t know anyone here.", "Он никогда ничего не забывает.;Он ничего никогда не забывает.|He never forgets anything.", "Давай пойдём куда-нибудь!;Давай куда-нибудь пойдём!|Let’s go somewhere!"]),
    ],
  },
  {
    id: "b1-22", text: "Однажды вечером…", title: say("Telling a story"), cover: "собака", tone: "red",
    tasks: [
      match([["сначала", say("at first")], ["потом", say("then#time")], ["вдруг", say("suddenly")], ["к счастью", say("luckily")], ["в конце концов", say("in the end")]]),
      story("{Однажды} вечером мы гуляли в лесу. Было тихо. {Вдруг} мы услышали странный звук. {Сначала} мы испугались, но {потом} увидели маленькую собаку. Она потерялась. К {счастью}, на ошейнике был номер телефона. Через {час} приехал хозяин и поблагодарил нас.", { extra: ["никогда"] }),
      truth([["Они гуляли утром.|They went for a walk in the morning.", false], ["Собака потерялась.|The dog was lost.", true], ["Хозяин приехал на следующий день.|The owner came the next day.", false]]),
      write({ how: say("Tell a short story that happened to you."), help: ["Однажды …", "Вдруг …", "К счастью, …", "В конце концов …"], lines: 5, model: "Однажды я ехал в поезде и заснул. Вдруг я проснулся и понял, что проехал свою станцию. К счастью, через десять минут шёл поезд обратно. В конце концов я опоздал только на полчаса." }),
    ],
  },
  {
    id: "b1-23", text: "Новости", title: say("Reading the news"), cover: "новости", tone: "red",
    tasks: [
      read([{ kind: "news", title: "Новый парк", text: "В центре города открыли новый парк. В нём есть озеро и детская площадка." }, { kind: "news", title: "Аэропорт закрыт", text: "Из-за сильного снега аэропорт закрыт до вечера. Пассажиров просят проверить свои рейсы." }, { kind: "news", title: "Курс испанского", text: "Библиотека приглашает всех на бесплатный курс. Занятия начинаются в октябре." }], [[say("You are flying to Sochi today."), "B"], [say("You want to learn something new."), "C"], [say("You want to spend the day outside with children."), "A"]], say("Which news matters to you?")),
      choose([["Почему закрыт аэропорт?", "+из-за снега", "из-за ремонта"], ["Сколько стоит курс?", "тысячу рублей", "+нисколько"], ["Что есть в новом парке?", "+озеро", "кафе"]]),
      fill(["Концерт {состоится} в субботу.|The concert will take place on Saturday.", "По {словам} врачей, гриппа стало меньше.|According to doctors, there is less flu.", "В центре {произошла} авария.|There was an accident in the center.", "Город {планирует} новую линию метро.|The city is planning a new metro line."], { how: say("Typical for the news. Complete the sentences."), extra: ["слова"] }),
      write({ how: say("Write a short piece of news about your town."), lines: 3, model: "В нашем городе открыли новую библиотеку. В ней есть кафе и комната для детей. По субботам там проходят концерты." }),
    ],
  },
  {
    id: "b1-24", text: "Уважаемая Мария Ивановна!", title: say("Formal letters"), cover: "почтовый", tone: "red",
    tasks: [
      sort([[say("to a friend#woman"), ["Привет!", "Обнимаю", "Пока!"]], [say("to an office"), ["Уважаемая госпожа Белова!", "С уважением", "Заранее благодарю"]]], { how: say("Who do you write it to? Sort.") }),
      match([["Напишите мне.", "Сообщите мне, пожалуйста."], ["Я хочу узнать …", "Я хотел бы узнать …"], ["Спасибо!", "Благодарю вас."], ["Вот мои документы.", "Прилагаю документы."]], { how: say("How does it sound in a formal letter? Connect.") }),
      order(["Уважаемый Иван Петрович!|Dear Ivan Petrovich,", "Я пишу вам по поводу курса русского языка.|I am writing about the Russian course.", "Сообщите, пожалуйста, когда он начинается.|Please let me know when it starts.", "Заранее благодарю за ответ.|Thank you in advance for your answer.", "С уважением, Том Браун|Yours sincerely, Tom Brown"], say("Put the letter in order.")),
      write({ how: say("Write to a language school."), points: [say("Say who you are."), say("Ask about the price and the dates."), say("Thank them.")], lines: 5, model: "Уважаемая госпожа Белова! Меня зовут Анна Вебер, я учу русский два года. Я хотела бы узнать, сколько стоит летний курс и когда он начинается. Заранее благодарю за ответ. С уважением, Анна Вебер" }),
    ],
  },
  {
    id: "b1-25", text: "Я это умею!", title: say("What you can do now"), cover: "звезда", tone: "green",
    tasks: [
      choose([["Это друг, … я доверяю.", "который", "+которому", "которого"], ["Я хочу, чтобы ты …", "придёшь", "+пришёл", "прийти"], ["Если бы я знал, я … сказал.", "+бы", "буду", "был"], ["Она начала … по-русски.", "+говорить", "сказать", "скажет"], ["… дождя мы остались дома.", "Благодаря", "+Из-за", "Хотя"], ["Он спросил, дома … Лена.", "если", "+ли", "бы"]], pickForm),
      fill(["Я вернусь {через} час.|I’ll be back in an hour.", "Не {открывай} окно, мне холодно!|Don’t open the window, I am cold!", "Расскажите немного о {себе}.|Tell us a little about yourself.", "{Хотя} было поздно, мы гуляли.|Although it was late, we went for a walk."], { extra: ["открой"] }),
      check([say("explain why and what for."), say("tell a story in the right order."), say("write a formal letter."), say("say what I would do if …")]),
    ],
  },
]
