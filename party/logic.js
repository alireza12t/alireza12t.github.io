// Rules and cards. Pure: apply(state, action, playerId, rand, now) returns a new state, or null if the move is not allowed.
(function (root) {
// Card and house kinds:
// do = do it or skip | duel = pick a rival, then the winner | side = pick the winning team
// most = everyone votes for a player | ab = everyone votes A or B | never = have you, or never | guess = guess the dice
// rule = write a rule | pick = pick a buddy | swap = swap places | mission = private mission | fx = instant effect | deck = draw a card
const H = [ // name, category, kind, text, seconds, extra
['Welcome to the party','r','fx','Everyone raises a glass. Cheers!',0,'plus1all'],
['Wild card','w','deck','',0,'wild'],
['Make me laugh','d','duel','Pick someone and make them laugh in 20 seconds, no touching. {v} If they crack, you win.',20],
['Most likely to','g','deck','',0,'most'],
['Rock paper scissors','d','duel','{v} The winner also jumps 2 spaces.',0,'fwd2'],
['Truth card','t','deck','',0,'truth'],
['Rule maker','c','rule','Make a silly rule for the whole table. It stays until someone else lands here. Need an idea? {v}',0,'sticky'],
['Impression','s','do','{v} The table has 30 seconds to guess.',30],
['Lucky roll','l','fx','Lucky you. Roll again!',0,'again'],
['Secret mission','t','mission','A mission just for you. Finish it without getting caught, then claim it on a later turn.',0],
['Five seconds','s','do','Five seconds, three answers. Name three {v}.',5],
['Chaos card','c','deck','',0,'chaos'],
['The twins','g','duel','Pick a partner. You both answer at once: {v} All three match: you win. Otherwise your partner wins.',30],
['Forbidden word','c','rule','Ban a word until your next turn. Anyone who says it takes a sip. {v}',0,'word'],
['Story time','s','do','Thirty seconds, one true story: {v}',30],
['Switcheroo','c','swap','Swap places on the board with any player who says yes.',0],
['Duel card','d','deck','',0,'duel'],
['Two truths, one lie','t','do','Say three things about {v}: two true, one a lie. Everyone who guesses wrong takes a sip.',45],
['The roast','s','duel','Pick a willing friend and trade one harmless joke each about {v}. The table picks the funnier one.',45],
['Recovery zone','r','fx','Water for the whole table. Relax for a minute.',0,'plus1'],
['Team battle','g','deck','',0,'group'],
['Staring contest','d','duel','Pick a rival for a staring contest. {v}',0],
['Hot seat','t','do','Three quick ones: {v}',45],
['Alphabet battle','d','duel','Pick a rival. Take turns naming {v}, one for A, then B, then C. The first to freeze loses.',60],
['Immunity','l','fx','A shield. Use it to dodge one card later.',0,'shield'],
['Reverse gear','c','fx','Turns now go the other way round.',0,'rev'],
['Group card','g','deck','',0,'group'],
['Compliment roulette','s','do','For {rnd}: {v}',30],
['Movie master','s','do','Describe {v} terribly, without naming it. The table guesses.',45],
['Secret mission','t','mission','A mission just for you. Finish it without getting caught, then claim it on a later turn.',0],
['Would you rather','g','deck','',0,'ab'],
['Lightning round','g','do','Go round the table fast: {v}. Whoever repeats or freezes takes a sip.',60],
['Chaos card','c','deck','',0,'chaos'],
['Silent charades','s','do','Stay in your seat and act out {v}. No sounds.',45],
['Partner in crime','l','pick','Pick a buddy until your next turn. When one of you sips, so does the other.',0],
['The prediction','g','guess','Everyone guesses: will the next two dice add up to 7 or more?',0],
['Truth card','t','deck','',0,'truth'],
['Memory master','t','do','Quick test: {v}',30],
['Mystery reward','l','fx','A present, just for you.',0,'mystery'],
['Final cheers','r','do','Lead the table in a toast to {v}.',30],
];
const D = {
wild: [ // text, seconds
['Toast an object on the table as if it is retiring after 30 years.',30],
['Narrate this table like a nature documentary.',30],
['Sell your drink to the group. If nobody would buy it, you did not pass.',20],
['Tell a joke. If anyone laughs, they sip. If nobody laughs, you did not pass.',30],
['Name 7 cocktails.',15],
['Describe your job without saying what it is until somebody gets it.',30],
['Act out a movie using only your face.',30],
['Order an imaginary drink like a movie villain.',20],
['Say the alphabet backwards from M.',30],
['Give the weather forecast for the mood at this table.',30],
['Commentate on the next sip anyone takes as if it is a cup final.',30],
['Give the most boring thing in your pocket or bag a dramatic trailer voice.',20],
['Invent a cocktail named after the player on your right. List what is in it.',30],
['Leave a one-star review of tonight, out loud.',30],
['Explain how a fridge works, with total confidence.',30],
['Say one sentence in the accent the table picks.',20],
['Give a farewell speech to your phone.',30],
['Name one thing you like about every person on your team.',40],
['Sing any song title as if it is opera.',20],
['Find something in common with the person farthest from you. If you cannot, you both sip.',60],
['Give a motivational speech to your glass.',30],
['Explain your last online order like a crime confession.',30],
['Do a slow clap that the whole table must join.',30],
['Announce the next player like a boxing referee.',30],
['Sell the seat you are sitting on.',30],
['Give everyone on your team a superhero name.',30],
['Do your best robot, sitting down.',30],
['Read a drinks menu, or any text, as a love letter.',30],
['Invent a holiday and explain how people celebrate it.',30],
['Say three nice things about a food you hate.',30],
['Give the table a safety briefing like cabin crew.',30],
['Speak like a pirate until this card is over, and explain your plans for tomorrow.',30],
['Make up a rhyme about the player opposite.',30],
['Pretend to accept an award. Thank at least four people here.',30],
['Explain the rules of a sport you do not understand.',30],
['Tell a ghost story in which the ghost is very polite.',30],
['Describe the taste of water like a wine expert.',30],
['Invent a new word and use it in a sentence.',30],
['Give the table a tour of an imaginary house you live in.',30],
['Do a dramatic pause, then say something completely ordinary.',30],
['Name a song for every person on your team.',30],
['Apologise to a piece of furniture.',30],
['Introduce yourself to the table as if it is your first day at a new school.',20],
['Hold eye contact with the player opposite for 20 seconds. No talking.',20],
['Compliment yourself out loud until the time runs out. No jokes, no "but".',20],
['Sing the chorus of any song, alone, with no music.',20],
['Everyone goes silent and looks at you. Say nothing until the time runs out.',20],
['Let the table pick a word. Give a serious speech about it straight away.',20],
['Tell the table one thing you are really good at, and do not play it down.',20],
['Say one kind, honest sentence to three different players, looking at them.',20],
['Laugh out loud, on your own, for ten seconds. Nobody may help you.',20],
['Do a dance move from your chair while everybody watches.',20],
['Ask the table for one honest tip about your personality. Answer only "thank you".',20],
['Wave at everyone at the table, one by one, and say their name.',20],
['Tell a joke you know is bad. Do not explain it and do not apologise.',20],
['Read the last thing you typed in any chat, like a news headline.',20],
['Speak for the full time without saying "um", "like" or "so". The table picks the topic.',20],
['Give the player opposite a formal handshake through the air and a welcome speech.',20],
],
truth: [
['What is the worst purchase you have ever defended?',30],
['What did you believe for far too long as a kid?',30],
['What last made you laugh until you cried?',30],
['Ask any player one question. They answer or sip.',30],
['What useless talent do you have? Prove it if you can.',30],
['Tell your most embarrassing work or school story.',40],
['Give a sincere compliment to someone you met recently.',30],
['What song do you secretly love? Anyone who loves it too sips with you.',20],
['What is the pettiest thing you have ever done?',30],
['What is the longest you have pretended to know what someone was talking about?',30],
['Which app would you be most embarrassed to show your screen time for?',20],
['What was your first online username?',20],
['What food opinion of yours would start a fight here?',30],
['What did you want to be when you were eight?',20],
['What trend did you follow that you now deny?',30],
['What is a hill you will happily die on?',30],
['Who at this table would you call if you were locked out at 3 am, and why?',30],
['What is the best advice you have ever ignored?',30],
['What is the strangest thing you have ever eaten?',30],
['What do you do when nobody is watching?',30],
['Which film can you quote almost by heart?',30],
['What is your most irrational fear?',30],
['What is the best compliment you have ever received?',30],
['What is something you were wrong about for years?',30],
['Which tiny thing makes your day better?',30],
['What would your friends say is your catchphrase?',30],
['What is the most useless thing you own and refuse to throw away?',30],
['What small thing would you change about this week?',30],
['What is your go-to excuse for leaving early?',30],
['Which song reminds you of being sixteen?',30],
['What is the kindest thing a stranger has done for you?',30],
['What is the worst day out you can laugh about now?',30],
['What are you secretly competitive about?',30],
['What would you eat as your last meal?',30],
['What did you once spend far too long trying to win?',30],
['Which household task do you avoid at all costs?',30],
['What is a talent you wish you had?',30],
['What is the first thing you would do as mayor of this city?',30],
['Which fictional world would you move to?',30],
['What is the bravest thing you have ever done?',30],
['What makes you instantly like someone?',30],
['What is the oldest message you never answered?',30],
['What do you worry people think when they first meet you?',30],
['When did you last feel awkward, and what did you do about it?',30],
['What do you practise saying in your head before a phone call?',30],
['What is a conversation you replayed in your head for days?',30],
['Which person here did you read wrong at first, in a good way?',30],
['What do you do when you forget the name of someone you are talking to?',30],
['What would you do more often if nobody could judge you?',30],
['What is something you would like to be asked about more?',30],
],
duel: [
['Thumb-free war: both name animals in turn. First to repeat or freeze loses.',45],
['Both hum a song. The first one the table recognises wins.',30],
['Take turns naming countries. First to freeze loses.',45],
['Straight-face duel. The table may try to make you laugh. First to smile loses.',40],
['Count down from 30 by threes, out loud, at the same time. First correct finish wins.',30],
['Each invent a fake fact about this bar. The table picks the more believable one.',30],
['Say a tongue twister three times. The table picks the winner.',30],
['Take turns with compliments that rise in drama. First to run out loses.',45],
['Coaster flip: one try each, then again until someone wins.',45],
['Both draw a cat on your phone with your eyes closed. The table picks the better cat.',30],
['Questions only: hold a conversation using nothing but questions. First slip loses.',45],
['Guess how many people are in this bar. The table counts. Closest wins.',30],
['Take turns naming things that are round. First to repeat or freeze loses.',40],
['Both tell a one-sentence horror story. The table picks the scarier one.',40],
['Both invent an ad slogan for water. The table picks.',40],
['Take turns making animal sounds, no repeats. First to run out loses.',40],
['Take turns saying a word that starts with the last letter of the one before. First to freeze loses.',40],
['Both do your best evil laugh. The table picks.',40],
['Without a clock, say stop when you think 15 seconds have passed. Closest wins. A friend keeps time.',40],
['Both sell the same coaster to the table. The better seller wins.',40],
['Both freeze like statues. First to move loses.',40],
['Take turns singing a line with the word "love". First to run out loses.',40],
['Both keep a straight face while the other describes a sandwich passionately. First to laugh loses.',40],
['Take turns naming famous people with the same first letter. First to freeze loses.',40],
],
group: [
['side','Categories: you pick the topic. Teams take turns until only one is left.',60],
['side','Charades: act for your own team. If they get it in time they win. If not, the first other team to get it does.',45],
['side','Hum a song. The first team to guess it wins.',45],
['side','Every team invents a slogan. Clap for the best one.',60],
['side','Tallest coaster tower. Go!',60],
['side','Without talking, line up your team\'s phones by owner\'s birthday. Fastest correct team wins.',60],
['side','Rock paper scissors: one champion per team, knockout.',60],
['side','Each team tells a story, one word per person. The team that lasts longest without a pause wins.',45],
['do','Count to {n} as a table, one person per number, in no set order. If two speak at once, both sip and you restart.',60],
['do','On three, everyone raises a hand. The last hand up sips.',0],
['do','Everyone changes the name of their drink. Use the new names for the rest of the round.',30],
['never','Never have I ever sent a text to the person it was about.'],
['never','Never have I ever pretended to be on a call to avoid someone.'],
['never','Never have I ever fallen asleep on public transport and missed my stop.'],
['never','Never have I ever laughed at a joke I did not hear.'],
['never','Never have I ever googled myself.'],
['never','Never have I ever said "on my way" from my bed.'],
['never','Never have I ever re-gifted a present.'],
['side','Name that tune: one player whistles. The first team to name it wins.',45],
['side','Each team makes a human orchestra: four sounds, one song. Clap for the best.',45],
['side','Each team lists countries that start with C in 30 seconds. The longest list wins.',45],
['side','Every team has one minute to write the best rhyme about tonight.',45],
['side','The first team to show a photo of the sea on a phone wins.',45],
['side','Each team picks a champion to say the alphabet fastest.',45],
['side','Each team invents a cocktail for a cartoon character. Clap for the best.',45],
['side','The first team in which everybody has a coin, a key and a receipt on the table wins.',45],
['side','Each team does a five-second frozen movie scene, seated. Clap for the best.',45],
['side','The first team to find two members with the same birthday month wins.',45],
['side','Each team picks one person to hold a single note. The longest note wins.',45],
['do','Send a clap round the whole table. If it stops, whoever stopped it sips.',45],
['do','Everyone says their name backwards. If you cannot, sip.',45],
['do','Tell a story as a table, three words per person.',45],
['do','Everyone swaps one fact with someone they have not talked to yet.',45],
['do','Do a seated wave round the table, three times, faster each time.',45],
['do','Everyone shows the third photo in their camera roll, or sips.',45],
['never','Never have I ever pretended to have seen a famous film.'],
['never','Never have I ever sung loudly when I thought nobody was home.'],
['never','Never have I ever sent a message to the wrong person.'],
['never','Never have I ever forgotten a name seconds after hearing it.'],
['never','Never have I ever cried at a cartoon.'],
['never','Never have I ever walked into a glass door.'],
['never','Never have I ever worn something with the price tag still on.'],
['never','Never have I ever waved back at someone who was not waving at me.'],
['never','Never have I ever eaten something off the floor.'],
['never','Never have I ever watched a whole series in one weekend.'],
['do','Everyone looks at the player on their right for 15 seconds without laughing. Whoever laughs first sips.',20],
['do','Total silence for 20 seconds. The first person to make a sound sips.',20],
['do','Everyone says one nice thing to the person opposite, all at the same time.',20],
],
star: [ // only in the pack when a birthday star is chosen
['do','Everyone tells {star} one thing they should do this year. {star} picks a favourite.',60],
['do','Sing one line of happy birthday to {star}, each team in a different style.',45],
['side','Birthday quiz: {star} asks one question about their own life. The first team to get it right wins.',45],
['do','Tell the table your best {star} story, or how you met.',45],
],
most: ['Who is most likely to become famous by accident?','Who is most likely to survive a zombie apocalypse?','Who is most likely to fall asleep at their own party?','Who is most likely to talk their way out of a parking ticket?','Who is most likely to adopt five dogs in one day?','Who is most likely to cry at an advert?','Who is most likely to win a cooking show?','Who is most likely to get lost with the map open?','Who is most likely to reply three weeks later?','Who is most likely to order for the whole table?','Who is most likely to become a legend by mistake?','Who is most likely to bring a spreadsheet on holiday?','Who is most likely to befriend the bartender?','Who is most likely to be the last one to leave tonight?','Who is most likely to win a game show?','Who is most likely to get a tattoo on a whim?','Who is most likely to move to another country next year?','Who is most likely to cry from laughing tonight?','Who is most likely to lose their phone while holding it?','Who is most likely to become a millionaire and tell nobody?','Who is most likely to argue with a sat nav?','Who is most likely to eat dessert first?','Who is most likely to run a marathon without training?','Who is most likely to have a secret twin?','Who is most likely to be late to their own wedding?','Who is most likely to talk to plants?','Who is most likely to befriend a ghost?','Who is most likely to write a book about this group?'],
ab: [['Fight one horse-sized duck','Fight a hundred duck-sized horses'],['Always speak in rhyme','Always sing instead of speaking'],['Know every language','Talk to animals'],['Have a rewind button','Have a pause button'],['Never use a phone again','Never eat cheese again'],['Always be 20 minutes late','Always be two hours early'],['Have spaghetti for hair','Sweat maple syrup'],['Give a speech to 10,000 people','Sit in silence with one person for 5 hours'],['Only whisper','Only shout'],['Live in a treehouse','Live on a boat'],['Know how it all ends','Never know'],['Have theme music everywhere','Have a narrator everywhere'],['Always have wet socks','Always have a popcorn shell in your teeth'],['Only eat breakfast food','Never eat breakfast food again'],['Have a tiny elephant','Have a giant hamster'],['Speak to your past self','Speak to your future self'],['Be the funniest person in the room','Be the smartest person in the room'],['Live without music','Live without films'],['Always win arguments','Always find a parking spot'],['Fight a goose every morning','Fight a bear once'],['Have a personal chef','Have a personal driver'],['Laugh at every sad moment','Cry at every joke'],['Travel to the past','Travel to the future'],['Have fingers for toes','Have toes for fingers']],
chaos: [ // kind, text, seconds, extra
['fx','The leader slips back 3 spaces.',0,'leaderback'],
['fx','Whoever has the fewest points gets 3 more.',0,'lastup'],
['fx','Turns now go the other way round.',0,'rev'],
['fx','The turn order has been shuffled. Good luck.',0,'shuffle'],
['fx','You and {rnd} have swapped places on the board.',0,'swaprnd'],
['fx','Everyone on your team gets a point.',0,'sideup'],
['fx','Whoever has the fewest points gets a shield.',0,'lastshield'],
['auto','You are the question master until your next turn. Anyone who answers your questions sips.'],
['auto','Everyone must speak to you as if you are royalty until your next turn.'],
['auto','No first names until your next turn. Anyone who uses one sips.'],
['auto','Drinks in the other hand until your next turn. Anyone caught with the wrong hand sips.'],
['auto','No pointing until your next turn. Anyone who points sips.'],
['auto','Everyone must whisper until your next turn. Anyone too loud sips.'],
['auto','Nobody may say a number until your next turn. Anyone who does sips.'],
['auto','Everyone starts sentences with "Honestly" until your next turn. Forget it and sip.'],
['auto','Nobody may cross their arms until your next turn. Anyone who does sips.'],
['auto','Everyone says "cheers" when you do until your next turn. The last one sips.'],
['auto','Nobody may say "I" until your next turn. Anyone who does sips.'],
['auto','Whenever you touch your nose, everyone copies you until your next turn. The last one sips.'],
['auto','No laughing at your own jokes until your next turn. Anyone who does sips.'],
['auto','Everyone must smile with no teeth until your next turn. Anyone who forgets sips.'],
['auto','Nobody may say "sorry" until your next turn. Anyone who does sips.'],
['auto','Everyone must look at the person they are talking to until your next turn. Look away and sip.'],
['auto','Nobody may say your name until your next turn. Anyone who does sips.'],
['auto','Everyone hums before they speak until your next turn. Forget it and sip.'],
['auto','Nobody may put an elbow on the table until your next turn. Anyone who does sips.'],
['auto','Everyone says "thank you" after they sip until your next turn. Forget it and sip again.'],
['auto','Nobody may say "really" until your next turn. Anyone who does sips.'],
],
mission: ['Get three different people to say the word "exactly".','Get someone to explain something you already know.','Start a round of applause.','Get two people to swap seats.','Get someone to show you a photo of a pet.','Copy one person\'s posture for two minutes without them noticing.','Make someone say "wait, what?".','Get someone to sing at least four words.','Use the word "pineapple" three times in normal conversation.','Get someone to tell you their middle name.','Convince the player opposite that you have met someone famous.','Get three people to look at the ceiling.','Get someone to teach you a word in another language.','Get a high score on nothing: make someone say "well done" to you.','Start a toast that at least five people join.','Get someone to finish your sentence.','Get someone to give you a high five.','Get two people to argue about food.','Make someone repeat the same sentence twice.','Get someone to tell you their favourite word.','Get three people to nod at the same time.','Get someone to guess your age or shoe size.','Convince someone that today is a strange national holiday.','Get someone to do an impression without a card asking for it.','Get someone to say "that is a good question".','Say something in rhyme without anyone pointing it out.','Get someone to show you their lock screen.','Get a person to look up a fact on their phone for you.','Get someone to recommend you a film.','Get two people who just met to find a shared hobby.'],
};
// Every house has its own pool, so two people who land on the same house get different questions.
const V = {
'Make me laugh':['Use only sound effects.','Use only your face.','Use your worst joke.','Talk like a very serious newsreader.','Tell them about your day as if it were a tragedy.','Pretend to be their boss.','Speak only in made-up words.','Whisper everything.','Describe their drink as if you are in love with it.','Do your best animal noises.','Read out the last text you sent, dramatically.','Pretend you are a sat nav guiding them to the bathroom.','Laugh at them first and do not stop.','Give them a pep talk for opening a door.','Act like a cat that wants their drink.','Interview them as if they just won an Olympic medal.'],
'Rock paper scissors':['Pick a rival. Rock paper scissors, best of three.','Pick a rival. Rock paper scissors, but you both say what you will throw first. Lying is allowed.','Pick a rival. Rock paper scissors with your eyes closed. The table calls it.','Pick a rival. Rock paper scissors where the losing hand wins.','Pick a rival. Rock paper scissors with your other hand, best of three.','Pick a rival. Odds or evens: call one, then both show fingers on three.','Pick a rival. Both show 1 to 5 fingers. The higher number wins, but if you are only one apart, the lower wins.','Pick a rival. Bear, ninja, cowboy: bear beats ninja, ninja beats cowboy, cowboy beats bear. Full acting, sitting down.','Pick a rival. Rock paper scissors, sudden death. One round only.','Pick a rival. Rock paper scissors, first to three, as fast as you can.','Pick a rival. A coin toss. Your rival calls it.','Pick a rival. Think of a number from 1 to 20. A friend picks a secret one, and the closest wins.','Pick a rival. Rock paper scissors in slow motion.','Pick a rival. The table picks your first throw for you. Then play best of three.','Pick a rival. Guess which hand hides the coin, one try each until someone is wrong.','Pick a rival. Rock paper scissors while staring into each other\'s eyes. Look down and you lose.'],
'Impression':['Impersonate someone at the table, kindly.','Impersonate a famous singer without singing their songs.','Impersonate a cartoon character.','Impersonate a film villain.','Impersonate a teacher everyone has had.','Impersonate a famous athlete.','Impersonate a world leader from history.','Impersonate a type of person you meet at the airport.','Impersonate a superhero on their day off.','Impersonate an actor by saying one ordinary sentence.','Impersonate a kind of dog.','Impersonate a famous TV chef.','Impersonate someone at the gym.','Impersonate an app or a gadget.','Impersonate a reality show contestant.','Impersonate a character from a children\'s story.'],
'Five seconds':['things you find in a bathroom','pizza toppings','reasons to be late','animals with stripes','things that are always cold','famous Toms','excuses to leave a party','things you should not say at a wedding','board games','words that rhyme with "bar"','things you lose all the time','capital cities','things in a handbag','dance moves','sandwich fillings','things that smell great','jobs with a uniform','things you can break','fictional wizards','sports without a ball'],
'The twins':['cats or dogs? Beach or mountains? Sweet or salty?','early bird or night owl? Tea or coffee? Call or text?','summer or winter? Train or plane? Window or aisle?','pizza or burgers? Cinema or sofa? City or countryside?','book or film? Shower or bath? Spicy or mild?','past or future? Fame or money? Loud or quiet?','pancakes or waffles? Sneakers or boots? Plan or improvise?','karaoke or dancing? Rain or snow? Sunrise or sunset?','ketchup or mayo? Museum or theme park? Big party or small dinner?','invisible or able to fly? Lion or shark? Space or deep sea?','cook or order in? Taxi or walk? Chocolate or vanilla?','comedy or horror? Gold or silver? Left or right?','camping or hotel? Morning shower or evening shower? Milk or dark chocolate?','save or spend? Lead or follow? Truth or dare?','the nineties or the noughties? Drums or guitar? Cheese or dessert?'],
'Story time':['your funniest travel disaster.','the worst haircut you ever had.','a time you got completely lost.','a time you laughed when you really should not have.','the strangest job or task you were ever given.','your most dramatic encounter with an animal.','a time technology betrayed you.','the worst meal you ever cooked.','something you did as a kid that your family still brings up.','a time you were mistaken for someone else.','your worst first day of anything.','a lie that got out of hand.','the best night out that was never planned.','a time you broke something and hid it.','the most awkward wave, hug or handshake of your life.','a time you were far too confident.','a gift that went badly wrong.','the closest you have come to being famous.'],
'Two truths, one lie':['yourself','your childhood','your travels','your job or studies','your family','food you have eaten','your school days','celebrities you have met or seen','your hidden talents','your phone','your fears','things you have won','places you have slept','your first times','things you own','sports you have tried'],
'The roast':['each other\'s texting style','each other\'s taste in music','each other\'s cooking','how each of you dances','each other\'s drink order','how late each of you always is','each other\'s driving, or lack of it','each other\'s phone habits','each other\'s laugh','each other\'s holiday photos','how each of you behaves before breakfast','each other\'s sense of direction','what each of you would be like as a teacher','how each of you would last in the wild','each other\'s group chat behaviour'],
'Staring contest':['First to blink or laugh loses.','The table may tell jokes. First to laugh loses.','You both have to smile the whole time. First to blink loses.','You both have to look furious. First to laugh loses.','Both hum the same song. First to blink or laugh loses.','Raise one eyebrow each. First to drop it or laugh loses.','Take turns saying "potato" very seriously. First to laugh loses.','Both puff out your cheeks. First to laugh or let go loses.','Compliment each other the whole time. First to laugh or look away loses.','Both make a fish face. First to laugh loses.','Nod slowly in time together. First to laugh or stop loses.','Take turns naming vegetables in a very dramatic voice. First to laugh loses.','Nobody else may talk. First to blink, laugh or look away loses.','Pretend you are cowboys at high noon. First to blink or laugh loses.'],
'Hot seat':['last thing you googled? Worst habit? Dream dinner guest?','favourite smell? Biggest pet peeve? Song for your entrance?','most used emoji? Last lie you told? Food you could eat daily?','best purchase under 20 dollars? Celebrity best friend? Hidden fear?','worst fashion phase? Best holiday? Last time you cried?','first concert? Most overrated city? Superpower for one day?','nickname you hated? Best advice you got? Guilty pleasure show?','what would you save from a fire? Worst gift you got? Best gift you gave?','your karaoke song? A word you always misspell? Your perfect Sunday?','last photo you took? A skill you fake? A food you pretend to like?','first best friend? Weirdest dream? Best thing about this year?','what would you do with a free year? Worst job? Best friend\'s best quality?','what do you collect? What do you always forget? What are you proud of?','a rule you always break? A smell you hate? A place you would move to?','your villain name? Your last impulse buy? Your oldest piece of clothing?','what makes you laugh every time? What bores you? What would your talk show be called?'],
'Alphabet battle':['animals','foods','first names','cities','brands','film titles','jobs','things in a house','countries or places','songs or bands','things you can wear','things in a supermarket','fictional characters','words for a bad holiday','things you find outdoors'],
'Compliment roulette':['one genuine compliment.','something they do better than you.','a compliment in the style of a poem.','the award they deserve, and why.','something you noticed about them tonight.','a compliment, but whispered like a secret.','what they would be famous for.','a compliment as a sports commentator.','which film hero they remind you of, and why.','a compliment that uses the word "volcano".','one thing you would trust them with.','a five-star review of them as a friend.','what their superpower is.','a compliment in a royal voice.','the best thing about sitting at a table with them.'],
'Movie master':['a movie','a superhero movie','an animated movie','a romantic movie','a horror movie','a movie from before you were born','a TV series','a movie everyone here has seen','a movie you hate','a famous book','a video game','a fairy tale','a movie using only five words','a movie from the villain\'s point of view','a movie as if it were a boring work meeting','a TV show for kids'],
'Lightning round':['cocktails and drinks','things you say to a dog','reasons to call in sick','car brands','things that are yellow','ice cream flavours','famous couples','words for being tired','things in this room','dances','bad names for a boat','breakfast foods','Disney characters','things you do on a plane','football teams or players','musical instruments','things that make noise at night','kinds of cheese'],
'Silent charades':['a movie of your choice','making a cocktail with far too much confidence','a penguin at a job interview','losing a sock in the washing machine','an astronaut eating soup','assembling flat-pack furniture','a DJ whose music stopped','a dentist who is scared of teeth','trying to open a jar','a cat seeing a cucumber','taking a selfie on a roller coaster','a spider on your steering wheel','a waiter carrying too much','walking a dog that is stronger than you','parallel parking with people watching','eating something that is much too hot','a magician whose trick fails'],
'Memory master':['name three things you learned about other players tonight.','name five people at this table and what they are drinking.','close your eyes. What is the player on your left wearing?','name the last four houses anyone landed on.','name the drink characters of four other players.','repeat a joke or story someone told tonight, in ten seconds.','name everyone on your team without looking.','who are the last three people who had a turn?','say who arrived first and who arrived last tonight.','close your eyes and point at four people as the table calls their names.','name three rules or cards that made people sip tonight.','say the names of the four people nearest to you, backwards order.','what was the last question somebody else got?','name three players whose job or studies you know.'],
'Final cheers':['friendship','the person who came the farthest tonight','the bad idea that turned out well','the bar staff','someone who could not be here','everyone who is working tomorrow','the best thing that happened this year','bad dancing','good neighbours at this table','whoever is losing right now','the next adventure','old friends and new ones','the group chat','the designated drivers and water drinkers','being exactly this age'],
'Rule maker':['Drink with your little finger out.','Say "cheers" before every sentence.','No saying "yes" or "no".','Bow before you roll.','Nobody says the word "drink".','Talk about yourself by name.','Clap when anyone scores.','Toast a new country with every sip.','Phones face down unless it is your turn.','Everyone calls each other "captain".','Answer questions with a question.','Sing the last word of every sentence.','Point with your elbow only.','Thank your glass after every sip.'],
'Forbidden word':['Try a name.','Try a drink.','Try a filler word, like "like".','Try "sorry".','Try a number.','Try a word you heard in the last minute.','Try "what".','Try "okay".','Try a colour.','Try something everybody is holding.','Try "me".','Try "turn".','Try "no".','Try the name of this bar.','Try "yes".','Try "you".','Try "phone".','Try "drink".','Try "really".','Try the name of the player opposite.','Try a food.'],
};
const CARDS = Object.values(V).reduce((n,a)=>n+a.length,0)+D.wild.length+D.truth.length+D.duel.length+D.group.length+D.star.length+D.most.length+D.ab.length+D.chaos.length+D.mission.length;
const TEAMS = ['Lemon','Cherry','Mint','Berry']; // the game deals people into teams
const MAX = 16, LIMIT = 20; // seats by default, and the most an admin can set
const seats = s => s.max||MAX;
const clone = o => JSON.parse(JSON.stringify(o));
const fresh = () => ({phase:'lobby',mins:60,star:null,host:null,players:{},votes:{}});
const ids = s => Object.keys(s.players).sort((a,b)=>s.players[a].at-s.players[b].at||(a<b?-1:1));
const host = s => s.host&&s.players[s.host]?s.host:ids(s)[0];
const nm = (s,p) => s.players[p]?s.players[p].name:'Someone';
const ranked = s => ids(s).sort((a,b)=>(s.pts[b]||0)-(s.pts[a]||0));

// Everyone gets one turn per round, even when a card reverses or shuffles the order.
// Games that began before this rule: whoever has moved has had a turn.
const hadOf = s => { if(s.had) return s.had; const h={}; s.order.forEach(p=>{ if(s.trav[p]) h[p]=1 }); return s.order.every(p=>h[p])?{}:h; };
function upNext(s){ // where the turn goes after the current player, and who has then had a turn this round
  const n=s.order.length, had={...hadOf(s),[s.order[s.cur]]:1}; if(s.last&&!s.last.counted) had[s.last.by]=1; // a turn finished by a phone still on the older version
  const at=k=>((s.cur+s.dir*k)%n+n)%n;
  for(let k=1;k<n;k++) if(!had[s.order[at(k)]]) return {i:at(k),had};
  return {i:at(1),had:{}};
}
function sync(s,start){ // take in late arrivals (on the first house, with 0 points), drop people who left
  for(const p of ids(s)) if(!(p in s.pos)){ const n=[0,0,0,0]; for(const q in s.team) if(s.players[q]) n[s.team[q]]++; s.team[p]=n.indexOf(Math.min(...n)); s.pos[p]=start?s.team[p]*10:0; s.trav[p]=0; s.pts[p]=0; s.order.push(p); }
  s.rules=s.rules.filter(r=>s.players[r.by]);
  if(s.card&&s.card.opp&&!s.players[s.card.opp]) s.card.opp=null;
  if(s.order.some(p=>!s.players[p])){
    const cur=s.order[s.cur]; let i=s.cur;
    while(i<s.order.length&&!s.players[s.order[i]]) i++;
    const keep=s.order[i]; s.order=s.order.filter(p=>s.players[p]);
    s.cur=keep?s.order.indexOf(keep):0;
    if(cur&&!s.players[cur]&&s.order.length){ const had=hadOf(s),n=s.order.length; for(let k=0;k<n;k++){ const j=((s.cur+s.dir*k)%n+n)%n; if(!had[s.order[j]]){ s.cur=j; break } } }
    if(cur&&!s.players[cur]&&s.phase==='card'){ s.phase='roll'; s.card=null; }
  }
}
// What every phone shows: the stored game with leavers taken out and late arrivals put in, the same way everywhere.
function tidy(s0){ if(!s0.order) return s0; const s=clone(s0); sync(s); if(!s.order.length&&s.phase!=='over') s.phase='lobby'; return s; }
function draw(s,deck,n,rand){
  s.seen=s.seen||{}; let u=s.seen[deck]||[];
  if(u.length>=n) u=[];
  const free=[...Array(n).keys()].filter(i=>!u.includes(i)), i=free[Math.floor(rand()*free.length)];
  s.seen[deck]=[...u,i]; return i;
}
function other(s,p,rand){ const o=ids(s).filter(x=>x!==p); return o.length?o[Math.floor(rand()*o.length)]:p; }
function open(s,p,rand){
  const i=s.pos[p], h=H[i]; let c={house:i,title:h[0],cat:h[1],kind:h[2],text:h[3],secs:h[4]||0,x:h[5]||null};
  if(c.kind==='deck'){
    let k=c.x; c.x=null; if(k==='wild'&&rand()<.4) k='group'; // more whole-table cards, so 15 people are not left waiting
    if(k==='most'){ c.kind='most'; c.text=D.most[draw(s,k,D.most.length,rand)]; }
    else if(k==='ab'){ const q=D.ab[draw(s,k,D.ab.length,rand)]; c.kind='ab'; c.a=q[0]; c.b=q[1]; c.text='Would you rather…'; }
    else if(k==='group'){ const all=s.star&&s.players[s.star]?D.group.concat(D.star):D.group; const q=all[draw(s,k,all.length,rand)]; c.kind=q[0]; c.text=q[1]; c.secs=q[2]||0; c.cat='g'; c.title=q[0]==='side'?'Team battle':'Whole table'; }
    else if(k==='chaos'){ const q=D.chaos[draw(s,k,D.chaos.length,rand)]; c.kind=q[0]; c.text=q[1]; c.x=q[3]||null; }
    else { const q=D[k][draw(s,k,D[k].length,rand)]; c.kind=k==='duel'?'duel':'do'; c.text=q[0]; c.secs=q[1]; }
  }
  if(V[h[0]]) c.text=c.text.replace('{v}',V[h[0]][draw(s,'h:'+h[0],V[h[0]].length,rand)]);
  if(c.x==='mystery'){
    const q=[['shield','A shield. Use it to dodge one card later.'],['plus3','3 points, just like that.'],['again','Roll again!'],['give','Hand out 2 sips to anyone you like.'],['fwd3','Jump 3 spaces.']][Math.floor(rand()*5)];
    c.x=q[0]; c.text=q[1];
  }
  const r=other(s,p,rand); c.rnd=r;
  c.text=c.text.replace(/\{rnd\}/g,nm(s,r)).replace(/\{n\}/g,ids(s).length).replace(/\{star\}/g,nm(s,s.star));
  if(c.kind==='mission') s.missions[p]=D.mission[draw(s,'mission',D.mission.length,rand)];
  s.card=c; s.phase='card';
}
function go(s,p,n){
  const a=s.trav[p]; s.trav[p]+=n; s.pos[p]=((s.pos[p]+n)%40+40)%40;
  if(n>0&&Math.floor(s.trav[p]/40)>Math.floor(a/40)){ s.pts[p]+=3; return true; }
}
function finish(s,p,lines,sip,now,again){
  s.done=(s.done||0)+1; const nx=upNext(s);
  if(s.done%12===0) lines.push('Water round! Everyone has some water.');
  s.last={id:s.turn,by:p,title:s.card?s.card.title:'',cat:s.card?s.card.cat:'r',lines,sip:[...new Set(sip)].filter(x=>s.players[x]),counted:1};
  s.card=null; s.phase='roll'; s.turn++; s.votes={};
  if(!again){ s.cur=nx.i; s.had=nx.had; }
  const q=s.order[s.cur]; s.rules=s.rules.filter(r=>r.sticky||r.by!==q||again);
  if(s.ends&&now>=s.ends) s.phase='over';
}
const list = (s,a) => { const n=a.map(p=>nm(s,p)); return n.length<2?n.join(''):n.slice(0,-1).join(', ')+' and '+n[n.length-1]; };

function apply(s0,a,me,rand,now){
  const s=clone(s0), t=a.type, isHost=!!s.local||(s.ah?a.admin===true:me===host(s)), cur=s.order&&s.order[s.cur], mine=me===cur||!!s.local||(s.cover===s.turn&&isHost), c=s.card;
  if(t==='join'){
    const name=String(a.name||'').trim().slice(0,14); if(!name) return null;
    if(!s.players[me]&&ids(s).length>=seats(s)) return null;
    s.players[me]={name,ch:(a.ch|0)&15,at:s.players[me]?s.players[me].at:now,v:2}; return s;
  }
  if(t==='vote'){ if(!c||!s.players[me]) return null; s.votes[me]={turn:s.turn,v:a.v}; return s; }
  if(t==='max'){ const n=a.n|0; if(!isHost||n<2||n>LIMIT||n<ids(s).length) return null; s.max=n; return s; }
  if(t==='host'){ if(s.ah||!s.players[me]) return null; s.host=me; return s; }
  if(t==='remove'){ if(!isHost) return null; delete s.players[a.pid]; if(s.star===a.pid) s.star=null; if(s.order) sync(s); if(s.order&&!s.order.length) return Object.assign(fresh(),{local:s.local,ah:s.ah,max:s.max}); return s; }
  if(t==='star'){ if(!isHost) return null; s.star=s.star===a.pid?null:a.pid; return s; }
  if(t==='mins'){ if(!isHost) return null; s.mins=a.mins|0; return s; }
  if(t==='lobby'){ if(!isHost) return null; const f=fresh(); return Object.assign(f,{seen:s.seen||{},players:s.players,mins:s.mins,star:s.star,host:s.host,local:s.local,ah:s.ah,max:s.max}); }
  if(t==='start'){
    if(!isHost||ids(s).length<2||s.phase==='roll'||s.phase==='card') return null;
    Object.assign(s,{phase:'roll',team:{},pos:{},trav:{},pts:{},order:[],had:{},cur:0,dir:1,turn:now,done:0,rules:[],missions:{},shield:{},seen:s.seen||{},card:null,last:null,move:null,votes:{},ends:s.mins?now+s.mins*6e4:0});
    sync(s,true); // people join the teams in turn, so the turn order already alternates between teams
    return s;
  }
  if(!s.order) return null;
  sync(s);
  if(t==='end'){ if(!isHost) return null; s.phase='over'; s.card=null; return s; }
  if(t==='pass'){ if(a.turn!=null&&a.turn!==s.turn) return null; if(s.phase==='over'||!s.players[me]&&!isHost) return null; if(a.auto){ s.away=s.away||{}; s.away[cur]=1; } finish(s,cur,[nm(s,cur)+(a.auto?' is disconnected':' is away')+', so we skip this turn. No penalty.'],[],now); return s; }
  if(t==='cover'){ if(!isHost||s.phase==='over') return null; s.cover=s.turn; return s; }
  if(!mine||s.phase==='over') return null;
  if(t==='claim'){ if(!s.missions[cur]) return null; s.pts[cur]+=3; delete s.missions[cur]; s.said={id:(s.said?s.said.id:0)+1,text:nm(s,cur)+' finished a secret mission. 3 points!'}; return s; }
  if(t==='roll'){
    if(s.phase!=='roll') return null; if(s.away&&s.cover!==s.turn) delete s.away[cur];
    const d=[1+Math.floor(rand()*6),1+Math.floor(rand()*6)], from=s.pos[cur], lap=go(s,cur,d[0]+d[1]);
    s.move={id:s.turn,pid:cur,from,n:d[0]+d[1],dice:d,lap:!!lap}; s.votes={}; open(s,cur,rand); return s;
  }
  if(s.phase!=='card') return null;
  const me2=cur, N=nm(s,cur);
  if(t==='timer'){ c.timer=(c.timer||0)+1; return s; }
  if(t==='skip'){
    if(c.kind==='fx'||c.kind==='auto') return null;
    if(a.how==='shield'){ if(!s.shield[cur]) return null; s.shield[cur]--; finish(s,cur,[N+' used a shield.'],[],now); }
    else finish(s,cur,[N+' did not do it. 1 sip.'],[cur],now);
    return s;
  }
  if(t==='opp'){ if(c.kind!=='duel') return null; if(!a.pid){ c.opp=null; return s; } if(!s.players[a.pid]||a.pid===cur) return null; c.opp=a.pid; return s; }
  if(t==='win'){
    if(c.kind!=='duel'||!c.opp||(a.pid!==cur&&a.pid!==c.opp)) return null;
    const lose=a.pid===cur?c.opp:cur; s.pts[a.pid]+=2; if(c.x==='fwd2') go(s,a.pid,2);
    finish(s,cur,[nm(s,a.pid)+' wins! 2 points.',nm(s,lose)+' sips.'],[lose],now); return s;
  }
  if(t==='side'){
    if(c.kind!=='side') return null; const win=ids(s).filter(p=>s.team[p]===a.side); if(!win.length) return null;
    win.forEach(p=>s.pts[p]++); finish(s,cur,['Team '+TEAMS[a.side]+' wins! A point each.','Everyone else sips.'],ids(s).filter(p=>s.team[p]!==a.side),now); return s;
  }
  if(t==='rule'){
    const x=String(a.text||'').trim().slice(0,80); if(c.kind!=='rule'||!x) return null;
    const st=c.x==='sticky'; if(st) s.rules=s.rules.filter(r=>!r.sticky);
    const text=st?x:'Nobody says "'+x+'"'; s.rules.push({by:cur,text,sticky:st}); s.pts[cur]++; finish(s,cur,['New rule: '+text],[],now); return s;
  }
  if(t==='pick'){
    if(!s.players[a.pid]) return null;
    if(c.kind==='most'&&s.local){ finish(s,cur,[nm(s,a.pid)+' it is. Sip!'],[a.pid],now); return s; }
    if(a.pid===cur) return null;
    if(c.kind==='pick'){ const text=N+' and '+nm(s,a.pid)+' sip together'; s.rules.push({by:cur,text}); s.pts[cur]++; s.pts[a.pid]++; finish(s,cur,[text+'.','A point each.'],[],now); return s; }
    if(c.kind==='swap'){ const p=s.pos[cur]; s.pos[cur]=s.pos[a.pid]; s.pos[a.pid]=p; finish(s,cur,[N+' and '+nm(s,a.pid)+' swapped places.'],[],now); return s; }
    return null;
  }
  if(t==='reveal'){
    const v=Object.entries(s.votes).filter(([p,x])=>x.turn===s.turn&&s.players[p]);
    if(c.kind==='most'){
      const n={}; v.forEach(([,x])=>{ if(s.players[x.v]) n[x.v]=(n[x.v]||0)+1; }); const top=Math.max(0,...Object.values(n));
      if(!top) return null; const w=Object.keys(n).filter(p=>n[p]===top);
      finish(s,cur,[list(s,w)+(w.length>1?' tie with ':' wins with ')+top+(top>1?' votes':' vote')+'. Sip!'],w,now); return s;
    }
    if(c.kind==='ab'){
      const A=v.filter(([,x])=>x.v==='a').map(x=>x[0]),B=v.filter(([,x])=>x.v==='b').map(x=>x[0]);
      if(s.local){ finish(s,cur,['The minority sips.'],[],now); return s; }
      if(!v.length) return null;
      const L=A.length===B.length?[]:A.length<B.length?A:B;
      finish(s,cur,[c.a+': '+A.length,c.b+': '+B.length,L.length?'The minority sips: '+list(s,L)+'.':A.length===B.length?'A perfect tie. Nobody sips.':'All agreed. Nobody sips.'],L,now); return s;
    }
    if(c.kind==='never'){
      const Y=v.filter(([,x])=>x.v==='a').map(x=>x[0]); if(!s.local&&!v.length) return null;
      finish(s,cur,[s.local?'Everyone who has, sips.':Y.length?list(s,Y)+(Y.length>1?' have.':' has.')+' Sip!':'Nobody has. Very suspicious.'],Y,now); return s;
    }
    if(c.kind==='guess'){
      const d=[1+Math.floor(rand()*6),1+Math.floor(rand()*6)],hi=d[0]+d[1]>=7,ok=v.filter(([,x])=>(x.v==='a')===hi).map(x=>x[0]),no=v.filter(([,x])=>(x.v==='a')!==hi).map(x=>x[0]);
      if(!s.local&&!v.length) return null; ok.forEach(p=>s.pts[p]++);
      finish(s,cur,['The dice say '+(d[0]+d[1])+'.',s.local?'Wrong guesses sip.':(ok.length?list(s,ok)+' got it, a point each.':'Nobody got it.')],no,now); return s;
    }
    return null;
  }
  if(t==='done'){
    if(c.kind==='do'){ s.pts[cur]+=2; finish(s,cur,[N+' did it! 2 points.'],[],now); return s; }
    if(c.kind==='mission'){ finish(s,cur,[N+' has a secret mission. Watch out.'],[],now); return s; }
    if(c.kind==='auto'){ s.rules.push({by:cur,text:c.text.replace(/^You are/,N+' is').replace(/to you as if you are/,'to '+N+' as').replace(/your questions/,'their questions').replace(/ until your next turn/,'').replace(/\.$/,'')}); finish(s,cur,[c.text.replace(/\byour next turn\b/,N+"'s next turn").replace(/^You are/,N+' is').replace(/to you as if you are/,'to '+N+' as').replace(/your questions/,'their questions')],[],now); return s; }
    if(c.kind==='fx'){
      const r=ranked(s),x=c.x,L=[]; let again=false,sip=[];
      const low=r[r.length-1];
      if(x==='plus1all'){ ids(s).forEach(p=>s.pts[p]++); L.push('Cheers! A point for everyone.'); }
      if(x==='plus1'){ s.pts[cur]++; L.push('Water for everyone, a point for '+N+'.'); }
      if(x==='plus3'){ s.pts[cur]+=3; L.push(N+' gets 3 points.'); }
      if(x==='shield'){ s.shield[cur]=(s.shield[cur]||0)+1; L.push(N+' has a shield.'); }
      if(x==='again'){ again=true; L.push(N+' rolls again.'); }
      if(x==='give') L.push(N+' hands out 2 sips.');
      if(x==='fwd3'){ go(s,cur,3); L.push(N+' jumps 3 spaces.'); }
      if(x==='rev'){ s.dir*=-1; L.push('Turns now go the other way.'); }
      if(x==='leaderback'){ go(s,r[0],-3); L.push(nm(s,r[0])+' slips back 3 spaces.'); }
      if(x==='lastup'){ s.pts[low]+=3; L.push(nm(s,low)+' gets 3 points.'); }
      if(x==='lastshield'){ s.shield[low]=(s.shield[low]||0)+1; L.push(nm(s,low)+' gets a shield.'); }
      if(x==='shuffle'){ const o=s.order.filter(p=>p!==cur); for(let i=o.length-1;i>0;i--){ const j=Math.floor(rand()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; } s.order=[cur,...o]; s.cur=0; L.push('New turn order!'); }
      if(x==='swaprnd'&&s.players[c.rnd]){ const p=s.pos[cur]; s.pos[cur]=s.pos[c.rnd]; s.pos[c.rnd]=p; L.push(N+' and '+nm(s,c.rnd)+' swapped places.'); }
      if(x==='sideup'){ ids(s).filter(p=>s.team[p]===s.team[cur]).forEach(p=>s.pts[p]++); L.push('A point for everyone on team '+TEAMS[s.team[cur]]+'.'); }
      finish(s,cur,L,sip,now,again); return s;
    }
  }
  return null;
}
const api={upNext,H,D,V,CARDS,TEAMS,MAX,LIMIT,seats,fresh,ids,host,ranked,tidy,apply,clone};
if(typeof module!=='undefined') module.exports=api; else root.G=api;
})(typeof window!=='undefined'?window:globalThis);
