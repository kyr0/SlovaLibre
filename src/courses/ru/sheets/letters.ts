import {
  board, build, check, choose, draw, fill, firstLetter, forms, hunt, match, matchPictures, order, pictureGaps, read, rule, say, sort, story, truth, whichWord, write,
  type Sheet, tracing,
} from "../../../exercises/sheet"
import { strokes } from "./strokes"

const trace = tracing(strokes)

const syllables = say("Build the words from the syllables.")
/** The alphabet in small steps: first the letters that German and English share, then the misleading ones, then the new ones. */
export const letterSheets: Sheet[] = [
  {
    id: "abc-01", title: say("Old friends: *А К М О Т*"), cover: "мама", tone: "orange",
    tasks: [
      rule({
        title: say("You know these five"),
        text: say("*А, К, М, О* and *Т* look as in English and sound almost the same."),
        examples: ["мама", "кот"],
      }),
      trace(["А а", "К к", "М м", "О о", "Т т", "кот"]),
      firstLetter(["мама: К М Т", "кот: К О Т", "торт: М Т К", "окно: А О М", "арбуз: А К О", "молоко: О М Т"]),
    ],
  },
  {
    id: "abc-02", title: say("False friends: *В Н Р С*"), cover: "нос", tone: "orange",
    tasks: [
      match([["В", say("v as in “vase”")], ["Н", say("n as in “nose”")], ["Р", say("a rolled r")], ["С", say("s as in “sun”")]], {
        how: say("They look familiar but sound different. Connect letter and sound."),
        extra: [say("h as in “house”")],
      }),
      trace(["В в", "Н н", "Р р", "С с", "нос", "сок"]),
      firstLetter(["вода: В С Н", "нос: Р Н В", "рука: Р С Н", "сок: В С Р", "ночь: С Н Р", "роза: Р В С"]),
    ],
  },
  {
    id: "abc-03", title: say("Tricky ones: *Е Ё У Х*"), cover: "ухо", tone: "orange",
    tasks: [
      trace(["Е е", "Ё ё", "У у", "Х х", "ухо", "муха"]),
      truth([
        [say("*Х* sounds like ch in Scottish “loch”."), true],
        [say("*У* sounds like y in “yes”."), false],
        [say("*Ё* is always stressed."), true],
        [say("*Е* at the start of a word sounds like “ye”."), true],
        [say("*Х* sounds like x in “taxi”."), false],
      ]),
      pictureGaps(["{у}хо", "м{у}ха", "{ё}ж", "{х}леб", "{е}да", "м{ё}д"], { extra: ["о"] }),
    ],
  },
  {
    id: "abc-04", title: say("You can read already"), cover: "метро", tone: "orange",
    tasks: [
      matchPictures(["кот", "мост", "нос", "торт", "рука"]),
      pictureGaps(["{ма}{ма}", "{ру}{ка}", "{му}{ха}", "{мет}{ро}"], { how: syllables, size: "sm" }),
      choose([
        ["метро", say("+underground"), say("metre"), say("butcher")],
        ["ресторан", say("+restaurant"), say("rest"), say("race")],
        ["касса", say("+checkout"), say("case"), say("cat")],
        ["театр", say("+theatre"), say("tea"), say("heart")],
      ], say("What does the word mean?")),
    ],
  },
  {
    id: "abc-05", title: say("From maths class: *Г Д Л П Ф*"), cover: "дом", tone: "rose",
    tasks: [
      rule({
        title: say("Greek relatives"),
        text: say("*Г, Д, Л, П* and *Ф* come from Greek: gamma Γ, delta Δ, lambda Λ, pi Π and phi Φ. They sound like g, d, l, p and f."),
      }),
      trace(["Г г", "Д д", "Л л", "П п", "Ф ф", "дом"]),
      pictureGaps(["{д}ом", "{л}ук", "{п}арк", "{г}ород", "{ф}лаг", "{л}ампа"], { extra: ["т"] }),
    ],
  },
  {
    id: "abc-06", title: say("Easy to mix up: *Б З И Й*"), cover: "бык", tone: "rose",
    tasks: [
      trace(["Б б", "З з", "И и", "Й й", "зима", "чай"]),
      firstLetter(["бык: В Б З", "звезда: Э З Б", "игра: И Н Й", "билет: Б В И", "зонт: Б З Э", "бабушка: В З Б"]),
      hunt("И", "НЙПЛ"),
    ],
  },
  {
    id: "abc-07", title: say("Two sounds in one letter: *Е Ё Ю Я*"), cover: "яблоко", tone: "rose",
    tasks: [
      rule({
        title: say("A small j in front"),
        text: say("Four vowels have a partner with the sound y as in “yes” in front: *а* and *я* (“ya”). After a consonant you hear no y. There the partner makes the consonant soft."),
      }),
      match([["А а", "Я я"], ["О о", "Ё ё"], ["У у", "Ю ю"], ["Э э", "Е е"]], { how: say("Connect each vowel with its partner."), variant: "across" }),
      trace(["Э э", "Ю ю", "Я я", "юбка", "язык", "ёж"]),
      firstLetter(["яблоко: А Я Э", "юбка: У Ю Я", "экран: Е Э З", "ёж: О Е Ё", "язык: Я А Ю", "ель: Э Е Ё"]),
    ],
  },
  {
    id: "abc-08", title: say("It hisses: *Ж Ч Ш Щ*"), cover: "жук", tone: "rose",
    tasks: [
      match([["Ж", say("s as in “pleasure”")], ["Ч", say("ch as in “cheese”")], ["Ш", say("sh as in “shop”")], ["Щ", say("a long, soft sh")]], {
        how: say("Connect letter and sound."),
      }),
      trace(["Ж ж", "Ч ч", "Ш ш", "Щ щ", "жук", "шар"]),
      firstLetter(["жук: Ж Ш К", "шар: Щ Ш Ч", "щётка: Щ Ч Ж", "часы: Ц Ч Ш", "школа: Ж Ш К", "жираф: Ш Г Ж"]),
    ],
  },
  {
    id: "abc-09", title: say("The last four: *Ц Ъ Ы Ь*"), cover: "цирк", tone: "rose",
    tasks: [
      truth([
        [say("*Ц* sounds like ts in “cats”."), true],
        [say("*Ь* has a sound of its own."), false],
        [say("No Russian word starts with *ь* or *ъ*."), true],
        [say("*Ы* is an i with the tongue far back."), true],
      ]),
      trace(["Ц ц", "Ъ ъ", "Ы ы", "Ь ь", "сыр", "соль"]),
      pictureGaps(["{ц}ирк", "м{ы}ло", "сол{ь}", "под{ъ}езд", "огуре{ц}", "м{ы}шь"], { extra: ["и"] }),
    ],
  },
  {
    id: "abc-10", title: say("Capital and small"), cover: "книга", tone: "violet",
    tasks: [
      match([["А", "а"], ["Б", "б"], ["Е", "е"], ["Р", "р"], ["У", "у"], ["Ф", "ф"]], { how: say("Connect the capital letter with the small one."), variant: "across" }),
      forms(["Г – {г}", "Д – {д}", "Ж – {ж}", "Й – {й}", "Л – {л}", "Т – {т}", "Щ – {щ}", "Ю – {ю}", "Я – {я}"], { how: say("Write the small letter."), columns: 3, exact: true }),
      choose([
        [say("a city"), "+Москва", "москва"],
        [say("a tomcat"), "Кот", "+кот"],
        [say("a name"), "+Анна", "анна"],
        [say("a house"), "Дом", "+дом"],
      ], say("Names have a capital letter, all other nouns a small one. What is right inside a sentence?")),
    ],
  },
  {
    id: "abc-11", title: say("From *А* to *Я*"), cover: "школа", tone: "violet",
    tasks: [
      story("А Б {В} Г Д {Е} Ё Ж {З} И Й {К} Л М {Н} О П {Р} С Т {У} Ф Х {Ц} Ч Ш {Щ} Ъ Ы {Ь} Э {Ю} Я", { how: say("Complete the alphabet."), size: "end" }),
      order(["арбуз", "вода", "дом", "кот", "нос", "яблоко"], say("Put the words in alphabetical order.")),
      choose([
        [say("after *К*"), "+Л", "М", "И"],
        [say("after *П*"), "О", "+Р", "С"],
        [say("before *Б*"), "+А", "В", "Г"],
        [say("before *Я*"), "Э", "+Ю", "Ь"],
      ], say("Which letter comes before or after it?")),
    ],
  },
  {
    id: "abc-12", title: say("Vowels and consonants"), cover: "молоко", tone: "violet",
    tasks: [
      sort([[say("vowels"), ["А", "Е", "И", "О", "Ы", "Я"]], [say("consonants"), ["Б", "Ж", "К", "Р", "Х", "Щ"]]], { how: say("Sort the letters.") }),
      pictureGaps(["м{о}л{о}к{о}", "к{и}т", "с{у}п", "с{ы}р", "ш{а}пк{а}", "м{я}ч"], { how: say("Only the vowels are missing.") }),
      truth([
        [say("The Russian alphabet has 33 letters."), true],
        [say("Ten of them are vowels."), true],
        [say("*Й* is a vowel."), false],
      ]),
    ],
  },
  {
    id: "abc-13", title: say("Letter hunt"), cover: "лампа", tone: "violet",
    tasks: [
      hunt("Ж", "ХКЯ"),
      hunt("Я", "РАЛ", 5),
      board(say("Mark everything that starts with *К* with a cross."), ["кот", "книга", "кит", "ключ"], ["жук", "хлеб", "дом", "гитара", "рыба", "часы", "гриб", "лук"]),
    ],
  },
  {
    id: "abc-14", title: say("Lookalikes"), cover: "щенок", tone: "violet",
    tasks: [
      whichWord(["щенок: шенок щенок", "лимон: пимон лимон", "бык: бык вык", "мышь: мьшь мышь", "музей: музей муэей", "чай: чаи чай"], say("Which spelling is right?")),
      hunt("Ш", "ЩЦИ"),
      hunt("З", "ЭВС", 5),
    ],
  },
  {
    id: "abc-15", title: say("Syllable by syllable"), cover: "собака", tone: "blue",
    tasks: [
      pictureGaps(["{мо}{ло}{ко}", "{со}{ба}{ка}", "{те}{ле}{фон}", "{ма}{ши}{на}", "{ли}{мон}", "{шко}{ла}"], { how: syllables, size: "sm" }),
      rule({ title: say("Counting syllables"), text: say("A Russian word has as many syllables as vowels.") }),
      choose([["кот", "+1", "2", "3"], ["книга", "1", "+2", "3"], ["бабушка", "2", "+3", "4"], ["автобус", "2", "+3", "4"], ["телевизор", "3", "+4", "5"]], say("How many syllables does the word have?")),
    ],
  },
  {
    id: "abc-16", title: say("Words you know"), cover: "такси", tone: "blue",
    tasks: [
      match([["спорт", say("sport")], ["музыка", say("music")], ["компьютер", say("computer")], ["паспорт", say("passport")], ["банк", say("bank")], ["шоколад", say("chocolate")]], {
        how: say("Read the words aloud. You know them. Connect them."),
      }),
      sort([[say("to eat or drink"), ["кофе", "лимон", "салат", "банан"]], [say("in town"), ["парк", "музей", "театр", "банк"]], [say("on the move"), ["такси", "метро", "автобус", "багаж"]]]),
    ],
  },
  {
    id: "abc-17", title: say("Signs in town"), cover: "метро", tone: "blue",
    tasks: [
      match([["АПТЕКА", say("You have a headache.")], ["КАССА", say("You want to pay.")], ["МЕТРО", say("You want to cross the city fast.")], ["КАФЕ", say("You are hungry.")], ["ТУАЛЕТ", say("It is urgent.")]], {
        how: say("Which sign do you look for?"),
      }),
      choose([
        ["ВХОД", say("+entrance"), say("exit")],
        ["ВЫХОД", say("entrance"), say("+exit")],
        ["ОТКРЫТО", say("+open"), say("closed")],
        ["ЗАКРЫТО", say("open"), say("+closed")],
        ["СТОП", say("+stop"), say("go")],
      ], say("What does the sign say?")),
      forms(["МЕТРО – {метро}", "ВХОД – {вход}", "КАССА – {касса}", "СТОП – {стоп}"], { how: say("Find the same word in small letters."), exact: true, extra: ["кассир"] }),
    ],
  },
  {
    id: "abc-18", title: say("Stress and the letter *о*"), cover: "окно", tone: "blue",
    tasks: [
      rule({
        title: say("Unstressed *о* sounds like a"),
        text: say("Every word has one strong syllable. Only there is *о* a real o. In *молоко́* the first two sound like a."),
        examples: ["вода", "дом"],
      }),
      sort([[say("*о* sounds like o"), ["дом", "нос", "торт", "мост"]], [say("*о* sounds like a"), ["вода", "собака", "гора", "зовут"]]], { how: say("Read the words aloud: how does the *о* sound?") }),
      choose([
        [{ heard: "вода" }, "во́да", "+вода́"],
        [{ heard: "город" }, "+го́род", "горо́д"],
        [{ heard: "собака" }, "со́бака", "+соба́ка", "собака́"],
        [{ heard: "молоко" }, "мо́локо", "моло́ко", "+молоко́"],
      ], say("Listen. Which syllable is stressed?")),
    ],
  },
  {
    id: "abc-19", title: say("Soft or hard?"), cover: "соль", tone: "teal",
    tasks: [
      rule({
        title: say("The soft sign changes the word"),
        text: say("*Ь* is silent, but the letter before it becomes soft, as if a tiny y followed."),
      }),
      choose([
        [say("coal"), "угол", "+уголь"],
        [say("corner"), "+угол", "уголь"],
        [say("brother"), "+брат", "брать"],
        [say("to take"), "брат", "+брать"],
        [say("spruce"), "ел", "+ель"],
        [say("mother"), "мат", "+мать"],
      ], say("Which word fits?")),
      pictureGaps(["сол{ь}", "ден{ь}", "ноч{ь}", "дожд{ь}", "под{ъ}езд", "в{ъ}езд"], { how: say("Soft sign *ь* or hard sign *ъ*?") }),
    ],
  },
  {
    id: "abc-20", title: say("At the end of a word"), cover: "хлеб", tone: "teal",
    tasks: [
      rule({
        title: say("Voiced sounds turn voiceless"),
        text: say("At the end *б* sounds like *п, в* like *ф, г* like *к, д* like *т, ж* like *ш* and *з* like *с*."),
        examples: ["хлеб", "нож"],
      }),
      choose([["хлеб", "б", "+п"], ["нож", "ж", "+ш"], ["друг", "г", "+к"], ["город", "д", "+т"], ["зуб", "б", "+п"], ["нос", "+с", "з"]], say("How does the last letter sound?")),
      pictureGaps(["хле{б}", "но{ж}", "сы{р}", "арбу{з}", "гри{б}", "пар{к}"], { how: say("How is the word written?"), extra: ["п", "ш", "с"] }),
    ],
  },
  {
    id: "abc-21", title: say("Listen closely"), cover: "ухо", tone: "teal",
    tasks: [
      choose([
        [{ heard: "кот" }, "+кот", "кит"],
        [{ heard: "дым" }, "дом", "+дым"],
        [{ heard: "лук" }, "+лук", "люк"],
        [{ heard: "нож" }, "нос", "+нож"],
        [{ heard: "мяч" }, "меч", "+мяч"],
        [{ heard: "суп" }, "зуб", "+суп"],
        [{ heard: "шар" }, "+шар", "жар"],
        [{ heard: "сын" }, "+сын", "сон"],
      ], say("Listen. Which word do you hear?"), "columns"),
      choose([
        [{ heard: "молоко" }, say("+milk"), say("water"), say("juice")],
        [{ heard: "собака" }, say("cat"), say("+dog"), say("mouse")],
        [{ heard: "школа" }, say("+school"), say("shop"), say("park")],
        [{ heard: "письмо" }, say("book"), say("+letter"), say("ticket")],
      ], say("Listen. What does the word mean?")),
    ],
  },
  {
    id: "abc-22", title: say("Names"), cover: "имя", tone: "teal",
    tasks: [
      match([["Анна", say("Anna")], ["Иван", say("Ivan")], ["Ольга", say("Olga")], ["Пётр", say("Peter")], ["Юлия", say("Julia")], ["Михаил", say("Michael")]], { how: say("Who is who? Connect the names.") }),
      forms(["Tom – {Том}", "Maria – {Мария}", "Max – {Макс}", "Lena – {Лена}", "Paul – {Пауль}", "Nina – {Нина}"], { how: say("Which Russian spelling fits?"), exact: true }),
      write({ how: say("How do you write your name in Russian? Sound by sound."), help: ["Меня зовут …", say("b – *б*, d – *д*, f – *ф*, g – *г*, i – *и*, l – *л*, n – *н*"), say("p – *п*, r – *р*, s – *с*, oo – *у*, z – *з*, sh – *ш*, ch – *ч*")], lines: 2, model: "Меня зовут Штефан." }),
    ],
  },
  {
    id: "abc-23", title: say("Cities and countries"), cover: "город", tone: "green",
    tasks: [
      match([["Берлин", say("Berlin")], ["Вена", say("Vienna")], ["Москва", say("Moscow")], ["Париж", say("Paris")], ["Лондон", say("London")], ["Рим", say("Rome")]], { how: say("Connect the cities.") }),
      sort([[say("cities"), ["Москва", "Берлин", "Цюрих", "Прага"]], [say("countries"), ["Россия", "Германия", "Австрия", "Италия"]]]),
      truth([["Берлин – это город.|Berlin is a city.", true], ["Россия – это город.|Russia is a city.", false], ["Италия – это страна.|Italy is a country.", true]]),
    ],
  },
  {
    id: "abc-24", title: say("Read and draw"), cover: "цветок", tone: "green",
    tasks: [
      draw(["дом", "кот", "рыба", "дерево", "шар", "цветок"]),
      whichWord(["ключ: ключ клюв", "торт: торт порт", "лук: люк лук", "мяч: меч мяч", "зонт: зонт фонд", "утка: утка юбка"]),
    ],
  },
  {
    id: "abc-25", title: say("A menu"), cover: "суп", tone: "green",
    tasks: [
      read([{ kind: "notice", title: "Кафе «Парк»", text: "Суп – 200 рублей\nСалат – 150 рублей\nПицца – 300 рублей\nЧай – 50 рублей\nКофе – 100 рублей\nТорт – 120 рублей" }], [], say("Read the menu.")),
      choose([
        [say("How much is the coffee?"), "50", "+100", "150"],
        [say("How much is the soup?"), "+200", "300", "120"],
        [say("What costs 150?"), "торт", "+салат", "чай"],
        [say("What is cheapest?"), "кофе", "суп", "+чай"],
      ]),
      truth([[say("They have pizza."), true], [say("They have fish."), false], [say("The cake costs 120 rubles."), true]]),
    ],
  },
  {
    id: "abc-26", title: say("Your first sentences"), cover: "собака", tone: "green",
    tasks: [
      truth([["кот: Это кот.|This is a cat.", true], ["рыба: Это собака.|This is a dog.", false], ["торт: Это торт.|This is a cake.", true], ["окно: Это дверь.|This is a door.", false]]),
      fill(["Это мой {дом}.|This is my house.", "Где моя {мама}?|Where is my mum?", "Я пью {сок}.", "Вот наш {автобус}."], { extra: ["нос"] }),
      build(["Я здесь.|I am here.", "Это моя мама.", "Где мой телефон?"]),
    ],
  },
  {
    id: "abc-27", title: say("Alphabet diploma"), cover: "звезда", tone: "red",
    tasks: [
      firstLetter(["щётка: Ш Щ Ч", "яблоко: Я А Ю", "цветок: Ч Ц С", "рыба: П Р В", "эхо: Е Э З", "жираф: Ж Г Ш"]),
      pictureGaps(["ч{а}й", "му{з}ей", "с{ы}р", "{н}ос", "{в}ода", "ёл{к}а"], { extra: ["и"] }),
      check([say("read all 33 letters."), say("read short words and signs."), say("write my name in Russian.")]),
    ],
  },
]
