/* Atomic Habits, retold. The PDF in the folder is only a few pages of promo text,
   so these are from general knowledge of the book, with numbers given as "about". */

PICS["a-bike"] = `<circle cx="82" cy="160" r="54" fill="none" stroke="var(--ink)" stroke-width="13"/><circle cx="238" cy="160" r="54" fill="none" stroke="var(--ink)" stroke-width="13"/><path d="M82 160l54-82h76l26 82M136 78l20 82H82M156 160l56-82M124 62h30M212 78l-8-28h30" fill="none" stroke="var(--pop)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
ep("a-bike", "atomic", "discipline", "Ch. 1", "So bad they couldn't buy bikes",
  "A bike maker refused to sell to Britain's team. Five years later it owned the Olympics.", [
  say(`As Clear tells it, British cycling has won *one* Olympic gold since 1908. In 110 years no British rider has won the Tour de France. They're so mediocre that a top bike maker won't sell to them, in case other teams see.`, big("1", "Olympic gold in nearly a century")),
  say(`In 2003 they hire Dave Brailsford. He doesn't promise a great new plan. He wants to break riding a bike into every piece you can think of, and make each one *1% better*.`, flow("Redesign the seats", "Rub alcohol on the tires for grip", "Test fabrics in a wind tunnel")),
  ask("Obvious stuff first. Which of these did they also do?", ["Painted the inside of the truck white", "Banned coffee", "Rode at night"], 0,
    "To spot specks of dust that could get into the tuned bikes. They also tested pillows, massage gels, and how riders wash their hands."),
  say(`Five years later in Beijing they win about *60% of the road and track golds* on offer. In 2012 a Briton wins the Tour de France, and British riders keep winning it for most of the next six years.`, bars([["Before, by Clear's count", 1, "1 gold"], ["2008 alone", 8, "8 golds", 1]], "Olympic cycling golds")),
  say(`The math people quote: 1% better each day for a year is about *37 times* better. The useful half is the shape. For a long time it looks like nothing's happening, and that flat stretch is *where everybody quits*.`, curve([["1% better daily", [1, 1.6, 2.5, 6.1, 15, 37], 1], ["1% worse daily", [1, 0.8, 0.5, 0.2, 0.1, 0.03]]], "day 1", "day 365")),
  how("Run your own Brailsford", ["*Pick one thing:* sleep, a class, the gym, small talk.", "*List ten pieces of it,* including silly ones. For sleep: pillow, light, phone, last coffee.", "*Fix the cheapest one* this week.", "*Fix another next week.* Don't judge results for eight weeks."]),
  real(`The full story is messier. Chris Boardman (1992) and Jason Queally (2000) both won golds before Brailsford, so \"one since 1908\" is off. The team also got a huge boost in *lottery funding* around then and later faced hard questions over medical exemptions. And nobody gets 1% better every day forever. Use the idea for small fixes, not as a formula.`),
  dare("Ten tiny fixes", "Write ten small things that affect one goal. Do the easiest one before you sleep tonight."),
  ], [["What was Brailsford's method?", "Break the sport into every small piece and improve each by about 1%, even pillows and truck paint."],
      ["Why do people quit small improvements?", "Results stay nearly flat for a long time before they show."]]);

PICS["a-photo"] = `<path d="M36 74h60l18-30h92l18 30h60v136H36z" fill="var(--ink)"/><circle cx="160" cy="138" r="48" fill="var(--bg)"/><circle cx="160" cy="138" r="30" fill="var(--pop)"/><circle cx="252" cy="98" r="10" fill="var(--pop)"/>`;
ep("a-photo", "atomic", "discipline", "Ch. 11", "The class that made bad photos on purpose",
  "Half were graded on how many. Half on how good. One half took all the best shots.", [
  say(`First day of a photography course in Florida. Professor Jerry Uelsmann splits the room. The left side gets graded on *quantity*: 100 photos is an A, 90 is a B. The right side on *quality*: hand in one photo all term, but it has to be nearly perfect.`, cols(["Quantity group", "100 photos = A", "90 photos = B"], ["Quality group", "1 photo", "Must be excellent"])),
  ask("At the end of term, who made the best pictures?", ["The quality group", "The quantity group", "About even"], 1,
    "All the best ones came from the people being graded on volume."),
  say(`They'd spent the term shooting, messing up the light, trying it in the darkroom, and trying again. The other group spent it *discussing what a perfect photo would be*. At the end they had theories and one average picture.`, flow("Shoot", "See what's wrong", "Shoot again", "× 100")),
  say(`Clear's name for this is *motion versus action*. Motion feels like progress: researching, planning, buying the gear. Action makes something that can be judged. Motion is comfy because *you can't fail at it*.`, cols(["Motion", "Watching gym videos", "Outlining the essay", "Saving date ideas"], ["Action", "Ten pushups", "One ugly paragraph", "Texting the person"])),
  say(`So here's the real question to ask about a habit. It's not \"how many days does it take?\" It's *\"how many times have I done it?\"* Thirty reps in a week beat thirty days of meaning to.`, big("100", "ugly reps, then worry about quality")),
  how("Set a volume goal", ["*Choose a rep you can finish in under an hour:* a page, a cold email, a conversation, a sketch.", "*Set a number, not a standard.* Twenty in thirty days.", "*Publish or show each one* to somebody, even one friend.", "*After every fifth,* look back and fix one thing."]),
  real(`It's a story, not an experiment. It first spread as a tale about *pottery* in the book Art & Fear, and the authors said they'd changed it from Uelsmann's photo class. Volume also needs feedback: a hundred identical bad photos teach you nothing. Look at each one.`),
  dare("Start a set of twenty", "Pick a rep and do number one today, badly. Write \"1/20\" somewhere you'll see it."),
  ], [["Which group took the best photos, and why?", "The quantity group. They got a hundred rounds of doing it and seeing what was wrong."],
      ["What's the difference between motion and action?", "Motion is preparing and can't fail. Action produces something that can be judged."]]);

PICS["a-when"] = `<rect x="42" y="38" width="236" height="178" rx="8" fill="var(--ink)"/><path d="M96 20v38M224 20v38" stroke="var(--pop)" stroke-width="16" stroke-linecap="round"/><path d="M66 78h188v114H66z" fill="var(--bg)"/><path d="M112 134l34 32 62-66" fill="none" stroke="var(--pop)" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`;
ep("a-when", "atomic", "discipline", "Ch. 5", "One sentence turned 38% into 91%",
  "Motivation didn't help people exercise. A fill-in-the-blank did.", [
  say(`British researchers take *248 people* and try to get them exercising. Group one just tracks their workouts. Group two also gets a motivating talk about heart disease. Group three gets the talk plus one extra thing.`, flow("Track it", "Track it + get motivated", "Track it + get motivated + one sentence")),
  say(`Two weeks later, about *35%* of the first group had exercised at least once a week. With the scary talk added: *38%*. All that motivation bought almost nothing.`, bars([["Just track", 35, "35%"], ["Motivated", 38, "38%"], ["+ one sentence", 91, "?", 1]])),
  ask("How many in the third group exercised?", ["About 45%", "About 60%", "About 91%"], 2,
    "They'd filled in a sentence saying exactly when and where they'd do it."),
  say(`The sentence: *\"During the next week, I will exercise on [day] at [time] in [place].\"* Most people think they lack motivation. Often what they lack is *a decision about when*. Without one you have to decide again every day, tired.`, chat(["you", "I should work out more."], ["them", "When?"], ["you", "..."])),
  say(`You can use something you already do as the clock. Clear calls it stacking: *after I [do this], I will [do that]*. After I pour my coffee, I'll open my notes. The old habit remembers for you.`, flow("After I sit down on the bus", "I open this app", "Instead of Instagram")),
  how("Write yours", ["*Use the blanks:* I will ___ at ___ in ___.", "*Pick a trigger that already happens daily:* alarm, shower, lecture ending, bed.", "*Make the first move tiny:* shoes on, book open.", "*Add a plan B.* \"If it rains, I'll do ten minutes in my room.\""]),
  real(`The study is real (Milne, Orbell and Sheeran, 2002), but it ran two weeks and counted *one* session a week. Looking across many studies, the effect of when-and-where plans is solid and more modest than 91%. And they only help if you really want to do the thing.`),
  dare("Give the scroll a replacement", "Write: \"When I reach for Instagram in ___, I'll open ___ instead.\" Put this app where Instagram's icon is now."),
  ], [["In the exercise study, what lifted people from about 38% to 91%?", "Writing down exactly when and where they would exercise."],
      ["Fix this plan: \"I'll read more.\"", "Add a trigger and place. \"After I get into bed, I'll read one page before I touch my phone.\""]]);

PICS["a-soda"] = `<path d="M72 60h72l-8 160H80z" fill="var(--pop)"/><path d="M108 60V20h30" fill="none" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/><path d="M196 88h64v132h-64z" fill="var(--ink)"/><path d="M212 88V58h32v30" fill="var(--ink)"/><path d="M196 130h64v40h-64z" fill="var(--bg)"/><path d="M60 60h96" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/>`;
ep("a-soda", "atomic", "discipline", "Ch. 6", "The cafeteria that changed people without telling them",
  "No signs, no lectures, no bans. They moved some water.", [
  say(`A Boston hospital doctor, Anne Thorndike, thinks she can fix how thousands of people eat *without saying a word to them*. In the cafeteria, soda sits in the fridges by the registers. Her team adds water to those, and puts baskets of bottled water near the food.`, flow("Soda stays", "Water goes everywhere you look", "Nobody's told")),
  ask("Three months later, what happened to soda sales?", ["No change", "Down about 11%", "Down about 50%"], 1,
    "And bottled water went up about 26%. Nobody had been asked to choose anything."),
  say(`Ask those people why they picked water and they'd give you reasons. The true one was *it was there*. We explain our choices as character, and a lot of them are just layout.`, bars([["Water", 25.8, "+26%", 1], ["Soda", 11.4, "−11%"]], "change in sales after three months")),
  say(`Now look at your phone. Instagram is on the home screen, logged in, one thumb away, and it buzzes at you. Your book is in a bag under a jacket. *That's a cafeteria*, and somebody else arranged it.`, cols(["Set up for scrolling", "Home screen", "Logged in", "Notifications on", "Phone by the bed"], ["Set up for you", "App deleted or logged out", "Book on the pillow", "Charger in the kitchen"])),
  say(`People who look disciplined usually aren't resisting harder. Studies that buzz people through the day find the ones with good self-control *run into fewer temptations*. They sorted the cafeteria in advance.`, flow("Change the room once", "Skip a hundred arguments with yourself")),
  how("Rearrange tonight", ["*Log out of Instagram* and delete the app. Use it in a browser, with the password somewhere annoying.", "*Put this app* in the empty spot.", "*Charge the phone* out of reach of your bed. Buy a $10 alarm clock.", "*Put the thing you want to do* where your hand already goes."]),
  real(`The cafeteria study was a *before-and-after* at one hospital, so other things could have moved sales a bit. But the general finding, that convenience changes behavior, turns up in study after study. It's weaker for real addictions, which need more than furniture.`),
  dare("Move two things", "Make one bad habit three steps further away and one good one impossible to miss. Takes five minutes. Do it now."),
  ], [["How did the hospital get people to drink less soda?", "It put water everywhere people already looked. Nobody was told anything."],
      ["What do people with good self-control do differently?", "They set things up so they meet fewer temptations."]]);

PICS["a-home"] = `<path d="M40 118L160 22l120 96z" fill="var(--ink)"/><path d="M66 118h188v104H66z" fill="var(--ink)"/><path d="M134 146h52v76h-52z" fill="var(--pop)"/><circle cx="174" cy="186" r="6" fill="var(--ink)"/>`;
ep("a-home", "atomic", "discipline", "Ch. 7", "The heroin addicts who just stopped",
  "One in five soldiers was hooked. The government panicked. Then they flew home.", [
  say(`Vietnam, 1971. Two US congressmen come back with awful news about American soldiers. Follow-up research finds about *35%* have tried heroin and as many as *20%* are addicted.`, bars([["Tried heroin", 35, "35%"], ["Addicted", 20, "20%", 1]])),
  say(`Back home, the normal picture for heroin treatment is bleak. Around *nine in ten* people leave a clinic and end up using again. Everyone's bracing for tens of thousands of veterans to come home addicted.`, big("9 in 10", "usually relapse after treatment at home")),
  ask("Researcher Lee Robins tracks the addicted soldiers after they return. How many are hooked again within a year?", ["About 60%", "About 30%", "About 5%"], 2,
    "Only about 12% relapsed at any point within three years. It broke what people believed about addiction."),
  say(`In Vietnam, *everything pushed them toward it*: cheap heroin, friends using, boredom, fear. Then one flight removed all of it at once. Somebody who gets clean in a clinic goes home to the same street, same friends, same corner.`, cols(["Soldier goes home", "New place", "New people", "Old cues gone"], ["Patient goes home", "Same street", "Same friends", "Every cue still there"])),
  say(`Scrolling isn't heroin, but cues work the same way. The bed, the toilet, the bus, the moment a conversation goes quiet. You don't want Instagram. You're *sitting where you always want Instagram*.`, flow("Same spot", "Same feeling", "Thumb moves on its own")),
  how("Break the cue", ["*Catch it three times today.* Each time you open it, note: where, what time, what feeling.", "*Find the repeat.* It's usually one or two spots.", "*Change that spot:* study somewhere phone-free, different seat, charger elsewhere.", "*Use fresh starts.* A new semester, room, or job is your free flight home."]),
  real(`This is a *real, careful study*, and it surprised everyone. But many of those men weren't typical addicts, heroin was harder to find at home, and the Army tested them before they could fly. Environment isn't everything. Anyone struggling with addiction needs real support, not a new chair.`),
  dare("Find your two spots", "Track your next five scrolls: where you were and what you felt. Then change one of those spots."),
  ], [["About how many addicted soldiers were hooked again a year after coming home?", "About 5%, when around 90% relapse was normal. Coming home removed every cue at once."],
      ["You always scroll in the same chair. What does the Vietnam study suggest?", "Change the place. The cue is doing much of the wanting."]]);

PICS["a-clips"] = `<path d="M40 70h92v146H40zM188 70h92v146h-92z" fill="none" stroke="var(--ink)" stroke-width="12"/><g fill="none" stroke="var(--pop)" stroke-width="8" stroke-linecap="round"><path d="M206 190v-38c0-14 20-14 20 0v30M240 200v-38c0-14 20-14 20 0v30M220 134v-32c0-14 20-14 20 0v26"/><path d="M66 198v-30c0-14 20-14 20 0v22"/></g><path d="M120 40c24-20 56-20 80 0m-4-18l6 20-20 4" fill="none" stroke="var(--pop)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
ep("a-clips", "atomic", "discipline", "Ch. 16", "Two jars and 120 paper clips",
  "A 23-year-old rookie beat the bank's veterans with office supplies.", [
  say(`1993, a small town in Canada. Trent Dyrsmid is 23 and brand new at a bank. Nobody expects much. Every morning he puts *two jars* on his desk. One has 120 paper clips. The other is empty.`, big("120", "paper clips, one jar, every morning")),
  say(`He makes a sales call and *moves one clip*. Then another. He keeps dialing until every clip has changed jars. That's the whole system.`, flow("Make a call", "Move a clip", "Repeat until the jar's empty")),
  ask("Eighteen months in, how much business had he brought to the firm?", ["About $500,000", "About $1 million", "About $5 million"], 2,
    "By 24 he was making $75,000 a year, and a bigger company soon hired him for far more."),
  say(`The clips solve a problem: calls are *invisible*. Most days, nothing tells you whether you did well. A clip moving is small, immediate, and real. You're paid right now for something that pays off next year.`, cols(["Without clips", "\"Did I do enough?\"", "Rejection is all you feel"], ["With clips", "You can see 64 left", "Every no still moves one"])),
  say(`Then there's the day it breaks. Clear's rule is *never miss twice*. One miss is an accident. Two is the start of a new habit. So the bad day's job isn't a good workout. It's *turning up*, even for five pushups.`, flow("Miss one day", "Show up tiny the next", "Chain's alive")),
  how("Build your jar", ["*Pick the action, not the result.* Calls, not sales. Pages, not grades.", "*Make it physical:* clips, coins, marks on paper.", "*Set today's number low* enough to hit on a bad day.", "*Missed yesterday?* Today's goal is one. Just one."]),
  real(`It's one man's story, and he surely had some talent. Watch the danger, too: once a number is the goal, you can hit it without doing the work. *120 lazy calls* would still empty the jar. Count something that's hard to fake.`),
  dare("Move one clip", "Put ten of anything in a cup. Every time you choose something over scrolling today, move one to another cup."),
  ], [["What did each paper clip do for Dyrsmid?", "It made an invisible effort visible right away, even when the call was a rejection."],
      ["You skipped the gym yesterday. What's the rule, and what counts?", "Never miss twice. Anything counts, even five pushups."]]);
