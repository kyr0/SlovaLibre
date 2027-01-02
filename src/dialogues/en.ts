import type { Script } from "./script"

/** All dialogues in English: to learn in the English course, as the translation in the others. The order of the lines is the same everywhere. */
export default {
  topics: {
    basics: "First steps",
    starter: "First conversations",
    children: "Children and parents",
    teens: "Teen life and friends",
    partners: "Life as a couple",
    home: "Home and hygiene",
    food: "Meals and groceries",
    leisure: "Hobbies and free time",
    town: "Work and errands",
    travel: "Transport and vacations",
    health: "Health and doctor visits",
    plans: "Problems and plans",
    opinions: "Opinions and arguments",
  },
  /** Its name and title, then the six lines. The teacher says every other one. */
  scenes: `
basic-name | What’s your name?
Hi!
Hi!
What’s your name?
My name is Sasha.
And my name is {teacher}!
Nice to meet you!

basic-how | How are you?
Hi! How are you?
Good! And you?
I’m fine.
Great!
Well, bye!
Bye-bye!

basic-from | Where are you from?
Where are you from?
I’m from Germany. And you?
I’m from Russia.
From Moscow?
Yes, from Moscow.
Great!

basic-live | Where do you live?
Where do you live?
I live in Berlin. And you?
And I live in Moscow.
Is it a big city?
Yes, very big!
How interesting!

basic-age | How old are you?
How old are you?
I’m twenty. And you?
I’m thirty.
Really?
Yes! When is your birthday?
In May.

basic-job | What’s your job?
What’s your job?
I’m a doctor. And you?
I’m a teacher.
Do you like it?
Yes, very much! And you?
Me too!

basic-family | Brothers and sisters
Do you have a brother?
Yes, I do.
What’s his name?
His name is Ivan.
And a sister?
No, I don’t have a sister.

basic-like | Tea or coffee?
Do you like coffee?
Yes, I do. And you?
No, I like tea.
And do you like music?
Yes, very much!
Me too!

basic-this | What is this?
What is this?
This is a book.
And who is this?
This is my friend.
Is he Russian?
Yes, he’s from Moscow.

basic-speak | Do you speak Russian?
Do you speak Russian?
Yes, I speak a little.
Do you understand me?
Yes, I understand.
Very good!
Thank you!

basic-polite | A polite hello
Hello! What’s your name?
My name is Sasha.
Where are you from?
I’m from Germany.
You speak Russian well!
Thank you very much!

basic-bye | Saying goodbye
I have to go home.
Already? What a pity!
Shall we meet tomorrow?
Yes, of course!
Goodbye!
Bye! Have a nice evening!

cafe | At the café
Good morning!
Could I have the menu, please?
Of course, here’s the menu.
A cappuccino for me, please.
To go or for here?
For here, thank you!

hello | Meeting someone
Hi, I’m {teacher}!
Nice to meet you!
Where are you from?
I’m from Germany.
Oh, I speak German too!
And I’m learning Russian.

metro | Finding the metro
Can I help you?
Yes, where’s the metro?
Go straight to the park.
And then to the right?
No, left, toward the bridge.
Thank you very much!

market | At the market
Try an apple!
It’s so sweet!
How much would you like?
One kilogram, please.
That’s two hundred rubles.
Can I pay by card?

weather | Weekend plans
Shall we go to the park tomorrow?
It’s going to rain tomorrow.
What a pity!
How about going to a museum?
Great idea!
See you tomorrow then!

station | Buying a ticket
Where are you going?
A ticket to Moscow, please.
For today or tomorrow?
Today, if possible.
There’s a window seat!
Perfect, I’ll take it!

kid-snack | Hungry and thirsty
Mom, I’m hungry.
Would you like a banana?
Yes, and I’m thirsty too.
Water or juice?
Water, please.
Here you go, here’s your mug.

kid-toilet | I need the bathroom
Dad, I need the bathroom.
Can you wait?
No, I really need to go!
There’s a bathroom over there.
Will you come with me?
Of course, take my hand.

kid-cold | Cold hands
Mom, I’m cold.
Are your hands cold?
Yes, where are my mittens?
In your jacket pocket.
Oh, there’s only one here!
And I’ve got the other one!

kid-tired | Too tired to walk
Dad, I’m tired.
Do you want to rest?
Pick me up, please.
Let me carry you.
Is it still a long way home?
No, we’re close now.

kid-dark | Scared of the dark
Dad, I’m scared.
What are you afraid of?
There’s someone behind the door.
Look, it’s our cat.
Will you leave the hall light on?
Yes, I’m right here.

kid-comfort | Missing Grandma
Mom, I’m sad.
Do you want a hug?
Yes, I miss Grandma.
Let’s call her.
Right now?
Yes, she’s home already.

kid-blocks | Building a tower
Dad, can we play together?
Let’s build a tower!
Give me the red block.
Where should I put the blue one?
Here, right on top!
Wow, look how tall it is!

kid-fall | A fall on the playground
Mom, I fell!
Where does it hurt?
Right here, my knee.
Can I have a look?
Yes, just be careful.
Okay, I’ll be careful.

kid-school | After school
How was your day at school?
Good, we drew pictures today.
What did you draw?
Our house and our garden.
And is that me on a bike?
Yes, and that’s Mom next to you!

kid-sorry | Saying sorry
Dad, I’m sorry.
What happened?
I broke your cup.
Did you cut yourself?
No, it was an accident.
It’s okay, I’ll clean it up.

kid-boundary | Please stop
Mom, don’t tickle me!
Okay, I won’t do it again.
I don’t like it.
Thanks for telling me.
Can we read instead?
Sure, pick a book.

kid-bedtime | One more story
Time for bed, sweetie.
Mom, can I have one more story?
All right, but just a short one.
Then the one about the rabbit!
Okay, get under the covers.
Stay with me for a bit.

kid-outside | Can I go outside?
Dad, can I go out to the courtyard?
Who’s playing out there?
Lena and her brother.
Okay, just put your hat on.
When should I come home?
Be home by six.

kid-angry | Taking turns
Mom, I’m angry!
What’s wrong?
Masha took my toy car!
How about taking turns?
Can I go first?
Ask Masha.

teen-maths | Stuck on homework
Dad, can you help me with math?
What are you stuck on?
I can’t solve the last problem.
Let’s read it together.
Oh, I need to divide here!
Exactly, now try it on your own.

teen-test | Nervous about a test
Mom, I have a test tomorrow.
In history?
Yes, I’m really nervous.
Want me to quiz you?
Yes, just skip the dates.
Okay, who founded Saint Petersburg?

teen-phone | My phone’s dying
Do you have a charger?
Yes, in my backpack.
Can I borrow it for a minute?
Sure, is your phone dying?
Yes, I’m down to two percent.
Then sit here, there’s an outlet nearby.

teen-plans | Meeting after school
Are you free after school?
Until five, why?
Want to go get pizza?
Sure, where should we meet?
At the entrance at three.
Sounds good, text me!

teen-dance | Trying a dance class
Dad, I want to take dance classes!
When are the classes?
On Wednesdays and Fridays.
What about swimming?
Swimming is on Tuesdays now.
Then let’s get you signed up!

teen-game | One more game
It’s late, turn off the computer.
Can I play one more game?
What time are you getting up tomorrow?
At seven, as usual.
Then let’s make it ten more minutes.
Okay, I’ll set a timer.

teen-crush | I like someone
Mom, can I tell you a secret?
Of course, I’m listening.
I like Dima.
The one in your class?
Yes, but I’m too shy to talk to him.
Maybe just say hi to him?

teen-friends | Making up with a friend
Are you upset with me?
Yes, you didn’t show up yesterday.
Sorry, I forgot we were meeting.
I waited half an hour.
Can we make up?
Okay, but call me next time.

teen-privacy | Before posting a photo
Look, what a great photo!
Can I send it to the group chat?
I’d rather you didn’t.
Don’t you like it?
I do, but it’s private.
Okay, I won’t show anyone.

teen-money | Saving up
What are you saving up for?
For new headphones.
How much more do you need?
Five hundred rubles.
Would you like your allowance today?
Yes, then I’ll have just enough!

couple-morning | How did you sleep?
How did you sleep?
Well, and you?
I woke up early.
Because of the cat?
Yes, she was sitting on me!
She wants breakfast too.

couple-day | Coming home from work
Hi, how was your day?
There was a lot of work.
Tired?
A little. How are you doing?
I finished early today.
Great, we’ve got the whole evening to ourselves!

couple-late | Running late
Hi, I’ll be a little late.
Are you still at the office?
No, I’m on my way.
Should I wait for you?
Don’t wait, eat without me.
Okay, I’ll save you some soup.

couple-quiet | A little quiet
I’m exhausted today.
Would you like to talk?
Later. I’d like some quiet now.
Okay, I’ll turn the music off.
Sit with me for a bit, okay?
Of course, I’m right here.

couple-date | An evening together
Are you free on Friday?
Yes, why?
Let’s go somewhere, just the two of us.
How about the movies?
Sounds good, I’ll buy the tickets.
And I’ll pick the movie!

couple-keys | Looking for the keys
Have you seen my keys?
Look in your bag.
They’re not there.
What about your coat pocket?
Found them, here they are!
Now where are mine?

couple-listen | A misunderstanding
Why aren’t you saying anything?
Did you say something to me?
Yes, I asked about Saturday.
Sorry, I didn’t hear you.
Are we going to your parents’ place?
Yes, they’re expecting us at three.

couple-affection | I missed you
You’re finally home!
I’m so glad to see you!
I missed you.
Will you give me a hug?
Come here.
I love you.

home-wake | Time to get up
Morning, time to get up!
Is it seven already?
Yes, the alarm already went off.
Five more minutes, okay?
What if we’re late?
Okay, I’m getting up!

home-dress | Getting dressed
Mom, what should I wear?
Put on jeans and a sweater.
My sweater is itchy.
Then take your sweatshirt.
And where are my socks?
In the top drawer.

home-hands | Washing hands
Let’s wash our hands.
Dad, where’s the soap?
To the left of the faucet.
Oh, the water’s cold!
It’ll get warm in a moment.
Yeah, that’s better!

home-teeth | Brushing your teeth
Mom, is this my toothbrush?
No, yours is blue.
Oh, we’re out of toothpaste!
Here’s a new tube.
Are we brushing our teeth together?
Sure, let’s do it together!

home-shower | Taking a shower
Are you taking a shower now?
Yes, I’ll be quick.
I need to wash my hair too.
Is there any shampoo left?
Yes, on the shelf behind the shower gel.
I see it, thanks!

home-bath | Bath time
Your bath is ready!
Can I have bubbles?
Sure, just a little.
Where’s my duck?
Look, it’s under the towel!
Hooray, let’s swim!

home-laundry | Doing laundry
Are you doing laundry today?
Yes, just whites for now.
I’ve got a white shirt.
Put it in the washing machine.
I’ll hang up the laundry after that, okay?
Great, thanks!

home-clean | Cleaning the apartment
Let’s clean the apartment.
Sure, I’ll vacuum.
And I’ll do the dusting.
Shall we mop the floor too?
Yes, but only in the kitchen.
Then I’ll get the bucket.

home-tidy | Tidying up
Will you help me put the toys away?
Yes, I’ll pick up the toy cars.
Put them in the box.
Where do the books go?
On the bottom shelf.
Done, it’s tidy now!

home-rubbish | Taking out the trash
Will you take out the trash on your way out?
Sure, where’s the bag?
Under the sink.
Should I take the bottles too?
No, glass goes separately.
Okay, I’m off then!

food-breakfast | Breakfast
What would you like for breakfast?
Can I have oatmeal with milk?
Sure, we’ve got oats.
Do we have a banana?
Yes, shall I slice it for you?
Yes, right into the oatmeal!

food-lunch | Lunch break
Shall we go for lunch?
Sure, I’m hungry already.
How about the cafeteria?
What are they serving today?
Chicken soup and fish with rice.
Great, I love fish!

food-dinner | Dinner at home
Is dinner nearly ready?
Yes, the potatoes are ready.
Is the meat still in the oven?
Yes, about ten more minutes.
Then I’ll make a salad.
Great, I just bought some cucumbers.

food-tea | A cup of tea
Would you like some tea?
Yes, with lemon, please.
Black or green?
Green, no sugar.
I’ll put the kettle on now.
And I’ve got cookies!

food-groceries | Getting groceries
What’s on our list?
Milk, eggs and cheese.
I’ve already got the milk.
Get ten eggs too.
What kind of cheese shall we get?
Let’s get this one, it’s on sale.

food-checkout | At the checkout
Do you have a store card?
No, do you take cash?
Yes, that’s five hundred rubles.
Here’s a thousand.
Here’s your change. Would you like the receipt?
Yes, thanks, goodbye!

food-bakery | At the bakery
Do you have fresh bread?
Yes, here’s some rye bread, still warm.
One loaf, please.
Would you like the bread sliced?
Yes, and two rolls as well.
Here you go!

food-restaurant | Ordering at a restaurant
Are you ready to order?
Yes, I’ll have chicken with vegetables.
Which sauce would you like?
Can I have it without sauce?
Of course. What would you like to drink?
A glass of still water, please.

food-bill | Asking for the check
Could we have the check, please?
Together or separately?
Together, I’m paying for everyone.
Okay, that’s two thousand rubles.
Here you go, keep the change.
Thanks very much, come again!

food-pizza | Ordering pizza by phone
Hello, can I order a pizza?
Yes, would you like delivery?
Yes, one large mushroom pizza.
Your address, please.
Five Peace Street, apartment three.
Okay, we’ll deliver it in half an hour.

food-courier | Meeting the courier
It’s the courier. Where’s your entrance, please?
The second entrance, next to the pharmacy.
I see it, but the door is closed.
I’ll open it now.
Which floor should I come up to?
The third, we have an elevator.

food-cooking | Cooking together
Will you help me make soup?
Sure, what should I do?
Peel the carrot and I’ll chop the onion.
Where’s the knife?
On the board, next to the pot.
Found it, let’s get started!

food-table | Setting the table
Will you set the table?
Sure, how many plates do we need?
Four, Grandma’s coming too.
Do we need spoons or forks?
Both.
Okay, I’ll put out napkins too.

food-dishes | Doing the dishes
Who’s doing the dishes today?
It’s my turn, you take a break.
Let me at least dry the cups.
Okay, here’s a dry towel.
Do the clean cups go in the cupboard?
Yes, thanks for helping!

free-park | A walk in the park
Shall we go for a walk in the park?
On foot or by bike?
Let’s walk along the river.
Look, there are ducks over there!
And little ducklings!
Let’s sit on the bench.

free-weather | Talking about the weather
What’s it like outside?
It’s sunny but very windy.
What’s the temperature?
Only ten.
I’ll take my jacket, then.
And an umbrella, they’re expecting rain this evening.

free-sofa | Just relaxing
What shall we do tonight?
Let’s just relax at home.
I’m heading for the couch, then!
Could you move over a little?
Of course, here’s a blanket for you.
This is so cozy!

free-guitar | Playing guitar
Dad, can I borrow your guitar?
Go ahead, it’s already in tune.
Can you show me a chord?
Yes, put your finger right here.
Oh, the string isn’t ringing!
Try again, a little harder.

free-piano | At the piano
Mom, shall we play the piano together?
Sure, you play the melody.
I still play slowly.
That’s okay, I’ll wait.
Which key should I start on?
Start on this white key here.

free-tv | Watching TV
What’s on TV today?
A new episode of our show.
Where’s the remote?
Under the cushion, on the left.
Turn on the subtitles, please.
Done, it’s just starting!

free-radio | Listening to the radio
Shall I turn on the radio?
Yes, the news is on soon.
Oh, I know this song!
Who’s singing?
I can’t remember, turn it up.
Listen, what beautiful music!

free-dog | Walking the dog
Have you walked the dog yet?
No, I’m looking for the leash.
It’s hanging by the door.
Will you come with us?
Yes, I’ll bring the ball.
The dog’s already got it!

free-guest | Inviting friends over
Will you come over on Sunday?
I’d love to, what time?
Around five.
What should I bring?
Maybe something to go with tea?
I’ll bake a pie, then!

town-clothes | Trying on clothes
Can I try on this shirt?
Of course, the fitting room is on the right.
It’s a little small for me.
Shall I get you a size up?
Yes, preferably a blue one.
Here, try this one.

town-post | At the post office
I’d like to send a package.
To which city?
To Kazan, here’s the address.
Do you have the ZIP code?
Yes, at the bottom, below the address.
That’s all correct, here’s your receipt.

town-hair | A haircut
How would you like your hair cut?
A bit shorter, please.
Shall I take off two centimeters?
Yes, but leave the bangs alone.
Look in the mirror, is that okay?
Yes, I love it!

town-work | A quick question at work
Do you have a minute?
Yes, what’s up?
I can’t find Anna’s email.
I’ll forward it to you now.
It’s already here, thanks!
You’re welcome, see you at lunch.

town-neighbor | A favor for a neighbor
Good evening, will you be home tomorrow?
Yes, until lunchtime.
Could you take in my package?
Of course, when will you be back?
Around six, thank you!
Then stop by after six.

town-repeat | Could you say that again?
Sorry, I don’t speak Russian very well.
That’s okay, I understand you.
Could you repeat that more slowly?
The entrance is around the corner.
What does “around the corner” mean?
See the building? Turn just past it.

trip-bus | The bus to town
Does this bus go downtown?
Yes, hop on!
Where should I get off?
At Peace Square.
Is it much farther?
No, just three stops.

trip-tram | Waiting for the tram
Which tram do we need?
We need number five.
And when will it get here?
In ten minutes according to the schedule.
Look, it’s here already!
How lucky we are!

trip-taxi | In a taxi
To the train station, please.
Are you in a hurry?
Yes, my train leaves in an hour.
Don’t worry, we’ll make it.
Could you drop me at the main entrance?
Of course, here’s the station!

trip-platform | Finding the right train
Which track does the train to Tula leave from?
From track two.
And where’s car six?
Over there, at the back of the train.
Do I have time to buy water?
Yes, you still have twenty minutes.

trip-metro | Changing metro lines
Are we going straight through?
No, we need to change trains.
At which station?
At the next one, to the red line.
Oh, are we getting off already?
Yes, hold my hand.

trip-holiday | Planning a vacation
Where shall we go on vacation?
I want to go to the beach!
How about Sochi?
Let’s go! When?
In June, for a week.
Then I’ll look for a hotel.

trip-packing | Packing a suitcase
Have you packed your suitcase yet?
Almost. Where are my shorts?
On the chair, under the T-shirt.
And did you pack the passports?
Oh, I almost forgot!
Put them in the bag.

trip-checkin | Airport check-in
Where are you flying to?
To Berlin. Here’s my passport.
Do you have any luggage?
Just carry-on luggage.
Here’s your boarding pass.
Thanks, have a nice day!

trip-gate | At the gate
Is this where we board the flight to Kazan?
No, the gate has changed.
Which gate is it now?
Gate eight, next to the café.
Has boarding started yet?
Not yet, you have time.

trip-flight | On the plane
Could I have a glass of water?
Of course. Sparkling or still?
Still, please.
Here’s your water.
How much longer is the flight?
Half an hour and we’ll be there!

trip-bag | Missing luggage
My suitcase isn’t on the belt.
What color is it?
Blue, with a yellow ribbon.
Could you show me your baggage tag?
Here it is. Will you call me?
Yes, please leave your number.

trip-hotel | Arriving at the hotel
Good evening, I have a reservation.
Under what name?
Anna Belova, for two nights.
Here’s your room key.
Which floor is the room on?
On the third floor, the elevator is on the right.

trip-beach | A day at the beach
Where shall we spread out the towel?
Let’s sit in the shade, under the umbrella.
Wow, the sand is hot!
Let’s go for a swim!
Is the water warm?
Yes, and there are hardly any waves.

trip-boat | A boat trip
When does the boat leave?
At three o’clock.
How long is the ride?
An hour. We go to the island and back.
Then two tickets, please.
Here are your tickets. Enjoy the ride!

trip-sights | Exploring the old town
What a lovely old town!
See the tower on the hill?
Yes, can we go up there?
Sure, there are stairs over there.
Look, you can see the river from here!
Let’s take a picture!

care-cold | Feeling unwell
How are you feeling?
Not great. I have a runny nose.
Does your throat hurt too?
Yes, and I’ve lost my voice.
Would you like me to stay with you for a while?
Yes, I feel better with you here.

care-appointment | Making an appointment
I’d like to make a doctor’s appointment.
Does Friday work for you?
Could I come in sooner?
We have an opening tomorrow at nine in the morning.
That works for me, thanks!
See you tomorrow, then.

care-clinic | At the clinic
Hello, I have an appointment.
Your last name?
Ivanov. It’s my first time here.
Here’s a form. Please fill it out.
Where should I wait afterward?
In the hall, outside room five.

care-doctor | Talking to the doctor
What hurts?
I have a headache.
How long has it hurt?
Since last night.
Do you have a fever?
No, I checked this morning.

care-allergy | Talking about allergies
Do you have an allergy?
Yes, to cats.
What happens when you’re near a cat?
I sneeze and my eyes itch.
Do you have a cat at home?
No, my sister has one.

care-pharmacy | At the pharmacy
Do you have thermometers?
Yes, here’s a digital one.
Is the battery already inside?
Yes. Anything else?
A pack of bandages too, please.
Here you go. There are ten in this pack.

care-dentist | At the dentist
I have a toothache.
Which tooth exactly?
This one, on the bottom left.
Please open your mouth.
I’m a little scared.
I’ll just take a look for now.

care-help | Asking for help
Please help me!
What happened?
I fell on the stairs.
Can you get up?
No, my leg hurts a lot.
I’ll call an ambulance right away.

life-interview | A job interview
Why do you want to work here in particular?
I like that you can learn a lot here.
Do you have experience working with people?
Yes, I worked in a hotel for three years.
When could you start?
In a month, if that suits you.

life-late | Forty minutes late
I’ve been waiting for you for forty minutes!
Sorry, the bus broke down right on the bridge.
Why didn’t you call?
My phone died, and I couldn’t let you know.
All right, but the movie has already started.
Then let’s go to the next showing, my treat!

life-flat | Renting an apartment
The apartment is bright, but it’s on the first floor.
And how much is it including heating?
Thirty thousand a month, plus a deposit.
That’s more expensive than I had expected.
We can come to an agreement if you sign a contract for a year.
All right, I’ll think about it and call you back tomorrow.

life-noise | Too loud
Excuse me, your music is very loud.
Oh, I didn’t think you could hear it.
Unfortunately, the walls here are very thin.
I’m very embarrassed, I’ll turn it down right away.
Thank you, our child just can’t fall asleep.
I promise it won’t happen again.

life-lost | At the lost and found
Where did you last see your backpack?
I think I left it on the train.
Please describe what was inside.
A wallet, documents and an old camera.
You’re lucky, the conductor brought it in yesterday.
What luck! Please thank him very much!

life-habit | A new habit
Do you really go running every morning?
Yes, I gradually got used to getting up earlier.
And do you never feel lazy?
Sometimes I do, but after a run I have more energy.
I want to as well, but I’m afraid I’ll soon give up.
Let’s run together, that makes it easier not to give up.

life-move | Should I move?
I’ve been offered a job in another city.
Congratulations! Have you made a decision yet?
No, I’m afraid of being without friends there.
If I were you, I would still try it.
And if I don’t like it there?
Then you’ll come back, but you won’t have any regrets.

life-return | Taking something back
How can I help you, what problem do you have?
I bought this kettle yesterday, and it leaks.
Do you still have the receipt?
Yes, here it is, and the warranty too.
We can exchange it or give you your money back.
I’d rather have my money back, I’ll choose another model.

life-concert | After the concert
What impression did the concert make on you?
A huge one! I’ve never heard a voice like that before.
It seemed to me that the sound was too loud.
But the atmosphere was simply wonderful.
I agree, the audience sang every song.
Next time we’ll buy the tickets in advance!

life-report | The report is gone
The computer froze, and the whole report is gone!
Don’t panic, let’s restart it first.
I forgot to save the latest version.
Look, the program saved a copy by itself.
You’ve saved me! How can I thank you?
Buy me a coffee, and we’re even!

life-stress | Too much stress
How long have you been sleeping badly?
For over a month now, I think about work all the time.
Do you find time to rest on the weekend?
Hardly, even at home I answer emails.
I advise you to turn off your phone after eight.
I’ll try, although it won’t be easy.

life-chores | Who does what?
I’m fed up with doing the dishes every day.
But we agreed that this is your job.
Yes, but now I work more than you.
You’re right, let’s divide up the chores again.
I can cook if you do the cleaning.
It’s a deal, and on Sunday we’ll order pizza!

view-office | Home or office?
Management wants us to come back to the office.
That’s odd, since we work more productively at home.
They think the team suffers without personal contact.
That’s partly true, but the staff should decide.
Are you prepared to say that at the meeting?
Yes, if you all support my proposal.

view-phones | Phones at school
What do you think of a ban on phones at school?
In my opinion, a ban won’t solve the problem.
But children keep getting distracted in class.
I agree, but they have to be taught self-control.
Do you think a ten-year-old child is capable of that?
Not at once, but with the support of adults, certainly.

view-climate | To fly or not to fly?
I’ve decided not to fly anymore because of the climate.
I respect that, but one person won’t change much.
If you think like that, nobody will do anything.
Fair enough, but industry plays the main role.
The one doesn’t rule out the other.
All right, you’ve convinced me: we’ll go to Kazan by train!

view-salary | Talking about pay
You wanted to discuss your working conditions?
Yes, my duties have grown noticeably over the past year.
I don’t dispute that, but the budget has already been approved.
Then I suggest coming back to the question in the fall.
Agreed, and I’ll put it in writing.
Thank you, that really matters to me.

view-news | Can that be true?
Have you read that coffee supposedly prolongs life?
I wouldn’t trust a single headline.
But they refer to a study by scientists.
First it’s worth finding out who paid for it.
It turns out that a coffee producer commissioned it!
You see, it’s always useful to check the sources.

view-mistake | Did you avoid me?
I had the feeling that you were avoiding me yesterday.
Not at all, it’s just a misunderstanding!
Then why didn’t you answer my message?
To be honest, I simply didn’t notice it.
It’s good that we’ve cleared that up.
In the future, tell me right away if something has hurt you.

view-art | Is this art?
And this black blot is considered a masterpiece?
It’s not about beauty but about the artist’s idea.
Any child could paint something like that.
Perhaps, but nobody before him dared to.
So the most important thing is to be first?
What matters is rather to make the viewer think.

view-park | Park or parking lot?
They’re going to build a parking lot in place of our park!
Didn’t they even ask the residents about it?
The authorities claim that there aren’t enough spaces for cars.
New spaces will only attract more cars.
We’re collecting signatures tomorrow, join us!
Definitely, we can’t put up with a decision like that.

view-quit | To quit or to stay?
I think about quitting my job more and more often.
What are you most unhappy with?
My work isn’t valued, however hard I try.
Before you leave, weigh all the pros and cons.
The main advantage here is of course the steady income.
But you shouldn’t neglect your health for it.

view-film | Is the book better?
Don’t you think that the movie ruined the book?
I wouldn’t say that, it’s just a different view.
But they completely changed the main character!
But that made his actions easier for viewers to understand.
The ending disappointed me all the same.
Read the last chapter again, there’s a hint in it.

view-risk | Is it worth the risk?
The investor is willing to put in money but demands guarantees.
It’s impossible to guarantee success in our industry.
Then he will most likely pull out.
Let’s show him the possible consequences honestly.
Aren’t you afraid that it will scare him off?
On the contrary, openness creates trust.

view-languages | Why learn languages?
Why learn languages if there are translation programs?
A program translates words, not character.
I admit that I considered it a waste of time.
That’s a misconception: a new language changes the way you think.
And how long does it take to speak fluently?
A few years, but now I can joke in Russian!
`,
  /** What the teacher and the learner say besides: in the chat, in free practice and as praise. */
  phrases: {
    "talk-again": "Please say that again.",
    "talk-day": "Good, thanks! What are you doing today?",
    "talk-travel": "Where do you want to go?",
    "talk-food": "I’d like soup. And you?",
    "talk-greeting": "Hi! How are you?",
    "talk-glad": "Great! What are you doing today?",
    "talk-sorry": "Oh no! What happened?",
    "talk-welcome": "You’re welcome! What do you like to do?",
    "talk-hi": "Hi!",
    "talk-how": "How are you?",
    "talk-sure": "Of course!",
    "talk-thanks": "Thank you!",
    "reply-fine": "I’m fine too.",
    "reply-good": "Good, thanks! How about you?",
    "reply-bye": "See you!",
    "reply-welcome": "You’re welcome!",
    "reply-thanks": "Thank you very much!",
    "reply-interesting": "Interesting! Tell me more.",
    "reply-see": "I see. What else?",
    "reply-really": "Really? Tell me more!",
    "reply-undecided": "Good question! What do you think?",
    "teen-plans-p0": "Do you want to meet today?",
    "teen-plans-p1": "Yes, I do! When?",
    "teen-plans-p2": "At three o’clock, okay?",
    "teen-plans-p3": "Okay. And where?",
    "teen-plans-p4": "In the park, at the entrance.",
    "teen-plans-p5": "Great, see you then!",
    "teen-plans-p6": "See you!",
    "rehearsal-done": "Great! Well done!",
    "praise-great": "Excellent!",
    "praise-well-done": "Well done!",
    "praise-correct": "Correct!",
    "praise-super": "Super!",
    "praise-cool": "Great!",
    "praise-right": "That’s right!",
    "praise-wonderful": "Wonderful!",
    "praise-exactly": "Exactly!",
    "praise-bravo": "Bravo!",
    "praise-class": "Cool!",
    "praise-clever": "Clever you!",
    "praise-very-good": "Very good!",
    "praise-magnificent": "Magnificent!",
    "praise-marvellous": "Marvelous!",
    "praise-keep-it-up": "Keep it up!",
    "praise-just-so": "Just like that!",
    "praise-you-did-it": "You did it!",
    "praise-wow": "Wow!",
    "praise-talent": "You have talent!",
    "praise-go-on": "Great, keep going!",
    "praise-yes": "Yes, that’s right!",
    "praise-all-right": "All correct!",
    "praise-perfect": "Perfect!",
    "praise-good": "Good!",
    "praise-next": "Well done, let’s go on!",
    "praise-proud": "I’m proud of you!",
    "praise-progress": "You’re making progress!",
    "praise-so-good": "How nice!",
    "praise-well-said": "Nicely said!",
    "praise-pronunciation": "Good pronunciation!",
    "praise-sounds-great": "Sounds great!",
    "praise-clear": "Loud and clear!",
    "praise-understood": "I understand everything!",
    "praise-speak-well": "You speak well!",
    "praise-well-written": "Nicely written!",
    "praise-write-well": "You write well!",
    "praise-spelled": "Spelled correctly!",
    "praise-letters": "Every letter is in place!",
    "praise-excellent-writing": "Excellently written!",
    "praise-not-one": "Not a single mistake!",
    "opener-day": "How was your day?",
    "opener-travel": "Do you like to travel?",
    "welcome": "Let’s talk!",
  },
  /** Words that agree with the speaker (s) or the person addressed (a): as written for a man, then for a woman. */
  forms: {
    "trip-hotel-l2": ["s", "Ivan Belov", "Anna Belova"],
    "care-clinic-l2": ["s", "Ivanov", "Ivanova"],
    "kid-school-l5": ["a", "Mom", "Dad"],
  },
  /** How children address their father and their mother at the start of a line. */
  parents: [["Dad", "Mom"]],
} satisfies Script
