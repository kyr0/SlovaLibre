import {
  build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, read, rule, say, sort, truth, write,
  type Sheet,
} from "./sheet"

const pickForm = say("Which form is right?", "Welche Form ist richtig?")
const inOrder = say("Put the conversation in order.", "Bring das Gespräch in die richtige Reihenfolge.")
const genitive = say("What is missing? Write the genitive.", "Was fehlt? Schreib den Genitiv.")
/** The cases, both aspects and longer talks, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const a2Sheets: Sheet[] = [
  {
    id: "a2-01", ru: "Что ты любишь делать?", title: say("Hobbies", "Hobbys"), cover: "гитара", tone: "teal",
    tasks: [
      rule({ title: say("Two ways to say “play”", "Zweimal „spielen“"), text: say("Sports and games take играть в, instruments играть на with an е at the end.", "Bei Sport und Spielen steht играть в, bei Instrumenten играть на mit einem е am Ende."), examples: ["Дима играет в футбол.|Dima plays football.|Dima spielt Fußball.", "Лена играет на гитаре.|Lena plays the guitar.|Lena spielt Gitarre."] }),
      sort([["играть в …", ["футбол", "теннис", "шахматы", "карты"]], ["играть на …", ["гитаре", "скрипке", "флейте", "пианино"]]], { how: say("В or на? Sort.", "В oder на? Sortiere.") }),
      fill(["По вечерам я {читаю} книги.|In the evenings I read books.|Abends lese ich Bücher.", "Летом мы {плаваем} в озере.|In summer we swim in the lake.|Im Sommer schwimmen wir im See.", "Дима {фотографирует} город.|Dima takes photos of the city.|Dima fotografiert die Stadt.", "Дети {катаются} на велосипеде.|The children ride their bikes.|Die Kinder fahren Rad.", "Ты очень вкусно {готовишь}!|You cook very well!|Du kochst sehr lecker!"], { extra: ["плаваю"] }),
      write({ how: say("What do you do in your free time?", "Was machst du in deiner Freizeit?"), help: ["В свободное время я …", "Я люблю …", "Я играю в … / на …"], lines: 3, model: "В свободное время я читаю и слушаю музыку. Я играю на пианино. По субботам мы с братом играем в футбол." }),
    ],
  },
  {
    id: "a2-02", ru: "Нет сахара", title: say("The genitive: what is missing", "Der Genitiv: Was fehlt?"), cover: "сахар", tone: "teal",
    tasks: [
      rule({ title: say("After нет, без, для, из, у and после", "Nach нет, без, для, из, у und после"), text: say("These words take the genitive. Он and оно words get а or я, она words ы or и.", "Nach diesen Wörtern steht der Genitiv. Он und оно bekommen а oder я, она bekommt ы oder и."), table: { head: ["он", "она", "оно"], rows: [["хлеб – хлеба", "вода – воды", "молоко – молока"], ["чай – чая", "соль – соли", "море – моря"]] } }),
      forms(["сахар – нет {!сахара}", "билет – нет {билета}", "машина – нет {машины}", "соль – нет {соли}", "молоко – нет {молока}", "время – нет {времени}"], { how: genitive }),
      fill(["Кофе {без} молока, пожалуйста.|A coffee without milk, please.|Einen Kaffee ohne Milch, bitte.", "Это подарок {для} сестры.|This is a present for my sister.|Das ist ein Geschenk für meine Schwester.", "Я приехал {из} Германии.|I came from Germany.|Ich bin aus Deutschland gekommen.", "{После} работы мы идём в кино.|After work we are going to the cinema.|Nach der Arbeit gehen wir ins Kino.", "Вчера я был {у} врача.|Yesterday I was at the doctor’s.|Gestern war ich beim Arzt."], { how: say("Which preposition fits?", "Welche Präposition passt?"), extra: ["на"] }),
      choose([["Это машина моего …", "+брата", "брат", "брату"], ["Чашку …, пожалуйста.", "чай", "+чая", "чаем"], ["Где ключ от …?", "комната", "+комнаты", "комнату"], ["Сегодня нет …", "дождь", "дождю", "+дождя"]], pickForm),
    ],
  },
  {
    id: "a2-03", ru: "Сколько? Много!", title: say("The genitive plural after numbers", "Der Genitiv Plural nach Zahlen"), cover: "яйца", tone: "teal",
    tasks: [
      rule({ title: say("From 5 on and after много, мало, сколько", "Ab 5 und nach много, мало, сколько"), text: say("Он words get ов, after ж, ч, ш, щ and ь they get ей. Most она and оно words lose their ending: книга, пять книг.", "Он-Wörter bekommen ов, nach ж, ч, ш, щ und ь aber ей. Die meisten она- und оно-Wörter verlieren ihre Endung: книга, пять книг.") }),
      forms(["стол – пять {!столов}", "книга – десять {книг}", "врач – много {врачей}", "яблоко – шесть {яблок}", "день – семь {дней}", "чашка – пять {чашек}"], { how: say("Write the form after the number.", "Schreib die Form nach der Zahl.") }),
      choose([["Один стол, два …", "+стола", "столов", "столы"], ["Одна книга, пять …", "книги", "+книг", "книга"], ["Один час, десять …", "часа", "час", "+часов"], ["Одно окно, три …", "+окна", "окон", "окно"]], pickForm),
      fill(["У меня много {друзей}.|I have many friends.|Ich habe viele Freunde.", "В группе десять {человек}.|There are ten people in the group.|In der Gruppe sind zehn Personen.", "Сколько {лет} твоему сыну?|How old is your son?|Wie alt ist dein Sohn?", "У нас мало {времени}.|We don’t have much time.|Wir haben wenig Zeit.", "Дайте шесть {яиц}, пожалуйста.|Six eggs, please.|Geben Sie mir bitte sechs Eier."], { how: say("You often need these forms. Complete the sentences.", "Diese Formen brauchst du oft. Ergänze die Sätze.") }),
    ],
  },
  {
    id: "a2-04", ru: "Кому?", title: say("The dative: to whom?", "Der Dativ: Wem?"), cover: "письмо", tone: "teal",
    tasks: [
      rule({ title: say("Who gets something?", "Wer bekommt etwas?"), text: say("Кому? asks for this person. Он words get у or ю, она words get е.", "Кому? fragt nach dieser Person. Он bekommt у oder ю, она bekommt е."), table: { head: ["кто?", "кому?"], rows: [["брат, учитель", "брату, учителю"], ["мама, Таня", "маме, Тане"]] } }),
      fill(["Я звоню {маме}.|I am calling Mum.|Ich rufe Mama an.", "Мы помогаем {другу}.|We are helping a friend.|Wir helfen einem Freund.", "Он купил {сестре} цветы.|He bought his sister flowers.|Er hat seiner Schwester Blumen gekauft.", "Покажите {врачу} руку.|Show the doctor your hand.|Zeigen Sie dem Arzt die Hand."], { extra: ["друга"] }),
      paradigm(["кто?", "кому?"], [["я", "{!мне}"], ["ты", "{тебе}"], ["он", "{ему}"], ["она", "{ей}"], ["мы", "{нам}"], ["вы", "{вам}"], ["они", "{им}"]]),
      choose([["… нужна помощь.", "Я", "+Мне", "Меня"], ["Сколько … лет?", "ты", "тебя", "+тебе"], ["… нравится этот город.", "+Ему", "Он", "Его"], ["Что подарить …?", "мама", "+маме", "маму"]], pickForm),
    ],
  },
  {
    id: "a2-05", ru: "С кем? Чем?", title: say("The instrumental: with whom, with what?", "Der Instrumental: Mit wem? Womit?"), cover: "друг", tone: "rose",
    tasks: [
      rule({ title: say("Company with с, tools without", "Begleitung mit с, Werkzeug ohne"), text: say("Он and оно words get ом or ем, она words ой or ей.", "Он und оно bekommen ом oder ем, она bekommt ой oder ей."), examples: ["Я иду в кино с другом.|I am going to the cinema with a friend.|Ich gehe mit einem Freund ins Kino.", "Я пишу ручкой.|I write with a pen.|Ich schreibe mit einem Stift."] }),
      forms(["брат – с {!братом}", "мама – с {мамой}", "сахар – с {сахаром}", "Таня – с {Таней}", "молоко – с {молоком}", "врач – с {врачом}"], { how: say("With whom, with what? Write the form.", "Mit wem oder womit? Schreib die Form.") }),
      match([["резать хлеб", "ножом"], ["писать письмо", "ручкой"], ["чистить зубы", "щёткой"], ["есть суп", "ложкой"]], { how: say("What do you use? Connect.", "Womit machst du das? Verbinde.") }),
      fill(["Она работает {врачом}.|She works as a doctor.|Sie arbeitet als Ärztin.", "Он хочет стать {учителем}.|He wants to become a teacher.|Er möchte Lehrer werden.", "Мы говорили с {соседкой}.|We talked to the neighbour.|Wir haben mit der Nachbarin gesprochen.", "Чай с {лимоном}, пожалуйста.|Tea with lemon, please.|Einen Tee mit Zitrone, bitte.", "Я еду {поездом}.|I am going by train.|Ich fahre mit dem Zug."], { extra: ["лимон"] }),
    ],
  },
  {
    id: "a2-06", ru: "О чём вы говорите?", title: say("Talking about something", "Über etwas sprechen"), cover: "книга", tone: "rose",
    tasks: [
      rule({ title: say("О and the prepositional case", "О und der Präpositiv"), text: say("After о the noun looks as in в городе, на работе: mostly with е. Before а, и, о, у and э you say об.", "Nach о sieht das Nomen aus wie in в городе, на работе: meist mit е. Vor а, и, о, у und э heißt es об."), examples: ["Мы говорим о работе.|We are talking about work.|Wir sprechen über die Arbeit.", "Я думаю об отпуске.|I am thinking about my holiday.|Ich denke an den Urlaub."] }),
      choose([["Расскажи … семье!", "+о", "об"], ["Он думает … экзамене.", "о", "+об"], ["Мы говорили … Италии.", "о", "+об"], ["Это книга … любви.", "+о", "об"]], say("О or об?", "О oder об?")),
      paradigm(["кто?", "о ком?"], [["я", "обо {!мне}"], ["ты", "о {тебе}"], ["он", "о {нём}"], ["она", "о {ней}"], ["мы", "о {нас}"], ["они", "о {них}"]]),
      fill(["Мы говорили о {погоде}.|We talked about the weather.|Wir haben über das Wetter gesprochen.", "Она рассказывает о {детях}.|She talks about the children.|Sie erzählt von den Kindern.", "Статья о {Москве} очень интересная.|The article about Moscow is very interesting.|Der Artikel über Moskau ist sehr interessant.", "Зимой я мечтаю о {море}.|In winter I dream of the sea.|Im Winter träume ich vom Meer."], { extra: ["погода"] }),
    ],
  },
  {
    id: "a2-07", ru: "Кого ты видишь?", title: say("The accusative: people and animals", "Der Akkusativ: Personen und Tiere"), cover: "кошка", tone: "rose",
    tasks: [
      rule({ title: say("Alive or not?", "Lebendig oder nicht?"), text: say("With people and animals, он words look as in the genitive: брат, я вижу брата. With things nothing changes: дом, я вижу дом.", "Bei Personen und Tieren sehen он-Wörter aus wie im Genitiv: брат, я вижу брата. Bei Dingen ändert sich nichts: дом, я вижу дом.") }),
      sort([["Кого?", ["брата", "кота", "врача", "друга"]], ["Что?", ["дом", "поезд", "мост", "телефон"]]], { how: say("I see … Who or what? Sort.", "Ich sehe … Wen oder was? Sortiere.") }),
      forms(["папа – {!папу}", "сын – {сына}", "сестра – {сестру}", "Максим – {Максима}", "учитель – {учителя}", "автобус – {автобус}"], { how: say("Whom or what do you see? Write the form.", "Wen oder was siehst du? Schreib die Form.") }),
      build(["Я жду брата.|I am waiting for my brother.|Ich warte auf meinen Bruder.", "Ты знаешь этого врача?|Do you know this doctor?|Kennst du diesen Arzt?", "Мы встретили Машу в_парке.;Мы встретили в_парке Машу.;В_парке мы встретили Машу.|We met Masha in the park.|Wir haben Mascha im Park getroffen."]),
    ],
  },
  {
    id: "a2-08", ru: "Меня, мне, со мной", title: say("Pronouns in all cases", "Pronomen in allen Fällen"), cover: "зеркало", tone: "rose",
    tasks: [
      paradigm(["кто?", "кого?", "кому?", "с кем?"], [["я", "{!меня}", "{мне}", "со {мной}"], ["ты", "{тебя}", "{тебе}", "с {тобой}"], ["он", "{его}", "{ему}", "с {ним}"], ["она", "{её}", "{ей}", "с {ней}"], ["мы", "{нас}", "{нам}", "с {нами}"], ["вы", "{вас}", "{вам}", "с {вами}"]]),
      choose([["Пойдём … в кино!", "со мне", "+со мной", "со меня"], ["Я жду … у входа.", "+тебя", "тебе", "тобой"], ["Можно … помочь?", "вас", "+вам", "вами"], ["Мы давно … не видели.", "+его", "ему", "он"]], pickForm),
      dialogue(["Лена: Дима, помоги {мне}, пожалуйста.|Dima, help me, please.|Dima, hilf mir bitte.", "Дима: Конечно! Что {тебе} нужно?|Of course! What do you need?|Klar! Was brauchst du?", "Лена: Мама приехала. Я хочу {её} встретить.|Mum has arrived. I want to meet her.|Mama ist angekommen. Ich möchte sie abholen.", "Дима: Хорошо, я поеду с {тобой}.|Good, I’ll go with you.|Gut, ich fahre mit dir."], { extra: ["меня"] }),
    ],
  },
  {
    id: "a2-09", ru: "Делать и сделать", title: say("Two verbs for one action", "Zwei Verben für eine Handlung"), cover: "часы", tone: "blue",
    tasks: [
      rule({ title: say("Action or result?", "Handlung oder Ergebnis?"), text: say("Делать describes the action: how long, how often. Сделать names the result: it is done.", "Делать beschreibt die Handlung: wie lange, wie oft. Сделать nennt das Ergebnis: Es ist fertig."), examples: ["Я читал книгу весь вечер.|I was reading the book all evening.|Ich habe den ganzen Abend in dem Buch gelesen.", "Я прочитал книгу.|I have finished the book.|Ich habe das Buch ausgelesen."] }),
      match([["делать", "сделать"], ["читать", "прочитать"], ["писать", "написать"], ["покупать", "купить"], ["говорить", "сказать"], ["видеть", "увидеть"]], { how: say("Which verbs belong together?", "Welche Verben gehören zusammen?"), variant: "across" }),
      sort([["делать", ["долго", "часто", "каждый день", "два часа"]], ["сделать", ["вдруг", "сразу", "за час", "наконец"]]], { how: say("Which words go with which verb?", "Welche Wörter passen zu welchem Verb?") }),
      choose([["Вчера я весь день … дом.", "убрала", "+убирала"], ["Ура! Я наконец … экзамен!", "сдавала", "+сдала"], ["Каждое утро он … кофе.", "+пил", "выпил"], ["Мы два часа … автобус.", "+ждали", "подождали"]], say("Action or result?", "Handlung oder Ergebnis?")),
    ],
  },
  {
    id: "a2-10", ru: "Что ты сделал?", title: say("What you have finished", "Was du geschafft hast"), cover: "посуду", tone: "blue",
    tasks: [
      forms(["мыть – {!помыть}", "готовить – {приготовить}", "звонить – {позвонить}", "учить – {выучить}", "пить – {выпить}", "строить – {построить}"], { how: say("Write the verb for the finished action.", "Schreib das Verb für die fertige Handlung.") }),
      paradigm([nothing, "он", "она", "они"], [["купить", "{!купил}", "{купила}", "{купили}"], ["прийти", "{пришёл}", "{пришла}", "{пришли}"], ["взять", "{взял}", "{взяла}", "{взяли}"]]),
      read([{ kind: "chat", title: "Оля", text: "Лена, привет! Я уже купила хлеб, помыла посуду и позвонила бабушке. Ужин я ещё не приготовила. Приготовь, пожалуйста, рыбу!" }], [], say("Read the message.", "Lies die Nachricht.")),
      truth([["Оля купила хлеб.|Olya has bought bread.|Olja hat Brot gekauft.", true], ["Посуда ещё грязная.|The dishes are still dirty.|Das Geschirr ist noch schmutzig.", false], ["Оля приготовила ужин.|Olya has made dinner.|Olja hat das Abendessen gekocht.", false], ["Сегодня на ужин рыба.|There is fish for dinner today.|Heute gibt es Fisch zum Abendessen.", true]]),
    ],
  },
  {
    id: "a2-11", ru: "Что ты будешь делать?", title: say("Plans for the future", "Pläne für die Zukunft"), cover: "чемодан", tone: "blue",
    tasks: [
      rule({ title: say("Two futures", "Zweimal Zukunft"), text: say("For something that lasts or repeats, use буду with the verb: я буду читать. For a result one word is enough: я прочитаю.", "Dauert etwas länger oder wiederholt es sich, steht буду mit dem Verb: я буду читать. Für ein Ergebnis reicht ein Wort: я прочитаю.") }),
      paradigm([nothing, "читать", "прочитать"], [["я", "{!буду} читать", "{прочитаю}"], ["ты", "{будешь} читать", "{прочитаешь}"], ["он, она", "{будет} читать", "{прочитает}"], ["мы", "{будем} читать", "{прочитаем}"], ["вы", "{будете} читать", "{прочитаете}"], ["они", "{будут} читать", "{прочитают}"]]),
      fill(["Летом мы {будем} жить у моря.|In summer we’ll live by the sea.|Im Sommer werden wir am Meer wohnen.", "Подожди, я {скажу} маме.|Wait, I’ll tell Mum.|Warte, ich sage es Mama.", "Когда ты {придёшь} домой?|When will you come home?|Wann kommst du nach Hause?", "Завтра он {купит} билеты.|Tomorrow he will buy the tickets.|Morgen kauft er die Fahrkarten."], { extra: ["буду"] }),
      write({ how: say("What are your plans for the weekend?", "Was hast du am Wochenende vor?"), help: ["В субботу я буду …", "Вечером мы …", "Я куплю / приготовлю / посмотрю …"], lines: 3, model: "В субботу я буду отдыхать. Вечером я приготовлю пиццу. В воскресенье мы поедем к бабушке." }),
    ],
  },
  {
    id: "a2-12", ru: "Идти или ходить?", title: say("Once or often: verbs of motion", "Jetzt oder oft: Verben der Bewegung"), cover: "метро", tone: "blue",
    tasks: [
      rule({ title: say("One way or there and back", "Hin oder hin und zurück"), text: say("Идти and ехать: in one direction, right now. Ходить and ездить: often, there and back, or in general.", "Идти und ехать: in eine Richtung, gerade jetzt. Ходить und ездить: oft, hin und zurück oder allgemein."), table: { head: [nothing, say("now", "jetzt"), say("often", "oft")], rows: [[say("on foot", "zu Fuß"), "я иду", "я хожу"], [say("by car, bus, train", "mit Auto, Bus, Zug"), "я еду", "я езжу"]] } }),
      choose([["Смотри, Маша … к нам!", "+идёт", "ходит"], ["Я каждый день … в школу.", "иду", "+хожу"], ["Летом мы часто … к морю.", "едем", "+ездим"], ["Алло! Я сейчас … в поезде.", "+еду", "езжу"], ["Ребёнку год, и он уже …!", "идёт", "+ходит"]], say("Which verb fits?", "Welches Verb passt?")),
      paradigm([nothing, "ходить", "ездить"], [["я", "{!хожу}", "{езжу}"], ["ты", "{ходишь}", "{ездишь}"], ["он, она", "{ходит}", "{ездит}"], ["мы", "{ходим}", "{ездим}"], ["они", "{ходят}", "{ездят}"]]),
      build(["По_субботам мы ходим в_кино.;Мы ходим в_кино по_субботам.;Мы по_субботам ходим в_кино.|On Saturdays we go to the cinema.|Samstags gehen wir ins Kino.", "Ты часто ездишь в_Берлин?|Do you often go to Berlin?|Fährst du oft nach Berlin?", "Куда ты сейчас едешь?;Куда ты едешь сейчас?|Where are you going right now?|Wohin fährst du gerade?"]),
    ],
  },
  {
    id: "a2-13", ru: "Приходить и уходить", title: say("Coming and leaving", "Kommen und gehen"), cover: "дверь", tone: "violet",
    tasks: [
      rule({ title: say("The prefix shows the direction", "Die Vorsilbe zeigt die Richtung"), text: say("It stands before the verb and changes its meaning.", "Sie steht vor dem Verb und verändert seine Bedeutung."), table: { head: [say("prefix", "Vorsilbe"), say("meaning", "Bedeutung"), say("examples", "Beispiele")], rows: [["при-", say("to arrive", "ankommen"), "прийти, приехать"], ["у-", say("to leave", "weggehen"), "уйти, уехать"], ["в-", say("into", "hinein"), "войти, въехать"], ["вы-", say("out of", "hinaus"), "выйти, выехать"]] } }),
      match([["прийти", "уйти"], ["войти", "выйти"], ["приехать", "уехать"], ["открыть", "закрыть"]], { how: say("Connect the opposites.", "Verbinde die Gegenteile."), variant: "across" }),
      fill(["Поезд {приехал} в шесть.|The train arrived at six.|Der Zug ist um sechs angekommen.", "Мама уже {ушла} на работу.|Mum has already left for work.|Mama ist schon zur Arbeit gegangen.", "Можно {войти}?|May I come in?|Darf ich hereinkommen?", "Вы сейчас {выходите}?|Are you getting off now?|Steigen Sie jetzt aus?"], { extra: ["пришли"] }),
      choose([["Лены нет дома, она …", "пришла", "+ушла"], ["Гости …! Открой дверь!", "+пришли", "ушли"], ["Мы … из дома и сели в такси.", "вошли", "+вышли"], ["Он … из Берлина в Москву навсегда.", "+уехал", "въехал"]], say("Which prefix fits?", "Welche Vorsilbe passt?")),
    ],
  },
  {
    id: "a2-14", ru: "Приходи в гости!", title: say("Inviting and visiting", "Einladen und besuchen"), cover: "торт", tone: "violet",
    tasks: [
      order(["Привет, Лена! Ты свободна в субботу?|Hi, Lena! Are you free on Saturday?|Hallo, Lena! Hast du am Samstag Zeit?", "Да. А что?|Yes. Why?|Ja. Warum fragst du?", "Приходи к нам в гости!|Come and visit us!|Komm uns doch besuchen!", "С удовольствием! Во сколько?|I’d love to! What time?|Sehr gern! Um wie viel Uhr?", "В шесть часов.|At six o’clock.|Um sechs Uhr.", "Отлично, я принесу торт.|Great, I’ll bring a cake.|Super, ich bringe eine Torte mit."], inOrder),
      sort([[say("You accept.", "Du sagst zu."), ["С удовольствием!", "Конечно, приду!", "Отличная идея!"]], [say("You decline.", "Du sagst ab."), ["К сожалению, не могу.", "Извини, я занят.", "Давай в другой раз."]]], { how: say("Do you accept or decline? Sort.", "Sagst du zu oder ab? Sortiere.") }),
      match([["Проходите, пожалуйста!", say("Your guests are at the door.", "Deine Gäste stehen vor der Tür.")], ["Угощайтесь!", say("You offer something to eat.", "Du bietest etwas zu essen an.")], ["Спасибо, было очень вкусно!", say("You have finished eating.", "Du bist mit dem Essen fertig.")], ["Мне пора домой.", say("You want to leave.", "Du möchtest gehen.")]], { how: say("When do you say it?", "Wann sagst du das?") }),
      write({ how: say("Answer the invitation.", "Antworte auf die Einladung."), situation: "Привет! В субботу у меня праздник. Придёшь?", points: [say("Say that you will come.", "Sag zu."), say("Ask what time it starts.", "Frag, wann es anfängt."), say("Ask what you can bring.", "Frag, was du mitbringen kannst.")], lines: 3, model: "Привет! С удовольствием приду. Во сколько начало? Что мне принести? До субботы!" }),
    ],
  },
  {
    id: "a2-15", ru: "С днём рождения!", title: say("Dates and birthdays", "Datum und Geburtstag"), cover: "шар", tone: "violet",
    tasks: [
      rule({ title: say("What date is it? And when is it?", "Welches Datum? Und wann?"), text: say("Today’s date ends in ое: первое мая. To say when something happens, the ending is ого: первого мая. Three has its own forms: третье, третьего.", "Das Datum von heute endet auf ое: первое мая. Auf die Frage „Wann?“ endet es auf ого: первого мая. Drei hat eigene Formen: третье, третьего."), examples: ["Сегодня первое мая.|Today is the first of May.|Heute ist der erste Mai.", "Мой день рождения первого мая.|My birthday is on the first of May.|Ich habe am ersten Mai Geburtstag."] }),
      match([["первое января", say("New Year’s Day", "Neujahr")], ["восьмое марта", say("International Women’s Day", "Frauentag")], ["первое сентября", say("the first day of school in Russia", "der erste Schultag in Russland")], ["тридцать первое декабря", say("New Year’s Eve", "Silvester")]], { how: say("What day is it? Connect.", "Was ist das für ein Tag? Verbinde.") }),
      forms(["январь – в {!январе}", "март – в {марте}", "май – в {мае}", "июль – в {июле}", "октябрь – в {октябре}", "декабрь – в {декабре}"], { how: say("In which month? Write the form.", "In welchem Monat? Schreib die Form.") }),
      fill(["Сегодня {пятое} мая.|Today is the fifth of May.|Heute ist der fünfte Mai.", "Я родился {десятого} июня.|I was born on the tenth of June.|Ich bin am zehnten Juni geboren.", "С {днём} рождения!|Happy birthday!|Alles Gute zum Geburtstag!", "Желаю тебе {счастья} и здоровья!|I wish you happiness and good health!|Ich wünsche dir Glück und Gesundheit!"], { extra: ["пятого"] }),
    ],
  },
  {
    id: "a2-16", ru: "Больше, лучше, быстрее", title: say("Comparing", "Vergleichen"), cover: "жираф", tone: "violet",
    tasks: [
      rule({ title: say("Bigger than …", "Größer als …"), text: say("Most adjectives get ее: быстрый, быстрее. “Than” is чем. Without чем the genitive follows.", "Die meisten Adjektive bekommen ее: быстрый, быстрее. „Als“ heißt чем. Ohne чем folgt der Genitiv."), examples: ["Поезд быстрее, чем автобус.|The train is faster than the bus.|Der Zug ist schneller als der Bus.", "Поезд быстрее автобуса.|The train is faster than the bus.|Der Zug ist schneller als der Bus."] }),
      match([["хороший", "лучше"], ["плохой", "хуже"], ["большой", "больше"], ["маленький", "меньше"], ["дорогой", "дороже"], ["дешёвый", "дешевле"]], { how: say("These are irregular. Connect them.", "Diese sind unregelmäßig. Verbinde sie."), variant: "across" }),
      forms(["быстрый – {!быстрее}", "тёплый – {теплее}", "красивый – {красивее}", "холодный – {холоднее}", "интересный – {интереснее}", "новый – {новее}"], { how: say("Write the form with ее.", "Schreib die Form mit ее.") }),
      truth([["Зимой теплее, чем летом.|It is warmer in winter than in summer.|Im Winter ist es wärmer als im Sommer.", false], ["Самолёт быстрее поезда.|A plane is faster than a train.|Ein Flugzeug ist schneller als ein Zug.", true], ["Москва больше Берлина.|Moscow is bigger than Berlin.|Moskau ist größer als Berlin.", true], ["Чай дороже золота.|Tea is more expensive than gold.|Tee ist teurer als Gold.", false]]),
    ],
  },
  {
    id: "a2-17", ru: "Самое глубокое озеро", title: say("The biggest, the most beautiful", "Der Größte, die Schönste"), cover: "море", tone: "orange",
    tasks: [
      rule({ title: say("Самый and an adjective", "Самый und ein Adjektiv"), text: say("Самый changes like the adjective behind it.", "Самый verändert sich wie das Adjektiv dahinter."), examples: ["самый большой город|the biggest city|die größte Stadt", "самая высокая гора|the highest mountain|der höchste Berg"] }),
      fill(["Байкал – {самое} глубокое озеро в мире.|Lake Baikal is the deepest lake in the world.|Der Baikalsee ist der tiefste See der Welt.", "Волга – {самая} длинная река в Европе.|The Volga is the longest river in Europe.|Die Wolga ist der längste Fluss Europas.", "Москва – {самый} большой город в России.|Moscow is the biggest city in Russia.|Moskau ist die größte Stadt Russlands.", "Это {самые} вкусные пирожки!|These are the tastiest pies!|Das sind die leckersten Piroggen!"], { how: say("Which form of самый fits?", "Welche Form von самый passt?") }),
      read([{ kind: "news", title: "Озеро Байкал", text: "Байкал находится в Сибири. Это самое глубокое озеро в мире: его глубина больше полутора километров. Вода в нём очень чистая и холодная. Летом сюда приезжает много туристов, а зимой по льду можно ездить на машине." }], [], say("Read the text.", "Lies den Text.")),
      choose([[say("Where is the lake?", "Wo liegt der See?"), "на Волге", "+в Сибири", "в Москве"], [say("What is the water like?", "Wie ist das Wasser?"), "тёплая", "солёная", "+чистая"], [say("What can you do there in winter?", "Was kann man dort im Winter machen?"), "плавать", "+ездить по льду"]]),
    ],
  },
  {
    id: "a2-18", ru: "Что у вас болит?", title: say("At the doctor’s", "Beim Arzt"), cover: "аптека", tone: "orange",
    tasks: [
      match([["У меня болит горло.", "Пейте горячий чай."], ["Я плохо сплю.", "Не пейте вечером кофе."], ["У меня болит зуб.", "Вам нужно к зубному врачу."], ["У меня температура.", "Лежите и отдыхайте."]], { how: say("Which advice fits?", "Welcher Rat passt?") }),
      dialogue(["Врач: Здравствуйте! Что вас {беспокоит}?|Hello! What is the problem?|Guten Tag! Welche Beschwerden haben Sie?", "Максим: У меня {кашель} и насморк.|I have a cough and a cold.|Ich habe Husten und Schnupfen.", "Врач: Вы давно {болеете}?|Have you been ill for long?|Sind Sie schon lange krank?", "Максим: Уже три {дня}.|For three days now.|Schon seit drei Tagen.", "Врач: Принимайте эти {таблетки} два раза в день.|Take these tablets twice a day.|Nehmen Sie diese Tabletten zweimal am Tag."], { extra: ["дней"] }),
      choose([["У меня … голова.", "+болит", "болят"], ["У неё … ноги.", "болит", "+болят"], ["У него … спина.", "+болит", "болят"], ["У ребёнка … уши.", "болит", "+болят"]], say("One or several? Болит or болят?", "Eins oder mehrere? Болит oder болят?")),
      write({ how: say("You are ill. Write to your teacher.", "Du bist krank. Schreib an deine Lehrerin."), help: ["Я заболел / заболела.", "У меня …", "Сегодня я не приду …"], lines: 3, model: "Здравствуйте! Я заболела, у меня температура. Сегодня я не приду на урок. Извините!" }),
    ],
  },
  {
    id: "a2-19", ru: "На вокзале", title: say("At the station", "Am Bahnhof"), cover: "поезд", tone: "orange",
    tasks: [
      read([{ kind: "notice", text: "Поезд Москва – Казань отправляется с пятого пути." }, { kind: "notice", text: "Поезд из Сочи опаздывает на двадцать минут." }, { kind: "notice", text: "Касса закрыта. Билеты можно купить в автомате." }], [[say("Someone has to wait longer.", "Jemand muss länger warten."), "B"], [say("The ticket office is closed.", "Der Schalter ist geschlossen."), "C"], [say("You learn where the train leaves from.", "Du erfährst, wo der Zug abfährt."), "A"]], say("Read the signs. Which one fits?", "Lies die Hinweise. Welcher passt?")),
      fill(["Билет в Казань, {туда} и обратно.|A return ticket to Kazan.|Eine Fahrkarte nach Kasan, hin und zurück.", "С какого {пути} отправляется поезд?|Which platform does the train leave from?|Von welchem Gleis fährt der Zug ab?", "Во {сколько} мы приедем?|What time will we arrive?|Um wie viel Uhr kommen wir an?", "Это {место} свободно?|Is this seat free?|Ist dieser Platz frei?"], { extra: ["куда"] }),
      build(["Когда отправляется следующий поезд?;Когда следующий поезд отправляется?|When does the next train leave?|Wann fährt der nächste Zug?", "Мне нужно место у_окна.|I need a window seat.|Ich brauche einen Platz am Fenster.", "Поезд опаздывает на_десять_минут.|The train is ten minutes late.|Der Zug hat zehn Minuten Verspätung."]),
      order(["Я купил билет через интернет.|I bought a ticket on the internet.|Ich habe im Internet eine Fahrkarte gekauft.", "Утром я поехал на вокзал.|In the morning I went to the station.|Morgens bin ich zum Bahnhof gefahren.", "Там я нашёл свой вагон.|There I found my carriage.|Dort habe ich meinen Wagen gefunden.", "У вагона проводник проверил билет.|At the carriage the conductor checked the ticket.|Am Wagen hat der Schaffner die Fahrkarte kontrolliert.", "Вечером я был уже в Казани.|In the evening I was already in Kazan.|Abends war ich schon in Kasan."], say("Put the journey in order.", "Bring die Reise in die richtige Reihenfolge.")),
    ],
  },
  {
    id: "a2-20", ru: "В гостинице", title: say("At the hotel", "Im Hotel"), cover: "отель", tone: "orange",
    tasks: [
      dialogue(["Администратор: Добрый день! Вы {бронировали} номер?|Good afternoon! Did you book a room?|Guten Tag! Haben Sie ein Zimmer reserviert?", "Анна: Да, на {фамилию} Вебер.|Yes, under the name Weber.|Ja, auf den Namen Weber.", "Администратор: Номер на двоих, на три {ночи}?|A double room for three nights?|Ein Doppelzimmer für drei Nächte?", "Анна: Да. А {завтрак} включён?|Yes. Is breakfast included?|Ja. Ist das Frühstück inklusive?", "Администратор: Конечно. Вот ваш {ключ}.|Of course. Here is your key.|Natürlich. Hier ist Ihr Schlüssel."], { extra: ["фамилия"] }),
      match([["В ванной нет полотенца.", say("A towel is missing.", "Ein Handtuch fehlt.")], ["Не работает душ.", say("The shower is broken.", "Die Dusche ist kaputt.")], ["Соседи очень шумят.", say("It is too loud.", "Es ist zu laut.")], ["Дверь не открывается.", say("You cannot get in.", "Du kommst nicht hinein.")]], { how: say("What is wrong? Connect.", "Was stimmt nicht? Verbinde.") }),
      choose([["В номере нет воды.", "+Извините, сейчас проверим.", "Приятного аппетита!"], ["Можно оставить багаж?", "+Да, до шести вечера.", "Да, с молоком."], ["Когда завтрак?", "На третьем этаже.", "+С семи до десяти."]], say("What does the hotel answer?", "Was antwortet das Hotel?")),
      write({ how: say("Write to the hotel. You need a room.", "Schreib an das Hotel. Du brauchst ein Zimmer."), points: [say("How many people are you?", "Für wie viele Personen?"), say("From when to when?", "Von wann bis wann?"), say("Ask one question.", "Stell eine Frage.")], lines: 4, model: "Здравствуйте! Мне нужен номер на двоих с десятого по двенадцатое июля. У вас есть парковка? С уважением, Анна Вебер" }),
    ],
  },
  {
    id: "a2-21", ru: "Что надеть?", title: say("Clothes and sizes", "Kleidung und Größen"), cover: "джинсы", tone: "red",
    tasks: [
      sort([[say("in winter", "im Winter"), ["шапка", "шарф", "пальто", "перчатки"]], [say("in summer", "im Sommer"), ["шорты", "футболка", "сандалии", "купальник"]]], { how: say("When do you wear it? Sort.", "Wann trägst du das? Sortiere.") }),
      fill(["Мне нужен {размер} больше.|I need a bigger size.|Ich brauche es eine Nummer größer.", "Где {примерочная}?|Where is the fitting room?|Wo ist die Umkleidekabine?", "Эта юбка мне {мала}.|This skirt is too small for me.|Dieser Rock ist mir zu klein.", "Эти брюки мне {велики}.|These trousers are too big for me.|Diese Hose ist mir zu groß.", "Вам очень {идёт}!|It suits you very well!|Das steht Ihnen sehr gut!"], { extra: ["велик"] }),
      choose([["… куртка мне нравится.", "Этот", "+Эта", "Это"], ["… ботинки удобные.", "Эта", "Это", "+Эти"], ["… свитер очень тёплый.", "+Этот", "Эта", "Эти"], ["… платье мне идёт.", "Эта", "+Это", "Этот"]], say("Этот, эта, это or эти?", "Этот, эта, это oder эти?")),
      build(["Можно примерить эту куртку?|Can I try on this jacket?|Kann ich diese Jacke anprobieren?", "У_вас есть другой цвет?|Do you have another colour?|Haben Sie eine andere Farbe?", "Я возьму эти джинсы.|I’ll take these jeans.|Ich nehme diese Jeans."]),
    ],
  },
  {
    id: "a2-22", ru: "Можно или нельзя?", title: say("May, must, must not", "Dürfen, müssen, nicht dürfen"), cover: "стоп", tone: "red",
    tasks: [
      rule({ title: say("The person stands in the dative", "Die Person steht im Dativ"), text: say("Мне можно, мне нельзя, мне нужно never change. Должен is different: он должен, она должна, они должны.", "Мне можно, мне нельзя, мне нужно ändern sich nie. Должен ist anders: он должен, она должна, они должны."), examples: ["Мне нужно идти.|I need to go.|Ich muss gehen.", "Вам нельзя курить.|You must not smoke.|Sie dürfen nicht rauchen."] }),
      match([["Не курить!", "Здесь нельзя курить."], ["Вход свободный", "Можно войти без билета."], ["Тихо! Идёт экзамен.", "Нельзя громко говорить."], ["Сегодня закрыто", "Нужно прийти завтра."]], { how: say("What does the sign mean?", "Was bedeutet das Schild?") }),
      choose([["Анна … много работать.", "должен", "+должна", "должны"], ["Дети … спать.", "должна", "+должны", "должен"], ["… нужно отдохнуть.", "+Вам", "Вы", "Вас"], ["… здесь купаться: вода грязная.", "+Нельзя", "Можно", "Нужно"]], say("Which word fits?", "Welches Wort passt?")),
      fill(["Мне {нужно} купить хлеб.|I need to buy bread.|Ich muss Brot kaufen.", "Вам {нельзя} пить кофе.|You must not drink coffee.|Sie dürfen keinen Kaffee trinken.", "{Можно} открыть окно?|May I open the window?|Darf ich das Fenster aufmachen?", "Мы {должны} встать рано.|We have to get up early.|Wir müssen früh aufstehen."], { extra: ["должен"] }),
    ],
  },
  {
    id: "a2-23", ru: "Потому что, поэтому, если", title: say("Connecting sentences", "Sätze verbinden"), cover: "зонт", tone: "red",
    tasks: [
      rule({ title: say("With a comma", "Mit Komma"), text: say("Russian always puts a comma between the two parts.", "Zwischen den beiden Teilen steht immer ein Komma."), table: { head: [say("word", "Wort"), say("meaning", "Bedeutung")], rows: [["потому что", say("because", "weil")], ["поэтому", say("so, that is why", "deshalb")], ["если", say("if", "wenn, falls")], ["когда", say("when", "wenn, als")]] } }),
      match([["Я взял зонт,", "потому что идёт дождь."], ["У неё болит горло,", "поэтому она молчит."], ["Если ты устал,", "ложись спать."], ["Когда я был маленьким,", "мы жили в деревне."]], { how: say("Connect the halves of the sentences.", "Verbinde die Satzhälften.") }),
      choose([["Я не приду, … я болен.", "+потому что", "поэтому", "если"], ["Магазин закрыт, … у нас нет хлеба.", "потому что", "+поэтому", "когда"], ["… будет тепло, мы поедем на озеро.", "Поэтому", "+Если", "Потому что"], ["Я позвоню тебе, … приеду домой.", "поэтому", "+когда", "но"]], say("Which word fits?", "Welches Wort passt?")),
      build(["Я учу русский, потому_что моя жена из_России.|I am learning Russian because my wife is from Russia.|Ich lerne Russisch, weil meine Frau aus Russland kommt.", "Если хочешь, пойдём вместе.|If you like, let’s go together.|Wenn du willst, gehen wir zusammen."]),
    ],
  },
  {
    id: "a2-24", ru: "Письмо подруге", title: say("A letter to a friend", "Ein Brief an eine Freundin"), cover: "парк", tone: "green",
    tasks: [
      read([{ kind: "mail", title: "Новая квартира", text: "Привет, Аня! Как у тебя дела? В сентябре мы переехали в новую квартиру. Она больше, чем старая, и находится рядом с парком. Каждое утро я гуляю там с собакой. Соседи очень приятные. В субботу они пригласили нас на ужин. Приезжай к нам в гости! Твоя Оля" }], [], say("Read Olya’s mail.", "Lies Oljas Mail.")),
      truth([["Старая квартира была больше.|The old flat was bigger.|Die alte Wohnung war größer.", false], ["Парк находится рядом.|The park is nearby.|Der Park ist in der Nähe.", true], ["У Оли есть собака.|Olya has a dog.|Olja hat einen Hund.", true], ["Соседи ей не нравятся.|She doesn’t like the neighbours.|Sie mag die Nachbarn nicht.", false]]),
      order(["Дорогая Оля!|Dear Olya!|Liebe Olja!", "Спасибо за письмо!|Thank you for your letter!|Danke für deinen Brief!", "У меня всё хорошо.|I am doing well.|Mir geht es gut.", "Напиши мне скоро!|Write to me soon!|Schreib mir bald!", "Обнимаю, Аня|Hugs, Anya|Ich umarme dich, Anja"], say("Put Anya’s letter in order.", "Bring Anjas Brief in die richtige Reihenfolge.")),
      write({ how: say("Tell a friend about your flat.", "Erzähl in einem Brief von deiner Wohnung."), points: [say("Where is it?", "Wo liegt sie?"), say("What do you like about it?", "Was gefällt dir an ihr?"), say("Invite your friend.", "Lade zu einem Besuch ein.")], lines: 5, model: "Привет, Дима! Я живу в центре Берлина. Моя квартира маленькая, но светлая. Мне нравится балкон: летом я там завтракаю. Приезжай в гости!" }),
    ],
  },
  {
    id: "a2-25", ru: "Я это умею!", title: say("What you can do now", "Das kannst du jetzt"), cover: "звезда", tone: "green",
    tasks: [
      choose([["У нас нет …", "молоко", "+молока", "молоку"], ["Я позвоню …", "сестра", "сестру", "+сестре"], ["Она пьёт чай с …", "+лимоном", "лимона", "лимон"], ["Вчера я наконец … книгу.", "читал", "+прочитал", "прочитаю"], ["Каждый день он … на работу.", "+ездит", "едет", "поедет"], ["Этот дом … старый.", "+самый", "самая", "самое"]], pickForm),
      fill(["Завтра мы {поедем} к бабушке.|Tomorrow we’ll go to Grandma’s.|Morgen fahren wir zu Oma.", "Мне {нужно} к врачу.|I need to see a doctor.|Ich muss zum Arzt.", "Поезд быстрее, {чем} автобус.|The train is faster than the bus.|Der Zug ist schneller als der Bus.", "Я дома, {потому} что я болен.|I am at home because I am ill.|Ich bin zu Hause, weil ich krank bin."], { extra: ["поэтому"] }),
      check([say("say what I did yesterday and what I will do tomorrow.", "sagen, was ich gestern gemacht habe und morgen mache."), say("invite someone and answer an invitation.", "jemanden einladen und auf eine Einladung antworten."), say("explain at the doctor’s what hurts.", "beim Arzt erklären, was mir wehtut."), say("compare things and give reasons.", "Dinge vergleichen und etwas begründen.")]),
    ],
  },
]
