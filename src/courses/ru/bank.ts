import type { Bank } from "../types"

/**
 * The questions of the level tests, one per line. Each test draws some of them, so a second try differs from the first.
 * Fields are separated by |. What the learner reads in their own language stands in English, and told/ has its German.
 */

/** The alphabet has kinds of questions of its own. */
const letters = {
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
В|like v in “vase”|like b in “ball”|like f in “fish”
Н|like n in “nose”|like h in “house”|like m in “mouse”
Р|a rolled r|like p in “park”|like b in “ball”
С|like s in “sun”|like k in “cat”|like sh in “ship”
У|like oo in “moon”#hat|like y in “yes”|like i in “ship”
Х|like ch in “loch”|like x in “taxi”|like k in “cat”
Ш|like sh in “ship”|like m in “mouse”|like v in “vase”
Ч|like ch in “chair”|like oo in “moon”#hat|like h in “house”
И|like ee in “meet”|like n in “nose”|like oo in “moon”#hat
П|like p in “park”|like n in “nose”|like g in “good”
Я|like ya in “yard”#year|a rolled r|like yo in “York”`,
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

const levels: Bank["levels"] = {
  A1: {
    /** word|meaning|a sentence with exactly this form */
    words: `
сестра|sister|Моя сестра живёт в Москве.
молоко|milk|Я люблю молоко.
работать|to work|Сегодня я не хочу работать.
сегодня|today|Какой сегодня день?
магазин|shop|Где здесь магазин?
холодно|cold|На улице очень холодно.
билет|ticket#test|Один билет, пожалуйста.
красный|red|Это красный автобус.
покупать|to buy|Я люблю покупать книги.
завтрак|breakfast|Когда завтрак?
врач|doctor|Мой брат — врач.
направо|to the right|Идите прямо, потом направо.
зима|winter|В России холодная зима.
друг|friend|Это мой друг Иван.
дорого|expensive|Это очень дорого.
вечером|in the evening|Что ты делаешь вечером?
читать|to read|Мама любит читать.
окно|window|Откройте, пожалуйста, окно.
ключ|key|Где мой ключ?
вкусно|tasty|Спасибо, очень вкусно!`,
    /** heard|its meaning|two wrong meanings */
    listen: `
Магазин открыт с девяти до шести.|The shop is open from nine to six.#business|The shop is closed today.|The shop opens at six.
У меня есть брат и две сестры.|I have a brother and two sisters.|I have two brothers and a sister.|I have no brothers or sisters.
Завтра будет тепло, но пойдёт дождь.|Tomorrow it will be warm, but it will rain.|Tomorrow it will be cold and sunny.|Today it is warm and dry.
Поезд в Казань отправляется в семь вечера.|The train to Kazan leaves at seven in the evening.|The train from Kazan arrives at seven in the evening.|The train to Kazan leaves at seven in the morning.
Я не ем мясо, но люблю рыбу.|I don’t eat meat, but I like fish.|I like neither meat nor fish.|I like meat, but I don’t eat fish.`,
    /** the teacher says|fits|does not|does not */
    reply: `
Как вас зовут?|Меня зовут Анна.|Мне двадцать лет.|Я из Берлина.
Сколько это стоит?|Двести рублей.|В два часа.|Это мой брат.
Вы будете чай или кофе?|Чай, пожалуйста.|Да, я здесь.|Мне двадцать лет.
Где ты работаешь?|Я работаю в школе.|Я работаю завтра.|Сейчас пять часов.
Извините, где метро?|Идите прямо и налево.|Да, это метро.|Я еду домой.`,
    /** the teacher says|what the learner wants to say|the answer|patterns of all right answers, see fits() */
    say: `
Что вы хотите?|Tea with lemon, please.#order|Чай с лимоном, пожалуйста.|(Я) (хочу) (можно) чай с лимоном (пожалуйста)
Откуда ты?|I’m from Germany.|Я из Германии.|(Я) из Германии
Как дела?|Good, thank you. And you?|Спасибо, хорошо. А у тебя?|(Спасибо) (всё) хорошо (а) (как) у тебя (дела)/(Спасибо) (всё) хорошо (а) (как) ты
Сколько тебе лет?|I’m twenty years old.|Мне двадцать лет.|Мне двадцать (лет)`,
    /** a sentence with {the right form, wrong ones}|its meaning */
    gap: `
Я живу в {Москве,Москва,Москву}.|I live in Moscow.
Это {моя,мой,моё} сестра.|This is my sister.
Мы {говорим,говорите,говорят} по-русски.|We speak Russian.
Я иду {в,на,у} магазин.|I’m going to the shop.
У меня нет {брата,брат,брату}.|I don’t have a brother.
У вас {большой,большая,большое} дом.|You have a big house.
Вчера она {была,был,было} дома.|Yesterday she was at home.`,
    /** a sentence with {the right form/another right one}|the basic form|its meaning */
    form: `
Она {читает} книгу.|читать|She is reading a book.
Я {люблю} чай.|любить|I like tea.
Я вижу {машину}.|машина|I see a car.
Они {живут} в Берлине.|жить|They live in Berlin.
На столе две {книги}.|книга|There are two books on the table.
Ты {хочешь} есть?|хотеть|Do you want to eat?`,
    /** a sentence/other right orders|its meaning */
    order: `
Сколько стоит этот билет?/Этот билет сколько стоит/Сколько этот билет стоит|How much is this ticket?
У меня нет машины./Машины у меня нет/Машины нет у меня|I don’t have a car.
Где находится ближайшая аптека?/Где ближайшая аптека находится|Where is the nearest pharmacy?
Можно мне чашку кофе?/Мне можно чашку кофе/Чашку кофе мне можно|Can I have a cup of coffee?
Она не говорит по-русски./Она по-русски не говорит/По-русски она не говорит/Не говорит она по-русски|She doesn’t speak Russian.`,
    /** a text|the question|the right answer|two wrong ones */
    text: `
Привет! Меня зовут Оля. Мне девятнадцать лет. Я живу в Казани с мамой и братом. Я учусь в университете и учу немецкий язык.|What does Olya do?|She studies at a university.|She works in a school.|She teaches German.
Кафе «Берёза» работает со вторника по воскресенье, с десяти утра до девяти вечера. Завтраки — до двенадцати часов.|When is the café closed?|On Mondays|On Sundays|On Tuesdays
Мама, я у Саши. Мы делаем уроки, а потом идём в парк. Ужинать буду дома, в семь. Вера|Where will Vera have dinner?|At home|At Sasha’s|In the park`,
  },
  A2: {
    words: `
привычка|habit|Курить — плохая привычка.
путешествовать|to travel|Летом мы любим путешествовать.
здоровье|health|Как ваше здоровье?
скидка|discount|Сегодня в магазине большая скидка.
опоздать|to be late|Я боюсь опоздать на поезд.
выходные|weekend|Как прошли выходные?
соседка|neighbor (woman)|Наша соседка часто поёт.
удобный|comfortable|Это очень удобный диван.
забыть|to forget|Не могу забыть этот фильм.
лестница|stairs|Осторожно, здесь крутая лестница.
подарок|present|Это подарок для мамы.
внимательно|attentively|Слушайте, пожалуйста, внимательно.
гость|guest|Сегодня у нас важный гость.
редко|rarely|Мы редко ходим в театр.
расписание|schedule|Где можно посмотреть расписание поездов?
лёгкий|easy|Это был лёгкий экзамен.
заболеть|to fall ill|Зимой легко заболеть.
зарплата|salary|У него хорошая зарплата.
иногда|sometimes|Иногда я готовлю сам.
помогать|to help|Надо помогать друг другу.`,
    listen: `
Раньше я жил в деревне, а теперь живу в городе.|I used to live in a village, and now I live in the city.|I live in a village and work in the city.|I used to live in the city, and now I live in a village.
Если завтра будет дождь, мы останемся дома.|If it rains tomorrow, we will stay at home.|It rained, so we stayed at home.|Even if it rains tomorrow, we will go out.
Ваш заказ будет готов через полчаса.|Your order will be ready in half an hour.|Your order was ready half an hour ago.|You can order in half an hour.
Она позвонила мне, когда я готовил ужин.|She called me while I was making dinner.|She called me before she made dinner.|I called her after dinner.
Этот телефон дешевле, но камера у него хуже.|This phone is cheaper, but its camera is worse.|This phone is more expensive, but its camera is better.|This phone is cheaper, and its camera is better.`,
    reply: `
Давай пойдём в кино в субботу!|Не могу, в субботу я работаю.|Да, кино было интересное.|Я ходил туда вчера.
Почему тебя вчера не было?|Я болел и лежал дома.|Я приду завтра.|Вчера был вторник.
Вам помочь?|Да, я ищу тёплую куртку.|Да, я вам помог.|Нет, это не моя куртка.
Как тебе новая квартира?|Очень нравится, только кухня маленькая.|Это квартира номер пять.|Я живу там с мамой.
Ты уже купил билеты?|Нет ещё, куплю сегодня вечером.|Билет стоит сто рублей.|Да, я купил хлеб.`,
    say: `
Что ты делал вчера вечером?|I watched a film at home.|Я смотрел дома фильм.|(Я) (вчера) (вечером) смотрел~смотрела~посмотрел~посмотрела дома фильм~кино/(Я) (вчера) (вечером) смотрел~смотрела~посмотрел~посмотрела фильм~кино дома
Когда вы приедете?|We’ll arrive on Friday evening.|Мы приедем в пятницу вечером.|(Мы) приедем~приезжаем (в) пятницу вечером
Что ты любишь есть?|Most of all I like soup with bread.|Больше всего я люблю суп с хлебом.|(Я) (мне) больше всего люблю~нравится (есть) суп с хлебом/Больше всего я~мне люблю~нравится (есть) суп с хлебом
Где мы встретимся?|Let’s meet at the station at six.|Давай встретимся в шесть на вокзале.|(Давай~давайте) (мы) встретимся~встречаемся в шесть (часов) на~у вокзале~вокзала/(Давай~давайте) (мы) встретимся~встречаемся на~у вокзале~вокзала в шесть (часов)`,
    gap: `
Я купил подарок {маме,мама,маму}.|I bought a present for Mom.
Она идёт в театр с {друзьями,друзей,друзьям}.|She is going to the theater with friends.
Вчера я {прочитал,читаю,прочитаю} всю книгу.|Yesterday I read the whole book.
Москва {больше,большая,большой} Казани.|Moscow is bigger than Kazan.
Завтра мы {поедем,поехали,ездили} на дачу.|Tomorrow we will go to the dacha.
В городе много {музеев,музеи,музеям}.|There are many museums in the city.
Мне {нужна,нужен,нужно} помощь.|I need help.`,
    form: `
Мы говорили о {погоде}.|погода|We talked about the weather.
Вчера они {купили} машину.|купить|Yesterday they bought a car.
Я пишу письмо {брату}.|брат|I’m writing a letter to my brother.
Он работает {врачом}.|врач|He works as a doctor.
На улице стоят пять {машин}.|машина|There are five cars in the street.
{Позвони/Позвоните} мне завтра!|позвонить|Call me tomorrow!`,
    order: `
Я не знаю, когда он придёт./Когда он придёт я не знаю/Я не знаю когда придёт он|I don’t know when he will come.
Мне нужно купить новый телефон./Новый телефон мне нужно купить/Мне новый телефон нужно купить/Мне нужно новый телефон купить|I need to buy a new phone.
Мой брат старше меня на три года./Мой брат на три года старше меня/На три года мой брат старше меня/Мой брат на три года меня старше/Мой брат меня старше на три года|My brother is three years older than me.
Давай встретимся завтра у входа!/Завтра давай встретимся у входа/Давай завтра встретимся у входа/Давай встретимся у входа завтра/Давай завтра у входа встретимся/Давай у входа встретимся завтра|Let’s meet at the entrance tomorrow.
Я никогда не был в России./В России я никогда не был/Я в России никогда не был/Никогда я не был в России/Я не был никогда в России/Я не был в России никогда|I have never been to Russia.`,
    text: `
Уважаемые пассажиры! Поезд номер двенадцать в Тулу сегодня опаздывает на двадцать минут. Он отправится с третьего пути в 15:40.|When should the train have left?|At 15:20|At 15:40|At 16:00
Привет, Игорь! Спасибо за приглашение. К сожалению, я не смогу прийти на твой день рождения: в пятницу у меня экзамен. Но в субботу я свободна. Может быть, погуляем в парке? Лена|What does Lena suggest?|A walk on Saturday|A party on Friday|To study together for the exam
Сдаётся квартира в центре: две комнаты, новая кухня, пятый этаж, лифта нет. До метро пять минут пешком. С животными нельзя.|Who can’t rent this apartment?|Someone with a dog|Someone without a car|Someone who works in the center`,
  },
  B1: {
    words: `
впечатление|impression|Город произвёл на нас большое впечатление.
договориться|to agree|Нам удалось договориться о цене.
опыт|experience|У неё большой опыт работы.
выбор|choice|Это был трудный выбор.
справиться|to cope|Он сможет справиться сам.
уверен|sure|Ты уверен, что закрыл дверь?
отказаться|to turn down|Он решил отказаться от этой работы.
случайно|by chance|Мы случайно встретились в метро.
обсудить|to discuss|Нам надо обсудить этот план.
достижение|achievement|Это большое достижение для всей команды.
постепенно|gradually|Я постепенно привыкаю к холоду.
вывод|conclusion#logic|Какой вывод можно сделать?
жаловаться|to complain|Хватит жаловаться на погоду!
обязанность|duty|Мыть посуду — моя обязанность.
заранее|in advance|Билеты лучше купить заранее.
сочувствие|sympathy|Спасибо за ваше сочувствие.
развитие|development|Чтение влияет на развитие ребёнка.
однако|however|Он устал, однако не остановился.
поддержка|support|Мне нужна ваша поддержка.
привлекать|to attract|Музей старается привлекать молодёжь.`,
    listen: `
Я бы с удовольствием пошёл с вами, но мне надо закончить отчёт.|I would love to come with you, but I have to finish a report.|I’ll come with you as soon as I have finished the report.|I came with you, although I had to finish a report.
Несмотря на дождь, концерт не отменили.|The concert was not canceled despite the rain.|The concert was canceled because of the rain.|It didn’t rain during the concert.
Чем больше я учу русский, тем больше он мне нравится.|The more I study Russian, the more I like it.|I like Russian, but I don’t study it much.|I used to like Russian more than now.
Он сказал, что позвонит, как только приедет.|He said that he would call as soon as he arrived.|He called and said that he had arrived.|He said that he would call before leaving.
Мне посоветовали обратиться к другому врачу.|I was advised to see a different doctor.|I advised a friend to see a doctor.|The doctor gave me different advice.`,
    reply: `
Ты не мог бы говорить потише?|Извини, я не заметил, что говорю так громко.|Да, я говорил с ним вчера.|Нет, я не говорю по-китайски.
Как ты думаешь, стоит купить эту машину?|По-моему, она слишком старая.|Она стоит на улице.|Я думаю о тебе каждый день.
Жаль, что ты не смогла прийти.|Мне тоже жаль, но я заболела.|Хорошо, я скоро приду.|Не волнуйся, я пришла вовремя.
У вас не будет сдачи с пяти тысяч?|К сожалению, нет. Может, оплатите картой?|Спасибо, я уже сдал экзамен.|Да, эта квартира сдаётся.
Я уже третью неделю не могу найти работу.|Не расстраивайся, ты обязательно что-нибудь найдёшь.|Поздравляю, когда ты начинаешь?|Я потерял ключи на работе.`,
    say: `
Почему ты опоздал?|Because I missed the bus.|Потому что я опоздал на автобус.|(Потому) (что) (я) опоздал~опоздала на автобус/(Потому) (что) (я) пропустил~пропустила~упустил~упустила (свой) автобус/(Потому) (что) (я) не успел~успела на автобус
Что бы ты сделал с большими деньгами?|I would buy a house by the sea.|Я купил бы дом у моря.|(Я) купил~купила бы (себе) дом у~на (берегу) моря~море/(Я) бы купил~купила (себе) дом у~на (берегу) моря~море
Ты давно учишь русский?|I’ve been learning Russian for two years.|Я учу русский уже два года.|(Я) учу~изучаю (русский) (язык) (его) (уже) два года
Можно открыть окно?|Better not, I’m cold.|Лучше не надо, мне холодно.|Лучше не~нет (надо) (стоит) (открывай~открывайте) мне холодно`,
    gap: `
Если бы я знал, я {пришёл бы,приду,прихожу} раньше.|If I had known, I would have come earlier.
Он попросил меня {помочь,помогу,помог} ему.|He asked me to help him.
Это мой друг, {с которым,который,которого} я учился.|This is the friend I studied with.
Каждый день он {принимает,примет,принял} холодный душ.|Every day he takes a cold shower.
Мы выехали рано, {чтобы,потому что,хотя} не опоздать.|We left early so as not to be late.
Она интересуется {историей,историю,истории}.|She is interested in history.
Подожди, пока я не {закончу,заканчивал,закончил}.|Wait until I have finished.`,
    form: `
Это один из самых красивых {городов} России.|город|It is one of the most beautiful cities in Russia.
Он гордится своей {дочерью}.|дочь|He is proud of his daughter.
Я скучаю по {друзьям}.|друзья|I miss my friends.
Когда я пришёл, все уже {ушли}.|уйти|When I came, everyone had already left.
Этот роман {написан/написали} в прошлом веке.|написать|This novel was written in the last century.
Без {твоей} помощи я бы не справился.|твой|Without your help I wouldn’t have managed.`,
    order: `
Я не помню, куда положил ключи./Я не помню куда ключи положил/Куда положил ключи я не помню/Куда я положил ключи не помню/Не помню куда я положил ключи/Не помню я куда положил ключи|I don’t remember where I put the keys.
Чем раньше мы выйдем, тем лучше./Чем раньше выйдем мы тем лучше/Тем лучше чем раньше мы выйдем|The earlier we leave, the better.
Я хочу, чтобы ты мне помог./Я хочу чтобы ты помог мне/Я хочу чтобы мне помог ты/Я хочу чтобы помог мне ты|I want you to help me.
Мне было бы приятно вас увидеть./Мне было бы приятно увидеть вас/Было бы мне приятно вас увидеть/Было бы мне приятно увидеть вас/Вас увидеть мне было бы приятно/Мне приятно было бы вас увидеть/Мне приятно было бы увидеть вас|I would be pleased to see you.
Он делает вид, что ничего не знает./Он делает вид что не знает ничего/Делает он вид что ничего не знает|He pretends that he doesn’t know anything.`,
    text: `
Раньше я каждый день ездил на работу на машине и тратил на дорогу больше часа. Год назад я купил велосипед. Теперь я доезжаю за сорок минут, экономлю деньги и чувствую себя лучше. Правда, зимой приходится ездить на метро.|How does the author get to work in winter?|By metro|By bike|By car
Наша библиотека проводит встречи с писателями. Вход свободный, но количество мест ограничено, поэтому просим записаться заранее на сайте. Если ваши планы изменятся, сообщите нам, чтобы ваше место мог занять кто-то другой.|What should you do if you can’t come after all?|Let the library know|Give the ticket to a friend|Pay a fee
Марина давно мечтала открыть своё кафе, но родители были против: они считали, что это слишком рискованно. Она всё-таки взяла кредит и нашла помещение недалеко от вокзала. Первые месяцы были трудными, зато сейчас там почти всегда нет свободных мест.|How is the café doing now?|It is almost always full.|It had to close.|Hardly anyone comes.`,
  },
  B2: {
    words: `
последствие|consequence|Это неизбежное последствие кризиса.
преувеличивать|to exaggerate|Не надо преувеличивать опасность.
предположение|assumption|Это всего лишь предположение.
противоречие|contradiction|В его словах есть противоречие.
осуществить|to make a reality|Ей удалось осуществить свою мечту.
преимущество|advantage|Главное преимущество этой модели — цена.
недоразумение|misunderstanding|Произошло досадное недоразумение.
убедительный|convincing|Он привёл убедительный аргумент.
ущерб|damage|Пожар причинил большой ущерб.
пренебрегать|to neglect|Нельзя пренебрегать своим здоровьем.
вопреки|contrary to|Вопреки прогнозам пошёл снег.
сдержанный|reserved|Он очень сдержанный человек.
сомневаться|to doubt|Я начинаю сомневаться в успехе.
неравенство|inequality|В стране растёт социальное неравенство.
усугубить|to make worse|Эта мера может усугубить проблему.
способствовать|to contribute|Спорт может способствовать успеху в учёбе.
добросовестно|conscientiously|Она добросовестно выполняет свою работу.
отрасль|sector|Туризм — важная отрасль экономики.
заблуждение|misconception|Это распространённое заблуждение.
устаревший|outdated|Это устаревший метод.`,
    listen: `
Проект, скорее всего, придётся отложить, поскольку финансирование до сих пор не одобрили.|The project will probably have to be postponed, because the funding still hasn’t been approved.|The project was stopped because the money ran out.|The project can start, because the funding has finally been approved.
Он вряд ли согласится, но попробовать всё-таки стоит.|He is unlikely to agree, but it’s still worth trying.|He will surely agree if we try.|He agreed, although it was expensive.
Не то чтобы мне не понравилось, просто я ожидал большего.|It isn’t that I didn’t like it, I just expected more.|I didn’t like it at all, just as I had expected.|I liked it more than I had expected.
Чем бы ни закончились переговоры, договор мы подпишем не раньше осени.|However the talks end, we won’t sign the contract before autumn.|If the talks end well, we will sign the contract before autumn.|The talks ended in autumn without a contract.
Если бы не твой совет, я бы так и не решилась уволиться.|Without your advice I would never have dared to quit my job.|On your advice I decided not to quit my job.|I quit my job although you advised me not to.`,
    reply: `
По-моему, запрещать телефоны в школе бессмысленно.|Не соглашусь: без них дети лучше сосредотачиваются.|Да, мой телефон тоже разрядился.|В школу нельзя звонить после шести.
Вы не будете возражать, если я закурю?|Честно говоря, лучше бы вы вышли на балкон.|Спасибо, я уже пообедал.|Нет, я вам не возражал.
Давайте вернёмся к этому вопросу на следующей неделе.|Хорошо, я как раз успею подготовить цифры.|Я вернулся ещё на прошлой неделе.|Этот вопрос задал мой коллега.
Сколько можно тебя ждать!|Прости, я застрял в пробке.|Спасибо, я никуда не спешу.|Ждать можно в соседнем зале.
Похоже, мы друг друга неправильно поняли.|Да, давайте я объясню ещё раз.|Нет, мы совсем не похожи.|Я понимаю по-французски.`,
    say: `
Почему вы выбрали эту профессию?|Because I’ve always wanted to help people.|Потому что я всегда хотел помогать людям.|(Потому) (что) (я) всегда хотел~хотела~мечтал~мечтала помогать людям
Вы согласитесь на это предложение?|It depends on the price.|Это зависит от цены.|(Это) (всё) зависит от цены
Вы успеете закончить проект?|Yes, if nobody gets in my way.|Да, если мне никто не помешает.|(Да) (успею) если (мне) (меня) никто не будет~помешает~потревожит~мешает (мешать~отвлекать)
Почему он не пришёл на встречу?|He probably forgot about the meeting.|Он, наверное, забыл о ней.|(Он) наверное~наверняка~видимо~вероятно (он) забыл (о~про) (ней~неё~встрече~встречу)/(Он) скорее всего (он) забыл (о~про) (ней~неё~встрече~встречу)`,
    gap: `
{Прочитав,Прочитал,Читающий} письмо, она сразу позвонила матери.|After reading the letter, she called her mother at once.
Дом, {построенный,построивший,построив} в прошлом веке, скоро снесут.|The house built in the last century will soon be torn down.
Сколько бы он ни {старался,старается,постарается}, ничего не выходило.|However hard he tried, nothing worked.
Благодаря {вашей помощи,вашу помощь,вашей помощью} мы всё успели.|Thanks to your help we managed everything.
Он говорит так, {будто,чтобы,поскольку} сам там был.|He talks as if he had been there himself.
Мы {дошли,подошли,перешли} до реки и повернули назад.|We walked as far as the river and turned back.
{Ни один,Не один,Один} студент не сдал экзамен.|Not a single student passed the exam.`,
    form: `
Он отвечал, не {глядя} мне в глаза.|глядеть|He answered without looking me in the eye.
Более {пятисот} человек подписали петицию.|пятьсот|More than five hundred people signed the petition.
Решение было {принято} единогласно.|принять|The decision was made unanimously.
Он пользуется большим {уважением}.|уважение|He is highly respected.
Всё зависит от {обстоятельств}.|обстоятельства|Everything depends on the circumstances.
Студенты, {живущие} в общежитии, платят меньше.|жить|Students living in the dormitory pay less.`,
    order: `
Вряд ли кто-нибудь об этом знает./Вряд ли об этом кто-нибудь знает/Вряд ли кто-нибудь знает об этом/Об этом вряд ли кто-нибудь знает/Кто-нибудь вряд ли об этом знает/Вряд ли знает кто-нибудь об этом/Вряд ли об этом знает кто-нибудь|Hardly anyone knows about it.
Мне бы не хотелось вас обидеть./Мне не хотелось бы вас обидеть/Мне бы не хотелось обидеть вас/Мне не хотелось бы обидеть вас/Не хотелось бы мне вас обидеть/Не хотелось бы мне обидеть вас/Вас мне бы не хотелось обидеть/Вас мне не хотелось бы обидеть|I wouldn’t want to offend you.
Что бы ни случилось, я буду рядом./Я буду рядом что бы ни случилось/Что бы ни случилось рядом буду я/Что бы ни случилось буду я рядом/Что бы ни случилось буду рядом я|Whatever happens, I’ll be there.
Он ушёл, даже не попрощавшись./Он даже не попрощавшись ушёл/Даже не попрощавшись он ушёл/Даже не попрощавшись ушёл он|He left without even saying goodbye.
Дело в том, что билеты уже распроданы./Дело в том что уже распроданы билеты/Дело в том что билеты распроданы уже|The thing is that the tickets are already sold out.`,
    text: `
Исследователи опросили две тысячи сотрудников, работающих удалённо. Большинство из них отметили, что стали продуктивнее, однако почти половина пожаловалась на одиночество и размытые границы между работой и личной жизнью. Авторы приходят к выводу, что оптимальным остаётся смешанный формат.|What do the authors consider best?|A mix of office and working from home|Working from home only|A return to the office
Реставрация усадьбы затянулась: первоначально её планировали завершить к весне, но под полом обнаружили фрагменты более старого здания. Работы приостановили до приезда археологов. По словам директора музея, находка лишь повысит интерес посетителей, хотя открытие придётся перенести как минимум на год.|Why has the work stopped?|Remains of an older building were found.|The money has run out.|The director is against the restoration.
Принято считать, что многозадачность экономит время. На самом деле мозг не выполняет несколько дел одновременно, а быстро переключается между ними, и каждое переключение требует усилий. Поэтому те, кто сосредотачивается на одной задаче, как правило, справляются быстрее и допускают меньше ошибок.|What does the text say about multitasking?|It costs time and causes mistakes.|It trains the brain.|It helps with simple tasks.`,
  },
}
export const bank: Bank = { letters, levels, extras: "а и ну вот да пожалуйста спасибо" }
