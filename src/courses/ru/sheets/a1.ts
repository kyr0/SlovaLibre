import {
  board, build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, pictureGaps, read, rule, say, sort, story, truth, whichWord, write,
  type Sheet,
} from "../../../exercises/sheet"

const pickForm = say("Which form is right?")
const inOrder = say("Put the conversation in order.")
const nameIt = say("Complete the sentences about the pictures.")
/** From greetings to a first message, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const a1Sheets: Sheet[] = [
  {
    id: "a1-01", text: "Привет!", title: say("Saying hello and goodbye"), cover: "утро", tone: "teal",
    tasks: [
      sort([[say("to a friend"), ["Привет!", "Пока!", "Как ты?", "Как дела?"]], [say("politely"), ["Здравствуйте!", "До свидания!", "Как вы?", "Извините!"]]], { how: say("Who do you say it to? Sort.") }),
      match([["Доброе утро!", say("It is 8 in the morning.")], ["Добрый день!", say("It is 2 in the afternoon.")], ["Добрый вечер!", say("It is 7 in the evening.")], ["До завтра!", say("You will meet tomorrow.")]], { how: say("When do you say it?") }),
      dialogue(["Аня: {Привет}, Макс! Как дела?|Hi, Max! How are things?", "Макс: Спасибо, {хорошо}. А у тебя?|Fine, thanks. And you?", "Аня: Тоже хорошо. Мне {пора}. Пока!|Fine too. I have to go. Bye!", "Макс: Пока! До {завтра}!|Bye! See you tomorrow!"], { extra: ["плохо"] }),
    ],
  },
  {
    id: "a1-02", text: "Как тебя зовут?", title: say("Introducing yourself"), cover: "имя", tone: "teal",
    tasks: [
      match([["Как тебя зовут?", say("What’s your name? (to a friend)")], ["Как вас зовут?", say("What’s your name? (politely)")], ["Очень приятно!", say("Nice to meet you!")], ["Меня зовут Анна.", say("My name is Anna.")]]),
      order(["Привет! Как тебя зовут?|Hi! What’s your name?", "Меня зовут Саша. А тебя?|My name is Sasha. And yours?", "А меня зовут Лена.|And my name is Lena.", "Очень приятно, Лена!|Nice to meet you, Lena!"], inOrder),
      build(["Как тебя зовут?", "Меня_зовут Иван.|My name is Ivan.", "Как вас зовут?"]),
      write({ how: say("Introduce yourself in two sentences."), help: ["Привет! Меня зовут …", "Я живу в …", "Очень приятно!"], lines: 2, model: "Привет! Меня зовут Штефан. Я живу в Берлине." }),
    ],
  },
  {
    id: "a1-03", text: "Кто это? Что это?", title: say("Who is that? What is that?"), cover: "собака", tone: "teal",
    tasks: [
      rule({ title: say("No word for “is”"), text: say("Russian leaves out am, is and are. *Кто* asks about people and animals, *что* about things."), examples: ["Кто это?", "Это мой брат.", "Что это?"] }),
      pictureGaps(["мама: Это {мама}.", "книга: Это {книга}.", "кот: Это {кот}.", "ключ: Это {ключ}."], { how: nameIt, size: "sm", extra: ["стол"] }),
      choose([["Это мой друг.", "+Кто это?", "Что это?"], ["Это мой телефон.", "Кто это?", "+Что это?"], ["Это собака.", "+Кто это?", "Что это?"], ["Это письмо.", "Кто это?", "+Что это?"]], say("Which question fits the answer?")),
    ],
  },
  {
    id: "a1-04", text: "Он, она, оно", title: say("Three genders"), cover: "окно", tone: "violet",
    tasks: [
      rule({
        title: say("The last letter tells the gender"),
        text: say("A consonant or *й* means *он, а* or *я* means *она, о* or *е* means *оно*. Words with *ь* must be learned."),
        table: { head: ["он", "она", "оно"], rows: [["дом", "мама", "окно"], ["чай", "семья", "море"]] },
      }),
      sort([["он", ["стол", "город", "суп", "музей"]], ["она", ["книга", "рыба", "школа", "неделя"]], ["оно", ["молоко", "яблоко", "утро", "время"]]], { how: say("Sort the nouns. One of them is an exception.") }),
      fill(["Где книга? {Она} здесь.|Where is the book? It is here.", "Где телефон? {Он} там.|Where is the phone? It is there.", "Где молоко? {Оно} дома.|Where is the milk? It is at home.", "Где Анна? {Она} на работе.|Where is Anna? She is at work."], { how: say("Replace the noun: *он, она* or *оно*?") }),
    ],
  },
  {
    id: "a1-05", text: "Мой, моя, моё, мои", title: say("My and your"), cover: "ключ", tone: "violet",
    tasks: [
      paradigm([nothing, "он", "она", "оно", say("plural")], [["я", "{!мой} дом", "{моя} мама", "{моё} окно", "{мои} дети"], ["ты", "{твой} дом", "{твоя} мама", "{твоё} окно", "{твои} дети"]]),
      fill(["Это {моя} сестра.|This is my sister.", "Где {мой} телефон?", "Это {твоё} яблоко?|Is this your apple?", "Вот {мои} ключи.|Here are my keys."], { extra: ["твой"] }),
      build(["Это твоя машина?", "Моя сестра здесь.", "Где твой брат?"]),
    ],
  },
  {
    id: "a1-06", text: "Моя семья", title: say("My family"), cover: "семья", tone: "rose",
    tasks: [
      read([{ kind: "forum", title: "Лена", text: "Это моя семья. Мой папа – врач. Моя мама работает в школе. Мой брат Иван – студент. Ещё у нас есть кот. Его зовут Барсик." }], [], say("Read what Lena writes.")),
      truth([[say("Lena’s father is a doctor."), true], [say("Her mother works in a shop."), false], [say("Ivan is a student."), true], [say("They have a dog."), false]]),
      match([["мама", "папа"], ["брат", "сестра"], ["муж", "жена"], ["сын", "дочь"], ["бабушка", "дедушка"]], { how: say("Who belongs together?"), variant: "across" }),
      write({ how: say("Write about your family."), help: ["Это моя семья.", "Мой папа …", "У меня есть брат / сестра."], lines: 3, model: "Это моя семья. Моя мама – врач. У меня есть сестра. Её зовут Нина." }),
    ],
  },
  {
    id: "a1-07", text: "Числа", title: say("Numbers from 0 to 20"), cover: "телефон", tone: "rose",
    tasks: [
      match([["три", say("3")], ["семь", say("7")], ["девять", say("9")], ["двенадцать", say("12")], ["девятнадцать", say("19")], ["двадцать", say("20")]], { how: say("Connect word and number."), extra: [say("13")] }),
      story("один, {два}, три, {четыре}, пять, шесть, {семь}, восемь, {девять}, десять", { how: say("Which numbers are missing?") }),
      choose([["два + три", "четыре", "+пять", "шесть"], ["десять − один", "восемь", "+девять", "семь"], ["шесть + шесть", "+двенадцать", "одиннадцать", "десять"], ["двадцать − пять", "четырнадцать", "+пятнадцать", "шестнадцать"]], say("Do the sums.")),
      forms(["11 – {одиннадцать}", "14 – {четырнадцать}", "16 – {шестнадцать}", "18 – {восемнадцать}"], { how: say("Which word is it?") }),
    ],
  },
  {
    id: "a1-08", text: "Сколько стоит?", title: say("Prices"), cover: "деньги", tone: "rose",
    tasks: [
      rule({
        title: say("*Рубль, рубля, рублей*"),
        text: say("The form depends on the number: after 1, after 2 to 4, and after 5 or more."),
        table: { head: ["1", "2, 3, 4", "5 – 20"], rows: [["рубль", "рубля", "рублей"], ["час", "часа", "часов"]] },
      }),
      fill(["Один {рубль}.|One ruble.", "Три {рубля}.|Three rubles.", "Десять {рублей}.|Ten rubles.", "Сейчас два {часа}.|It is two o’clock now."], { how: say("Which form fits the number?"), extra: ["часов"] }),
      dialogue(["Том: Сколько {стоит} кофе?|How much is the coffee?", "Анна: Сто {рублей}.|A hundred rubles.", "Том: Хорошо. Можно {картой}?|Good. Can I pay by card?", "Анна: Да, {конечно}!|Yes, of course!"], { extra: ["дорого"] }),
    ],
  },
  {
    id: "a1-09", text: "Который час?", title: say("Telling the time"), cover: "часы", tone: "blue",
    tasks: [
      match([["пять часов", say("5:00")], ["два часа", say("2:00")], ["семь тридцать", say("7:30")], ["пять пятнадцать", say("5:15")], ["полдень", say("12:00")]], { how: say("Connect the times."), extra: [say("5:50")] }),
      fill(["Который сейчас {час}?", "Сейчас восемь {часов}.", "Сейчас три {часа}.", "Обед в двенадцать {часов}."], { how: say("*Час, часа* or *часов*?") }),
      order(["Утром я пью кофе.", "В девять часов я на работе.|At nine I am at work.", "В час у нас обед.|We have lunch at one.", "Вечером я дома.", "Ночью я сплю."], say("Put the day in order, from morning to night.")),
    ],
  },
  {
    id: "a1-10", text: "Дни недели", title: say("The days of the week"), cover: "утро", tone: "blue",
    tasks: [
      order(["понедельник|Monday", "вторник|Tuesday", "среда|Wednesday", "четверг|Thursday", "пятница|Friday", "суббота|Saturday", "воскресенье|Sunday"], say("Put the days in order. Start with Monday.")),
      choose([["Сегодня среда. Завтра …", "вторник", "+четверг", "пятница"], ["Сегодня пятница. Вчера был …", "+четверг", "вторник", "понедельник"], ["Сегодня воскресенье. Завтра …", "суббота", "+понедельник", "среда"]], say("Which day is it?")),
      fill(["В {пятницу} я иду в кино.|On Friday I am going to the movies.", "В {субботу} мы дома.|On Saturday we are at home.", "Во {вторник} я работаю.|On Tuesday I work.", "В {среду} у меня урок.|On Wednesday I have a lesson."], { how: say("On which day? A final *а* becomes *у*.") }),
    ],
  },
  {
    id: "a1-11", text: "Откуда вы?", title: say("Countries and languages"), cover: "город", tone: "blue",
    tasks: [
      paradigm([say("country"), say("I am from …"), say("I speak …")], [["Германия", "из {!Германии}", "{по-немецки}"], ["Россия", "из {России}", "{по-русски}"], ["Англия", "из {Англии}", "{по-английски}"], ["Франция", "из {Франции}", "{по-французски}"]]),
      dialogue(["Иван: {Откуда} вы?|Where are you from?", "Анна: Я {из} Австрии, из Вены.|I am from Austria, from Vienna.", "Иван: Вы {говорите} по-русски?|Do you speak Russian?", "Анна: Да, {немного}.|Yes, a little."], { extra: ["куда"] }),
      build(["Я из_Германии.", "Вы говорите по-русски?", "Я говорю по-немецки."]),
    ],
  },
  {
    id: "a1-12", text: "Где ты?", title: say("Where are you?"), cover: "кафе", tone: "green",
    tasks: [
      rule({ title: say("*В* or *на*, and an *е* at the end"), text: say("*Где* asks for a place. After *в* (in) and *на* (on, at) most nouns end in *е*: *город, в городе*. *Кафе* and *метро* never change."), examples: ["Он в кафе.", "Я живу в Берлине.|I live in Berlin."] }),
      forms(["парк – в {!парке}", "школа – в {школе}", "работа – на {работе}", "улица – на {улице}", "музей – в {музее}", "магазин – в {магазине}"], { how: say("Where? Write the form with *е*.") }),
      pictureGaps(["кафе: Мы в {кафе}.", "метро: Я в {метро}.", "школа: Дети в {школе}.", "поезд: Папа в {поезде}."], { how: say("Where are they?"), size: "sm", extra: ["доме"] }),
    ],
  },
  {
    id: "a1-13", text: "Куда ты идёшь?", title: say("Where are you going?"), cover: "автобус", tone: "green",
    tasks: [
      rule({ title: say("Walk or ride"), text: say("*Идти* means going on foot, *ехать* by car, bus or train."), table: { head: [nothing, "идти", "ехать"], rows: [["я", "иду", "еду"], ["ты", "идёшь", "едешь"], ["мы", "идём", "едем"]] } }),
      sort([[say("*Где*? Where?"), ["дома", "в парке", "в школе", "там"]], [say("*Куда*? Where to?"), ["домой", "в парк", "в школу", "туда"]]], { how: say("A place or a direction?") }),
      choose([["Я … домой пешком.", "+иду", "еду"], ["Мы … на поезде.", "идём", "+едем"], ["Куда ты …?", "+идёшь", "иду"], ["Я … на автобусе.", "иду", "+еду"]], pickForm),
      build(["Куда ты идёшь?", "Я иду домой.", "Мы едем в_Москву.|We are going to Moscow."]),
    ],
  },
  {
    id: "a1-14", text: "Направо, налево", title: say("Finding the way"), cover: "вокзал", tone: "green",
    tasks: [
      match([["направо", say("to the right →")], ["налево", say("← to the left")], ["прямо", say("↑ straight ahead")], ["рядом", say("nearby")], ["далеко", say("far away")]]),
      dialogue(["Том: {Извините}, где метро?|Excuse me, where is the metro?", "Анна: Идите {прямо}, потом направо.|Go straight ahead, then right.", "Том: Это {далеко}?|Is it far?", "Анна: Нет, это {рядом}. Пять минут.|No, it is nearby. Five minutes."], { extra: ["вкусно"] }),
      whichWord(["вокзал: вокзал аэропорт", "аптека: школа аптека", "отель: отель магазин", "музей: кафе музей", "мост: мост парк", "туалет: выход туалет"], say("What do you see in town?")),
    ],
  },
  {
    id: "a1-15", text: "В кафе", title: say("In the café"), cover: "кофе", tone: "orange",
    tasks: [
      order(["Здравствуйте! Что вы хотите?|Hello! What would you like?", "Кофе с молоком, пожалуйста.", "Хорошо. Это всё?|Good. Is that everything?", "Нет, ещё торт. Сколько это стоит?|No, a cake too. How much is it?", "Триста рублей.|Three hundred rubles."], inOrder),
      fill(["Чай {без} сахара, пожалуйста.", "Кофе {с} молоком, пожалуйста.", "{Счёт}, пожалуйста.", "Можно {воды}?"], { extra: ["на"] }),
      whichWord(["чай: чай суп", "торт: хлеб торт", "салат: салат сыр", "сок: вода сок", "суп: суп рыба", "сыр: сыр мясо"], say("What is on the table?")),
    ],
  },
  {
    id: "a1-16", text: "Я хочу воду", title: say("Ordering: *а* becomes *у*"), cover: "вода", tone: "orange",
    tasks: [
      rule({ title: say("The object"), text: say("What do you want, eat, drink? Only words in *а* and *я* change, to *у* and *ю*. Things in a consonant or *о* stay the same."), examples: ["Я пью воду.|I drink water.", "Я пью чай."] }),
      forms(["вода – {!воду}", "рыба – {рыбу}", "книга – {книгу}", "суп – {суп}", "пицца – {пиццу}", "молоко – {молоко}"], { how: say("I want … Write the form.") }),
      choose([["Я хочу …", "+рыбу", "рыба"], ["Она ест …", "салату", "+салат"], ["Мы пьём …", "+воду", "вода"], ["Ты любишь …?", "музыка", "+музыку"]], pickForm),
      build(["Я хочу воду.|I want water.", "Она ест салат.", "Вы хотите чай?"]),
    ],
  },
  {
    id: "a1-17", text: "Что ты делаешь?", title: say("Verbs like *работать*"), cover: "книга", tone: "orange",
    tasks: [
      paradigm([nothing, say("to work"), say("to read")], [["я", "{!работаю}", "{читаю}"], ["ты", "{работаешь}", "{читаешь}"], ["он, она", "{работает}", "{читает}"], ["мы", "{работаем}", "{читаем}"], ["вы", "{работаете}", "{читаете}"], ["они", "{работают}", "{читают}"]]),
      fill(["Я {слушаю} музыку.|I listen to music.", "Ты {знаешь}, кто это?", "Мама {читает} книгу.|Mom is reading a book.", "Они {играют} в футбол.|They play soccer."], { extra: ["читаю"] }),
      choose([["Что ты …?", "делаю", "+делаешь", "делает"], ["Мы … в школе.", "+работаем", "работает", "работаю"], ["Вы меня …?", "понимаю", "понимаешь", "+понимаете"]], pickForm),
    ],
  },
  {
    id: "a1-18", text: "Я говорю по-русски", title: say("Verbs like *говорить*"), cover: "эхо", tone: "orange",
    tasks: [
      paradigm([nothing, say("to speak"), say("to love, to like")], [["я", "{!говорю}", "{люблю}"], ["ты", "{говоришь}", "{любишь}"], ["он, она", "{говорит}", "{любит}"], ["мы", "{говорим}", "{любим}"], ["вы", "{говорите}", "{любите}"], ["они", "{говорят}", "{любят}"]]),
      fill(["Вы {говорите} по-русски?", "Я {люблю} кофе.", "Он {говорит} по-немецки.|He speaks German.", "Ты {любишь} музыку?|Do you like music?"], { extra: ["любит"] }),
      write({ how: say("What do you like? What do you not like?"), help: ["Я люблю …", "Я не люблю …", "кофе, музыку, футбол, рыбу, книги"], lines: 3, model: "Я люблю музыку и кофе. Я не люблю рыбу." }),
    ],
  },
  {
    id: "a1-19", text: "У меня есть…", title: say("I have, I don’t have"), cover: "ключ", tone: "red",
    tasks: [
      rule({ title: say("“With me there is”"), text: say("Russian says: *у меня есть*, with me there is. *У меня нет* means I don’t have. The thing you lack changes: *брат*, but *нет брата*."), examples: ["У меня есть сестра.", "У меня нет брата.|I don’t have a brother."] }),
      paradigm([say("who"), say("has")], [["я", "у {!меня} есть"], ["ты", "у {тебя} есть"], ["он", "у {него} есть"], ["она", "у {неё} есть"], ["мы", "у {нас} есть"], ["вы", "у {вас} есть"]]),
      build(["У_тебя есть брат?", "У_меня есть время.", "У_вас есть деньги?"]),
      fill(["У меня {есть} кот.|I have a cat.", "У меня {нет} времени.|I have no time.", "У нас есть {молоко}?"], { extra: ["да"] }),
    ],
  },
  {
    id: "a1-20", text: "Еда и напитки", title: say("Food and drinks"), cover: "еда", tone: "red",
    tasks: [
      board(say("What can you drink? Cross it out."), ["вода", "чай", "сок", "молоко"], ["хлеб", "сыр", "рыба", "торт", "яблоко", "мясо", "лимон", "картошка"]),
      sort([[say("breakfast"), ["каша", "яйца", "кофе", "хлеб"]], [say("fruit and vegetables"), ["яблоко", "огурцы", "лимон", "морковь"]]]),
      fill(["Я не ем {мясо}.", "Хочешь {яблоко}?", "Это сахар или {соль}?", "Очень {вкусно}!"], { extra: ["далеко"] }),
    ],
  },
  {
    id: "a1-21", text: "Моя квартира", title: say("My apartment"), cover: "дом", tone: "red",
    tasks: [
      match([["кухня", say("Here you cook.")], ["ванная", say("Here you take a shower.")], ["спальня", say("Here you sleep.")], ["балкон", say("Here you see the street.")]], { how: say("Which part of the apartment is it?") }),
      pictureGaps(["ванна: Это {ванна}.", "диван: Это {диван}.", "лампа: Это {лампа}.", "зеркало: Это {зеркало}."], { how: nameIt, size: "sm", extra: ["стол"] }),
      story("У меня новая {квартира}. Кухня большая, а комната {маленькая}. На {столе} стоит лампа. Мой кот спит на {диване}. Мне очень {нравится}!", { extra: ["дома"] }),
      truth([["Квартира новая.|The apartment is new.", true], ["Кухня маленькая.|The kitchen is small.", false], ["Кот спит на диване.|The cat sleeps on the sofa.", true]]),
    ],
  },
  {
    id: "a1-22", text: "Мой день", title: say("My day"), cover: "завтрак", tone: "red",
    tasks: [
      read([{ kind: "mail", title: "Привет из Москвы!", text: "Привет, Том! Я встаю в семь часов. Утром я пью кофе и читаю. В девять я еду на работу на метро. Вечером я гуляю в парке. А ты? Маша" }], [], say("Read Masha’s mail.")),
      choose([[say("When does Masha get up?"), "в шесть", "+в семь", "в девять"], [say("How does she get to work?"), "+на метро", "пешком", "на машине"], [say("Where is she in the evening?"), "дома", "в кафе", "+в парке"]]),
      fill(["{Утром} я пью кофе.", "{Днём} я работаю.|In the daytime I work.", "{Вечером} я дома.", "{Ночью} я сплю."], { how: say("When? Complete.") }),
      write({ how: say("Answer Masha: what do you do in the morning and in the evening?"), help: ["Я встаю в …", "Утром я …", "Вечером я …"], lines: 3, model: "Привет, Маша! Я встаю в восемь. Утром я пью чай. Вечером я слушаю музыку." }),
    ],
  },
  {
    id: "a1-23", text: "Какая погода?", title: say("Weather and seasons"), cover: "дождь", tone: "teal",
    tasks: [
      match([[{ show: "зима" }, "холодно"], [{ show: "дождь" }, "идёт дождь"], [{ show: "солнечно" }, "солнечно"], [{ show: "ветер" }, "ветер"]], { how: say("What is the weather like?") }),
      match([["зима", say("winter")], ["весна", say("spring")], ["лето", say("summer")], ["осень", say("autumn")]], { how: say("Connect the seasons."), variant: "across" }),
      fill(["Зимой {холодно}.|It is cold in winter.", "Летом {жарко}.|It is hot in summer.", "Сегодня идёт {дождь}.|It is raining today.", "Где мой {зонт}?|Where is my umbrella?"], { extra: ["сыр"] }),
    ],
  },
  {
    id: "a1-24", text: "Какой? Какая? Какое?", title: say("Colors and adjectives"), cover: "мяч", tone: "teal",
    tasks: [
      rule({ title: say("The adjective follows the noun"), text: say("*он*: -*ый, -ий* or -*ой, она*: -*ая, оно*: -*ое*, plural: -*ые* or -*ие*."), table: { head: ["он", "она", "оно", say("plural")], rows: [["новый дом", "новая книга", "новое окно", "новые часы"]] } }),
      fill(["{красный} шар|a red balloon", "{красная} машина|a red car", "{красное} яблоко|a red apple", "{красные} розы|red roses"], { how: say("Red, but in which form?") }),
      choose([["… город", "+большой", "большая", "большое"], ["… погода", "хороший", "+хорошая", "хорошее"], ["… молоко", "холодный", "холодная", "+холодное"], ["… друзья", "старый", "старая", "+старые"]], pickForm),
      match([["белый", say("white")], ["чёрный", say("black")], ["синий", say("blue")], ["зелёный", say("green")], ["жёлтый", say("yellow")]], { how: say("Connect the colors.") }),
    ],
  },
  {
    id: "a1-25", text: "Как ты себя чувствуешь?", title: say("Feelings and health"), cover: "врач", tone: "teal",
    tasks: [
      match([[{ show: "холодно" }, "Мне холодно."], [{ show: "жарко" }, "Мне жарко."], [{ show: "спать" }, "Я хочу спать."], [{ show: "насморк" }, "У меня насморк."]], { how: say("How do they feel?") }),
      dialogue(["Врач: Что у вас {болит}?|Where does it hurt?", "Том: У меня болит {голова}.", "Врач: А {температура} есть?|Do you have a temperature?", "Том: Да, и мне {холодно}.|Yes, and I am cold."], { extra: ["книга"] }),
      whichWord(["рука: рука нога", "ухо: нос ухо", "зуб: зуб язык", "нога: нога ухо", "нос: рука нос", "палец: палец зуб"], say("Which part of the body is it?")),
    ],
  },
  {
    id: "a1-26", text: "В магазине", title: say("Shopping"), cover: "магазин", tone: "violet",
    tasks: [
      dialogue(["Анна: У вас {есть} свежий хлеб?|Do you have fresh bread?", "Продавец: Да. Что {ещё}?|Yes. What else?", "Анна: Дайте, {пожалуйста}, сыр.|Give me some cheese, please.", "Продавец: Пакет {нужен}?|Do you need a bag?", "Анна: Нет, {спасибо}.|No, thanks."], { extra: ["никогда"] }),
      sort([[say("clothes"), ["куртка", "юбка", "шапка", "рубашка"]], [say("food"), ["хлеб", "сыр", "мясо", "картошка"]]]),
      match([["Это дорого.", say("It is expensive.")], ["Это дёшево.", say("It is cheap.")], ["Где касса?", say("Where is the checkout?")], ["Можно примерить?", say("Can I try it on?")]]),
    ],
  },
  {
    id: "a1-27", text: "Вчера, сегодня, завтра", title: say("Yesterday, today, tomorrow"), cover: "часы", tone: "violet",
    tasks: [
      rule({ title: say("The past shows the gender"), text: say("*он*: -*л, она*: -*ла, оно*: -*ло, они*: -*ли*. A woman says *я была*, a man *я был*."), examples: ["Он был дома.", "Она была здесь."] }),
      paradigm([say("today"), "он", "она", "они"], [["читает", "{!читал}", "{читала}", "{читали}"], ["работает", "{работал}", "{работала}", "{работали}"]]),
      fill(["Вчера мы {были} дома.", "Сегодня я {работаю}.|Today I am working.", "Завтра я {буду} дома.", "Всё {будет} хорошо."], { extra: ["был"] }),
      sort([["вчера", ["была", "читал", "работали"]], ["сегодня", ["читаю", "работаем", "живёт"]], ["завтра", ["буду", "куплю", "будет"]]], { how: say("When is it?") }),
    ],
  },
  {
    id: "a1-28", text: "Вопросы", title: say("Question words"), cover: "эхо", tone: "violet",
    tasks: [
      match([["кто", say("who")], ["что", say("what")], ["где", say("where")], ["куда", say("where to")], ["когда", say("when")], ["почему", say("why")]]),
      fill(["{Где} ты живёшь? В Берлине.|Where do you live? In Berlin.", "{Сколько} это стоит? Сто рублей.|How much is it? A hundred rubles.", "{Когда} завтрак? В восемь.|When is breakfast? At eight.", "{Почему} ты дома? Я устал.|Why are you at home? I am tired.", "{Как} тебя зовут? Саша.|What’s your name? Sasha."], { how: say("Which question word fits?"), extra: ["кто"] }),
      build(["Где ты живёшь?|Where do you live?", "Сколько это стоит?", "Что ты делаешь?"]),
    ],
  },
  {
    id: "a1-29", text: "Один – много", title: say("The plural"), cover: "звезда", tone: "green",
    tasks: [
      rule({ title: say("*Ы, и* or *а*"), text: say("*он* and *она* words take *ы*, after *г, к, х, ж, ч, ш, щ* and for soft endings *и*. Most *оно* words take *а*."), table: { head: ["-ы", "-и", "-а"], rows: [["стол – столы", "книга – книги", "окно – окна"]] } }),
      forms(["звезда – {!звёзды}", "кот – {коты}", "машина – {машины}", "ключ – {ключи}", "собака – {собаки}", "письмо – {письма}"], { how: say("One and many. Write the plural.") }),
      match([["друг", "друзья"], ["брат", "братья"], ["ребёнок", "дети"], ["человек", "люди"]], { how: say("These are irregular. Connect them."), variant: "across" }),
      choose([["два …", "+кота", "коты"], ["Это мои …", "ключ", "+ключи"], ["Где мои …?", "+очки", "очко"]], pickForm),
    ],
  },
  {
    id: "a1-30", text: "Сообщение", title: say("Chatting with a friend"), cover: "письмо", tone: "green",
    tasks: [
      read(
        [
          { kind: "chat", title: "Маша", text: "Привет! Ты завтра свободен? Идём в кино!" },
          { kind: "chat", title: "Мама", text: "Купи, пожалуйста, хлеб и молоко." },
          { kind: "chat", title: "Макс", text: "Я на вокзале. Поезд в шесть. А где ты?" },
        ],
        [[say("Someone is waiting at the station."), "C"], [say("Someone needs something from the shop."), "B"], [say("Someone wants to do something with you."), "A"]],
      ),
      match([["Идём в кино!", "Отлично! Когда?"], ["Купи хлеб!", "Хорошо, мама."], ["Где ты?", "Я уже еду."], ["Спасибо!", "Пожалуйста!"]], { how: say("Which reply fits?") }),
      write({ how: say("Answer Masha."), situation: "Привет! Ты завтра свободен? Идём в кино!", points: [say("Do you have time?"), say("When do you meet?")], help: ["Да, я свободен / свободна.", "Извини, завтра я работаю.", "Давай в семь часов."], lines: 3, model: "Привет, Маша! Да, завтра я свободен. Давай в семь часов. До завтра!" }),
    ],
  },
  {
    id: "a1-31", text: "Я это знаю!", title: say("What you can do now"), cover: "звезда", tone: "green",
    tasks: [
      choose([["Меня … Анна.", "+зовут", "зовёт", "звать"], ["Я живу в …", "Москва", "+Москве", "Москву"], ["Это … сестра.", "мой", "+моя", "моё"], ["Я хочу …", "вода", "+воду", "воде"], ["Они … по-русски.", "говорю", "говорит", "+говорят"], ["Вчера она … дома.", "был", "+была", "было"]], pickForm),
      fill(["Извините, {где} туалет?", "У меня {есть} сестра.", "Сколько это {стоит}?", "Я не {понимаю}."], { extra: ["куда"] }),
      check([say("introduce myself and say where I am from."), say("order something and ask for the price."), say("ask for the way and the time."), say("talk about my day and my family.")]),
    ],
  },
]
