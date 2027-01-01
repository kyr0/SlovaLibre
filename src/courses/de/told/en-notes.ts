import type { Notes } from "../../types"

/** The English words under a German sentence. The cards already name what a word can mean, and the translated line picks one of it. */
export default {
  senses: {},
  /** Two words that mean something else together. `…` at the end asks for a third one. */
  idioms: {
    "wie geht's": "how are you",
    "gern geschehen": "you’re welcome",
    "zu hause": "at home",
    "nach hause": "home",
    "auf wiedersehen": "goodbye",
    "vielen dank": "thank you very much",
    "noch einmal": "once more",
    "noch mal": "once more",
    "zum beispiel": "for example",
    "wie viel": "how much",
    "wie viele": "how many",
    "gar nicht": "not at all",
    "gar nichts": "nothing at all",
    "auf keinen": "by no",
    "bis bald": "see you soon",
    "bis morgen": "see you tomorrow",
    "bis dann": "see you then",
    "was für": "what kind of",
    "guten tag": "hello",
    "guten morgen": "good morning",
    "guten abend": "good evening",
    "gute nacht": "good night",
    "mir leid": "I’m sorry",
    "auf einmal": "suddenly",
    "immer noch": "still",
    "ein bisschen": "a little",
    "ein paar": "a few",
    "es gibt": "there is, there are",
    "gibt es": "is there, are there",
  },
  /** Short words that a dictionary explains badly. */
  everyday: `
der die das den dem|the, that
des|of the
ein eine einen einem einer|a, one
eines|of a
in|in, into
im|in the
ins|into the
an|at, on
am|at the, on the
auf|on
aus|from, out of
bei|at, with
beim|at the
mit|with
nach|to, after
von|from, of
vom|from the
zu|to, too
zum zur|to the
für|for
über|about, over
unter|under
vor|before, in front of, ago
um|at, around
und|and
oder|or
aber|but
doch|after all
ja|yes
nein|no
nicht|not
ich|I
du|you
er|he
sie|she, they
es|it
wir|we
ihr|you, her
mich mir|me
dich dir|you
ihn ihm|him
uns|us
euch|you
ihnen|them, you
bin|am
bist|are
ist|is
sind seid|are
war|was
warst waren|were
habe hast haben|have
hat|has
wird|will, becomes
werden werde wirst|will, to become
dass|that
wenn|if, when
weil|because
als|when, than
wie|how, like
was|what
wer|who
wo|where
wann|when
warum|why
mal|just, time
denn|then, because
schon|already
noch|still, yet
nur|only
auch|too
so|so
mein meine meinen meinem meiner meines|my
dein deine deinen deinem deiner deines|your
unser unsere unseren unserem unserer unseres|our
ihre ihren ihrem ihrer ihres|her, their, your
kein keine keinen keinem keiner keines|no, not a
dieser diese diesen diesem dieses|this, these
jeder jede jeden jedem jedes|every, each
welcher welche welchen welchem welches|which
anderer andere anderen anderem anderes|other, different
man|you, one, people
alles|everything
beides|both
extra|extra
gerne|gladly
niemandem|nobody
fürs|for the
ans|to the, at the
aufs|onto the
hin|there, towards
daran dran|on it, of it
darin|in it
dafür|for it
daneben|next to it
dahinter|behind it
worauf|on what, for what
wovor|of what, in front of what
soll sollst|should, supposed to
warte|wait
trage|wear, carry
reicht|is enough
stimmt|that’s right
passt|fits, suits
passiert|happens, happened
öfter|more often
`,
} satisfies Notes
