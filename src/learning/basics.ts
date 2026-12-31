import { scene } from "./scene"

/** The first conversations after the alphabet: one question, one short answer, and words that come back in the next scene. */
export const basics = [
  scene(
    "basic-name",
    "What’s your name?",
    "Wie heißt du?",
    "Как тебя зовут?",
    "anya",
    "learner",
    `happy|Привет!|Hi!|Hallo!
happy|Привет!|Hi!|Hallo!
curious|Как тебя зовут?|What’s your name?|Wie heißt du?
neutral|Меня зовут Саша.|My name is Sasha.|Ich heiße Sascha.
happy|А меня зовут Маша!|And my name is Masha!|Und ich heiße Mascha!
happy|Очень приятно!|Nice to meet you!|Freut mich sehr!

как тебя зовут|what’s your name|wie heißt du
меня зовут|my name is|ich heiße
зовут|they call|man nennt
саша|Sasha|Sascha
тебя зовут|your name is|du heißt
меня зовут саша|my name is Sasha|ich heiße Sascha`,
  ),
  scene(
    "basic-how",
    "How are you?",
    "Wie geht’s?",
    "Как дела?",
    "anya",
    "learner",
    `happy|Привет! Как дела?|Hi! How are you?|Hallo! Wie geht’s?
happy|Хорошо! А у тебя?|Good! And you?|Gut! Und dir?
happy|У меня всё хорошо.|I’m fine.|Mir geht es gut.
happy|Отлично!|Great!|Super!
encouraging|Ну, пока!|Well, bye!|Also, tschüss!
happy|Пока-пока!|Bye-bye!|Tschüss!

как дела|how are you|wie geht’s
а у тебя|and you|und dir
всё хорошо|all is well|alles ist gut
у меня всё хорошо|I’m fine|mir geht es gut
ну|well|also
пока-пока|bye-bye|tschüss`,
  ),
  scene(
    "basic-from",
    "Where are you from?",
    "Woher kommst du?",
    "Откуда ты?",
    "anya",
    "learner",
    `curious|Откуда ты?|Where are you from?|Woher kommst du?
neutral|Я из Германии. А ты?|I’m from Germany. And you?|Ich komme aus Deutschland. Und du?
neutral|Я из России.|I’m from Russia.|Ich komme aus Russland.
curious|Из Москвы?|From Moscow?|Aus Moskau?
happy|Да, из Москвы.|Yes, from Moscow.|Ja, aus Moskau.
happy|Здорово!|Great!|Toll!

откуда ты|where are you from|woher kommst du
я из германии|I’m from Germany|ich komme aus Deutschland
из германии|from Germany|aus Deutschland
россии|Russia|Russland
я из россии|I’m from Russia|ich komme aus Russland
из москвы|from Moscow|aus Moskau`,
  ),
  scene(
    "basic-live",
    "Where do you live?",
    "Wo wohnst du?",
    "Где ты живёшь?",
    "anya",
    "learner",
    `curious|Где ты живёшь?|Where do you live?|Wo wohnst du?
neutral|Я живу в Берлине. А ты?|I live in Berlin. And you?|Ich wohne in Berlin. Und du?
neutral|А я живу в Москве.|And I live in Moscow.|Und ich wohne in Moskau.
curious|Это большой город?|Is it a big city?|Ist das eine große Stadt?
happy|Да, очень большой!|Yes, very big!|Ja, sehr groß!
surprised|Как интересно!|How interesting!|Wie interessant!

где ты живёшь|where do you live|wo wohnst du
я живу|I live|ich wohne
в берлине|in Berlin|in Berlin
в москве|in Moscow|in Moskau
большой город|big city|große Stadt
как интересно|how interesting|wie interessant`,
  ),
  scene(
    "basic-age",
    "How old are you?",
    "Wie alt bist du?",
    "Сколько тебе лет?",
    "anya",
    "learner",
    `curious|Сколько тебе лет?|How old are you?|Wie alt bist du?
neutral|Мне двадцать лет. А тебе?|I’m twenty. And you?|Ich bin zwanzig. Und du?
happy|Мне тридцать лет.|I’m thirty.|Ich bin dreißig.
surprised|Правда?|Really?|Wirklich?
happy|Да! Когда твой день рождения?|Yes! When is your birthday?|Ja! Wann ist dein Geburtstag?
happy|В мае.|In May.|Im Mai.

сколько тебе лет|how old are you|wie alt bist du
мне двадцать лет|I’m twenty|ich bin zwanzig
мне тридцать лет|I’m thirty|ich bin dreißig
правда|really or truth|wirklich oder Wahrheit
день рождения|birthday|Geburtstag
в мае|in May|im Mai`,
  ),
  scene(
    "basic-job",
    "What’s your job?",
    "Was machst du beruflich?",
    "Кем ты работаешь?",
    "anya",
    "learner",
    `curious|Кем ты работаешь?|What’s your job?|Was machst du beruflich?
neutral|Я врач. А ты?|I’m a doctor. And you?|Ich bin Arzt. Und du?
happy|Я учительница.|I’m a teacher.|Ich bin Lehrerin.
curious|Тебе нравится?|Do you like it?|Gefällt es dir?
happy|Да, очень! А тебе?|Yes, very much! And you?|Ja, sehr! Und dir?
happy|Мне тоже!|Me too!|Mir auch!

кем ты работаешь|what’s your job|was machst du beruflich
врач|doctor|Arzt
учительница|teacher|Lehrerin
тебе нравится|do you like it|gefällt es dir
а тебе|and you|und dir
мне тоже|me too|mir auch`,
  ),
  scene(
    "basic-family",
    "Brothers and sisters",
    "Geschwister",
    "Брат и сестра",
    "anya",
    "learner",
    `curious|У тебя есть брат?|Do you have a brother?|Hast du einen Bruder?
happy|Да, есть.|Yes, I do.|Ja, habe ich.
curious|Как его зовут?|What’s his name?|Wie heißt er?
neutral|Его зовут Иван.|His name is Ivan.|Er heißt Iwan.
curious|А сестра есть?|And a sister?|Und eine Schwester?
neutral|Нет, сестры нет.|No, I don’t have a sister.|Nein, ich habe keine Schwester.

у тебя есть|do you have|hast du
как его зовут|what’s his name|wie heißt er
его зовут|his name is|er heißt
иван|Ivan|Iwan
сестра|sister|Schwester
сестры нет|no sister|keine Schwester`,
  ),
  scene(
    "basic-like",
    "Tea or coffee?",
    "Tee oder Kaffee?",
    "Чай или кофе?",
    "anya",
    "learner",
    `curious|Ты любишь кофе?|Do you like coffee?|Magst du Kaffee?
happy|Да, люблю. А ты?|Yes, I do. And you?|Ja, mag ich. Und du?
neutral|Нет, я люблю чай.|No, I like tea.|Nein, ich mag Tee.
curious|А музыку любишь?|And do you like music?|Und magst du Musik?
happy|Да, очень люблю!|Yes, very much!|Ja, sehr gern!
happy|Я тоже!|Me too!|Ich auch!

ты любишь|do you like|magst du
кофе|coffee|Kaffee
я люблю|I like|ich mag
любишь|you like|du magst
очень люблю|I like very much|ich mag sehr
я тоже|me too|ich auch`,
  ),
  scene(
    "basic-this",
    "What is this?",
    "Was ist das?",
    "Что это?",
    "anya",
    "learner",
    `curious|Что это?|What is this?|Was ist das?
neutral|Это книга.|This is a book.|Das ist ein Buch.
curious|А кто это?|And who is this?|Und wer ist das?
happy|Это мой друг.|This is my friend.|Das ist mein Freund.
curious|Он русский?|Is he Russian?|Ist er Russe?
neutral|Да, он из Москвы.|Yes, he’s from Moscow.|Ja, er kommt aus Moskau.

что это|what is this|was ist das
книга|book|Buch
кто это|who is this|wer ist das
мой друг|my friend|mein Freund
он русский|he is Russian|er ist Russe
он из москвы|he is from Moscow|er kommt aus Moskau`,
  ),
  scene(
    "basic-speak",
    "Do you speak Russian?",
    "Sprichst du Russisch?",
    "Ты говоришь по-русски?",
    "anya",
    "learner",
    `curious|Ты говоришь по-русски?|Do you speak Russian?|Sprichst du Russisch?
neutral|Да, я немного говорю.|Yes, I speak a little.|Ja, ich spreche ein bisschen.
curious|Ты меня понимаешь?|Do you understand me?|Verstehst du mich?
neutral|Да, понимаю.|Yes, I understand.|Ja, ich verstehe.
encouraging|Очень хорошо!|Very good!|Sehr gut!
happy|Спасибо!|Thank you!|Danke!

ты говоришь по-русски|do you speak Russian|sprichst du Russisch
говоришь|you speak|du sprichst
я немного говорю|I speak a little|ich spreche ein bisschen
ты меня понимаешь|do you understand me|verstehst du mich
понимаешь|you understand|du verstehst
очень хорошо|very good|sehr gut`,
  ),
  scene(
    "basic-polite",
    "A polite hello",
    "Höflich grüßen",
    "Вежливое знакомство",
    "anya",
    "learner",
    `happy|Здравствуйте! Как вас зовут?|Hello! What’s your name?|Guten Tag! Wie heißen Sie?
neutral|Меня зовут Саша.|My name is Sasha.|Ich heiße Sascha.
curious|Откуда вы?|Where are you from?|Woher kommen Sie?
neutral|Я из Германии.|I’m from Germany.|Ich komme aus Deutschland.
surprised|Вы хорошо говорите по-русски!|You speak Russian well!|Sie sprechen gut Russisch!
happy|Большое спасибо!|Thank you very much!|Vielen Dank!

как вас зовут|what’s your name|wie heißen Sie
вас зовут|your name is|Sie heißen
откуда вы|where are you from|woher kommen Sie
говорите|you speak|Sie sprechen
вы хорошо говорите|you speak well|Sie sprechen gut
большое спасибо|thank you very much|vielen Dank`,
  ),
  scene(
    "basic-bye",
    "Saying goodbye",
    "Sich verabschieden",
    "До свидания!",
    "anya",
    "learner",
    `thoughtful|Мне пора домой.|I have to go home.|Ich muss nach Hause.
sad|Уже? Как жаль!|Already? What a pity!|Schon? Wie schade!
curious|Увидимся завтра?|Shall we meet tomorrow?|Sehen wir uns morgen?
happy|Да, конечно!|Yes, of course!|Ja, natürlich!
happy|До свидания!|Goodbye!|Auf Wiedersehen!
happy|Пока! Хорошего вечера!|Bye! Have a nice evening!|Tschüss! Schönen Abend!

мне пора|I have to go|ich muss los
мне пора домой|I have to go home|ich muss nach Hause
увидимся|we’ll see each other|wir sehen uns
увидимся завтра|we’ll meet tomorrow|wir sehen uns morgen
до свидания|goodbye|auf Wiedersehen
хорошего вечера|have a nice evening|schönen Abend`,
  ),
]
