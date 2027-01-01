/**
 * The first words after the alphabet, level A0: word | sentence.
 * A sentence uses only words of its own group or of an earlier one, so it can be understood without any other lesson.
 */
export const firstWords: [group: string, rows: string][] = [
  ["hello", `
yes|Yes, it's me.
no|No, it's not me.
I|I am here.
am|I am fine, thank you.
I'm|Hi, I'm Anna.
you|Hello, are you Anna?
are|Are you okay?
it's|It's you!
me|It's me, Anna.
Anna|Thank you, Anna!
hi|Hi, Anna!
hello|Hello, how are you?
how|Hi! How are you?
here|Are you here?
not|I'm not Anna.
fine|I'm fine. And you?
good|Very good, Anna!
very|Very good, thanks!
okay|Okay, see you!
thank|No, thank you.
thanks|I'm good, thanks.
please|Yes, please.
sorry|Sorry, are you Anna?
and|You and me!
see|See you!
tomorrow|See you tomorrow!
bye|Bye, see you tomorrow!
goodbye|Thank you, goodbye!
`],
  ["be", `
is|Anna is here.
this|This is Anna.
it|Is it okay?
that|Is that Anna?
that's|That's good!
we|We are here.
we're|We're okay, thanks.
they|They are not here.
you're|You're very good!
nice|It's nice here.
welcome|You're welcome!
bad|That's not bad.
too|I'm here too.
or|Yes or no?
who|Who is that?
what|What is this?
what's|What's that?
where|Where are you?
`],
  ["things", `
a|This is a book.
an|This is an apple.
the|The book is here.
book|Is it a good book?
books|These are good books.
apple|It's a very good apple.
bag|Is this the bag?
key|This is a key.
keys|The keys are in the bag.
car|That's a nice car!
cat|The cat is under the table.
cats|What nice cats!
dog|Is that a dog?
these|What are these?
where's|Where's the dog?
table|The book is on the table.
door|The dog is at the door.
on|It's on the table.
in|What's in the bag?
under|The key is under the book.
at|Who is at the door?
there|The keys are there.
`],
  ["people", `
he|Who is he?
she|She is very nice.
he's|He's not here.
she's|She's here too.
my|Where's my bag?
your|Is this your book?
his|This is his car.
her|Her cat is very nice.
our|This is our dog.
their|Is that their car?
name|What's your name?
mom|Mom, where are you?
dad|Dad is in the car.
brother|This is my brother.
sister|Is she your sister?
friend|He's my friend.
friends|We are good friends.
family|This is my family.
husband|My husband is here.
wife|This is my wife.
son|Our son is at home.
daughter|Is this your daughter?
children|Where are the children?
man|Who is that man?
woman|Who is this woman?
home|Are you at home?
house|This is our house.
with|I'm here with my family.
`],
  ["verbs", `
have|I have a brother.
has|She has a car.
do|Do you have a sister?
does|Does he have children?
don't|I don't have a car.
doesn't|She doesn't have a dog.
like|I like your car.
love|I love my family.
want|I want a cat.
wants|He wants a dog.
need|I need my keys.
know|I don't know.
think|I think he's at home.
understand|I don't understand.
live|We live here.
work|Where do you work?
speak|Do they speak Russian?
English|I speak English.
Russian|My husband is Russian.
little|I speak a little English.
from|Where are you from?
Russia|I'm from Russia.
`],
  ["food", `
to|I want to eat.
eat|I don't eat meat.
drink|I don't drink coffee.
water|Water, please.
some|Do you want some water?
tea|I like tea.
coffee|Tea or coffee?
milk|Do we have milk?
bread|I need bread and milk.
cheese|I love cheese!
meat|Is this meat or fish?
fish|I like fish.
eggs|We have some eggs.
soup|The soup is very good.
sugar|I don't want sugar, thanks.
food|The food here is good.
hungry|Are you hungry?
thirsty|I'm very thirsty.
for|This is for you.
breakfast|What's for breakfast?
lunch|Lunch is on the table.
dinner|What do we have for dinner?
`],
  ["can", `
can|I can help.
can't|Sorry, I can't.
help|Can you help me?
go|I want to go home.
come|Can you come here?
look|Look, a cat!
read|Can you read this?
say|What do you say?
open|Can you open the door?
window|Open the window, please.
sit|Sit here, please.
take|Take my bag, please.
give|Give me the keys, please.
let's|Let's go home!
could|Could you help me, please?
would|Would you like some coffee?
sleep|I want to sleep.
`],
  ["home", `
room|This is your room.
kitchen|Mom is in the kitchen.
turn|Turn on the light, please.
light|Where's the light?
off|Can you turn off the light?
`],
  ["places", `
going|We're going home.
city|This is a nice city.
big|It's a big city.
store|Is there a store here?
hotel|Where's our hotel?
bus|Is this our bus?
train|The train is here!
station|Where's the train station?
taxi|Let's take a taxi.
airport|I need to go to the airport.
here's|Here's your coffee.
ticket|Here's my ticket.
school|The children are at school.
park|Let's go to the park!
pharmacy|Is there a pharmacy here?
excuse|Excuse me, is this your bag?
restroom|Excuse me, where's the restroom?
left|Go left, please.
right|Is it on the right?
straight|Go straight, please.
far|Is it far?
`],
  ["numbers", `
one|One coffee, please.
two|We have two cats.
three|We have three children.
four|I need four eggs.
five|There are five books here.
six|Six eggs, please.
seven|Seven people live here.
people|Who are these people?
eight|The train is at eight.
number|Our house is number five.
nine|Is this bus number nine?
ten|I need ten eggs.
many|How many people are there?
much|Thank you very much!
more|Do you want more tea?
only|Only one?
`],
  ["time", `
now|He's at home now.
today|I don't work today.
when|When is breakfast?
time|What time is it?
o'clock|It's three o'clock.
morning|Good morning, Mom!
afternoon|Good afternoon!
evening|Good evening!
night|Good night, Dad!
day|Have a good day!
every|I work every day.
minutes|Ten more minutes, please!
late|Sorry, I'm late.
already|Are you already here?
still|She's still at work.
always|He's always at home.
never|I never eat fish.
`],
  ["tenses", `
was|He was at home.
were|Where were you?
yesterday|I was here yesterday.
had|We had a good day.
did|What did you say?
didn't|I didn't know.
went|We went to the park.
be|Will you be at home tomorrow?
will|It will be okay.
I'll|I'll help you.
won't|He won't come today.
doing|What are you doing?
`],
  ["shopping", `
buy|Where can I buy bread?
cost|How much does it cost?
dollars|That's ten dollars.
money|Do you have money?
expensive|This is too expensive.
cheap|It's very cheap here.
pay|Where do I pay?
card|I don't have a card.
check|The check, please.
`],
  ["phone", `
phone|Where's my phone?
call|Call me tomorrow.
internet|Is there internet here?
charger|I need a charger.
computer|My computer doesn't work.
`],
  ["signs", `
entrance|Where's the entrance?
exit|The exit is there.
closed|Sorry, we're closed.
stop|Stop! Don't go there!
seat|This is my seat.
free|Is this seat free?
careful|Be careful!
`],
  ["feeling", `
doctor|I need a doctor.
hurts|It hurts here.
head|My head hurts.
hand|Give me your hand.
tired|Are you tired?
cold|It's very cold today.
hot|It's too hot here.
happy|I'm very happy!
feel|How do you feel?
`],
  ["logic", `
but|I want to, but I can't.
why|Why not?
because|I'm tired because it's late.
if|Call me if you need help.
maybe|Maybe tomorrow?
of|Of course!
course|Yes, of course!
true|Is that true?
without|Coffee without sugar, please.
just|Just water, please.
all|That's all, thanks.
about|What about you?
`],
  ["describing", `
new|Is this a new phone?
old|Our car is very old.
small|Our house is small.
beautiful|It's very beautiful here.
great|You look great!
better|Do you feel better?
easy|This is easy!
black|I have a black cat.
red|Take the red bag.
green|Green tea, please.
`],
]
