import {
  build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, read, rule, say, sort, truth, write,
  type Sheet,
} from "../../../exercises/sheet"

const pickForm = say("Which form is right?")
const inOrder = say("Put the conversation in order.")
const genitive = say("What is missing? Write the genitive.")
/** The cases, both aspects and longer talks, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const a2Sheets: Sheet[] = [
  {
    id: "a2-01", text: "Что ты любишь делать?", title: say("Hobbies"), cover: "гитара", tone: "teal",
    tasks: [
      rule({ title: say("Two ways to say “play”"), text: say("Sports and games take *играть в*, instruments *играть на* with an *е* at the end."), examples: ["Дима играет в футбол.|Dima plays soccer.", "Лена играет на гитаре.|Lena plays the guitar."] }),
      sort([["играть в …", ["футбол", "теннис", "шахматы", "карты"]], ["играть на …", ["гитаре", "скрипке", "флейте", "пианино"]]], { how: say("*В* or *на*? Sort.") }),
      fill(["По вечерам я {читаю} книги.|In the evenings I read books.", "Летом мы {плаваем} в озере.|In summer we swim in the lake.", "Дима {фотографирует} город.|Dima takes photos of the city.", "Дети {катаются} на велосипеде.|The children ride their bikes.", "Ты очень вкусно {готовишь}!|You cook very well!"], { extra: ["плаваю"] }),
      write({ how: say("What do you do in your free time?"), help: ["В свободное время я …", "Я люблю …", "Я играю в … / на …"], lines: 3, model: "В свободное время я читаю и слушаю музыку. Я играю на пианино. По субботам мы с братом играем в футбол." }),
    ],
  },
  {
    id: "a2-02", text: "Нет сахара", title: say("The genitive: what is missing"), cover: "сахар", tone: "teal",
    tasks: [
      rule({ title: say("After *нет, без, для, из, у* and *после*"), text: say("These words take the genitive. *Он* and *оно* words get *а* or *я, она* words *ы* or *и*."), table: { head: ["он", "она", "оно"], rows: [["хлеб – хлеба", "вода – воды", "молоко – молока"], ["чай – чая", "соль – соли", "море – моря"]] } }),
      forms(["сахар – нет {!сахара}", "билет – нет {билета}", "машина – нет {машины}", "соль – нет {соли}", "молоко – нет {молока}", "время – нет {времени}"], { how: genitive }),
      fill(["Кофе {без} молока, пожалуйста.|A coffee without milk, please.", "Это подарок {для} сестры.|This is a present for my sister.", "Я приехал {из} Германии.|I came from Germany.", "{После} работы мы идём в кино.|After work we are going to the movies.", "Вчера я был {у} врача.|Yesterday I was at the doctor’s."], { how: say("Which preposition fits?"), extra: ["на"] }),
      choose([["Это машина моего …", "+брата", "брат", "брату"], ["Чашку …, пожалуйста.", "чай", "+чая", "чаем"], ["Где ключ от …?", "комната", "+комнаты", "комнату"], ["Сегодня нет …", "дождь", "дождю", "+дождя"]], pickForm),
    ],
  },
  {
    id: "a2-03", text: "Сколько? Много!", title: say("The genitive plural after numbers"), cover: "яйца", tone: "teal",
    tasks: [
      rule({ title: say("From 5 on and after *много, мало, сколько*"), text: say("*Он* words get *ов*, after *ж, ч, ш, щ* and *ь* they get *ей*. Most *она* and *оно* words lose their ending: *книга, пять книг*.") }),
      forms(["стол – пять {!столов}", "книга – десять {книг}", "врач – много {врачей}", "яблоко – шесть {яблок}", "день – семь {дней}", "чашка – пять {чашек}"], { how: say("Write the form after the number.") }),
      choose([["Один стол, два …", "+стола", "столов", "столы"], ["Одна книга, пять …", "книги", "+книг", "книга"], ["Один час, десять …", "часа", "час", "+часов"], ["Одно окно, три …", "+окна", "окон", "окно"]], pickForm),
      fill(["У меня много {друзей}.|I have many friends.", "В группе десять {человек}.|There are ten people in the group.", "Сколько {лет} твоему сыну?|How old is your son?", "У нас мало {времени}.|We don’t have much time.", "Дайте шесть {яиц}, пожалуйста.|Six eggs, please."], { how: say("You often need these forms. Complete the sentences.") }),
    ],
  },
  {
    id: "a2-04", text: "Кому?", title: say("The dative: to whom?"), cover: "письмо", tone: "teal",
    tasks: [
      rule({ title: say("Who gets something?"), text: say("*Кому*? asks for this person. *Он* words get *у* or *ю, она* words get *е*."), table: { head: ["кто?", "кому?"], rows: [["брат, учитель", "брату, учителю"], ["мама, Таня", "маме, Тане"]] } }),
      fill(["Я звоню {маме}.|I am calling Mom.", "Мы помогаем {другу}.|We are helping a friend.", "Он купил {сестре} цветы.|He bought his sister flowers.", "Покажите {врачу} руку.|Show the doctor your hand."], { extra: ["друга"] }),
      paradigm(["кто?", "кому?"], [["я", "{!мне}"], ["ты", "{тебе}"], ["он", "{ему}"], ["она", "{ей}"], ["мы", "{нам}"], ["вы", "{вам}"], ["они", "{им}"]]),
      choose([["… нужна помощь.", "Я", "+Мне", "Меня"], ["Сколько … лет?", "ты", "тебя", "+тебе"], ["… нравится этот город.", "+Ему", "Он", "Его"], ["Что подарить …?", "мама", "+маме", "маму"]], pickForm),
    ],
  },
  {
    id: "a2-05", text: "С кем? Чем?", title: say("The instrumental: with whom, with what?"), cover: "друг", tone: "rose",
    tasks: [
      rule({ title: say("Company with *с*, tools without"), text: say("*Он* and *оно* words get *ом* or *ем, она* words *ой* or *ей*."), examples: ["Я иду в кино с другом.|I am going to the movies with a friend.", "Я пишу ручкой.|I write with a pen."] }),
      forms(["брат – с {!братом}", "мама – с {мамой}", "сахар – с {сахаром}", "Таня – с {Таней}", "молоко – с {молоком}", "врач – с {врачом}"], { how: say("With whom, with what? Write the form.") }),
      match([["резать хлеб", "ножом"], ["писать письмо", "ручкой"], ["чистить зубы", "щёткой"], ["есть суп", "ложкой"]], { how: say("What do you use? Connect.") }),
      fill(["Она работает {врачом}.|She works as a doctor.", "Он хочет стать {учителем}.|He wants to become a teacher.", "Мы говорили с {соседкой}.|We talked to the neighbor.", "Чай с {лимоном}, пожалуйста.|Tea with lemon, please.", "Я еду {поездом}.|I am going by train."], { extra: ["лимон"] }),
    ],
  },
  {
    id: "a2-06", text: "О чём вы говорите?", title: say("Talking about something"), cover: "книга", tone: "rose",
    tasks: [
      rule({ title: say("*О* and the prepositional case"), text: say("After *о* the noun looks as in *в городе, на работе*: mostly with *е*. Before *а, и, о, у* and *э* you say *об*."), examples: ["Мы говорим о работе.|We are talking about work.", "Я думаю об отпуске.|I am thinking about my vacation."] }),
      choose([["Расскажи … семье!", "+о", "об"], ["Он думает … экзамене.", "о", "+об"], ["Мы говорили … Италии.", "о", "+об"], ["Это книга … любви.", "+о", "об"]], say("*О* or *об*?")),
      paradigm(["кто?", "о ком?"], [["я", "обо {!мне}"], ["ты", "о {тебе}"], ["он", "о {нём}"], ["она", "о {ней}"], ["мы", "о {нас}"], ["они", "о {них}"]]),
      fill(["Мы говорили о {погоде}.|We talked about the weather.", "Она рассказывает о {детях}.|She talks about the children.", "Статья о {Москве} очень интересная.|The article about Moscow is very interesting.", "Зимой я мечтаю о {море}.|In winter I dream of the sea."], { extra: ["погода"] }),
    ],
  },
  {
    id: "a2-07", text: "Кого ты видишь?", title: say("The accusative: people and animals"), cover: "кошка", tone: "rose",
    tasks: [
      rule({ title: say("Alive or not?"), text: say("With people and animals, *он* words look as in the genitive: *брат, я вижу брата*. With things nothing changes: *дом, я вижу дом*.") }),
      sort([["Кого?", ["брата", "кота", "врача", "друга"]], ["Что?", ["дом", "поезд", "мост", "телефон"]]], { how: say("I see … Who or what? Sort.") }),
      forms(["папа – {!папу}", "сын – {сына}", "сестра – {сестру}", "Максим – {Максима}", "учитель – {учителя}", "автобус – {автобус}"], { how: say("Whom or what do you see? Write the form.") }),
      build(["Я жду брата.|I am waiting for my brother.", "Ты знаешь этого врача?|Do you know this doctor?", "Мы встретили Машу в_парке.;Мы встретили в_парке Машу.;В_парке мы встретили Машу.|We met Masha in the park."]),
    ],
  },
  {
    id: "a2-08", text: "Меня, мне, со мной", title: say("Pronouns in all cases"), cover: "зеркало", tone: "rose",
    tasks: [
      paradigm(["кто?", "кого?", "кому?", "с кем?"], [["я", "{!меня}", "{мне}", "со {мной}"], ["ты", "{тебя}", "{тебе}", "с {тобой}"], ["он", "{его}", "{ему}", "с {ним}"], ["она", "{её}", "{ей}", "с {ней}"], ["мы", "{нас}", "{нам}", "с {нами}"], ["вы", "{вас}", "{вам}", "с {вами}"]]),
      choose([["Пойдём … в кино!", "со мне", "+со мной", "со меня"], ["Я жду … у входа.", "+тебя", "тебе", "тобой"], ["Можно … помочь?", "вас", "+вам", "вами"], ["Мы давно … не видели.", "+его", "ему", "он"]], pickForm),
      dialogue(["Лена: Дима, помоги {мне}, пожалуйста.|Dima, help me, please.", "Дима: Конечно! Что {тебе} нужно?|Of course! What do you need?", "Лена: Мама приехала. Я хочу {её} встретить.|Mom has arrived. I want to meet her.", "Дима: Хорошо, я поеду с {тобой}.|Good, I’ll go with you."], { extra: ["меня"] }),
    ],
  },
  {
    id: "a2-09", text: "Делать и сделать", title: say("Two verbs for one action"), cover: "часы", tone: "blue",
    tasks: [
      rule({ title: say("Action or result?"), text: say("*Делать* describes the action: how long, how often. *Сделать* names the result: it is done."), examples: ["Я читал книгу весь вечер.|I was reading the book all evening.", "Я прочитал книгу.|I have finished the book."] }),
      match([["делать", "сделать"], ["читать", "прочитать"], ["писать", "написать"], ["покупать", "купить"], ["говорить", "сказать"], ["видеть", "увидеть"]], { how: say("Which verbs belong together?"), variant: "across" }),
      sort([["делать", ["долго", "часто", "каждый день", "два часа"]], ["сделать", ["вдруг", "сразу", "за час", "наконец"]]], { how: say("Which words go with which verb?") }),
      choose([["Вчера я весь день … дом.", "убрала", "+убирала"], ["Ура! Я наконец … экзамен!", "сдавала", "+сдала"], ["Каждое утро он … кофе.", "+пил", "выпил"], ["Мы два часа … автобус.", "+ждали", "подождали"]], say("Action or result?")),
    ],
  },
  {
    id: "a2-10", text: "Что ты сделал?", title: say("What you have finished"), cover: "посуду", tone: "blue",
    tasks: [
      forms(["мыть – {!помыть}", "готовить – {приготовить}", "звонить – {позвонить}", "учить – {выучить}", "пить – {выпить}", "строить – {построить}"], { how: say("Write the verb for the finished action.") }),
      paradigm([nothing, "он", "она", "они"], [["купить", "{!купил}", "{купила}", "{купили}"], ["прийти", "{пришёл}", "{пришла}", "{пришли}"], ["взять", "{взял}", "{взяла}", "{взяли}"]]),
      read([{ kind: "chat", title: "Оля", text: "Лена, привет! Я уже купила хлеб, помыла посуду и позвонила бабушке. Ужин я ещё не приготовила. Приготовь, пожалуйста, рыбу!" }], [], say("Read the message.")),
      truth([["Оля купила хлеб.|Olya has bought bread.", true], ["Посуда ещё грязная.|The dishes are still dirty.", false], ["Оля приготовила ужин.|Olya has made dinner.", false], ["Сегодня на ужин рыба.|There is fish for dinner today.", true]]),
    ],
  },
  {
    id: "a2-11", text: "Что ты будешь делать?", title: say("Plans for the future"), cover: "чемодан", tone: "blue",
    tasks: [
      rule({ title: say("Two futures"), text: say("For something that lasts or repeats, use *буду* with the verb: *я буду читать*. For a result one word is enough: *я прочитаю*.") }),
      paradigm([nothing, "читать", "прочитать"], [["я", "{!буду} читать", "{прочитаю}"], ["ты", "{будешь} читать", "{прочитаешь}"], ["он, она", "{будет} читать", "{прочитает}"], ["мы", "{будем} читать", "{прочитаем}"], ["вы", "{будете} читать", "{прочитаете}"], ["они", "{будут} читать", "{прочитают}"]]),
      fill(["Летом мы {будем} жить у моря.|In summer we’ll live by the sea.", "Подожди, я {скажу} маме.|Wait, I’ll tell Mom.", "Когда ты {придёшь} домой?|When will you come home?", "Завтра он {купит} билеты.|Tomorrow he will buy the tickets."], { extra: ["буду"] }),
      write({ how: say("What are your plans for the weekend?"), help: ["В субботу я буду …", "Вечером мы …", "Я куплю / приготовлю / посмотрю …"], lines: 3, model: "В субботу я буду отдыхать. Вечером я приготовлю пиццу. В воскресенье мы поедем к бабушке." }),
    ],
  },
  {
    id: "a2-12", text: "Идти или ходить?", title: say("Once or often: verbs of motion"), cover: "метро", tone: "blue",
    tasks: [
      rule({ title: say("One way or there and back"), text: say("*Идти* and *ехать*: in one direction, right now. *Ходить* and *ездить*: often, there and back, or in general."), table: { head: [nothing, say("now"), say("often")], rows: [[say("on foot"), "я иду", "я хожу"], [say("by car, bus, train"), "я еду", "я езжу"]] } }),
      choose([["Смотри, Маша … к нам!", "+идёт", "ходит"], ["Я каждый день … в школу.", "иду", "+хожу"], ["Летом мы часто … к морю.", "едем", "+ездим"], ["Алло! Я сейчас … в поезде.", "+еду", "езжу"], ["Ребёнку год, и он уже …!", "идёт", "+ходит"]], say("Which verb fits?")),
      paradigm([nothing, "ходить", "ездить"], [["я", "{!хожу}", "{езжу}"], ["ты", "{ходишь}", "{ездишь}"], ["он, она", "{ходит}", "{ездит}"], ["мы", "{ходим}", "{ездим}"], ["они", "{ходят}", "{ездят}"]]),
      build(["По_субботам мы ходим в_кино.;Мы ходим в_кино по_субботам.;Мы по_субботам ходим в_кино.|On Saturdays we go to the movies.", "Ты часто ездишь в_Берлин?|Do you often go to Berlin?", "Куда ты сейчас едешь?;Куда ты едешь сейчас?|Where are you going right now?"]),
    ],
  },
  {
    id: "a2-13", text: "Приходить и уходить", title: say("Coming and leaving"), cover: "дверь", tone: "violet",
    tasks: [
      rule({ title: say("The prefix shows the direction"), text: say("It stands before the verb and changes its meaning."), table: { head: [say("prefix"), say("meaning"), say("examples")], rows: [["при-", say("to arrive"), "прийти, приехать"], ["у-", say("to leave"), "уйти, уехать"], ["в-", say("into"), "войти, въехать"], ["вы-", say("out of"), "выйти, выехать"]] } }),
      match([["прийти", "уйти"], ["войти", "выйти"], ["приехать", "уехать"], ["открыть", "закрыть"]], { how: say("Connect the opposites."), variant: "across" }),
      fill(["Поезд {приехал} в шесть.|The train arrived at six.", "Мама уже {ушла} на работу.|Mom has already left for work.", "Можно {войти}?|May I come in?", "Вы сейчас {выходите}?|Are you getting off now?"], { extra: ["пришли"] }),
      choose([["Лены нет дома, она …", "пришла", "+ушла"], ["Гости …! Открой дверь!", "+пришли", "ушли"], ["Мы … из дома и сели в такси.", "вошли", "+вышли"], ["Он … из Берлина в Москву навсегда.", "+уехал", "въехал"]], say("Which prefix fits?")),
    ],
  },
  {
    id: "a2-14", text: "Приходи в гости!", title: say("Inviting and visiting"), cover: "торт", tone: "violet",
    tasks: [
      order(["Привет, Лена! Ты свободна в субботу?|Hi, Lena! Are you free on Saturday?", "Да. А что?|Yes. Why?", "Приходи к нам в гости!|Come and visit us!", "С удовольствием! Во сколько?|I’d love to! What time?", "В шесть часов.|At six o’clock.", "Отлично, я принесу торт.|Great, I’ll bring a cake."], inOrder),
      sort([[say("You accept."), ["С удовольствием!", "Конечно, приду!", "Отличная идея!"]], [say("You decline."), ["К сожалению, не могу.", "Извини, я занят.", "Давай в другой раз."]]], { how: say("Do you accept or decline? Sort.") }),
      match([["Проходите, пожалуйста!", say("Your guests are at the door.")], ["Угощайтесь!", say("You offer something to eat.")], ["Спасибо, было очень вкусно!", say("You have finished eating.")], ["Мне пора домой.", say("You want to leave.")]], { how: say("When do you say it?") }),
      write({ how: say("Answer the invitation."), situation: "Привет! В субботу у меня праздник. Придёшь?", points: [say("Say that you will come."), say("Ask what time it starts."), say("Ask what you can bring.")], lines: 3, model: "Привет! С удовольствием приду. Во сколько начало? Что мне принести? До субботы!" }),
    ],
  },
  {
    id: "a2-15", text: "С днём рождения!", title: say("Dates and birthdays"), cover: "шар", tone: "violet",
    tasks: [
      rule({ title: say("What date is it? And when is it?"), text: say("Today’s date ends in *ое*: *первое мая*. To say when something happens, the ending is *ого*: *первого мая*. Three has its own forms: *третье, третьего*."), examples: ["Сегодня первое мая.|Today is the first of May.", "Мой день рождения первого мая.|My birthday is on the first of May."] }),
      match([["первое января", say("New Year’s Day")], ["восьмое марта", say("International Women’s Day")], ["первое сентября", say("the first day of school in Russia")], ["тридцать первое декабря", say("New Year’s Eve")]], { how: say("What day is it? Connect.") }),
      forms(["январь – в {!январе}", "март – в {марте}", "май – в {мае}", "июль – в {июле}", "октябрь – в {октябре}", "декабрь – в {декабре}"], { how: say("In which month? Write the form.") }),
      fill(["Сегодня {пятое} мая.|Today is the fifth of May.", "Я родился {десятого} июня.|I was born on the tenth of June.", "С {днём} рождения!|Happy birthday!", "Желаю тебе {счастья} и здоровья!|I wish you happiness and good health!"], { extra: ["пятого"] }),
    ],
  },
  {
    id: "a2-16", text: "Больше, лучше, быстрее", title: say("Comparing"), cover: "жираф", tone: "violet",
    tasks: [
      rule({ title: say("Bigger than …"), text: say("Most adjectives get *ее*: *быстрый, быстрее*. “Than” is *чем*. Without *чем* the genitive follows."), examples: ["Поезд быстрее, чем автобус.|The train is faster than the bus.", "Поезд быстрее автобуса.|The train is faster than the bus."] }),
      match([["хороший", "лучше"], ["плохой", "хуже"], ["большой", "больше"], ["маленький", "меньше"], ["дорогой", "дороже"], ["дешёвый", "дешевле"]], { how: say("These are irregular. Connect them."), variant: "across" }),
      forms(["быстрый – {!быстрее}", "тёплый – {теплее}", "красивый – {красивее}", "холодный – {холоднее}", "интересный – {интереснее}", "новый – {новее}"], { how: say("Write the form with *ее*.") }),
      truth([["Зимой теплее, чем летом.|It is warmer in winter than in summer.", false], ["Самолёт быстрее поезда.|A plane is faster than a train.", true], ["Москва больше Берлина.|Moscow is bigger than Berlin.", true], ["Чай дороже золота.|Tea is more expensive than gold.", false]]),
    ],
  },
  {
    id: "a2-17", text: "Самое глубокое озеро", title: say("The biggest, the most beautiful"), cover: "море", tone: "orange",
    tasks: [
      rule({ title: say("*Самый* and an adjective"), text: say("*Самый* changes like the adjective behind it."), examples: ["самый большой город|the biggest city", "самая высокая гора|the highest mountain"] }),
      fill(["Байкал – {самое} глубокое озеро в мире.|Lake Baikal is the deepest lake in the world.", "Волга – {самая} длинная река в Европе.|The Volga is the longest river in Europe.", "Москва – {самый} большой город в России.|Moscow is the biggest city in Russia.", "Это {самые} вкусные пирожки!|These are the tastiest pies!"], { how: say("Which form of *самый* fits?") }),
      read([{ kind: "news", title: "Озеро Байкал", text: "Байкал находится в Сибири. Это самое глубокое озеро в мире: его глубина больше полутора километров. Вода в нём очень чистая и холодная. Летом сюда приезжает много туристов, а зимой по льду можно ездить на машине." }], [], say("Read the text.")),
      choose([[say("Where is the lake?"), "на Волге", "+в Сибири", "в Москве"], [say("What is the water like?"), "тёплая", "солёная", "+чистая"], [say("What can you do there in winter?"), "плавать", "+ездить по льду"]]),
    ],
  },
  {
    id: "a2-18", text: "Что у вас болит?", title: say("At the doctor’s"), cover: "аптека", tone: "orange",
    tasks: [
      match([["У меня болит горло.", "Пейте горячий чай."], ["Я плохо сплю.", "Не пейте вечером кофе."], ["У меня болит зуб.", "Вам нужно к зубному врачу."], ["У меня температура.", "Лежите и отдыхайте."]], { how: say("Which advice fits?") }),
      dialogue(["Врач: Здравствуйте! Что вас {беспокоит}?|Hello! What is the problem?", "Максим: У меня {кашель} и насморк.|I have a cough and a cold.", "Врач: Вы давно {болеете}?|Have you been ill for long?", "Максим: Уже три {дня}.|For three days now.", "Врач: Принимайте эти {таблетки} два раза в день.|Take these tablets twice a day."], { extra: ["дней"] }),
      choose([["У меня … голова.", "+болит", "болят"], ["У неё … ноги.", "болит", "+болят"], ["У него … спина.", "+болит", "болят"], ["У ребёнка … уши.", "болит", "+болят"]], say("One or several? *Болит* or *болят*?")),
      write({ how: say("You are ill. Write to your teacher."), help: ["Я заболел / заболела.", "У меня …", "Сегодня я не приду …"], lines: 3, model: "Здравствуйте! Я заболела, у меня температура. Сегодня я не приду на урок. Извините!" }),
    ],
  },
  {
    id: "a2-19", text: "На вокзале", title: say("At the station"), cover: "поезд", tone: "orange",
    tasks: [
      read([{ kind: "notice", text: "Поезд Москва – Казань отправляется с пятого пути." }, { kind: "notice", text: "Поезд из Сочи опаздывает на двадцать минут." }, { kind: "notice", text: "Касса закрыта. Билеты можно купить в автомате." }], [[say("Someone has to wait longer."), "B"], [say("The ticket office is closed."), "C"], [say("You learn where the train leaves from."), "A"]], say("Read the signs. Which one fits?")),
      fill(["Билет в Казань, {туда} и обратно.|A round-trip ticket to Kazan.", "С какого {пути} отправляется поезд?|Which platform does the train leave from?", "Во {сколько} мы приедем?|What time will we arrive?", "Это {место} свободно?|Is this seat free?"], { extra: ["куда"] }),
      build(["Когда отправляется следующий поезд?;Когда следующий поезд отправляется?|When does the next train leave?", "Мне нужно место у_окна.|I need a window seat.", "Поезд опаздывает на_десять_минут.|The train is ten minutes late."]),
      order(["Я купил билет через интернет.|I bought a ticket on the internet.", "Утром я поехал на вокзал.|In the morning I went to the station.", "Там я нашёл свой вагон.|There I found my train car.", "У вагона проводник проверил билет.|At the train car the conductor checked the ticket.", "Вечером я был уже в Казани.|In the evening I was already in Kazan."], say("Put the journey in order.")),
    ],
  },
  {
    id: "a2-20", text: "В гостинице", title: say("At the hotel"), cover: "отель", tone: "orange",
    tasks: [
      dialogue(["Администратор: Добрый день! Вы {бронировали} номер?|Good afternoon! Did you book a room?", "Анна: Да, на {фамилию} Вебер.|Yes, under the name Weber.", "Администратор: Номер на двоих, на три {ночи}?|A double room for three nights?", "Анна: Да. А {завтрак} включён?|Yes. Is breakfast included?", "Администратор: Конечно. Вот ваш {ключ}.|Of course. Here is your key."], { extra: ["фамилия"] }),
      match([["В ванной нет полотенца.", say("A towel is missing.")], ["Не работает душ.", say("The shower is broken.")], ["Соседи очень шумят.", say("It is too loud.")], ["Дверь не открывается.", say("You cannot get in.")]], { how: say("What is wrong? Connect.") }),
      choose([["В номере нет воды.", "+Извините, сейчас проверим.", "Приятного аппетита!"], ["Можно оставить багаж?", "+Да, до шести вечера.", "Да, с молоком."], ["Когда завтрак?", "На третьем этаже.", "+С семи до десяти."]], say("What does the hotel answer?")),
      write({ how: say("Write to the hotel. You need a room."), points: [say("How many people are you?"), say("From when to when?"), say("Ask one question.")], lines: 4, model: "Здравствуйте! Мне нужен номер на двоих с десятого по двенадцатое июля. У вас есть парковка? С уважением, Анна Вебер" }),
    ],
  },
  {
    id: "a2-21", text: "Что надеть?", title: say("Clothes and sizes"), cover: "джинсы", tone: "red",
    tasks: [
      sort([[say("in winter"), ["шапка", "шарф", "пальто", "перчатки"]], [say("in summer"), ["шорты", "футболка", "сандалии", "купальник"]]], { how: say("When do you wear it? Sort.") }),
      fill(["Мне нужен {размер} больше.|I need a bigger size.", "Где {примерочная}?|Where is the fitting room?", "Эта юбка мне {мала}.|This skirt is too small for me.", "Эти брюки мне {велики}.|These pants are too big for me.", "Вам очень {идёт}!|It suits you very well!"], { extra: ["велик"] }),
      choose([["… куртка мне нравится.", "Этот", "+Эта", "Это"], ["… ботинки удобные.", "Эта", "Это", "+Эти"], ["… свитер очень тёплый.", "+Этот", "Эта", "Эти"], ["… платье мне идёт.", "Эта", "+Это", "Этот"]], say("*Этот, эта, это* or *эти*?")),
      build(["Можно примерить эту куртку?|Can I try on this jacket?", "У_вас есть другой цвет?|Do you have another color?", "Я возьму эти джинсы.|I’ll take these jeans."]),
    ],
  },
  {
    id: "a2-22", text: "Можно или нельзя?", title: say("May, must, must not"), cover: "стоп", tone: "red",
    tasks: [
      rule({ title: say("The person stands in the dative"), text: say("*Мне можно, мне нельзя, мне нужно* never change. *Должен* is different: *он должен, она должна, они должны*."), examples: ["Мне нужно идти.|I need to go.", "Вам нельзя курить.|You must not smoke."] }),
      match([["Не курить!", "Здесь нельзя курить."], ["Вход свободный", "Можно войти без билета."], ["Тихо! Идёт экзамен.", "Нельзя громко говорить."], ["Сегодня закрыто", "Нужно прийти завтра."]], { how: say("What does the sign mean?") }),
      choose([["Анна … много работать.", "должен", "+должна", "должны"], ["Дети … спать.", "должна", "+должны", "должен"], ["… нужно отдохнуть.", "+Вам", "Вы", "Вас"], ["… здесь купаться: вода грязная.", "+Нельзя", "Можно", "Нужно"]], say("Which word fits?")),
      fill(["Мне {нужно} купить хлеб.|I need to buy bread.", "Вам {нельзя} пить кофе.|You must not drink coffee.", "{Можно} открыть окно?|May I open the window?", "Мы {должны} встать рано.|We have to get up early."], { extra: ["должен"] }),
    ],
  },
  {
    id: "a2-23", text: "Потому что, поэтому, если", title: say("Connecting sentences"), cover: "зонт", tone: "red",
    tasks: [
      rule({ title: say("With a comma"), text: say("Russian always puts a comma between the two parts."), table: { head: [say("word"), say("meaning")], rows: [["потому что", say("because")], ["поэтому", say("so, that is why")], ["если", say("if")], ["когда", say("when#if")]] } }),
      match([["Я взял зонт,", "потому что идёт дождь."], ["У неё болит горло,", "поэтому она молчит."], ["Если ты устал,", "ложись спать."], ["Когда я был маленьким,", "мы жили в деревне."]], { how: say("Connect the halves of the sentences.") }),
      choose([["Я не приду, … я болен.", "+потому что", "поэтому", "если"], ["Магазин закрыт, … у нас нет хлеба.", "потому что", "+поэтому", "когда"], ["… будет тепло, мы поедем на озеро.", "Поэтому", "+Если", "Потому что"], ["Я позвоню тебе, … приеду домой.", "поэтому", "+когда", "но"]], say("Which word fits?")),
      build(["Я учу русский, потому_что моя жена из_России.|I am learning Russian because my wife is from Russia.", "Если хочешь, пойдём вместе.|If you like, let’s go together."]),
    ],
  },
  {
    id: "a2-24", text: "Письмо подруге", title: say("A letter to a friend"), cover: "парк", tone: "green",
    tasks: [
      read([{ kind: "mail", title: "Новая квартира", text: "Привет, Аня! Как у тебя дела? В сентябре мы переехали в новую квартиру. Она больше, чем старая, и находится рядом с парком. Каждое утро я гуляю там с собакой. Соседи очень приятные. В субботу они пригласили нас на ужин. Приезжай к нам в гости! Твоя Оля" }], [], say("Read Olya’s mail.")),
      truth([["Старая квартира была больше.|The old apartment was bigger.", false], ["Парк находится рядом.|The park is nearby.", true], ["У Оли есть собака.|Olya has a dog.", true], ["Соседи ей не нравятся.|She doesn’t like the neighbors.", false]]),
      order(["Дорогая Оля!|Dear Olya!", "Спасибо за письмо!|Thank you for your letter!", "У меня всё хорошо.|I am doing well.", "Напиши мне скоро!|Write to me soon!", "Обнимаю, Аня|Hugs, Anya"], say("Put Anya’s letter in order.")),
      write({ how: say("Tell a friend about your apartment."), points: [say("Where is it?"), say("What do you like about it?"), say("Invite your friend.")], lines: 5, model: "Привет, Дима! Я живу в центре Берлина. Моя квартира маленькая, но светлая. Мне нравится балкон: летом я там завтракаю. Приезжай в гости!" }),
    ],
  },
  {
    id: "a2-25", text: "Я это умею!", title: say("What you can do now"), cover: "звезда", tone: "green",
    tasks: [
      choose([["У нас нет …", "молоко", "+молока", "молоку"], ["Я позвоню …", "сестра", "сестру", "+сестре"], ["Она пьёт чай с …", "+лимоном", "лимона", "лимон"], ["Вчера я наконец … книгу.", "читал", "+прочитал", "прочитаю"], ["Каждый день он … на работу.", "+ездит", "едет", "поедет"], ["Этот дом … старый.", "+самый", "самая", "самое"]], pickForm),
      fill(["Завтра мы {поедем} к бабушке.|Tomorrow we’ll go to Grandma’s.", "Мне {нужно} к врачу.|I need to see a doctor.", "Поезд быстрее, {чем} автобус.|The train is faster than the bus.", "Я дома, {потому} что я болен.|I am at home because I am ill."], { extra: ["поэтому"] }),
      check([say("say what I did yesterday and what I will do tomorrow."), say("invite someone and answer an invitation."), say("explain at the doctor’s what hurts."), say("compare things and give reasons.")]),
    ],
  },
]
