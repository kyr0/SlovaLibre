import {
  build, check, choose, dialogue, fill, match, order, paradigm, pictureGaps, read, rule, say, sort, story, truth, write,
  type Sheet,
} from "../../../exercises/sheet"

const pickForm = say("Какая форма верна?")
const pickWord = say("Какое слово подходит?")
const halves = say("Соедини половины предложений.")
const sameMeaning = say("Соедини фразы с одинаковым смыслом.")
/** Written language, opinions and arguments, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const b2Sheets: Sheet[] = [
  {
    id: "b2-01", text: "If I had known …", title: say("Прошлое уже не изменить"), cover: "alarm", tone: "teal",
    tasks: [
      rule({ title: say("Если бы тогда…"), text: say("По-русски «если бы я знал» годится и для прошлого, и для настоящего. Для упущенного прошлого в английском есть своя форма: после *if* стоит *had* и третья форма, в главной части *would have* и третья форма. *Would* сразу после *if* здесь не ставят."), examples: ["If she had left earlier, she would have caught the train.|Если бы она вышла раньше, она успела бы на поезд.", "If it hadn’t rained, we would have walked.|Если бы не шёл дождь, мы пошли бы пешком."] }),
      match([["If Omar had set an alarm,", "he wouldn’t have overslept."], ["If we had booked in advance,", "we would have gotten better seats."], ["If you had told me about your allergy,", "I wouldn’t have put nuts in the cake."], ["If they had checked the map,", "they wouldn’t have gotten lost."]], { how: halves }),
      choose([["If I … your message, I would have answered.", "would have seen", "+had seen", "have seen"], ["Kate … the job if she had applied in time.", "+would have gotten", "had gotten", "will have gotten"], ["We … the concert if the bus hadn’t broken down.", "+wouldn’t have missed", "hadn’t missed", "didn’t miss"], ["What … if the door had been locked?", "had you done", "did you do", "+would you have done"]], pickForm),
      story("Last Friday everything went wrong. If I {had} charged my phone, the alarm would have {gone} off. If the alarm had gone off, I {wouldn’t} have missed the bus. But if I hadn’t {missed} it, I would never have met Amira at the bus stop. Now she is my best friend. Some mistakes are worth {making}.", { extra: ["have"] }),
    ],
  },
  {
    id: "b2-02", text: "Then and now", title: say("Прошлое и настоящее в одном «если бы»"), cover: "doctor", tone: "teal",
    tasks: [
      rule({ title: say("У каждой части своё время"), text: say("Причина в прошлом, итог сейчас: *if* и *had* с третьей формой, потом *would* и простой глагол. Если причина верна всегда, а итог в прошлом, стоит *if* и прошедшее время, потом *would have* с третьей формой. *Be* после *if* в нереальных условиях обычно звучит как *were*, даже с *he* и *she*."), examples: ["If she had studied medicine, she would be a doctor now.|Если бы она выучилась на врача, сейчас она бы лечила людей.", "If he weren’t so shy, he would have asked her to dance.|Если бы он не был таким застенчивым, он пригласил бы её на танец."] }),
      sort([[say("итог сейчас"), ["I would be rich", "we would live in Rome", "she would know him"]], [say("итог в прошлом"), ["I would have called", "they would have won", "he would have stayed"]]], { how: say("О каком времени идёт речь? Распредели фразы.") }),
      choose([["If you had gone to bed earlier, you … so tired now.", "+wouldn’t be", "wouldn’t have been", "won’t be"], ["If I … afraid of flying, I would have visited you in Boston last year.", "am not", "+weren’t", "wouldn’t be"], ["If they had sold the house in 2010, they … in Chicago today.", "would have lived", "+would live", "lived"], ["Tom would have understood the joke if he … better Russian.", "+spoke", "speaks", "would speak"]], pickForm),
      build(["If we had saved more, we would own a house now.;We would own a house now if we had saved more.;If we had saved more, we would now own a house.;We would now own a house if we had saved more.|Если бы мы больше откладывали, сейчас у нас был бы свой дом.", "If he weren’t so lazy, he would have passed the exam.;He would have passed the exam if he weren’t so lazy.|Если бы он не был таким ленивым, он сдал бы экзамен."]),
    ],
  },
  {
    id: "b2-03", text: "I wish, if only", title: say("Как жаль, что…"), cover: "seaside", tone: "teal",
    tasks: [
      rule({ title: say("Желания и сожаления"), text: say("После *I wish* время сдвигается на шаг в прошлое. *If only* говорит о том же, но с большим чувством."), table: { head: [say("о чём жалеем"), say("что стоит после *I wish*"), say("пример")], rows: [[say("о том, что сейчас"), say("прошедшее время"), "I wish I had more time."], [say("о том, что было"), say("*had* и третья форма"), "I wish I had listened to you."], [say("о чужих привычках"), say("*would* и простой глагол"), "I wish he would call more often."]] } }),
      choose([[{ heard: "I wish I had told him the truth." }, "+He doesn’t know the truth.", "He knows the truth from me."], [{ heard: "I wish it weren’t Monday." }, "+It is Monday.", "It was Monday yesterday."], [{ heard: "If only she would stop singing!" }, "She has stopped singing.", "+She is still singing."], [{ heard: "I wish we could stay longer." }, "We are staying another week.", "+We have to leave soon."]], say("Послушай фразу. Как всё обстоит на самом деле?")),
      choose([["I wish I … how to fix it. Do you know?", "+knew", "know", "would know"], ["I feel sick. I wish I … that third piece of pie.", "didn’t eat", "+hadn’t eaten", "wouldn’t eat"], ["I wish the neighbors … so loud every night.", "aren’t", "won’t be", "+weren’t"], ["If only we … the earlier train! Now we have to wait two hours.", "+had taken", "have taken", "would take"]], pickForm),
      write({ how: say("Что тебе хотелось бы изменить: сейчас, в прошлом, в привычках близких? Напиши три предложения."), help: ["I wish I had …", "If only I hadn’t …", "I wish my … would …"], lines: 4, model: "I wish I had a dog, but my apartment is too small. If only I hadn’t given up piano lessons when I was twelve! And I wish my brother would stop playing the drums on Sunday mornings." }),
    ],
  },
  {
    id: "b2-04", text: "This time tomorrow", title: say("Что будет идти, а что уже закончится"), cover: "watch", tone: "teal",
    tasks: [
      rule({ title: say("В разгаре или уже готово?"), text: say("*Will be doing* показывает действие в разгаре в какой-то момент будущего, *will have done* – действие, которое к этому моменту завершится. В русском похожую работу делает вид глагола: «буду ужинать» и «поужинаю»."), examples: ["At eight I’ll be having dinner.|В восемь я буду ужинать.", "By eight I’ll have finished dinner.|К восьми я уже поужинаю."] }),
      choose([["Don’t call at nine. Kate … to a client.", "+will be talking", "will have talked", "has talked"], ["By Friday Jonas … the whole report.", "will be writing", "+will have written", "writes"], ["This time next week we … on the beach.", "will have lain", "lie", "+will be lying"], ["By the end of the year they … here for ten years.", "+will have lived", "will be living", "are living"]], pickForm),
      fill(["The store will have closed {by} the time we get there.|Когда мы доберёмся, магазин уже закроется.", "We’ll be having lunch {at} noon.|В полдень мы будем обедать.", "She’ll be working {until} midnight.|Она будет работать до полуночи.", "Will you be using the car {on} Saturday?|Тебе в субботу понадобится машина?", "Robots will be doing our cleaning {in} ten years.|Через десять лет убирать у нас будут роботы."], { how: say("Какой предлог подходит? Дополни."), extra: ["during"] }),
      write({ how: say("Загляни на пять лет вперёд. Что в твоей жизни будет идти полным ходом, а что уже случится?"), help: ["In five years, I’ll be …", "By then, I’ll have …"], lines: 4, model: "In five years, I’ll be living in a small house near a lake. By then, I’ll have finished my degree and paid back my loan. I’ll probably be working from home, and my dog will be sleeping under the desk." }),
    ],
  },
  {
    id: "b2-05", text: "It is said that …", title: say("Говорят, что…"), cover: "news", tone: "rose",
    tasks: [
      rule({ title: say("Кто это сделал, неважно"), text: say("После *can, must, should* пассив строится с *be* и третьей формой, а о прошлом с *have been*. Русским «говорят» и «считается» соответствуют две схемы: *It is said that …* и *He is said to …*."), examples: ["The report must be finished today.|Отчёт нужно закончить сегодня.", "She is said to speak six languages.|Говорят, она знает шесть языков."] }),
      match([["Someone should repair the roof.", "The roof should be repaired."], ["Someone should have repaired the roof.", "The roof should have been repaired."], ["They say he is a genius.", "He is said to be a genius."], ["They say he was a genius.", "He is said to have been a genius."]], { how: sameMeaning }),
      choose([["This form must … in black ink.", "fill out", "+be filled out", "been filled out"], ["The letter should … last week.", "be sent", "have sent", "+have been sent"], ["The actor is said … a castle in Scotland.", "+to own", "that he owns", "owning"], ["It … that the bridge will open in May.", "is expecting", "+is expected", "expects"]], pickForm),
      story("A bronze bear has disappeared from the park on Elm Street. It is {believed/thought} to have been taken on Sunday night. The thieves are {thought/believed} to have {used} a truck, because the bear weighs over half a ton. The police say it must {be} found before the city festival in June. Anyone who saw something unusual is {asked} to call the museum.", { how: say("Дополни новость."), extra: ["been"] }),
    ],
  },
  {
    id: "b2-06", text: "I had my hair cut", title: say("Это делает мастер"), cover: "hair", tone: "rose",
    tasks: [
      rule({ title: say("Кто держал ножницы?"), text: say("По-русски «она постриглась», даже если стриг мастер. По-английски *she cut her hair* обычно значит, что стригла она сама. Если работу сделал кто-то другой, говорят *have* + вещь + третья форма, а в разговоре часто *get*."), examples: ["We had our windows washed.|Нам помыли окна.", "I need to get my phone fixed.|Мне нужно отдать телефон в ремонт."] }),
      choose([["Anna had her car washed.", say("своими руками"), say("+чужими руками")], ["Lukas has repaired his bike.", say("+своими руками"), say("чужими руками")], ["Kate is having a dress made.", say("своими руками"), say("+чужими руками")], ["Omar had painted the kitchen before we came.", say("+своими руками"), say("чужими руками")]], say("Кто выполнил работу?")),
      build(["I have my teeth checked every year.;Every year I have my teeth checked.|Каждый год мне проверяют зубы.", "Where did you have this suit made?|Где тебе сшили этот костюм?", "We are getting the roof repaired next week.;Next week we are getting the roof repaired.|На следующей неделе нам починят крышу."]),
      dialogue(["Amira: You look different! Did you {have} your hair cut?|Ты выглядишь по-другому! Тебя подстригли?", "Jonas: Yes, yesterday. And I finally {got} my glasses repaired.|Да, вчера. И очки мне наконец починили.", "Amira: What about your car? Is it still making that noise?|А машина? Всё ещё издаёт этот звук?", "Jonas: I’m having it {checked} on Friday.|В пятницу её проверят.", "Amira: Smart. When I repaired mine {myself}, I had to call a tow truck.|Разумно. Когда я чинила свою сама, пришлось вызывать эвакуатор."], { extra: ["check"] }),
    ],
  },
  {
    id: "b2-07", text: "Walking home, she saw a fox", title: say("Английские деепричастия"), cover: "fox", tone: "rose",
    tasks: [
      rule({ title: say("Два действия, один герой"), text: say("Форма на *-ing* работает как «идя» или «зная». Если одно закончилось раньше другого, стоит *having* и третья форма, а для пассивного смысла хватает одной третьей формы. Герой у обеих частей один и тот же, как и в русском."), examples: ["Walking home, she saw a fox.|Идя домой, она увидела лису.", "Having lost his key, he slept at a friend’s place.|Потеряв ключ, он переночевал у друга.", "Written in 1920, the letter is still easy to read.|Письмо написано в 1920 году, но его до сих пор легко прочесть."] }),
      match([["Not knowing the way,", "he asked a bus driver for help."], ["Built on a hill,", "the house has a great view."], ["Having saved for years,", "they finally bought a boat."], ["Waiting for the elevator,", "she met an old classmate."]], { how: halves }),
      choose([["When I opened the door, I heard music.", "+Opening the door, I heard music.", "Opening the door, music came from the kitchen."], ["Because she was tired, Kate went to bed early.", "Having tired, Kate went to bed early.", "+Being tired, Kate went to bed early."], ["After we had eaten, we washed the dishes.", "+Having eaten, we washed the dishes.", "Having eaten, the dishes were washed."]], say("Какое предложение построено верно и значит то же самое?"), "stacked"),
      story("{Arriving} at the station, Lukas noticed that his backpack was gone. {Having} left it in the taxi, he had neither money nor a phone. A woman {sitting} next to him offered him hers. {Encouraged} by her kindness, he called the taxi company. Ten minutes later the driver was back, {waving} the backpack out of the window.", { extra: ["sat"] }),
    ],
  },
  {
    id: "b2-08", text: "She suggested waiting", title: say("Предложить, отказаться, извиниться"), cover: "message", tone: "rose",
    tasks: [
      rule({ title: say("Один глагол вместо целой фразы"), text: say("Эти глаголы передают не слова, а намерение. У каждого своя схема, её учат вместе с глаголом. Главная ловушка: «предложить сделать» – это *suggest doing*, а не *suggest to do*."), table: { head: [say("схема"), say("глаголы")], rows: [[say("глагол + *to do*"), "offer, refuse, agree, promise"], [say("глагол + кого + *to do*"), "advise, warn, remind, encourage"], [say("глагол + *doing*"), "suggest, admit, deny, recommend"], [say("глагол + предлог + *doing*"), "apologize for, insist on"]] } }),
      match([["“I’ll help you carry the boxes.”", "He offered to help."], ["“Let’s take a break.”", "She suggested taking a break."], ["“I didn’t break the vase!”", "He denied breaking the vase."], ["“Don’t forget your passport.”", "She reminded me to take my passport."], ["“I’m so sorry I’m late.”", "He apologized for being late."]], { how: say("Кто что сделал? Соедини слова и пересказ.") }),
      choose([["Lena suggested … a taxi.", "to take", "+taking", "us to take"], ["Omar warned me … the wet paint.", "+not to touch", "not touching", "to not touching"], ["Our guest insisted … for dinner.", "to pay", "paying", "+on paying"], ["Ben admitted … the last cookie.", "+eating", "to eat", "of eating"]], pickForm),
      write({ how: say("Перескажи разговор в четырёх предложениях. Используй глаголы *suggest, refuse, promise, agree*."), situation: "Jonas: Let’s go camping! Kate: No way, it’s going to rain. Jonas: I’ll bring a good tent. Kate: Okay, but don’t forget the coffee.", lines: 4, model: "Jonas suggested going camping. At first, Kate refused to go because it was going to rain. Jonas promised to bring a good tent. In the end, Kate agreed to come, but she reminded him not to forget the coffee." }),
    ],
  },
  {
    id: "b2-09", text: "What I need is a coffee", title: say("Выделяем главное"), cover: "coffee", tone: "blue",
    tasks: [
      rule({ title: say("Не голосом, а рамкой"), text: say("По-русски главное слово можно переставить или подчеркнуть голосом: «Врача вызвала Анна». В английском порядок слов строгий, поэтому есть рамки *It was … who* и *What I need is …*. Глагол в утверждении усиливают *do, does* и *did*."), examples: ["It was Anna who called the doctor.|Врача вызвала именно Анна.", "What I love is the silence.|Что мне нравится, так это тишина.", "I do want to help!|Я правда хочу помочь!"] }),
      choose([["Who found the keys, Tom or Lena?", "+It was Lena who found them.", "It was the keys that Lena found."], ["When did the trouble start, in May or in June?", "It was the trouble that started in June.", "+It was in June that it started."], ["What do you miss most, the food or the people?", "+What I miss most is the people.", "It’s me who misses the people."], ["Why did you move, because of the noise?", "It was the noise that moved.", "+No, it was the rent that made me move."]], say("Какой ответ отвечает именно на этот вопрос?")),
      build(["What I need is a long vacation.;A long vacation is what I need.|Что мне нужно, так это долгий отпуск.", "It was my neighbor who saved the cat.|Кошку спас именно мой сосед.", "All I want is a quiet evening.;A quiet evening is all I want.|Всё, чего мне хочется, – это тихий вечер."]),
      dialogue(["Kate: You never listen to me!|Ты никогда меня не слушаешь!", "Ben: That’s not true, I {do} listen.|Неправда, я слушаю!", "Kate: Then why is there no milk?|Тогда почему нет молока?", "Ben: But I {did} buy milk. It’s behind the juice.|Но я купил молоко! Оно стоит за соком.", "Kate: Oh. Well, {what} I really wanted was chocolate.|А. Ну, на самом деле мне хотелось шоколада.", "Ben: See? It’s always the chocolate {that} I forget.|Вот видишь! Именно про шоколад я вечно забываю."], { extra: ["does"] }),
    ],
  },
  {
    id: "b2-10", text: "Never have I laughed so much", title: say("Порядок слов наоборот"), cover: "night", tone: "blue",
    tasks: [
      rule({ title: say("Сначала отрицание, потом «вопрос»"), text: say("Если предложение начинается с *never, rarely, not only, no sooner* или *only then*, дальше стоит порядок слов вопроса. Когда вспомогательного глагола нет, появляется *do, does* или *did*. Так пишут в рассказах и статьях, в обычном разговоре это звучит торжественно."), examples: ["Never have I laughed so much.|Никогда мне не было так смешно.", "Rarely does he say what he thinks.|Редко он говорит то, что думает."] }),
      match([["Not only did they cancel the flight,", "they also lost my suitcase."], ["No sooner had we sat down", "than the fire alarm went off."], ["Hardly had I closed my eyes", "when the dog started barking."], ["Only when he took off his hat", "did I recognize him."], ["Under no circumstances", "should you open this door."]], { how: halves }),
      choose([["Never before … such a quiet city.", "I have seen", "+have I seen", "I saw"], ["Only later … the truth.", "+did she learn", "she learned", "learned she"], ["Rarely … on time.", "the trains are", "do the trains", "+are the trains"], ["Not until midnight … home.", "he came", "+did he come", "came he"]], pickForm),
      story("It was a dark November night. Never {before} had Kate heard such a strange noise. No {sooner} had she turned on the light than it stopped. Only {then} did she notice the open window. Not only {was} the cookie jar empty, but there were also wet footprints on the floor. {Little} did she know that the thief had a bushy tail and was already asleep in her laundry basket.", { how: say("Дополни рассказ. *Little did she know* значит «она и не подозревала»."), extra: ["than"] }),
    ],
  },
  {
    id: "b2-11", text: "In spite of everything", title: say("Хотя, несмотря на, однако"), cover: "umbrella", tone: "blue",
    tasks: [
      rule({ title: say("Что стоит дальше?"), text: say("По смыслу эти слова близки, но фразу строят по-разному. *Despite* уже значит «несмотря на», поэтому *of* после него не нужно."), table: { head: [say("слово"), say("что дальше"), say("пример")], rows: [["although, even though", say("предложение"), "Although he was ill, he went to work."], ["despite, in spite of", say("существительное или *-ing*"), "Despite being ill, he went to work."], ["however, nevertheless", say("запятая и новая мысль"), "He was ill. However, he went to work."]] } }),
      choose([["… the high price, the tickets sold out in an hour.", "+Despite", "Although", "However"], ["… she had no experience, they gave her the job.", "In spite of", "+Even though", "Nevertheless"], ["The hotel was cheap. …, it was very clean.", "Although", "Despite", "+However"], ["… living next to the sea, he can’t swim.", "Nevertheless", "+In spite of", "However"]], pickWord),
      fill(["I like winter, {while} my wife prefers summer.|Я люблю зиму, а моя жена – лето.", "We lost the game. All the {same}, it was a great day.|Мы проиграли. И всё-таки день был отличный.", "{However} hard I try, my bread never rises.|Как я ни стараюсь, хлеб у меня не поднимается.", "{Whoever} told you that was only joking.|Кто бы тебе это ни сказал, это была просто шутка.", "She smiled, {even} though she was nervous.|Она улыбалась, хотя и нервничала."], { extra: ["despite"] }),
      build(["Despite the noise, the baby slept all night.;The baby slept all night despite the noise.|Несмотря на шум, малыш проспал всю ночь.", "Although the soup was cold, nobody complained.;Nobody complained although the soup was cold.|Хотя суп был холодный, никто не пожаловался."]),
    ],
  },
  {
    id: "b2-12", text: "First of all, in addition, overall", title: say("Связный текст"), cover: "list", tone: "blue",
    tasks: [
      sort([[say("ещё один довод"), ["in addition", "moreover", "what’s more"]], [say("другая сторона"), ["on the other hand", "in contrast", "however"]], [say("следствие"), ["therefore", "as a result", "consequently"]]], { how: say("Зачем нужны эти слова? Распредели.") }),
      story("More and more companies are testing a four-day week. {First} of all, employees come to work well rested. In {addition}, the company saves money on electricity. On the other {hand}, some customers complain that nobody answers the phone on Fridays. As a {result}, many companies now work in two teams. {Overall}, however, both sides seem to be happy with the experiment.", { extra: ["reason"] }),
      match([["not only cheap", "but also healthy"], ["neither meat", "nor fish"], ["either you", "or your brother"], ["both at home", "and at work"], ["I’d rather stay home", "than get wet"]], { how: say("Эти слова ходят парами. Соедини.") }),
      write({ how: say("Как живётся без машины? Опиши плюсы и минусы. Используй слова с этого листа."), lines: 5, model: "Living without a car is easier than it sounds. First of all, you save a lot of money on gas and parking. What’s more, you walk more and stay in shape. On the other hand, a big grocery trip can be hard work. As a result, some people rent a car once a month and take the bus the rest of the time." }),
    ],
  },
  {
    id: "b2-13", text: "The rich, the Alps, at night", title: say("Артикли: тонкости"), cover: "moon", tone: "violet",
    tasks: [
      rule({ title: say("Артикль выбирает смысл"), text: say("*Life* – это жизнь вообще, а *the life of a sailor* – жизнь именно моряка. У названий и устойчивых выражений свои привычки."), table: { head: [say("без артикля"), say("с *the*")], rows: [[say("озеро, гора, город: *Lake Baikal, Mount Everest, Boston*"), say("река, море, цепь гор: *the Volga, the Black Sea, the Alps*")], [say("понятие вообще: *love, nature, education*"), say("группа людей: *the rich, the homeless*")], [say("место по назначению: *in bed, at school, in prison*"), say("здание или предмет: *on the bed, near the prison*")], [say("«большинство людей»: *most people*"), say("«большинство этих людей»: *most of the people here*")]] } }),
      choose([["Nurses care for … day and night.", "sick", "+the sick", "a sick"], ["The plumber went to … to fix a pipe.", "+the prison", "prison"], ["We sailed down … for a week.", "Mississippi", "a Mississippi", "+the Mississippi"], ["… is the best teacher.", "+Experience", "The experience", "An experience"], ["Have you ever climbed … Fuji?", "the Mount", "+Mount", "a Mount"]], say("С артиклем или без?")),
      match([["She’s in college.", say("Она студентка.")], ["She’s at the college.", say("Она сейчас в здании колледжа.")], ["I have a few questions.", say("У меня есть пара вопросов.")], ["I have few questions.", say("Вопросов у меня почти нет.")], ["There’s a Mr. Lee on the phone.", say("Звонит какой-то мистер Ли.")]], { how: say("Маленькое слово меняет смысл. Соедини.") }),
      truth([["Nature is amazing.|", true], ["The Lake Baikal is very deep.|", false], ["The homeless need our help.|", true], ["The most people like music.|", false], ["She is in bed with a cold.|", true], ["Volga flows into the Caspian Sea.|", false]], say("Верно ли здесь расставлены артикли?")),
    ],
  },
  {
    id: "b2-14", text: "Friend, friendly, unfriendly", title: say("Строим слова"), cover: "friends", tone: "violet",
    tasks: [
      rule({ title: say("Приставки и суффиксы"), text: say("Суффикс подсказывает часть речи, приставка меняет смысл. Отрицательную приставку нельзя угадать, её учат вместе со словом."), table: { head: [say("часть"), say("что она даёт"), say("пример")], rows: [["-ness, -ity", say("качество"), "kind – kindness"], ["-ment, -tion", say("действие или результат"), "agree – agreement"], ["-ful, -less", say("«с чем-то» и «без чего-то»"), "careful – careless"], ["mis-, over-", say("«неверно» и «слишком»"), "misunderstand, oversleep"]] } }),
      paradigm([say("глагол"), say("существительное"), say("прилагательное")], [["succeed", "{!success}", "{successful}"], ["decide", "{decision}", "{decisive}"], ["attract", "{attraction}", "{attractive}"], ["compete", "{competition}", "{competitive}"], ["help", "{help}", "{helpful}"]], { how: say("Дополни семьи слов.") }),
      sort([["un-", ["fair", "likely", "reliable"]], ["im-", ["possible", "patient", "mature"]], ["dis-", ["honest", "agree", "appear"]]], { how: say("С какой приставкой слово получит обратный смысл?") }),
      fill(["Sorry, we {misunderstood} each other.|Извини, мы друг друга не так поняли.", "I think this movie is {overrated}.|По-моему, этот фильм перехвалили.", "A phone is {useless} without a charger.|Телефон без зарядки бесполезен.", "Her {kindness} surprised everyone.|Её доброта всех удивила.", "He sent an {impolite} answer.|Он прислал невежливый ответ."], { extra: ["kindly"] }),
    ],
  },
  {
    id: "b2-15", text: "Take off, pick up, work out", title: say("Один фразовый глагол, много смыслов"), cover: "airplane", tone: "violet",
    tasks: [
      rule({ title: say("Смысл подсказывают соседи"), text: say("У одного фразового глагола бывает несколько значений. Смотри, кто действует и с чем: *the plane takes off*, но *take off your coat*."), table: { head: [say("глагол"), say("что он может значить")], rows: [["take off", say("взлететь, снять одежду, стать успешным")], ["pick up", say("поднять, забрать, нахвататься знаний")], ["work out", say("тренироваться, решить, получиться")], ["make up", say("выдумать, помириться, составлять")]] } }),
      choose([["We picked up some Spanish on vacation.", say("+немного выучили"), say("кого-то забрали"), say("подняли с пола")], ["Don’t worry, it will all work out.", say("придётся потренироваться"), say("+всё получится"), say("всё посчитают")], ["Her online store really took off last year.", say("закрылся"), say("переехал"), say("+стал успешным")], ["He made up the whole story.", say("+выдумал"), say("записал"), say("забыл")]], say("Что здесь значит фразовый глагол?")),
      fill(["Our plane {took} off an hour late.|Наш самолёт взлетел на час позже.", "Could you {pick} me up at the station?|Заберёшь меня с вокзала?", "They argued, but they {made} up the next day.|Они поссорились, но на следующий день помирились.", "I {work} out at the gym twice a week.|Два раза в неделю я хожу в спортзал.", "The old printer has {broken} down again.|Старый принтер опять сломался."], { extra: ["taken"] }),
      match([["put up with the noise", "tolerate it"], ["get rid of old clothes", "throw them away"], ["come up with a plan", "think of one"], ["run out of milk", "have no more left"], ["call off the meeting", "cancel it"]], { how: sameMeaning }),
    ],
  },
  {
    id: "b2-16", text: "Break a leg!", title: say("Идиомы"), cover: "leg", tone: "violet",
    tasks: [
      match([["Break a leg!", say("Ни пуха ни пера!")], ["It’s a piece of cake.", say("Проще простого.")], ["It costs an arm and a leg.", say("Это стоит бешеных денег.")], ["I’m under the weather.", say("Мне нездоровится.")], ["Let’s call it a day.", say("На сегодня хватит.")], ["It’s not my cup of tea.", say("Это не в моём вкусе.")]], { how: say("Что это значит? Соедини.") }),
      pictureGaps(["fish: I felt like a {fish} out of water.|Мне было не по себе.", "moon: We eat out once in a blue {moon}.|Мы ходим в ресторан раз в сто лет.", "apple: His daughter is the {apple} of his eye.|Он в дочери души не чает.", "elephant: Let’s talk about the {elephant} in the room.|Давай поговорим о том, о чём все молчат.", "mouse: The boy was as quiet as a {mouse}.|Мальчик сидел тише воды, ниже травы.", "cat: Who let the {cat} out of the bag?|Кто проболтался?"], { how: say("Какое слово прячется в идиоме? Дополни.") }),
      choose([["I can’t come tonight, I’m a bit …", "+under the weather.", "out of the blue.", "on the same page."], ["We’ve been at it for ten hours. …", "Break a leg!", "+Let’s call it a day.", "It’s a small world."], ["New windows? They cost …", "+an arm and a leg.", "a piece of cake.", "a cup of tea."], ["Karaoke? No, thanks. It’s not …", "my blue moon.", "my arm and leg.", "+my cup of tea."]], say("Какая идиома подходит?")),
      write({ how: say("Расскажи короткую историю, в которой пригодилась бы одна из этих идиом."), lines: 4, model: "Last year we planned a surprise party for my dad. An hour before the party, my little brother asked him, “Do you like your new bike?” So he let the cat out of the bag! My dad laughed, and we had a great evening anyway." }),
    ],
  },
  {
    id: "b2-17", text: "We regret to inform you", title: say("Официально и по-дружески"), cover: "email", tone: "orange",
    tasks: [
      match([["purchase", "buy"], ["assist", "help"], ["require", "need"], ["inquire", "ask"], ["obtain", "get"], ["inform", "tell"]], { how: say("Слева слова из официальных писем. Найди к ним простые."), variant: "across" }),
      read([{ kind: "mail", title: "Your reservation", text: "Dear Ms. Carter,\nWe regret to inform you that, due to a water leak, your room will not be available on March 3. We would be happy to offer you a larger room at no additional cost. Should you prefer to cancel your reservation, please contact us by Friday.\nWe apologize for any inconvenience.\nSincerely,\nOmar Haddad, Guest Services" }], [], say("Прочитай письмо из гостиницы.")),
      truth([["The hotel has canceled Ms. Carter’s stay.|Гостиница отменила бронь мисс Картер.", false], ["The new room is bigger but costs the same.|Новый номер больше, но стоит столько же.", true], ["She has to decide before the weekend if she wants to cancel.|Если она хочет отменить бронь, решить нужно до выходных.", true], ["The problem is that too many guests are coming.|Дело в том, что приезжает слишком много гостей.", false]]),
      write({ how: say("Мисс Картер зовут Кейт. Напиши за неё подруге: та же новость, но простыми словами."), lines: 4, model: "Hey Lisa! Guess what: there’s a water leak at the hotel, so I can’t have my room. But they’re giving me a bigger one for the same price! I could still cancel, but why would I? Can’t wait to see you in March!" }),
    ],
  },
  {
    id: "b2-18", text: "Home or office?", title: say("Статья с мнением"), cover: "office", tone: "orange",
    tasks: [
      read([{ kind: "news", title: "I thought I would never miss the office", text: "When our company closed its office two years ago, I celebrated. No more traffic, no more cold sandwiches at my desk! At first, I got twice as much done. Then, slowly, something began to disappear. I no longer knew who had a new baby or who was struggling with a project. New colleagues stayed strangers. The ideas that used to be born at the coffee machine were not born at all.\nToday I rent a desk in a shared office two days a week. Nobody makes me go there. I go because I work better alone, but I think better with others." }], [], say("Прочитай статью.")),
      choose([[say("Чему автор радуется сначала?"), say("+не нужно стоять в пробках"), say("зарплата стала выше"), say("появился свой кабинет")], [say("Что постепенно исчезло?"), say("тишина"), say("+живое общение"), say("интересные проекты")], [say("Почему автор теперь ездит в общий офис?"), say("так решил начальник"), say("дома слишком шумно"), say("+среди людей лучше думается")]], say("Какой ответ верный?"), "stacked"),
      match([["struggle with a project", "find it very difficult"], ["stay strangers", "not get to know each other"], ["a shared office", "a place where different companies work"]], { how: say("Что значат эти слова в статье? Соедини.") }),
      write({ how: say("А где лучше работается или учится тебе? Ответь автору статьи."), help: ["I can relate to …", "In my case, …", "What I miss is …"], lines: 3, model: "I can relate to your story. In my case, though, it was the other way around: I used to love our noisy office. Now I study at home and get far more done. What I miss is having lunch with my friends. That’s why we meet at a café every Wednesday." }),
    ],
  },
  {
    id: "b2-19", text: "One in four", title: say("Говорим о цифрах"), cover: "percent", tone: "orange",
    tasks: [
      rule({ title: say("Точка, запятая и «миллионы»"), text: say("В английском точка отделяет дробь, а запятая – тысячи: *1.5* – полтора, *1,500* – полторы тысячи. После точного числа *hundred, thousand* и *million* стоят без *-s* и без *of*."), examples: ["Three million people live here.|Здесь живут три миллиона человек.", "Millions of people watched the game.|Матч смотрели миллионы людей."] }),
      match([["rise sharply", say("резко вырасти")], ["fall slightly", say("немного снизиться")], ["remain stable", say("не измениться")], ["double", say("увеличиться вдвое")], ["reach a peak", say("достичь максимума")]], { how: say("Что происходит с цифрами? Соедини.") }),
      choose([["The price went up … ten percent, from $50 to $55.", "+by", "on", "at"], ["… of the students have a part-time job.", "Two third", "+Two thirds", "Two from three"], ["The number of visitors … doubled.", "have", "+has", "are"], ["… people signed the petition.", "+Five thousand", "Five thousands", "Five thousands of"]], pickForm),
      story("How do people in our town relax? We asked 200 of them. {Nearly} half, 96 people, go for a walk. One in {four} reads or listens to music, and 30 people play video games. The rest do sports. Compared {with} 2016, the share of walkers has {grown} by ten points, while the {number} of TV fans has fallen sharply.", { how: say("Дополни отчёт об опросе."), extra: ["since"] }),
    ],
  },
  {
    id: "b2-20", text: "You’re unlikely to win", title: say("Насколько это вероятно?"), cover: "ticket", tone: "orange",
    tasks: [
      sort([[say("почти наверняка"), ["It’s bound to happen.", "It’s almost certain.", "No doubt about it."]], [say("может быть"), ["It might happen.", "There’s a chance.", "You never know."]], [say("вряд ли или нет"), ["It’s very unlikely.", "I doubt it.", "Not a chance!"]]], { how: say("Насколько человек уверен? Распредели.") }),
      rule({ title: say("Догадки о прошлом"), text: say("*Must have* с третьей формой значит «наверное, так и было», *might have* – «может быть», *can’t have* – «не может быть, чтобы». *Should have* – не догадка, а упрёк: «надо было»."), examples: ["He must have missed the bus.|Наверное, он опоздал на автобус.", "She can’t have seen us.|Не может быть, чтобы она нас видела."] }),
      choose([["The street is wet. It … last night.", "+must have rained", "should have rained", "can’t have rained"], ["Lisa … my message. She always answers within a minute!", "must have seen", "+can’t have seen", "should have seen"], ["Where are my glasses? I … them at work, but I’m not sure.", "+might have left", "can’t have left", "should have left"], ["Our team is so much better. We’re … to win.", "possible", "probably", "+bound"]], pickWord),
      write({ how: say("Ночью из холодильника исчез последний кусок пирога. Кто его съел? Напиши три догадки и объясни их."), help: ["It must have been …", "It can’t have been …", "… might have …"], lines: 4, model: "It must have been my brother, because there are crumbs on his pillow. It can’t have been the cat: she can’t open the fridge. Or Dad might have taken the pie to work. In any case, there’s a chance we’ll never know." }),
    ],
  },
  {
    id: "b2-21", text: "If you ask me", title: say("Своё мнение"), cover: "chat", tone: "red",
    tasks: [
      rule({ title: say("Мнение лучше смягчить"), text: say("Прямое *you are wrong* звучит по-английски резко, поэтому мнение часто подают мягче: *I’d say …, I tend to think …*. «По моему мнению» – это *in my opinion*, с предлогом *in*. «Я так думаю» – *I think so*, но «я думаю, что…» – просто *I think (that)*."), examples: ["In my view, the plan is too expensive.|На мой взгляд, план слишком дорогой.", "I’d say it’s worth a try.|Пожалуй, стоит попробовать."] }),
      sort([[say("уверенно"), ["I’m convinced that …", "I have no doubt that …", "I firmly believe that …"]], [say("осторожно"), ["I’d say that …", "I tend to think that …", "It seems to me that …"]]], { how: say("Как звучит мнение? Распредели.") }),
      match([["Kids should learn to cook at school:", "it’s a skill for life."], ["Dogs should be allowed in offices:", "petting them helps people relax."], ["Stores should close on Sundays:", "salespeople have families, too."], ["Music lessons should be free:", "talent doesn’t depend on money."]], { how: say("Какой довод подходит к мнению?") }),
      write({ how: say("Должны ли музеи быть бесплатными? Напиши своё мнение, два довода и одно возражение."), help: ["In my view, …", "The main reason is that …", "Of course, …, but …"], lines: 5, model: "In my view, museums should be free at least one day a week. The main reason is that many families can’t afford the tickets. Besides, children who visit museums early often stay curious. Of course, museums need money, but visitors also spend some in the café and the gift shop." }),
    ],
  },
  {
    id: "b2-22", text: "I see your point, but …", title: say("Соглашаемся и возражаем"), cover: "meeting", tone: "red",
    tasks: [
      rule({ title: say("«Я тоже» бывает разным"), text: say("К утверждению присоединяются со словом *so*, к отрицанию – со словом *neither*, и глагол повторяет время собеседника. Осторожно: *I couldn’t agree more* – не возражение, а полное согласие."), examples: ["“I love this city.” – “So do I.”|«Я люблю этот город». – «Я тоже».", "“I don’t eat meat.” – “Neither do I.”|«Я не ем мяса». – «Я тоже»."] }),
      choose([["I can’t stand this noise.", "So can I.", "Neither do I.", "+Neither can I."], ["I think the rent is too high.", "+So do I.", "So am I.", "Neither do I."], ["I’m not sure about the color.", "So am I.", "+Neither am I.", "Neither do I."], ["I loved the first season.", "So do I.", "So was I.", "+So did I."]], say("Собеседник думает так же. Что он ответит?")),
      order(["Why don’t we get a dog?|Может, заведём собаку?", "I’m afraid I’m against it. Who would walk it at six in the morning?|Боюсь, я против. Кто будет гулять с ней в шесть утра?", "I would. I get up early anyway.|Я. Я всё равно встаю рано.", "Fair enough. But what about our vacations?|Справедливо. А как же отпуск?", "My sister could look after it while we’re away.|Пока нас нет, за ней присмотрит моя сестра.", "All right, you win. Let’s visit the shelter on Saturday!|Ладно, твоя взяла. В субботу поедем в приют!"], say("Расставь реплики спора по порядку.")),
      write({ how: say("С этим мнением трудно согласиться. Возрази вежливо и предложи компромисс."), situation: "I think people should answer work emails on vacation, too.", help: ["I see your point, but …", "I’m not sure that …", "How about …?"], lines: 4, model: "I see your point, but I’m not sure that’s a good idea. People need a real break, otherwise they come back just as tired as before. Besides, most emails can wait a week. How about naming one colleague who can help in urgent cases?" }),
    ],
  },
  {
    id: "b2-23", text: "Too good to throw away", title: say("Экология: три мнения"), cover: "trash", tone: "red",
    tasks: [
      match([["renewable", "energy"], ["food", "waste"], ["drinking", "water"], ["carbon", "footprint"], ["endangered", "species"]], { how: say("Какие слова стоят вместе?"), variant: "across" }),
      read([{ kind: "forum", title: "Amira", text: "Our café hardly throws anything away anymore. Whatever is left at eight in the evening goes for half price through an app. We even earn a little extra." }, { kind: "forum", title: "Jonas", text: "I hate being told off for my leftovers. As long as supermarkets only accept perfect carrots, my old bread makes no difference." }, { kind: "forum", title: "Kate", text: "We should simply learn to cook again. My grandmother could make soup out of almost anything. She never needed an app, only a big pot." }], [[say("винит прежде всего торговлю"), "B"], [say("надеется на старые домашние навыки"), "C"], [say("зарабатывает на том, что раньше выбрасывали"), "A"]], say("Кто что думает о выброшенной еде?")),
      fill(["We need to {reduce} the amount of plastic.|Нам нужно сократить количество пластика.", "Solar panels {generate} electricity even in winter.|Солнечные панели дают ток даже зимой.", "These birds are {threatened} with extinction.|Этим птицам грозит вымирание.", "We can’t {afford} to waste water.|Мы не можем позволить себе тратить воду впустую."], { extra: ["increase"] }),
      write({ how: say("Ответь Джонасу: в чём он прав, а в чём нет?"), situation: "As long as supermarkets only accept perfect carrots, my old bread makes no difference.", lines: 3, model: "Jonas, you’re right that stores waste a lot of food. However, a great deal is thrown away at home, too. If every family saved just one loaf of bread a month, it would quickly add up. And if more of us bought crooked carrots, supermarkets would start selling them." }),
    ],
  },
  {
    id: "b2-24", text: "For and against", title: say("Сочинение «за и против»"), cover: "writing", tone: "red",
    tasks: [
      match([[say("тема"), "It is often said that …"], [say("довод «за»"), "One clear advantage is that …"], [say("пример"), "Take, for instance, …"], [say("довод «против»"), "Critics, however, point out that …"], [say("вывод"), "All things considered, …"]], { how: say("Какое начало подходит к какой части сочинения?") }),
      choose([[say("вступление"), "So I’m gonna tell you about phones.", "+In recent years, this question has been widely discussed."], [say("довод"), "+Studies suggest that short breaks improve memory.", "Breaks are super cool, everybody knows that."], [say("вывод"), "+To sum up, the benefits outweigh the risks.", "Well, that’s it, bye!"]], say("Какая фраза подходит для сочинения?"), "stacked"),
      order(["It is often said that city centers belong to people, not to cars.|Часто говорят, что центр города принадлежит людям, а не машинам.", "One clear advantage of closing the center to traffic is cleaner air.|Явный плюс закрытого для машин центра – более чистый воздух.", "What’s more, children could walk to school safely.|Кроме того, дети могли бы безопасно ходить в школу.", "Critics, however, point out that small stores might lose customers.|Однако критики замечают, что маленькие магазины могут потерять покупателей.", "All things considered, I would start with one car-free day a week.|С учётом всего этого начать можно с одного дня без машин в неделю."], say("Собери сочинение по порядку.")),
      write({ how: say("Нужна ли в школе форма? Напиши сочинение с доводами обеих сторон."), points: [say("Введи тему."), say("Приведи довод «за» и довод «против» с примерами."), say("Закончи своим мнением.")], lines: 7, model: "It is often said that school uniforms make all students equal. One clear advantage is that nobody is judged by the brand of their jeans. What’s more, getting dressed in the morning takes two minutes. Critics, however, point out that clothes are a way to express yourself. Take, for instance, a shy girl who shows her sense of humor through funny T-shirts. In a uniform, she would be invisible. All things considered, I would let students decide. A school sweatshirt that you can wear, but don’t have to, seems to be a fair compromise." }),
    ],
  },
  {
    id: "b2-25", text: "I can do this!", title: say("Я это умею!"), cover: "great", tone: "green",
    tasks: [
      choose([["If you had asked me, I … you.", "will help", "+would have helped", "had helped"], ["… the cold, the market was full of people.", "+Despite", "Although", "However"], ["Never … such good coffee.", "I have had", "I had", "+have I had"], ["Where did you have your watch …?", "+repaired", "repair", "repairing"], ["By noon we … the whole way.", "will be walking", "+will have walked", "walk"], ["Anna suggested … early.", "to leave", "us to leave", "+leaving"]], pickForm),
      fill(["In {my} opinion, both sides are right.|По-моему, обе стороны правы.", "All things {considered}, it was a good year.|В целом год был хороший.", "I wish it {were/was} Friday already.|Жаль, что ещё не пятница.", "This idea is {bound} to work.|Эта идея точно сработает.", "It was Lukas {who/that} wrote the song.|Песню написал именно Лукас."], { extra: ["considering"] }),
      read([{ kind: "chat", title: "Omar", text: "Guess what! I had my first job interview in English today. I was so nervous that I called the boss “Mom.” She must have heard worse, because she just laughed. I start on Monday!" }], [], say("Прочитай сообщение и порадуйся за Омара.")),
      check([say("обосновать своё мнение и вежливо возразить."), say("понять статью и официальное письмо."), say("написать связный текст с доводами и выводом."), say("рассказать, что могло бы быть и чего жаль.")]),
    ],
  },
]
