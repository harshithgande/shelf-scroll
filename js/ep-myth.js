/* The Charisma Myth, retold */

PICS["m-marilyn"] = `<path d="M40 60c0-26 20-40 46-40h148c26 0 46 14 46 40v124H40z" fill="var(--ink)"/><path d="M62 58h86v62H62zM172 58h86v62h-86z" fill="var(--bg)"/><circle cx="215" cy="84" r="16" fill="var(--pop)"/><path d="M190 120c2-26 48-26 50 0z" fill="var(--pop)"/><circle cx="92" cy="154" r="11" fill="var(--pop)"/><circle cx="228" cy="154" r="11" fill="var(--pop)"/><path d="M24 206h272" stroke="var(--pop)" stroke-width="10"/>`;
ep("m-marilyn", "myth", "charisma", "Introduction", "Marilyn Monroe, invisible on the subway",
  "The most famous woman in America rode the train at rush hour. Nobody looked up.", [
  say(`New York, summer 1955. Marilyn Monroe walks into Grand Central with a photographer and gets on a packed subway car. She stands quietly in the corner. *Nobody recognizes her.* The photographer's camera is clicking the whole time.`, big("0", "people who noticed her on the train")),
  say(`Back on the street she turns to him with a teasing question: does he want to see *her*? She fluffs her hair and strikes a pose. Within seconds there's a crowd, and it takes several scary minutes to get her out of it.`, flow("Same face", "Same clothes", "A completely different room")),
  ask("What had actually changed?", ["People finally saw her face", "She switched on a set of behaviors", "The photographer gave her away"], 1,
    "She'd been proving a point: she could be Norma Jean or Marilyn just by deciding to."),
  say(`Cabane's argument is that charisma is *something you do*, so it can be off one minute and on the next. She breaks it into three parts. Miss one and people feel it, even if they can't say what's wrong.`, flow("Presence: you're really here", "Power: you could affect my world", "Warmth: you'd use it in my favor")),
  say(`The mix matters. Power without warmth reads as *arrogant*. Warmth without power reads as *eager to please*. And without presence, both look fake, because people can catch a face reacting a beat too late.`, cols(["Power only", "Impressive", "Cold", "\"Full of himself\""], ["Warmth only", "Likable", "Needy", "\"So nice\" (and forgotten)"])),
  how("Turn it on before you walk in", ["*Presence:* feel your toes in your shoes for one full breath. It drags your mind back into the room.", "*Power:* slow down. Wait two seconds before you answer. Let sentences drop at the end.", "*Warmth:* pick one thing you honestly like about the person. Your face will do the rest."]),
  real(`The subway ride really happened: photographer Ed Feingersh shot it for a magazine in 1955. The hair-fluff moment comes from an editor who was along for the ride, writing about it decades later. The three-part model is Cabane's teaching tool, though researchers do find that warmth and competence are what we judge people on first.`),
  dare("Flip the switch once", "Before you walk into one room today, stop at the door. Toes, one breath, one thing to like about whoever's inside. Then go in."),
  ], [["What are the three parts of charisma in Cabane's model?", "Presence, power, and warmth."],
      ["Someone seems impressive but cold. Which part is missing?", "Warmth. Power without it reads as arrogance."]]);

PICS["m-dinner"] = `<circle cx="104" cy="120" r="74" fill="var(--ink)"/><circle cx="104" cy="120" r="46" fill="var(--bg)"/><circle cx="222" cy="120" r="74" fill="var(--pop)"/><circle cx="222" cy="120" r="46" fill="var(--bg)"/><path d="M14 60v120M306 60v120" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/>`;
ep("m-dinner", "myth", "conversation", "Ch. 1", "Two dinners, two prime ministers",
  "One made her think he was the cleverest person in England. The other did something better.", [
  say(`Two rivals for prime minister, William Gladstone and Benjamin Disraeli, each take the same young woman out to dinner. Reporters ask her what they were like.`, chat(["them", "After Mr. Gladstone, I thought he was the cleverest person in England."])),
  ask("What did she say about Disraeli?", ["\"I thought he was even cleverer.\"", "\"I thought I was the cleverest person in England.\"", "\"He was the kinder man.\""], 1,
    "Gladstone performed. Disraeli made her the performance."),
  say(`So how do you do that in practice? Cabane's first tool is the *bounce back*. When someone asks about you, answer in three beats: a fact, a personal touch, then hand it back to them.`, chat(["them", "So where are you moving to?"], ["you", "Chelsea. We fell for the parks and the bakeries. What do you think of it?"])),
  say(`Her second tool is *the pause*. When they finish, let your face react to what they said. Then wait. Then speak. Most people answer on top of the last word, which says they were only waiting for their turn.`, flow("They finish", "Your face reacts", "Two full seconds", "You answer")),
  say(`The third is vocabulary. One client, a bank analyst, couldn't reach her gruff boss. He talked like a soldier, so she started using *his* words: loyal soldier, good lieutenant. Within a week he was treating her as one of his own.`, big("1 week", "to fix it by borrowing his words")),
  how("Your next conversation", ["*Bounce every question back* with fact, personal touch, question.", "*Wait two seconds* before replying to anything that matters.", "*Swap \"I\" for \"you\":* \"You'd like this article\" beats \"I read an article.\"", "*Steal one of their words* and use it."]),
  real(`The dinner is probably legend. The book sets it in the 1886 election, but Disraeli *died in 1881*. The quote is usually credited to Winston Churchill's mother, Jennie Jerome. The techniques hold up fine without it. Overdo the bounce back, though, and you'll seem like you're hiding something.`),
  dare("Two seconds, all day", "Before you answer anyone today, let your face react and silently count to two. Notice what people add when you don't jump in."),
  ], [["Someone asks where you're from. Answer it with a bounce back.", "Fact, personal touch, question. \"Ohio. I miss the storms. What was it like where you grew up?\""],
      ["Why wait two seconds before replying?", "It shows you took in what they said. An instant reply says you were waiting for your turn."]]);

PICS["m-nerves"] = `<circle cx="160" cy="74" r="56" fill="var(--pop)"/><path d="M160 130v26" stroke="var(--ink)" stroke-width="10" stroke-dasharray="4 10"/><path d="M96 232c0-44 24-66 64-66s64 22 64 66z" fill="var(--ink)"/><path d="M76 140l34 22M244 140l-34 22" stroke="var(--ink)" stroke-width="12" stroke-linecap="round"/>`;
ep("m-nerves", "myth", "charisma", "Ch. 3", "Hand the worry to someone else",
  "A 30-second trick that works even when you know it's a trick.", [
  say(`You're about to walk into an interview, or sit down on a date. Your head is running every way it could go wrong. Here's the cost: your body tightens up, and the other person *sees the tension but not the reason*.`, chat(["them", "(He looks uncomfortable. Is it me?)"])),
  ask("What's really driving that feeling, according to Cabane?", ["Low self-esteem", "Not knowing how it will turn out", "Not being prepared enough"], 1,
    "People will often take a certain bad outcome over an uncertain good one, just to end the waiting."),
  say(`Trying to kill the uncertainty doesn't work, because you really don't know how it'll go. So she has clients do something stranger: *make it someone else's problem*. She calls it the responsibility transfer.`, flow("The outcome stays uncertain", "But you stop carrying it", "Your body lets go")),
  say(`Why would pretending help? A brain-imaging researcher she quotes puts it this way: we're wired to *understand first, believe second, and doubt last*. Doubt takes extra effort and arrives late. By then your shoulders have already dropped.`, flow("Understand", "Believe (body relaxes here)", "Doubt")),
  say(`Afterward she has clients check for a physical shift. Many say their chest opens up or they feel lighter. If you feel nothing, that's useful too. It probably means uncertainty wasn't your problem.`, big("30 sec", "standing in a hallway is enough")),
  how("Do it right now", ["*Sit back, two slow breaths.* Picture the tension leaving as you exhale.", "*Choose who takes it:* God, the universe, fate, your future self. Whatever you can half believe.", "*Picture the weight* on your shoulders: this exam, this date, this call.", "*Lift it off and put it on them.* They're in charge of how it turns out.", "*Enjoy the next part.* Your only job is to show up."]),
  real(`The method is Cabane's, not a clinical treatment, and nobody has run big trials on it. But \"pretend treatments\" helping even when people know they're fake is a real finding, called the open-label placebo effect. If anxiety is running your life, a counselor beats a visualization.`),
  dare("Use it before something real", "Next time your stomach drops before a call, a class, or a date, do the transfer once. Then check your shoulders."),
  ], [["What is the responsibility transfer?", "Picturing the weight of an outcome lifting off you and onto something bigger: God, fate, the universe."],
      ["Why can it work even if you don't fully believe it?", "The brain understands and believes before it doubts, so your body relaxes before the doubt shows up."]]);

PICS["m-logo"] = `<path d="M108 40l-74 44 24 42 30-16v100h144V110l30 16 24-42-74-44c-14 24-90 24-104 0z" fill="var(--ink)"/><path d="M196 92l8 16 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z" fill="var(--pop)"/>`;
ep("m-logo", "myth", "charisma", "Ch. 6", "Same man, same question, different sweater",
  "A tiny logo made four times as many strangers say yes.", [
  say(`A researcher stands in a shopping mall asking strangers to take a survey. Some days the sweater has a designer logo. Other days it's the same sweater with *no logo at all*. Nothing else changes.`, bars([["No logo", 13, "13% said yes"], ["Logo", 52, "?", 1]])),
  ask("13% agreed when there was no logo. How many with it?", ["About 18%", "About 30%", "52%"], 2,
    "Four times as many. In a related test, logo shirts pulled in nearly double the charity donations."),
  say(`Nobody thought, *nice sweater, I'll obey*. It happened below notice. Cabane says we judge someone's authority from four signals, and we read them in order. When they clash, *the earlier one wins*.`, flow("1. Body language", "2. Appearance", "3. Title", "4. How others treat them")),
  say(`So clothes matter, but they're second. A great jacket on a guy who's hunched, fidgeting, and nodding at everything loses to a plain T-shirt on someone who's *still and taking up his space*.`, cols(["Leaks nerves", "Fast nodding", "\"Mm-hm, mm-hm\"", "Touching face, phone, sleeve"], ["Reads as calm", "One nod", "Silence while they talk", "Hands still"])),
  say(`One of her clients was called a bobblehead by her own colleagues. Nodding fast to show agreement made her look like she was asking for approval. The fix was almost nothing: *nod once, for emphasis, then stop*.`, big("1", "nod. Then stop.")),
  how("Cheapest upgrades, in order", ["*Stillness.* Catch the fidget, rest your hands.", "*One slow nod* where you'd do five quick ones.", "*Fit.* One shirt and one pair of jeans that fit right beat ten that don't.", "*Fabric that feels good.* If it itches, the discomfort shows on your face."]),
  real(`The sweater numbers come from a published 2011 study in the Netherlands. Follow-up work is mixed, and flashy logos can make you seem *less* warm. Use the lesson about fit and stillness. Don't go buy a logo you can't afford.`),
  dare("Film 60 seconds of yourself", "Record yourself telling a story to your phone. Count the nods, the face-touches, and the ums. Pick one to drop tomorrow."),
  ], [["Put these in the order people trust them: title, clothes, body language.", "Body language, then appearance, then title. When they clash, the earlier one wins."],
      ["What does fast repeated nodding signal?", "That you want approval. One slow nod reads as calm."]]);

PICS["m-exit"] = `<path d="M96 20h128v206H96z" fill="var(--ink)"/><path d="M96 20l84 28v178l-84 0z" fill="var(--pop)"/><circle cx="162" cy="130" r="8" fill="var(--bg)"/><path d="M40 226h240" stroke="var(--ink)" stroke-width="10"/><path d="M236 124h56m-20-22l22 22-22 22" fill="none" stroke="var(--pop)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
ep("m-exit", "myth", "conversation", "Ch. 7", "How to open, and how to escape",
  "The two moments everyone dreads, with the exact words for both.", [
  say(`Think of the last party where you stood there with a drink, inventing an opening line. Cabane's answer has two parts and no wit in it. *Compliment something they chose to wear*, then ask for *the story behind it*.`, chat(["you", "I like that ring. Is there a story behind it?"])),
  ask("Why \"what's the story\" instead of \"where did you get it\"?", ["It sounds more impressive", "\"Story\" makes people tell one", "It's more polite"], 1,
    "\"Where\" gets you a store name and a dead end. \"Story\" gets you a trip, a grandmother, or a bad ex."),
  say(`Next comes the question that rarely fails: where are you from? The trick is in the follow-up. Don't name the one thing you know about the place. Ask *what it was like to grow up there*.`, chat(["them", "I'm from Tulsa."], ["you", "I've never been. What was it like growing up there?"])),
  say(`Keep it on good ground. People attach the *feeling* of a conversation to the person they had it with. It's why TV weather people get hate mail for storms. Talk about someone's worst week and you become a reminder of it.`, flow("What they feel while talking", "Gets attached to you", "Comes back when they see you")),
  say(`Then the part nobody teaches: leaving. Go *early*, while it's still good. Drifting on until it dies means the dying is what they remember. And leave by giving something.`, cols(["Weak exits", "\"Anyway...\"", "Checking your phone", "\"I need the bathroom\""], ["Strong exits", "An article or name they'd like", "An introduction", "Praise for something they said"])),
  how("Word for word", ["*Open:* \"That's a great jacket. What's the story?\"", "*Deepen:* \"What was it like growing up there?\"", "*Exit with info:* \"You just reminded me of an article. Give me your number, I'll send it.\"", "*Exit with a person:* \"You two should talk. She did the same program.\""]),
  real(`Compliment choices (a ring, a tote bag, a band shirt), not bodies. It's safer and it gives them more to say. And if you get one-word answers twice in a row, they'd rather be left alone. Smile and go.`),
  dare("One opener, one clean exit", "Today, ask one person for the story behind something they're wearing. End it while it's still going well."),
  ], [["Why ask for \"the story behind\" something?", "The word makes people tell a story. \"Where did you get it\" gets a one-word answer."],
      ["When should you leave a good conversation, and how?", "Early, while it's still good, and by giving something: an article, an introduction, or a specific compliment."]]);

PICS["m-book"] = `<path d="M50 50h104c8 0 14 6 14 14v140c0-8-6-14-14-14H50z" fill="var(--ink)"/><path d="M278 50H182c-8 0-14 6-14 14v140c0-8 6-14 14-14h96z" fill="var(--pop)"/><path d="M72 82h66M72 106h66M72 130h44" stroke="var(--bg)" stroke-width="8" stroke-linecap="round"/><path d="M198 82h60M198 106h60M198 130h40" stroke="var(--bg)" stroke-width="8" stroke-linecap="round"/>`;
ep("m-book", "myth", "conversation", "Ch. 10", "Franklin's trick for people who dislike you",
  "He didn't do his rival a favor. He asked for one.", [
  say(`Benjamin Franklin has a rival in the Pennsylvania legislature who openly dislikes him. Franklin wants him on side, and he doesn't want to grovel to get him there.`, chat(["them", "(Can't stand Franklin.)"])),
  ask("What does Franklin do?", ["Sends him an expensive gift", "Asks to borrow a rare book", "Praises him in public"], 1,
    "He'd heard the man owned a rare volume and wrote to ask for a few days with it. He returned it with a warm thank-you note."),
  say(`The next time they meet, the man speaks to him politely *for the first time ever*. He says he'd be glad to help again. They end up friends for life.`, flow("Asks for a small favor", "Rival says yes", "Rival has to explain why to himself")),
  say(`That last step is the engine. We like to believe our actions make sense. \"I lent him my book\" and \"I can't stand him\" don't fit together. The book's already been lent, so *the opinion is what moves*.`, cols(["Can't change", "I helped him"], ["Can change", "\"I guess he's all right\""])),
  say(`Cabane adds an easier version: ask for someone's *opinion*. Asking for advice makes them do work. Asking what they think costs nothing, and it says you rate their judgment.`, chat(["you", "You've got good taste in this. Which of these two would you pick?"])),
  how("Try it on someone cool toward you", ["*Ask for something small* only they'd have: notes, a recommendation, a quick opinion.", "*Make it easy to say no.*", "*Return it fast,* with one specific thank-you: \"The bit about X saved me.\"", "*Later, remind them they helped.* \"That tip you gave me worked.\""]),
  real(`Franklin tells this in his autobiography. A small lab study in 1969 found the same: people liked a researcher more after doing him a favor. Keep the favors small. Big ones breed resentment, and someone who's actively hostile won't be won over by a book.`),
  dare("Ask for a small opinion", "Pick someone you've never clicked with. Ask them one easy question about something they're good at. Tell them later how it went."),
  ], [["How did Franklin win over a rival?", "He asked to borrow a rare book. Having helped, the man decided he must like Franklin."],
      ["Why ask for an opinion instead of advice?", "Advice takes work. An opinion is easy to give and shows you value their judgment."]]);
