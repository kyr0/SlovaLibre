import {
  build, check, choose, dialogue, fill, match, nothing, order, paradigm, read, rule, say, sort, story, truth, write,
  type Sheet,
} from "../../../exercises/sheet"

const pickForm = say("Какая форма верна?")
const pickWord = say("Какое слово подходит?")
const whatFits = say("Что подходит?")
const halves = say("Соедини половинки предложений.")
/** Linking times, conditions, guesses and longer texts, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const b1Sheets: Sheet[] = [
  {
    id: "b1-01", text: "I've lost my keys", title: say("Результат сейчас или рассказ о прошлом"), cover: "key", tone: "teal",
    tasks: [
      rule({ title: say("Два взгляда на прошлое"), text: say("По-русски и там и там «потерял». *I've lost my keys* говорит о настоящем: ключей нет. *I lost my keys yesterday* рассказывает о прошлом, поэтому с *yesterday, ago, last week* и *when* нельзя сказать *have*.") }),
      choose([["When … your first job?", "have you found", "+did you find", "you found"], ["I … him since we were kids.", "know", "knew", "+have known"], ["They … to Canada in 2020.", "+moved", "have moved", "were move"], ["This is the first time I … sushi!", "eat", "am eating", "+have eaten"], ["She … her glasses, so she can't read the menu now.", "+has lost", "had lose", "is lost"]], pickForm),
      dialogue(["Host: How many books {have} you written so far?|Сколько книг вы уже написали?", "Writer: Nine. The tenth {hasn't} come out yet.|Девять. Десятая ещё не вышла.", "Host: When {did} you start writing?|Когда вы начали писать?", "Writer: I {wrote} my first story when I was seven.|Первый рассказ я написала в семь лет.", "Host: {Has} anyone in your family read them all?|А в вашей семье кто-нибудь прочитал их все?", "Writer: My mother. She {found} a mistake just yesterday!|Мама. Только вчера она нашла ошибку!"], { how: say("Интервью с писательницей. Дополни диалог."), extra: ["written"] }),
      write({ how: say("Что уже получилось в этом году? Назови три вещи и скажи, когда это было."), help: ["This year I've …", "I've already …", "I … in March."], lines: 4, model: "This year I've changed jobs, I've read twelve books and I've learned to swim. I started my new job in March. I swam my first mile in July, and I was very proud." }),
    ],
  },
  {
    id: "b1-02", text: "For ten years, since 2015", title: say("Как давно?"), cover: "watch", tone: "teal",
    tasks: [
      rule({ title: say("Началось раньше и продолжается"), text: say("«Я живу здесь пять лет» по-русски в настоящем времени, а по-английски *I have lived here for five years*. *For* говорит, как долго, *since* с какого момента. Если важен сам процесс, говорят *I have been waiting*."), examples: ["I have known her for ten years.|Я знаю её десять лет.", "It has been raining since morning.|Дождь идёт с самого утра."] }),
      sort([["for", ["three weeks", "a long time", "half an hour", "ages"]], ["since", ["last summer", "Tuesday", "I was a child", "2019"]]], { how: say("*For* или *since*? Распредели.") }),
      choose([["How long … English?", "do you learn", "are you learning", "+have you been learning"], ["We … each other for twenty years.", "+have known", "know", "are knowing"], ["She … married for a month.", "is", "was being", "+has been"]], pickForm),
      build(["How long have you been waiting?|Давно ты ждёшь?", "I've had this bike for ten years.|Этот велосипед у меня уже десять лет."]),
      story("Jonas {moved} to Boston five years ago, so he has {lived} there {for} five years. He has {known} his best friend Omar {since} his first week in town. They have {been} playing in a band for two years, but they haven't {found} a good name for it yet.", { extra: ["was"] }),
    ],
  },
  {
    id: "b1-03", text: "The train had left", title: say("Что случилось ещё раньше"), cover: "station", tone: "teal",
    tasks: [
      rule({ title: say("Прошедшее перед прошедшим"), text: say("*Had* и третья форма показывают, что одно событие случилось раньше другого. По-русски это видно только из слов «уже» и «до этого»."), examples: ["When I arrived, the train had left.|Когда я приехал, поезд уже ушёл.", "When I arrived, the train left.|Я приехал, и тут поезд ушёл."] }),
      choose([["When we came in, they had finished dinner.", say("мы вошли"), say("+они доели ужин")], ["She was tired because she hadn't slept.", say("+она не спала"), say("она устала")], ["I read the book after I had seen the movie.", say("+фильм"), say("книга")]], say("Что было раньше?")),
      fill(["When we got to the theater, the play {had} already started.|Когда мы пришли в театр, спектакль уже начался.", "I didn't laugh because I {had heard} the joke before.|Я не смеялся, потому что уже слышал эту шутку.", "She {gave} the book back after she had finished it.|Она вернула книгу, когда дочитала её.", "It was my first flight: I {had never flown} before.|Это был мой первый полёт: раньше я никогда не летал."], { extra: ["has"] }),
      read([{ kind: "card", title: "The open door", text: "Nina came home at midnight and saw that the front door was open. Her heart stopped. Had someone broken in? Then she saw a note on the kitchen table. Her brother had arrived a day early. He had used his old key, written the note and gone out to get pizza. He had simply forgotten to close the door." }], [], say("Прочитай историю.")),
      order(["Nina's brother arrived.|Приехал брат Нины.", "He opened the door with his old key.|Он открыл дверь своим старым ключом.", "He wrote a note.|Он написал записку.", "He went out to get pizza.|Он пошёл за пиццей.", "Nina came home and saw the open door.|Нина пришла домой и увидела открытую дверь.", "She read the note.|Она прочитала записку."], say("В каком порядке всё было на самом деле?")),
    ],
  },
  {
    id: "b1-04", text: "I used to be shy", title: say("Раньше было не так"), cover: "guitar", tone: "teal",
    tasks: [
      rule({ title: say("*Used to* и *be used to*"), text: say("*I used to play* значит «раньше я играл, а теперь нет». В вопросе и отрицании *d* пропадает: *Did you use to play?* Совсем другое значит *I'm used to it*: «я к этому привык»."), examples: ["We used to live in a village.|Раньше мы жили в деревне.", "She is used to getting up early.|Она привыкла рано вставать."] }),
      match([["She used to eat meat.", "Now she's a vegetarian."], ["He used to be shy.", "Now he sings on stage."], ["They used to live downtown.", "Now they have a house by the lake."], ["I used to have long hair.", "Now it's very short."]], { how: say("Что было раньше и что теперь? Соедини.") }),
      choose([["I … coffee, but now I prefer tea.", "am used to drink", "+used to drink", "use to drink"], ["She's a nurse, so she … working at night.", "used to", "uses to", "+is used to"], ["Did you … have a pet?", "+use to", "used to", "using to"], ["The street is loud, but I … the noise.", "used to", "+am used to", "use to"]], pickForm),
      read([{ kind: "forum", title: "Life without a phone", text: "When I was a kid, nobody had a cell phone. We used to write notes and leave them under a stone near the school. In summer I used to go out after breakfast and come back for dinner, and my parents had no idea where I was. Now I have two children, and I get nervous if they don't answer in ten minutes. Were my parents braver than me, or did they just trust us more?\nOmar, 45" }], [], say("Прочитай запись на форуме.")),
      truth([["The children used to leave messages near the school.|Дети оставляли записки возле школы.", true], ["Omar's parents always knew where he was.|Родители всегда знали, где Омар.", false], ["Omar worries more than his parents did.|Омар беспокоится больше, чем его родители.", true]]),
    ],
  },
  {
    id: "b1-05", text: "The woman who lives next door", title: say("Который, которая, которые"), cover: "café", tone: "rose",
    tasks: [
      rule({ title: say("Человек, вещь или место?"), text: say("У «который» много форм, а по-английски важно только, о ком или о чём речь. Если дальше идёт своё подлежащее, *who* и *that* можно пропустить: *the book I read*. Запятая перед таким уточнением не нужна."), table: { head: [say("слово"), say("о чём речь"), say("пример")], rows: [["who, that", say("люди"), "a friend who helps"], ["that, which", say("вещи и животные"), "a car that works"], ["where", say("место"), "a town where I lived"], ["whose", say("чей, чья, чьи"), "a boy whose dog is lost"]] } }),
      match([["A dentist is someone", "who takes care of your teeth."], ["A fridge is a machine", "that keeps food cold."], ["A bakery is a store", "where you can buy fresh bread."], ["A twin is a child", "whose brother or sister was born on the same day."]], { how: say("Кто это или что это? Соедини.") }),
      choose([["The man … lives upstairs is a pilot.", "which", "+who", "where"], ["Here's the key … opens the gate.", "+that", "who", "whose"], ["I know a girl … mother is an astronaut.", "who", "that", "+whose"], ["That's the café … we first met.", "which", "+where", "who"], ["The cake … was delicious.", "+you made", "you made it", "who you made"]], whatFits),
      build(["I don't like people who talk during movies.|Я не люблю людей, которые болтают во время фильма.", "Is this the bus that goes to the airport?|Это тот автобус, который идёт в аэропорт?", "The movie we saw last night was great.|Фильм, который мы смотрели вчера вечером, был отличный."]),
    ],
  },
  {
    id: "b1-06", text: "If it rains, we'll stay", title: say("Если пойдёт дождь …"), cover: "umbrella", tone: "rose",
    tasks: [
      rule({ title: say("После *if* нет *will*"), text: say("«Если пойдёт дождь, мы останемся»: по-русски будущее стоит дважды. По-английски *will* бывает только в главной части. То же правило действует после *when, until, as soon as* и *unless* («если не»)."), examples: ["If it rains, we'll stay home.|Если пойдёт дождь, мы останемся дома.", "I won't go unless you come with me.|Я не пойду, если ты не пойдёшь со мной."] }),
      choose([["I'll call you when I … home.", "will get", "+get", "got"], ["We'll miss the plane … we leave right now.", "if", "when", "+unless"], ["If they lose tomorrow, they … very sad.", "+will be", "are", "were"], ["Don't open the door until I … back.", "will come", "came", "+come"]], whatFits),
      match([["If I go to bed early,", "I'll wake up before seven."], ["If I wake up before seven,", "I'll catch the first bus."], ["If I catch the first bus,", "I'll be the first at the office."], ["If I'm the first at the office,", "I'll get the comfortable chair."]], { how: say("Одно тянет за собой другое. Построй цепочку.") }),
      write({ how: say("К тебе впервые едет друг. Объясни, что делать, если что-то пойдёт не так."), points: [say("Автобус опаздывает."), say("Тебя ещё нет дома."), say("Друг проголодался.")], lines: 4, model: "If the bus is late, send me a text. If I'm not home yet, my neighbor will give you the key. If you get hungry, you'll find some soup in the fridge. I'll come home as soon as I finish work." }),
    ],
  },
  {
    id: "b1-07", text: "If I had a million", title: say("Если бы …"), cover: "money", tone: "rose",
    tasks: [
      rule({ title: say("Прошедшее, но не о прошлом"), text: say("Когда мы только мечтаем, после *if* стоит прошедшее время, а в главной части *would*. Вместе они работают как русское «бы». О себе обычно говорят *if I were*: «на твоём месте» это *if I were you*."), examples: ["If I had time, I would learn to paint.|Если бы у меня было время, я бы научился рисовать."] }),
      sort([[say("это возможно"), ["If I find it, I'll call.", "If she asks, I'll help."]], [say("это только мечта"), ["If I found it, I'd call.", "If she asked, I'd help."]]], { how: say("Возможно или только в воображении?") }),
      choose([[{ heard: "I'd help you." }, "+I'd help you.", "I'll help you.", "I help you."], [{ heard: "She'll come later." }, "She'd come later.", "She comes later.", "+She'll come later."], [{ heard: "We'd like to stay." }, "We like to stay.", "+We'd like to stay.", "We'll like to stay."]], say("Послушай. Какое предложение звучит?")),
      fill(["If I {were} you, I'd take the job.|На твоём месте я бы согласился на эту работу.", "If we {lived} closer, we'd meet more often.|Если бы мы жили ближе, мы бы виделись чаще.", "What {would} you do if you found a wallet?|Что бы ты сделал, если бы нашёл кошелёк?", "I {wouldn't} say that if it weren't true.|Я бы этого не говорил, если бы это было неправдой."], { extra: ["live"] }),
      write({ how: say("Представь: у тебя свободный год и сколько угодно денег. Что дальше?"), help: ["First I would …", "If I could …, I'd …", "I wouldn't …"], lines: 4, model: "First I would sleep for a week. Then I'd buy an old boat and sail around Greece with my best friends. If I could, I would take my grandma with me. And I wouldn't answer a single email!" }),
    ],
  },
  {
    id: "b1-08", text: "It was built in 1932", title: say("Важно дело, а не человек"), cover: "bridge", tone: "rose",
    tasks: [
      rule({ title: say("*Be* и третья форма"), text: say("По-русски мы просто говорим «построили», а по-английски здесь часто стоит пассив: *it was built*. Время показывает *be*, а того, кто это сделал, добавляют с *by*."), examples: ["The bridge was built in 1932.|Мост построили в 1932 году.", "English is spoken here.|Здесь говорят по-английски.", "The window was broken by a ball.|Окно разбили мячом."] }),
      paradigm([nothing, say("кто-то делает"), say("это делается")], [["every day", "They clean the room.", "The room {!is cleaned}."], ["yesterday", "They cleaned the room.", "The room {was cleaned}."], ["tomorrow", "They will clean the room.", "The room {will be cleaned}."], ["already", "They have cleaned the room.", "The room {has been cleaned}."]], { how: say("Время то же, взгляд другой. Дополни таблицу.") }),
      choose([["This cheese … in Italy.", "makes", "+is made", "is making"], ["The Eiffel Tower … in 1889.", "finished", "is finished", "+was finished"], ["The letters … tomorrow.", "+will be sent", "will send", "are send"], ["Help! My bike …!", "has stolen", "was stealing", "+has been stolen"], ["Breakfast … from seven to ten.", "+is served", "serves", "is serving"]], pickForm),
      order(["The cocoa beans are picked and dried in the sun.|Какао-бобы собирают и сушат на солнце.", "Then they are shipped to a factory.|Потом их везут на фабрику.", "There they are roasted and ground.|Там их обжаривают и перемалывают.", "After that, sugar and milk are added.|После этого добавляют сахар и молоко.", "Finally, the warm chocolate is poured into molds.|Наконец, тёплый шоколад разливают по формам."], say("Как делают шоколад? Расставь шаги по порядку.")),
    ],
  },
  {
    id: "b1-09", text: "Stop eating, stop to eat", title: say("*-ing* или *to* после глагола"), cover: "coffee", tone: "blue",
    tasks: [
      rule({ title: say("Второй глагол: в какой форме?"), text: say("По-русски второй глагол всегда в начальной форме. По-английски выбирает первый: *I enjoy reading*, но *I want to read*. После любого предлога стоит *-ing*: *before leaving*."), table: { head: ["… doing it", "… to do it"], rows: [["enjoy, finish, avoid, give up, mind", "want, decide, hope, promise, would like"]] } }),
      match([["He stopped smoking.", say("Он больше не курит.")], ["He stopped to smoke.", say("Он остановился, чтобы покурить.")], ["I remembered to lock the door.", say("Я не забыл запереть дверь.")], ["I remember locking the door.", say("Я помню, как запирал дверь.")]], { how: say("Почти одно и то же, но смысл разный. Соедини.") }),
      fill(["She's good at {solving} problems.|Она хорошо решает проблемы.", "We decided {to take} a break.|Мы решили сделать перерыв.", "I'm looking forward to {seeing} you.|Жду не дождусь нашей встречи.", "Would you mind {opening} the window?|Вы не могли бы открыть окно?", "He left without {saying} goodbye.|Он ушёл не попрощавшись."], { extra: ["see"] }),
      write({ how: say("Расскажи о себе. Что доставляет тебе удовольствие, чего ты избегаешь, чему хочешь научиться?"), help: ["I enjoy …", "I avoid …", "I'd like to learn …"], lines: 4, model: "I enjoy cooking for friends, but I avoid washing the dishes. Last year I gave up drinking coffee. I'd like to learn to dance, and I hope to visit Japan one day." }),
    ],
  },
  {
    id: "b1-10", text: "She said she was busy", title: say("Передаём чужие слова"), cover: "message", tone: "blue",
    tasks: [
      rule({ title: say("Время сдвигается назад"), text: say("По-русски время в чужих словах не меняется: «она сказала, что занята». По-английски после *said* оно обычно уходит на шаг в прошлое. *Tell* требует человека: *she told me*."), table: { head: [say("прямая речь"), say("в пересказе")], rows: [["“I am busy.”", "She said she was busy."], ["“I will come.”", "She said she would come."], ["“I have finished.”", "She said she had finished."], ["“I can help.”", "She said she could help."]] } }),
      choose([["Ben: “I'm lost.”", "Ben told he was lost.", "+Ben said he was lost."], ["Amira: “Where do you live?”", "+Amira asked where I lived.", "Amira asked where did I live."], ["Omar: “Are you hungry?”", "Omar said if I was hungry.", "+Omar asked if I was hungry."], ["Mom: “Close the window!”", "Mom said me to close the window.", "+Mom told me to close the window."]], say("Как это передать?"), "stacked"),
      fill(["She {told} me a secret.|Она рассказала мне секрет.", "He {said} nothing.|Он ничего не сказал.", "The doctor {asked} how I felt.|Врач спросил, как я себя чувствую.", "They {promised} that they would write.|Они пообещали, что напишут."], { how: say("Какой глагол подходит?"), extra: ["spoke"] }),
      write({ how: say("Кейт звонила, пока Тома не было. Передай ему её слова."), situation: "Kate: “I can't come tonight. My car has broken down. I'll call Tom tomorrow. Is he angry?”", lines: 3, model: "Hi Tom! Kate called. She said she couldn't come tonight because her car had broken down. She said she would call you tomorrow, and she asked if you were angry." }),
    ],
  },
  {
    id: "b1-11", text: "You're coming, aren't you?", title: say("«Правда?» в конце предложения"), cover: "question", tone: "blue",
    tasks: [
      rule({ title: say("Вопрос-хвостик"), text: say("По-русски хватает «да?» или «правда?». По-английски повторяют вспомогательный глагол: после утверждения с *not*, после отрицания без *not*. Если его нет, помогает *do*."), examples: ["It's cold, isn't it?|Холодно, правда?", "You don't smoke, do you?|Ты ведь не куришь?", "She likes cats, doesn't she?|Она любит кошек, да?"] }),
      match([["You speak Russian,", "don't you?"], ["She can drive,", "can't she?"], ["They weren't late,", "were they?"], ["He has already left,", "hasn't he?"], ["We won't tell anyone,", "will we?"], ["It was fun,", "wasn't it?"]], { how: say("Найди каждому предложению его хвостик."), variant: "across" }),
      choose([["You didn't forget, …?", "didn't you", "+did you", "do you"], ["He plays well, …?", "+doesn't he", "isn't he", "plays he"], ["Anna's been here before, …?", "isn't she", "wasn't she", "+hasn't she"], ["Let's go, …?", "+shall we", "don't we", "let we"]], pickForm),
      dialogue(["Neighbor: You're new here, {aren't} you?|Вы здесь новенькая, да?", "Nina: Yes. And you live upstairs, {don't} you?|Да. А вы живёте этажом выше, правда?", "Neighbor: Right. You haven't met Mr. Green yet, {have} you?|Верно. Вы ведь ещё не знакомы с мистером Грином?", "Nina: No. He's the man with the parrot, {isn't} he?|Нет. Это у него попугай, да?", "Neighbor: Yes! You can't sleep after six now, {can} you?|Да! Теперь после шести утра не поспишь, правда?"], { extra: ["do"] }),
    ],
  },
  {
    id: "b1-12", text: "Could you tell me where …?", title: say("Вежливый вопрос внутри предложения"), cover: "street", tone: "blue",
    tasks: [
      rule({ title: say("Вопрос теряет *do*"), text: say("После *Do you know* и *Could you tell me* порядок слов обычный, как в утверждении. Если вопросительного слова нет, ставят *if*: по-русски это «ли»."), examples: ["Could you tell me where the bank is?|Вы не подскажете, где банк?", "Do you know if this seat is free?|Вы не знаете, свободно ли это место?"] }),
      choose([["Where does this bus go?", "Do you know where does this bus go?", "+Do you know where this bus goes?"], ["What time is it?", "+Could you tell me what time it is?", "Could you tell me what time is it?"], ["Is there a pharmacy near here?", "Do you know is there a pharmacy near here?", "+Do you know if there's a pharmacy near here?"], ["How much did it cost?", "+I wonder how much it cost.", "I wonder how much did it cost."]], say("Как спросить вежливее? Выбери верный вариант."), "stacked"),
      build(["Can you tell me how this machine works?|Вы можете объяснить, как работает этот автомат?", "I don't know where I put my glasses.|Я не знаю, куда положил очки."]),
      write({ how: say("Ты в чужом городе. Вежливо спроси у прохожего о трёх вещах."), points: [say("где ближайшая остановка"), say("во сколько закрывается музей"), say("есть ли рядом недорогое кафе")], lines: 3, model: "Excuse me, could you tell me where the nearest bus stop is? Do you know what time the museum closes? And do you know if there's a cheap café near here?" }),
    ],
  },
  {
    id: "b1-13", text: "It must be Tom", title: say("Догадки: наверняка, может быть, не может быть"), cover: "door", tone: "violet",
    tasks: [
      rule({ title: say("Насколько это точно?"), text: say("В догадках *must* значит не «должен», а «наверняка». Его противоположность здесь не *must not*, а *can't*."), table: { head: [say("слово"), say("значение"), say("пример")], rows: [["must be", say("наверняка"), "She must be at home. The lights are on."], ["might be, may be", say("может быть"), "She might be at work."], ["can't be", say("не может быть"), "She can't be in Paris. I've just seen her."]] } }),
      choose([["Who's that? It's Sunday, so it … be the mailman.", "must", "+can't", "might"], ["Take an umbrella. It … rain later.", "+might", "must", "can't"], ["You've been driving for ten hours. You … be exhausted!", "can't", "mustn't", "+must"], ["Maybe yes, maybe no: this … be the right street.", "must", "can't", "+might"]], whatFits),
      match([["Lena keeps yawning.", "She must be tired."], ["Ben ate an hour ago.", "He can't be hungry."], ["I don't see Omar's car yet.", "He might be on his way."], ["My neighbors have three boats.", "They must be rich."]], { how: say("Какая догадка подходит?") }),
      write({ how: say("Чья это сумка? Напиши свои догадки."), situation: "Someone left a bag on the train. Inside there is a book in Spanish, a pair of ballet shoes, a ticket to Madrid for tomorrow and a photo of a small white dog. There is no name and no phone number.", help: ["The owner must …", "She or he might …", "The owner can't …"], lines: 4, model: "The owner must speak Spanish. She or he might be a dancer, because there are ballet shoes in the bag. The owner can't be in Madrid yet, because the ticket is for tomorrow. And there must be a small white dog waiting at home." }),
    ],
  },
  {
    id: "b1-14", text: "Don't give up!", title: say("Фразовые глаголы"), cover: "lamp", tone: "violet",
    tasks: [
      rule({ title: say("Маленькое слово меняет всё"), text: say("*Give* значит «давать», а *give up* «сдаваться»: второе слово работает как русская приставка. У многих таких глаголов местоимение стоит в середине: *turn it off*, а не *turn off it*."), examples: ["The lamp is on. Could you turn it off?|Лампа горит. Можешь её выключить?"] }),
      match([["find out", say("узнать")], ["look after", say("присматривать, заботиться")], ["run out of", say("остаться без чего-то")], ["get along", say("ладить")], ["put off", say("отложить на потом")], ["grow up", say("вырасти, стать взрослым")]]),
      choose([["I don't know this word. I'll look it …", "on", "+up", "after"], ["We've run … of coffee.", "+out", "off", "away"], ["Don't give …! You're almost there.", "off", "down", "+up"], ["The meeting was put … until Friday.", "+off", "up", "out"], ["Can you pick me … at the airport?", "off", "+up", "over"]], pickWord),
      story("Yesterday my alarm didn't {go} off, so I {woke/got} up an hour late. I {put} on two different socks and ran to the bus stop. The bus {broke} down on the bridge, so I had to walk. At the office I {found} out that it was Saturday!", { extra: ["gave"] }),
      build(["She takes after her father.|Она пошла в отца.", "Could you turn it down a little?|Можешь сделать чуть потише?", "Who looks after your cat when you're away?;When you're away, who looks after your cat?|Кто присматривает за твоей кошкой, когда тебя нет?"]),
    ],
  },
  {
    id: "b1-15", text: "So good, such a day", title: say("Такой, так, настолько"), cover: "concert", tone: "violet",
    tasks: [
      rule({ title: say("«Такой» двумя способами"), text: say("*So* стоит перед одним прилагательным или наречием: *so beautiful*. Если дальше есть существительное, нужно *such*: *such a beautiful day*. Артикль *a* идёт после *such*."), examples: ["It was so cold that the lake froze.|Было так холодно, что озеро замёрзло.", "It was such a cold night!|Это была такая холодная ночь!"] }),
      sort([["so", ["tired", "funny", "quickly", "expensive"]], ["such", ["a good idea", "nice people", "a long way", "beautiful music"]]], { how: say("*So* или *such*? Распредели.") }),
      match([["It was such an exciting book that", "I read it in one night."], ["The soup was so hot that", "I burned my tongue."], ["He talks so fast that", "nobody understands him."], ["We had such a good time that", "we forgot to take any pictures."]], { how: halves }),
      write({ how: say("Вспомни концерт, фильм или поездку. Что в этом было такого особенного?"), help: ["It was such a …", "It was so … that …"], lines: 4, model: "Last summer I went to a concert in the park. It was such a warm evening that nobody needed a jacket. The band was so good that we danced for three hours. I had such a good time!" }),
    ],
  },
  {
    id: "b1-16", text: "Too small, big enough", title: say("Слишком и достаточно"), cover: "shirt", tone: "violet",
    tasks: [
      rule({ title: say("*Too* впереди, *enough* после"), text: say("*Too big* значит «слишком большой», а *big enough* «достаточно большой». Но перед существительным *enough* стоит впереди: *enough money*. Не путай *too* с *very*: *too* всегда говорит, что это уже мешает.") }),
      choose([["This tea is … hot to drink. Wait a minute.", "enough", "+too", "too much"], ["He's only fifteen. He isn't … to drive.", "+old enough", "enough old", "old too"], ["Do we have … chairs for everyone?", "too", "too much", "+enough"], ["There are … cars in this city.", "+too many", "too much", "too"], ["I can't sleep. I drank … coffee.", "too many", "+too much", "too"]], whatFits),
      match([["The shelf is too high.", "We need a ladder."], ["The bag isn't big enough.", "Let's take the suitcase."], ["I'm not warm enough.", "Here, take my blanket."], ["The shoes are too tight.", "I'll bring you a bigger size."]], { how: say("Что поможет? Соедини.") }),
      build(["The box is too heavy for me.|Эта коробка для меня слишком тяжёлая.", "Is the water warm enough to swim?|Вода достаточно тёплая, чтобы купаться?", "We don't have enough time to cook.|Нам не хватает времени, чтобы готовить."]),
      story("We looked at three apartments today. The first one was {too} small: there wasn't {enough} space for a bed. The second one had too {many} stairs and no elevator. The third one was quiet and big {enough}, but it cost too {much}. So we're still looking.", { extra: ["lot"] }),
    ],
  },
  {
    id: "b1-17", text: "Someone, anyone, no one", title: say("Кто-то, кто-нибудь, никто"), cover: "window", tone: "violet",
    tasks: [
      rule({ title: say("Только одно «не»"), text: say("*Some* стоит в утверждении, *any* в вопросе и отрицании. Отрицание в предложении бывает только одно: «никто ничего не знает» это *No one knows anything*."), table: { head: [nothing, say("человек"), say("вещь"), say("место")], rows: [["some", "someone", "something", "somewhere"], ["any", "anyone", "anything", "anywhere"], ["no", "no one", "nothing", "nowhere"]] } }),
      choose([["There's … at the door. Can you open it?", "anyone", "+someone", "anything"], ["I don't know … in this city.", "someone", "no one", "+anyone"], ["… told me about the meeting. Why?", "Anyone", "+No one", "Nothing"], ["I've looked everywhere, but I can't find my passport …", "+anywhere", "nowhere", "somewhere"], ["She opened the box, but there was … in it.", "anything", "anywhere", "+nothing"]], pickWord),
      match([[say("Никто ничего не сказал."), "No one said anything."], [say("Кто-нибудь что-нибудь сказал?"), "Did anyone say anything?"], [say("Кто-то что-то сказал."), "Someone said something."], [say("Он никому ничего не сказал."), "He didn't say anything to anyone."]], { how: say("Найди перевод.") }),
      story("I was alone at home when I heard {something/someone} in the kitchen. I called, but {no one/nobody} answered. I looked {everywhere}: there wasn't {anything} unusual. Then a voice behind me said “Good evening!” It was my neighbor's parrot. It had flown in through the window and was looking for {something} to eat.", { how: say("Вечерняя история. Дополни текст."), extra: ["anywhere"] }),
    ],
  },
  {
    id: "b1-18", text: "Afraid of, good at, wait for", title: say("Слова со своим предлогом"), cover: "snake", tone: "violet",
    tasks: [
      rule({ title: say("Учи слово вместе с предлогом"), text: say("Предлоги редко совпадают с русскими: «зависеть от» это *depend on*, а «ждать тебя» *wait for you*. В вопросе предлог часто уходит в самый конец."), examples: ["It depends on you.|Это зависит от тебя.", "What are you waiting for?|Чего ты ждёшь?"] }),
      match([["afraid", "of snakes"], ["interested", "in history"], ["good", "at math"], ["married", "to a doctor"], ["famous", "for its beaches"], ["covered", "with snow"]], { how: say("Какой хвостик подходит к слову?"), variant: "across" }),
      fill(["Thank you {for} coming so early.|Спасибо, что пришли так рано.", "What are you thinking {about/of}?|О чём ты думаешь?", "I'm so proud {of} you!|Я тобой так горжусь!", "Who does this bag belong {to}?|Кому принадлежит эта сумка?", "Congratulations {on} your new job!|Поздравляю с новой работой!", "Please don't laugh {at} me!|Не смейся надо мной, пожалуйста!"], { extra: ["with"] }),
      write({ how: say("Чем ты интересуешься? Что тебе хорошо даётся? Чего ты боишься и чем гордишься?"), help: ["I'm interested in …", "I'm good at …", "I'm afraid of …", "I'm proud of …"], lines: 4, model: "I'm interested in astronomy and old maps. I'm good at remembering names, but I'm terrible at drawing. I'm afraid of flying, so I usually travel by train. I'm proud of my grandfather, who built his own house." }),
    ],
  },
  {
    id: "b1-19", text: "Tell us about yourself", title: say("Собеседование"), cover: "office", tone: "orange",
    tasks: [
      read([{ kind: "notice", title: "Night receptionist wanted", text: "Our small hotel by the lake is looking for a night receptionist, 20 hours a week. You speak English and one other language, you stay calm when things go wrong, and you don't fall asleep at 3 a.m. Experience is a plus, but you don't need it. We offer a free room, breakfast and three weeks of paid vacation. Write to Ms. Gray by May 10." }], [], say("Прочитай объявление о работе.")),
      truth([["You have to speak two languages.|Нужно говорить на двух языках.", true], ["Only people with experience can apply.|Берут только с опытом.", false], ["You can live at the hotel for free.|В отеле можно бесплатно жить.", true], ["It's a full-time job.|Это работа на полный день.", false]]),
      dialogue(["Ms. Gray: Why do you want to work {for/with} us?|Почему вы хотите у нас работать?", "Amira: I like {meeting} people, and I don't mind working at night.|Мне нравится знакомиться с людьми, и я не против работать ночью.", "Ms. Gray: What are your {strengths}?|Какие у вас сильные стороны?", "Amira: I'm patient, and I {learn} quickly.|Я терпеливая и быстро учусь.", "Ms. Gray: When could you {start/begin}?|Когда вы могли бы начать?"], { extra: ["to"] }),
      write({ how: say("Напиши госпоже Грей письмо об этой работе."), points: [say("Кто ты и какой у тебя опыт?"), say("Почему эта работа тебе подходит?"), say("О чём ты хочешь спросить?")], lines: 5, model: "Dear Ms. Gray, I'm writing about the job as a night receptionist. I speak Russian and English, and I worked in a hostel for a year. I stay calm in difficult situations, and I like quiet nights. Could you tell me how many nights a week I would work? Sincerely, Amira Sadykova" }),
    ],
  },
  {
    id: "b1-20", text: "Apartment for rent", title: say("Ищем квартиру"), cover: "apartment", tone: "orange",
    tasks: [
      read([{ kind: "notice", text: "Room in a shared apartment. Two students, one cat. Five minutes from the university. No smokers, please." }, { kind: "notice", text: "Sunny two-bedroom apartment on the fourth floor. No elevator. Heating and water included." }, { kind: "notice", text: "Tiny studio above a bakery. Great smell, great price. The bakers start at 4 a.m.!" }], [[say("Ты спишь очень крепко и хочешь платить поменьше."), "C"], [say("Вас трое, и лестницы вас не пугают."), "B"], [say("Ты любишь животных и не хочешь жить в одиночестве."), "A"]], say("Прочитай объявления. Какое тебе подходит?")),
      fill(["How much is the {rent} per month?|Сколько стоит аренда в месяц?", "Are {utilities} included?|Коммунальные услуги включены?", "We signed a {lease/contract} for one year.|Мы подписали договор аренды на год.", "You'll get the {deposit} back when you move out.|Залог вам вернут, когда вы съедете.", "Could we {see/view} the apartment this week?|Можно посмотреть квартиру на этой неделе?"], { extra: ["loan"] }),
      order(["Hello, I'm calling about the apartment on Oak Street.|Здравствуйте, я звоню по поводу квартиры на Оук-стрит.", "Hi! Yes, it's still available.|Здравствуйте! Да, она ещё свободна.", "Great! Is it furnished?|Отлично! Она с мебелью?", "Only the kitchen. Would you like to take a look?|Только кухня. Хотите посмотреть?", "Yes, please. Does tomorrow at six work for you?|Да, пожалуйста. Завтра в шесть вам удобно?", "Perfect. Just ring the bell that says Miller.|Прекрасно. Позвоните в звонок с фамилией Миллер."], say("Расставь реплики телефонного разговора.")),
      write({ how: say("Летом тебя не будет, и ты сдаёшь свою квартиру. Напиши объявление."), points: [say("Какая она и где находится?"), say("Сколько она стоит?"), say("О чём нужно знать гостям?")], lines: 4, model: "For rent from June to August: a bright one-bedroom apartment near the park. It's on the second floor and has a balcony full of tomatoes. The rent is $900 a month, utilities included. No parties, please, and don't forget to water the plants!" }),
    ],
  },
  {
    id: "b1-21", text: "I'd like a refund", title: say("Жалоба в магазине"), cover: "receipt", tone: "orange",
    tasks: [
      match([["The zipper is broken.", say("Молния не застёгивается.")], ["There's a stain on the sleeve.", say("На рукаве пятно.")], ["The battery won't charge.", say("Аккумулятор не заряжается.")], ["The milk has gone bad.", say("Молоко скисло.")]], { how: say("Что случилось? Соедини.") }),
      dialogue(["Jonas: I bought these headphones last week, but the left side doesn't {work}.|Я купил эти наушники на прошлой неделе, но левая сторона не работает.", "Clerk: I'm sorry to hear that. Do you have the {receipt}?|Очень жаль. У вас есть чек?", "Jonas: Yes, here it is. I'd like a {refund}, please.|Да, вот он. Я хотел бы вернуть деньги.", "Clerk: We can only {exchange} them, I'm afraid.|Боюсь, мы можем их только обменять.", "Jonas: But your website {says} that I have thirty days to return them.|Но на вашем сайте написано, что на возврат есть тридцать дней.", "Clerk: Oh, you're right. I {apologize}!|Ой, вы правы. Прошу прощения!"], { extra: ["tells"] }),
      rule({ title: say("Твёрдо, но вежливо"), text: say("Начни жалобу с *I'm afraid* или *I'm sorry, but*. *I'm afraid* здесь значит не «я боюсь», а «к сожалению»."), examples: ["I'm afraid there's a mistake on our check.|К сожалению, в нашем счёте ошибка.", "I'm sorry, but this isn't what I ordered.|Извините, но это не то, что я заказывал."] }),
      write({ how: say("Из интернет-магазина пришла не та вещь. Напиши письмо."), points: [say("Что и когда было заказано?"), say("Что не так?"), say("Чего ты хочешь?")], lines: 4, model: "Hello, on June 3 I ordered a blue raincoat in size M. Today I received a yellow one in size XL. I'm afraid that's not what I ordered. Could you please send me the right coat or give me a refund? Thank you, Nina Orlova" }),
    ],
  },
  {
    id: "b1-22", text: "Small steps, big changes", title: say("Полезные привычки и советы"), cover: "yoga", tone: "orange",
    tasks: [
      read([{ kind: "news", title: "Do you really need 10,000 steps?", text: "Many people believe that a healthy day has 10,000 steps. But the number doesn't come from doctors. In the 1960s a Japanese company used it to sell a step counter, because it was easy to remember. Newer studies show that about 7,000 steps a day already make a big difference. So if you hate counting, relax. Take the stairs, walk to the store and stop worrying about the number." }], [], say("Прочитай статью.")),
      truth([["The number 10,000 comes from doctors.|Число 10 000 придумали врачи.", false], ["It helped a company to sell its product.|Оно помогло фирме продать свой товар.", true], ["Fewer steps are good for you too.|Меньше шагов тоже приносит пользу.", true], ["The author wants you to count every step.|Автор советует считать каждый шаг.", false]]),
      rule({ title: say("Совет без давления"), text: say("*You should* даёт прямой совет. *Why don't you …?* звучит мягче и вовсе не спрашивает «почему». После *How about* глагол получает *-ing*."), examples: ["Why don't you take a day off?|Может, тебе взять выходной?", "How about walking to work?|Может, ходить на работу пешком?"] }),
      match([["I'm always tired in the morning.", "Why don't you go to bed earlier?"], ["My back hurts after work.", "How about getting a better chair?"], ["I eat too many sweets.", "You should keep some fruit on your desk."], ["I can't stop checking my phone.", "Try leaving it in another room."]], { how: say("Какой совет поможет?") }),
      fill(["I've {cut} down on sugar.|Я стал есть меньше сахара.", "She {gave} up smoking two years ago.|Она бросила курить два года назад.", "It takes time to {get} used to a new habit.|Чтобы привыкнуть к новому, нужно время.", "Sports {keep} you healthy.|Спорт помогает оставаться здоровым.", "I try to {avoid} late dinners.|Я стараюсь не ужинать поздно."], { extra: ["gives"] }),
    ],
  },
  {
    id: "b1-23", text: "And then the lights went out", title: say("Рассказываем историю"), cover: "night", tone: "red",
    tasks: [
      match([["at first", say("сначала")], ["suddenly", say("вдруг")], ["meanwhile", say("тем временем")], ["luckily", say("к счастью")], ["in the end", say("в конце концов")], ["by the way", say("кстати")]]),
      story("{One} evening I was cooking soup when the lights went out. {At first} I thought it was only my apartment, but then I looked out the window: the whole street was dark. {Suddenly} someone knocked on the door. It was my neighbor, an old lady I had never talked to. She had candles, but her stove was electric and didn't work. {Luckily}, mine runs on gas. So we shared my soup and talked {until} midnight. In the end we were almost sad when the lights came back on.", { extra: ["never"] }),
      write({ how: say("Придумай историю, которая кончается этими словами."), situation: "… and that's how I met my best friend.", help: ["One day …", "At first …", "Suddenly …", "Luckily, …"], lines: 6, model: "Two years ago I was sitting on a train to Chicago. At first I was alone. Then a girl with a huge suitcase sat down next to me. Suddenly the suitcase opened, and twenty oranges rolled across the floor. We picked them up together and laughed all the way to Chicago, and that's how I met my best friend." }),
    ],
  },
  {
    id: "b1-24", text: "In the news and in a letter", title: say("Новости и официальное письмо"), cover: "news", tone: "red",
    tasks: [
      read([{ kind: "news", title: "Old bridge closed", text: "The old bridge will be closed for repairs until September. Drivers are asked to use the road along the river." }, { kind: "news", title: "Library opens a kitchen", text: "Starting on Monday, visitors can cook together in the new kitchen of the city library. The first class is free." }, { kind: "news", title: "Swans stop traffic", text: "A family of swans took a walk down Main Street on Tuesday. Cars had to wait for an hour, but nobody complained." }], [[say("Ты хочешь улыбнуться."), "C"], [say("Ты ездишь на работу через реку."), "A"], [say("Ты ищешь бесплатное занятие."), "B"]], say("Какая новость для тебя?")),
      match([["Dog saves family", "A dog has saved a family."], ["New park to open in May", "A new park will open in May."], ["Two hurt in fire", "Two people were hurt in a fire."]], { how: say("В заголовках нет артиклей и *be*, а о прошлом пишут в настоящем времени. Найди полное предложение.") }),
      order(["Dear Ms. Lopez,|Уважаемая госпожа Лопес!", "I am writing about your English course in July.|Я пишу по поводу вашего курса английского в июле.", "Could you please tell me how much it costs?|Не могли бы вы сообщить, сколько он стоит?", "I would also like to know if there are any places left.|Я также хотел бы узнать, остались ли ещё места.", "I look forward to hearing from you.|Буду ждать вашего ответа.", "Sincerely, Ivan Petrov|С уважением, Иван Петров"], say("Расставь части официального письма.")),
      write({ how: say("Тебе хочется провести урок на кухне библиотеки из новостей. Напиши официальное письмо."), points: [say("Откуда ты знаешь о кухне?"), say("Чему ты хочешь научить других?"), say("Вежливо задай вопрос.")], lines: 4, model: "Dear Sir or Madam, I have read about your new kitchen in the news. I love cooking, and I would like to teach a class about Russian soups. Could you please tell me who I should talk to? I look forward to hearing from you. Sincerely, Masha Belova" }),
    ],
  },
  {
    id: "b1-25", text: "I can do this!", title: say("Что ты уже умеешь"), cover: "success", tone: "green",
    tasks: [
      choose([["I … here since 2020.", "live", "lived", "+have lived"], ["When we arrived, the movie …", "+had already started", "has already started", "already starts"], ["If I … more money, I'd travel.", "have", "+had", "would have"], ["She asked me where I …", "do live", "did live", "+lived"], ["The letter … yesterday.", "+was sent", "sent", "is sent"], ["It was … good day!", "so", "+such a", "a such"]], pickForm),
      fill(["I used {to} play soccer.|Раньше я играл в футбол.", "You're Kate's brother, {aren't} you?|Ты брат Кейт, да?", "There isn't {enough} milk for two cups.|На две чашки молока не хватит.", "She {must} be at home: I can see her car.|Она наверняка дома, я вижу её машину.", "He gave {up} coffee for a month.|Он на месяц отказался от кофе."], { extra: ["can't"] }),
      write({ how: say("Напиши письмо себе: его прочитают через год. Что ты уже умеешь и чему ещё научишься?"), help: ["I can already …", "If I keep going, I'll …", "Don't …"], lines: 4, model: "Dear me, I've been learning English for two years. I can already tell stories, write letters and complain politely. If I keep going, I'll soon read my first novel in English. Don't give up, and don't be afraid of mistakes!" }),
      check([say("рассказать историю по порядку."), say("сказать, что было бы, если бы …"), say("передать чужие слова."), say("написать официальное письмо."), say("вежливо пожаловаться и попросить.")]),
    ],
  },
]
