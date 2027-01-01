import type { Notes } from "../../types"

/** The Russian words under a German sentence. The cards already name what a word can mean, and the translated line picks one of it. */
export default {
  senses: {},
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
    "auf keinen": "ни в",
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
    "gibt es": "есть ли",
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
sie|она, они
es|это, оно
wir|мы
ihr|вы, её
mich mir|меня, мне
dich dir|тебя, тебе
ihn ihm|его, ему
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
`,
} satisfies Notes
