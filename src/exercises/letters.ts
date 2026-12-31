import {
  board, build, check, choose, draw, fill, firstLetter, forms, hunt, match, matchPictures, order, pictureGaps, read, rule, say, sort, story, trace, truth, whichWord, write,
  type Sheet,
} from "./sheet"

const syllables = say("Build the words from the syllables.", "Setze die Wörter aus den Silben zusammen.")
/** The alphabet in small steps: first the letters that German and English share, then the misleading ones, then the new ones. */
export const letterSheets: Sheet[] = [
  {
    id: "abc-01", title: say("Old friends: А К М О Т", "Alte Bekannte: А К М О Т"), cover: "мама", tone: "orange",
    tasks: [
      rule({
        title: say("You know these five", "Diese fünf kennst du schon"),
        text: say("А, К, М, О and Т look as in English and sound almost the same.", "А, К, М, О und Т sehen aus wie im Deutschen und klingen fast genauso."),
        examples: ["мама", "кот"],
      }),
      trace(["А а", "К к", "М м", "О о", "Т т", "кот"]),
      firstLetter(["мама: К М Т", "кот: К О Т", "торт: М Т К", "окно: А О М", "арбуз: А К О", "молоко: О М Т"]),
    ],
  },
  {
    id: "abc-02", title: say("False friends: В Н Р С", "Falsche Freunde: В Н Р С"), cover: "нос", tone: "orange",
    tasks: [
      match([["В", say("v as in “vase”", "w wie in „Wasser“")], ["Н", say("n as in “nose”", "n wie in „Nase“")], ["Р", say("a rolled r", "gerolltes r")], ["С", say("s as in “sun”", "ß wie in „Fuß“")]], {
        how: say("They look familiar but sound different. Connect letter and sound.", "Sie sehen vertraut aus, klingen aber anders. Verbinde Buchstabe und Laut."),
        extra: [say("h as in “house”", "h wie in „Haus“")],
      }),
      trace(["В в", "Н н", "Р р", "С с", "нос", "сок"]),
      firstLetter(["вода: В С Н", "нос: Р Н В", "рука: Р С Н", "сок: В С Р", "ночь: С Н Р", "роза: Р В С"]),
    ],
  },
  {
    id: "abc-03", title: say("Tricky ones: Е Ё У Х", "Knifflig: Е Ё У Х"), cover: "ухо", tone: "orange",
    tasks: [
      trace(["Е е", "Ё ё", "У у", "Х х", "ухо", "муха"]),
      truth([
        [say("Х sounds like ch in Scottish “loch”.", "Х klingt wie ch in „Bach“."), true],
        [say("У sounds like y in “yes”.", "У klingt wie ü in „über“."), false],
        [say("Ё is always stressed.", "Ё ist immer betont."), true],
        [say("Е at the start of a word sounds like “ye”.", "Е am Wortanfang klingt wie „je“."), true],
        [say("Х sounds like x in “taxi”.", "Х klingt wie x in „Taxi“."), false],
      ]),
      pictureGaps(["{у}хо", "м{у}ха", "{ё}ж", "{х}леб", "{е}да", "м{ё}д"], { extra: ["о"] }),
    ],
  },
  {
    id: "abc-04", title: say("You can read already", "Du kannst schon lesen"), cover: "метро", tone: "orange",
    tasks: [
      matchPictures(["кот", "мост", "нос", "торт", "рука"]),
      pictureGaps(["{ма}{ма}", "{ру}{ка}", "{му}{ха}", "{мет}{ро}"], { how: syllables, size: "sm" }),
      choose([
        ["метро", say("+underground", "+U-Bahn"), say("metre", "Meter"), say("butcher", "Metzger")],
        ["ресторан", say("+restaurant", "+Restaurant"), say("rest", "Rest"), say("race", "Rennen")],
        ["касса", say("+checkout", "+Kasse"), say("case", "Kiste"), say("cat", "Katze")],
        ["театр", say("+theatre", "+Theater"), say("tea", "Tee"), say("heart", "Herz")],
      ], say("What does the word mean?", "Was bedeutet das Wort?")),
    ],
  },
  {
    id: "abc-05", title: say("From maths class: Г Д Л П Ф", "Aus dem Matheunterricht: Г Д Л П Ф"), cover: "дом", tone: "rose",
    tasks: [
      rule({
        title: say("Greek relatives", "Griechische Verwandte"),
        text: say("Г, Д, Л, П and Ф come from Greek: gamma Γ, delta Δ, lambda Λ, pi Π and phi Φ. They sound like g, d, l, p and f.", "Г, Д, Л, П und Ф kommen aus dem Griechischen: Gamma Γ, Delta Δ, Lambda Λ, Pi Π und Phi Φ. Sie klingen wie g, d, l, p und f."),
      }),
      trace(["Г г", "Д д", "Л л", "П п", "Ф ф", "дом"]),
      pictureGaps(["{д}ом", "{л}ук", "{п}арк", "{г}ород", "{ф}лаг", "{л}ампа"], { extra: ["т"] }),
    ],
  },
  {
    id: "abc-06", title: say("Easy to mix up: Б З И Й", "Leicht zu verwechseln: Б З И Й"), cover: "бык", tone: "rose",
    tasks: [
      trace(["Б б", "З з", "И и", "Й й", "зима", "чай"]),
      firstLetter(["бык: В Б З", "звезда: Э З Б", "игра: И Н Й", "билет: Б В И", "зонт: Б З Э", "бабушка: В З Б"]),
      hunt("И", "НЙПЛ"),
    ],
  },
  {
    id: "abc-07", title: say("Two sounds in one letter: Е Ё Ю Я", "Zwei Laute, ein Buchstabe: Е Ё Ю Я"), cover: "яблоко", tone: "rose",
    tasks: [
      rule({
        title: say("A small j in front", "Ein kleines j davor"),
        text: say("Four vowels have a partner with the sound y as in “yes” in front: а and я (“ya”). After a consonant you hear no y. There the partner makes the consonant soft.", "Zu vier Vokalen gibt es einen Partner mit einem j davor: а und я („ja“). Nach einem Konsonanten hörst du kein j. Dort macht der Partner den Konsonanten weich."),
      }),
      match([["А а", "Я я"], ["О о", "Ё ё"], ["У у", "Ю ю"], ["Э э", "Е е"]], { how: say("Connect each vowel with its partner.", "Verbinde jeden Vokal mit seinem Partner."), variant: "across" }),
      trace(["Э э", "Ю ю", "Я я", "юбка", "язык", "ёж"]),
      firstLetter(["яблоко: А Я Э", "юбка: У Ю Я", "экран: Е Э З", "ёж: О Е Ё", "язык: Я А Ю", "ель: Э Е Ё"]),
    ],
  },
  {
    id: "abc-08", title: say("It hisses: Ж Ч Ш Щ", "Es zischt: Ж Ч Ш Щ"), cover: "жук", tone: "rose",
    tasks: [
      match([["Ж", say("s as in “pleasure”", "wie das zweite g in „Garage“")], ["Ч", say("ch as in “cheese”", "tsch wie in „Tschüss“")], ["Ш", say("sh as in “shop”", "sch wie in „Schule“")], ["Щ", say("a long, soft sh", "langes, weiches sch")]], {
        how: say("Connect letter and sound.", "Verbinde Buchstabe und Laut."),
      }),
      trace(["Ж ж", "Ч ч", "Ш ш", "Щ щ", "жук", "шар"]),
      firstLetter(["жук: Ж Ш К", "шар: Щ Ш Ч", "щётка: Щ Ч Ж", "часы: Ц Ч Ш", "школа: Ж Ш К", "жираф: Ш Г Ж"]),
    ],
  },
  {
    id: "abc-09", title: say("The last four: Ц Ъ Ы Ь", "Die letzten vier: Ц Ъ Ы Ь"), cover: "цирк", tone: "rose",
    tasks: [
      truth([
        [say("Ц sounds like ts in “cats”.", "Ц klingt wie z in „Zirkus“."), true],
        [say("Ь has a sound of its own.", "Ь hat einen eigenen Laut."), false],
        [say("No Russian word starts with ь or ъ.", "Kein russisches Wort beginnt mit ь oder ъ."), true],
        [say("Ы is an i with the tongue far back.", "Ы ist ein i mit der Zunge weit hinten."), true],
      ]),
      trace(["Ц ц", "Ъ ъ", "Ы ы", "Ь ь", "сыр", "соль"]),
      pictureGaps(["{ц}ирк", "м{ы}ло", "сол{ь}", "под{ъ}езд", "огуре{ц}", "м{ы}шь"], { extra: ["и"] }),
    ],
  },
  {
    id: "abc-10", title: say("Capital and small", "Groß und klein"), cover: "книга", tone: "violet",
    tasks: [
      match([["А", "а"], ["Б", "б"], ["Е", "е"], ["Р", "р"], ["У", "у"], ["Ф", "ф"]], { how: say("Connect the capital letter with the small one.", "Verbinde den großen Buchstaben mit dem kleinen."), variant: "across" }),
      forms(["Г – {г}", "Д – {д}", "Ж – {ж}", "Й – {й}", "Л – {л}", "Т – {т}", "Щ – {щ}", "Ю – {ю}", "Я – {я}"], { how: say("Write the small letter.", "Schreib den kleinen Buchstaben."), columns: 3, exact: true }),
      choose([
        [say("a city", "eine Stadt"), "+Москва", "москва"],
        [say("a tomcat", "ein Kater"), "Кот", "+кот"],
        [say("a name", "ein Name"), "+Анна", "анна"],
        [say("a house", "ein Haus"), "Дом", "+дом"],
      ], say("Names have a capital letter, all other nouns a small one. What is right inside a sentence?", "Namen beginnen groß, alle anderen Nomen klein. Was stimmt mitten im Satz?")),
    ],
  },
  {
    id: "abc-11", title: say("From А to Я", "Von А bis Я"), cover: "школа", tone: "violet",
    tasks: [
      story("А Б {В} Г Д {Е} Ё Ж {З} И Й {К} Л М {Н} О П {Р} С Т {У} Ф Х {Ц} Ч Ш {Щ} Ъ Ы {Ь} Э {Ю} Я", { how: say("Complete the alphabet.", "Ergänze das Alphabet."), size: "end" }),
      order(["арбуз", "вода", "дом", "кот", "нос", "яблоко"], say("Put the words in alphabetical order.", "Ordne die Wörter nach dem Alphabet.")),
      choose([
        [say("after К", "nach К"), "+Л", "М", "И"],
        [say("after П", "nach П"), "О", "+Р", "С"],
        [say("before Б", "vor Б"), "+А", "В", "Г"],
        [say("before Я", "vor Я"), "Э", "+Ю", "Ь"],
      ], say("Which letter comes before or after it?", "Welcher Buchstabe kommt davor oder danach?")),
    ],
  },
  {
    id: "abc-12", title: say("Vowels and consonants", "Vokale und Konsonanten"), cover: "молоко", tone: "violet",
    tasks: [
      sort([[say("vowels", "Vokale"), ["А", "Е", "И", "О", "Ы", "Я"]], [say("consonants", "Konsonanten"), ["Б", "Ж", "К", "Р", "Х", "Щ"]]], { how: say("Sort the letters.", "Sortiere die Buchstaben.") }),
      pictureGaps(["м{о}л{о}к{о}", "к{и}т", "с{у}п", "с{ы}р", "ш{а}пк{а}", "м{я}ч"], { how: say("Only the vowels are missing.", "Es fehlen nur die Vokale.") }),
      truth([
        [say("The Russian alphabet has 33 letters.", "Das russische Alphabet hat 33 Buchstaben."), true],
        [say("Ten of them are vowels.", "Zehn davon sind Vokale."), true],
        [say("Й is a vowel.", "Й ist ein Vokal."), false],
      ]),
    ],
  },
  {
    id: "abc-13", title: say("Letter hunt", "Buchstabenjagd"), cover: "лампа", tone: "violet",
    tasks: [
      hunt("Ж", "ХКЯ"),
      hunt("Я", "РАЛ", 5),
      board(say("Mark everything that starts with К with a cross.", "Kreuze alles an, was mit К beginnt."), ["кот", "книга", "кит", "ключ"], ["жук", "хлеб", "дом", "гитара", "рыба", "часы", "гриб", "лук"]),
    ],
  },
  {
    id: "abc-14", title: say("Lookalikes", "Doppelgänger"), cover: "щенок", tone: "violet",
    tasks: [
      whichWord(["щенок: шенок щенок", "лимон: пимон лимон", "бык: бык вык", "мышь: мьшь мышь", "музей: музей муэей", "чай: чаи чай"], say("Which spelling is right?", "Welche Schreibweise stimmt?")),
      hunt("Ш", "ЩЦИ"),
      hunt("З", "ЭВС", 5),
    ],
  },
  {
    id: "abc-15", title: say("Syllable by syllable", "Silbe für Silbe"), cover: "собака", tone: "blue",
    tasks: [
      pictureGaps(["{мо}{ло}{ко}", "{со}{ба}{ка}", "{те}{ле}{фон}", "{ма}{ши}{на}", "{ли}{мон}", "{шко}{ла}"], { how: syllables, size: "sm" }),
      rule({ title: say("Counting syllables", "Silben zählen"), text: say("A Russian word has as many syllables as vowels.", "Ein russisches Wort hat so viele Silben wie Vokale.") }),
      choose([["кот", "+1", "2", "3"], ["книга", "1", "+2", "3"], ["бабушка", "2", "+3", "4"], ["автобус", "2", "+3", "4"], ["телевизор", "3", "+4", "5"]], say("How many syllables does the word have?", "Wie viele Silben hat das Wort?")),
    ],
  },
  {
    id: "abc-16", title: say("Words you know", "Wörter, die du kennst"), cover: "такси", tone: "blue",
    tasks: [
      match([["спорт", say("sport", "Sport")], ["музыка", say("music", "Musik")], ["компьютер", say("computer", "Computer")], ["паспорт", say("passport", "Reisepass")], ["банк", say("bank", "Bank")], ["шоколад", say("chocolate", "Schokolade")]], {
        how: say("Read the words aloud. You know them. Connect them.", "Lies die Wörter laut. Du kennst sie. Verbinde sie."),
      }),
      sort([[say("to eat or drink", "zum Essen oder Trinken"), ["кофе", "лимон", "салат", "банан"]], [say("in town", "in der Stadt"), ["парк", "музей", "театр", "банк"]], [say("on the move", "unterwegs"), ["такси", "метро", "автобус", "багаж"]]]),
    ],
  },
  {
    id: "abc-17", title: say("Signs in town", "Schilder in der Stadt"), cover: "метро", tone: "blue",
    tasks: [
      match([["АПТЕКА", say("You have a headache.", "Du hast Kopfschmerzen.")], ["КАССА", say("You want to pay.", "Du willst bezahlen.")], ["МЕТРО", say("You want to cross the city fast.", "Du willst schnell durch die Stadt.")], ["КАФЕ", say("You are hungry.", "Du hast Hunger.")], ["ТУАЛЕТ", say("It is urgent.", "Es ist dringend.")]], {
        how: say("Which sign do you look for?", "Welches Schild suchst du?"),
      }),
      choose([
        ["ВХОД", say("+entrance", "+Eingang"), say("exit", "Ausgang")],
        ["ВЫХОД", say("entrance", "Eingang"), say("+exit", "+Ausgang")],
        ["ОТКРЫТО", say("+open", "+geöffnet"), say("closed", "geschlossen")],
        ["ЗАКРЫТО", say("open", "geöffnet"), say("+closed", "+geschlossen")],
        ["СТОП", say("+stop", "+Halt"), say("go", "Los")],
      ], say("What does the sign say?", "Was steht auf dem Schild?")),
      forms(["МЕТРО – {метро}", "ВХОД – {вход}", "КАССА – {касса}", "СТОП – {стоп}"], { how: say("Find the same word in small letters.", "Finde dasselbe Wort in kleinen Buchstaben."), exact: true, extra: ["кассир"] }),
    ],
  },
  {
    id: "abc-18", title: say("Stress and the letter о", "Betonung und das о"), cover: "окно", tone: "blue",
    tasks: [
      rule({
        title: say("Unstressed о sounds like a", "Unbetontes о klingt wie a"),
        text: say("Every word has one strong syllable. Only there is о a real o. In молоко́ the first two sound like a.", "Jedes Wort hat eine starke Silbe. Nur dort ist о ein echtes o. In молоко́ klingen die ersten beiden wie a."),
        examples: ["вода", "дом"],
      }),
      sort([[say("о sounds like o", "о klingt wie o"), ["дом", "нос", "торт", "мост"]], [say("о sounds like a", "о klingt wie a"), ["вода", "собака", "гора", "зовут"]]], { how: say("Read the words aloud: how does the о sound?", "Lies die Wörter laut: Wie klingt das о?") }),
      choose([
        [{ heard: "вода" }, "во́да", "+вода́"],
        [{ heard: "город" }, "+го́род", "горо́д"],
        [{ heard: "собака" }, "со́бака", "+соба́ка", "собака́"],
        [{ heard: "молоко" }, "мо́локо", "моло́ко", "+молоко́"],
      ], say("Listen. Which syllable is stressed?", "Hör zu. Welche Silbe ist betont?")),
    ],
  },
  {
    id: "abc-19", title: say("Soft or hard?", "Weich oder hart?"), cover: "соль", tone: "teal",
    tasks: [
      rule({
        title: say("The soft sign changes the word", "Das Weichheitszeichen verändert das Wort"),
        text: say("Ь is silent, but the letter before it becomes soft, as if a tiny y followed.", "Ь ist stumm, aber der Buchstabe davor wird weich, als folgte ein winziges j."),
      }),
      choose([
        [say("coal", "Kohle"), "угол", "+уголь"],
        [say("corner", "Ecke"), "+угол", "уголь"],
        [say("brother", "Bruder"), "+брат", "брать"],
        [say("to take", "nehmen"), "брат", "+брать"],
        [say("spruce", "Fichte"), "ел", "+ель"],
        [say("mother", "Mutter"), "мат", "+мать"],
      ], say("Which word fits?", "Welches Wort passt?")),
      pictureGaps(["сол{ь}", "ден{ь}", "ноч{ь}", "дожд{ь}", "под{ъ}езд", "в{ъ}езд"], { how: say("Soft sign ь or hard sign ъ?", "Weichheitszeichen ь oder Hartzeichen ъ?") }),
    ],
  },
  {
    id: "abc-20", title: say("At the end of a word", "Am Wortende"), cover: "хлеб", tone: "teal",
    tasks: [
      rule({
        title: say("Voiced sounds turn voiceless", "Stimmhafte Laute werden stimmlos"),
        text: say("At the end б sounds like п, в like ф, г like к, д like т, ж like ш and з like с.", "Am Ende klingt б wie п, в wie ф, г wie к, д wie т, ж wie ш und з wie с. Wie im Deutschen bei „Hund“."),
        examples: ["хлеб", "нож"],
      }),
      choose([["хлеб", "б", "+п"], ["нож", "ж", "+ш"], ["друг", "г", "+к"], ["город", "д", "+т"], ["зуб", "б", "+п"], ["нос", "+с", "з"]], say("How does the last letter sound?", "Wie klingt der letzte Buchstabe?")),
      pictureGaps(["хле{б}", "но{ж}", "сы{р}", "арбу{з}", "гри{б}", "пар{к}"], { how: say("How is the word written?", "Wie schreibt man das Wort?"), extra: ["п", "ш", "с"] }),
    ],
  },
  {
    id: "abc-21", title: say("Listen closely", "Hör genau hin"), cover: "ухо", tone: "teal",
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
      ], say("Listen. Which word do you hear?", "Hör zu. Welches Wort hörst du?"), "columns"),
      choose([
        [{ heard: "молоко" }, say("+milk", "+Milch"), say("water", "Wasser"), say("juice", "Saft")],
        [{ heard: "собака" }, say("cat", "Katze"), say("+dog", "+Hund"), say("mouse", "Maus")],
        [{ heard: "школа" }, say("+school", "+Schule"), say("shop", "Geschäft"), say("park", "Park")],
        [{ heard: "письмо" }, say("book", "Buch"), say("+letter", "+Brief"), say("ticket", "Fahrkarte")],
      ], say("Listen. What does the word mean?", "Hör zu. Was bedeutet das Wort?")),
    ],
  },
  {
    id: "abc-22", title: say("Names", "Namen"), cover: "имя", tone: "teal",
    tasks: [
      match([["Анна", say("Anna", "Anna")], ["Иван", say("Ivan", "Iwan")], ["Ольга", say("Olga", "Olga")], ["Пётр", say("Peter", "Peter")], ["Юлия", say("Julia", "Julia")], ["Михаил", say("Michael", "Michael")]], { how: say("Who is who? Connect the names.", "Wer ist wer? Verbinde die Namen.") }),
      forms(["Tom – {Том}", "Maria – {Мария}", "Max – {Макс}", "Lena – {Лена}", "Paul – {Пауль}", "Nina – {Нина}"], { how: say("Which Russian spelling fits?", "Welche russische Schreibweise passt?"), exact: true }),
      write({ how: say("How do you write your name in Russian? Sound by sound.", "Wie schreibst du deinen Namen auf Russisch? Laut für Laut."), help: ["Меня зовут …", say("b – б, d – д, f – ф, g – г, i – и, l – л, n – н", "b – б, d – д, f – ф, g – г, i – и, l – л, n – н"), say("p – п, r – р, s – с, oo – у, z – з, sh – ш, ch – ч", "p – п, r – р, s – с, u – у, z – ц, sch – ш, tsch – ч")], lines: 2, model: "Меня зовут Штефан." }),
    ],
  },
  {
    id: "abc-23", title: say("Cities and countries", "Städte und Länder"), cover: "город", tone: "green",
    tasks: [
      match([["Берлин", say("Berlin", "Berlin")], ["Вена", say("Vienna", "Wien")], ["Москва", say("Moscow", "Moskau")], ["Париж", say("Paris", "Paris")], ["Лондон", say("London", "London")], ["Рим", say("Rome", "Rom")]], { how: say("Connect the cities.", "Verbinde die Städte.") }),
      sort([[say("cities", "Städte"), ["Москва", "Берлин", "Цюрих", "Прага"]], [say("countries", "Länder"), ["Россия", "Германия", "Австрия", "Италия"]]]),
      truth([["Берлин – это город.|Berlin is a city.|Berlin ist eine Stadt.", true], ["Россия – это город.|Russia is a city.|Russland ist eine Stadt.", false], ["Италия – это страна.|Italy is a country.|Italien ist ein Land.", true]]),
    ],
  },
  {
    id: "abc-24", title: say("Read and draw", "Lies und male"), cover: "цветок", tone: "green",
    tasks: [
      draw(["дом", "кот", "рыба", "дерево", "шар", "цветок"]),
      whichWord(["ключ: ключ клюв", "торт: торт порт", "лук: люк лук", "мяч: меч мяч", "зонт: зонт фонд", "утка: утка юбка"]),
    ],
  },
  {
    id: "abc-25", title: say("A menu", "Eine Speisekarte"), cover: "суп", tone: "green",
    tasks: [
      read([{ kind: "notice", title: "Кафе «Парк»", text: "Суп – 200 рублей\nСалат – 150 рублей\nПицца – 300 рублей\nЧай – 50 рублей\nКофе – 100 рублей\nТорт – 120 рублей" }], [], say("Read the menu.", "Lies die Speisekarte.")),
      choose([
        [say("How much is the coffee?", "Was kostet der Kaffee?"), "50", "+100", "150"],
        [say("How much is the soup?", "Was kostet die Suppe?"), "+200", "300", "120"],
        [say("What costs 150?", "Was kostet 150?"), "торт", "+салат", "чай"],
        [say("What is cheapest?", "Was ist am billigsten?"), "кофе", "суп", "+чай"],
      ]),
      truth([[say("They have pizza.", "Es gibt Pizza."), true], [say("They have fish.", "Es gibt Fisch."), false], [say("The cake costs 120 rubles.", "Die Torte kostet 120 Rubel."), true]]),
    ],
  },
  {
    id: "abc-26", title: say("Your first sentences", "Deine ersten Sätze"), cover: "собака", tone: "green",
    tasks: [
      truth([["кот: Это кот.|This is a cat.|Das ist ein Kater.", true], ["рыба: Это собака.|This is a dog.|Das ist ein Hund.", false], ["торт: Это торт.|This is a cake.|Das ist eine Torte.", true], ["окно: Это дверь.|This is a door.|Das ist eine Tür.", false]]),
      fill(["Это мой {дом}.|This is my house.|Das ist mein Haus.", "Где моя {мама}?|Where is my mum?|Wo ist meine Mama?", "Я пью {сок}.", "Вот наш {автобус}."], { extra: ["нос"] }),
      build(["Я здесь.|I am here.|Ich bin hier.", "Это моя мама.", "Где мой телефон?"]),
    ],
  },
  {
    id: "abc-27", title: say("Alphabet diploma", "Alphabet-Diplom"), cover: "звезда", tone: "red",
    tasks: [
      firstLetter(["щётка: Ш Щ Ч", "яблоко: Я А Ю", "цветок: Ч Ц С", "рыба: П Р В", "эхо: Е Э З", "жираф: Ж Г Ш"]),
      pictureGaps(["ч{а}й", "му{з}ей", "с{ы}р", "{н}ос", "{в}ода", "ёл{к}а"], { extra: ["и"] }),
      check([say("read all 33 letters.", "alle 33 Buchstaben lesen."), say("read short words and signs.", "kurze Wörter und Schilder lesen."), say("write my name in Russian.", "meinen Namen auf Russisch schreiben.")]),
    ],
  },
]
