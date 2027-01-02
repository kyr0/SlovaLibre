import type { Notes } from "../../types"

/** The Russian words under a German sentence. The cards already name what a word can mean, and the translated line picks one of it. */
export default {
  senses: {
    meinen: ["считать", { моё: "view-office-l5" }],
    schwimmen: ["плавание", { плавать: "home-bath-l5" }],
    vertrauen: ["доверие", { доверять: "view-news-l1" }],
    essen: ["еда", { есть: "food-lunch-l0 a0-can-10 a0-can-11" }],
  },
  /** Two words that mean something else together. `…` at the end asks for a third one. */
  idioms: {
    "wie geht's": "как дела",
    "gern geschehen": "не за что",
    "zu hause": "дома",
    "nach hause": "домой",
    "auf wiedersehen": "до свидания",
    "vielen dank": "большое спасибо",
    "noch einmal": "ещё раз",
    "noch mal": "ещё раз",
    "zum beispiel": "например",
    "wie viel": "сколько",
    "wie viele": "сколько",
    "gar nicht": "совсем не",
    "gar nichts": "совсем ничего",
    "auf keinen": "ни в коем",
    "auf jeden": "в любом",
    "bis bald": "до скорого",
    "bis morgen": "до завтра",
    "bis dann": "до встречи",
    "was für": "какой",
    "guten tag": "добрый день",
    "guten morgen": "доброе утро",
    "guten abend": "добрый вечер",
    "gute nacht": "спокойной ночи",
    "mir leid": "мне жаль",
    "auf einmal": "вдруг",
    "immer noch": "всё ещё",
    "ein bisschen": "немного",
    "ein paar": "несколько",
    "es gibt": "есть, имеется",
    "gibt es": "есть, имеется",
  },
  /** Short words that a dictionary explains badly. */
  everyday: `
der die das den dem des|определённый артикль
ein eine einen einem einer eines|один, неопределённый артикль
in|в
im|в
ins|в
an|на, у
am|на, у
auf|на
aus|из
bei|у, при
beim|у, при
mit|с
nach|в, после
von|от, из
vom|от, с
zu|к, слишком
zum zur|к
für|для, за
über|над, о
unter|под
vor|перед, назад
um|в, вокруг
und|и
oder|или
aber|но
doch|всё-таки
ja|да
nein|нет
nicht|не
ich|я
du|ты
er|он
sie|она, они, вы
es|это, оно
wir|мы
ihr|вы, её, ей, ваш
mich|меня
mir|мне
dich|тебя
dir|тебе
ihn|его
ihm|ему
uns|нас, нам
euch|вас, вам
ihnen|им, вам
bin bist ist sind seid|быть (в настоящем времени)
war warst waren|был, были
habe hast hat haben|иметь
wird werden werde wirst|будет, становиться
dass|что
wenn|если, когда
weil|потому что
als|когда, чем
wie|как
was|что
wer|кто
wo|где
wann|когда
warum|почему
mal|-ка, раз
denn|же, потому что
schon|уже
noch|ещё
nur|только
auch|тоже
so|так
mein meine meinen meinem meiner meines|мой
dein deine deinen deinem deiner deines|твой
unser unsere unseren unserem unserer unseres|наш
ihre ihren ihrem ihrer ihres|её, их, ваш
kein keine keinen keinem keiner keines|никакой, не
dieser diese diesen diesem dieses|этот
jeder jede jeden jedem jedes|каждый
welcher welche welchen welchem welches|какой
anderer andere anderen anderem anderes|другой
man|человек вообще
alles|всё
beides|и то и другое
extra|отдельно, дополнительно
gerne|охотно
niemandem|никому
fürs|для
ans|на, к
aufs|на
hin|туда
daran|об этом, к этому
dran|на очереди, об этом
darin|в этом
dafür|для этого
daneben|рядом
dahinter|за этим
worauf|на что, на чём
wovor|чего, перед чем
soll sollst|должен, должна
warte|жди, подожду
trage|ношу, несу
reicht|хватает
stimmt|верно
passt|подходит
passiert|случается, случилось
öfter|чаще
`,
} satisfies Notes
