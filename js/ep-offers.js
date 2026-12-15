/* $100M Offers, retold. General education, not personal advice. */

PICS["o-crowd"] = `<path d="M54 92h212l-20 60H74z" fill="var(--pop)"/><path d="M74 152h172v66H74z" fill="var(--ink)"/><path d="M160 92V30" stroke="var(--ink)" stroke-width="9"/><path d="M62 56c20-50 176-50 196 0z" fill="var(--ink)"/><path d="M110 186c20-18 80-18 100 0" stroke="var(--pop)" stroke-width="16" stroke-linecap="round" fill="none"/>`;
ep("o-crowd", "offers", "money", "Ch. 4", "You get one advantage for your hot dog stand",
  "A professor asks the class to pick. Everyone gets it wrong.", [
  say(`A marketing professor asks: you're opening a hot dog stand and can have *one* advantage over everybody else. What do you pick? The class shouts. Location! Quality! Low prices! Best taste!`, chat(["them", "Location!"], ["them", "Taste!"], ["them", "Low prices!"])),
  ask("The professor wants something else. What?", ["A famous brand", "A starving crowd", "A secret recipe"], 1,
    "Bad dogs, high prices, terrible spot. If you're the only stand when the game lets out, you sell out."),
  say(`Hormozi's friend Lloyd proves it the hard way. He sells ad software to newspapers. It's good, and they *only pay when it makes them money*. He's a natural salesman, too. The business shrinks anyway, and he can't work out why.`, cols(["What Lloyd had", "Great product", "Zero-risk offer", "Real sales talent"], ["What he missed", "Newspapers were shrinking about 25% a year"])),
  say(`So he moves. When COVID hits he starts making *masks*, a business he knows nothing about. Within five months he's doing *millions a month*. Same person, same skills. This time the crowd was starving.`, flow("Newspapers: shrinking", "Same guy switches", "Masks: millions a month")),
  say(`That's why Hormozi ranks them in this order. A great crowd can save a bad product. A great product can't save an *empty room*. Most people starting out do it backwards: they fall for an idea, then go looking for someone who wants it.`, bars([["Market", 100, "most", 1], ["Offer", 60, "next"], ["Sales skill", 25, "last"]], "what matters, in his order")),
  how("Check a crowd in an afternoon", ["*Pain:* are they complaining about it without being asked? Search the group chat, Reddit, reviews.", "*Money:* can they pay? Great résumé help for people with no income doesn't sell.", "*Reach:* can you name the place they gather? A club, a forum, a hallway.", "*Growth:* will there be more of them next year?"]),
  real(`Masks in 2020 were a once-in-a-generation crowd, and a lot of people who rushed in lost money when it ended. The professor's story is an old marketing tale. The rule is good, though: check the demand *before* you build the thing.`),
  dare("Find ten complaints", "Pick a group you belong to. Find ten real complaints they've written in the last month. Star any that people already pay to fix."),
  ], [["One advantage for a hot dog stand. Which, and why?", "A starving crowd. Demand can make up for a weak product, and nothing makes up for no demand."],
      ["Lloyd had a great product and offer. Why was he failing?", "His market, newspapers, was shrinking about 25% a year."]]);

PICS["o-niche"] = `<path d="M160 120m-104 0a104 104 0 10208 0a104 104 0 10-208 0" fill="var(--ink)"/><circle cx="160" cy="120" r="74" fill="var(--bg)"/><circle cx="160" cy="120" r="46" fill="var(--ink)"/><circle cx="160" cy="120" r="19" fill="var(--pop)"/><path d="M160 120L288 22" stroke="var(--pop)" stroke-width="11" stroke-linecap="round"/>`;
ep("o-niche", "offers", "money", "Ch. 4", "The same course for $19 or $2,000",
  "Nothing inside changed. Only the first line did.", [
  say(`Say you make a course on *time management*. It's decent. There are a thousand like it. Hormozi, borrowing from marketer Dan Kennedy, asks what you could charge.`, big("$19", "for \"Time Management\"")),
  say(`Now keep the content and change who it's for: *Time Management for Sales Professionals*. If it helps close one more deal it pays for itself, so $99 sounds fair. Narrower: *for outbound B2B sales reps*. Now it's $499.`, flow("Time management: $19", "...for salespeople: $99", "...for outbound B2B reps: $499")),
  ask("One more step: outbound reps who sell power tools and garden gear. What could it go for?", ["About $500 still", "$1,000 to $2,000", "Less, there are too few of them"], 1,
    "If that's your job, it sounds like somebody made it for you personally."),
  say(`Two things happen when you narrow. The buyer stops *comparing*, because nothing else looks the same. And you can speak in details. \"Plan your day\" is advice. \"Call hardware stores before 10, when the manager's on the floor\" is *money*.`, cols(["Generic", "\"Manage your time\"", "Compared with 1,000 others"], ["Specific", "\"Call before 10 a.m.\"", "Compared with nothing"])),
  say(`It works at student size. \"I tutor math\" competes with everybody. \"I get nursing students through the dosage calculation exam\" has one buyer, *and they've been looking for you*.`, bars([["\"Math tutor\"", 20, "$20/hr"], ["\"Nursing dosage exam tutor\"", 60, "$60/hr", 1]], "a made-up example, same hour of work")),
  how("Narrow it three times", ["*Write what you'd sell* in three words. \"Video editing.\"", "*Add who.* \"...for realtors.\"", "*Add the moment or problem.* \"...who need listings up by Friday.\"", "*Read it to one of them.* If they say \"that's me,\" stop. If they shrug, change the who.", "*Stick with it.* He says most people switch niches right before it works."]),
  real(`The prices are his illustration, not results. And the extra price has to be *earned*: if you charge specialists' rates for a generic course with a new title, they'll want refunds. Narrow too far and there aren't enough buyers to live on.`),
  dare("Rewrite your one-liner", "Take a skill you have. Write who it's for and the exact moment they need it. Send it to one person who fits and ask, \"Does this sound like you?\""),
  ], [["How did the same course go from $19 to $2,000?", "By aiming it at a narrower and narrower buyer, until it felt made for them and couldn't be compared."],
      ["Narrow this: \"I edit videos.\"", "Add who and when. \"I edit listing videos for realtors within 24 hours.\""]]);

PICS["o-value"] = `<path d="M20 44c80 0 80 150 140 150s60-150 140-150" fill="none" stroke="var(--ink)" stroke-width="16"/><g fill="var(--bg)" stroke="var(--ink)" stroke-width="9"><circle cx="78" cy="88" r="17"/><circle cx="160" cy="194" r="17"/><circle cx="242" cy="88" r="17"/></g><rect x="104" y="20" width="112" height="54" fill="var(--pop)"/><path d="M122 47h34M176 47h22" stroke="var(--ink)" stroke-width="13"/>`;
ep("o-value", "offers", "money", "Ch. 6", "Faster trains, or a sign?",
  "Billions on speed would have made riders happier. Dots on a board worked better.", [
  say(`Riders on the London Underground hate waiting. The obvious fix is *faster trains*, which costs billions. There was a much cheaper one that made people happier than speed did.`, cols(["Obvious fix", "Faster trains", "Billions"], ["Cheap fix", "?", "A few million"])),
  ask("What was it?", ["Music on the platforms", "A display showing when the next train comes", "More benches"], 1,
    "The wait didn't get shorter. Not knowing was the painful part, and that went away."),
  say(`It shows what people are really paying for. Hormozi breaks it into four: the *result they dream of*, how *sure* they are it'll work, how *long* it takes, and how much *effort* it costs them. Push the first two up and the last two down.`, cols(["Push up", "The dream result", "How sure they feel"], ["Push down", "Time until it works", "Effort and hassle"])),
  say(`That's why surgery costs *$25,000* and a fitness class struggles to get $100 a month. They're selling the same dream. One takes an afternoon and you're asleep for it. The other takes a year, hurts, and might not work.`, bars([["Liposuction", 25000, "$25,000", 1], ["Bootcamp, a year", 1200, "$1,200"]])),
  say(`Beginners only ever add to the *dream*: bigger promises. The easy wins are in the bottom half. Do it for them. Send the first piece tonight. Tell them exactly what happens next. *The dotted map costs almost nothing.*`, chat(["you", "Got your essay. You'll have notes by 6, and a finished draft tomorrow at noon."], ["them", "omg thank you"])),
  how("Add a dotted map to anything", ["*Say when.* \"You'll hear from me by 5.\" Then beat it.", "*Give a win in the first day.* One fixed page. One good photo.", "*Remove one step* they hate doing.", "*Prove it.* One example from someone just like them."]),
  real(`The trains story comes from ad man Rory Sutherland, and the comparison is more anecdote than audit. But not-knowing really does make waiting feel longer, and that's well studied. Don't use the trick to cover for bad work. A sign saying *\"next train: never\"* doesn't help.`),
  dare("Kill someone's not-knowing", "Think of a person waiting on you. Message them now: what's done, and exactly when they'll have the rest."),
  ], [["Why did a display board beat faster trains?", "It removed the uncertainty, which was the painful part of waiting."],
      ["What are the four parts of value in Hormozi's model?", "The dream result and how sure it seems (raise both), time and effort (cut both)."]]);

PICS["o-gym"] = `<path d="M72 120h176" stroke="var(--ink)" stroke-width="18"/><path d="M60 60h30v120H60zM230 60h30v120h-30z" fill="var(--ink)"/><path d="M34 84h26v72H34zM260 84h26v72h-26z" fill="var(--pop)"/>`;
ep("o-gym", "offers", "money", "Ch. 9", "He couldn't give his gym away for free",
  "People said no to $0. Then he changed what he was selling.", [
  say(`Hormozi opens his first gym and can't sell a *$99-a-month* bootcamp. LA Fitness is $29, people say. So he tries giving the first bit away. They turn *that* down too: why start something they won't keep paying for?`, chat(["you", "Try it free!"], ["them", "Nah. It's $99 after that."])),
  ask("Everyone else sells memberships. What does he work out people want?", ["A cheaper membership", "To lose weight", "A nicer gym"], 1,
    "Nobody lies in bed dreaming of a membership. The membership is the flight. They want the vacation."),
  say(`So he rewrites it as a result with a deadline: *lose 20 pounds in six weeks*. Then he does what most people skip. He lists *every reason it wouldn't work*, in the order a customer would hit them.`, flow("Buying healthy food", "Cooking it", "Eating it", "Exercising", "Traveling")),
  say(`Each step gets the same four complaints. *It's not worth it. It won't work for me. It's too hard. It takes too long.* Four steps times four complaints is 16 problems, and each one splits further. He's thrilled, because *every problem is something to sell*.`, big("16+", "reasons they'd fail, so 16 things to fix")),
  say(`Then he flips each one. \"Healthy food is expensive\" becomes *how to eat well for less than you spend now*, and that becomes a grocery list. The finished offer answers objections before anyone says them out loud.`, cols(["Their excuse", "\"I can't cook\"", "\"I travel\"", "\"It's expensive\""], ["Part of the offer", "5-minute meals", "Hotel-room workouts", "Budget shopping list"])),
  how("Do it on one page", ["*Top:* the result, in their words, with a time. \"Pass orgo this semester.\"", "*Left side:* every step they have to take to get there.", "*Under each:* worth it? will it work for me? too hard? too long?", "*Right side:* one fix for each. Start with \"how to...\"", "*Keep the fixes* that are cheap for you and huge for them. Cut the rest."]),
  real(`Two cautions. Twenty pounds in six weeks is *faster than doctors usually advise*, which is about 1 to 2 pounds a week, so don't copy that promise. And promise only what you control. He guaranteed his service, and told people to their faces he couldn't eat the food for them.`),
  dare("List 16 problems", "Pick someone you could help with something. Write the four steps they'd take, and four complaints about each. You've just designed an offer."),
  ], [["Hormozi couldn't give away a free gym trial. What did he sell instead?", "The result with a deadline, plus fixes for every reason people thought they'd fail."],
      ["What four complaints does a buyer have about every step?", "It's not worth it, it won't work for me, it's too hard, it takes too long."]]);

PICS["o-math"] = `<path d="M40 214V170h48v44zM104 214v-76h48v76zM168 214V94h48v120z" fill="var(--ink)"/><path d="M232 214V20h48v194z" fill="var(--pop)"/><path d="M24 220h272" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/>`;
ep("o-math", "offers", "money", "Ch. 3", "The same ad budget, 22 times the money",
  "He didn't find more customers. He changed the deal.", [
  say(`An ad agency spends *$10,000* on ads and offers what every agency offers: $1,000 to start, then $1,000 a month. Five clients sign. It's collected $5,000, so it's *lost half its money*.`, bars([["Spent on ads", 10, "$10,000"], ["Collected", 5, "$5,000"]])),
  say(`The trouble isn't the ads. It's that the offer reads: *pay us, we'll do some work, maybe it helps*. Every competitor says the same, so the client picks whoever's cheapest, and leaves when someone cheaper shows up.`, chat(["them", "The other guys do it for $800."])),
  ask("What's the new deal?", ["50% off the first three months", "You only pay for people who show up, and 20 are guaranteed", "A free logo with every plan"], 1,
    "Plus scripts, staff coaching, and everything learned from similar businesses. If they miss the 20, the next month is free."),
  say(`Same $10,000. About 2.5 times as many people reply. More than twice as many of those say yes. And they'll pay *four times the price*, because there's nothing to compare it with. It stacks up to about *$112,000*.`, bars([["Old offer", 5, "$5,000"], ["New offer", 112, "$112,000", 1]], "collected up front from $10,000 of ads")),
  say(`The surprise is how ordinary each step is. Doubling replies isn't a miracle. Neither is doubling yeses. But these numbers *multiply*. That's the thing to hunt for: a change that improves several steps at once.`, flow("2.5× the replies", "× 2.2× the yeses", "× 4× the price", "= 22×")),
  how("Make yours hard to compare", ["*Move the risk to you.* \"Pay only if you pass.\" \"Pay when the photos are in your inbox.\"", "*Promise a number,* one you've already hit for someone.", "*Throw in what's cheap for you* and useful to them: templates, notes, a checklist.", "*Charge once, for a result,* not by the hour."]),
  real(`He says the figures are rounded for illustration, based on real ones. They're also from someone who sells this method. And \"pay only if it works\" can *bankrupt* you if you can't deliver or the client won't do their part. Try it with one customer first.`),
  dare("Take the risk off", "Offer one person a small paid job where they only pay if they're happy. Say exactly what \"happy\" means."),
  ], [["How does an offer get 22 times better without more ads?", "Small gains multiply: more replies × more yeses × a higher price."],
      ["What made the new agency offer impossible to compare?", "The client only paid for people who showed up, with 20 guaranteed or a free month."]]);

PICS["o-promise"] = `<path d="M160 16l104 34v66c0 58-46 92-104 112C102 208 56 174 56 116V50z" fill="var(--ink)"/><path d="M110 118l36 36 66-74" fill="none" stroke="var(--pop)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`;
ep("o-promise", "offers", "money", "Ch. 15", "\"If it fails, I'll buy your store for $25,000\"",
  "An insane promise on a $3,000 course. Guess how many people collected.", [
  say(`Jason Fladlien sells a *$2,997* course on running an online store. People hesitate, because that's a lot and it might not work. A normal seller offers a 30-day refund. He goes further.`, chat(["you", "Do everything in the course. If you don't make money, I'll buy your store for $25,000."])),
  ask("How many people claimed the $25,000?", ["10", "About 100", "Nearly 400"], 0,
    "It brought in about $3 million in extra sales and cost $250,000."),
  say(`Why so few? Look at the condition: *you had to do the work*, including spending a set amount on ads. People who did it mostly made money and didn't want out. People who didn't do it couldn't claim. The guarantee *made customers better*.`, bars([["Extra sales", 3000, "$3,000,000", 1], ["Paid out", 250, "$250,000"]])),
  say(`Hormozi used a softer one at his gyms. He couldn't promise weight loss, since he can't eat the food for you. So he promised the *service*: if you don't think you got $500 of help, I'll write you a check. Out of about 4,000 sales, *two* people asked.`, big("2 in 4,000", "asked for their money back")),
  say(`The thing stopping most buyers isn't the price. It's *feeling stupid if it goes wrong*. Say that fear out loud and take it on yourself, and the choice looks different. It works for asking people out to lunch, too.`, chat(["you", "Come for one hour. If it's boring I'll buy your coffee and never mention it again."])),
  how("Write one you can keep", ["*Fill in:* \"If you don't get ___ by ___, I'll ___.\"", "*Promise what you control:* your work, your speed, your effort.", "*Add their part:* \"as long as you send me the photos by Monday.\"", "*Work out the worst case.* If everyone claimed it, would you survive?", "*No cash?* Promise to keep working free until it's right."]),
  real(`These are the sellers' own numbers. And a guarantee you won't honor is *just a lie*, and in many places illegal. Never hide the conditions. If you're new, \"I'll keep fixing it until you're happy\" costs only time and is easy to stand behind.`),
  dare("Guarantee something small", "Next time you offer help or sell anything, add one sentence saying what you'll do if it doesn't work."),
  ], [["Fladlien promised to buy failing stores for $25,000. Why did only 10 people claim?", "They had to do all the work first, and people who did the work mostly succeeded."],
      ["What should a guarantee be about if you can't control the result?", "What you do control: your service, speed, and effort."]]);
