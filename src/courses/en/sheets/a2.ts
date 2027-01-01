import {
  board, build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, pictureGaps, read, rule, say, sort, story, truth, whichWord, write,
  type Sheet,
} from "../../../exercises/sheet"

const pickForm = say("Какая форма верна?")
const pickWord = say("Какое слово подходит?")
const whatFits = say("Что подходит?")
const pickTranslation = say("Какой перевод верен?")
const halves = say("Соедини половинки предложений.")
/** Past, present and future, comparing, articles and everyday talks, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const a2Sheets: Sheet[] = [
  {
    id: "a2-01", text: "Where were you yesterday?", title: say("Кто где был: *was* и *were*"), cover: "zoo", tone: "teal",
    tasks: [
      rule({ title: say("В прошлом у *be* две формы"), text: say("По-русски мы выбираем между «был», «была» и «были». По-английски род не важен, важны только лицо и число."), table: { head: [nothing, say("сегодня"), say("вчера")], rows: [["I", "am", "was"], ["he, she, it", "is", "was"], ["you, we, they", "are", "were"]] } }),
      sort([["was", ["I", "she", "the weather", "my brother"]], ["were", ["you", "we", "the children", "my parents"]]], { how: say("*Was* или *were*? Распредели.") }),
      dialogue(["Kate: Where {were} you yesterday?|Где ты был вчера?", "Omar: I {was} at the zoo with my sister.|Я был в зоопарке с сестрой.", "Kate: {Was} it interesting?|Было интересно?", "Omar: Yes, but the lions {weren't} very active.|Да, но львы были не очень активные.", "Kate: And the weather?|А погода?", "Omar: It {wasn't} great, but we were happy.|Погода была так себе, но мы были довольны."], { extra: ["are"] }),
      build(["The children were at school yesterday.;Yesterday the children were at school.|Вчера дети были в школе.", "There were a lot of people in the park.;In the park there were a lot of people.|В парке было много людей.", "It wasn't cold in the morning.;In the morning it wasn't cold.|Утром было не холодно."]),
    ],
  },
  {
    id: "a2-02", text: "I cooked dinner", title: say("Прошедшее время с *-ed*"), cover: "dinner", tone: "teal",
    tasks: [
      rule({ title: say("Одна форма для всех"), text: say("Добавь к глаголу *-ed*, и прошедшее время готово. Оно не меняется ни по лицам, ни по родам."), table: { head: [say("глагол"), say("вчера"), say("что меняется")], rows: [["cook", "cooked", say("только *-ed*")], ["dance", "danced", say("*e* уже есть, нужна только *d*")], ["study", "studied", say("*y* после согласной становится *i*")], ["stop", "stopped", say("последняя согласная удваивается")]] } }),
      forms(["watch – {!watched}", "like – {liked}", "try – {tried}", "plan – {planned}", "play – {played}", "carry – {carried}", "move – {moved}", "help – {helped}"], { how: say("Напиши форму прошедшего времени.") }),
      sort([[say("как т"), ["worked", "washed", "stopped"]], [say("как д"), ["opened", "called", "lived"]], [say("как ид"), ["wanted", "needed", "visited"]]], { how: say("Послушай слова. Как звучит окончание *-ed*?") }),
      fill(["We {watched} a movie at home on Friday.|В пятницу мы смотрели дома фильм.", "Anna {called} her grandma last night.|Вчера вечером Анна позвонила бабушке.", "It {rained} all day, so we {stayed} home.|Весь день шёл дождь, и мы остались дома.", "Jonas {invited} ten friends to his party.|Йонас пригласил на праздник десять друзей."], { extra: ["call"] }),
    ],
  },
  {
    id: "a2-03", text: "We went, we saw, we ate", title: say("Неправильные глаголы"), cover: "pizza", tone: "teal",
    tasks: [
      rule({ title: say("Эти формы нужно запомнить"), text: say("Самые частые глаголы не получают *-ed*. Их прошедшее время учат вместе с глаголом, зато оно тоже одно для всех лиц."), table: { head: [say("что происходит"), say("сегодня"), say("вчера")], rows: [[say("меняется гласная"), "come", "came"], [say("в конце появляется *-ght*"), "buy", "bought"], [say("совсем другое слово"), "go", "went"], [say("ничего не меняется"), "put", "put"]] } }),
      pictureGaps(["pizza: We {ate} pizza.|Мы ели пиццу.", "juice: He {drank} juice.|Он пил сок.", "bus: I {took} the bus.|Я поехал на автобусе.", "book: She {read} a book.|Она читала книгу.", "song: They {sang} a song.|Они пели песню.", "cat: You {saw} a cat.|Ты увидел кошку."], { how: say("Что было вчера? Дополни подписи."), extra: ["see"], size: "sm" }),
      story("Last Sunday we {went} to the beach. We {got} up early and {left} the house at six. The sea was cold, but my brother {swam} for ten minutes. At noon we {bought/got} ice cream. In the evening I was so tired that I {slept} like a baby.", { extra: ["go"] }),
      write({ how: say("Как прошли твои выходные?"), lines: 3, model: "On Saturday I went to the market and bought some fish. In the evening my friends came, and we cooked together. On Sunday I slept until ten." }),
    ],
  },
  {
    id: "a2-04", text: "Did you see it?", title: say("Вопросы и отрицания о прошлом"), cover: "movie", tone: "teal",
    tasks: [
      rule({ title: say("*Did* забирает прошедшее время"), text: say("В вопросе и отрицании о прошлом говорит *did*, а глагол возвращается в начальную форму: не *did you saw*, а *did you see*."), examples: ["You saw the movie. Did you see the movie?|Ты видел фильм. Ты видел фильм?", "I liked it. She didn't like it.|Мне понравилось. Ей не понравилось."] }),
      choose([["Did you … the bus?", "+catch", "caught", "catched"], ["We didn't … any milk.", "bought", "+buy", "buying"], ["Where … you park yesterday?", "do", "were", "+did"], ["He … come to the party last week.", "+didn't", "doesn't", "wasn't"], ["What time … home?", "+did she come", "did she came", "she came"]], pickForm),
      match([["Where did you go?", "To the lake."], ["Who did you go with?", "With my cousins."], ["How did you get there?", "By bus."], ["When did you come back?", "At about nine."], ["What did you eat?", "Only ice cream."]], { how: say("Какой ответ подходит к вопросу?") }),
      build(["Did the train leave on time?|Поезд ушёл вовремя?", "Why didn't you wake me up?|Почему ты меня не разбудил?", "I didn't hear the alarm this morning.;This morning I didn't hear the alarm.|Сегодня утром я не услышал будильник."]),
    ],
  },
  {
    id: "a2-05", text: "I was sleeping when you called", title: say("Что происходило в тот момент"), cover: "phone", tone: "teal",
    tasks: [
      rule({ title: say("Действие в процессе"), text: say("*Was* или *were* и глагол с *-ing* показывают, что действие уже шло, когда что-то случилось. По-русски здесь стоит «я спал», а не «я поспал»."), examples: ["I was sleeping when you called.|Я спал, когда ты позвонил.", "While we were waiting, it started to rain.|Пока мы ждали, начался дождь."] }),
      match([["Lukas was slicing bread", "when he cut his finger."], ["I was taking a shower", "when the water got cold."], ["They were driving home", "when their car broke down."], ["While Kate was reading,", "her cat fell asleep on the book."]], { how: halves }),
      choose([[say("Мы ужинали, когда погас свет."), "+We were having dinner when the lights went out.", "We had dinner when the lights were going out."], [say("Пока он искал ключи, автобус уехал."), "While he found his keys, the bus was leaving.", "+While he was looking for his keys, the bus left."], [say("Что ты делала вчера в восемь?"), "+What were you doing at eight yesterday?", "What did you doing at eight yesterday?"]], pickTranslation, "stacked"),
      story("Yesterday I {was walking} in the park when I {saw} a strange dog. It {was wearing} a red hat! Two children {were running} behind it and laughing. I {stopped} and took a picture.", { how: say("Фон или событие? Дополни рассказ."), extra: ["am walking"] }),
    ],
  },
  {
    id: "a2-06", text: "I'm going to move", title: say("Планы и намерения"), cover: "suitcase", tone: "blue",
    tasks: [
      rule({ title: say("*Be going to* значит «собираться»"), text: say("Так говорят о решении, которое уже принято, и о том, что вот-вот случится. Глагол после *to* не меняется."), examples: ["I'm going to sell my car.|Я собираюсь продать машину.", "Look at those clouds! It's going to rain.|Посмотри на эти тучи! Сейчас пойдёт дождь."] }),
      match([["I bought some paint.", "I'm going to paint the kitchen."], ["Nina bought a ticket.", "She's going to visit her aunt."], ["They bought flour and eggs.", "They're going to bake a cake."], ["Jonas bought new sneakers.", "He's going to start running."]], { how: say("Что люди собираются делать? Соедини.") }),
      build(["What are you going to do tonight?|Что ты собираешься делать сегодня вечером?", "We aren't going to buy a new car this year.;This year we aren't going to buy a new car.|В этом году мы не собираемся покупать новую машину.", "Is your sister going to study in Boston?|Твоя сестра собирается учиться в Бостоне?"]),
      read([{ kind: "chat", title: "Amira", text: "Hi! Guess what: I'm going to move in July! I'm not going to take my old sofa. Do you want it? First I'm going to paint the walls. My brother is going to help me, but he isn't going to bring his dog this time." }], [], say("Прочитай сообщение.")),
      truth([["Amira is going to move in the summer.|Амира собирается переехать летом.", true], ["She wants to keep her old sofa.|Она хочет оставить себе старый диван.", false], ["Her brother is going to help her.|Ей поможет брат.", true], ["The dog is coming too.|Собака тоже приедет.", false]]),
    ],
  },
  {
    id: "a2-07", text: "I'll help you!", title: say("*Will*: решения, обещания, прогнозы"), cover: "promise", tone: "blue",
    tasks: [
      rule({ title: say("Решение прямо сейчас"), text: say("План, который уже есть, это *I'm going to*. Если же решение приходит во время разговора, говорят *I'll*. Так же обещают и предсказывают, а «не буду» это *I won't*."), examples: ["Wait, I'll open the door for you.|Подожди, я открою тебе дверь.", "I won't be late.|Я не опоздаю."] }),
      match([["It's cold in here.", "I'll close the window."], ["The phone is ringing.", "I'll answer it."], ["This box is so heavy!", "I'll carry it for you."], ["We're out of bread.", "I'll go to the store."]], { how: say("Что ты предложишь? Соедини.") }),
      choose([[{ heard: "I'll wait here." }, "I wait here.", "+I'll wait here."], [{ heard: "They want help." }, "+They want help.", "They won't help."], [{ heard: "We'll call you." }, "We call you.", "+We'll call you."]], say("Послушай. Какое предложение звучит?")),
      fill(["Don't worry, I {won't} forget.|Не волнуйся, я не забуду.", "{Will} you marry me?|Ты выйдешь за меня?", "I think {it'll} snow tonight.|Думаю, ночью пойдёт снег.", "Maybe {we'll} see a bear!|Может быть, мы увидим медведя!"], { extra: ["I'm"] }),
      write({ how: say("Твой друг завтра переезжает. Предложи помощь и пообещай что-нибудь."), help: ["I'll …", "I won't …", "Will you need …?"], lines: 3, model: "Don't worry, I'll help you! I'll bring some boxes, and I'll carry the heavy things. Will you need a car? I won't be late." }),
    ],
  },
  {
    id: "a2-08", text: "Usually or right now?", title: say("Обычно или прямо сейчас"), cover: "bike", tone: "blue",
    tasks: [
      rule({ title: say("Два настоящих времени"), text: say("Русское «я работаю» по-английски бывает двух видов: *I work* значит «вообще», *I'm working* значит «сейчас». Глаголы *know, like, want* и *need* почти всегда стоят в простой форме."), examples: ["I work at a school.|Я работаю в школе.", "Quiet, please, I'm working.|Тише, пожалуйста, я работаю."] }),
      choose([["Be quiet! The baby …", "sleeps", "+is sleeping", "sleep"], ["The sun … in the east.", "+rises", "is rising", "rise"], ["Sorry, I … your name.", "am not knowing", "+don't know", "not know"], ["She can't talk now, she …", "+is driving", "drives", "drive"], ["My dad … coffee every morning.", "is drinking", "drink", "+drinks"]], pickForm),
      fill(["I usually {drive} to work, but today I'm {walking}.|Обычно я езжу на работу на машине, но сегодня иду пешком.", "Lisa often {wears} jeans, but today she's {wearing} a dress.|Лиза часто носит джинсы, но сегодня она в платье.", "We always {eat} at home, but tonight we're {trying} a new restaurant.|Мы всегда едим дома, но сегодня вечером пробуем новый ресторан."], { extra: ["wear"] }),
      write({ how: say("Что ты обычно делаешь по вечерам? А что происходит вокруг тебя прямо сейчас?"), help: ["In the evening I usually …", "Right now I'm …"], lines: 3, model: "In the evening I usually read or call my friends. Right now I'm sitting in the kitchen and learning English. My cat is sleeping next to me." }),
    ],
  },
  {
    id: "a2-09", text: "Bigger, better, faster", title: say("Сравниваем"), cover: "elephant", tone: "violet",
    tasks: [
      rule({ title: say("*-er* или *more*"), text: say("Короткие прилагательные получают *-er*, длинные стоят после *more*. По-русски можно сказать «выше меня», а по-английски всегда нужно *than*: *taller than me*."), table: { head: [say("слово"), say("сравнение")], rows: [["cheap", "cheaper"], ["big", "bigger"], ["happy", "happier"], ["expensive", "more expensive"], ["good", "better"], ["bad", "worse"]] } }),
      forms(["small – {!smaller}", "hot – {hotter}", "easy – {easier}", "interesting – {more interesting}", "late – {later}", "careful – {more careful}", "far – {farther/further}", "thin – {thinner}"], { how: say("Напиши форму для сравнения.") }),
      truth([["An elephant is heavier than a mouse.|Слон тяжелее мыши.", true], ["A train is slower than a bike.|Поезд медленнее велосипеда.", false], ["January is longer than February.|Январь длиннее февраля.", true], ["Silver is more expensive than gold.|Серебро дороже золота.", false]]),
      build(["My sister is two years older than me.|Моя сестра на два года старше меня.", "Is the red bag cheaper than the black one?|Красная сумка дешевле чёрной?", "It's warmer today than yesterday.;Today it's warmer than yesterday.|Сегодня теплее, чем вчера."]),
    ],
  },
  {
    id: "a2-10", text: "The best pie in town", title: say("Самый лучший, самый большой"), cover: "giraffe", tone: "violet",
    tasks: [
      rule({ title: say("*The* и *-est* или *the most*"), text: say("Русскому «самый» соответствует *the … -est*, а перед длинным словом *the most*. «В мире» это *in the world*, «в городе» *in town*.") }),
      paradigm([say("слово"), say("сравнение"), say("самый")], [["big", "bigger", "{!the biggest}"], ["easy", "{easier}", "{the easiest}"], ["famous", "{more famous}", "{the most famous}"], ["good", "{better}", "{the best}"], ["bad", "{worse}", "{the worst}"]]),
      read([{ kind: "news", title: "The oldest café in town", text: "The little café on Green Street is 120 years old. It isn't the biggest café in town, and it isn't the cheapest. But it has the best apple pie and the friendliest waiters. The most popular table is by the window: you have to reserve it two weeks in advance!" }], [], say("Прочитай заметку.")),
      choose([[say("Какое это кафе?"), say("самое большое в городе"), say("+самое старое в городе"), say("самое дешёвое в городе")], [say("Что там самое вкусное?"), "the coffee", "+the apple pie", "the soup"], [say("Где стоит самый любимый столик?"), "+by the window", "by the door", "in the garden"]]),
      write({ how: say("Расскажи о своём городе: что в нём самое красивое, самое старое, самое вкусное?"), help: ["The most beautiful place is …", "The oldest building is …", "The best … is …"], lines: 3, model: "I live in Kazan. The most beautiful place is the river in the evening. The oldest building is on a hill. The best ice cream is in a small café near my house." }),
    ],
  },
  {
    id: "a2-11", text: "How much? How many?", title: say("Много и мало"), cover: "eggs", tone: "violet",
    tasks: [
      rule({ title: say("Можно посчитать или нет?"), text: say("Русское «много» подходит ко всему. По-английски *many* стоит с тем, что можно посчитать, *much* с тем, что нельзя. *A lot of* подходит всегда."), examples: ["How many eggs do we need?|Сколько нам нужно яиц?", "How much milk do we need?|Сколько нам нужно молока?", "We have a lot of time.|У нас много времени."] }),
      board(say("Найди всё, что по-английски нельзя посчитать: *How much …?*"), ["water", "milk", "bread", "rice", "cheese", "juice", "money"], ["egg", "apple", "banana", "carrot", "book"]),
      choose([["How … sugar do you take?", "many", "+much", "lot"], ["How … brothers do you have?", "+many", "much", "lot of"], ["There were too … people on the bus.", "much", "+many", "lots"], ["Hurry up, we don't have … time.", "many", "a lot", "+much"], ["I have … homework today.", "+a lot of", "many", "a lot"]], whatFits),
      fill(["I have {a few} good friends in Boston.|У меня есть несколько хороших друзей в Бостоне.", "Can I have {a little} milk, please?|Можно немного молока?", "Very {few} people know this place.|Это место знают очень немногие.", "We have very {little} money left.|У нас осталось очень мало денег."], { how: say("*Few* стоит с тем, что можно посчитать, *little* с тем, что нельзя. С *a* это «немного», без *a* «мало». Дополни предложения."), extra: ["much"] }),
    ],
  },
  {
    id: "a2-12", text: "A dog, the dog, dogs", title: say("Артикль: *a, the* или ничего"), cover: "dog", tone: "rose",
    tasks: [
      rule({ title: say("Новое или уже известное?"), text: say("*A* вводит что-то новое, *the* указывает на то, о чём уже ясно. О людях и вещах вообще говорят без артикля. По-русски разницу часто показывает порядок слов: «вошла собака» (*a dog*), «собака вошла» (*the dog*)."), examples: ["I saw a dog. The dog was huge.|Я увидел собаку. Собака была огромная.", "I love dogs.|Я люблю собак."] }),
      story("My brother lives in {a} small house near the sea. {The} house is cold, but {the} garden is wonderful. He has {a} dog and {an} old boat. Every morning {the} dog jumps into the boat and waits for him.", { how: say("*A*, *an* или *the*? Дополни текст."), size: "sm" }),
      choose([["We got there …", "by a train", "+by train", "by the train"], ["I was so tired that I went to … at eight.", "the bed", "a bed", "+bed"], ["What … day!", "+a beautiful", "beautiful", "the beautiful"], ["… moon is very bright tonight.", "A", "+The", "One"], ["My aunt is …", "nurse", "+a nurse", "one nurse"]], say("Какой вариант верен? Иногда артикль не нужен.")),
      build(["There's a spider in the bathroom!|В ванной паук!", "I need a new phone because the old one is broken.|Мне нужен новый телефон, потому что старый сломан.", "Cats sleep all day.;All day cats sleep.|Кошки спят весь день."]),
    ],
  },
  {
    id: "a2-13", text: "Me, him, her, them", title: say("Меня, мне, со мной"), cover: "friends", tone: "rose",
    tasks: [
      rule({ title: say("Одна форма вместо пяти падежей"), text: say("«Меня», «мне», «мной» по-английски всегда *me*. Эта форма стоит после глагола и после предлога."), table: { head: ["I", "you", "he", "she", "it", "we", "they"], rows: [["me", "you", "him", "her", "it", "us", "them"]] }, examples: ["Wait for me!|Подожди меня!", "Come with me!|Пойдём со мной!"] }),
      fill(["Where are my glasses? I can't find {them}.|Где мои очки? Я не могу их найти.", "This is Grandpa's watch. He loves {it}.|Это дедушкины часы. Он их обожает.", "Anna is sick. Can you call {her}?|Анна болеет. Ты можешь ей позвонить?", "We're over here! Can you see {us}?|Мы здесь! Ты нас видишь?", "Max is new here. Let's help {him}.|Макс здесь новенький. Давай ему поможем."], { how: say("Дополни предложения. Осторожно: *a watch* это одни часы, поэтому *it*."), extra: ["they"] }),
      choose([["Give … the keys, please.", "I", "my", "+me"], ["This present is for …", "+him", "he", "his"], ["… and I are twins.", "Her", "+She", "Hers"], ["Is this … coat?", "+your", "you", "yours"], ["Our dog always waits for …", "we", "our", "+us"]], pickForm),
      write({ how: say("Расскажи о друге или подруге. Как вы познакомились? Что вы делаете вместе?"), help: ["I met him / her …", "We often …", "I like him / her because …"], lines: 3, model: "My best friend is Amira. I met her at school ten years ago. I call her every day, and on Sundays we cook together. I like her because she always makes me laugh." }),
    ],
  },
  {
    id: "a2-14", text: "Slowly, quickly, well", title: say("Как? Наречия"), cover: "song", tone: "rose",
    tasks: [
      rule({ title: say("Какой или как?"), text: say("На вопрос «как?» отвечает наречие, обычно с *-ly*: *she speaks quietly*. Но после *be, look, smell, taste* стоит прилагательное. «Суп вкусный» и «суп пахнет вкусно» это *The soup is good* и *The soup smells good*.") }),
      forms(["quick – {!quickly}", "happy – {happily}", "careful – {carefully}", "easy – {easily}", "loud – {loudly}", "good – {well}", "fast – {fast}", "late – {late}"], { how: say("Какой? Как? Напиши наречие. Последние три особые.") }),
      choose([["He's a … driver.", "+careful", "carefully", "care"], ["You speak English very …!", "good", "goodly", "+well"], ["This cake looks …", "deliciously", "+delicious", "well"], ["Speak up, I can … hear you.", "hard", "+hardly", "loudly"], ["She closed the door …", "+quietly", "quiet", "quite"]], pickWord),
      build(["He always drives too fast.|Он всегда ездит слишком быстро.", "We slept well last night.;Last night we slept well.|Этой ночью мы хорошо спали.", "She speaks three languages fluently.;She fluently speaks three languages.|Она свободно говорит на трёх языках."]),
    ],
  },
  {
    id: "a2-15", text: "You have to, you should", title: say("Надо, нельзя, стоило бы"), cover: "stop", tone: "red",
    tasks: [
      rule({ title: say("Сколько разных «надо»"), text: say("*Don't have to* значит «не обязательно», а *must not* «нельзя». Их легко перепутать!"), table: { head: [say("слово"), say("значение"), say("пример")], rows: [["have to", say("надо: таковы правила или обстоятельства"), "I have to get up at six."], ["must", say("обязательно: строго, часто на табличках"), "You must wear a helmet."], ["should", say("стоит: это совет"), "You should see a doctor."]] } }),
      match([["You don't have to pay.", say("Это бесплатно.")], ["You must not park here.", say("Парковка запрещена.")], ["You have to show your ticket.", say("Без билета не пустят.")], ["You should try the soup.", say("Советую: суп здесь отличный.")]], { how: say("Что это значит? Соедини.") }),
      choose([["Hooray, it's Sunday! I … get up early.", "must not", "+don't have to", "has to"], ["This is a hospital. You … smoke here.", "don't have to", "should", "+must not"], ["She … work on Saturdays.", "+has to", "have to", "must to"], ["You look tired. You … go to bed.", "should to", "+should", "shouldn't"], ["Did you … wait long?", "had to", "must", "+have to"]], whatFits),
      write({ how: say("Друг хочет за год выучить английский. Дай ему три совета."), help: ["You should …", "You don't have to …", "You shouldn't …"], lines: 3, model: "You should practice every day, even for ten minutes. You should watch movies in English, but you don't have to understand every word. You shouldn't be afraid of mistakes." }),
    ],
  },
  {
    id: "a2-16", text: "Have you ever …?", title: say("Опыт: ты когда-нибудь …?"), cover: "volcano", tone: "red",
    tasks: [
      rule({ title: say("Важно, что это было"), text: say("*Have* или *has* и третья форма глагола говорят об опыте. Когда это было, неважно. *Ever* значит «когда-нибудь», *never* «никогда», и второе «не» уже не нужно."), examples: ["Have you ever been to London?|Ты когда-нибудь был в Лондоне?", "I have never eaten snails.|Я никогда не ел улиток."] }),
      paradigm([say("глагол"), say("вторая форма"), say("третья форма")], [["see", "{!saw}", "{seen}"], ["eat", "{ate}", "{eaten}"], ["fly", "{flew}", "{flown}"], ["ride", "{rode}", "{ridden}"], ["swim", "{swam}", "{swum}"], ["meet", "{met}", "{met}"]]),
      dialogue(["Kate: Have you ever {ridden} a camel?|Ты когда-нибудь ездил на верблюде?", "Omar: Yes, I {have}. It was scary!|Да. Было страшно!", "Kate: When {did} you do that?|Когда это было?", "Omar: Two years ago, when I {was} in Morocco.|Два года назад, когда я был в Марокко.", "Kate: I've never {been} to Africa.|А я никогда не была в Африке."], { extra: ["rode"] }),
      write({ how: say("Какой необычный опыт у тебя уже есть, а какого ещё нет?"), help: ["I've been to …", "I've eaten / seen / met …", "I've never …"], lines: 3, model: "I've been to five countries. I've swum in a very cold lake, and I've met a famous singer. I've never flown in a helicopter, and I've never eaten snails." }),
    ],
  },
  {
    id: "a2-17", text: "Already, yet, just", title: say("Уже, ещё не, только что"), cover: "laundry", tone: "red",
    tasks: [
      rule({ title: say("Результат виден сейчас"), text: say("*Just* и *already* стоят перед третьей формой глагола. *Yet* стоит в конце: в вопросе это «уже», в отрицании «ещё не»."), table: { head: [say("слово"), say("значение"), say("пример")], rows: [["just", say("только что"), "I've just eaten."], ["already", say("уже"), "She's already left."], ["yet", say("уже? ещё не"), "Are you ready yet? Not yet."]] } }),
      read([{ kind: "chat", title: "Anna", text: "Hi Tom! The party starts in two hours. I've already made the salad and bought the drinks, but I haven't set the table yet. Kate has just called: she's on her way with the cake. Have you found the candles yet?" }], [], say("Прочитай сообщение.")),
      truth([["The salad is ready.|Салат готов.", true], ["Anna has already set the table.|Анна уже накрыла на стол.", false], ["Kate has already arrived.|Кейт уже приехала.", false], ["Anna is asking Tom about the candles.|Анна спрашивает Тома о свечах.", true]]),
      choose([["Have you done your homework …?", "already not", "just", "+yet"], ["I'm not hungry. I've … had lunch.", "+just", "yet", "ever"], ["He hasn't paid …", "already", "+yet", "just"], ["Don't buy milk. I've … bought some.", "yet", "ever", "+already"]], whatFits),
      build(["I haven't finished my coffee yet.;I haven't yet finished my coffee.|Я ещё не допил кофе.", "Has the bus already left?;Has the bus left already?|Автобус уже ушёл?", "We've just moved to a new apartment.|Мы только что переехали в новую квартиру."]),
    ],
  },
  {
    id: "a2-18", text: "Would you like to come?", title: say("Приглашаем в гости"), cover: "pie", tone: "orange",
    tasks: [
      order(["Hi, Kate! Are you doing anything on Saturday?|Привет, Кейт! У тебя есть планы на субботу?", "No, I don't have any plans. Why?|Нет, планов нет. А что?", "We're having a barbecue. Would you like to come?|У нас будет барбекю. Хочешь прийти?", "I'd love to! What time should I be there?|С удовольствием! Во сколько приходить?", "Around five. And bring your guitar!|Около пяти. И захвати гитару!", "Okay! I'll bring some lemonade too.|Хорошо! Лимонад я тоже принесу."], say("Расставь реплики по порядку.")),
      choose([["… a cup of tea? I just made some.", "Do you like", "+Would you like"], ["… your new job?", "+Do you like", "Would you like"], ["… to go for a walk with me tonight?", "+Would you like", "Do you like"], ["… the music they're playing?", "Would you like", "+Do you like"]], say("*Would you like …?* значит «хочешь?», *Do you like …?* значит «тебе нравится?». Что подходит?")),
      sort([[say("Ты соглашаешься."), ["Sounds great!", "I'd love to!", "Count me in!"]], [say("Ты отказываешься."), ["I'm afraid I can't.", "Maybe another time.", "Sorry, I have plans."]]], { how: say("Согласие или отказ? Распредели.") }),
      write({ how: say("Ты не можешь прийти. Ответь вежливо."), situation: "Hi! It's my birthday on Friday. Can you come to my party?", points: [say("Поблагодари за приглашение."), say("Объясни, почему не получится."), say("Предложи другой день.")], lines: 4, model: "Hi! Thank you so much for the invitation! I'm afraid I can't come because I have to work on Friday. Would you like to have coffee with me on Sunday? Have a great party!" }),
    ],
  },
  {
    id: "a2-19", text: "When is your birthday?", title: say("Даты и дни рождения"), cover: "birthday", tone: "orange",
    tasks: [
      rule({ title: say("Месяц стоит первым"), text: say("В Америке сначала называют месяц, потом порядковое число: *May third*. На письме так же: 5/3 это третье мая. Первые три числа особые, почти все остальные получают *-th*."), examples: ["My birthday is on May third.|Мой день рождения третьего мая."] }),
      forms(["one – {!first}", "two – {second}", "three – {third}", "five – {fifth}", "nine – {ninth}", "twelve – {twelfth}", "twenty – {twentieth}", "thirty-one – {thirty-first}"], { how: say("Который по счёту? Напиши порядковое число.") }),
      match([["1/6", say("шестое января")], ["6/1", say("первое июня")], ["12/3", say("третье декабря")], ["3/12", say("двенадцатое марта")]], { how: say("Так пишут даты в Америке. Соедини.") }),
      choose([["Her birthday is … October.", "on", "+in", "at"], ["The party is … October fifth.", "+on", "in", "at"], ["It starts … seven o'clock.", "in", "on", "+at"], ["She was born … 1998.", "+in", "at", "on"]], say("*In*, *on* или *at*?")),
      write({ how: say("Напиши открытку ко дню рождения."), help: ["Happy birthday!", "I wish you …", "Have a wonderful day!"], lines: 3, model: "Happy birthday, Lukas! I wish you health, happiness and a lot of sunny days. Have a wonderful party! Hugs, Kate" }),
    ],
  },
  {
    id: "a2-20", text: "What's the matter?", title: say("У врача"), cover: "doctor", tone: "orange",
    tasks: [
      whichWord(["nose: nurse nose noise", "tooth: tooth truth two", "knee: key new knee", "mouth: mouse month mouth", "foot: foot food fruit", "hand: head hand hair"], say("Что болит? Выбери слово к картинке.")),
      rule({ title: say("Как сказать, что болит"), text: say("По-русски «у меня болит голова», по-английски «у меня есть головная боль»: *I have a headache*. Можно и назвать часть тела: *My knee hurts*. Если их две, говорят *hurt*: *My eyes hurt*.") }),
      dialogue(["Doctor: Good morning. What's the {problem/matter}?|Доброе утро. Что вас беспокоит?", "Ben: I have a {fever}, and my back {hurts}.|У меня температура и болит спина.", "Doctor: How {long} have you felt like this?|Давно вы так себя чувствуете?", "Ben: {Since} Monday.|С понедельника.", "Doctor: Take this {medicine} twice a day and stay in bed.|Принимайте это лекарство два раза в день и не вставайте с постели."], { extra: ["hurt"] }),
      write({ how: say("Напиши врачу и попроси о приёме."), points: [say("Что случилось?"), say("Как давно?"), say("Когда ты можешь прийти?")], lines: 3, model: "Hello, I'd like to make an appointment. I've had a headache for three days, and I always feel tired. Can I come on Thursday morning? Thank you, Jonas Weber" }),
    ],
  },
  {
    id: "a2-21", text: "At the station", title: say("На вокзале"), cover: "train", tone: "orange",
    tasks: [
      read([{ kind: "notice", text: "The 9:15 train to Chicago is late. New departure time: 9:50." }, { kind: "notice", text: "Track 4 is closed today. Trains to the airport leave from track 7." }, { kind: "notice", text: "Bikes are allowed only in the last car." }], [[say("Ты едешь за город с велосипедом."), "C"], [say("Ты улетаешь сегодня в отпуск."), "B"], [say("Кому-то придётся подождать на тридцать пять минут дольше."), "A"]], say("Прочитай объявления. Какое подходит?")),
      fill(["A {round-trip} ticket to Boston, please.|Билет до Бостона и обратно, пожалуйста.", "Which {track} does the train leave from?|С какого пути отправляется поезд?", "Do I have to {change} trains?|Мне нужно пересаживаться?", "How long does the trip {take}?|Сколько длится поездка?", "Excuse me, is this seat {taken}?|Извините, это место занято?"], { extra: ["make"] }),
      rule({ title: say("На поезде и в поезде"), text: say("«Поездом» это *by train*, без артикля. «В поезде», «в автобусе» и «в самолёте» это *on the train, on the bus, on the plane*, но «в машине» и «в такси» это *in the car* и *in a taxi*.") }),
      choose([["I usually go to work …", "by the bus", "+by bus", "with bus"], ["I left my umbrella … the train.", "+on", "to", "with"], ["We were sitting … a taxi.", "on", "to", "+in"], ["Can I use my phone … the plane?", "+on", "at", "to"]], say("Какой вариант верен?")),
      order(["I looked for my train on the big board.|Я поискал свой поезд на большом табло.", "Then I ran to track nine.|Потом я побежал на девятый путь.", "The doors were already closing when I got there.|Когда я прибежал, двери уже закрывались.", "I jumped on the train and found a free seat.|Я запрыгнул в вагон и нашёл свободное место.", "Ten minutes later I understood that it was the wrong train!|Через десять минут я понял, что это не тот поезд!"], say("Что было сначала, а что потом? Расставь по порядку.")),
    ],
  },
  {
    id: "a2-22", text: "Do you have a room?", title: say("В отеле"), cover: "hotel", tone: "orange",
    tasks: [
      dialogue(["Clerk: Welcome! Do you have a {reservation}?|Добро пожаловать! У вас забронирован номер?", "Anna: Yes, a double room {for} three nights.|Да, двухместный номер на три ночи.", "Clerk: Could you {fill} out this form, please?|Заполните, пожалуйста, эту анкету.", "Anna: Sure. Is breakfast {included}?|Конечно. Завтрак включён?", "Clerk: Yes, {from} seven to ten on the first floor.|Да, с семи до десяти на первом этаже."], { extra: ["since"] }),
      match([["There are no towels.", "We'll bring you some right away."], ["The street is too noisy.", "We can give you a room on the garden side."], ["I can't open the safe.", "I'll send someone to help you."], ["I've lost my key card.", "I'll make you a new one."]], { how: say("Что ответит администратор?") }),
      choose([[say("Ты хочешь выехать попозже."), "I want to check out at two!", "+Could I check out at two?"], [say("Тебе тяжело нести чемодан."), "+Could you help me with my suitcase?", "Take my suitcase, please."], [say("Тебе нужен второй ключ."), "You have to give me a second key.", "+Could I have a second key?"]], say("*Could I …?* и *Could you …?* звучат мягче, чем приказ с *please*. Как сказать это вежливо?"), "stacked"),
      write({ how: say("Напиши короткий отзыв об отеле."), points: [say("Что тебе понравилось?"), say("Что не понравилось?"), say("Стоит ли туда ехать?")], lines: 4, model: "We stayed here for two nights. The room was clean, and the breakfast was delicious. The bed was a little too hard for me. But everyone was very friendly, and the beach is only five minutes away. We'll come back!" }),
    ],
  },
  {
    id: "a2-23", text: "Does it fit?", title: say("Одежда и размеры"), cover: "jacket", tone: "orange",
    tasks: [
      board(say("Найди всё, что можно надеть."), ["coat", "T-shirt", "jeans", "mittens", "jacket", "hat"], ["wallet", "suitcase", "mirror", "key", "soap", "book"]),
      rule({ title: say("Подходит и идёт"), text: say("*It fits* значит «подходит по размеру», *it looks good on you* значит «тебе идёт». *Jeans, pants, shorts* и *clothes* всегда во множественном числе: *these jeans fit*."), examples: ["These jeans fit, but this shirt is too tight.|Эти джинсы подходят, а эта рубашка слишком узкая."] }),
      choose([["How much … these jeans?", "is", "+are", "does"], ["These pants … very well.", "+fit", "fits", "fitting"], ["Your clothes … still wet.", "is", "+are", "was"], ["I need a new … of shoes.", "+pair", "piece", "two"], ["Do you have this coat in a smaller …?", "number", "growth", "+size"]], pickWord),
      fill(["Can I {try} on these boots?|Можно примерить эти ботинки?", "Where's the {fitting/dressing} room?|Где примерочная?", "That color looks great {on} you!|Тебе очень идёт этот цвет!", "I'm just {looking}, thanks.|Спасибо, я просто смотрю.", "Can I {return} it if it doesn't fit?|Можно вернуть, если не подойдёт?"], { extra: ["in"] }),
    ],
  },
  {
    id: "a2-24", text: "Because, so, if", title: say("Связываем предложения"), cover: "rain", tone: "green",
    tasks: [
      rule({ title: say("Запятая и время глагола"), text: say("Перед *because* и *if* в середине предложения запятая не нужна. После *if* о будущем говорят в настоящем времени: «если пойдёт дождь» это *if it rains*."), table: { head: [say("слово"), say("значение"), say("пример")], rows: [["because", say("потому что"), "I stayed home because I was sick."], ["so", say("поэтому"), "I was sick, so I stayed home."], ["if", say("если"), "If you're sick, stay home."]] } }),
      match([["We took a taxi because", "there were no more buses."], ["The soup was too salty,", "so nobody finished it."], ["If you're cold,", "take my sweater."], ["When I was little,", "I was afraid of dogs."]], { how: halves }),
      choose([["I was hungry, … I made a sandwich.", "because", "+so", "if"], ["She's smiling … she passed the test.", "+because", "so", "but"], ["… it snows tomorrow, we'll build a snowman.", "So", "Because", "+If"], ["If you … late, I'll wait for you.", "+are", "will be", "be"], ["We missed the bus, … we called a taxi.", "because", "+so", "if"]], pickWord),
      build(["I'm learning English because I want to travel.;Because I want to travel, I'm learning English.|Я учу английский, потому что хочу путешествовать.", "If it's sunny, we'll eat outside.;We'll eat outside if it's sunny.|Если будет солнечно, мы поедим на улице.", "It was late, so we went home.|Было поздно, поэтому мы пошли домой."]),
    ],
  },
  {
    id: "a2-25", text: "I can do this!", title: say("Письмо от Кейт и твои успехи"), cover: "envelope", tone: "green",
    tasks: [
      read([{ kind: "mail", title: "Back from the mountains", text: "Hi Masha,\nThank you for your letter! I've just come back from the mountains. We stayed in a small hotel for a week. The weather was terrible, but the food was the best I've ever eaten. One evening we were sitting by the window when a bear walked through the garden! Next summer I'm going to go to the seaside. Would you like to come with me?\nWrite soon!\nKate" }], [], say("Прочитай письмо.")),
      truth([["Kate had good weather.|Кейт повезло с погодой.", false], ["She liked the food at the hotel.|Ей понравилась еда в отеле.", true], ["She saw a bear from the window.|Она видела из окна медведя.", true], ["She wants to go to the mountains again next summer.|Следующим летом она снова хочет в горы.", false]]),
      write({ how: say("Ответь Кейт от имени Маши."), points: [say("Поблагодари за письмо."), say("Напиши, хочешь ли ты поехать с ней."), say("Задай один вопрос.")], lines: 4, model: "Hi Kate, Thank you for your letter! I loved the story about the bear. Yes, I'd love to come to the seaside with you! I have two free weeks in July. Should I look for a hotel? Hugs, Masha" }),
      choose([["… you at home last night?", "Did", "+Were", "Was"], ["This is … day of my life!", "+the best", "the better", "best"], ["How … water do you drink?", "many", "lot", "+much"], ["I … finished my homework yet.", "don't", "+haven't", "didn't"], ["It's free, so you … pay.", "must not", "+don't have to", "haven't to"], ["I was cooking when Omar …", "+called", "was calling", "calls"]], pickForm),
      check([say("рассказать, что было вчера и что будет завтра."), say("сравнить две вещи."), say("пригласить в гости и вежливо отказаться."), say("объяснить врачу, что болит.")]),
    ],
  },
]
