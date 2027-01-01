import type { Bank } from "../types"

/**
 * The questions of the level tests, one per line. Each test draws some of them, so a second try differs from the first.
 * Fields are separated by |. What the learner reads in their own language stands in Russian.
 */

/** The alphabet has kinds of questions of its own. */
const letters = {
  /** Words that the app has a picture of. */
  words: "milk pizza taxi banana lemon robot dog cat fish book moon house apple window water train phone bread coffee school tree",
  /** Heard. The others are only shown: heard|other|other */
  listen: `
Good morning!|Good night!|Goodbye!
Thank you!|You’re welcome!|See you!
How are you?|Who are you?|Where are you?
Excuse me!|Yes, please!|Hello!
What’s your name?|What’s this?|Where’s the bus?`,
  /** The teacher says|fits|does not|does not */
  reply: `
Hello!|Hi!|Thanks!|Sorry!
How are you?|I’m fine, thanks!|I’m Anna.|See you tomorrow!
Thank you!|You’re welcome!|Hello!|Good morning!
What’s your name?|I’m Anna.|I’m fine, thank you.|Goodbye!
Nice to meet you!|Nice to meet you, too!|No, thank you.|Good night!`,
  /** A letter and its sound, then two wrong sounds. */
  sound: `
B|как «б» в слове «банан»|как «в» в слове «ваза»|как мягкий знак, без звука
C|как «к» в слове «кот»|как «ч» в слове «чай»|как «г» в слове «год»
H|лёгкий выдох, похожий на «х»|как «н» в слове «нос»|как «ж» в слове «жук»
J|как «дж» в слове «джинсы»|как «й» в слове «йогурт»|как «г» в слове «год»
N|как «н» в слове «нос»|как «и» в слове «игра»|как «п» в слове «парк»
P|как «п» в слове «парк»|как «р» в слове «роза»|как «б» в слове «банан»
R|как «р», но язык не дрожит|как «я» в слове «яблоко»|как «г» в слове «год»
V|как «в» в слове «ваза»|как «у» в слове «утка»|как «л» в слове «лампа»
W|как короткое «у», губы трубочкой|как «ш» в слове «школа»|как «в» в слове «ваза»
X|как «кс» в слове «такси»|как «х» в слове «хлеб»|как «ж» в слове «жук»
Y|как «й» в слове «йогурт»|как «у» в слове «утка»|как «ч» в слове «чай»`,
  /** Heard word|its first letter|others */
  first: `
banana|B|P|D
dog|D|T|G
milk|M|N|W
window|W|V|U
violin|V|W|F
hat|H|N|A
zebra|Z|J|T
robot|R|L|P`,
  /** Heard words to put together from their letters. */
  spell: "duck lamp hotel bus snake park fish",
}

const levels: Bank["levels"] = {
  A1: {
    /** word|meaning|a sentence with exactly this form */
    words: `
bread|хлеб|We need bread and cheese.
brother|брат|My brother lives in Chicago.
yesterday|вчера|I saw Tom yesterday.
kitchen|кухня|The kitchen is small but nice.
tired|уставший|I’m very tired today.
bridge|мост|The bus stops near the bridge.
spring|весна|It rains a lot in spring.
sleep|спать|Children need to sleep.
slowly|медленно|Please speak slowly.
umbrella|зонт|Take your umbrella!
hungry|голодный|Are you hungry?
Friday|пятница|See you on Friday!
buy|купить|Where can I buy stamps?
teacher|учитель|Her dad is a teacher.
cheap|дешёвый|This hotel is very cheap.
never|никогда|He never eats fish.
chair|стул|There is a cat on the chair.
birthday|день рождения|When is your birthday?
left|налево|Turn left at the bank.
dirty|грязный|My shoes are dirty.`,
    /** heard|its meaning|two wrong meanings */
    listen: `
My brother has two dogs and a cat.|У моего брата две собаки и кошка.|У моего брата собака и две кошки.|У меня две собаки, а у брата кошка.
It’s cold today, but it isn’t raining.|Сегодня холодно, но дождя нет.|Сегодня холодно, и идёт дождь.|Сегодня тепло, но идёт дождь.
She gets up at six and goes to work by bus.|Она встаёт в шесть и едет на работу на автобусе.|Она встаёт в семь и едет на работу на автобусе.|Она встаёт в шесть и идёт на работу пешком.
There are three rooms and a small kitchen in our apartment.|В нашей квартире три комнаты и маленькая кухня.|В нашей квартире две комнаты и большая кухня.|В нашем доме тринадцать маленьких комнат.
I can swim, but I can’t ski.|Я умею плавать, но не умею кататься на лыжах.|Я умею кататься на лыжах, но не умею плавать.|Я не умею ни плавать, ни кататься на лыжах.`,
    /** the teacher says|fits|does not|does not */
    reply: `
What would you like to drink?|Orange juice, please.|Yes, I do.|It’s on the table.
How much is this T-shirt?|It’s fifteen dollars.|It’s three o’clock.|I have two T-shirts.
When does the movie start?|At half past eight.|It’s very good.|At the movie theater.
Is there a bank near here?|Yes, it’s next to the post office.|Yes, I am.|No, he doesn’t.
What are you doing?|I’m making pasta.|I’m a driver.|I’m from Spain.`,
    /** the teacher says|what the learner wants to say|the answer|patterns of all right answers, see fits() */
    say: `
Hi! Can I help you?|Кофе с молоком, пожалуйста.|Coffee with milk, please.|(I) (would) (will) (like) (have) (want) (can) (could) (get) (to) (drink) (a) (some) (cup) (of) coffee with milk (please)
Where do you live?|Я живу в маленьком городе.|I live in a small town.|(I) (live) in a small~little town~city
What time is it?|Семь тридцать.|It’s seven thirty.|(It) (is) (now) seven thirty (now)/(It) (is) (now) half past seven (now)
Do you have any brothers or sisters?|Да, у меня две сестры.|Yes, I have two sisters.|(Yes) (I) (do) (I) (have) (got) two sisters`,
    /** a sentence with {the right form, wrong ones}|its meaning */
    gap: `
She {lives,live,living} in Boston.|Она живёт в Бостоне.
{There are,There is,It is} two chairs in the kitchen.|На кухне два стула.
He has {an,a,many} old car.|У него старая машина.
I don’t have {any,some,no} money.|У меня нет денег.
Where {do,are,does} they work?|Где они работают?
Look! The baby {is sleeping,sleeps,sleep}.|Смотри! Малыш спит.
The bank opens {at,on,in} nine.|Банк открывается в девять.`,
    /** a sentence with {the right form/another right one}|the basic form|its meaning */
    form: `
He {goes} to school by bus.|go|Он ездит в школу на автобусе.
I have three {children}.|child|У меня трое детей.
My sister {has} a new phone.|have|У моей сестры новый телефон.
I don’t know {him}.|he|Я его не знаю.
We are {watching} a movie.|watch|Мы сейчас смотрим фильм.
These {women} are doctors.|woman|Эти женщины – врачи.`,
    /** a sentence/other right orders|its meaning */
    order: `
What time does the store open?|Во сколько открывается магазин?
I never drink coffee in the evening./In the evening I never drink coffee|Я никогда не пью кофе вечером.
How much are these shoes?|Сколько стоят эти туфли?
Can you help me with my bag?|Можешь помочь мне с сумкой?
There is no milk in the fridge./In the fridge there is no milk|В холодильнике нет молока.`,
    /** a text|the question|the right answer|two wrong ones */
    text: `
Hello! I’m Lukas. I’m from Austria, but I live in Chicago now. I work in a small restaurant. I love my job, but I don’t like the cold winters here.|Что Лукасу не нравится?|Холодные зимы|Его работа|Маленькие рестораны
Sunny Café. Breakfast from 8 to 11. Lunch from 12 to 3. Sandwiches and coffee all day. We are closed on Tuesday.|Что можно съесть в четыре часа дня?|Бутерброд|Завтрак|Обед
Hi Kate! I’m at the supermarket. We have eggs and milk, but there is no butter and no sugar. Do we need bread, too? Call me! Jonas|Чего точно нет дома?|Масла и сахара|Яиц и молока|Хлеба и яиц`,
  },
  A2: {
    words: `
neighbor|сосед|Our neighbor plays the piano.
forget|забыть|Don’t forget your keys!
healthy|здоровый|She is ninety and still healthy.
border|граница|We crossed the border at night.
borrow|взять на время|Can I borrow your pen?
stairs|лестница|The elevator is broken, so take the stairs.
medicine|лекарство|Take this medicine twice a day.
angry|сердитый|Why is your boss so angry?
advice|совет|Thanks for your advice!
expensive|дорогой, не дешёвый|The tickets were too expensive.
invite|пригласить|I want to invite you to dinner.
carefully|осторожно|Drive carefully, the road is wet.
passenger|пассажир|One passenger has no ticket.
believe|верить|I can’t believe it!
dangerous|опасный|This road is dangerous at night.
noise|шум|What was that noise?
already|уже|I have already eaten.
pillow|подушка|This pillow is too hard.
worry|беспокоиться|Don’t worry, we have time.
empty|пустой|The fridge is empty again.`,
    listen: `
We were going to have a picnic, but it started to snow.|Мы собирались устроить пикник, но пошёл снег.|Мы устроили пикник, хотя шёл снег.|Мы устроим пикник, если не будет снега.
You don’t have to wear a tie at work.|На работе необязательно носить галстук.|На работе нельзя носить галстук.|На работе нужно носить галстук.
Kate is taller than her brother, but he is older.|Кейт выше своего брата, но он старше.|Кейт ниже своего брата, но она старше.|Кейт и выше, и старше своего брата.
My parents have been to Italy, but I haven’t.|Мои родители были в Италии, а я ещё нет.|Мы с родителями были в Италии.|Мои родители никогда не были в Италии.
The doctor told him to stay in bed until Monday.|Врач велел ему лежать до понедельника.|Врач велел ему прийти в понедельник.|Врач придёт к нему в понедельник.`,
    reply: `
How was your weekend?|Great! We went to the lake.|We’re going to the lake tomorrow.|It’s on Saturday.
Have you ever eaten octopus?|Yes, once, on vacation.|Yes, it’s in the kitchen.|No, I’m eating now.
Should I bring anything to the party?|Just some drinks, please.|Yes, I brought it yesterday.|No, the party was boring.
I’m looking for a present for my dad.|What does he like?|Happy birthday!|He’s looking for you, too.
Excuse me, has the train to Boston left yet?|No, it leaves in five minutes.|Yes, I live in Boston.|No, it’s very expensive.`,
    say: `
How do you get to work?|Обычно на автобусе, иногда пешком.|Usually by bus, sometimes on foot.|(I) usually (go~travel~get) (there) (to) (work) by bus (and~but) sometimes (I) (go) on foot/(I) usually (go~travel~get) (there) (to) (work) by bus (and~but) sometimes (I) walk/(I) usually take~ride the~a bus (to) (work) (and~but) sometimes (I) walk/(I) usually take~ride the~a bus (to) (work) (and~but) sometimes (I) (go) on foot
Why are you so tired?|Мне нужно было рано встать.|I had to get up early.|(Because) I had~needed to get~wake up (very) early (today) (this) (morning)
What did you do last weekend?|Мы ездили к морю.|We went to the beach.|(We) went~drove~traveled to the sea~ocean~beach~seaside~coast
When will you be back?|Мы вернёмся в воскресенье вечером.|We’ll be back on Sunday evening.|(We) (will) (are) (be) (come~coming~get) (back) (return) (on) Sunday (in) (the) evening~night`,
    gap: `
She {bought,buys,buy} a new bike last week.|На прошлой неделе она купила новый велосипед.
This is the {best,better,good} pizza in town.|Это лучшая пицца в городе.
There isn’t {much,many,few} time left.|Осталось не так много времени.
We were making dinner when the phone {rang,rings,ring}.|Мы готовили ужин, когда зазвонил телефон.
You {don’t have to,mustn’t,can’t} pay, it’s free.|Платить не нужно, это бесплатно.
Have you {ever,yet,sometimes} been to Canada?|Вы когда-нибудь были в Канаде?
My sister sings very {well,good,nice}.|Моя сестра очень хорошо поёт.`,
    form: `
They {went} to the theater yesterday.|go|Вчера они ходили в театр.
This test was {easier} than the last one.|easy|Этот тест был легче прошлого.
Have you {seen} my glasses?|see|Вы не видели мои очки?
She drives very {carefully}.|careful|Она очень осторожно водит машину.
I enjoy {cooking} for friends.|cook|Мне нравится готовить для друзей.
It’s the {oldest} house on our street.|old|Это самый старый дом на нашей улице.`,
    order: `
How long does it take to get there?|Сколько времени туда добираться?
You should drink more water.|Тебе стоит пить больше воды.
She is not as tall as her sister.|Она не такая высокая, как её сестра.
What were you doing when we called?/When we called what were you doing|Что вы делали, когда мы позвонили?
We are going to paint the kitchen on Saturday./On Saturday we are going to paint the kitchen|В субботу мы собираемся красить кухню.`,
    text: `
Hi Tom, I’m sorry, but I have to cancel our tennis game on Thursday. I hurt my foot yesterday when I was running for the bus. The doctor says I shouldn’t play for two weeks. Do you want to watch a game on TV at my place instead? Ben|Почему Бен не может играть в четверг?|Он повредил ногу.|Он опоздал на автобус.|Он хочет посмотреть матч по телевизору.
The swimming pool is open from 7 a.m. to 9 p.m. Children under ten must come with an adult. On Fridays the pool closes two hours earlier because of swimming lessons.|Во сколько бассейн закрывается в пятницу?|В семь вечера|В девять вечера|В пять вечера
Last summer Amira worked at a hotel by the sea. She had to get up at five every morning, and the work was hard. But she met people from all over the world, and now she has friends in six countries. She would like to go back next year.|Что Амира думает о своей работе?|Было тяжело, но ей хочется вернуться.|Было легко, но скучно.|Ей не понравились гости.`,
  },
  B1: {
    words: `
decision|решение|It was a very hard decision.
improve|улучшить|I want to improve my pronunciation.
unless|если только не|We’ll be late unless we hurry.
disappointed|разочарованный|The fans were disappointed after the game.
environment|окружающая среда|Plastic is bad for the environment.
apologize|извиниться|You should apologize to her.
reliable|надёжный|Anna is a reliable friend.
equipment|оборудование|The hospital bought new equipment.
knowledge|знания|His knowledge of history is amazing.
curious|любопытный|Cats are curious animals.
recommend|рекомендовать|Which dish do you recommend?
responsible|ответственный|Who is responsible for the tickets?
witness|свидетель|The police are looking for a witness.
avoid|избегать|I try to avoid sugar.
patience|терпение|Teaching takes a lot of patience.
generous|щедрый|My aunt is very generous with presents.
confident|уверенный в себе|She looks calm and confident.
wedding|свадьба|Their wedding is in June.
temporary|временный|It’s only a temporary job.
destroy|разрушить|The storm could destroy the bridge.`,
    listen: `
If I were you, I’d talk to her before it’s too late.|Тебе стоит поговорить с ней, пока не поздно.|Тебе не стоит с ней говорить, уже слишком поздно.|Она хочет поговорить с тобой, но попозже.
The bridge is being repaired, so we have to take the ferry.|Мост ремонтируют, поэтому нам придётся плыть на пароме.|Мост уже починили, и паром больше не нужен.|Паром ремонтируют, поэтому мы поедем по мосту.
He told me he hadn’t received my letter.|Он сказал, что не получил моего письма.|Он сказал, что не напишет мне.|Он не сказал, что получил моё письмо.
She’s been working here since she finished college.|Она работает здесь с тех пор, как окончила колледж.|Она работала здесь, пока училась в колледже.|Она уволилась отсюда, когда окончила колледж.
I’m used to getting up early, so it doesn’t bother me.|Ранние подъёмы мне привычны и не мешают.|Раньше приходилось вставать рано, а теперь нет.|Мне никак не привыкнуть вставать рано.`,
    reply: `
I can’t find my wallet anywhere.|Maybe you left it at the café.|I’m glad you found it.|It’s made of leather.
Would you mind closing the window?|Not at all. It’s getting chilly.|Yes, it’s a big window.|No, I didn’t close it.
You’ve been learning Spanish for years, haven’t you?|Yes, since I was ten.|Yes, starting next year.|No, I haven’t been to Spain.
What’s the new teacher like?|She’s strict but fair.|She likes coffee.|She’s in room five.
This sweater shrank the first time I washed it.|I’m sorry. Do you still have the receipt?|Great! Would you like another one?|The fitting room is over there.`,
    say: `
What would you do with a million dollars?|Мы бы отправились в кругосветное путешествие.|We would travel around the world.|(We~I) (would) travel~go~sail (all) around~round the (whole~entire) world/(We~I) (would) travel~see the (whole~entire) world/(We~I) (would) go~take (on) a trip~journey around~round the (whole~entire) world
How long have you lived here?|Я живу здесь с детства.|I’ve lived here since I was a child.|(I) (have) (been) (lived~living) (here) since (my) childhood/(I) (have) (been) (lived~living) (here) since I was (a) child~kid~little
Could you turn the music down?|Конечно. Извини за шум.|Of course. Sorry about the noise.|(Of) (course) (sure) (I) (am) (so) sorry about~for the noise
How was the movie?|Лучше, чем мы ожидали.|It was better than we expected.|(It) (was) (much) better than we (had) expected~thought (it) (would) (be)`,
    gap: `
If it {rains,will rain,would rain} tomorrow, we’ll stay home.|Если завтра пойдёт дождь, мы останемся дома.
I {have known,know,am knowing} Anna for ten years.|Я знаю Анну десять лет.
The man {who,which,what} lives next door is a pilot.|Мужчина, который живёт рядом, – пилот.
This bridge {was built,built,has built} in 1890.|Этот мост построили в 1890 году.
She is interested {in,on,for} art.|Она интересуется искусством.
He asked me where {I lived,did I live,do I live}.|Он спросил, где я живу.
It was {such,so,very} a beautiful day!|Какой это был прекрасный день!`,
    form: `
I’m looking forward to {seeing} you.|see|С нетерпением жду встречи с тобой.
By the time we arrived, the train had {left}.|leave|Когда мы приехали, поезд уже ушёл.
If we {had} more time, we would read more.|have|Если бы у нас было больше времени, мы бы больше читали.
These cookies were {made} by my grandmother.|make|Это печенье сделала моя бабушка.
She has been {waiting} for an hour.|wait|Она ждёт уже час.
Thank you for the {invitation}!|invite|Спасибо за приглашение!`,
    order: `
Do you know where the station is?|Ты знаешь, где вокзал?
I wish I could speak French.|Жаль, что я не говорю по-французски.
She used to live in the country.|Раньше она жила в деревне.
The movie was so boring that we left.|Фильм был таким скучным, что мы ушли.
This is the book we told you about.|Это книга, о которой мы тебе говорили.`,
    text: `
Last month Jonas found an old camera at a flea market. At home he discovered that there was still a roll of film inside. He had the photos developed: they showed a wedding in the 1970s. Jonas posted them online, and three days later the bride called him. She had lost the camera on her honeymoon.|Кто позвонил Джонасу?|Женщина с фотографий|Продавец с рынка|Фотограф
Our gym is changing! From May 1, you will need the app to open the door. If you don’t have a smartphone, please ask for a plastic card at the front desk. The old keys will stop working at the end of April.|Что делать тем, у кого нет смартфона?|Попросить карточку на стойке|Открывать дверь старым ключом|Искать другой спортзал
I always thought running was boring. Then my neighbor asked me to run with her dog while she was in the hospital. At first I only did it for the dog. But when she came home and thanked me, I felt almost sad. Two weeks later I got a dog of my own.|Почему автору стало грустно?|Пробежки с собакой закончились.|Соседка попала в больницу.|Собака убежала.`,
  },
  B2: {
    words: `
inevitable|неизбежный|In a big city, noise is inevitable.
reluctantly|неохотно|He reluctantly agreed to the plan.
evidence|улики|The police have found no evidence.
loneliness|одиночество|Loneliness can make people ill.
prejudice|предубеждение|It takes courage to fight prejudice.
ambiguous|двусмысленный|His answer was deliberately ambiguous.
threaten|угрожать|Long droughts threaten the harvest.
shortage|дефицит|There is a shortage of nurses.
compromise|компромисс|Both sides agreed to a compromise.
underestimate|недооценивать|Never underestimate a quiet person.
distinguish|различать|Can you distinguish between the two sounds?
obstacle|препятствие|The biggest obstacle is a lack of money.
negotiate|вести переговоры|We need to negotiate with the owner.
coincidence|совпадение|Meeting him there was pure coincidence.
stubborn|упрямый|My brother is as stubborn as a mule.
burden|обуза|I don’t want to be a burden to anyone.
gratitude|благодарность|Words can’t express my gratitude.
flaw|изъян|The plan has one serious flaw.
hesitate|колебаться|Please don’t hesitate to ask.
pollution|загрязнение|Air pollution is getting worse.`,
    listen: `
Had we known it would take this long, we would have brought a book.|Знай мы, что это так надолго, мы бы взяли книгу.|Мы знали, что это надолго, и взяли книгу.|Мы не знали, что эту книгу так долго читать.
There’s hardly anyone who hasn’t heard of her.|О ней слышали почти все.|О ней почти никто не слышал.|Она почти никого здесь не знает.
The meeting has been put off until further notice.|Встречу отложили, новой даты пока нет.|Встреча состоится, как и было объявлено.|О встрече сообщили слишком поздно.
He’s supposed to have sold the company, but I doubt it.|Говорят, он продал фирму, но мне в это не верится.|Он должен был продать фирму, но не стал.|Он продал фирму и теперь сомневается, правильно ли поступил.
I couldn’t agree more with what Anna said.|Я полностью поддерживаю слова Анны.|Я никак не могу согласиться с Анной.|Мне хотелось бы, чтобы Анна сказала больше.`,
    reply: `
I don’t think we should raise our prices again.|Neither do I. We’d lose half our customers.|So do I. Let’s do it today.|Yes, I got it for a good price.
You might have told me you were bringing your dog!|Sorry, it completely slipped my mind.|Thanks, that’s very thoughtful of you.|He might be a little late tonight.
Can I get back to you on that?|Sure, but I need an answer by Friday.|Yes, the back door is open.|No, I came back last night.
To be honest, your talk was a bit hard to follow.|Thanks for telling me. Which part was unclear?|Of course, follow me, it’s this way.|Yes, honesty is very important to me.
I’ve had it with this printer!|Let me take a look. Maybe it’s just out of paper.|Great, where did you buy it?|Of course you can have it.`,
    say: `
Why did you turn down the offer?|Потому что зарплата была слишком низкой.|Because the salary was too low.|(Because) (the~their) salary~pay~wages~money was~were too low~small
Why isn’t Tom answering his phone?|Он, должно быть, забыл его дома.|He must have left it at home.|(He) must have left~forgotten it~his (phone) at home/(He) (has) (is) probably left~forgot~forgotten it~his (phone) at home
Is it worth seeing the exhibition?|Да, но билеты лучше купить заранее.|Yes, but it’s better to buy tickets in advance.|(Yes) (it) (is) (worth) (it) but it is~would (be) better to buy~get~book (the~your) tickets (in) advance~beforehand~early/(Yes) (it) (is) (worth) (it) but it is~would (be) better to buy~get~book (the~your) tickets ahead of time/(Yes) (it) (is) (worth) (it) but (you) should buy~get~book (the~your) tickets (in) advance~beforehand~early/(Yes) (it) (is) (worth) (it) but (you) should buy~get~book (the~your) tickets ahead of time/(Yes) (it) (is) (worth) (it) but (you) (had) (would) better buy~get~book (the~your) tickets (in) advance~beforehand~early/(Yes) (it) (is) (worth) (it) but (you) (had) (would) better buy~get~book (the~your) tickets ahead of time
When will you make a decision?|Как только мы поговорим с юристом.|As soon as we’ve talked to a lawyer.|(We) (will) (decide) as soon as we (have) talk~talked~speak~spoken to~with a~the~our lawyer~attorney`,
    gap: `
If she {had asked,would ask,would have asked} us, we would have helped her.|Если бы она нас попросила, мы бы ей помогли.
{Despite,Although,However} the delay, we arrived on time.|Несмотря на задержку, мы приехали вовремя.
Not only {did he lie,he lied,lied he}, but he also blamed his sister.|Он не только соврал, но и свалил вину на сестру.
By next June, she {will have finished,will be finishing,is finishing} her degree.|К следующему июню она уже закончит учёбу.
I’m used to {working,work,worked} at night.|Работать по ночам для меня привычно.
She insisted {on,to,for} paying the bill.|Она настояла на том, чтобы заплатить по счёту.
He must {have forgotten,forgot,had forgotten} about the meeting.|Наверное, он забыл о встрече.`,
    form: `
We had our car {repaired} last week.|repair|На прошлой неделе нам починили машину.
I wish you {were/was} here.|be|Жаль, что тебя здесь нет.
Instead of {complaining}, let’s find a solution.|complain|Вместо того чтобы жаловаться, давай найдём решение.
His {behavior/behaviour} at the party surprised us all.|behave|Его поведение на вечеринке всех нас удивило.
It is highly {unlikely} that they will win.|likely|Они вряд ли выиграют.
The thief is thought to have {escaped} through the window.|escape|Считается, что вор сбежал через окно.`,
    order: `
Hardly had we left when it started to rain.|Едва мы вышли, как пошёл дождь.
It is not worth worrying about.|Об этом не стоит беспокоиться.
What surprised me most was his calm voice./His calm voice was what surprised me most|Больше всего меня удивил его спокойный голос.
She is said to have been a spy.|Говорят, она была шпионкой.
It was my sister who paid for everything.|За всё заплатила именно моя сестра.`,
    text: `
Researchers asked 1,200 office workers to take a short walk after lunch for ten weeks. Most participants reported that they felt less stressed and concentrated better in the afternoon. Those who walked with colleagues, however, benefited less: instead of switching off, they kept talking about work. The authors therefore recommend walking alone or with friends.|Почему прогулки с коллегами помогали хуже?|Люди продолжали говорить о работе.|Такие прогулки были слишком короткими.|Коллеги ходили слишком быстро.
Critics tore the novel apart when it was published in 1932, and its author never wrote another one. She spent the rest of her life running a small bakery, and even her children knew nothing about the book. It was only when a student came across a copy in a secondhand store that the novel was reprinted. Today it is required reading in many schools.|Почему роман напечатали снова?|Его случайно нашёл один студент.|Об этом попросили дети писательницы.|Критики изменили своё мнение.
Buying local food is not always the greener choice. Tomatoes grown in a heated greenhouse nearby may cause more emissions than tomatoes that ripened in the sun and traveled a thousand miles by truck. What matters more is what we eat, not where it comes from: replacing beef with beans twice a week saves more than buying everything at the farmers’ market.|Что, по мнению автора, важнее всего?|Что именно мы едим|Откуда привезли продукты|Где мы покупаем продукты`,
  },
}
export const bank: Bank = { letters, levels, extras: "and well oh yes ok please thank thanks you" }
