import {
  build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, read, rule, say, sort, story, truth, write,
  type Sheet,
} from "../../../exercises/sheet"

const pickForm = say("Which form is right?")
const pickWord = say("Which word fits?")
const sameMeaning = say("Connect what means the same.")
/** Written language, opinions and arguments, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const b2Sheets: Sheet[] = [
  {
    id: "b2-01", text: "Читающий человек", title: say("Present participles"), cover: "книги", tone: "teal",
    tasks: [
      rule({ title: say("One word for a relative clause"), text: say("This form belongs to written language. Take the they form, drop *т* and add *щий*: *читают, читающий*."), examples: ["человек, который читает|a person who is reading", "читающий человек|a person who is reading#participle"] }),
      forms(["работают – {!работающий}", "живут – {живущий}", "говорят – {говорящий}", "играют – {играющий}", "ищут – {ищущий}", "спят – {спящий}"], { how: say("Form the participle.") }),
      match([["люди, живущие в деревне", "люди, которые живут в деревне"], ["студент, говорящий по-китайски", "студент, который говорит по-китайски"], ["фирма, продающая мебель", "фирма, которая продаёт мебель"], ["дети, играющие во дворе", "дети, которые играют во дворе"]], { how: sameMeaning }),
      choose([["Я знаю женщину, … в этом доме.", "живущая", "+живущую", "живущей"], ["Мы помогли туристам, … гостиницу.", "+ищущим", "ищущие", "ищущих"], ["Он родился в городе, … на берегу моря.", "+стоящем", "стоящий", "стоящего"]], pickForm),
    ],
  },
  {
    id: "b2-02", text: "Написавший роман", title: say("Past participles for the doer"), cover: "музей", tone: "teal",
    tasks: [
      rule({ title: say("Who did it?"), text: say("*Л* at the end of the past form becomes *вший*: *читал, читавший*. After a consonant you add *ший*: *принёс, принёсший*."), examples: ["писатель, написавший роман|the writer who wrote the novel"] }),
      forms(["написал – {!написавший}", "купил – {купивший}", "приехал – {приехавший}", "потерял – {потерявший}", "помог – {помогший}", "спас – {спасший}"], { how: say("Form the participle.") }),
      choose([["Писатель, … этот роман, живёт в Омске.", "+написавший", "написавшая"], ["Пассажиры, … на поезд, взяли такси.", "+опоздавшие", "опоздавший"], ["Вот девочка, … первый приз.", "+получившая", "получивший"], ["Девушка, … сейчас песню, – моя сестра.", "спевшая", "+поющая"]], say("Which participle fits?")),
      build(["Мы поблагодарили врача, спасшего ребёнка.|We thanked the doctor who had saved the child.", "Учёный, открывший вирус, получил премию.|The scientist who discovered the virus received a prize."]),
    ],
  },
  {
    id: "b2-03", text: "Построен, открыта, написано", title: say("What has been done"), cover: "дом", tone: "teal",
    tasks: [
      rule({ title: say("Short and long"), text: say("The short form states a result: *дом построен*. The long form stands with a noun: *дом, построенный дедом*. Who did it is in the instrumental.") }),
      forms(["написать – {!написан}", "построить – {построен}", "сделать – {сделан}", "открыть – {открыт}", "закрыть – {закрыт}", "купить – {куплен}"], { how: say("Write the short form for *он*.") }),
      choose([["Музей … сто лет назад.", "+основан", "основана", "основаны"], ["Эта картина … в Италии.", "написан", "+написана", "написано"], ["Все билеты …", "продан", "продано", "+проданы"], ["Письмо … вчера.", "отправлен", "+отправлено", "отправлена"]], pickForm),
      match([["письмо, написанное Машей", "письмо, которое написала Маша"], ["дом, построенный дедом", "дом, который построил дед"], ["песня, спетая детьми", "песня, которую спели дети"], ["вещи, забытые в поезде", "вещи, которые забыли в поезде"]], { how: sameMeaning }),
    ],
  },
  {
    id: "b2-04", text: "Читая и прочитав", title: say("While doing, after doing"), cover: "завтрак", tone: "teal",
    tasks: [
      rule({ title: say("Two actions, one person"), text: say("The ending *я* means at the same time, the ending *в* means before that. The same person must do both."), examples: ["Завтракая, он слушает радио.|While having breakfast, he listens to the radio.", "Позавтракав, он пошёл на работу.|After having breakfast, he went to work."] }),
      forms(["читать – {!читая}", "слушать – {слушая}", "говорить – {говоря}", "сделать – {сделав}", "купить – {купив}", "узнать – {узнав}"], { how: say("Form the word with *я* or *в*.") }),
      choose([["… домой, я встретил на улице соседа.", "+Возвращаясь", "Вернувшись"], ["… домой, я сразу лёг спать.", "Возвращаясь", "+Вернувшись"], ["… экзамен, она поехала на море.", "Сдавая", "+Сдав"], ["Он сидел молча, … в окно.", "+глядя", "поглядев"]], say("At the same time or before?")),
      choose([["Когда я открыл дверь, я увидел кота.", "+Открыв дверь, я увидел кота.", "Открыв дверь, меня увидел кот."], ["Когда он работает, он не разговаривает.", "+Работая, он не разговаривает.", "Поработав, он не разговаривает."]], say("Which sentence means the same and is correct?"), "stacked"),
    ],
  },
  {
    id: "b2-05", text: "Вопрос обсуждается", title: say("The passive"), cover: "компьютер", tone: "rose",
    tasks: [
      rule({ title: say("Still going on or done?"), text: say("What is being done takes *ся*. What has been done takes the short form."), examples: ["Дом строится.|The house is being built.", "Дом построен.|The house has been built."] }),
      match([["Рабочие строят мост.", "Мост строится рабочими."], ["Рабочие построили мост.", "Мост построен рабочими."], ["Студенты обсуждают план.", "План обсуждается студентами."], ["Студенты обсудили план.", "План обсуждён студентами."]], { how: sameMeaning }),
      choose([["Сейчас здесь … новая школа.", "построена", "+строится"], ["Эта школа … год назад.", "+построена", "строится"], ["Как … это слово?", "+пишется", "написано"], ["Вчера вопрос был наконец …", "решается", "+решён"]], pickForm),
      fill(["Здесь {говорят} по-немецки.|German is spoken here.", "Вход {запрещён}.|No entry.", "Хлеб {печётся} каждое утро.|The bread is baked every morning.", "Магазин {закрывается} через десять минут.|The shop closes in ten minutes."], { extra: ["запрещена"] }),
    ],
  },
  {
    id: "b2-06", text: "На мой взгляд", title: say("Giving an opinion"), cover: "чат", tone: "rose",
    tasks: [
      sort([[say("You are sure."), ["я уверен", "несомненно", "очевидно"]], [say("You are not sure."), ["мне кажется", "возможно", "вряд ли"]]], { how: say("How sure are you? Sort.") }),
      fill(["По {моему} мнению, это ошибка.|In my opinion, this is a mistake.", "С моей {точки} зрения, он прав.|From my point of view, he is right.", "Я {придерживаюсь} другого мнения.|I hold a different opinion.", "Мне {кажется}, что спешить не стоит.|It seems to me that we should not rush."], { extra: ["точка"] }),
      match([["Телефоны на уроках нужно запретить:", "они отвлекают учеников."], ["Городу нужны парки:", "людям хочется тишины и воздуха."], ["Работать из дома удобно:", "не нужно тратить время на дорогу."], ["Учить языки полезно:", "это тренирует память."]], { how: say("Which reason fits?") }),
      write({ how: say("Should buses and trains be free? Give your opinion and two reasons."), help: ["На мой взгляд, …", "Во-первых, …", "Во-вторых, …"], lines: 5, model: "На мой взгляд, автобусы и трамваи должны быть бесплатными. Во-первых, тогда на улицах станет меньше машин. Во-вторых, это поможет людям, у которых мало денег." }),
    ],
  },
  {
    id: "b2-07", text: "Согласен? Не совсем", title: say("Agreeing and disagreeing"), cover: "команда", tone: "rose",
    tasks: [
      sort([[say("yes"), ["Верно!", "Вы правы.", "Согласен."]], [say("yes and no"), ["Отчасти.", "Не совсем.", "Когда как."]], [say("no"), ["Неправда!", "Я против.", "Ни за что!"]]], { how: say("Does the person agree? Sort.") }),
      match([["Давайте отложим встречу.", "Хорошо, но не дольше чем на неделю."], ["Этот фильм скучный.", "А мне он, наоборот, понравился."], ["Все молодые люди ленивые.", "Нельзя так обобщать."], ["Здесь душно.", "Да, давайте откроем окно."]], { how: say("Which reply fits?") }),
      order(["Давай поедем в отпуск на машине.|Let’s go on holiday by car.", "Честно говоря, я против: дорога займёт два дня.|To be honest, I am against it: the journey takes two days.", "Зато мы сможем останавливаться где захотим.|But we could stop wherever we like.", "Верно. А если поехать поездом и взять машину там?|True. What if we go by train and rent a car there?", "Отличный компромисс! Так и сделаем.|A great compromise! Let’s do that."], say("Put the discussion in order.")),
      write({ how: say("You disagree. Reply politely."), situation: "Я считаю, что летние каникулы слишком длинные.", help: ["Я вас понимаю, но …", "Не могу согласиться, потому что …", "Предлагаю …"], lines: 4, model: "Я вас понимаю, но не могу согласиться. Летом жарко, и учиться трудно. Кроме того, детям нужно время, чтобы отдохнуть. Предлагаю летние кружки для тех, кому скучно." }),
    ],
  },
  {
    id: "b2-08", text: "Несмотря на дождь", title: say("Although, despite, nevertheless"), cover: "ветер", tone: "rose",
    tasks: [
      rule({ title: say("Sentence or noun?"), text: say("A sentence follows *хотя*, a noun in the accusative follows *несмотря на*. *Тем не менее* starts a new thought."), examples: ["Хотя шёл дождь, мы гуляли.|Although it was raining, we went for a walk.", "Несмотря на дождь, мы гуляли.|Despite the rain, we went for a walk."] }),
      choose([["… снег, матч состоялся.", "Хотя", "+Несмотря на"], ["… шёл снег, матч состоялся.", "+Хотя", "Несмотря на"], ["Он был болен. … он пришёл.", "Хотя", "+Тем не менее"], ["… усталость, она улыбалась.", "Тем не менее", "+Несмотря на"]], pickWord),
      fill(["Как бы {трудно} ни было, не сдавайся!|However hard it is, don’t give up!", "Что бы {ни} случилось, позвони мне.|Whatever happens, call me.", "Он молод, {зато} у него много идей.|He is young, but he has lots of ideas.", "Она придёт, {даже} если будет занята.|She will come even if she is busy."], { extra: ["не"] }),
      build(["Несмотря на погоду, мы хорошо отдохнули.;Несмотря на погоду, отдохнули мы хорошо.|Despite the weather, we had a good rest.", "Хотя было поздно, никто не ушёл.|Although it was late, nobody left."]),
    ],
  },
  {
    id: "b2-09", text: "Во-первых, кроме того, итак", title: say("Giving a text its structure"), cover: "анкета", tone: "blue",
    tasks: [
      sort([[say("order"), ["во-первых", "затем", "наконец"]], [say("one more point"), ["кроме того", "более того", "к тому же"]], [say("conclusion"), ["таким образом", "следовательно", "итак"]]], { how: say("What are these words for? Sort.") }),
      story("Я за велосипеды в городе. {Во-первых}, они не загрязняют воздух. {Во-вторых}, велосипед дешевле машины. {Кроме} того, ездить на нём полезно для здоровья. {Однако} зимой это не всегда удобно. Таким {образом}, городу нужны и велосипеды, и хорошие автобусы.", { extra: ["вместо"] }),
      match([["с одной стороны,", "с другой стороны"], ["не только,", "но и"], ["чем больше,", "тем лучше"], ["либо сегодня,", "либо завтра"]], { how: say("These come in pairs. Connect them.") }),
      write({ how: say("Town or country: where is life better? Use words from this sheet."), lines: 5, model: "С одной стороны, в городе больше работы и интересных мест. С другой стороны, в деревне тише и воздух чище. Кроме того, там дешевле жильё. Таким образом, всё зависит от того, что для вас важнее." }),
    ],
  },
  {
    id: "b2-10", text: "О двух, с тремя", title: say("Numbers in all cases"), cover: "лифт", tone: "blue",
    tasks: [
      paradigm([nothing, "два", "три", "пять"], [["чего?", "{!двух}", "{трёх}", "{пяти}"], ["чему?", "{двум}", "{трём}", "{пяти}"], ["чем?", "{двумя}", "{тремя}", "{пятью}"], ["о чём?", "о {двух}", "о {трёх}", "о {пяти}"]]),
      choose([["Я живу с … друзьями.", "двух", "+двумя", "двум"], ["На встречу пришло около … человек.", "пятьдесят", "+пятидесяти", "пятьюдесятью"], ["К … часам всё будет готово.", "+трём", "трёх", "тремя"], ["Мы выбирали из … вариантов.", "четыре", "+четырёх", "четырьмя"]], pickForm),
      match([["полтора часа", say("an hour and a half")], ["оба брата", say("both brothers")], ["обе сестры", say("both sisters")], ["двое детей", say("two children")], ["вдвоём", say("just the two of us")]]),
      fill(["Нам не хватает {двух} стульев.|We are two chairs short.", "Она говорит на {трёх} языках.|She speaks three languages.", "Магазин открыт с {девяти} до семи.|The shop is open from nine to seven.", "Мы ехали больше {полутора} часов.|We travelled for more than an hour and a half."], { extra: ["тремя"] }),
    ],
  },
  {
    id: "b2-11", text: "Нельзя войти, нельзя входить", title: say("Forbidden or impossible?"), cover: "вход", tone: "blue",
    tasks: [
      rule({ title: say("One word, two meanings"), text: say("With the imperfective, *нельзя* means that something is forbidden, with the perfective that it is impossible."), examples: ["Сюда нельзя входить.|You must not go in here.", "Сюда нельзя войти.|You cannot get in here."] }),
      choose([["Здесь нельзя переходить улицу.", say("+forbidden"), say("impossible")], ["Эту задачу нельзя решить.", say("forbidden"), say("+impossible")], ["В музее нельзя трогать картины.", say("+forbidden"), say("impossible")], ["Дверь нельзя открыть: ключ сломан.", say("forbidden"), say("+impossible")]], say("What does *нельзя* mean here?")),
      fill(["Смотри не {опоздай}!|Mind you are not late!", "Не {звони} мне по ночам!|Don’t call me at night!", "Тебе не стоит {волноваться}.|There is no need for you to worry.", "Мне пора {уходить}.|It is time for me to leave."], { how: say("Imperfective or perfective? Complete."), extra: ["позвони"] }),
      write({ how: say("Write four rules for the kitchen at work."), help: ["Нельзя …", "Не забудьте …", "Не оставляйте …"], lines: 4, model: "На кухне нельзя курить. Не забудьте помыть за собой посуду. Не оставляйте еду в холодильнике на неделю. Последний выключает свет." }),
    ],
  },
  {
    id: "b2-12", text: "Мне не спится", title: say("Sentences without a subject"), cover: "ночь", tone: "blue",
    tasks: [
      rule({ title: say("It happens to me"), text: say("Many states have no subject in Russian. The person stands in the dative, the verb in the neuter or in the *он* form."), examples: ["Мне удалось.|I managed it.", "Ему приходится ждать.|He has to wait."] }),
      match([["Мне не спится.", say("I can’t get to sleep.")], ["Мне всё равно.", say("I don’t mind either way.")], ["Мне хочется домой.", say("I feel like going home.")], ["Мне повезло.", say("I was lucky.")], ["Мне не до шуток.", say("I am in no mood for jokes.")]]),
      choose([["… удалось найти работу.", "Он", "+Ему", "Его"], ["Нам часто … ждать.", "должны", "+приходится", "можем"], ["Мне сегодня не …", "сплю", "+спится", "спит"], ["Тебе … извиниться.", "+следует", "должен", "обязан"]], pickWord),
      fill(["В комнате {пахнет} кофе.|The room smells of coffee.", "Зимой рано {темнеет}.|In winter it gets dark early.", "Здесь {дует}, закрой окно!|There is a draught, close the window!", "Мне {пришлось} извиниться.|I had to apologise."], { extra: ["пришёл"] }),
    ],
  },
  {
    id: "b2-13", text: "Зависеть от, привыкнуть к", title: say("Verbs with fixed prepositions"), cover: "розетка", tone: "violet",
    tasks: [
      sort([["от", ["зависеть", "отказаться", "отличаться"]], ["к", ["привыкнуть", "готовиться", "стремиться"]], ["на", ["надеяться", "жаловаться", "влиять"]]], { how: say("Which preposition belongs to which verb?") }),
      choose([["Всё зависит от …", "погоду", "+погоды", "погоде"], ["Он привык к …", "+шуму", "шума", "шумом"], ["Мы надеемся на твою …", "помощи", "+помощь", "помощью"], ["Она интересуется …", "искусство", "+искусством", "искусству"]], pickForm),
      fill(["Он отказался {от} помощи.|He refused the help.", "Дети готовятся {к} экзамену.|The children are preparing for the exam.", "Соседи жалуются {на} шум.|The neighbours are complaining about the noise.", "Она участвует {в} конкурсе.|She is taking part in a competition.", "Он следит {за} новостями.|He follows the news."], { how: pickWord, extra: ["о"] }),
      build(["Всё зависит от_твоего решения.;От_твоего решения зависит всё.;Всё от_твоего решения зависит.|Everything depends on your decision.", "Я не привык к_такому шуму.;К_такому шуму я не привык.|I am not used to such noise."]),
    ],
  },
  {
    id: "b2-14", text: "Молодой – молодость", title: say("Building nouns"), cover: "кубик", tone: "violet",
    tasks: [
      rule({ title: say("Endings that show the meaning"), text: say("They help you to understand new words."), table: { head: [say("ending"), say("meaning"), say("example")], rows: [["-ость", say("a quality, always *она*"), "новый – новость"], ["-ение, -ание", say("an action, always *оно*"), "решить – решение"], ["-тель, -ник", say("a person who does it"), "писать – писатель"]] } }),
      forms(["молодой – {!молодость}", "возможный – {возможность}", "скорый – {скорость}", "изменить – {изменение}", "предложить – {предложение}", "пригласить – {приглашение}"], { how: say("Form the noun.") }),
      match([["учить", "учитель"], ["помогать", "помощник"], ["работать", "работник"], ["покупать", "покупатель"], ["читать", "читатель"]], { how: say("Who does it? Connect."), variant: "across" }),
      fill(["Спасибо за {приглашение}!|Thank you for the invitation!", "Поезд снижает {скорость}.|The train is slowing down.", "У нас нет другой {возможности}.|We have no other option.", "Это было трудное {решение}.|It was a difficult decision."], { extra: ["возможность"] }),
    ],
  },
  {
    id: "b2-15", text: "Записать, подписать, описать", title: say("One verb, many prefixes"), cover: "подписи", tone: "violet",
    tasks: [
      rule({ title: say("*Писать* and its family"), text: say("A prefix can give a verb quite a new meaning."), table: { head: [say("verb"), say("meaning")], rows: [["записать", say("to write down")], ["подписать", say("to sign")], ["описать", say("to describe")], ["переписать", say("to write again")], ["выписать", say("to prescribe")]] } }),
      choose([["Подождите, я … ваш номер.", "+запишу", "опишу", "выпишу"], ["Врач … мне лекарство.", "подписал", "+выписал", "описал"], ["…, пожалуйста, договор здесь.", "+Подпишите", "Опишите", "Выпишите"], ["Здесь много ошибок, текст надо …", "подписать", "выписать", "+переписать"]], pickWord),
      match([["договориться", say("to come to an agreement")], ["уговорить", say("to persuade someone")], ["отговорить", say("to talk someone out of it")], ["проговориться", say("to let a secret slip")]], { how: say("The same with *говорить*: connect.") }),
      fill(["Он хорошо {зарабатывает}.|He earns good money.", "Мы {разработали} новый план.|We have developed a new plan.", "Она {проработала} там десять лет.|She worked there for ten years.", "Кофемашина опять не {работает}.|The coffee machine is out of order again."], { how: say("And with *работать*: complete the sentences."), extra: ["заработал"] }),
    ],
  },
  {
    id: "b2-16", text: "Ни пуха ни пера!", title: say("Idioms and proverbs"), cover: "утка", tone: "violet",
    tasks: [
      match([["Ни пуха ни пера!", say("Good luck!")], ["До метро рукой подать.", say("The metro is just round the corner.")], ["как две капли воды", say("like two peas in a pod")], ["вешать нос", say("to be downhearted")], ["спать без задних ног", say("to sleep like a log")]], { how: say("What does it mean? Connect.") }),
      choose([["У тебя завтра экзамен? …", "+Ни пуха ни пера!", "Рукой подать!"], ["Сёстры похожи …", "+как две капли воды", "без задних ног"], ["После похода он спал …", "+без задних ног", "как две капли воды"], ["Не … нос, всё получится!", "+вешай", "мой"]], say("Which idiom fits?")),
      fill(["Тише едешь – дальше {будешь}.|More haste, less speed.", "Без труда не вытащишь и {рыбку} из пруда.|No pain, no gain.", "Век живи – век {учись}.|Live and learn.", "Старый {друг} лучше новых двух.|One old friend is better than two new ones.", "Утро {вечера} мудренее.|Sleep on it."], { how: say("Complete the proverbs."), extra: ["вечер"] }),
      write({ how: say("Which proverb suits you? Say why."), lines: 3, model: "Мне нравится пословица «Тише едешь – дальше будешь». Я часто спешу и делаю ошибки. А когда работаю спокойно, всё получается." }),
    ],
  },
  {
    id: "b2-17", text: "Официально и просто", title: say("Official and everyday language"), cover: "документы", tone: "orange",
    tasks: [
      match([["в связи с ремонтом", "из-за ремонта"], ["принять решение", "решить"], ["оказать помощь", "помочь"], ["в случае опоздания", "если вы опоздаете"], ["осуществлять контроль", "проверять"]], { how: say("How do you say it in plain words? Connect.") }),
      read([{ kind: "notice", title: "Уважаемые жильцы!", text: "В связи с ремонтом десятого мая с девяти до пятнадцати часов будет отключена горячая вода. Просим вас заранее подготовиться. Приносим извинения за неудобства." }], [], say("Read the notice in the hallway.")),
      truth([["Горячей воды не будет весь день.|There will be no hot water all day.", false], ["Причина – ремонт.|The reason is repair work.", true], ["В шесть вечера можно принять горячий душ.|At six in the evening you can have a hot shower.", true], ["Воду отключат без предупреждения.|The water will be cut off without warning.", false]]),
      write({ how: say("Tell your neighbour the same in plain words."), lines: 3, model: "Привет, Лена! Десятого мая днём не будет горячей воды: в доме ремонт. После трёх всё снова будет работать." }),
    ],
  },
  {
    id: "b2-18", text: "Дома или в офисе?", title: say("Reading an article"), cover: "офис", tone: "orange",
    tasks: [
      read([{ kind: "news", title: "Работать дома: за и против", text: "Всё больше компаний разрешает сотрудникам работать из дома. Многие довольны: они тратят меньше времени на дорогу и чаще видят семью. Однако есть и обратная сторона. Дома труднее вовремя закончить рабочий день, а некоторым не хватает общения с коллегами. Поэтому часть фирм выбирает компромисс: три дня в офисе и два дня дома." }], [], say("Read the article.")),
      truth([["Дома люди тратят больше времени на дорогу.|At home people spend more time commuting.", false], ["Не всем хватает общения.|Not everyone gets enough contact with others.", true], ["Все фирмы закрывают офисы.|All companies are closing their offices.", false], ["При компромиссе дома работают два дня.|The compromise means two days at home.", true]]),
      choose([["«Обратная сторона» здесь значит …", "+недостаток", "другая улица"], ["«Вовремя» значит …", "очень поздно", "+не позже, чем нужно"], ["«Однако» значит …", "+но", "потому что"]], say("What do the words mean in the text?")),
      write({ how: say("Where do you prefer to work or study? Give reasons."), help: ["Я предпочитаю …", "Дело в том, что …", "Однако …"], lines: 4, model: "Я предпочитаю работать в офисе. Дело в том, что дома меня всё отвлекает. Кроме того, мне важно общаться с коллегами. Однако один день в неделю я с удовольствием остаюсь дома." }),
    ],
  },
  {
    id: "b2-19", text: "Больше половины", title: say("Talking about figures"), cover: "процента", tone: "orange",
    tasks: [
      match([["половина", say("50 percent")], ["четверть", say("25 percent")], ["каждый десятый", say("10 percent")], ["большинство", say("more than half")]], { how: say("How many are that?") }),
      read([{ kind: "news", title: "Как мы ездим на работу", text: "Мы спросили сто жителей города. Сорок человек ездят на метро, двадцать пять на машине, двадцать ходят пешком, пятнадцать ездят на велосипеде." }], [], say("Read the results of the survey.")),
      choose([["На метро ездит … жителей.", "+больше трети", "меньше трети"], ["На машине ездит … жителей.", "+четверть", "половина"], ["Пешком ходит каждый …", "+пятый", "десятый"], ["Велосипед выбирает … жителей.", "большинство", "+меньшинство"]], say("What fits the survey?")),
      fill(["Число туристов {выросло} на десять процентов.|The number of tourists grew by ten percent.", "Цены {снизились} вдвое.|Prices fell by half.", "По {сравнению} с прошлым годом стало лучше.|Compared with last year, things have improved.", "Опрос {показал}, что люди довольны.|The survey showed that people are satisfied."], { extra: ["сравнение"] }),
    ],
  },
  {
    id: "b2-20", text: "Же, ведь, разве", title: say("Small words with feeling"), cover: "ухо", tone: "orange",
    tasks: [
      rule({ title: say("They change the tone"), text: say("The facts stay the same, the feeling does not."), table: { head: [say("word"), say("feeling")], rows: [["же", say("insisting: “but I told you”")], ["ведь", say("a reason everyone knows: “after all”")], ["разве", say("doubt: “do you really think so?”")], ["неужели", say("great surprise: “no, really?”")]] } }),
      choose([["… ты не знал? Все об этом говорят!", "+Разве", "Же", "Ведь"], ["Не ругай его, он … ещё ребёнок.", "разве", "+ведь", "неужели"], ["Я … тебе говорил!", "+же", "разве", "неужели"], ["… уже весна? Как быстро!", "Ведь", "+Неужели", "Же"]], pickWord),
      match([["Я же тебя просил!", say("You are annoyed.")], ["Ну что ты, не плачь!", say("You comfort someone.")], ["Вот это да!", say("You are impressed.")], ["Ещё чего!", say("You refuse firmly.")]], { how: say("What do you express with it? Connect.") }),
      dialogue(["Оля: {Неужели} ты всё съел?|Did you really eat everything?", "Дима: Ты {же} сама сказала: угощайся!|But you said it yourself: help yourself!", "Оля: Да, но не {весь} торт!|Yes, but not the whole cake!", "Дима: {Ладно}, я куплю новый.|All right, I’ll buy a new one."], { extra: ["ли"] }),
    ],
  },
  {
    id: "b2-21", text: "Возможно, вряд ли", title: say("How likely is it?"), cover: "солнечно", tone: "red",
    tasks: [
      order(["Он точно придёт.|He will definitely come.", "Он, скорее всего, придёт.|He will most likely come.", "Возможно, он придёт.|He may come.", "Он вряд ли придёт.|He is unlikely to come.", "Он ни за что не придёт.|He will not come under any circumstances."], say("From sure to impossible: put the sentences in order.")),
      rule({ title: say("Wishes and gentle reproaches"), text: say("*Бы* makes both possible."), examples: ["Поехать бы сейчас на море!|If only we could go to the sea now!", "Мог бы и позвонить!|You might at least have called!"] }),
      choose([["Если бы ты предупредил, мы бы тебя …", "подождём", "+подождали", "подождать"], ["… бы сейчас чаю!", "+Выпить", "Выпью", "Выпьем"], ["Лучше бы ты …!", "молчишь", "+молчал", "молчать"], ["Без вас мы … не справились.", "+бы", "будем", "ли"]], pickForm),
      write({ how: say("How will people live in a hundred years?"), help: ["Скорее всего, …", "Возможно, …", "Вряд ли …"], lines: 4, model: "Скорее всего, люди будут жить дольше. Возможно, тяжёлую работу будут делать роботы. Вряд ли мы будем жить на Марсе. Но люди точно будут пить кофе." }),
    ],
  },
  {
    id: "b2-22", text: "Чем больше, тем лучше", title: say("Fine comparisons"), cover: "лестница", tone: "red",
    tasks: [
      rule({ title: say("The more, the better"), text: say("*Чем* …, *тем* … connects two comparisons. *Гораздо, намного* and *вдвое* make a comparison stronger."), examples: ["Чем больше я сплю, тем лучше работаю.|The more I sleep, the better I work.", "Поезд намного быстрее.|The train is much faster."] }),
      match([["Чем громче музыка,", "тем злее соседи."], ["Чем дальше в лес,", "тем больше дров."], ["Чем раньше начнём,", "тем раньше закончим."], ["Чем меньше знаешь,", "тем крепче спишь."]], { how: say("Connect the halves of the sentences.") }),
      choose([["Этот путь … короче.", "+гораздо", "очень", "самый"], ["Новый телефон … дороже старого.", "очень", "+вдвое", "самый"], ["Он … умный человек.", "+очень", "гораздо", "вдвое"], ["Это … решение из всех.", "лучше", "+лучшее", "хорошо"]], pickWord),
      build(["Чем чаще я читаю, тем лучше понимаю.|The more often I read, the better I understand.", "Сегодня намного теплее, чем вчера.|It is much warmer today than yesterday.", "Это один из_лучших фильмов.|This is one of the best films."]),
    ],
  },
  {
    id: "b2-23", text: "Город и климат", title: say("Environment: comparing opinions"), cover: "дерево", tone: "red",
    tasks: [
      match([["изменение", "климата"], ["переработка", "мусора"], ["солнечная", "энергия"], ["общественный", "транспорт"]], { how: say("Which words go together?"), variant: "across" }),
      read([{ kind: "forum", title: "Олег", text: "Я отказался от машины и езжу на велосипеде. Сначала было трудно, а теперь не представляю другой жизни." }, { kind: "forum", title: "Ирина", text: "Я готова сортировать мусор, но в нашем районе нет контейнеров. Пусть сначала город сделает свою работу!" }, { kind: "forum", title: "Павел", text: "Не верю, что мои пакеты что-то изменят. Больше всего воздух загрязняют заводы." }], [[say("has changed an everyday habit"), "A"], [say("expects the city to act first"), "B"], [say("does not believe in small steps"), "C"]], say("Who thinks what?")),
      fill(["Нужно {сортировать} мусор.|Waste should be separated.", "Завод {загрязняет} реку.|The factory pollutes the river.", "Мы должны {беречь} природу.|We must protect nature.", "Лёд {тает} всё быстрее.|The ice is melting faster and faster."], { extra: ["бережёт"] }),
      write({ how: say("Reply to Pavel."), situation: "Не верю, что мои пакеты что-то изменят.", lines: 3, model: "Павел, отчасти вы правы: заводы загрязняют воздух сильнее. Однако если миллионы людей откажутся от пакетов, разница будет заметна. К тому же так мы показываем фирмам, что нам это важно." }),
    ],
  },
  {
    id: "b2-24", text: "Сочинение", title: say("Writing an essay"), cover: "контрольная", tone: "red",
    tasks: [
      match([["тема", "Сегодня многие спорят о …"], ["аргумент за", "С одной стороны, …"], ["аргумент против", "С другой стороны, …"], ["вывод", "Итак, …"]], { how: say("Which beginning fits which part of the essay?") }),
      order(["Сегодня многие спорят о том, нужны ли экзамены.|Today many people argue about whether exams are necessary.", "С одной стороны, экзамен показывает, что человек знает.|On the one hand, an exam shows what a person knows.", "С другой стороны, от волнения многие забывают даже простое.|On the other hand, many people are so nervous that they forget even simple things.", "На мой взгляд, важнее работа в течение года.|In my view, the work during the year is more important.", "Итак, экзамены можно сделать короче, но не отменять.|So exams can be made shorter, but should not be abolished."], say("Put the essay in order.")),
      write({ how: say("Should homework be abolished? Write an essay with arguments on both sides."), points: [say("Introduce the topic."), say("Give one argument for and one against."), say("Finish with your own opinion.")], lines: 8, model: "Сегодня многие спорят о том, нужны ли домашние задания. С одной стороны, дома ученик повторяет то, что узнал в школе, и учится работать сам. С другой стороны, после уроков дети устают, и у них почти не остаётся времени на друзей и спорт. На мой взгляд, задания должны быть короткими и интересными. Итак, отменять их не стоит, но их должно быть меньше." }),
    ],
  },
  {
    id: "b2-25", text: "Я это умею!", title: say("What you can do now"), cover: "звезда", tone: "green",
    tasks: [
      choose([["Я знаю женщину, … в этом доме.", "живущая", "+живущую", "живущей"], ["Эта школа … сто лет назад.", "построен", "+построена", "строит"], ["… домой, он сразу лёг спать.", "+Вернувшись", "Возвращаясь", "Вернувший"], ["… дождь, мы пошли гулять.", "Хотя", "+Несмотря на", "Однако"], ["Всё зависит от …", "погода", "+погоды", "погоду"], ["Чем раньше, … лучше.", "+тем", "чем", "то"]], pickForm),
      fill(["На мой {взгляд}, это хорошая идея.|In my view, this is a good idea.", "С {одной} стороны, это удобно.|On the one hand, it is convenient.", "Мне {удалось} найти билеты.|I managed to get tickets.", "Он {вряд} ли успеет.|He is unlikely to make it."], { extra: ["удался"] }),
      check([say("give my opinion with reasons and reply to others."), say("understand articles and official letters."), say("write a text with a clear structure."), say("hear the feeling behind small words.")]),
    ],
  },
]
