/* Franklin's Autobiography: written by Claude from the book and checked against it. Made by add-book.js. */
addBook({
 "id": "franklins-autobiography",
 "book": {
  "title": "Franklin's Autobiography",
  "author": "Benjamin Franklin",
  "bg": "#8fd3e8",
  "ink": "#06222c",
  "pop": "#b5310f",
  "on": "#fff",
  "made": true
 },
 "eps": [
  {
   "id": "franklins-autobiography-the-borrowed-book",
   "book": "franklins-autobiography",
   "topic": "charisma",
   "where": "Ch. 10",
   "title": "He asked his enemy to lend him a book",
   "hook": "A new member spoke against his re-election. Franklin won him over without one word of flattery.",
   "panels": [
    {
     "kind": "say",
     "t": "1736. Franklin is chosen clerk of the General Assembly without opposition. A year later the seat comes up again and a new member, pushing another candidate, gives *a long speech against him*. Franklin keeps the job anyway.",
     "v": {
      "is": "big",
      "n": "1736",
      "cap": "His first promotion: clerk of the Assembly"
     }
    },
    {
     "kind": "say",
     "t": "The man has money, education, and talents everyone expects will make him powerful in the House. Franklin wants him on side. He also refuses to flatter him, *no servile respect*, and the clerkship quietly feeds his printing business.",
     "v": {
      "is": "cols",
      "a": [
       "The rival",
       "Fortune and education",
       "Rising power in the House"
      ],
      "b": [
       "Franklin",
       "Printing the votes, laws, paper money",
       "Not one word of flattery"
      ]
     }
    },
    {
     "kind": "ask",
     "q": "Franklin wants this enemy on his side and won't flatter him. What does he do?",
     "opts": [
      "Prints flattering notices about him in his paper",
      "Asks to borrow a rare book from his library",
      "Does him a quiet favour and never mentions it"
     ],
     "best": 1,
     "why": "He asked instead of gave. Franklin's maxim: whoever has once done you a kindness is readier to do another than a man you obliged yourself."
    },
    {
     "kind": "say",
     "t": "Franklin hears the man keeps *a very scarce and curious book*. He writes a note asking to borrow it. It comes immediately. A week later he sends it back with a warm note. At the next sitting, the man speaks to him for the first time, with great civility.",
     "v": {
      "is": "flow",
      "steps": [
       "Hears about the rare book",
       "Sends a note asking to borrow",
       "Book arrives immediately",
       "Returned in a week, with thanks",
       "He speaks in the House"
      ]
     }
    },
    {
     "kind": "say",
     "t": "Franklin credits an old maxim: whoever has once done you a kindness will do you another sooner than the man you obliged yourself. Giving first would have looked like *the servile respect he refused*. Asking cost the man one book for a week. They stayed friends until his death.",
     "v": {
      "is": "big",
      "n": "1 week",
      "cap": "How long he kept the book before thanking him"
     }
    },
    {
     "kind": "how",
     "h": "Borrow the book",
     "steps": [
      "*Ask for one small thing only they have.* \"I hear you've got the old edition. Could I borrow it for a few days?\"",
      "*Keep it tiny and timed.* One object, a few days, nothing owed afterwards. Easy to grant, flattering to be asked.",
      "*Give it back early with something specific.* \"Chapter four was worth the whole thing. Thanks for trusting me with it.\"",
      "*Then stop.* Don't follow a small favour with a big one. Let the next move be theirs."
     ]
    },
    {
     "kind": "real",
     "t": "This is Franklin's own account, looking back, and he never names the man. Only his side survives here. It worked because they kept meeting in the House, where the man could act on the thaw. Don't fake interest in something you don't want, and don't ask a favour you can't return promptly."
    },
    {
     "kind": "dare",
     "h": "Ask to borrow something",
     "t": "Pick one person who is cool toward you. Ask to borrow one small thing they own and you actually want. Return it inside a week with a specific thank you."
    }
   ],
   "recalls": [
    [
     "Why did Franklin ask his opponent for a favour instead of doing one for him?",
     "He refused to gain favour by servile respect. Lending the scarce book made the man do him a kindness, and by Franklin's maxim that makes a second kindness likelier."
    ],
    [
     "What made that particular book a smart thing to ask for?",
     "It was scarce and curious, so the request could only go to him. It came back in about a week, so lending it cost little, and being asked for it was no insult."
    ]
   ],
   "pic": "\u003crect x=\"64\" y=\"36\" width=\"192\" height=\"168\" rx=\"10\" fill=\"var(--bg)\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linejoin=\"round\"/>\u003cline x1=\"100\" y1=\"42\" x2=\"100\" y2=\"198\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linecap=\"round\"/>\u003cpolygon points=\"176,36 212,36 212,232 194,212 176,232\" fill=\"var(--pop)\"/>"
  },
  {
   "id": "franklins-autobiography-the-water-american",
   "book": "franklins-autobiography",
   "topic": "discipline",
   "where": "Ch. 6",
   "title": "The Water-American out-lifted the beer drinkers",
   "hook": "Near fifty men drank beer all day. The one on water carried two forms of type where they managed one.",
   "panels": [
    {
     "kind": "say",
     "t": "Watts's printing house, near Lincoln's Inn Fields. Nearly fifty men work here and they are serious beer drinkers. Franklin *drinks only water*. He carries a large form of type *in each hand*, up and down the stairs, while the others need both hands for one.",
     "v": {
      "is": "chat",
      "lines": [
       [
        "them",
        "The Water-American is stronger than us, and we drink strong beer!"
       ],
       [
        "you",
        "I drink only water."
       ]
      ]
     }
    },
    {
     "kind": "say",
     "t": "His partner at the press drinks a pint before breakfast, one at breakfast with bread and cheese, one between breakfast and dinner, one at dinner, and two more before the day ends. Six pints. *Four or five shillings* go out of his wages every Saturday night.",
     "v": {
      "is": "big",
      "n": "6 pints",
      "cap": "One pressman, one working day"
     }
    },
    {
     "kind": "ask",
     "q": "Compositors want five shillings to admit him. The master backs his refusal. What made him pay?",
     "opts": [
      "His master changed his mind and told him to pay up",
      "Sabotage of his type, blamed on a ghost",
      "He was threatened with losing the better paid work"
     ],
     "best": 1,
     "why": "Whenever he stepped out, his sorts were mixed and pages transposed. The men blamed the chappel ghost, which haunts anyone not properly admitted. Even the master could not stop it."
    },
    {
     "kind": "say",
     "t": "He refuses. So his work starts going wrong the moment he leaves the room: sorts mixed, pages transposed, type broken. Nobody admits it. They blame the chappel ghost, which haunts anyone not properly admitted. The master's protection is no help. *He pays the five shillings.*",
     "v": {
      "is": "flow",
      "steps": [
       "He refuses to pay",
       "Sorts mixed, pages transposed",
       "Matter broken while he's out",
       "Blamed on the chappel ghost",
       "He pays"
      ]
     }
    },
    {
     "kind": "say",
     "t": "*Do the arithmetic.* One pint costs three half-pence. The same three half-pence buys water gruel with pepper, bread and a bit of butter in it. Six pints a day adds up to the four or five shillings his partner hands over every Saturday night. *The numbers were never hidden.*",
     "v": {
      "is": "cols",
      "a": [
       "One pint",
       "Three half-pence",
       "Six a day, every day",
       "4–5 shillings gone each Saturday"
      ],
      "b": [
       "One gruel",
       "Water gruel with pepper",
       "Bread and a bit of butter",
       "Also three half-pence"
      ]
     }
    },
    {
     "kind": "how",
     "h": "Price your habit in a year",
     "steps": [
      "*Multiply by 52.* Take one weekly spend, coffee, vape, delivery fees, and put the yearly number on your lock screen.",
      "*Find the cheaper twin.* Franklin's water gruel with pepper and butter cost three half-pence, the same as the pint it replaced.",
      "*Pay the social fee.* Say \"I'm not drinking, but I'm in for the table.\" Cutting the cost shouldn't mean cutting the people.",
      "*Count the social cost too.* He saved five shillings by refusing and lost it in wrecked type. The fee was the cheap part."
     ]
    },
    {
     "kind": "real",
     "t": "This is Franklin's own account, and nobody else in it gets a say. He loses this round: he pays the five shillings he had refused. He never asks what else the drinkers' wages had to carry, or why men doing heavy work wanted the beer. Copy the counting, not the smugness."
    },
    {
     "kind": "dare",
     "h": "Put a year's price on one habit",
     "t": "Pick the thing you buy most automatically. Find last month's total in your banking app, multiply by twelve, and send that number to one friend with no explanation."
    }
   ],
   "recalls": [
    [
     "The drinkers spent four or five shillings a week on beer. What did Franklin know about the price that they didn't act on?",
     "A pint cost three half-pence, and the same three half-pence bought water gruel with pepper, bread and butter. Same money, a breakfast instead of a drink."
    ],
    [
     "Why did Franklin pay the five shillings he had refused, even though the master backed him?",
     "They wrecked his type whenever he left the room and blamed the chappel ghost. Even the master's protection could not stop it, so he paid rather than keep fighting."
    ]
   ],
   "pic": "\u003crect x=\"50\" y=\"40\" width=\"170\" height=\"170\" rx=\"16\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linejoin=\"round\"/>\u003cpath d=\"M220 85c42 0 42 66 0 66\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linecap=\"round\"/>\u003cpath d=\"M135 85c30 38 42 56 42 70a42 42 0 0 1-84 0c0-14 12-32 42-70z\" fill=\"var(--pop)\"/>"
  },
  {
   "id": "franklins-autobiography-i-conceive-i-apprehend",
   "book": "franklins-autobiography",
   "topic": "conversation",
   "where": "Ch. 2",
   "title": "He won arguments he admits he didn't deserve",
   "hook": "So he deleted two words from his vocabulary and started persuading people instead.",
   "panels": [
    {
     "kind": "say",
     "t": "Franklin is a teenager teaching himself out of whatever books he can get. He picks up an English grammar, maybe Greenwood's. At the back sit two small sketches of rhetoric and logic, and the logic one closes with a *sample Socratic dispute*. He is hooked.",
     "v": {
      "is": "flow",
      "steps": [
       "Grammar book, back pages",
       "A sketch of logic",
       "One Socratic dispute",
       "Xenophon on Socrates"
      ]
     }
    },
    {
     "kind": "say",
     "t": "He drops flat contradiction and puts on the humble inquirer. Questions only. He gets good at it, *artful and expert*, good enough to walk people who know more than him into concessions whose consequences they never saw coming.",
     "v": {
      "is": "cols",
      "a": [
       "Dropped",
       "abrupt contradiction",
       "positive argumentation"
      ],
      "b": [
       "Put on",
       "the humble inquirer",
       "the doubter"
      ]
     }
    },
    {
     "kind": "ask",
     "q": "After years of winning arguments this way, what did Franklin do with the method?",
     "opts": [
      "Kept it up and grew even more expert at it",
      "Dropped it but kept the hedging words",
      "Used it in anonymous pieces for his brother's paper"
     ],
     "best": 1,
     "why": "He let the cross-examination go. It had won him concessions people never foresaw and victories he says neither he nor his cause always deserved. He kept only the modest wording."
    },
    {
     "kind": "say",
     "t": "He lets it go. Over a few years the cross-examination fades and one habit stays: never sounding sure. Out go \"certainly\" and \"undoubtedly\" and anything with that air of positiveness. In come \"I conceive,\" \"it appears to me,\" and *\"it is so, if I am not mistaken.\"*",
     "v": {
      "is": "cols",
      "a": [
       "Cut",
       "certainly",
       "undoubtedly",
       "any air of positiveness"
      ],
      "b": [
       "Said instead",
       "I conceive",
       "it appears to me",
       "it is so, if I am not mistaken"
      ]
     }
    },
    {
     "kind": "say",
     "t": "His reasoning is cold. Sound certain and you invite contradiction and lose a candid hearing before you start. Sensible people who dislike disputes will quietly *leave you undisturbed in your error*. Hedged, the same claim still gets heard.",
     "v": {
      "is": "big",
      "n": "2",
      "cap": "certainty words he dropped"
     }
    },
    {
     "kind": "how",
     "h": "Talk like you might be wrong",
     "steps": [
      "*Cut two words.* Delete \"certainly\" and \"undoubtedly\" from your next message. Add \"obviously\" to the list. Nothing else changes.",
      "*Hedge the claim, not the facts.* \"It appears to me the date slips, because the vendor hasn't answered since Tuesday.\"",
      "*Ask before correcting.* Try \"What am I missing here?\" instead of \"That's wrong.\"",
      "*Check what you're collecting.* If you're hunting concessions instead of information, you've slipped back into his old game."
     ]
    },
    {
     "kind": "real",
     "t": "It's Franklin's own memoir, looking back on his teens with nobody left to contradict him. He admits the earlier method won victories he didn't deserve. Hedging has limits: on a safety point, say it straight. And people with little standing get read as unsure rather than modest. He doesn't say how often it failed."
    },
    {
     "kind": "dare",
     "h": "Delete one certainty word",
     "t": "Before you send the next message where you disagree with someone, swap a certainty word for \"it appears to me.\" Then ask one question and let them answer first."
    }
   ],
   "recalls": [
    [
     "Franklin had mastered the Socratic cross-examination. Why did he give it up?",
     "It drew people into concessions they didn't see coming and produced victories he admits neither he nor his cause always deserved. He kept only the modest wording."
    ],
    [
     "By Franklin's account, what does a dogmatical manner cost you?",
     "It provokes contradiction and prevents a candid hearing. Sensible people who dislike disputes will simply leave you undisturbed in the possession of your error."
    ]
   ],
   "pic": "\u003cpath d=\"M44 24h232a20 20 0 0 1 20 20v112a20 20 0 0 1-20 20h-136l-48 40 6-40H44a20 20 0 0 1-20-20V44a20 20 0 0 1 20-20z\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linejoin=\"round\"/>\u003cline x1=\"66\" y1=\"80\" x2=\"254\" y2=\"80\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linecap=\"round\"/>\u003cline x1=\"66\" y1=\"124\" x2=\"200\" y2=\"124\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linecap=\"round\"/>\u003cline x1=\"52\" y1=\"142\" x2=\"216\" y2=\"104\" stroke=\"var(--pop)\" stroke-width=\"12\" stroke-linecap=\"round\"/>"
  },
  {
   "id": "franklins-autobiography-emptying-the-pocket-for-whitef",
   "book": "franklins-autobiography",
   "topic": "money",
   "where": "Ch. 11",
   "title": "He resolved to give nothing, then gave the gold too",
   "hook": "In his pocket: coppers, three or four silver dollars, five pistoles in gold. The whole lot went in the dish.",
   "panels": [
    {
     "kind": "say",
     "t": "It's 1739. Whitefield has arrived from Ireland and begins preaching to whoever will stand and listen. He abuses his hearers to their faces, assuring them they are naturally *half beasts and half devils*. They admire and respect him for it. Franklin keeps turning up to watch.",
     "v": {
      "is": "chat",
      "lines": [
       [
        "them",
        "You are naturally half beasts and half devils."
       ]
      ]
     }
    },
    {
     "kind": "say",
     "t": "Whitefield wants an orphan house in Georgia, where orphans would be supported and educated. Franklin's advice: build it here and bring the children to it. Whitefield rejects the counsel, so Franklin resolves to give nothing. Then the sermon works on him: coppers, then silver, then *the whole pocket, gold and all*.",
     "v": {
      "is": "flow",
      "steps": [
       "Resolved: give nothing",
       "The coppers",
       "Then the silver",
       "Gold and all"
      ]
     }
    },
    {
     "kind": "ask",
     "q": "Another man came to the same sermon with his pockets deliberately empty. What did he do?",
     "opts": [
      "Sat still and gave nothing, which is what he came for",
      "Asked the man next to him for a loan",
      "Promised a sum and sent it round the next morning"
     ],
     "best": 1,
     "why": "The preaching got to him too. Towards the end he badly wanted to give, so he turned to the neighbour standing near him and tried to borrow the money."
    },
    {
     "kind": "say",
     "t": "The neighbour says no. He would lend Hopkinson money any other day, he says, but not tonight, not while he is in this state. So the pockets stay empty, because that decision got made *at home, where nobody was preaching*.",
     "v": {
      "is": "chat",
      "lines": [
       [
        "you",
        "Lend me something? I want to give."
       ],
       [
        "them",
        "At any other time, Friend Hopkinson, I would lend to thee freely."
       ],
       [
        "them",
        "But not now, for thee seems to be out of thy right senses."
       ]
      ]
     }
    },
    {
     "kind": "say",
     "t": "Two men at one sermon. Franklin trusted his resolve in the room and lost his coppers, his three or four silver dollars and five pistoles in gold. Hopkinson moved the decision back to his own house, before he left. His nerve broke too, and *it made no difference*.",
     "v": {
      "is": "cols",
      "a": [
       "Franklin",
       "Decided in the room",
       "Coppers, then silver, then gold and all"
      ],
      "b": [
       "Hopkinson",
       "Decided at home",
       "Pockets empty before he set out"
      ]
     }
    },
    {
     "kind": "how",
     "h": "Beat a pitch you know will work on you",
     "steps": [
      "*Empty the wallet before you go.* Card at home, a set amount of cash in. Decide while you're bored, not mid pitch.",
      "*Put a number on record.* Text a friend before you leave: \"I'm giving $20 tonight, no more. Hold me to it.\"",
      "*Say the same day rule out loud.* \"I never decide the day I hear about it. Send me the link and I'll answer tomorrow.\"",
      "*Treat borrowing as the alarm.* Reaching for someone else's card means the pitch is working. Step outside for five minutes."
     ]
    },
    {
     "kind": "real",
     "t": "Franklin's own account, and a friendly one: he printed Whitefield's sermons and never doubted the man's honesty. Hopkinson's side comes to us only through Franklin. The children in Georgia were really left with nobody, so some of those collections deserved the money. An empty pocket can also be a dodge."
    },
    {
     "kind": "dare",
     "h": "Empty your pockets first",
     "t": "Before the next thing built to move you, a sale, a pitch, a fundraiser, leave the card at home and carry a set amount of cash. See what you decide."
    }
   ],
   "recalls": [
    [
     "Franklin had decided to give Whitefield nothing. Why did his pocket end up empty?",
     "The decision was left to the room. He softened in stages: the coppers, then the silver, then everything, five pistoles in gold included."
    ],
    [
     "Hopkinson wanted to give too, and could not. What had he done differently from Franklin?",
     "He emptied his pockets at home, before the sermon. When his nerve broke he had to beg a loan, and the one man he asked said no."
    ]
   ],
   "pic": "\u003cellipse cx=\"160\" cy=\"140\" rx=\"120\" ry=\"28\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"12\"/>\u003cpath d=\"M40 140c0 44 54 72 120 72s120-28 120-72\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linecap=\"round\"/>\u003ccircle cx=\"104\" cy=\"72\" r=\"26\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"10\"/>\u003ccircle cx=\"162\" cy=\"100\" r=\"17\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"10\"/>\u003ccircle cx=\"206\" cy=\"50\" r=\"24\" fill=\"none\" stroke=\"var(--pop)\" stroke-width=\"13\"/>"
  },
  {
   "id": "franklins-autobiography-rewriting-the-spectator",
   "book": "franklins-autobiography",
   "topic": "interesting",
   "where": "Ch. 2",
   "title": "He owned volume three and nothing else",
   "hook": "He worked at a press, argued for sport, and taught himself to write from one stray volume.",
   "panels": [
    {
     "kind": "say",
     "t": "Franklin works in a printing house and is fond of argument. He and John Collins fall out over whether women should be educated. Collins says it is improper, that they're *naturally unequal to it*. Franklin takes the contrary side, partly for sport. Three or four letters pass each way. Then his father finds the papers.",
     "v": {
      "is": "chat",
      "lines": [
       [
        "them",
        "Educating the female sex? Improper. They're naturally unequal to it."
       ],
       [
        "you",
        "I'll take the contrary side, partly for dispute's sake."
       ]
      ]
     }
    },
    {
     "kind": "say",
     "t": "His father skips the argument. He says the spelling and punctuation are fine, credit the printing house, but the expression, the order and the clearness *fall far short*, and he gives examples. Franklin agrees. Around this time he comes across an odd volume of the Spectator. Number three. He reads it over and over.",
     "v": {
      "is": "cols",
      "a": [
       "He got right",
       "Spelling",
       "Punctuation, learned at the press"
      ],
      "b": [
       "He fell short",
       "Elegance of expression",
       "Method",
       "Plain clearness"
      ]
     }
    },
    {
     "kind": "ask",
     "q": "Franklin wants to write like the Spectator. He owns one volume. What does he do with it?",
     "opts": [
      "Copies the whole volume out by hand, word for word",
      "Hints each sentence, then rebuilds it days later",
      "Memorises the best essays and recites them each morning"
     ],
     "best": 1,
     "why": "He wrote a short hint for the point of each sentence, left them for days, then rebuilt the essay with the book shut. Then he compared, and the gaps were his faults."
    },
    {
     "kind": "say",
     "t": "He takes one essay and writes a short hint for the point of each sentence. He *lays the hints aside for days*. Then, with the book shut, he writes the whole piece again from those hints. Then he opens the book and hunts for the gaps.",
     "v": {
      "is": "flow",
      "steps": [
       "Hint every sentence",
       "Lay them aside for days",
       "Rewrite it, book shut",
       "Compare and list the gaps"
      ]
     }
    },
    {
     "kind": "say",
     "t": "The gaps named themselves. Short of words, so he turned the tales into verse and, once he'd forgotten the prose, back again. Weak on order, so he shuffled his hints into confusion and weeks later put them in the best order. *Each drill hit one named fault*.",
     "v": {
      "is": "big",
      "n": "No. 3",
      "cap": "The one volume he owned, read over and over."
     }
    },
    {
     "kind": "how",
     "h": "Rebuild one page you wish you'd written",
     "steps": [
      "*Pick one page you admire.* A newsletter, a review, one email that landed. Short enough to rebuild in twenty minutes.",
      "*Write one hint per sentence.* Three or four words, the point only, never the phrasing. Then close the tab for three days.",
      "*Rebuild it blind,* then read both side by side and list every gap: wrong word, wrong order, three sentences doing one job.",
      "*Ask someone to mark it.* \"Which sentence did you have to read twice?\" Fix that one first."
     ]
    },
    {
     "kind": "real",
     "t": "Franklin's own memoir, looking back. He is the only witness to his progress, dates it only as \"about this time\", and admits his wins were \"particulars of small import\". Say it plainly: Collins argued women were naturally unequal to study. That was wrong then, and Franklin argued the other side."
    },
    {
     "kind": "dare",
     "h": "Hint a paragraph tonight",
     "t": "Find one paragraph you wish you'd written. Write a four word hint for each sentence. Close the tab. In three days rebuild it from the hints, then name one gap."
    }
   ],
   "recalls": [
    [
     "Why did Franklin let his hints sit for days before rebuilding the essay?",
     "So the exact wording faded. Writing it blind forced his own words out, and the comparison showed exactly where his were weaker."
    ],
    [
     "His father named three faults in the writing. Which drill was aimed at arrangement?",
     "Shuffling the hints into confusion and, weeks later, trying to put them back in the best order before writing out full sentences."
    ]
   ],
   "pic": "\u003crect x=\"60\" y=\"24\" width=\"200\" height=\"192\" rx=\"12\" fill=\"var(--bg)\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linejoin=\"round\"/>\u003cline x1=\"96\" y1=\"84\" x2=\"196\" y2=\"84\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linecap=\"round\"/>\u003cline x1=\"96\" y1=\"124\" x2=\"224\" y2=\"124\" stroke=\"var(--pop)\" stroke-width=\"12\" stroke-linecap=\"round\"/>\u003cline x1=\"96\" y1=\"164\" x2=\"168\" y2=\"164\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linecap=\"round\"/>"
  },
  {
   "id": "franklins-autobiography-a-scheme-of-a-number-of-friend",
   "book": "franklins-autobiography",
   "topic": "charisma",
   "where": "Ch. 8",
   "title": "The library he pretended not to invent",
   "hook": "People kept saying no to his library list, until he stopped being the man with the idea.",
   "panels": [
    {
     "kind": "say",
     "t": "Philadelphia has no real bookshop. Nowhere south of Boston does. Printers sell paper, almanacs, ballads and a few common schoolbooks, and that is the whole market. So Franklin's club, the Junto, fixes it privately: they rent a room and *pile everyone's books into it*.",
     "v": {
      "is": "cols",
      "a": [
       "On sale",
       "Paper and almanacs",
       "Ballads",
       "A few schoolbooks"
      ],
      "b": [
       "Not on sale",
       "Books worth studying",
       "Any good shop south of Boston"
      ]
     }
    },
    {
     "kind": "say",
     "t": "Pooling works, so he goes bigger: a public subscription library for the whole city. A conveyancer, Charles Brockden, turns his sketch into articles of agreement people sign. Forty shillings down, ten a year. Franklin starts knocking on doors and runs straight into *objections*.",
     "v": {
      "is": "bars",
      "rows": [
       [
        "Paid down, each",
        40,
        "40 shillings",
        1
       ],
       [
        "Every year after",
        10,
        "10 shillings",
        0
       ]
      ],
      "cap": "What one subscriber signed up for."
     }
    },
    {
     "kind": "ask",
     "q": "Franklin keeps hearing no from men he needs money from. What does he change?",
     "opts": [
      "He cuts the forty shilling fee to widen the pool",
      "He stops calling it his idea",
      "He sends Brockden the scrivener to do the asking"
     ],
     "best": 1,
     "why": "Nobody wants to fund a neighbour climbing above them. He recast it as a scheme of a number of friends who had asked him to go round to likely readers."
    },
    {
     "kind": "say",
     "t": "He puts himself *out of sight*. Now it is *a scheme of a number of friends* who asked him to approach people who love reading. The affair goes smoothly. In the end he finds fifty, mostly young tradesmen, and he used the same move ever after.",
     "v": {
      "is": "big",
      "n": "50",
      "cap": "subscribers, the most he could find in the city"
     }
    },
    {
     "kind": "say",
     "t": "His reasoning is cold and useful. When you need a neighbour's money, being the clever author of the plan *works against you*. Go quiet about whose idea it was and someone vainer will claim it. Then *envy does your bragging*, stripping his borrowed feathers and handing them back.",
     "v": {
      "is": "flow",
      "steps": [
       "Hide the proposer",
       "Help arrives, it gets built",
       "A vainer man claims it",
       "Envy plucks his feathers",
       "Credit lands back with you"
      ]
     }
    },
    {
     "kind": "how",
     "h": "Put yourself out of sight",
     "steps": [
      "*Change the pronoun.* Say \"a few of us have been talking about this\" instead of \"I had an idea I want to run past you.\"",
      "*Make it true first.* Get one or two people to agree before you go round, so the friends in your sentence are real.",
      "*Let a document do the asking.* Brockden drafted Franklin's articles. A page of terms is easier to say yes to than a person.",
      "*Keep quiet proof.* Save the first draft and its date. You can stay silent about authorship without losing it."
     ]
    },
    {
     "kind": "real",
     "t": "This is Franklin's own account, and he recommends the trick himself. No one else's version here. It worked on fifty men who could spare forty shillings; the library lent only to subscribers, one day a week. Where credit turns into pay or grades, put your name on it."
    },
    {
     "kind": "dare",
     "h": "Pitch one thing as \"a few of us\"",
     "t": "Pick something you need help with this week. Ask for it as \"a few of us have been talking about this.\" Make it true: get one person on board first."
    }
   ],
   "recalls": [
    [
     "Why did being the visible proposer make people less willing to subscribe?",
     "They were being asked for money to raise a neighbour's standing above their own. Taking him out of the pitch removed the thing they resented."
    ],
    [
     "Franklin says giving up the credit is only temporary. What does he expect to happen next?",
     "Someone vainer will claim the idea. Other people, out of envy, will strip that false credit off him and return it to whoever actually earned it."
    ]
   ],
   "pic": "\u003cg fill=\"var(--bg)\" stroke=\"var(--ink)\" stroke-width=\"10\" stroke-linejoin=\"round\">\u003crect x=\"36\" y=\"158\" width=\"248\" height=\"46\" rx=\"6\"/>\u003crect x=\"54\" y=\"106\" width=\"212\" height=\"46\" rx=\"6\"/>\u003c/g>\u003crect x=\"36\" y=\"46\" width=\"248\" height=\"46\" rx=\"6\" fill=\"var(--bg)\" stroke=\"var(--pop)\" stroke-width=\"12\" stroke-linejoin=\"round\"/>\u003cline x1=\"74\" y1=\"166\" x2=\"74\" y2=\"196\" stroke=\"var(--ink)\" stroke-width=\"8\" stroke-linecap=\"round\"/>\u003cline x1=\"74\" y1=\"54\" x2=\"74\" y2=\"84\" stroke=\"var(--pop)\" stroke-width=\"8\" stroke-linecap=\"round\"/>"
  },
  {
   "id": "franklins-autobiography-chess-for-italian-grammar",
   "book": "franklins-autobiography",
   "topic": "discipline",
   "where": "Ch. 10",
   "title": "He made chess pay rent in Italian grammar",
   "hook": "An acquaintance kept luring him from his books. So he set a price on every game.",
   "panels": [
    {
     "kind": "say",
     "t": "It's 1733. Franklin teaches himself French until he can read it with ease, then starts on Italian. An acquaintance who is also learning Italian keeps tempting him into chess. The games *eat the hours* he had spare for study, and he keeps playing.",
     "v": {
      "is": "cols",
      "a": [
       "The plan",
       "French: reads it with ease already.",
       "Italian: next."
      ],
      "b": [
       "The reality",
       "Chess.",
       "Chess.",
       "Chess."
      ]
     }
    },
    {
     "kind": "say",
     "t": "The study time keeps vanishing. So Franklin *refuses to play any more games at all*, except on one condition. Whatever that condition is, it has to be agreed up front, and it will hang over every single game the two of them play.",
     "v": {
      "is": "flow",
      "steps": [
       "Chess eats his study time",
       "He stops playing",
       "Unless one condition",
       "Agreed for every game"
      ]
     }
    },
    {
     "kind": "ask",
     "q": "What was Franklin's condition for playing chess at all?",
     "opts": [
      "The loser buys the next book they study from",
      "The winner sets the loser Italian homework",
      "They speak only Italian for the whole game"
     ],
     "best": 1,
     "why": "The victor in every game could impose a task: parts of the grammar by heart, or translations. The loser performed it on honour, before they next met."
    },
    {
     "kind": "say",
     "t": "The victor could set the task. Parts of the grammar to be got by heart, or a translation. No referee: the loser performed it *upon honour*, before the next meeting. They played *pretty equally*, so the tasks landed on both of them.",
     "v": {
      "is": "big",
      "n": "50/50",
      "cap": "They played pretty equally, so both men kept paying."
     }
    },
    {
     "kind": "say",
     "t": "In Franklin's words, they *beat one another into that language*. The chess stopped competing with the Italian and started feeding it. Whoever lost went away with grammar to memorise, and the man who kept pulling him from his books was setting half the work.",
     "v": {
      "is": "flow",
      "steps": [
       "Temptation turns up",
       "Set the stake first",
       "Play",
       "Loser pays by next time"
      ]
     }
    },
    {
     "kind": "how",
     "h": "Charge your distraction a tax",
     "steps": [
      "*Pick the one thing that eats your study time.* A game, a gym partner, the friend who texts at 9pm. One thing, not a list.",
      "*Name the price out loud before you start.* \"I'm in, but the loser does twenty flashcards before we play again.\"",
      "*Make the task small and checkable.* One page translated, ten terms, one problem from the set. Vague stakes get quietly skipped.",
      "*Keep it on honour, not on an app.* If they don't pay, just say \"Let's settle last week's first\" and wait."
     ]
    },
    {
     "kind": "real",
     "t": "This is Franklin's own account, and the acquaintance never gets a name or a say. He doesn't tell us how long the deal ran, or whether anyone skipped a task. It worked because both men already wanted Italian. On someone who doesn't, you are just a nag with a chessboard."
    },
    {
     "kind": "dare",
     "h": "Put a price on one game",
     "t": "Next time someone pulls you away from work, say yes with a condition attached, and get them to agree before you start. Then actually do the task when you lose."
    }
   ],
   "recalls": [
    [
     "Chess was eating Franklin's study time. What did his one condition change about that?",
     "Every game now ended with a task: grammar by heart or a translation, done on honour before the next meeting. Hours at the board produced Italian instead of costing it."
    ],
    [
     "What made the arrangement work on both players rather than only one?",
     "They played pretty equally, so wins and losses split roughly evenly. Each man performed tasks the other had set, and both were pushed into the language."
    ]
   ],
   "pic": "\u003crect x=\"70\" y=\"198\" width=\"180\" height=\"28\" rx=\"14\" fill=\"var(--ink)\"/>\u003cpath d=\"M110 194c4-46 40-56 40-92h20c0 36 36 46 40 92z\" fill=\"var(--ink)\"/>\u003crect x=\"118\" y=\"84\" width=\"84\" height=\"22\" rx=\"11\" fill=\"var(--ink)\"/>\u003ccircle cx=\"160\" cy=\"48\" r=\"32\" fill=\"none\" stroke=\"var(--pop)\" stroke-width=\"12\" stroke-linecap=\"round\"/>"
  },
  {
   "id": "franklins-autobiography-ask-everybody",
   "book": "franklins-autobiography",
   "topic": "conversation",
   "where": "Ch. 13",
   "title": "The preacher wanted Franklin's donor list",
   "hook": "Franklin refused him twice. What he gave instead got the meeting-house built.",
   "panels": [
    {
     "kind": "say",
     "t": "The Rev. Gilbert Tennent has a congregation, gathered from Mr. Whitefield's old followers, and nowhere to put it. He comes to Franklin, who is known in the city for getting subscriptions out of people, and asks him to go collect for it. Franklin *flatly refuses*.",
     "v": {
      "is": "chat",
      "lines": [
       [
        "them",
        "Come round the city with me and help collect for the new meeting-house."
       ],
       [
        "you",
        "No. I've asked my neighbours for money far too often already."
       ]
      ]
     }
    },
    {
     "kind": "say",
     "t": "Fine, says Tennent: then give me a list. Just the names of people you know to be generous. Franklin won't. Those people said yes to him, and he's *not handing them over* to be worried by other beggars. Tennent tries once more. Can he at least have advice?",
     "v": {
      "is": "cols",
      "a": [
       "He asked for",
       "Franklin's time, out collecting",
       "Franklin's list of generous names",
       "Franklin's advice"
      ],
      "b": [
       "He got",
       "No",
       "No",
       "Three sentences"
      ]
     }
    },
    {
     "kind": "ask",
     "q": "Franklin names three groups to ask, in order. What is the third and last one?",
     "opts": [
      "Ask the generous ones first and stop there",
      "Ask even the people you're certain will refuse",
      "Show the doubtful a list of who has already given"
     ],
     "best": 1,
     "why": "Do not neglect the ones you are sure will give nothing, Franklin said, because in some of them you may be mistaken."
    },
    {
     "kind": "say",
     "t": "Sure yesses first. Then the doubtful, and show them the list of who has already given. Then, last, the people certain to refuse. Tennent laughs, thanks him, and asks *everybody*. He raises a much larger sum than he expected, enough for the meeting-house in Arch Street.",
     "v": {
      "is": "big",
      "n": "3",
      "cap": "Groups Franklin named. Tennent went after all three."
     }
    },
    {
     "kind": "say",
     "t": "The order does two jobs. Early yesses become *evidence you show* the next person. And the last group is the one everyone skips, where the whole gain is hiding, because \"sure\" is only a guess you made about someone you never asked.",
     "v": {
      "is": "flow",
      "steps": [
       "Ask the certain yesses",
       "Show maybes the list",
       "Ask the certain noes",
       "Some of them say yes"
      ]
     }
    },
    {
     "kind": "how",
     "h": "Work the ask in Franklin's order",
     "steps": [
      "*Write three columns.* Sure yes, maybe, no chance. Every name goes in one, including the ones you'd be embarrassed to approach.",
      "*Start with the sure yesses.* Their names are what you show the next group, so write every one of them down.",
      "*Show the maybes the list.* \"Here's who's in so far.\" Then stop talking and let them read it.",
      "*Ask the no column anyway.* \"I figured this wasn't your thing, but I'd rather ask than assume.\""
     ]
    },
    {
     "kind": "real",
     "t": "This is Franklin's own account, and he comes out of it well. We never learn how much Tennent raised, or how many said no. The advice suited a preacher calling on people face to face. Franklin also drew a line: he would not hand over other people's names."
    },
    {
     "kind": "dare",
     "h": "Ask one person from the no column",
     "t": "Think of the person you're sure will say no to your project, club, or fundraiser. Ask them this week. Try: \"I assumed you'd pass, but I didn't want to assume.\""
    }
   ],
   "recalls": [
    [
     "Why did Franklin tell Tennent to ask people who were certain to refuse?",
     "Because that certainty is only a guess. Franklin said in some of them you may be mistaken, and asking everybody got Tennent far more than he expected."
    ],
    [
     "In Franklin's order of asking, what is the list of earlier donors actually for?",
     "To show the doubtful. He put the sure yesses first precisely so there would be real names to put in front of the uncertain people next."
    ]
   ],
   "pic": "\u003cpath d=\"M34 112L160 34l126 78\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\u003crect x=\"62\" y=\"112\" width=\"196\" height=\"104\" rx=\"6\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"12\"/>\u003crect x=\"90\" y=\"140\" width=\"34\" height=\"34\" rx=\"4\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"10\"/>\u003crect x=\"196\" y=\"140\" width=\"34\" height=\"34\" rx=\"4\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"10\"/>\u003cpath d=\"M140 216v-48a20 20 0 0 1 40 0v48\" fill=\"none\" stroke=\"var(--pop)\" stroke-width=\"12\" stroke-linecap=\"round\"/>"
  },
  {
   "id": "franklins-autobiography-governor-keith-s-letters",
   "book": "franklins-autobiography",
   "topic": "money",
   "where": "Ch. 6",
   "title": "The governor's letters were never in the bag",
   "hook": "He crossed the Atlantic on a promise. Then the mail bag came out.",
   "panels": [
    {
     "kind": "say",
     "t": "Governor Keith keeps having young Franklin to the house, and setting him up in London is always spoken of as settled. Letters of introduction to his friends. A letter of credit for press, types and paper. Franklin calls for them on the days named. *A later day is always named next.*",
     "v": {
      "is": "chat",
      "lines": [
       [
        "you",
        "I've come for the letters."
       ],
       [
        "them",
        "Come again. They'll be ready then."
       ]
      ]
     }
    },
    {
     "kind": "say",
     "t": "At Newcastle the secretary comes out with apologies. The governor is tied up in business of the utmost importance and can't see him, but the letters will be sent on board. Franklin asks the captain for them later. All thrown in the bag together, the captain says, *can't be got at yet*.",
     "v": {
      "is": "flow",
      "steps": [
       "Call for the letters",
       "Come back another day",
       "Nothing at Newcastle",
       "Sent on board, he says",
       "Still in the bag"
      ]
     }
    },
    {
     "kind": "ask",
     "q": "In the Channel he picks six or seven likely letters out of the bag. What's in them?",
     "opts": [
      "The stationer paid out but at a punishing rate of interest",
      "None were Keith's; one came from a swindler, Riddlesden",
      "Keith's letter was real but the stationer wouldn't honour it"
     ],
     "best": 1,
     "why": "None were Keith's. Franklin had picked by handwriting and guessed wrong. One was from Riddlesden, an attorney the stationer called a compleat rascal and refused to deal with."
    },
    {
     "kind": "say",
     "t": "He handed one to a stationer and said it came from Governor Keith. *\"I don't know such a person.\"* The man opened it, saw Riddlesden's name, called him a compleat rascal, pushed the letter back into Franklin's hand and turned away to serve a customer. None of the six or seven were Keith's.",
     "v": {
      "is": "chat",
      "lines": [
       [
        "you",
        "A letter for you, from Governor Keith."
       ],
       [
        "them",
        "I don't know such a person."
       ],
       [
        "them",
        "Oh. This is from Riddlesden. A compleat rascal."
       ]
      ]
     }
    },
    {
     "kind": "say",
     "t": "Franklin found Denham, the Quaker merchant from the ship, and told him everything. Denham laughed at the idea of a letter of credit: Keith had no credit to give. He handed out expectations because he wanted to please everybody. *Warmth cost him nothing.* Franklin was in London with fifteen pistoles.",
     "v": {
      "is": "cols",
      "a": [
       "In hand",
       "Fifteen pistoles",
       "Denham's friendship",
       "A stranger's letter"
      ],
      "b": [
       "Promised",
       "A letter of credit",
       "Being set up as a printer",
       "\"A fixed thing\""
      ]
     }
    },
    {
     "kind": "how",
     "h": "Don't sail on a promise",
     "steps": [
      "*Ask for the object, not the date.* \"Can you send the signed version today? I'd rather hold the paper than hold a date.\"",
      "*Write down what counts as having it.* Signed offer, money in the account, keys in your hand. Nothing softer than that counts.",
      "*Ask one person who has dealt with them.* Denham needed one conversation to tell Franklin that Keith had nothing to lend.",
      "*Pick a walk-away date and say it out loud.* \"If it's not here by Friday, I'm taking the other option.\""
     ]
    },
    {
     "kind": "real",
     "t": "This is Franklin's own account, written years later, and Keith never answers it. Franklin still grants that Keith was a good governor for the people and planned several of their best laws. Note too: Franklin kept a stranger's letter and passed it to Hamilton. Don't copy that part."
    },
    {
     "kind": "dare",
     "h": "Ask for the thing, not the date",
     "t": "Pick one promise you're counting on. Message the person: \"Can you send me the written version this week?\" If the answer is another date, start a backup plan tonight."
    }
   ],
   "recalls": [
    [
     "Keith was friendly, kept inviting Franklin over, and spoke of the plan as settled. Why wasn't any of that evidence?",
     "Warmth was free for him. Having little to give, he gave expectations. The only evidence would have been the letters themselves in Franklin's hand."
    ],
    [
     "The captain says your papers are in the bag with everyone else's. What does this story say to do?",
     "Open the bag before you commit. Franklin took the captain's word and only checked in the Channel, when turning back was no longer possible."
    ]
   ],
   "pic": "\u003crect x=\"28\" y=\"54\" width=\"264\" height=\"152\" rx=\"10\" fill=\"var(--bg)\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linejoin=\"round\"/>\u003cpolyline points=\"34,62 160,148 286,62\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\u003ccircle cx=\"160\" cy=\"168\" r=\"28\" fill=\"none\" stroke=\"var(--pop)\" stroke-width=\"12\" stroke-linecap=\"round\"/>"
  },
  {
   "id": "franklins-autobiography-the-cod-out-of-the-frying-pan",
   "book": "franklins-autobiography",
   "topic": "interesting",
   "where": "Ch. 4",
   "title": "The cod that argued him out of his principles",
   "hook": "He called catching a fish unprovoked murder. Then one came hot out of the frying pan.",
   "panels": [
    {
     "kind": "say",
     "t": "First voyage out of Boston. The ship sits becalmed off Block Island and the crew starts hauling cod over the side, a great many of them. Franklin eats no animal food. Taking a fish, he thinks, is *a kind of unprovoked murder*. None of them ever harmed him.",
     "v": {
      "is": "cols",
      "a": [
       "His rule",
       "No animal food, following his master Tryon",
       "Catching a fish counts as murder"
      ],
      "b": [
       "The deck",
       "Becalmed off Block Island",
       "Cod hauled up a great many"
      ]
     }
    },
    {
     "kind": "say",
     "t": "Then the cod comes hot out of the frying pan, and it smells admirably well. He used to be a great lover of fish. He stands there *balancing principle against inclination*: an argument he believes, and a nose that flatly disagrees.",
     "v": {
      "is": "flow",
      "steps": [
       "Cod out of the frying pan",
       "It smells admirably well",
       "Principle vs inclination",
       "He balances some time"
      ]
     }
    },
    {
     "kind": "ask",
     "q": "He believed catching fish was murder. What let him eat the cod anyway?",
     "opts": [
      "The crew mocked him until he gave in",
      "He'd seen smaller fish inside their stomachs",
      "He decided a single meal wouldn't count as breaking it"
     ],
     "best": 1,
     "why": "Fish eat fish, he decided, so eating them was fair. He dined heartily, then wrote that a reasonable creature can make a reason for anything it wants."
    },
    {
     "kind": "say",
     "t": "He remembers something: when the fish were opened, smaller fish were taken out of their stomachs. So, *if you eat one another, I don't see why we mayn't eat you*. He dined upon cod very heartily, and went back to eating with other people.",
     "v": {
      "is": "chat",
      "lines": [
       [
        "you",
        "If you eat one another, I don't see why we mayn't eat you."
       ]
      ]
     }
    },
    {
     "kind": "say",
     "t": "Franklin doesn't pretend he was persuaded. He notes how *convenient* it is to be a reasonable creature, since it lets you find or make a reason for anything you already want. The reason arrived after the smell, not before. That order is the whole tell.",
     "v": {
      "is": "cols",
      "a": [
       "Felt first",
       "The smell off the pan",
       "An old love of fish"
      ],
      "b": [
       "Found after",
       "Fish eat fish",
       "So eating them is fair"
      ]
     }
    },
    {
     "kind": "how",
     "h": "Catch the reason that shows up late",
     "steps": [
      "*Write the rule down before you're hungry.* One line, with the exceptions you'll allow in advance.",
      "*Timestamp the argument.* Ask: would this have convinced me yesterday, before I wanted it?",
      "*Say it out loud.* \"I'm about to break my own rule, and here's my excuse.\" Excuses sound thinner spoken.",
      "*If it survives a day, change the rule on purpose.* Rewrite it openly instead of sneaking past the old one."
     ]
    },
    {
     "kind": "real",
     "t": "This is Franklin's own memoir, told in hindsight by a man who liked making himself look wry. One account, no other version of the meal. He isn't mocking vegetarians; he says he kept several Lents strictly. And a late argument can still be correct. Odd timing is a reason to check, not to dismiss."
    },
    {
     "kind": "dare",
     "h": "Name tomorrow's excuse today",
     "t": "Pick one rule you keep breaking. Write the exact excuse you'll use next time in your notes app. When it turns up, you'll recognise the wording."
    }
   ],
   "recalls": [
    [
     "Franklin's point that fish eat each other may well be sound. Why is it still worth being suspicious of?",
     "Because it only occurred to him once the cod was fried and smelling good. The timing is the warning, not the logic."
    ],
    [
     "What did Franklin mean by calling himself a \"reasonable creature\"?",
     "Dry self mockery. Reason let him find or make a justification for whatever he had already decided he wanted to do."
    ]
   ],
   "pic": "\u003cpath d=\"M50 130 Q150 215 250 130\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"14\" stroke-linecap=\"round\"/>\u003cline x1=\"250\" y1=\"130\" x2=\"305\" y2=\"102\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linecap=\"round\"/>\u003cellipse cx=\"150\" cy=\"116\" rx=\"62\" ry=\"24\" fill=\"var(--pop)\"/>\u003cpolygon points=\"94,116 50,90 50,142\" fill=\"var(--pop)\"/>\u003ccircle cx=\"188\" cy=\"108\" r=\"6\" fill=\"var(--bg)\"/>"
  },
  {
   "id": "franklins-autobiography-prayers-before-the-rum",
   "book": "franklins-autobiography",
   "topic": "other",
   "where": "Ch. 17",
   "title": "They skipped prayers. They never skipped the rum.",
   "hook": "Franklin's chaplain was losing his congregation to a daily gill. One sentence fixed it.",
   "panels": [
    {
     "kind": "say",
     "t": "Winter on the frontier. Franklin's chaplain is a zealous Presbyterian, Mr. Beatty, and he has a complaint. The men do not generally come to his prayers. Not to his exhortations either. *Most of them don't bother to show up.*",
     "v": {
      "is": "chat",
      "lines": [
       [
        "them",
        "The men do not generally attend my prayers."
       ]
      ]
     }
    },
    {
     "kind": "say",
     "t": "When they enlisted, the men were promised pay, provisions, and a gill of rum a day. It goes out half in the morning, half in the evening. For that, Franklin notices, they are *perfectly punctual*. Same men. Same camp. Nobody is late for the rum.",
     "v": {
      "is": "cols",
      "a": [
       "Prayers",
       "Thin crowd",
       "Exhortations skipped"
      ],
      "b": [
       "Rum",
       "Half in the morning",
       "Half in the evening",
       "Everybody, on time"
      ]
     }
    },
    {
     "kind": "ask",
     "q": "Franklin had one suggestion for Mr. Beatty. What was it?",
     "opts": [
      "Punish the absentees, the way some military laws allowed",
      "Make the minister the man who hands out the rum",
      "Preach shorter sermons and hold them out in the open"
     ],
     "best": 1,
     "why": "Beatty became steward of the rum and dealt it out only just after prayers. Franklin wrote that prayers were never more punctually attended. The rum line had become the prayer line."
    },
    {
     "kind": "say",
     "t": "Franklin puts it to him gently. It may be below the dignity of his profession to act as steward of the rum, but if he deals it out *only just after prayers*, he will have them all about him. Beatty likes the thought and takes the job.",
     "v": {
      "is": "flow",
      "steps": [
       "Prayers begin",
       "Amen",
       "Beatty lifts the measure",
       "Half a gill each"
      ]
     }
    },
    {
     "kind": "say",
     "t": "A few hands help him measure the liquor. Franklin's verdict: never were prayers more generally and more punctually attended. He thought it better than the punishments some military laws allowed for skipping service. *The habit already existed.* He just moved the door to the other side of it.",
     "v": {
      "is": "big",
      "n": "2x a day",
      "cap": "rum served, now prayers right before"
     }
    },
    {
     "kind": "how",
     "h": "Bolt your thing onto a line that forms",
     "steps": [
      "*Find the line people already stand in.* The Friday lunch, the standup, the pizza. Attendance there is already solved.",
      "*Put your thing immediately before it,* never after. People stay for what is still coming, not for what they already got.",
      "*Ask whoever owns that moment.* \"Can I have five minutes right before you hand out the pizza?\"",
      "*Keep it short.* The men waited through prayers for the rum right after. Make people glad they stayed, not trapped."
     ]
    },
    {
     "kind": "real",
     "t": "This is Franklin's own memoir, and his is the only voice in it. Beatty never says how it felt, and no soldier does either. Note the edge: the rum was promised to them with their pay. Making people stand through prayers to collect what they are owed is pressure. Don't copy that part."
    },
    {
     "kind": "dare",
     "h": "Move your thing in front of theirs",
     "t": "Pick one thing nobody attends. Find the moment your group already shows up for on time, and ask to go right before it. \"Five minutes, then we eat.\""
    }
   ],
   "recalls": [
    [
     "Why did handing Beatty the rum fix attendance, when military law offered punishment as the usual remedy?",
     "The men already came punctually for the rum. Prayers were placed right before it, so an existing habit carried the attendance instead of force."
    ],
    [
     "You want people at a weekly review nobody attends. What do you look for first?",
     "A moment they already arrive for on time, and permission to take the few minutes just before it. Keep it short, and don't hold back anything they are owed."
    ]
   ],
   "pic": "\u003crect x=\"34\" y=\"36\" width=\"196\" height=\"168\" rx=\"40\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linejoin=\"round\"/>\u003cline x1=\"36\" y1=\"92\" x2=\"228\" y2=\"92\" stroke=\"var(--ink)\" stroke-width=\"10\" stroke-linecap=\"round\"/>\u003cline x1=\"36\" y1=\"148\" x2=\"228\" y2=\"148\" stroke=\"var(--ink)\" stroke-width=\"10\" stroke-linecap=\"round\"/>\u003cpath d=\"M230 158h42v28\" fill=\"none\" stroke=\"var(--pop)\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\u003ccircle cx=\"272\" cy=\"212\" r=\"9\" fill=\"var(--pop)\"/>"
  },
  {
   "id": "franklins-autobiography-the-little-book-of-thirteen-vi",
   "book": "franklins-autobiography",
   "topic": "discipline",
   "where": "Ch. 9",
   "title": "Thirteen virtues, seven columns, one black spot",
   "hook": "He planned to never commit another fault. The plan came with red ruled columns and a dot for every slip.",
   "panels": [
    {
     "kind": "say",
     "t": "Franklin decides to stop making mistakes. All of them, for good. He knows right from wrong, so why not just do the one and avoid the other? Soon he is losing. While he guards one fault, *another walks in behind it*. Habit beats attention.",
     "v": {
      "is": "cols",
      "a": [
       "The plan",
       "Know right from wrong",
       "So just do the right thing, always"
      ],
      "b": [
       "The problem",
       "Guard one fault closely",
       "Get ambushed by a different one"
      ]
     }
    },
    {
     "kind": "say",
     "t": "He names thirteen virtues and gives each one blunt instruction. Temperance: *eat not to dullness, drink not to elevation*. Then he makes a little book, a page per virtue, ruled in red into seven columns, one per day. Every evening, a *little black spot* for each fault.",
     "v": {
      "is": "flow",
      "steps": [
       "13 virtues, 13 pages",
       "7 columns, one per day",
       "Check yourself each evening",
       "One fault, one black spot"
      ]
     }
    },
    {
     "kind": "ask",
     "q": "The book is ruled and ready. What does he do in the first week?",
     "opts": [
      "Attack all thirteen while his resolve is fresh",
      "Guard Temperance alone for the whole week",
      "Start with Humility, the hardest, and work backwards"
     ],
     "best": 1,
     "why": "Only the T line had to stay clean that week. The other twelve were left, in his words, to their ordinary chance, though he still marked their faults every evening."
    },
    {
     "kind": "say",
     "t": "Week one, only the Temperance line has to stay clean. He still marks the other twelve every evening, he just does not fight them. Week two he defends two lines. Add one a week and a *full course runs thirteen weeks*. Four courses a year.",
     "v": {
      "is": "cols",
      "a": [
       "Week one",
       "Keep the T line clean",
       "Mark the other twelve, fight none"
      ],
      "b": [
       "Week thirteen",
       "All thirteen lines guarded",
       "Then run the course again"
      ]
     }
    },
    {
     "kind": "say",
     "t": "On the specimen page, the Order line is freckled. Seven spots in one week, two on Sunday alone. Nothing is hidden. That is the trick: a record you are *allowed to fail* stays a record. He clears one bed, then the next, like a man weeding a garden.",
     "v": {
      "is": "big",
      "n": "7 spots",
      "cap": "Order line, one sample week. Two of them on a Sunday."
     }
    },
    {
     "kind": "how",
     "h": "Run one line a week",
     "steps": [
      "*Write one rule in under ten words.* Not \"be healthier.\" Franklin's: \"Eat not to dullness; drink not to elevation.\"",
      "*Draw seven boxes* on paper, one per day of the week. A dot in today's box every time you break the rule.",
      "*Mark it every evening,* the way he did. Two minutes before bed. The dot goes down whether you feel like it or not.",
      "*Add a second rule next week* and keep the first line running. The gardener clears one bed before he starts the next."
     ]
    },
    {
     "kind": "real",
     "t": "Franklin is grading himself, so there's no outside check. He admits later that he fell far short. Order beat him for years, and he never got near perfection. He still thought the attempt left him *a better and happier man*. A nightly fault count can turn into self-punishment, so stop if it does."
    },
    {
     "kind": "dare",
     "h": "Rule one line tonight",
     "t": "Pick one habit. Write its rule in under ten words. Draw seven boxes. Before bed, put a dot in today's box if you broke it."
    }
   ],
   "recalls": [
    [
     "Why did Franklin keep marking faults for the twelve virtues he wasn't guarding that week?",
     "Only one line had to stay clean, but he marked every evening's faults, so the book still showed where he actually stood on all thirteen."
    ],
    [
     "Franklin compares the project to weeding a garden. What does that comparison rule out?",
     "Pulling every weed at once, which would exceed his reach and his strength. He works one bed at a time: one virtue a week, thirteen weeks to a course."
    ]
   ],
   "pic": "\u003crect x=\"28\" y=\"24\" width=\"264\" height=\"192\" rx=\"10\" fill=\"var(--bg)\" stroke=\"var(--ink)\" stroke-width=\"12\" stroke-linejoin=\"round\"/>\u003cpath d=\"M94 24V216M160 24V216M226 24V216\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"8\" stroke-linecap=\"round\"/>\u003cpath d=\"M28 88H292M28 152H292\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"8\" stroke-linecap=\"round\"/>\u003ccircle cx=\"193\" cy=\"120\" r=\"22\" fill=\"var(--pop)\"/>"
  }
 ]
});
