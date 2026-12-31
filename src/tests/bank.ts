/**
 * The questions of the level tests, one per line. Each test draws some of them, so a second try differs from the first.
 * Fields are separated by |, and each Russian text or answer is followed by English and German where the learner reads them.
 */

/** The alphabet has kinds of questions of its own. */
export const letters = {
  /** Words that the app has a picture of. */
  words: "кот дом мама суп торт чай сок такси метро парк автобус кафе музей школа вода рыба хлеб молоко машина книга окно",
  /** Heard. The others are only shown: heard|other|other */
  listen: `
Спасибо!|Пожалуйста!|До свидания!
Здравствуйте!|До свидания!|Извините!
Доброе утро!|Добрый день!|Добрый вечер!
Как дела?|Как тебя зовут?|Где метро?
Извините!|Здравствуйте!|Привет!`,
  /** The teacher says|fits|does not|does not */
  reply: `
Привет!|Привет!|Спасибо!|Нет.
Как дела?|Хорошо, спасибо!|Меня зовут Анна.|До свидания!
Спасибо!|Пожалуйста!|Привет!|Доброе утро!
Как тебя зовут?|Меня зовут Анна.|Хорошо, спасибо!|Пока!
До свидания!|До свидания!|Здравствуйте!|Извините!`,
  /** A letter and its sound, then two wrong sounds. */
  sound: `
В|like v in “vase”|wie w in „Wasser“|like b in “ball”|wie b in „Ball“|like f in “fish”|wie f in „Fisch“
Н|like n in “nose”|wie n in „Nase“|like h in “house”|wie h in „Haus“|like m in “mouse”|wie m in „Maus“
Р|a rolled r|gerolltes r|like p in “park”|wie p in „Park“|like b in “ball”|wie b in „Ball“
С|like s in “sun”|wie ß in „Fuß“|like k in “cat”|wie k in „Katze“|like sh in “ship”|wie sch in „Schiff“
У|like oo in “moon”|wie u in „Hut“|like y in “yes”|wie j in „jetzt“|like i in “ship”|wie i in „Schiff“
Х|like ch in “loch”|wie ch in „Dach“|like x in “taxi”|wie x in „Taxi“|like k in “cat”|wie k in „Katze“
Ш|like sh in “ship”|wie sch in „Schiff“|like m in “mouse”|wie m in „Maus“|like v in “vase”|wie w in „Wasser“
Ч|like ch in “chair”|wie tsch in „Deutsch“|like oo in “moon”|wie u in „Hut“|like h in “house”|wie h in „Haus“
И|like ee in “meet”|wie i in „Kino“|like n in “nose”|wie n in „Nase“|like oo in “moon”|wie u in „Hut“
П|like p in “park”|wie p in „Park“|like n in “nose”|wie n in „Nase“|like g in “good”|wie g in „gut“
Я|like ya in “yard”|wie ja in „Jahr“|a rolled r|gerolltes r|like yo in “York”|wie jo in „Joghurt“`,
  /** Heard word|its first letter|others */
  first: `
рыба|Р|П|В
школа|Ш|Ч|С
хлеб|Х|Г|Ж
чай|Ч|Ц|Ш
юбка|Ю|У|Я
вода|В|Б|Ф
гриб|Г|П|Т
жук|Ж|Ш|З`,
  /** Heard words to put together from their letters. */
  spell: "рыба вода книга школа метро окно город",
}

export type Rows = Record<"words" | "listen" | "reply" | "say" | "gap" | "form" | "order" | "text", string>
export const bank: Record<"A1" | "A2" | "B1" | "B2", Rows> = {
  A1: {
    /** word|English|German|a sentence with exactly this form */
    words: `
сестра|sister|Schwester|Моя сестра живёт в Москве.
молоко|milk|Milch|Я люблю молоко.
работать|to work|arbeiten|Сегодня я не хочу работать.
сегодня|today|heute|Какой сегодня день?
магазин|shop|Geschäft|Где здесь магазин?
холодно|cold|kalt|На улице очень холодно.
билет|ticket|Ticket|Один билет, пожалуйста.
красный|red|rot|Это красный автобус.
покупать|to buy|kaufen|Я люблю покупать книги.
завтрак|breakfast|Frühstück|Когда завтрак?
врач|doctor|Arzt|Мой брат — врач.
направо|to the right|nach rechts|Идите прямо, потом направо.
зима|winter|Winter|В России холодная зима.
друг|friend|Freund|Это мой друг Иван.
дорого|expensive|teuer|Это очень дорого.
вечером|in the evening|abends|Что ты делаешь вечером?
читать|to read|lesen|Мама любит читать.
окно|window|Fenster|Откройте, пожалуйста, окно.
ключ|key|Schlüssel|Где мой ключ?
вкусно|tasty|lecker|Спасибо, очень вкусно!`,
    /** heard|its meaning|two wrong meanings */
    listen: `
Магазин открыт с девяти до шести.|The shop is open from nine to six.|Das Geschäft ist von neun bis sechs geöffnet.|The shop is closed today.|Das Geschäft ist heute geschlossen.|The shop opens at six.|Das Geschäft öffnet um sechs.
У меня есть брат и две сестры.|I have a brother and two sisters.|Ich habe einen Bruder und zwei Schwestern.|I have two brothers and a sister.|Ich habe zwei Brüder und eine Schwester.|I have no brothers or sisters.|Ich habe keine Geschwister.
Завтра будет тепло, но пойдёт дождь.|Tomorrow it will be warm, but it will rain.|Morgen wird es warm, aber es regnet.|Tomorrow it will be cold and sunny.|Morgen wird es kalt und sonnig.|Today it is warm and dry.|Heute ist es warm und trocken.
Поезд в Казань отправляется в семь вечера.|The train to Kazan leaves at seven in the evening.|Der Zug nach Kasan fährt um sieben Uhr abends ab.|The train from Kazan arrives at seven in the evening.|Der Zug aus Kasan kommt um sieben Uhr abends an.|The train to Kazan leaves at seven in the morning.|Der Zug nach Kasan fährt um sieben Uhr morgens ab.
Я не ем мясо, но люблю рыбу.|I don’t eat meat, but I like fish.|Ich esse kein Fleisch, aber ich mag Fisch.|I like neither meat nor fish.|Ich mag weder Fleisch noch Fisch.|I like meat, but I don’t eat fish.|Ich mag Fleisch, aber ich esse keinen Fisch.`,
    /** the teacher says|fits|does not|does not */
    reply: `
Как вас зовут?|Меня зовут Анна.|Мне двадцать лет.|Я из Берлина.
Сколько это стоит?|Двести рублей.|В два часа.|Это мой брат.
Вы будете чай или кофе?|Чай, пожалуйста.|Да, я здесь.|Мне двадцать лет.
Где ты работаешь?|Я работаю в школе.|Я работаю завтра.|Сейчас пять часов.
Извините, где метро?|Идите прямо и налево.|Да, это метро.|Я еду домой.`,
    /** the teacher says|the learner’s answer in English|in German|in Russian|patterns of all right answers, see fits() */
    say: `
Что вы хотите?|Tea with lemon, please.|Tee mit Zitrone, bitte.|Чай с лимоном, пожалуйста.|(Я) (хочу) (можно) чай с лимоном (пожалуйста)
Откуда ты?|I’m from Germany.|Ich komme aus Deutschland.|Я из Германии.|(Я) из Германии
Как дела?|Good, thank you. And you?|Danke, gut. Und dir?|Спасибо, хорошо. А у тебя?|(Спасибо) (всё) хорошо (а) (как) у тебя (дела)/(Спасибо) (всё) хорошо (а) (как) ты
Сколько тебе лет?|I’m twenty years old.|Ich bin zwanzig Jahre alt.|Мне двадцать лет.|Мне двадцать (лет)`,
    /** a sentence with {the right form, wrong ones}|English|German */
    gap: `
Я живу в {Москве,Москва,Москву}.|I live in Moscow.|Ich wohne in Moskau.
Это {моя,мой,моё} сестра.|This is my sister.|Das ist meine Schwester.
Мы {говорим,говорите,говорят} по-русски.|We speak Russian.|Wir sprechen Russisch.
Я иду {в,на,у} магазин.|I’m going to the shop.|Ich gehe ins Geschäft.
У меня нет {брата,брат,брату}.|I don’t have a brother.|Ich habe keinen Bruder.
У вас {большой,большая,большое} дом.|You have a big house.|Sie haben ein großes Haus.
Вчера она {была,был,было} дома.|Yesterday she was at home.|Gestern war sie zu Hause.`,
    /** a sentence with {the right form/another right one}|the basic form|English|German */
    form: `
Она {читает} книгу.|читать|She is reading a book.|Sie liest ein Buch.
Я {люблю} чай.|любить|I like tea.|Ich mag Tee.
Я вижу {машину}.|машина|I see a car.|Ich sehe ein Auto.
Они {живут} в Берлине.|жить|They live in Berlin.|Sie wohnen in Berlin.
На столе две {книги}.|книга|There are two books on the table.|Auf dem Tisch liegen zwei Bücher.
Ты {хочешь} есть?|хотеть|Do you want to eat?|Möchtest du etwas essen?`,
    /** a sentence/other right orders|English|German */
    order: `
Сколько стоит этот билет?/Этот билет сколько стоит/Сколько этот билет стоит|How much is this ticket?|Was kostet dieses Ticket?
У меня нет машины./Машины у меня нет/Машины нет у меня|I don’t have a car.|Ich habe kein Auto.
Где находится ближайшая аптека?/Где ближайшая аптека находится|Where is the nearest pharmacy?|Wo ist die nächste Apotheke?
Можно мне чашку кофе?/Мне можно чашку кофе/Чашку кофе мне можно|Can I have a cup of coffee?|Kann ich eine Tasse Kaffee haben?
Она не говорит по-русски./Она по-русски не говорит/По-русски она не говорит/Не говорит она по-русски|She doesn’t speak Russian.|Sie spricht kein Russisch.`,
    /** a text|the question|the right answer|two wrong ones */
    text: `
Привет! Меня зовут Оля. Мне девятнадцать лет. Я живу в Казани с мамой и братом. Я учусь в университете и учу немецкий язык.|What does Olya do?|Was macht Olja?|She studies at a university.|Sie studiert.|She works in a school.|Sie arbeitet in einer Schule.|She teaches German.|Sie unterrichtet Deutsch.
Кафе «Берёза» работает со вторника по воскресенье, с десяти утра до девяти вечера. Завтраки — до двенадцати часов.|When is the café closed?|Wann ist das Café geschlossen?|On Mondays|Montags|On Sundays|Sonntags|On Tuesdays|Dienstags
Мама, я у Саши. Мы делаем уроки, а потом идём в парк. Ужинать буду дома, в семь. Вера|Where will Vera have dinner?|Wo isst Vera zu Abend?|At home|Zu Hause|At Sasha’s|Bei Sascha|In the park|Im Park`,
  },
  A2: {
    words: `
привычка|habit|Gewohnheit|Курить — плохая привычка.
путешествовать|to travel|reisen|Летом мы любим путешествовать.
здоровье|health|Gesundheit|Как ваше здоровье?
скидка|discount|Rabatt|Сегодня в магазине большая скидка.
опоздать|to be late|zu spät kommen|Я боюсь опоздать на поезд.
выходные|weekend|Wochenende|Как прошли выходные?
соседка|neighbour (woman)|Nachbarin|Наша соседка часто поёт.
удобный|comfortable|bequem|Это очень удобный диван.
забыть|to forget|vergessen|Не могу забыть этот фильм.
лестница|stairs|Treppe|Осторожно, здесь крутая лестница.
подарок|present|Geschenk|Это подарок для мамы.
внимательно|attentively|aufmerksam|Слушайте, пожалуйста, внимательно.
гость|guest|Gast|Сегодня у нас важный гость.
редко|rarely|selten|Мы редко ходим в театр.
расписание|timetable|Fahrplan|Где можно посмотреть расписание поездов?
лёгкий|easy|leicht|Это был лёгкий экзамен.
заболеть|to fall ill|krank werden|Зимой легко заболеть.
зарплата|salary|Gehalt|У него хорошая зарплата.
иногда|sometimes|manchmal|Иногда я готовлю сам.
помогать|to help|helfen|Надо помогать друг другу.`,
    listen: `
Раньше я жил в деревне, а теперь живу в городе.|I used to live in a village, and now I live in the city.|Früher habe ich auf dem Dorf gewohnt, jetzt wohne ich in der Stadt.|I live in a village and work in the city.|Ich wohne auf dem Dorf und arbeite in der Stadt.|I used to live in the city, and now I live in a village.|Früher habe ich in der Stadt gewohnt, jetzt wohne ich auf dem Dorf.
Если завтра будет дождь, мы останемся дома.|If it rains tomorrow, we will stay at home.|Wenn es morgen regnet, bleiben wir zu Hause.|It rained, so we stayed at home.|Es hat geregnet, deshalb sind wir zu Hause geblieben.|Even if it rains tomorrow, we will go out.|Auch wenn es morgen regnet, gehen wir raus.
Ваш заказ будет готов через полчаса.|Your order will be ready in half an hour.|Ihre Bestellung ist in einer halben Stunde fertig.|Your order was ready half an hour ago.|Ihre Bestellung war vor einer halben Stunde fertig.|You can order in half an hour.|Sie können in einer halben Stunde bestellen.
Она позвонила мне, когда я готовил ужин.|She called me while I was making dinner.|Sie rief mich an, als ich gerade das Abendessen machte.|She called me before she made dinner.|Sie rief mich an, bevor sie das Abendessen machte.|I called her after dinner.|Ich rief sie nach dem Abendessen an.
Этот телефон дешевле, но камера у него хуже.|This phone is cheaper, but its camera is worse.|Dieses Handy ist billiger, aber seine Kamera ist schlechter.|This phone is more expensive, but its camera is better.|Dieses Handy ist teurer, aber seine Kamera ist besser.|This phone is cheaper, and its camera is better.|Dieses Handy ist billiger, und seine Kamera ist besser.`,
    reply: `
Давай пойдём в кино в субботу!|Не могу, в субботу я работаю.|Да, кино было интересное.|Я ходил туда вчера.
Почему тебя вчера не было?|Я болел и лежал дома.|Я приду завтра.|Вчера был вторник.
Вам помочь?|Да, я ищу тёплую куртку.|Да, я вам помог.|Нет, это не моя куртка.
Как тебе новая квартира?|Очень нравится, только кухня маленькая.|Это квартира номер пять.|Я живу там с мамой.
Ты уже купил билеты?|Нет ещё, куплю сегодня вечером.|Билет стоит сто рублей.|Да, я купил хлеб.`,
    say: `
Что ты делал вчера вечером?|I watched a film at home.|Ich habe zu Hause einen Film geschaut.|Я смотрел дома фильм.|(Я) (вчера) (вечером) смотрел~смотрела~посмотрел~посмотрела дома фильм~кино
Когда вы приедете?|We’ll arrive on Friday evening.|Wir kommen am Freitagabend an.|Мы приедем в пятницу вечером.|(Мы) приедем~приезжаем (в) пятницу вечером
Что ты любишь есть?|Most of all I like soup with bread.|Am liebsten esse ich Suppe mit Brot.|Больше всего я люблю суп с хлебом.|(Я) (мне) больше всего люблю~нравится (есть) суп с хлебом
Где мы встретимся?|Let’s meet at the station at six.|Treffen wir uns um sechs am Bahnhof.|Давай встретимся в шесть на вокзале.|(Давай~давайте) (мы) встретимся~встречаемся в шесть (часов) на~у вокзале~вокзала`,
    gap: `
Я купил подарок {маме,мама,маму}.|I bought a present for Mum.|Ich habe ein Geschenk für Mama gekauft.
Она идёт в театр с {друзьями,друзей,друзьям}.|She is going to the theatre with friends.|Sie geht mit Freunden ins Theater.
Вчера я {прочитал,читаю,прочитаю} всю книгу.|Yesterday I read the whole book.|Gestern habe ich das ganze Buch gelesen.
Москва {больше,большая,большой} Казани.|Moscow is bigger than Kazan.|Moskau ist größer als Kasan.
Завтра мы {поедем,поехали,ездили} на дачу.|Tomorrow we will go to the dacha.|Morgen fahren wir auf die Datscha.
В городе много {музеев,музеи,музеям}.|There are many museums in the city.|In der Stadt gibt es viele Museen.
Мне {нужна,нужен,нужно} помощь.|I need help.|Ich brauche Hilfe.`,
    form: `
Мы говорили о {погоде}.|погода|We talked about the weather.|Wir haben über das Wetter gesprochen.
Вчера они {купили} машину.|купить|Yesterday they bought a car.|Gestern haben sie ein Auto gekauft.
Я пишу письмо {брату}.|брат|I’m writing a letter to my brother.|Ich schreibe meinem Bruder einen Brief.
Он работает {врачом}.|врач|He works as a doctor.|Er arbeitet als Arzt.
На улице стоят пять {машин}.|машина|There are five cars in the street.|Auf der Straße stehen fünf Autos.
{Позвони/Позвоните} мне завтра!|позвонить|Call me tomorrow!|Ruf mich morgen an!`,
    order: `
Я не знаю, когда он придёт./Когда он придёт я не знаю/Я не знаю когда придёт он|I don’t know when he will come.|Ich weiß nicht, wann er kommt.
Мне нужно купить новый телефон./Новый телефон мне нужно купить/Мне новый телефон нужно купить/Мне нужно новый телефон купить|I need to buy a new phone.|Ich muss ein neues Handy kaufen.
Мой брат старше меня на три года./Мой брат на три года старше меня/На три года мой брат старше меня/Мой брат на три года меня старше/Мой брат меня старше на три года|My brother is three years older than me.|Mein Bruder ist drei Jahre älter als ich.
Давай встретимся завтра у входа!/Завтра давай встретимся у входа/Давай завтра встретимся у входа/Давай встретимся у входа завтра/Давай завтра у входа встретимся/Давай у входа встретимся завтра|Let’s meet at the entrance tomorrow.|Treffen wir uns morgen am Eingang.
Я никогда не был в России./В России я никогда не был/Я в России никогда не был/Никогда я не был в России/Я не был никогда в России/Я не был в России никогда|I have never been to Russia.|Ich war noch nie in Russland.`,
    text: `
Уважаемые пассажиры! Поезд номер двенадцать в Тулу сегодня опаздывает на двадцать минут. Он отправится с третьего пути в 15:40.|When should the train have left?|Wann hätte der Zug abfahren sollen?|At 15:20|Um 15:20 Uhr|At 15:40|Um 15:40 Uhr|At 16:00|Um 16:00 Uhr
Привет, Игорь! Спасибо за приглашение. К сожалению, я не смогу прийти на твой день рождения: в пятницу у меня экзамен. Но в субботу я свободна. Может быть, погуляем в парке? Лена|What does Lena suggest?|Was schlägt Lena vor?|A walk on Saturday|Einen Spaziergang am Samstag|A party on Friday|Eine Feier am Freitag|To study together for the exam|Zusammen für die Prüfung zu lernen
Сдаётся квартира в центре: две комнаты, новая кухня, пятый этаж, лифта нет. До метро пять минут пешком. С животными нельзя.|Who can’t rent this flat?|Wer kann diese Wohnung nicht mieten?|Someone with a dog|Jemand mit Hund|Someone without a car|Jemand ohne Auto|Someone who works in the centre|Jemand, der im Zentrum arbeitet`,
  },
  B1: {
    words: `
впечатление|impression|Eindruck|Город произвёл на нас большое впечатление.
договориться|to agree|sich einigen|Нам удалось договориться о цене.
опыт|experience|Erfahrung|У неё большой опыт работы.
выбор|choice|Wahl|Это был трудный выбор.
справиться|to cope|zurechtkommen|Он сможет справиться сам.
уверен|sure|sicher|Ты уверен, что закрыл дверь?
отказаться|to turn down|ablehnen|Он решил отказаться от этой работы.
случайно|by chance|zufällig|Мы случайно встретились в метро.
обсудить|to discuss|besprechen|Нам надо обсудить этот план.
достижение|achievement|Leistung|Это большое достижение для всей команды.
постепенно|gradually|allmählich|Я постепенно привыкаю к холоду.
вывод|conclusion|Schlussfolgerung|Какой вывод можно сделать?
жаловаться|to complain|sich beschweren|Хватит жаловаться на погоду!
обязанность|duty|Pflicht|Мыть посуду — моя обязанность.
заранее|in advance|im Voraus|Билеты лучше купить заранее.
сочувствие|sympathy|Mitgefühl|Спасибо за ваше сочувствие.
развитие|development|Entwicklung|Чтение влияет на развитие ребёнка.
однако|however|jedoch|Он устал, однако не остановился.
поддержка|support|Unterstützung|Мне нужна ваша поддержка.
привлекать|to attract|anlocken|Музей старается привлекать молодёжь.`,
    listen: `
Я бы с удовольствием пошёл с вами, но мне надо закончить отчёт.|I would love to come with you, but I have to finish a report.|Ich würde gern mitkommen, aber ich muss einen Bericht fertig machen.|I’ll come with you as soon as I have finished the report.|Ich komme mit, sobald ich den Bericht fertig habe.|I came with you, although I had to finish a report.|Ich bin mitgekommen, obwohl ich einen Bericht fertig machen musste.
Несмотря на дождь, концерт не отменили.|The concert was not cancelled despite the rain.|Das Konzert wurde trotz des Regens nicht abgesagt.|The concert was cancelled because of the rain.|Das Konzert wurde wegen des Regens abgesagt.|It didn’t rain during the concert.|Beim Konzert hat es nicht geregnet.
Чем больше я учу русский, тем больше он мне нравится.|The more I study Russian, the more I like it.|Je mehr ich Russisch lerne, desto besser gefällt es mir.|I like Russian, but I don’t study it much.|Russisch gefällt mir, aber ich lerne nicht viel.|I used to like Russian more than now.|Früher hat mir Russisch besser gefallen als jetzt.
Он сказал, что позвонит, как только приедет.|He said that he would call as soon as he arrived.|Er sagte, dass er anruft, sobald er ankommt.|He called and said that he had arrived.|Er rief an und sagte, dass er angekommen ist.|He said that he would call before leaving.|Er sagte, dass er vor der Abfahrt anruft.
Мне посоветовали обратиться к другому врачу.|I was advised to see a different doctor.|Mir wurde geraten, zu einem anderen Arzt zu gehen.|I advised a friend to see a doctor.|Ich habe einem Freund geraten, zum Arzt zu gehen.|The doctor gave me different advice.|Der Arzt hat mir etwas anderes geraten.`,
    reply: `
Ты не мог бы говорить потише?|Извини, я не заметил, что говорю так громко.|Да, я говорил с ним вчера.|Нет, я не говорю по-китайски.
Как ты думаешь, стоит купить эту машину?|По-моему, она слишком старая.|Она стоит на улице.|Я думаю о тебе каждый день.
Жаль, что ты не смогла прийти.|Мне тоже жаль, но я заболела.|Хорошо, я скоро приду.|Не волнуйся, я пришла вовремя.
У вас не будет сдачи с пяти тысяч?|К сожалению, нет. Может, оплатите картой?|Спасибо, я уже сдал экзамен.|Да, эта квартира сдаётся.
Я уже третью неделю не могу найти работу.|Не расстраивайся, ты обязательно что-нибудь найдёшь.|Поздравляю, когда ты начинаешь?|Я потерял ключи на работе.`,
    say: `
Почему ты опоздал?|Because I missed the bus.|Weil ich den Bus verpasst habe.|Потому что я опоздал на автобус.|(Потому) (что) (я) опоздал~опоздала на автобус/(Потому) (что) (я) пропустил~пропустила~упустил~упустила (свой) автобус/(Потому) (что) (я) не успел~успела на автобус
Что бы ты сделал с большими деньгами?|I would buy a house by the sea.|Ich würde ein Haus am Meer kaufen.|Я купил бы дом у моря.|(Я) купил~купила бы (себе) дом у~на (берегу) моря~море
Ты давно учишь русский?|I’ve been learning Russian for two years.|Ich lerne seit zwei Jahren Russisch.|Я учу русский уже два года.|(Я) учу~изучаю (русский) (язык) (его) (уже) два года
Можно открыть окно?|Better not, I’m cold.|Lieber nicht, mir ist kalt.|Лучше не надо, мне холодно.|Лучше не~нет (надо) (стоит) (открывай~открывайте) мне холодно`,
    gap: `
Если бы я знал, я {пришёл бы,приду,прихожу} раньше.|If I had known, I would have come earlier.|Wenn ich es gewusst hätte, wäre ich früher gekommen.
Он попросил меня {помочь,помогу,помог} ему.|He asked me to help him.|Er bat mich, ihm zu helfen.
Это мой друг, {с которым,который,которого} я учился.|This is the friend I studied with.|Das ist der Freund, mit dem ich studiert habe.
Каждый день он {принимает,примет,принял} холодный душ.|Every day he takes a cold shower.|Er duscht jeden Tag kalt.
Мы выехали рано, {чтобы,потому что,хотя} не опоздать.|We left early so as not to be late.|Wir sind früh losgefahren, um nicht zu spät zu kommen.
Она интересуется {историей,историю,истории}.|She is interested in history.|Sie interessiert sich für Geschichte.
Подожди, пока я не {закончу,заканчивал,закончил}.|Wait until I have finished.|Warte, bis ich fertig bin.`,
    form: `
Это один из самых красивых {городов} России.|город|It is one of the most beautiful cities in Russia.|Das ist eine der schönsten Städte Russlands.
Он гордится своей {дочерью}.|дочь|He is proud of his daughter.|Er ist stolz auf seine Tochter.
Я скучаю по {друзьям}.|друзья|I miss my friends.|Ich vermisse meine Freunde.
Когда я пришёл, все уже {ушли}.|уйти|When I came, everyone had already left.|Als ich kam, waren alle schon gegangen.
Этот роман {написан/написали} в прошлом веке.|написать|This novel was written in the last century.|Dieser Roman wurde im letzten Jahrhundert geschrieben.
Без {твоей} помощи я бы не справился.|твой|Without your help I wouldn’t have managed.|Ohne deine Hilfe hätte ich es nicht geschafft.`,
    order: `
Я не помню, куда положил ключи./Я не помню куда ключи положил/Куда положил ключи я не помню/Куда я положил ключи не помню/Не помню куда я положил ключи/Не помню я куда положил ключи|I don’t remember where I put the keys.|Ich weiß nicht mehr, wohin ich die Schlüssel gelegt habe.
Чем раньше мы выйдем, тем лучше./Чем раньше выйдем мы тем лучше/Тем лучше чем раньше мы выйдем|The earlier we leave, the better.|Je früher wir losgehen, desto besser.
Я хочу, чтобы ты мне помог./Я хочу чтобы ты помог мне/Я хочу чтобы мне помог ты/Я хочу чтобы помог мне ты|I want you to help me.|Ich möchte, dass du mir hilfst.
Мне было бы приятно вас увидеть./Мне было бы приятно увидеть вас/Было бы мне приятно вас увидеть/Было бы мне приятно увидеть вас/Вас увидеть мне было бы приятно/Мне приятно было бы вас увидеть/Мне приятно было бы увидеть вас|I would be pleased to see you.|Ich würde mich freuen, Sie zu sehen.
Он делает вид, что ничего не знает./Он делает вид что не знает ничего/Делает он вид что ничего не знает|He pretends that he doesn’t know anything.|Er tut so, als ob er nichts weiß.`,
    text: `
Раньше я каждый день ездил на работу на машине и тратил на дорогу больше часа. Год назад я купил велосипед. Теперь я доезжаю за сорок минут, экономлю деньги и чувствую себя лучше. Правда, зимой приходится ездить на метро.|How does the author get to work in winter?|Wie kommt der Autor im Winter zur Arbeit?|By metro|Mit der Metro|By bike|Mit dem Fahrrad|By car|Mit dem Auto
Наша библиотека проводит встречи с писателями. Вход свободный, но количество мест ограничено, поэтому просим записаться заранее на сайте. Если ваши планы изменятся, сообщите нам, чтобы ваше место мог занять кто-то другой.|What should you do if you can’t come after all?|Was sollst du tun, wenn du doch nicht kommen kannst?|Let the library know|Der Bibliothek Bescheid geben|Give the ticket to a friend|Die Karte einem Freund geben|Pay a fee|Eine Gebühr zahlen
Марина давно мечтала открыть своё кафе, но родители были против: они считали, что это слишком рискованно. Она всё-таки взяла кредит и нашла помещение недалеко от вокзала. Первые месяцы были трудными, зато сейчас там почти всегда нет свободных мест.|How is the café doing now?|Wie läuft das Café jetzt?|It is almost always full.|Es ist fast immer voll.|It had to close.|Es musste schließen.|Hardly anyone comes.|Es kommt kaum jemand.`,
  },
  B2: {
    words: `
последствие|consequence|Folge|Это неизбежное последствие кризиса.
преувеличивать|to exaggerate|übertreiben|Не надо преувеличивать опасность.
предположение|assumption|Vermutung|Это всего лишь предположение.
противоречие|contradiction|Widerspruch|В его словах есть противоречие.
осуществить|to make a reality|verwirklichen|Ей удалось осуществить свою мечту.
преимущество|advantage|Vorteil|Главное преимущество этой модели — цена.
недоразумение|misunderstanding|Missverständnis|Произошло досадное недоразумение.
убедительный|convincing|überzeugend|Он привёл убедительный аргумент.
ущерб|damage|Schaden|Пожар причинил большой ущерб.
пренебрегать|to neglect|vernachlässigen|Нельзя пренебрегать своим здоровьем.
вопреки|contrary to|entgegen|Вопреки прогнозам пошёл снег.
сдержанный|reserved|zurückhaltend|Он очень сдержанный человек.
сомневаться|to doubt|zweifeln|Я начинаю сомневаться в успехе.
неравенство|inequality|Ungleichheit|В стране растёт социальное неравенство.
усугубить|to make worse|verschlimmern|Эта мера может усугубить проблему.
способствовать|to contribute|beitragen|Спорт может способствовать успеху в учёбе.
добросовестно|conscientiously|gewissenhaft|Она добросовестно выполняет свою работу.
отрасль|sector|Branche|Туризм — важная отрасль экономики.
заблуждение|misconception|Irrtum|Это распространённое заблуждение.
устаревший|outdated|veraltet|Это устаревший метод.`,
    listen: `
Проект, скорее всего, придётся отложить, поскольку финансирование до сих пор не одобрили.|The project will probably have to be postponed, because the funding still hasn’t been approved.|Das Projekt muss wohl verschoben werden, weil die Finanzierung noch immer nicht genehmigt ist.|The project was stopped because the money ran out.|Das Projekt wurde gestoppt, weil das Geld ausging.|The project can start, because the funding has finally been approved.|Das Projekt kann beginnen, weil die Finanzierung endlich genehmigt ist.
Он вряд ли согласится, но попробовать всё-таки стоит.|He is unlikely to agree, but it’s still worth trying.|Er wird kaum zustimmen, aber einen Versuch ist es trotzdem wert.|He will surely agree if we try.|Er stimmt sicher zu, wenn wir es versuchen.|He agreed, although it was expensive.|Er hat zugestimmt, obwohl es teuer war.
Не то чтобы мне не понравилось, просто я ожидал большего.|It isn’t that I didn’t like it, I just expected more.|Nicht, dass es mir nicht gefallen hätte, ich hatte nur mehr erwartet.|I didn’t like it at all, just as I had expected.|Es hat mir überhaupt nicht gefallen, genau wie erwartet.|I liked it more than I had expected.|Es hat mir besser gefallen als erwartet.
Чем бы ни закончились переговоры, договор мы подпишем не раньше осени.|However the talks end, we won’t sign the contract before autumn.|Wie auch immer die Verhandlungen ausgehen, wir unterschreiben den Vertrag frühestens im Herbst.|If the talks end well, we will sign the contract before autumn.|Wenn die Verhandlungen gut ausgehen, unterschreiben wir den Vertrag noch vor dem Herbst.|The talks ended in autumn without a contract.|Die Verhandlungen endeten im Herbst ohne Vertrag.
Если бы не твой совет, я бы так и не решилась уволиться.|Without your advice I would never have dared to quit my job.|Ohne deinen Rat hätte ich mich nie getraut zu kündigen.|On your advice I decided not to quit my job.|Auf deinen Rat hin habe ich beschlossen, nicht zu kündigen.|I quit my job although you advised me not to.|Ich habe gekündigt, obwohl du mir abgeraten hast.`,
    reply: `
По-моему, запрещать телефоны в школе бессмысленно.|Не соглашусь: без них дети лучше сосредотачиваются.|Да, мой телефон тоже разрядился.|В школу нельзя звонить после шести.
Вы не будете возражать, если я закурю?|Честно говоря, лучше бы вы вышли на балкон.|Спасибо, я уже пообедал.|Нет, я вам не возражал.
Давайте вернёмся к этому вопросу на следующей неделе.|Хорошо, я как раз успею подготовить цифры.|Я вернулся ещё на прошлой неделе.|Этот вопрос задал мой коллега.
Сколько можно тебя ждать!|Прости, я застрял в пробке.|Спасибо, я никуда не спешу.|Ждать можно в соседнем зале.
Похоже, мы друг друга неправильно поняли.|Да, давайте я объясню ещё раз.|Нет, мы совсем не похожи.|Я понимаю по-французски.`,
    say: `
Почему вы выбрали эту профессию?|Because I’ve always wanted to help people.|Weil ich schon immer Menschen helfen wollte.|Потому что я всегда хотел помогать людям.|(Потому) (что) (я) всегда хотел~хотела~мечтал~мечтала помогать людям
Вы согласитесь на это предложение?|It depends on the price.|Das hängt vom Preis ab.|Это зависит от цены.|(Это) (всё) зависит от цены
Вы успеете закончить проект?|Yes, if nobody gets in my way.|Ja, wenn mich niemand stört.|Да, если мне никто не помешает.|(Да) (успею) если (мне) (меня) никто не будет~помешает~потревожит~мешает (мешать~отвлекать)
Почему он не пришёл на встречу?|He probably forgot about the meeting.|Er hat das Treffen wahrscheinlich vergessen.|Он, наверное, забыл о ней.|(Он) наверное~наверняка~видимо~вероятно (он) забыл (о~про) (ней~неё~встрече~встречу)/(Он) скорее всего (он) забыл (о~про) (ней~неё~встрече~встречу)`,
    gap: `
{Прочитав,Прочитал,Читающий} письмо, она сразу позвонила матери.|After reading the letter, she called her mother at once.|Nachdem sie den Brief gelesen hatte, rief sie sofort ihre Mutter an.
Дом, {построенный,построивший,построив} в прошлом веке, скоро снесут.|The house built in the last century will soon be torn down.|Das im letzten Jahrhundert gebaute Haus wird bald abgerissen.
Сколько бы он ни {старался,старается,постарается}, ничего не выходило.|However hard he tried, nothing worked.|Wie sehr er sich auch bemühte, nichts gelang.
Благодаря {вашей помощи,вашу помощь,вашей помощью} мы всё успели.|Thanks to your help we managed everything.|Dank Ihrer Hilfe haben wir alles geschafft.
Он говорит так, {будто,чтобы,поскольку} сам там был.|He talks as if he had been there himself.|Er redet, als wäre er selbst dort gewesen.
Мы {дошли,подошли,перешли} до реки и повернули назад.|We walked as far as the river and turned back.|Wir gingen bis zum Fluss und kehrten um.
{Ни один,Не один,Один} студент не сдал экзамен.|Not a single student passed the exam.|Kein einziger Student hat die Prüfung bestanden.`,
    form: `
Он отвечал, не {глядя} мне в глаза.|глядеть|He answered without looking me in the eye.|Er antwortete, ohne mir in die Augen zu sehen.
Более {пятисот} человек подписали петицию.|пятьсот|More than five hundred people signed the petition.|Mehr als fünfhundert Menschen haben die Petition unterschrieben.
Решение было {принято} единогласно.|принять|The decision was made unanimously.|Die Entscheidung wurde einstimmig getroffen.
Он пользуется большим {уважением}.|уважение|He is highly respected.|Er genießt großes Ansehen.
Всё зависит от {обстоятельств}.|обстоятельства|Everything depends on the circumstances.|Alles hängt von den Umständen ab.
Студенты, {живущие} в общежитии, платят меньше.|жить|Students living in the dormitory pay less.|Studenten, die im Wohnheim wohnen, zahlen weniger.`,
    order: `
Вряд ли кто-нибудь об этом знает./Вряд ли об этом кто-нибудь знает/Вряд ли кто-нибудь знает об этом/Об этом вряд ли кто-нибудь знает/Кто-нибудь вряд ли об этом знает/Вряд ли знает кто-нибудь об этом/Вряд ли об этом знает кто-нибудь|Hardly anyone knows about it.|Davon weiß wohl kaum jemand.
Мне бы не хотелось вас обидеть./Мне не хотелось бы вас обидеть/Мне бы не хотелось обидеть вас/Мне не хотелось бы обидеть вас/Не хотелось бы мне вас обидеть/Не хотелось бы мне обидеть вас/Вас мне бы не хотелось обидеть/Вас мне не хотелось бы обидеть|I wouldn’t want to offend you.|Ich möchte Sie nicht kränken.
Что бы ни случилось, я буду рядом./Я буду рядом что бы ни случилось/Что бы ни случилось рядом буду я/Что бы ни случилось буду я рядом/Что бы ни случилось буду рядом я|Whatever happens, I’ll be there.|Was auch passiert, ich bin da.
Он ушёл, даже не попрощавшись./Он даже не попрощавшись ушёл/Даже не попрощавшись он ушёл/Даже не попрощавшись ушёл он|He left without even saying goodbye.|Er ging, ohne sich auch nur zu verabschieden.
Дело в том, что билеты уже распроданы./Дело в том что уже распроданы билеты/Дело в том что билеты распроданы уже|The thing is that the tickets are already sold out.|Die Sache ist die, dass die Karten schon ausverkauft sind.`,
    text: `
Исследователи опросили две тысячи сотрудников, работающих удалённо. Большинство из них отметили, что стали продуктивнее, однако почти половина пожаловалась на одиночество и размытые границы между работой и личной жизнью. Авторы приходят к выводу, что оптимальным остаётся смешанный формат.|What do the authors consider best?|Was halten die Autoren für am besten?|A mix of office and working from home|Eine Mischung aus Büro und Homeoffice|Working from home only|Nur Homeoffice|A return to the office|Die Rückkehr ins Büro
Реставрация усадьбы затянулась: первоначально её планировали завершить к весне, но под полом обнаружили фрагменты более старого здания. Работы приостановили до приезда археологов. По словам директора музея, находка лишь повысит интерес посетителей, хотя открытие придётся перенести как минимум на год.|Why has the work stopped?|Warum ruhen die Arbeiten?|Remains of an older building were found.|Es wurden Reste eines älteren Gebäudes gefunden.|The money has run out.|Das Geld ist ausgegangen.|The director is against the restoration.|Der Direktor ist gegen die Restaurierung.
Принято считать, что многозадачность экономит время. На самом деле мозг не выполняет несколько дел одновременно, а быстро переключается между ними, и каждое переключение требует усилий. Поэтому те, кто сосредотачивается на одной задаче, как правило, справляются быстрее и допускают меньше ошибок.|What does the text say about multitasking?|Was sagt der Text über Multitasking?|It costs time and causes mistakes.|Es kostet Zeit und führt zu Fehlern.|It trains the brain.|Es trainiert das Gehirn.|It helps with simple tasks.|Es hilft bei einfachen Aufgaben.`,
  },
}
