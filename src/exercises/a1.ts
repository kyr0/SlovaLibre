import {
  board, build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, pictureGaps, read, rule, say, sort, story, truth, whichWord, write,
  type Sheet,
} from "./sheet"

const pickForm = say("Which form is right?", "Welche Form ist richtig?")
const inOrder = say("Put the conversation in order.", "Bring das Gespräch in die richtige Reihenfolge.")
const nameIt = say("Complete the sentences about the pictures.", "Ergänze die Sätze zu den Bildern.")
/** From greetings to a first message, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const a1Sheets: Sheet[] = [
  {
    id: "a1-01", ru: "Привет!", title: say("Saying hello and goodbye", "Begrüßen und verabschieden"), cover: "утро", tone: "teal",
    tasks: [
      sort([[say("to a friend", "zu einem Freund"), ["Привет!", "Пока!", "Как ты?", "Как дела?"]], [say("politely", "höflich"), ["Здравствуйте!", "До свидания!", "Как вы?", "Извините!"]]], { how: say("Who do you say it to? Sort.", "Zu wem sagst du das? Sortiere.") }),
      match([["Доброе утро!", say("It is 8 in the morning.", "Es ist 8 Uhr früh.")], ["Добрый день!", say("It is 2 in the afternoon.", "Es ist 14 Uhr.")], ["Добрый вечер!", say("It is 7 in the evening.", "Es ist 19 Uhr.")], ["До завтра!", say("You will meet tomorrow.", "Ihr seht euch morgen.")]], { how: say("When do you say it?", "Wann sagst du das?") }),
      dialogue(["Аня: {Привет}, Макс! Как дела?|Hi, Max! How are things?|Hallo, Max! Wie geht’s?", "Макс: Спасибо, {хорошо}. А у тебя?|Fine, thanks. And you?|Danke, gut. Und dir?", "Аня: Тоже хорошо. Мне {пора}. Пока!|Fine too. I have to go. Bye!|Auch gut. Ich muss los. Tschüss!", "Макс: Пока! До {завтра}!|Bye! See you tomorrow!|Tschüss! Bis morgen!"], { extra: ["плохо"] }),
    ],
  },
  {
    id: "a1-02", ru: "Как тебя зовут?", title: say("Introducing yourself", "Sich vorstellen"), cover: "имя", tone: "teal",
    tasks: [
      match([["Как тебя зовут?", say("What’s your name? (to a friend)", "Wie heißt du?")], ["Как вас зовут?", say("What’s your name? (politely)", "Wie heißen Sie?")], ["Очень приятно!", say("Nice to meet you!", "Sehr erfreut!")], ["Меня зовут Анна.", say("My name is Anna.", "Ich heiße Anna.")]]),
      order(["Привет! Как тебя зовут?|Hi! What’s your name?|Hallo! Wie heißt du?", "Меня зовут Саша. А тебя?|My name is Sasha. And yours?|Ich heiße Sascha. Und du?", "А меня зовут Лена.|And my name is Lena.|Und ich heiße Lena.", "Очень приятно, Лена!|Nice to meet you, Lena!|Freut mich, Lena!"], inOrder),
      build(["Как тебя зовут?", "Меня_зовут Иван.|My name is Ivan.|Ich heiße Iwan.", "Как вас зовут?"]),
      write({ how: say("Introduce yourself in two sentences.", "Stell dich in zwei Sätzen vor."), help: ["Привет! Меня зовут …", "Я живу в …", "Очень приятно!"], lines: 2, model: "Привет! Меня зовут Штефан. Я живу в Берлине." }),
    ],
  },
  {
    id: "a1-03", ru: "Кто это? Что это?", title: say("Who is that? What is that?", "Wer ist das? Was ist das?"), cover: "собака", tone: "teal",
    tasks: [
      rule({ title: say("No word for “is”", "Ohne „ist“"), text: say("Russian leaves out am, is and are. Кто asks about people and animals, что about things.", "Das Russische lässt bin, bist und ist weg. Кто fragt nach Menschen und Tieren, что nach Dingen."), examples: ["Кто это?", "Это мой брат.", "Что это?"] }),
      pictureGaps(["мама: Это {мама}.", "книга: Это {книга}.", "кот: Это {кот}.", "ключ: Это {ключ}."], { how: nameIt, size: "sm", extra: ["стол"] }),
      choose([["Это мой друг.", "+Кто это?", "Что это?"], ["Это мой телефон.", "Кто это?", "+Что это?"], ["Это собака.", "+Кто это?", "Что это?"], ["Это письмо.", "Кто это?", "+Что это?"]], say("Which question fits the answer?", "Welche Frage passt zur Antwort?")),
    ],
  },
  {
    id: "a1-04", ru: "Он, она, оно", title: say("Three genders", "Drei Geschlechter"), cover: "окно", tone: "violet",
    tasks: [
      rule({
        title: say("The last letter tells the gender", "Der letzte Buchstabe verrät das Geschlecht"),
        text: say("A consonant or й means он, а or я means она, о or е means оно. Words with ь must be learned.", "Wörter auf einen Konsonanten oder й sind он, Wörter auf а oder я sind она, Wörter auf о oder е sind оно. Bei Wörtern auf ь musst du das Geschlecht mitlernen."),
        table: { head: ["он", "она", "оно"], rows: [["дом", "мама", "окно"], ["чай", "семья", "море"]] },
      }),
      sort([["он", ["стол", "город", "суп", "музей"]], ["она", ["книга", "рыба", "школа", "неделя"]], ["оно", ["молоко", "яблоко", "утро", "время"]]], { how: say("Sort the nouns. One of them is an exception.", "Sortiere die Nomen. Eins davon ist eine Ausnahme.") }),
      fill(["Где книга? {Она} здесь.|Where is the book? It is here.|Wo ist das Buch? Es ist hier.", "Где телефон? {Он} там.|Where is the phone? It is there.|Wo ist das Telefon? Es ist dort.", "Где молоко? {Оно} дома.|Where is the milk? It is at home.|Wo ist die Milch? Sie ist zu Hause.", "Где Анна? {Она} на работе.|Where is Anna? She is at work.|Wo ist Anna? Sie ist bei der Arbeit."], { how: say("Replace the noun: он, она or оно?", "Ersetze das Nomen: он, она oder оно?") }),
    ],
  },
  {
    id: "a1-05", ru: "Мой, моя, моё, мои", title: say("My and your", "Mein und dein"), cover: "ключ", tone: "violet",
    tasks: [
      paradigm([nothing, "он", "она", "оно", say("plural", "Plural")], [["я", "{!мой} дом", "{моя} мама", "{моё} окно", "{мои} дети"], ["ты", "{твой} дом", "{твоя} мама", "{твоё} окно", "{твои} дети"]]),
      fill(["Это {моя} сестра.|This is my sister.|Das ist meine Schwester.", "Где {мой} телефон?", "Это {твоё} яблоко?|Is this your apple?|Ist das dein Apfel?", "Вот {мои} ключи.|Here are my keys.|Hier sind meine Schlüssel."], { extra: ["твой"] }),
      build(["Это твоя машина?", "Моя сестра здесь.", "Где твой брат?"]),
    ],
  },
  {
    id: "a1-06", ru: "Моя семья", title: say("My family", "Meine Familie"), cover: "семья", tone: "rose",
    tasks: [
      read([{ kind: "forum", title: "Лена", text: "Это моя семья. Мой папа – врач. Моя мама работает в школе. Мой брат Иван – студент. Ещё у нас есть кот. Его зовут Барсик." }], [], say("Read what Lena writes.", "Lies, was Lena schreibt.")),
      truth([[say("Lena’s father is a doctor.", "Lenas Vater ist Arzt."), true], [say("Her mother works in a shop.", "Ihre Mutter arbeitet in einem Geschäft."), false], [say("Ivan is a student.", "Iwan ist Student."), true], [say("They have a dog.", "Sie haben einen Hund."), false]]),
      match([["мама", "папа"], ["брат", "сестра"], ["муж", "жена"], ["сын", "дочь"], ["бабушка", "дедушка"]], { how: say("Who belongs together?", "Wer gehört zusammen?"), variant: "across" }),
      write({ how: say("Write about your family.", "Schreib über deine Familie."), help: ["Это моя семья.", "Мой папа …", "У меня есть брат / сестра."], lines: 3, model: "Это моя семья. Моя мама – врач. У меня есть сестра. Её зовут Нина." }),
    ],
  },
  {
    id: "a1-07", ru: "Числа", title: say("Numbers from 0 to 20", "Zahlen von 0 bis 20"), cover: "телефон", tone: "rose",
    tasks: [
      match([["три", say("3", "3")], ["семь", say("7", "7")], ["девять", say("9", "9")], ["двенадцать", say("12", "12")], ["девятнадцать", say("19", "19")], ["двадцать", say("20", "20")]], { how: say("Connect word and number.", "Verbinde Wort und Zahl."), extra: [say("13", "13")] }),
      story("один, {два}, три, {четыре}, пять, шесть, {семь}, восемь, {девять}, десять", { how: say("Which numbers are missing?", "Welche Zahlen fehlen?") }),
      choose([["два + три", "четыре", "+пять", "шесть"], ["десять − один", "восемь", "+девять", "семь"], ["шесть + шесть", "+двенадцать", "одиннадцать", "десять"], ["двадцать − пять", "четырнадцать", "+пятнадцать", "шестнадцать"]], say("Do the sums.", "Rechne aus.")),
      forms(["11 – {одиннадцать}", "14 – {четырнадцать}", "16 – {шестнадцать}", "18 – {восемнадцать}"], { how: say("Which word is it?", "Welches Wort ist das?") }),
    ],
  },
  {
    id: "a1-08", ru: "Сколько стоит?", title: say("Prices", "Preise"), cover: "деньги", tone: "rose",
    tasks: [
      rule({
        title: say("Рубль, рубля, рублей", "Рубль, рубля, рублей"),
        text: say("The form depends on the number: after 1, after 2 to 4, and after 5 or more.", "Die Form hängt von der Zahl ab: nach 1, nach 2 bis 4 und ab 5."),
        table: { head: ["1", "2, 3, 4", "5 – 20"], rows: [["рубль", "рубля", "рублей"], ["час", "часа", "часов"]] },
      }),
      fill(["Один {рубль}.|One ruble.|Ein Rubel.", "Три {рубля}.|Three rubles.|Drei Rubel.", "Десять {рублей}.|Ten rubles.|Zehn Rubel.", "Сейчас два {часа}.|It is two o’clock now.|Es ist jetzt zwei Uhr."], { how: say("Which form fits the number?", "Welche Form passt zur Zahl?"), extra: ["часов"] }),
      dialogue(["Том: Сколько {стоит} кофе?|How much is the coffee?|Was kostet der Kaffee?", "Анна: Сто {рублей}.|A hundred rubles.|Hundert Rubel.", "Том: Хорошо. Можно {картой}?|Good. Can I pay by card?|Gut. Kann ich mit Karte zahlen?", "Анна: Да, {конечно}!|Yes, of course!|Ja, natürlich!"], { extra: ["дорого"] }),
    ],
  },
  {
    id: "a1-09", ru: "Который час?", title: say("Telling the time", "Die Uhrzeit"), cover: "часы", tone: "blue",
    tasks: [
      match([["пять часов", say("5:00", "5:00")], ["два часа", say("2:00", "2:00")], ["семь тридцать", say("7:30", "7:30")], ["пять пятнадцать", say("5:15", "5:15")], ["полдень", say("12:00", "12:00")]], { how: say("Connect the times.", "Verbinde die Uhrzeiten."), extra: [say("5:50", "5:50")] }),
      fill(["Который сейчас {час}?", "Сейчас восемь {часов}.", "Сейчас три {часа}.", "Обед в двенадцать {часов}."], { how: say("Час, часа or часов?", "Час, часа oder часов?") }),
      order(["Утром я пью кофе.", "В девять часов я на работе.|At nine I am at work.|Um neun bin ich bei der Arbeit.", "В час у нас обед.|We have lunch at one.|Um eins gibt es Mittagessen.", "Вечером я дома.", "Ночью я сплю."], say("Put the day in order, from morning to night.", "Bring den Tag in die richtige Reihenfolge, von früh bis spät.")),
    ],
  },
  {
    id: "a1-10", ru: "Дни недели", title: say("The days of the week", "Die Wochentage"), cover: "утро", tone: "blue",
    tasks: [
      order(["понедельник|Monday|Montag", "вторник|Tuesday|Dienstag", "среда|Wednesday|Mittwoch", "четверг|Thursday|Donnerstag", "пятница|Friday|Freitag", "суббота|Saturday|Samstag", "воскресенье|Sunday|Sonntag"], say("Put the days in order. Start with Monday.", "Ordne die Tage. Beginne mit Montag.")),
      choose([["Сегодня среда. Завтра …", "вторник", "+четверг", "пятница"], ["Сегодня пятница. Вчера был …", "+четверг", "вторник", "понедельник"], ["Сегодня воскресенье. Завтра …", "суббота", "+понедельник", "среда"]], say("Which day is it?", "Welcher Tag ist das?")),
      fill(["В {пятницу} я иду в кино.|On Friday I am going to the cinema.|Am Freitag gehe ich ins Kino.", "В {субботу} мы дома.|On Saturday we are at home.|Am Samstag sind wir zu Hause.", "Во {вторник} я работаю.|On Tuesday I work.|Am Dienstag arbeite ich.", "В {среду} у меня урок.|On Wednesday I have a lesson.|Am Mittwoch habe ich Unterricht."], { how: say("On which day? A final а becomes у.", "An welchem Tag? Aus а am Ende wird у.") }),
    ],
  },
  {
    id: "a1-11", ru: "Откуда вы?", title: say("Countries and languages", "Länder und Sprachen"), cover: "город", tone: "blue",
    tasks: [
      paradigm([say("country", "Land"), say("I am from …", "Ich bin aus …"), say("I speak …", "Ich spreche …")], [["Германия", "из {!Германии}", "{по-немецки}"], ["Россия", "из {России}", "{по-русски}"], ["Англия", "из {Англии}", "{по-английски}"], ["Франция", "из {Франции}", "{по-французски}"]]),
      dialogue(["Иван: {Откуда} вы?|Where are you from?|Woher kommen Sie?", "Анна: Я {из} Австрии, из Вены.|I am from Austria, from Vienna.|Ich bin aus Österreich, aus Wien.", "Иван: Вы {говорите} по-русски?|Do you speak Russian?|Sprechen Sie Russisch?", "Анна: Да, {немного}.|Yes, a little.|Ja, ein bisschen."], { extra: ["куда"] }),
      build(["Я из_Германии.", "Вы говорите по-русски?", "Я говорю по-немецки."]),
    ],
  },
  {
    id: "a1-12", ru: "Где ты?", title: say("Where are you?", "Wo bist du?"), cover: "кафе", tone: "green",
    tasks: [
      rule({ title: say("В or на, and an е at the end", "В oder на, und ein е am Ende"), text: say("Где asks for a place. After в (in) and на (on, at) most nouns end in е: город, в городе. Кафе and метро never change.", "Где fragt nach einem Ort. Nach в (in) und на (auf, bei) enden die meisten Nomen auf е: город, в городе. Кафе und метро ändern sich nie."), examples: ["Он в кафе.", "Я живу в Берлине.|I live in Berlin.|Ich wohne in Berlin."] }),
      forms(["парк – в {!парке}", "школа – в {школе}", "работа – на {работе}", "улица – на {улице}", "музей – в {музее}", "магазин – в {магазине}"], { how: say("Where? Write the form with е.", "Wo? Schreib die Form mit е.") }),
      pictureGaps(["кафе: Мы в {кафе}.", "метро: Я в {метро}.", "школа: Дети в {школе}.", "поезд: Папа в {поезде}."], { how: say("Where are they?", "Wo sind sie?"), size: "sm", extra: ["доме"] }),
    ],
  },
  {
    id: "a1-13", ru: "Куда ты идёшь?", title: say("Where are you going?", "Wohin gehst du?"), cover: "автобус", tone: "green",
    tasks: [
      rule({ title: say("Walk or ride", "Gehen oder fahren"), text: say("Идти means going on foot, ехать by car, bus or train.", "Идти heißt zu Fuß gehen, ехать mit Auto, Bus oder Zug fahren."), table: { head: [nothing, "идти", "ехать"], rows: [["я", "иду", "еду"], ["ты", "идёшь", "едешь"], ["мы", "идём", "едем"]] } }),
      sort([[say("Где? Where?", "Где? Wo?"), ["дома", "в парке", "в школе", "там"]], [say("Куда? Where to?", "Куда? Wohin?"), ["домой", "в парк", "в школу", "туда"]]], { how: say("A place or a direction?", "Ort oder Richtung?") }),
      choose([["Я … домой пешком.", "+иду", "еду"], ["Мы … на поезде.", "идём", "+едем"], ["Куда ты …?", "+идёшь", "иду"], ["Я … на автобусе.", "иду", "+еду"]], pickForm),
      build(["Куда ты идёшь?", "Я иду домой.", "Мы едем в_Москву.|We are going to Moscow.|Wir fahren nach Moskau."]),
    ],
  },
  {
    id: "a1-14", ru: "Направо, налево", title: say("Finding the way", "Den Weg finden"), cover: "вокзал", tone: "green",
    tasks: [
      match([["направо", say("to the right →", "nach rechts →")], ["налево", say("← to the left", "← nach links")], ["прямо", say("↑ straight ahead", "↑ geradeaus")], ["рядом", say("nearby", "in der Nähe")], ["далеко", say("far away", "weit weg")]]),
      dialogue(["Том: {Извините}, где метро?|Excuse me, where is the metro?|Entschuldigung, wo ist die U-Bahn?", "Анна: Идите {прямо}, потом направо.|Go straight ahead, then right.|Gehen Sie geradeaus, dann rechts.", "Том: Это {далеко}?|Is it far?|Ist es weit?", "Анна: Нет, это {рядом}. Пять минут.|No, it is nearby. Five minutes.|Nein, es ist in der Nähe. Fünf Minuten."], { extra: ["вкусно"] }),
      whichWord(["вокзал: вокзал аэропорт", "аптека: школа аптека", "отель: отель магазин", "музей: кафе музей", "мост: мост парк", "туалет: выход туалет"], say("What do you see in town?", "Was siehst du in der Stadt?")),
    ],
  },
  {
    id: "a1-15", ru: "В кафе", title: say("In the café", "Im Café"), cover: "кофе", tone: "orange",
    tasks: [
      order(["Здравствуйте! Что вы хотите?|Hello! What would you like?|Guten Tag! Was möchten Sie?", "Кофе с молоком, пожалуйста.", "Хорошо. Это всё?|Good. Is that everything?|Gut. Ist das alles?", "Нет, ещё торт. Сколько это стоит?|No, a cake too. How much is it?|Nein, noch ein Stück Torte. Was kostet das?", "Триста рублей.|Three hundred rubles.|Dreihundert Rubel."], inOrder),
      fill(["Чай {без} сахара, пожалуйста.", "Кофе {с} молоком, пожалуйста.", "{Счёт}, пожалуйста.", "Можно {воды}?"], { extra: ["на"] }),
      whichWord(["чай: чай суп", "торт: хлеб торт", "салат: салат сыр", "сок: вода сок", "суп: суп рыба", "сыр: сыр мясо"], say("What is on the table?", "Was steht auf dem Tisch?")),
    ],
  },
  {
    id: "a1-16", ru: "Я хочу воду", title: say("Ordering: а becomes у", "Bestellen: aus а wird у"), cover: "вода", tone: "orange",
    tasks: [
      rule({ title: say("The object", "Das Objekt"), text: say("What do you want, eat, drink? Only words in а and я change, to у and ю. Things in a consonant or о stay the same.", "Was möchtest, isst, trinkst du? Nur Wörter auf а und я ändern sich: Aus а wird у, aus я wird ю. Dinge auf Konsonant oder о bleiben gleich."), examples: ["Я пью воду.|I drink water.|Ich trinke Wasser.", "Я пью чай."] }),
      forms(["вода – {!воду}", "рыба – {рыбу}", "книга – {книгу}", "суп – {суп}", "пицца – {пиццу}", "молоко – {молоко}"], { how: say("I want … Write the form.", "Ich möchte … Schreib die Form.") }),
      choose([["Я хочу …", "+рыбу", "рыба"], ["Она ест …", "салату", "+салат"], ["Мы пьём …", "+воду", "вода"], ["Ты любишь …?", "музыка", "+музыку"]], pickForm),
      build(["Я хочу воду.|I want water.|Ich möchte Wasser.", "Она ест салат.", "Вы хотите чай?"]),
    ],
  },
  {
    id: "a1-17", ru: "Что ты делаешь?", title: say("Verbs like работать", "Verben wie работать"), cover: "книга", tone: "orange",
    tasks: [
      paradigm([nothing, say("to work", "arbeiten"), say("to read", "lesen")], [["я", "{!работаю}", "{читаю}"], ["ты", "{работаешь}", "{читаешь}"], ["он, она", "{работает}", "{читает}"], ["мы", "{работаем}", "{читаем}"], ["вы", "{работаете}", "{читаете}"], ["они", "{работают}", "{читают}"]]),
      fill(["Я {слушаю} музыку.|I listen to music.|Ich höre Musik.", "Ты {знаешь}, кто это?", "Мама {читает} книгу.|Mum is reading a book.|Mama liest ein Buch.", "Они {играют} в футбол.|They play football.|Sie spielen Fußball."], { extra: ["читаю"] }),
      choose([["Что ты …?", "делаю", "+делаешь", "делает"], ["Мы … в школе.", "+работаем", "работает", "работаю"], ["Вы меня …?", "понимаю", "понимаешь", "+понимаете"]], pickForm),
    ],
  },
  {
    id: "a1-18", ru: "Я говорю по-русски", title: say("Verbs like говорить", "Verben wie говорить"), cover: "эхо", tone: "orange",
    tasks: [
      paradigm([nothing, say("to speak", "sprechen"), say("to love, to like", "lieben, mögen")], [["я", "{!говорю}", "{люблю}"], ["ты", "{говоришь}", "{любишь}"], ["он, она", "{говорит}", "{любит}"], ["мы", "{говорим}", "{любим}"], ["вы", "{говорите}", "{любите}"], ["они", "{говорят}", "{любят}"]]),
      fill(["Вы {говорите} по-русски?", "Я {люблю} кофе.", "Он {говорит} по-немецки.|He speaks German.|Er spricht Deutsch.", "Ты {любишь} музыку?|Do you like music?|Magst du Musik?"], { extra: ["любит"] }),
      write({ how: say("What do you like? What do you not like?", "Was magst du? Was magst du nicht?"), help: ["Я люблю …", "Я не люблю …", "кофе, музыку, футбол, рыбу, книги"], lines: 3, model: "Я люблю музыку и кофе. Я не люблю рыбу." }),
    ],
  },
  {
    id: "a1-19", ru: "У меня есть…", title: say("I have, I don’t have", "Ich habe, ich habe nicht"), cover: "ключ", tone: "red",
    tasks: [
      rule({ title: say("“With me there is”", "„Bei mir gibt es“"), text: say("Russian says: у меня есть, with me there is. У меня нет means I don’t have. The thing you lack changes: брат, but нет брата.", "Das Russische sagt: у меня есть, bei mir gibt es. У меня нет heißt ich habe nicht. Nach нет ändert sich das Nomen: брат, aber нет брата."), examples: ["У меня есть сестра.", "У меня нет брата.|I don’t have a brother.|Ich habe keinen Bruder."] }),
      paradigm([say("who", "wer"), say("has", "hat")], [["я", "у {!меня} есть"], ["ты", "у {тебя} есть"], ["он", "у {него} есть"], ["она", "у {неё} есть"], ["мы", "у {нас} есть"], ["вы", "у {вас} есть"]]),
      build(["У_тебя есть брат?", "У_меня есть время.", "У_вас есть деньги?"]),
      fill(["У меня {есть} кот.|I have a cat.|Ich habe einen Kater.", "У меня {нет} времени.|I have no time.|Ich habe keine Zeit.", "У нас есть {молоко}?"], { extra: ["да"] }),
    ],
  },
  {
    id: "a1-20", ru: "Еда и напитки", title: say("Food and drinks", "Essen und Trinken"), cover: "еда", tone: "red",
    tasks: [
      board(say("What can you drink? Cross it out.", "Was kann man trinken? Kreuze es an."), ["вода", "чай", "сок", "молоко"], ["хлеб", "сыр", "рыба", "торт", "яблоко", "мясо", "лимон", "картошка"]),
      sort([[say("breakfast", "Frühstück"), ["каша", "яйца", "кофе", "хлеб"]], [say("fruit and vegetables", "Obst und Gemüse"), ["яблоко", "огурцы", "лимон", "морковь"]]]),
      fill(["Я не ем {мясо}.", "Хочешь {яблоко}?", "Это сахар или {соль}?", "Очень {вкусно}!"], { extra: ["далеко"] }),
    ],
  },
  {
    id: "a1-21", ru: "Моя квартира", title: say("My flat", "Meine Wohnung"), cover: "дом", tone: "red",
    tasks: [
      match([["кухня", say("Here you cook.", "Hier kochst du.")], ["ванная", say("Here you have a shower.", "Hier duschst du.")], ["спальня", say("Here you sleep.", "Hier schläfst du.")], ["балкон", say("Here you see the street.", "Hier siehst du die Straße.")]], { how: say("Which part of the flat is it?", "Welcher Teil der Wohnung ist das?") }),
      pictureGaps(["ванна: Это {ванна}.", "диван: Это {диван}.", "лампа: Это {лампа}.", "зеркало: Это {зеркало}."], { how: nameIt, size: "sm", extra: ["стол"] }),
      story("У меня новая {квартира}. Кухня большая, а комната {маленькая}. На {столе} стоит лампа. Мой кот спит на {диване}. Мне очень {нравится}!", { extra: ["дома"] }),
      truth([["Квартира новая.|The flat is new.|Die Wohnung ist neu.", true], ["Кухня маленькая.|The kitchen is small.|Die Küche ist klein.", false], ["Кот спит на диване.|The cat sleeps on the sofa.|Der Kater schläft auf dem Sofa.", true]]),
    ],
  },
  {
    id: "a1-22", ru: "Мой день", title: say("My day", "Mein Tag"), cover: "завтрак", tone: "red",
    tasks: [
      read([{ kind: "mail", title: "Привет из Москвы!", text: "Привет, Том! Я встаю в семь часов. Утром я пью кофе и читаю. В девять я еду на работу на метро. Вечером я гуляю в парке. А ты? Маша" }], [], say("Read Masha’s mail.", "Lies Maschas Mail.")),
      choose([[say("When does Masha get up?", "Wann steht Mascha auf?"), "в шесть", "+в семь", "в девять"], [say("How does she get to work?", "Wie kommt sie zur Arbeit?"), "+на метро", "пешком", "на машине"], [say("Where is she in the evening?", "Wo ist sie am Abend?"), "дома", "в кафе", "+в парке"]]),
      fill(["{Утром} я пью кофе.", "{Днём} я работаю.|In the daytime I work.|Tagsüber arbeite ich.", "{Вечером} я дома.", "{Ночью} я сплю."], { how: say("When? Complete.", "Wann? Ergänze.") }),
      write({ how: say("Answer Masha: what do you do in the morning and in the evening?", "Antworte Mascha: Was machst du morgens und abends?"), help: ["Я встаю в …", "Утром я …", "Вечером я …"], lines: 3, model: "Привет, Маша! Я встаю в восемь. Утром я пью чай. Вечером я слушаю музыку." }),
    ],
  },
  {
    id: "a1-23", ru: "Какая погода?", title: say("Weather and seasons", "Wetter und Jahreszeiten"), cover: "дождь", tone: "teal",
    tasks: [
      match([[{ show: "зима" }, "холодно"], [{ show: "дождь" }, "идёт дождь"], [{ show: "солнечно" }, "солнечно"], [{ show: "ветер" }, "ветер"]], { how: say("What is the weather like?", "Wie ist das Wetter?") }),
      match([["зима", say("winter", "Winter")], ["весна", say("spring", "Frühling")], ["лето", say("summer", "Sommer")], ["осень", say("autumn", "Herbst")]], { how: say("Connect the seasons.", "Verbinde die Jahreszeiten."), variant: "across" }),
      fill(["Зимой {холодно}.|It is cold in winter.|Im Winter ist es kalt.", "Летом {жарко}.|It is hot in summer.|Im Sommer ist es heiß.", "Сегодня идёт {дождь}.|It is raining today.|Heute regnet es.", "Где мой {зонт}?|Where is my umbrella?|Wo ist mein Regenschirm?"], { extra: ["сыр"] }),
    ],
  },
  {
    id: "a1-24", ru: "Какой? Какая? Какое?", title: say("Colours and adjectives", "Farben und Adjektive"), cover: "мяч", tone: "teal",
    tasks: [
      rule({ title: say("The adjective follows the noun", "Das Adjektiv richtet sich nach dem Nomen"), text: say("он: -ый, -ий or -ой, она: -ая, оно: -ое, plural: -ые or -ие.", "он: -ый, -ий oder -ой, она: -ая, оно: -ое, Plural: -ые oder -ие."), table: { head: ["он", "она", "оно", say("plural", "Plural")], rows: [["новый дом", "новая книга", "новое окно", "новые часы"]] } }),
      fill(["{красный} шар|a red balloon|ein roter Ballon", "{красная} машина|a red car|ein rotes Auto", "{красное} яблоко|a red apple|ein roter Apfel", "{красные} розы|red roses|rote Rosen"], { how: say("Red, but in which form?", "Rot, aber in welcher Form?") }),
      choose([["… город", "+большой", "большая", "большое"], ["… погода", "хороший", "+хорошая", "хорошее"], ["… молоко", "холодный", "холодная", "+холодное"], ["… друзья", "старый", "старая", "+старые"]], pickForm),
      match([["белый", say("white", "weiß")], ["чёрный", say("black", "schwarz")], ["синий", say("blue", "blau")], ["зелёный", say("green", "grün")], ["жёлтый", say("yellow", "gelb")]], { how: say("Connect the colours.", "Verbinde die Farben.") }),
    ],
  },
  {
    id: "a1-25", ru: "Как ты себя чувствуешь?", title: say("Feelings and health", "Gefühle und Gesundheit"), cover: "врач", tone: "teal",
    tasks: [
      match([[{ show: "холодно" }, "Мне холодно."], [{ show: "жарко" }, "Мне жарко."], [{ show: "спать" }, "Я хочу спать."], [{ show: "насморк" }, "У меня насморк."]], { how: say("How do they feel?", "Wie geht es ihnen?") }),
      dialogue(["Врач: Что у вас {болит}?|Where does it hurt?|Was tut Ihnen weh?", "Том: У меня болит {голова}.", "Врач: А {температура} есть?|Do you have a temperature?|Haben Sie auch Fieber?", "Том: Да, и мне {холодно}.|Yes, and I am cold.|Ja, und mir ist kalt."], { extra: ["книга"] }),
      whichWord(["рука: рука нога", "ухо: нос ухо", "зуб: зуб язык", "нога: нога ухо", "нос: рука нос", "палец: палец зуб"], say("Which part of the body is it?", "Welcher Körperteil ist das?")),
    ],
  },
  {
    id: "a1-26", ru: "В магазине", title: say("Shopping", "Einkaufen"), cover: "магазин", tone: "violet",
    tasks: [
      dialogue(["Анна: У вас {есть} свежий хлеб?|Do you have fresh bread?|Haben Sie frisches Brot?", "Продавец: Да. Что {ещё}?|Yes. What else?|Ja. Was noch?", "Анна: Дайте, {пожалуйста}, сыр.|Give me some cheese, please.|Geben Sie mir bitte Käse.", "Продавец: Пакет {нужен}?|Do you need a bag?|Brauchen Sie eine Tüte?", "Анна: Нет, {спасибо}.|No, thanks.|Nein, danke."], { extra: ["никогда"] }),
      sort([[say("clothes", "Kleidung"), ["куртка", "юбка", "шапка", "рубашка"]], [say("food", "Lebensmittel"), ["хлеб", "сыр", "мясо", "картошка"]]]),
      match([["Это дорого.", say("It is expensive.", "Das ist teuer.")], ["Это дёшево.", say("It is cheap.", "Das ist billig.")], ["Где касса?", say("Where is the checkout?", "Wo ist die Kasse?")], ["Можно примерить?", say("Can I try it on?", "Kann ich das anprobieren?")]]),
    ],
  },
  {
    id: "a1-27", ru: "Вчера, сегодня, завтра", title: say("Yesterday, today, tomorrow", "Gestern, heute, morgen"), cover: "часы", tone: "violet",
    tasks: [
      rule({ title: say("The past shows the gender", "Die Vergangenheit zeigt das Geschlecht"), text: say("он: -л, она: -ла, оно: -ло, они: -ли. A woman says я была, a man я был.", "он: -л, она: -ла, оно: -ло, они: -ли. Eine Frau sagt я была, ein Mann я был."), examples: ["Он был дома.", "Она была здесь."] }),
      paradigm([say("today", "heute"), "он", "она", "они"], [["читает", "{!читал}", "{читала}", "{читали}"], ["работает", "{работал}", "{работала}", "{работали}"]]),
      fill(["Вчера мы {были} дома.", "Сегодня я {работаю}.|Today I am working.|Heute arbeite ich.", "Завтра я {буду} дома.", "Всё {будет} хорошо."], { extra: ["был"] }),
      sort([["вчера", ["была", "читал", "работали"]], ["сегодня", ["читаю", "работаем", "живёт"]], ["завтра", ["буду", "куплю", "будет"]]], { how: say("When is it?", "Wann ist das?") }),
    ],
  },
  {
    id: "a1-28", ru: "Вопросы", title: say("Question words", "Fragewörter"), cover: "эхо", tone: "violet",
    tasks: [
      match([["кто", say("who", "wer")], ["что", say("what", "was")], ["где", say("where", "wo")], ["куда", say("where to", "wohin")], ["когда", say("when", "wann")], ["почему", say("why", "warum")]]),
      fill(["{Где} ты живёшь? В Берлине.|Where do you live? In Berlin.|Wo wohnst du? In Berlin.", "{Сколько} это стоит? Сто рублей.|How much is it? A hundred rubles.|Was kostet das? Hundert Rubel.", "{Когда} завтрак? В восемь.|When is breakfast? At eight.|Wann gibt es Frühstück? Um acht.", "{Почему} ты дома? Я устал.|Why are you at home? I am tired.|Warum bist du zu Hause? Ich bin müde.", "{Как} тебя зовут? Саша.|What’s your name? Sasha.|Wie heißt du? Sascha."], { how: say("Which question word fits?", "Welches Fragewort passt?"), extra: ["кто"] }),
      build(["Где ты живёшь?|Where do you live?|Wo wohnst du?", "Сколько это стоит?", "Что ты делаешь?"]),
    ],
  },
  {
    id: "a1-29", ru: "Один – много", title: say("The plural", "Der Plural"), cover: "звезда", tone: "green",
    tasks: [
      rule({ title: say("Ы, и or а", "Ы, и oder а"), text: say("он and она words take ы, after г, к, х, ж, ч, ш, щ and for soft endings и. Most оно words take а.", "Wörter mit он und она bekommen ы, nach г, к, х, ж, ч, ш, щ und bei weichem Ende и. Die meisten mit оно bekommen а."), table: { head: ["-ы", "-и", "-а"], rows: [["стол – столы", "книга – книги", "окно – окна"]] } }),
      forms(["звезда – {!звёзды}", "кот – {коты}", "машина – {машины}", "ключ – {ключи}", "собака – {собаки}", "письмо – {письма}"], { how: say("One and many. Write the plural.", "Eins und viele. Schreib den Plural.") }),
      match([["друг", "друзья"], ["брат", "братья"], ["ребёнок", "дети"], ["человек", "люди"]], { how: say("These are irregular. Connect them.", "Diese sind unregelmäßig. Verbinde sie."), variant: "across" }),
      choose([["два …", "+кота", "коты"], ["Это мои …", "ключ", "+ключи"], ["Где мои …?", "+очки", "очко"]], pickForm),
    ],
  },
  {
    id: "a1-30", ru: "Сообщение", title: say("Chatting with a friend", "Mit einer Freundin schreiben"), cover: "письмо", tone: "green",
    tasks: [
      read(
        [
          { kind: "chat", title: "Маша", text: "Привет! Ты завтра свободен? Идём в кино!" },
          { kind: "chat", title: "Мама", text: "Купи, пожалуйста, хлеб и молоко." },
          { kind: "chat", title: "Макс", text: "Я на вокзале. Поезд в шесть. А где ты?" },
        ],
        [[say("Someone is waiting at the station.", "Jemand wartet am Bahnhof."), "C"], [say("Someone needs something from the shop.", "Jemand braucht etwas aus dem Laden."), "B"], [say("Someone wants to do something with you.", "Jemand möchte etwas mit dir unternehmen."), "A"]],
      ),
      match([["Идём в кино!", "Отлично! Когда?"], ["Купи хлеб!", "Хорошо, мама."], ["Где ты?", "Я уже еду."], ["Спасибо!", "Пожалуйста!"]], { how: say("Which reply fits?", "Welche Antwort passt?") }),
      write({ how: say("Answer Masha.", "Antworte Mascha."), situation: "Привет! Ты завтра свободен? Идём в кино!", points: [say("Do you have time?", "Hast du Zeit?"), say("When do you meet?", "Wann trefft ihr euch?")], help: ["Да, я свободен / свободна.", "Извини, завтра я работаю.", "Давай в семь часов."], lines: 3, model: "Привет, Маша! Да, завтра я свободен. Давай в семь часов. До завтра!" }),
    ],
  },
  {
    id: "a1-31", ru: "Я это знаю!", title: say("What you can do now", "Das kannst du jetzt"), cover: "звезда", tone: "green",
    tasks: [
      choose([["Меня … Анна.", "+зовут", "зовёт", "звать"], ["Я живу в …", "Москва", "+Москве", "Москву"], ["Это … сестра.", "мой", "+моя", "моё"], ["Я хочу …", "вода", "+воду", "воде"], ["Они … по-русски.", "говорю", "говорит", "+говорят"], ["Вчера она … дома.", "был", "+была", "было"]], pickForm),
      fill(["Извините, {где} туалет?", "У меня {есть} сестра.", "Сколько это {стоит}?", "Я не {понимаю}."], { extra: ["куда"] }),
      check([say("introduce myself and say where I am from.", "mich vorstellen und sagen, woher ich komme."), say("order something and ask for the price.", "etwas bestellen und nach dem Preis fragen."), say("ask for the way and the time.", "nach dem Weg und der Uhrzeit fragen."), say("talk about my day and my family.", "von meinem Tag und meiner Familie erzählen.")]),
    ],
  },
]
