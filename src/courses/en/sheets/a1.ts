import {
  board, build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, pictureGaps, read, rule, say, sort, story, truth, whichWord, write,
  type Sheet,
} from "../../../exercises/sheet"

const pickWord = say("Какое слово подходит?")
const inOrder = say("Расставь реплики по порядку.")
const whoseWords = say("Что подходит к картинке?")
const inEnglish = say("Как это сказать по-английски?")
/** From a first hello to a day in the store, a topic per sheet. The rules dwell on what Russian does in another way. */
export const a1Sheets: Sheet[] = [
  {
    id: "a1-01", text: "Hi!", title: say("Здороваемся и прощаемся"), cover: "morning", tone: "teal",
    tasks: [
      rule({
        title: say("Одно *you* для всех"),
        text: say("В английском нет разницы между «ты» и «вы». *Hi* звучит по-дружески, *Hello* подходит всегда. *Good night* говорят только на прощание или перед сном."),
      }),
      sort([[say("при встрече"), ["Hi!", "Hello!", "Good morning!", "Good evening!"]], [say("на прощание"), ["Bye!", "Goodbye!", "See you tomorrow!", "Good night!"]]], { how: say("Когда так говорят?") }),
      match([["Good morning!", say("Сейчас 8 часов утра.")], ["Good afternoon!", say("Сейчас 2 часа дня.")], ["Good evening!", say("Сейчас 7 часов вечера.")], ["Good night!", say("Пора спать.")], ["Have a nice day!", say("Ты прощаешься и желаешь хорошего дня.")]], { how: say("Какая фраза подходит к ситуации?") }),
      dialogue(["Anna: Hi, Max! How {are} you?|Привет, Макс! Как дела?", "Max: I'm {fine}, thanks. And {you}?|Хорошо, спасибо. А у тебя?", "Anna: I'm good, {thank} you.|И у меня хорошо, спасибо.", "Max: I have to go. {See} you tomorrow!|Мне пора. До завтра!"], { extra: ["is"] }),
    ],
  },
  {
    id: "a1-02", text: "What's your name?", title: say("Знакомимся"), cover: "name", tone: "teal",
    tasks: [
      rule({
        title: say("Два способа представиться"),
        text: say("*My name is Kate* дословно значит «моё имя Кейт». Короче и чаще говорят просто *I'm Kate*. На *Nice to meet you!* отвечают *Nice to meet you too!*"),
      }),
      order(["Hi! What's your name?|Привет! Как тебя зовут?", "I'm Omar. And you?|Я Омар. А ты?", "My name is Lisa.|Меня зовут Лиза.", "Nice to meet you, Lisa!|Очень приятно, Лиза!", "Nice to meet you too!|Мне тоже очень приятно!"], inOrder),
      choose([
        ["What's your name?", "I'm fine.", "+I'm Tom.", "Yes, it is."],
        ["How are you?", "+Fine, thanks.", "I'm Ben.", "You're welcome."],
        ["Is your name Alex?", "Yes, I do.", "Yes, he is.", "+Yes, it is."],
        ["Are you Emma?", "+No, I'm Kate.", "No, she's Kate.", "No, thank you."],
      ], say("Какой ответ подходит?")),
      write({ how: say("Поздоровайся и представься."), help: ["Hi! / Hello!", "My name is …", "I'm from …"], lines: 3, model: "Hi! My name is Olga. I'm from Tula. Nice to meet you!" }),
    ],
  },
  {
    id: "a1-03", text: "A or an?", title: say("Артикли *a* и *an*"), cover: "apple", tone: "violet",
    tasks: [
      rule({
        title: say("Маленькое слово перед предметом"),
        text: say("В русском артиклей нет. *A* значит «один какой-то» и стоит перед одним предметом или человеком. Перед гласным звуком *a* превращается в *an*."),
        examples: ["This is a book.", "This is an apple."],
      }),
      sort([["a", ["dog", "key", "banana", "house"]], ["an", ["egg", "orange", "umbrella", "elephant"]]], { how: say("*A* или *an*? Распредели слова.") }),
      fill(["I'm {a} doctor.|Я врач.", "I have {a} sister.|У меня есть сестра.", "He's {an} actor.|Он актёр.", "It's {an} old house.|Это старый дом."], { how: say("По-русски слова нет, по-английски оно нужно. Впиши *a* или *an*.") }),
      choose([
        [say("час"), "a hour", "+an hour"],
        [say("единорог"), "+a unicorn", "an unicorn"],
        [say("остров"), "a island", "+an island"],
        [say("жёлтая машина"), "+a yellow car", "an yellow car"],
        [say("пустая коробка"), "a empty box", "+an empty box"],
      ], say("Важен звук, а не буква. Что верно?")),
    ],
  },
  {
    id: "a1-04", text: "Am, is, are", title: say("Глагол *be*"), cover: "friends", tone: "violet",
    tasks: [
      rule({
        title: say("Глагол, который по-русски молчит"),
        text: say("По-русски «я дома», по-английски *I am at home*. Без *am, is* или *are* предложение не построить. *It* заменяет любой предмет, даже если по-русски это «он» или «она»."),
      }),
      paradigm([say("кто"), say("полностью"), say("коротко")], [["I", "I {!am}", "{I'm}"], ["you", "you {are}", "{you're}"], ["he", "he {is}", "{he's}"], ["it", "it {is}", "{it's}"], ["we", "we {are}", "{we're}"], ["they", "they {are}", "{they're}"]]),
      fill(["Anna {is} my friend.|Анна моя подруга.", "We {are} at the park.|Мы в парке.", "I {am} at work now.|Я сейчас на работе.", "Where's my bag? {It} is here.|Где моя сумка? Она здесь."], { extra: ["She"] }),
      build(["She is a teacher.|Она учительница.", "Are you from Canada?|Ты из Канады?", "I'm not hungry.|Я не хочу есть."]),
    ],
  },
  {
    id: "a1-05", text: "This, that, these, those", title: say("Этот, тот, эти, те"), cover: "books", tone: "violet",
    tasks: [
      rule({
        title: say("Близко или далеко, один или много"),
        text: say("*This* и *these* показывают на то, что рядом, *that* и *those* на то, что дальше. После *these* и *those* стоит *are*."),
        table: { head: [nothing, say("рядом"), say("дальше")], rows: [[say("один"), "this", "that"], [say("много"), "these", "those"]] },
      }),
      pictureGaps(["kiwi: This is a {kiwi}.", "socks: These are {socks}.", "onion: This is an {onion}.", "cookies: These are {cookies}."], { how: say("Что это? Дополни предложения."), size: "sm", extra: ["potato"] }),
      choose([
        ["… is my sister.", "+This", "These", "Those"],
        ["… are my keys.", "This", "That", "+These"],
        ["Look at … car over there!", "this", "+that", "these"],
        ["Who are … people over there?", "that", "this", "+those"],
      ], pickWord),
      match([["What's that?", "It's a museum."], ["What are these?", "They're my glasses."], ["Who is this?", "It's my grandma."], ["Who are those men?", "They're my uncles."]], { how: say("Соедини вопрос и ответ.") }),
    ],
  },
  {
    id: "a1-06", text: "My, your, his, her", title: say("Мой, твой, его, её"), cover: "key", tone: "violet",
    tasks: [
      paradigm([say("кто"), say("чей")], [["I", "{!my} phone"], ["you", "{your} phone"], ["he", "{his} phone"], ["she", "{her} phone"], ["we", "{our} phone"], ["they", "{their} phone"]]),
      rule({
        title: say("Слова «свой» нет"),
        text: say("«Он любит свою работу» по-английски *He loves his job*. *My* и *your* не меняются: *my dog, my dogs*."),
      }),
      fill(["Tom loves {his} dog.|Том любит свою собаку.", "Emma is with {her} mom.|Эмма со своей мамой.", "We like {our} house.|Нам нравится наш дом.", "Here's {your} ticket, Ben.|Вот твой билет, Бен.", "The children are in {their} room.|Дети у себя в комнате."], { extra: ["she"] }),
      choose([
        ["… name is Kate.", "She", "+Her", "She's"],
        ["Is this … bag?", "you", "you're", "+your"],
        ["… from Boston.", "+He's", "His", "Him"],
        ["I like … new car.", "they", "+their", "they're"],
      ], pickWord),
    ],
  },
  {
    id: "a1-07", text: "My family", title: say("Моя семья"), cover: "family", tone: "rose",
    tasks: [
      read([{ kind: "forum", title: "Emily", text: "This is my family. My dad is a doctor. My mom is a teacher. I have two brothers, Jack and Leo. Jack is ten and Leo is six. We have a dog too. Her name is Coco." }], [], say("Прочитай, что пишет Эмили.")),
      truth([[say("Папа Эмили врач."), true], [say("Её мама работает в магазине."), false], [say("У Эмили два брата."), true], [say("Лео старше Джека."), false], [say("Коко — это собака."), true]]),
      match([["mom", "dad"], ["sister", "brother"], ["wife", "husband"], ["daughter", "son"], ["grandma", "grandpa"], ["aunt", "uncle"]], { how: say("Собери пары."), variant: "across" }),
      write({ how: say("Напиши о своей семье."), help: ["This is my family.", "My mom is a …", "I have a brother / a sister.", "His / Her name is …"], lines: 4, model: "This is my family. My mom is a teacher. I have a sister. Her name is Nina. We have two cats." }),
    ],
  },
  {
    id: "a1-08", text: "Numbers", title: say("Числа от 0 до 20"), cover: "number", tone: "rose",
    tasks: [
      rule({
        title: say("Числа и возраст"),
        text: say("От 13 до 19 слова кончаются на *-teen*. О возрасте говорят с глаголом *be*, а слово «лет» не нужно."),
        examples: ["How old are you?|Сколько тебе лет?", "I'm nineteen.|Мне девятнадцать лет."],
      }),
      story("zero, one, {two}, three, {four}, five, six, {seven}, {eight}, nine, ten, {eleven}, twelve", { how: say("Каких чисел не хватает?") }),
      match([["three", "3"], ["thirteen", "13"], ["five", "5"], ["fifteen", "15"], ["twelve", "12"], ["twenty", "20"]], { how: say("Соедини слово и число."), extra: ["30"] }),
      choose([
        ["five + six", "ten", "+eleven", "twelve"],
        ["twenty − four", "+sixteen", "sixty", "fourteen"],
        ["nine + nine", "nineteen", "eight", "+eighteen"],
        ["seven + seven", "+fourteen", "forty", "four"],
      ], say("Сколько получится?")),
    ],
  },
  {
    id: "a1-09", text: "How much is it?", title: say("Сколько это стоит?"), cover: "money", tone: "rose",
    tasks: [
      rule({
        title: say("*Dollar, dollars* и больше ничего"),
        text: say("После *one* стоит *dollar*, после всех других чисел *dollars*. Об одной вещи спрашивают *How much is it?*, о нескольких *How much are they?*"),
        table: { head: ["1", "2, 5, 20"], rows: [["one dollar", "five dollars"], ["one cent", "fifty cents"]] },
      }),
      fill(["How {much} is this lamp?|Сколько стоит эта лампа?", "How much {are} these jeans?|Сколько стоят эти джинсы?", "It's only one {dollar}.|Всего один доллар.", "That's eleven {dollars}, please.|С вас одиннадцать долларов."], { extra: ["many"] }),
      dialogue(["Ben: Hi! How much {is} this hat?|Здравствуйте! Сколько стоит эта шапка?", "Clerk: It's {twelve} dollars.|Двенадцать долларов.", "Ben: Great, I'll {take} it. Can I {pay} by card?|Отлично, беру. Можно заплатить картой?", "Clerk: Yes, of {course}.|Да, конечно."], { extra: ["cheap"] }),
      choose([
        [{ heard: "thirteen dollars" }, "+$13", "$30"],
        [{ heard: "fifty dollars" }, "$15", "+$50"],
        [{ heard: "forty dollars" }, "$14", "+$40"],
        [{ heard: "sixteen dollars" }, "+$16", "$60"],
      ], say("Послушай. Какая это цена?"), "columns"),
    ],
  },
  {
    id: "a1-10", text: "What time is it?", title: say("Который час?"), cover: "watch", tone: "blue",
    tasks: [
      rule({
        title: say("Половина после, а не до"),
        text: say("*Half past seven* это 7:30, «половина после семи». По-русски мы смотрим на следующий час: половина восьмого. Проще всего назвать числа подряд: *seven thirty*."),
      }),
      match([["five o'clock", "5:00"], ["five fifteen", "5:15"], ["quarter to five", "4:45"], ["half past four", "4:30"], ["noon", "12:00"]], { how: say("Соедини время."), extra: ["5:30"] }),
      choose([
        [say("половина третьего"), "half past three", "+half past two"],
        [say("без четверти шесть"), "+quarter to six", "quarter past six"],
        [say("четверть второго"), "quarter past two", "+quarter past one"],
        [say("восемь часов ровно"), "+eight o'clock", "eight thirty"],
      ], inEnglish),
      fill(["What {time} is it?", "It's nine {o'clock}.|Сейчас девять часов.", "Lunch is {at} noon.|Обед в полдень.", "The movie starts at {half} past six.|Фильм начинается в половине седьмого."], { extra: ["in"] }),
    ],
  },
  {
    id: "a1-11", text: "Days of the week", title: say("Дни недели: *on, at, in*"), cover: "week", tone: "blue",
    tasks: [
      order(["Monday|понедельник", "Tuesday|вторник", "Wednesday|среда", "Thursday|четверг", "Friday|пятница", "Saturday|суббота", "Sunday|воскресенье"], say("Расставь дни по порядку. Начни с понедельника.")),
      rule({
        title: say("Одно русское «в», три английских слова"),
        text: say("Перед днём стоит *on*, перед временем на часах *at*, перед месяцем и временем года *in*."),
        table: { head: ["on", "at", "in"], rows: [["on Friday", "at nine o'clock", "in May"], ["on Sunday", "at night", "in the morning"]] },
      }),
      fill(["I have English {on} Tuesday.|Во вторник у меня английский.", "The store opens {at} ten.|Магазин открывается в десять.", "My birthday is {in} April.|Мой день рождения в апреле.", "We meet {on} Thursday.|Мы встречаемся в четверг.", "I drink coffee {in} the morning.|Утром я пью кофе."], { how: say("Впиши *on, at* или *in*.") }),
      choose([
        ["Today is Wednesday. Tomorrow is …", "Tuesday", "+Thursday", "Friday"],
        ["Today is Sunday. Yesterday was …", "Monday", "Friday", "+Saturday"],
        ["Today is Monday. Tomorrow is …", "+Tuesday", "Sunday", "Thursday"],
      ], say("Какой это день?")),
    ],
  },
  {
    id: "a1-12", text: "Where are you from?", title: say("Страны и языки"), cover: "city", tone: "blue",
    tasks: [
      rule({
        title: say("Всё с большой буквы"),
        text: say("Страны, языки и национальности пишутся с большой буквы. «Русский» и «по-русски» это одно слово: *I'm Russian, I speak Russian*."),
        examples: ["I'm from Russia."],
      }),
      forms(["Russia – {!Russian}", "America – {American}", "Germany – {German}", "France – {French}", "Spain – {Spanish}", "Italy – {Italian}"], { how: say("Как назвать человека из этой страны?"), exact: true }),
      dialogue(["Marco: {Where} are you from?|Откуда ты?", "Olga: I'm {from} Russia, from Kazan.|Я из России, из Казани.", "Marco: I'm Italian, but I {live} in Chicago.|Я итальянец, но живу в Чикаго.", "Olga: Your English is very {good}!|Ты очень хорошо говоришь по-английски!"], { extra: ["who"] }),
      build(["She is from Spain.|Она из Испании.", "We live in New_York.|Мы живём в Нью-Йорке.", "Do you speak German?|Ты говоришь по-немецки?"]),
    ],
  },
  {
    id: "a1-13", text: "One cat, two cats", title: say("Один и много"), cover: "cats", tone: "blue",
    tasks: [
      rule({
        title: say("Окончание *-s*"),
        text: say("Форма одна для всех чисел: *two cats, five cats, many cats*. После *s, x, ch* и *sh* пишут *-es*. Согласная и *y* в конце дают *-ies*."),
        table: { head: ["-s", "-es", "-ies"], rows: [["car – cars", "box – boxes", "city – cities"]] },
      }),
      forms(["dog – {!dogs}", "bus – {buses}", "family – {families}", "watch – {watches}", "house – {houses}", "baby – {babies}"], { how: say("Напиши форму для «много»."), extra: ["babys"] }),
      match([["man", "men"], ["woman", "women"], ["child", "children"], ["foot", "feet"], ["tooth", "teeth"], ["mouse", "mice"]], { how: say("Эти слова меняются не по правилу. Соедини пары."), variant: "across" }),
      choose([
        ["I have three …", "brother", "+brothers"],
        ["Two … are in the garden.", "child", "childs", "+children"],
        ["There are many … here.", "+people", "peoples", "person"],
        ["My … are cold.", "foot", "+feet", "foots"],
      ], pickWord),
    ],
  },
  {
    id: "a1-14", text: "Have and has", title: say("У меня есть"), cover: "bike", tone: "green",
    tasks: [
      rule({
        title: say("Не «у меня», а «я имею»"),
        text: say("Предложение начинается с владельца: «у меня есть» это *I have*. С *he, she* и *it* говорят *has*: *she has a car*."),
      }),
      match([[{ show: "guitar" }, "He has a guitar."], [{ show: "bike" }, "She has a red bike."], [{ show: "tickets" }, "We have tickets."], [{ show: "headache" }, "I have a headache."]], { how: whoseWords }),
      fill(["We {have} a big kitchen.|У нас большая кухня.", "My dad {has} a new phone.|У папы новый телефон.", "The cat {has} green eyes.|У кошки зелёные глаза.", "Tom and Lisa {have} a daughter.|У Тома и Лизы есть дочь."], { how: say("*Have* или *has*?") }),
      build(["Do you have a pen?|У тебя есть ручка?", "He has two sisters.|У него две сестры.", "I don't have a car."]),
    ],
  },
  {
    id: "a1-15", text: "I work, he works", title: say("Что мы делаем каждый день"), cover: "work", tone: "green",
    tasks: [
      rule({
        title: say("Одна буква для *he, she, it*"),
        text: say("Глагол почти не меняется: *I work, you work, they work*. Только с *he, she* и *it* добавляется *-s*. После *o, ch* и *sh* пишут *-es*, а *study* превращается в *studies*."),
      }),
      paradigm([nothing, say("работать"), say("идти"), say("учиться")], [["I, you", "{!work}", "{go}", "{study}"], ["he, she", "{works}", "{goes}", "{studies}"], ["we, they", "{work}", "{go}", "{study}"]]),
      fill(["My brother {plays} the guitar.|Мой брат играет на гитаре.", "I {like} your new coat.|Мне нравится твоё новое пальто.", "Lisa {watches} TV in the evening.|Вечером Лиза смотрит телевизор.", "They {live} near the river.|Они живут у реки."], { extra: ["play", "lives"] }),
      choose([
        ["She … green tea.", "drink", "+drinks", "drinkes"],
        ["We … English at school.", "+learn", "learns", "are learn"],
        ["Mark … to work by bus.", "go", "gos", "+goes"],
        ["My parents … in a hotel.", "works", "+work", "is work"],
      ], say("Какая форма верна?")),
    ],
  },
  {
    id: "a1-16", text: "Do you…? Does he…?", title: say("Спрашиваем с *do* и *does*"), cover: "question", tone: "green",
    tasks: [
      rule({
        title: say("Вопросу нужен помощник"),
        text: say("По-русски хватает интонации, по-английски вопрос начинается с *do*, а с *he, she* и *it* с *does*. Глагол после *does* теряет *-s*."),
        table: { head: [say("утверждение"), say("вопрос")], rows: [["You like tea.", "Do you like tea?"], ["She works here.", "Does she work here?"]] },
      }),
      fill(["{Do} you live in this house?|Ты живёшь в этом доме?", "{Does} your sister like music?|Твоя сестра любит музыку?", "{Do} they have children?|У них есть дети?", "{Does} this bus go to the airport?|Этот автобус идёт в аэропорт?"], { how: say("*Do* или *does*?"), extra: ["Are"] }),
      match([["Do you like fish?", "No, I don't."], ["Does Ben work on Sunday?", "Yes, he does."], ["Does Anna have a brother?", "No, she doesn't."], ["Do your parents live here?", "Yes, they do."], ["Are you tired?", "Yes, I am."]], { how: say("Найди короткий ответ.") }),
      build(["Do you drink milk?|Ты пьёшь молоко?", "Does he play the_piano?|Он играет на пианино?", "Do we need bread?|Нам нужен хлеб?"]),
    ],
  },
  {
    id: "a1-17", text: "Don't and doesn't", title: say("Говорим «не»"), cover: "coffee", tone: "green",
    tasks: [
      rule({
        title: say("Одного «не» мало"),
        text: say("«Я не знаю» по-английски *I don't know*. С *he, she* и *it* нужно *doesn't*, и глагол снова без *-s*. С *am, is, are* хватает *not*: *I'm not hungry*."),
      }),
      sort([["don't", ["I", "you", "we", "they"]], ["doesn't", ["he", "she", "it", "my friend"]]], { how: say("С кем какое слово?") }),
      fill(["We {don't} have a garden.|У нас нет сада.", "This phone {doesn't} work.|Этот телефон не работает.", "I'm {not} from London.|Я не из Лондона.", "They {aren't} at home today.|Их сегодня нет дома."], { extra: ["isn't"] }),
      choose([
        [say("Он не пьёт кофе."), "He not drinks coffee.", "He doesn't drinks coffee.", "+He doesn't drink coffee."],
        [say("Я не говорю по-французски."), "I no speak French.", "+I don't speak French.", "I'm not speak French."],
        [say("Мы не опаздываем."), "+We aren't late.", "We don't late.", "We not late."],
      ], inEnglish, "stacked"),
    ],
  },
  {
    id: "a1-18", text: "There is, there are", title: say("Что где есть"), cover: "garden", tone: "orange",
    tasks: [
      rule({
        title: say("Место стоит в конце"),
        text: say("По-русски: «в саду кошка». По-английски начинают с *there is* (один) или *there are* (много). О новом говорят *a*, о знакомом *the*."),
        examples: ["There's a cat in the garden. The cat is black.|В саду кошка. Кошка чёрная."],
      }),
      fill(["There {is} a lamp on the table.|На столе лампа.", "There {are} two chairs in the kitchen.|На кухне два стула.", "{Is} there a pharmacy near here?|Здесь рядом есть аптека?", "There {aren't} any eggs.|Яиц нет."], { extra: ["Does"] }),
      story("There is {a} big tree in our yard. There is {an} old bench under {the} tree. My grandpa often sits on {the} bench and reads.", { how: say("Впервые или уже знакомо? Впиши *a, an* или *the*.") }),
      build(["There is a store near my_house.;Near my_house there is a store.|Рядом с моим домом есть магазин.", "There are three ducks on the_river.;On the_river there are three ducks.|На реке три утки.", "Is there a museum here?|Здесь есть музей?"]),
    ],
  },
  {
    id: "a1-19", text: "My home", title: say("Мой дом"), cover: "house", tone: "orange",
    tasks: [
      match([["kitchen", say("Здесь готовят еду.")], ["bathroom", say("Здесь принимают душ.")], ["bedroom", say("Здесь спят.")], ["living room", say("Здесь стоят диван и телевизор.")]], { how: say("Какая это комната?"), extra: [say("Здесь стоит машина.")] }),
      pictureGaps(["mirror: The {mirror} is in the hall.|Зеркало в коридоре.", "couch: We need a new {couch}.|Нам нужен новый диван.", "chair: Whose {chair} is this?|Чей это стул?", "shower: The {shower} is on the left.|Душ слева."], { how: say("Дополни предложения о картинках."), size: "sm", extra: ["table"] }),
      story("I live in a small {apartment}. It has two {rooms} and a kitchen. My {bed} is next to the window. My cat {sleeps} under the table. I {love} my home!", { extra: ["eat"] }),
      truth([["The apartment is big.|Квартира большая.", false], ["There is a kitchen.|Кухня есть.", true], ["The bed is near the window.|Кровать у окна.", true], ["The cat sleeps on the bed.|Кошка спит на кровати.", false]]),
    ],
  },
  {
    id: "a1-20", text: "At the café", title: say("В кафе"), cover: "café", tone: "orange",
    tasks: [
      rule({
        title: say("Просим вежливо"),
        text: say("*I want a coffee* звучит резко. Вежливее *Can I have …?* или *I'd like …* Добавь *please*, и всё получится."),
        examples: ["Can I have some water, please?|Можно воды, пожалуйста?", "I'd like a salad, please.|Мне салат, пожалуйста."],
      }),
      order(["Hi! What can I get you?|Здравствуйте! Что вам принести?", "A coffee with milk, please.|Кофе с молоком, пожалуйста.", "Sure. Anything else?|Конечно. Что-нибудь ещё?", "Yes, some apple pie. How much is that?|Да, яблочный пирог. Сколько с меня?", "That's nine dollars.|С вас девять долларов."], inOrder),
      whichWord(["tea: tea soup", "pie: pizza pie", "juice: water juice", "cookies: cookies eggs", "bread: rice bread", "milk: milk meat"], say("Что на столе?")),
      fill(["Can I have the {check}, please?|Можно счёт, пожалуйста?", "For here or to {go}?|Здесь или с собой?", "Tea {without} sugar, please.|Чай без сахара, пожалуйста.", "I'd {like} a glass of juice.|Мне, пожалуйста, стакан сока."], { extra: ["want"] }),
    ],
  },
  {
    id: "a1-21", text: "Some and any", title: say("Еда и слова *some* и *any*"), cover: "food", tone: "orange",
    tasks: [
      rule({
        title: say("Считаем или не считаем"),
        text: say("Хлеб, молоко и сыр по-английски не считают: *some bread*, без *a* и без *-s*. *Some* стоит в утверждениях, *any* в отрицаниях и обычно в вопросах."),
      }),
      sort([[say("можно посчитать"), ["apple", "egg", "carrot", "cookie"]], [say("нельзя посчитать"), ["bread", "rice", "cheese", "water"]]]),
      fill(["We have {some} cheese.|У нас есть сыр.", "There isn't {any} milk.|Молока нет.", "I need {an} onion.|Мне нужна луковица.", "Do we have {any/some} potatoes?|У нас есть картошка?", "I want to buy {some} bread.|Я хочу купить хлеб."], { how: say("Впиши *some, any* или *an*.") }),
      board(say("Что можно пить? Зачеркни."), ["milk", "juice", "tea", "coffee"], ["bread", "cheese", "egg", "pizza", "rice", "carrot", "chicken", "banana"]),
    ],
  },
  {
    id: "a1-22", text: "Finding the way", title: say("Спрашиваем дорогу"), cover: "station", tone: "red",
    tasks: [
      rule({
        title: say("*Excuse me* или *sorry*?"),
        text: say("Оба слова значат «извините». С *excuse me* обращаются к незнакомому человеку, *sorry* говорят, когда виноваты."),
      }),
      match([["Turn left.", say("← Поверни налево.")], ["Turn right.", say("→ Поверни направо.")], ["Go straight.", say("↑ Иди прямо.")], ["It's next to the bank.", say("Это рядом с банком.")], ["It's across from the park.", say("Это напротив парка.")]]),
      dialogue(["Kate: {Excuse} me, where's the train station?|Извините, где вокзал?", "Omar: Go {straight} and turn left at the bank.|Идите прямо и у банка поверните налево.", "Kate: Is it {far}?", "Omar: No, it's five {minutes} on foot.|Нет, пять минут пешком.", "Kate: {Thank} you very much!"], { extra: ["sorry"] }),
      whichWord(["train: train plane", "pharmacy: school pharmacy", "hotel: hotel store", "museum: café museum", "bridge: bridge park", "bus: taxi bus"], say("Что ты видишь в городе?")),
    ],
  },
  {
    id: "a1-23", text: "My day", title: say("Мой день"), cover: "breakfast", tone: "red",
    tasks: [
      read([{ kind: "mail", title: "My day", text: "Hi Nina! I always get up at six thirty. I have breakfast and go to work by bus. I work from eight to four. I usually cook dinner at home, but on Friday I eat with friends. I never watch TV. And you? Ben" }], [], say("Прочитай письмо Бена.")),
      choose([
        [say("Когда Бен встаёт?"), "at six", "+at six thirty", "at eight"],
        [say("Как он добирается на работу?"), "+by bus", "by car", "on foot"],
        [say("С кем он ужинает в пятницу?"), "with Nina", "with his mom", "+with friends"],
        [say("Чего он никогда не делает?"), "+He never watches TV.", "He never cooks.", "He never has breakfast."],
      ]),
      rule({
        title: say("Где стоит *never*"),
        text: say("*Always, usually, sometimes* и *never* стоят перед глаголом, но после *am, is, are*. С *never* второе «не» не нужно."),
        examples: ["I never eat fish.", "He's always at home."],
      }),
      build(["I always drink tea.|Я всегда пью чай.", "She is never late.|Она никогда не опаздывает.", "We usually get_up at seven.;Usually we get_up at seven.|Обычно мы встаём в семь."]),
    ],
  },
  {
    id: "a1-24", text: "Weather and seasons", title: say("Погода и времена года"), cover: "rain", tone: "red",
    tasks: [
      rule({
        title: say("*It* нужно всегда"),
        text: say("По-русски «холодно» уже предложение. По-английски впереди стоит *it is*: *It's cold. It's late.*"),
      }),
      match([[{ show: "rain" }, "It's raining."], [{ show: "sunny" }, "It's sunny."], [{ show: "windy" }, "It's windy."], [{ show: "cold" }, "It's very cold."]], { how: say("Какая сегодня погода?") }),
      sort([[say("зима, *winter*"), ["January", "February", "December"]], [say("весна, *spring*"), ["April", "March", "May"]], [say("лето, *summer*"), ["July", "June", "August"]], [say("осень, *fall*"), ["October", "September", "November"]]], { how: say("Распредели месяцы.") }),
      write({ how: say("Какая сегодня погода? Какое время года ты любишь?"), help: ["Today it's …", "I like … because it's …", "sunny, warm, cold, windy, hot"], lines: 3, model: "Today it's cold and windy. I like summer because it's warm. I don't like rain." }),
    ],
  },
  {
    id: "a1-25", text: "Colors", title: say("Цвета и прилагательные"), cover: "flower", tone: "teal",
    tasks: [
      rule({
        title: say("Одна форма на всё"),
        text: say("Красный, красная, красное, красные: по-английски это всегда *red*. Прилагательное стоит перед предметом и не получает *-s*."),
        table: { head: [say("один"), say("много")], rows: [["a red rose", "red roses"], ["a new book", "new books"]] },
      }),
      pictureGaps(["apple: a {red} apple|красное яблоко", "banana: a {yellow} banana|жёлтый банан", "tree: a {green} tree|зелёное дерево", "jeans: {blue} jeans|синие джинсы", "elephant: a {gray/grey} elephant|серый слон", "milk: {white} milk|белое молоко"], { how: say("Какого они цвета?"), size: "sm", extra: ["black"] }),
      match([["big", "small"], ["old", "new"], ["hot", "cold"], ["good", "bad"], ["cheap", "expensive"], ["happy", "sad"]], { how: say("Соедини противоположности."), variant: "across" }),
      choose([
        [say("большая собака"), "a dog big", "+a big dog", "big a dog"],
        [say("зелёные глаза"), "greens eyes", "eyes green", "+green eyes"],
        [say("Машина старая."), "+The car is old.", "The car old.", "Old the car."],
      ], inEnglish),
    ],
  },
  {
    id: "a1-26", text: "I can swim", title: say("Могу, умею, можно"), cover: "swim", tone: "teal",
    tasks: [
      rule({
        title: say("*Can* один на всех"),
        text: say("*Can* значит и «мочь», и «уметь». После него глагол стоит без *to* и без *-s*: *she can swim*. В вопросе *can* выходит вперёд."),
        examples: ["I can help.", "Can you help me?"],
      }),
      truth([["penguin: Penguins can fly.|Пингвины умеют летать.", false], ["duck: Ducks can swim.|Утки умеют плавать.", true], ["snake: Snakes can run.|Змеи умеют бегать.", false], ["cat: Cats can see well at night.|Кошки хорошо видят ночью.", true]]),
      choose([
        ["My sister can … English.", "+speak", "speaks", "to speak"],
        ["… I open the window?", "Am", "+Can", "Have"],
        ["The baby … walk yet.", "+can't", "doesn't can", "not can"],
        ["… your brother cook?", "Cans", "Does can", "+Can"],
      ], pickWord),
      write({ how: say("Что ты умеешь, а чего нет?"), help: ["I can …", "I can't …", "swim, cook, dance, drive a car, play the piano"], lines: 3, model: "I can swim and cook. I can't dance. I can play the guitar a little." }),
    ],
  },
  {
    id: "a1-27", text: "How do you feel?", title: say("Самочувствие и здоровье"), cover: "doctor", tone: "teal",
    tasks: [
      rule({
        title: say("«Мне холодно», «у меня болит»"),
        text: say("О своём состоянии говорят с *I'm*: *I'm cold, I'm hungry*. О боли говорят *My leg hurts* или *I have a headache*."),
      }),
      match([[{ show: "tired" }, "I'm tired."], [{ show: "happy" }, "I'm happy."], [{ show: "angry" }, "I'm angry."], [{ show: "toothache" }, "I have a toothache."]], { how: say("Как они себя чувствуют?") }),
      dialogue(["Doctor: What's the {matter}?|Что случилось?", "Leo: My {throat} hurts.|У меня болит горло.", "Doctor: Do you {have} a fever?|У вас есть температура?", "Leo: Yes, and I'm {cold}.|Да, и мне холодно.", "Doctor: Stay at {home} and drink some tea.|Посидите дома и пейте чай."], { extra: ["eyes"] }),
      whichWord(["hand: hand foot", "nose: mouth nose", "tooth: tooth hair", "leg: hand leg", "eyes: eyes teeth", "knee: head knee"], say("Какая это часть тела?")),
    ],
  },
  {
    id: "a1-28", text: "At the store", title: say("В магазине"), cover: "store", tone: "violet",
    tasks: [
      dialogue(["Clerk: Hello! Can I {help} you?|Здравствуйте! Вам помочь?", "Maya: Yes, I'm looking {for} a sweater.|Да, я ищу свитер.", "Clerk: What {size} do you need?|Какой размер вам нужен?", "Maya: Medium. Can I {try} it on?|Средний. Можно примерить?", "Clerk: Of course. The fitting {room} is over there.|Конечно. Примерочная вон там."], { extra: ["price"] }),
      match([["It's too expensive.", say("Это слишком дорого.")], ["It's too small.", say("Это мало.")], ["It's on sale.", say("Это со скидкой.")], ["I'll take it.", say("Я это беру.")], ["Just looking, thanks.", say("Я просто смотрю, спасибо.")]]),
      sort([[say("одежда"), ["jacket", "shirt", "coat"]], [say("еда"), ["chicken", "salad", "meat"]], [say("для ванной"), ["soap", "towel", "toothbrush"]]]),
      write({ how: say("Друг пишет тебе из магазина. Ответь."), situation: "Hi! I'm at the store. What do we need?", points: [say("Какая еда нужна?"), say("Какие напитки?")], help: ["We need some …", "Can you buy …?", "bread, eggs, cheese, juice"], lines: 2, model: "Hi! We need some bread and six eggs. Can you buy some juice too? Thanks!" }),
    ],
  },
  {
    id: "a1-29", text: "What are you doing?", title: say("Что происходит сейчас"), cover: "running", tone: "violet",
    tasks: [
      rule({
        title: say("Сейчас или вообще"),
        text: say("По-русски в обоих случаях «читаю». *I'm reading* значит «прямо сейчас», *I read* «вообще, обычно». Для «сейчас» нужны обе части: *am, is* или *are* и глагол с *-ing*."),
      }),
      pictureGaps(["read: She is {reading} a book.|Она читает книгу.", "sleep: The baby is {sleeping}.|Малыш спит.", "dance: They are {dancing}.|Они танцуют.", "cook: He is {cooking} dinner.|Он готовит ужин."], { how: say("Что они делают?"), size: "sm", extra: ["driving"] }),
      sort([[say("сейчас: *I'm reading*"), ["now", "right now", "at the moment", "Look!"]], [say("обычно: *I read*"), ["every day", "usually", "on Mondays", "always"]]], { how: say("К какой форме подходят эти слова?") }),
      choose([
        ["Look! It …", "snows", "+is snowing"],
        ["I … coffee every morning.", "+drink", "am drinking"],
        ["Tom can't talk now. He … a shower.", "takes", "+is taking"],
        ["She … to work by bus every day.", "+goes", "is going"],
        ["What … right now?", "do you do", "+are you doing"],
      ], say("Какая форма верна?")),
    ],
  },
  {
    id: "a1-30", text: "Who, what, where?", title: say("Вопросительные слова"), cover: "why", tone: "green",
    tasks: [
      fill(["{Where} do you live? In Moscow.|Где ты живёшь? В Москве.", "{When} is your birthday? In July.|Когда у тебя день рождения? В июле.", "{Why} are you sad? I miss my dog.|Почему ты грустишь? Я скучаю по собаке.", "{Who} is that? It's my uncle.|Кто это? Это мой дядя.", "{How} do you go to work? By bike.|Как ты ездишь на работу? На велосипеде."], { how: say("Какой вопрос подходит к ответу?"), extra: ["What"] }),
      rule({
        title: say("Порядок слов в вопросе"),
        text: say("Сначала вопросительное слово, потом помощник, потом кто и только потом глагол."),
        table: { head: [say("вопрос"), say("помощник"), say("кто"), say("глагол")], rows: [["Where", "do", "you", "work?"], ["When", "does", "the bus", "leave?"], ["What", "is", "she", "doing?"]] },
      }),
      build(["Where does your brother work?|Где работает твой брат?", "What time do you get_up?|Во сколько ты встаёшь?", "Why are they late?|Почему они опаздывают?"]),
      choose([
        ["It's ten dollars.", "How many is it?", "+How much is it?", "What time is it?"],
        ["She's at the doctor's.", "+Where is she?", "Who is she?", "How old is she?"],
        ["Because I'm tired.", "When do you go home?", "Where is your home?", "+Why do you want to go home?"],
      ], say("Какой вопрос был перед этим ответом?"), "stacked"),
    ],
  },
  {
    id: "a1-31", text: "I can do this!", title: say("Что ты уже умеешь"), cover: "great", tone: "green",
    tasks: [
      read(
        [
          { kind: "chat", title: "Zoe", text: "Hi! Are you free on Saturday? There's a concert in the park at six." },
          { kind: "chat", title: "Mom", text: "I'm still at work. Can you buy some milk and eggs, please?" },
          { kind: "chat", title: "Sam", text: "I'm at the station, but I don't see you. Where are you?" },
        ],
        [[say("Кто-то тебя ждёт."), "C"], [say("Нужно зайти в магазин."), "B"], [say("Тебя зовут послушать музыку."), "A"]],
      ),
      choose([
        [say("Мне тридцать лет."), "I have thirty years.", "+I'm thirty.", "My thirty years."],
        [say("Мой брат врач."), "My brother doctor.", "My brother is doctor.", "+My brother is a doctor."],
        [say("Она живёт в Бостоне."), "+She lives in Boston.", "She live in Boston.", "She is live in Boston."],
        [say("На столе две книги."), "On the table two books.", "+There are two books on the table."],
        [say("Он не любит рыбу."), "He doesn't likes fish.", "He not like fish.", "+He doesn't like fish."],
      ], inEnglish, "stacked"),
      check([say("представиться и сказать, откуда я."), say("заказать еду и спросить, сколько это стоит."), say("спросить, как пройти и который час."), say("рассказать о семье, доме и своём дне.")]),
    ],
  },
]
