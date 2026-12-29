"""The script of the film of d73, "The first 30 minutes of an incident". Run: python3 redo/brief/gen/d73_story.py
It writes videos/story/d73/story.json and commands.txt. The numbers of the payments come from redo/brief/runs/d73."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d73"
S = []


def step(title, picture, lines, more=None, **k):
    d = {"title": title, **k, "picture": picture, "lines": lines}
    if more: d["more"] = {str(a): b for a, b in more.items()}
    S.append(d)


step("A repair undoes a repair",
    "Zoe in the meeting room with her laptop (zoe-meeting); the chairs beside her are empty, because the others are in the call. The large screen of the laptop shows the call: twelve small faces, and the clock 18:02. At “nobody can pay” a payment page of the app “Bookshop” with “Payment failed”. At “eleven others” the counter of the call goes to 12. At “the old version” a line in the call: “Nina: old version is back”, the clock 18:18, and “Travel guide paid” in green. At “one minute later” the clock 18:19, the line “Tom: my repair is in”, and “Payment failed” comes back. Signs: Expected “Over in 10 minutes” (green), Wrong “Two hours” (red, at “two hours”). Behind the scene, at “the payments fail again”: one steering wheel, straight from the front, with six hands on it from all sides. Two hands pull to the left with the words “old version”, two pull to the right with the words “own repair”; these four are red. On the small screen above the wheel, the road goes straight, and the car stands across it. At the title (“The cure”) the same wheel with only the two hands of one person, the car on its road, and three small green signs beside it: “talks”, “writes”, “asks before each change”.",
    ["At two minutes past six, a new version of the bookshop starts, and nobody can pay.",
     "Zoe and eleven others start to repair, all in one call.",
     "After ten minutes, Nina puts the old version back, and the payments work.",
     "One minute later, Tom brings in his own repair. He built it on the broken version.",
     "The payments fail again. So Nina thinks that the old version did not help.",
     "For two hours, the team looks in the wrong place, and nobody sees why.",
     "The cure: one person leads, one person changes the system, and each change is said aloud.",
     "In this video, you give out four roles, stop the damage first, and write a review with no blame."],
    {3: 0.4, 5: 0.6},
    open={"problem": "Nina repairs the shop, and one minute later Tom undoes it with his own repair. Nobody sees the good minute, so the team looks in the wrong place for two hours.",
          "topic": "The first 30 minutes of an incident: who leads, who changes, who speaks, who writes",
          "promise": "You give out four roles, stop the damage first, and write a review with no blame."})

step("The shop on that Monday evening",
    "At the left a phone with the shop, “Travel guide, 12.50”, and the button “Pay”. At “ten customers” ten small coins on a line of one minute, one each six seconds, all green. In the middle the shop as a package with the number 2.3; an arrow goes from it to a bank, with the word “pay”, and “yes” comes back. At “its place” the package 2.4 comes and takes the place of 2.3, the clock 18:02. At “says no” the bank sends “no”, red, and the ten coins of the next minute turn red. At “one command” the old package 2.3 stands pale beside it, with an arrow back.",
    ["Zoe works for an online bookshop. One thing must always work there: the payment.",
     "On a Monday evening, about ten customers pay in each minute.",
     "For each payment, the shop asks a bank, and the bank says yes or no.",
     "The shop is a program with a version number. Today, version two point three is in use.",
     "At two minutes past six, version two point four takes its place. This is called going live.",
     "Since then, the bank says no to each payment, and nobody in the team knows why.",
     "The old version is still there. One command puts it back, and this is called a rollback."],
    {5: 0.5, 6: 0.4})

step("Twelve people in one call",
    "The clock 18:05 with a bell, then 18:08 and twelve faces in a call, with many speech clouds at the same time, so that no word can be read. At “the next morning” the clock says “Tuesday 9:00”, and Zoe sits at her desk with the chat as a long page; it scrolls slowly. Six lines stay in sight, large, one after the other (from chat.txt): “18:10 Victor: I think it is the network”, “18:12 Tom: maybe the shop does not wait long enough for the bank”, “18:13 boss: how long will it take?”, “18:17 Leo: did somebody answer the customers?”, “18:19 Sam: too many people speak in the call”, “18:42 Max: me. It was too small”. At “three things” three empty cards at the right: “Who decided?”, “Who changed what?”, “When?”. At “four times” the four lines of the boss light up. The three cards stay empty and get a red cross at the last sentence.",
    ["At five past six, an alarm comes. Three minutes later, twelve people are in one call.",
     "All of them speak and try things, and many speak at the same time.",
     "The next morning, Zoe wants to know what happened. She reads the chat of that evening.",
     "It has forty-three messages. She looks for three things in it.",
     "Who decided? Who changed what? And when?",
     "She finds guesses. She finds the boss, who asks four times: how long will it take?",
     "But she finds no decision, and some of the changes are not there."],
    {4: 0.4, 5: 0.6})

step("A page with holes",
    "The editor with an empty file incident.md. The title comes: “# Incident: nobody can pay”, then “## Times”. The lines come one after the other, each at its word: “18:02 version 2.4 goes live”, “18:05 the alarm comes”, “18:08 twelve people in one call”, “18:23 Nina: the old version did not help”, “20:04 Nina: the old version works”. Between 18:08 and 18:23 stands a yellow hole with a question mark, and between 18:23 and 20:04 a larger one. At “the same command” the last two lines light up, joined by a line with “the same command”; the first one has a red cross, the second one a green tick. At the last sentence a question mark over both.",
    ["Zoe opens an empty page with the name incident.md. It is a simple text file.",
     "She writes one line for each fact: first the time, then what happened.",
     "Two minutes past six: the new version goes live. Five past six: the alarm.",
     "Twenty-three past six: Nina writes that the old version did not help.",
     "Four minutes past eight: Nina tries the old version again, and now the shop works.",
     "The same command failed one time, and it helped one time. How is this possible?",
     "Between these lines, the page has holes. The answer is in one of them."],
    {5: 0.6, 6: 0.6})

step("What does an average hide?",
    "Nina small at the left with the graph page of the shop: a line that stays near the top, with the title “failed payments, last 5 minutes”. Then large: five boxes side by side, one for each minute, each with ten coins. Four boxes get ten red coins, one box (the fourth) gets ten green coins. At “forty” a sum under them: 10 + 10 + 10 + 0 + 10 = 40 of 50. At “eighty percent” one thick bar at 80 percent takes the place of the five boxes. At “average” the name comes in blue. At “one failed payment” a small second graph with a single red coin in a green minute, which makes only a small bump. At the last sentence the green box is seen pale behind the bar at 80 percent.",
    ["Why did Nina think that the old version did not help? She looked at the graph of the shop.",
     "Each point of this graph counts the last five minutes together.",
     "Take five minutes with ten payments each. In four of them, all ten payments fail.",
     "In one minute, all ten payments are good. So forty of fifty payments failed.",
     "This is eighty percent. One number for many minutes is called an average.",
     "The graph uses an average so that one failed payment does not look like a disaster.",
     "But it also works the other way: one good minute does not look like a repair."],
    {4: 0.6, 5: 0.5, 7: 0.4})

step("Zoe counts each minute alone",
    "The terminal, folder first-thirty, no branch. typed: python3 minutes.py payments-1.csv 18:15 18:21. Before it, at “one line”, three lines of the file payments-1.csv beside the terminal (notes). Then the output, eight lines (notes), one after the other. At “eighteen past six” the line 18:18 gets a green mark. At “the last column” the last column gets a frame; its numbers never fall below MINAVG percent, with a small red mark on them.",
    ["The shop also saves one line for each payment: the time, the version, and paid or failed.",
     "A small script, minutes.py, counts these lines for each minute alone.",
     "At fifteen, sixteen and seventeen minutes past six, all ten payments fail.",
     "At eighteen minutes past six, GOODMINUTE.",
     "One minute later, BADMINUTE.",
     "The last column is the graph of Nina. In this time, it never falls below MINAVGWORDS percent.",
     "So one good minute was there, and the graph did not show it."],
    {4: 0.6, 5: 0.4, 6: 0.6})

step("Two switches, one lamp",
    "The page incident.md at the right with its yellow hole. At “eighteen past six” the line “18:18 Nina puts version 2.3 back” comes into the hole, green; at “nineteen past six” the line “18:19 Tom brings in version 2.5, built on 2.4”, red. Then flat and large: a lamp on a stair with two switches, one below and one above, and a person at each one (Nina below, Tom above). At “Nina presses” the lamp goes on. At “Tom presses” it goes off. At “both say” two clouds: “My switch is broken”. At “at home” only Nina stands there, she presses, and the lamp stays on, green, with “20:04”. At the last sentence many pale hands at the switches go away, and one stays.",
    ["Zoe asks the team. At eighteen past six, Nina put the old version back.",
     "At nineteen past six, Tom brought in his repair: version two point five.",
     "He started from the broken version, so the fault came back with it.",
     "It is like one lamp on a stair, with two switches. Nina presses, and the light goes on.",
     "Tom presses his switch at almost the same time, and the light goes off again.",
     "Both look at the dark lamp, and both say: my switch is broken.",
     "At eight, Tom was at home. Nina pressed again, and the light stayed on.",
     "So this evening did not need more hands. It needed one hand at a time."],
    {2: 0.4, 5: 0.4, 6: 0.6})

step("The fire brigade arrives",
    "Soft 3D: a street at night, a house with smoke from one window. A fire engine arrives. At “one person” a person with a white helmet stands on the street, with a radio and no hose, and looks at the full house. At “hose” a team of two with a hose goes to the window, and water comes. At “neighbours” one person stands with three neighbours on the other side of the street. At “board” one person writes on a board: “21:04 arrived”, “21:06 water on”. At the last sentence a small candle behind the window with a question mark, pale, and the water goes on.",
    ["A house burns, and the fire brigade arrives.",
     "One person leads. This person stands on the street, sees the full house, and holds no hose.",
     "One team works at the fire with the hose, and only this team.",
     "One person talks to the neighbours, so nobody has to shout at the team.",
     "One person writes each time on a board: arrived, water on, all people out.",
     "And nobody asks now who left the candle on. First the water, then this question."],
    {2: 0.4, 6: 0.5})

step("Somebody must say the roles",
    "The same street. The four people get their plates, one after the other: “leads”, “works”, “talks”, “writes”. Beside each one the small flat face of the team: Zoe, Nina, Leo, Sam, each at “a team”. At “train” a small calendar with one mark in each week, and the signs on the jackets light up. At the last sentence the four faces of the team stand with no sign, and a speech cloud comes from Zoe: “Who does what?”.",
    ["Zoe sees four jobs in this picture: one leads, one works, one talks and one writes.",
     "A team with a broken shop has the same four jobs.",
     "On Monday, twelve people did a little of each job, so nobody did one of them fully.",
     "One thing is different. The brigade trains, and each jacket shows the role.",
     "A software team wears no jackets. So somebody must say the roles aloud, each time."],
    {2: 0.4, 5: 0.4})

step("What is an incident?",
    "At the left the clock 18:05 and the alarm. At “a normal day” three faces, each at an own desk with an own idea. Then three question cards, one below the other, each at its sentence: “Do customers feel it?”, “Does a second team have to help?”, “Is it still open after an hour?”. At “first ideas” a small label under the third card: “The first ideas are used up”. On Monday the first card gets a “yes” in blue. At “incident” the name comes in blue over the cards. At “say it early” two small sums side by side: “too early: 5 minutes of talk” and “too late: 10 payments each minute”.",
    ["When do you need these roles? Not for a small fault. So the team needs a sign to start.",
     "Zoe writes three questions. Do customers feel the fault?",
     "Must a second team help? Is the fault still there after one hour of work?",
     "After an hour, your first ideas are used up, so you need more people.",
     "One yes is enough. Then the fault is an incident: now it goes before all other work.",
     "Somebody says this word aloud, and from this moment, the roles count.",
     "Say it early. If it was not necessary, you lose some minutes of talk.",
     "If you say it late, you lose ten payments in each minute."],
    {5: 0.7, 7: 0.3})

step("How bad is it?",
    "Three rows, one below the other, each with a small picture, and each comes at its sentence. Level 1: the payment page with a cross, “nobody can pay”, and a phone that rings at night. Level 2: a page with a grey place where the search was, “search is broken”, and a calendar of today. Level 3: a page of the team with a wrong colour, and a ticket. At “because” the reason lights up in each row: “each minute costs orders”, “customers have another way”, “no customer sees it”. At “the higher one” an arrow goes from row 2 up to row 1.",
    ["Not all incidents are a reason to wake twelve people. So Zoe writes three levels.",
     "Level one: customers cannot do the thing that they came for, for example pay.",
     "Call people now, also at night, because each minute costs orders.",
     "Level two: a part is broken, for example the search, but customers have another way.",
     "The team repairs it today, because customers feel it, but they can still buy.",
     "Level three: no customer sees it. It becomes a ticket, a line in the list of work.",
     "And between two levels, take the higher one, because it is easy to go down later."],
    {3: 0.4, 5: 0.4, 7: 0.4})

step("Try two jobs at one time",
    "A sheet of paper and a pen, large. At “count aloud” the numbers 30, 27, 24, 21 come out of a mouth, one after the other, and go on alone. At “write” the pen starts a line with an address, “12 Garden Street”; the numbers stop while the pen writes, and the pen stops while a number comes. At “one of the two stops” a clear gap in both rows. At “Nina” the same picture with Nina: in the upper row “the boss: how long?”, in the lower row a terminal with a command that is only half there.",
    ["Why does one person not do all four jobs? Try it, it needs ten seconds.",
     "Count aloud from thirty down, in steps of three: thirty, twenty-seven, twenty-four.",
     "Go on, and now write your address at the same time.",
     "For most people, one of the two stops, because both jobs need words.",
     "Nina has the same problem, when she repairs and the boss asks: how long will it take?",
     "Her answer needs words, and her command needs words. So one of them waits, or goes wrong."],
    {3: 1.6, 4: 0.6})

step("What is the lead?",
    "The page incident.md at the right, new and empty, with four empty lines: Lead, Worker, Speaker, Writer. At the left Zoe, and around her four small cards: “How bad is it?”, “What do we know?”, “What do we do next?”, “Who does it?”. At “types no command” a terminal beside her gets a grey line through it. At “deep in one log line” a magnifying glass on one line, and the rest of the picture gets dark; then it gets light again. At “I lead” a speech cloud, and the line “Lead: Zoe” comes on the page.",
    ["The first job is to decide. Somebody must know the full picture and say what comes next.",
     "This person is the lead. It is a role, not a rank: the lead need not be the boss.",
     "The lead asks: how bad is it, what do we know, what do we do next, and who does it?",
     "The lead types no command and repairs nothing.",
     "Because a person who looks deep into one line of a log no longer sees the rest.",
     "Who takes the role? The first one who says it. Zoe says: this is an incident, and I lead."],
    {2: 0.6, 5: 0.5})

step("What is the worker?",
    "The shop as a package in the middle. At the left many hands go to it; at “one person” all hands go away, only the hand of Nina stays. At “Nina, are you the worker” the cloud of Zoe, and at “yes” the cloud of Nina; the line “Worker: Nina” comes on the page. At “look” five faces with magnifying glasses look at graphs and logs, green. At “idea” a small card “idea” goes from Tom to Zoe, and from Zoe to Nina. A direct way from Tom to the shop gets a grey line through it.",
    ["The second job is to change the system. Only one person does it: the worker.",
     "With one worker, two changes cannot cross, because all of them come from the same hand.",
     "Zoe asks: Nina, are you the worker? Nina says yes.",
     "The question needs a name and an answer. With “can somebody”, each one waits for another one.",
     "All the others can still look: into the graphs, into the logs, into the code.",
     "An idea goes to the lead. The lead decides, and then the worker does it."],
    {1: 0.5, 4: 0.4})

step("Say it, do it, say what you see",
    "Three speech clouds of Nina from left to right, each at its sentence: “I put version 2.3 back now.”, then a small terminal with a tick, then “It is back. I see a payment: paid.”. Under them a hand of Tom over a key: at “stop” his cloud “Wait, my repair starts too!”. At “one change” a scale: one weight, one result, with the words “I know what helped”; beside it two weights and one result, with a question mark.",
    ["Nina follows one small rule for each change. First she says what she will do.",
     "I put version two point three back now. Then she waits a moment.",
     "In this moment, another person can still say: stop.",
     "Then she does it. And then she says what she sees, not what she hopes.",
     "And she makes one change at a time, and looks at its result before the next one.",
     "With two changes at once, nobody can say which one helped, and which one did damage."],
    {2: 0.8, 4: 0.4})

step("What is the speaker?",
    "At the left the boss and three customers with clouds: “how long?”, “can I pay?”. Their lines go to Nina, and she turns away from her terminal. At “speaker” Leo comes between them, the lines end at him, and Nina works again; the line “Speaker: Leo” comes on the page. Then a message, large, on the page of the shop, in three parts, each at its sentence: “You cannot pay at the moment.”, “We put the last version back.”, “Next news at 18:30.”. At “guess” a pale line “maybe the network?” gets a red cross.",
    ["The third job is to speak. The boss and the customers have questions, and they are right to ask.",
     "The speaker answers all of them, so nobody has to ask the worker. Leo takes this role.",
     "His message has three parts. What do customers feel? You cannot pay at the moment.",
     "What do we do? We put the last version back.",
     "When does the next news come? At half past six.",
     "The time is important: a person who knows it need not ask again.",
     "Leo writes only what is known. A guess that is wrong costs trust."],
    {2: 0.4, 5: 0.4})

step("What is the writer?",
    "Sam with the page incident.md, large. The line “Writer: Sam”. Then under “## Times” three lines, each at its word: “18:06 Zoe leads” (with the small word “fact”), “18:11 Zoe decides: version 2.3 goes back” (“decision”), “18:12 Nina: 2.3 is back” (“change”). At “late” a thirteenth person comes to the door, reads the page, and sits down with no question. At “chat” the two lines of the chat of Monday come: “18:21 Tom: ok my repair is in” and “18:23 Nina: ... the old version did not help”, and beside them the true order: 18:18 Nina, 18:19 Tom; two lines between them cross. At “small team” the four roles go to two faces: lead and speaker to one, worker to the other, and writer to the first one too.",
    ["The fourth job is to write. The writer puts one line on the page for each fact and each change.",
     "First the time, then what happened. These lines together are the timeline.",
     "Why not read the chat later? On Monday, Tom wrote first, and then Nina.",
     "But Nina made her change before Tom. A chat shows when people write, not when they act.",
     "The page also helps now: a person who comes late reads it, and need not ask.",
     "In a small team, two people can share the four jobs: one works, and one does the rest.",
     "But the worker never leads at the same time. You counted aloud, so you know why."],
    {2: 0.5, 4: 0.7, 6: 0.4})

step("The same evening as a game",
    "A calendar: “Wednesday”. A practice cluster as a second small shop with the sign “practice”, with practice customers as small coins, away from the real shop. The clock goes back to 18:00. At “goes live” 18:02 and version 2.4. At “alarm” 18:05. The page incident.md fills at the right: “18:02 version 2.4 goes live”, “18:05 the alarm comes”, “18:06 Zoe: this is an incident, and I lead”, “18:07 Nina, Leo and Sam say yes”, “18:08 level 1, because no customer can pay”, “18:09 Leo tells the customers. Next news at 18:30”. At the last sentence a small note: “They know the fault”.",
    ["On Wednesday, the team plays the evening again, with a practice shop and practice customers.",
     "The clock says two past six, and the bad version goes live. At five past six, the alarm comes.",
     "Zoe says: this is an incident, and I lead. Nina is the worker, Leo speaks, and Sam writes.",
     "Nobody can pay, so it is level one. Leo sends the first message at nine minutes past six.",
     "Four minutes after the alarm, all of this stands on the page.",
     "The team knows the fault this time, so a quick end proves nothing.",
     "They do not train the repair. They train the words."],
    {3: 0.4, 6: 0.4})

step("Stop the damage first",
    "A bath that runs over: water on the floor, the tap is open. At “look for the cause” a person looks at the pipes with a lamp, and the water rises. At “tap” a hand closes the tap, and the water stands still, green. Then the shop: at “ten payments” ten red coins fall in one minute, and one more row for each minute. Two cards side by side: “stop the damage: customers can pay again” (green, first) and “find the cause: why did it break?” (blue, later). At “save” a small paper “log of version 2.4” goes into a folder before the package 2.4 goes away.",
    ["Now Zoe has two questions. Why does the payment fail? And how can customers pay again soon?",
     "When a bath runs over, you close the tap first. You do not look for the plan of the pipes.",
     "Here it is the same: ten payments fail in each minute, also while the team thinks.",
     "So the first aim is to stop the damage: customers can pay again.",
     "For this, you often do not need the cause. You only need the last good state.",
     "The cause can wait until tomorrow, but its traces cannot. So Nina first saves the log."],
    {3: 0.4, 4: 0.6})

step("What changed last?",
    "At the left a line of time with small marks: the shop was good for days, then the mark “18:02 version 2.4”, then red. Zoe's cloud: “What changed last?”. The clock 18:10, then 18:11 with the line “18:11 decision of Zoe: version 2.3 goes back” on the page. Then Nina's cloud: “I put 2.3 back now.” and the terminal, folder first-thirty: typed: kubectl rollout undo deployment/bookshop, and “deployment.apps/bookshop rolled back”. The clock 18:12. In the shop, 2.3 takes the place of 2.4. At “paid” the first green coin, and the line “18:12 Nina: 2.3 is back, payments work”.",
    ["At ten past six, Zoe asks one question: what changed last?",
     "Until six, the shop worked. At two past six, a new version came. Nothing else changed.",
     "This is not a proof. But to go back is quick, and you can take it back again.",
     "So Zoe decides: version two point three goes back. Sam writes it down.",
     "Nina says: I put two point three back now. She waits a moment, and nobody says stop.",
     "The command is kubectl rollout undo, with the name of the shop. It is twelve past six.",
     "Then she says what she sees: version two point three is back, and a payment is good."],
    {1: 0.4, 5: 0.6, 6: 0.5})

step("Tom has a repair too",
    "Tom with the package 2.5 under his arm, at the door of the shop. His cloud: “I have a repair. Can I ship it?”. Zoe's cloud: “Not now. We look at one change.” At “write” the line “18:13 Tom has version 2.5, not used” comes on the page, grey. The package goes on a shelf with the word “later”. Under the picture the minutes 18:12, 18:13, 18:14 with green coins. At “Monday” a small pale picture of the lamp and the two switches with “18:19”; at the last sentence only one hand is at the switch, and the lamp is on.",
    ["At thirteen past six, Tom says: I have a repair. Can I bring it in?",
     "Zoe says: not now. We look at the change of Nina first.",
     "Sam writes the idea on the page, so it is not lost, and Tom need not fight for it.",
     "On Monday, nobody gave Tom an answer, because he never asked. Nobody told him to ask.",
     "Now he asks, and nothing takes the place of version two point three.",
     "The payments stay good at thirteen, fourteen and fifteen minutes past six."],
    {2: 0.5, 5: 0.4})

step("Why wait ten minutes?",
    "The graph of the shop, last five minutes, grows from 18:10 on: high until 18:12, then it falls in five steps to 0 at 18:17 (numbers in the notes). At “five minutes” a frame of five boxes moves along the minutes: the red boxes leave it one after the other. At “ten” the second five boxes, all green. At “one minute” a pale red mark: “Monday: 1 good minute”. Then the clock 18:22, Zoe's cloud “The incident is over.”, the line “Over: 18:22” on the page, and Leo's message: “You can pay again.”.",
    ["The payments are good. Is the incident over? On Monday, a good time ended after one minute.",
     "The graph counts five minutes together. So it needs five good minutes to forget the bad ones.",
     "At seventeen past six, it shows zero for the first time.",
     "Zoe waits five minutes more, because a fault that comes back must have time to show itself.",
     "Why not an hour? Because the team waits too, and an alarm still watches the shop.",
     "At twenty-two past six, she says aloud: the incident is over.",
     "Leo tells the customers that they can pay again. Without the word “over”, some people go on."],
    {2: 0.5, 4: 0.5, 6: 0.4})

step("Three lengths on one line",
    "Two lines of time, one above the other, with the same scale: “Monday” from 18:02 to 20:04 and “the game” from 18:02 to 18:12. At “three minutes” the pieces from 18:02 to 18:05 light up on both lines, with “until seen”. At “one hundred and twenty-two” the red piece of Monday, with “until stopped”. At “more than one thousand” its sum: 122 minutes x 10 payments = 1,220. At “no second change” the line of Monday ends at 18:18, the rest gets pale, and the sum is 16 x 10 = 160. At “third length” a mark far at the right behind a cut in the line, with “until repaired: days”. At “its own cure” three cards under the lines: “1. A better alarm”, “2. A quick way back”, “3. A calm repair”. At the last sentence two questions in their place: “Why did it break?” and “Why did it stay broken?”; the second one gets a blue frame.",
    ["On Thursday, the team sits together for one hour. Now they learn. This talk is the review.",
     "It begins with the timeline. After three minutes, somebody saw the fault: the alarm came.",
     "On Monday, the damage stopped after one hundred and twenty-two minutes.",
     "With ten payments in each minute, more than one thousand two hundred payments failed.",
     "With no second change, it is sixteen minutes, and about one hundred and sixty payments.",
     "The third length is the repair of the cause. It can need days, because no customer waits for it.",
     "Why three? Each one has its own cure: a better alarm, a quick way back, a calm repair.",
     "So the question is not only why the shop broke. It is also: why did it stay broken?"],
    {3: 0.4, 5: 0.5, 6: 0.5})

step("A person is not a cause",
    "A card “cause” with the words “Tom was careless”. At “be careful” the card gives only one task: “Tom: be more careful”. At “another person” the scene of 18:19 with a place for one person: the same call with too many voices, the same chat, the same open pipeline. Tom stands there; at “Leo” Tom goes out and Leo comes in, and his hand goes to the same key. The card gets a red cross at “the same thing”. A new card comes, green: “Two people could ship at the same time, and nobody saw it”.",
    ["One answer is quick: Tom was careless. He brought in a repair and asked nobody.",
     "Test this answer. Take Tom away, and put Leo in his place.",
     "Leo hears the same loud call, and he reads the same chat. Nobody tells him about Nina.",
     "He has a good idea. The pipeline ships it: it brings the version live, and asks nobody.",
     "So Leo does the same. If another person makes the same mistake, the person is not the cause.",
     "The cause is what both had around them: the pipeline lets two people ship, and nobody sees it.",
     "And you can change this. You cannot repair a person."],
    {2: 0.5, 5: 0.7})

step("What does no blame mean?",
    "Two rows, each with three pictures. Upper row, red: “Tom gets the blame”, then “next time, he says nothing”, then the page incident.md with a hole at 18:19. Lower row, green: “Tom tells what he saw”, then “18:19 Tom brings in version 2.5”, then the full page with no hole. At “review with no blame” the name comes in blue. At “what did you see” a card with two questions: “Why did you not think?” (grey, crossed out) and “What did you see at that moment?” (green).",
    ["Zoe has a second reason not to look for a guilty person.",
     "Zoe found the good minute, but only Tom knew what happened at nineteen past six.",
     "If Tom gets the blame, the next person says nothing, and the page keeps its hole.",
     "So the team writes a review with no blame: it names what happened, and not who is bad.",
     "It does not mean that nobody has to do anything. The tasks come soon.",
     "It also changes the question. Zoe asks Tom: what did you see at that moment?"],
    {3: 0.5, 4: 0.5})

step("Five times why",
    "Five cards like stairs that go down, each one at its sentence, with the word “why?” between them: “The damage took two hours”, “Nobody saw that the old version helped”, “After one minute, version 2.5 took its place”, “Tom did not know about the change of Nina”, “It stood nowhere”, “Nobody had the job to write”. At the last one a green task comes beside it: “One person writes”.",
    ["How do you come from the damage to such a cause? Ask why, again and again.",
     "Why two hours? Because nobody saw that the old version helped.",
     "Why did nobody see it? Because after one minute, the version of Tom took its place.",
     "Why did Tom ship then? He knew nothing about the change of Nina.",
     "Why did he not know? She said it in a loud call, and it stood nowhere.",
     "Why did it stand nowhere? Because nobody had the job to write it down.",
     "Stop here, because the team can change this: from now on, one person writes."],
    {2: 0.3, 3: 0.3, 4: 0.3, 5: 0.3, 6: 0.6})

step("One chain is not enough",
    "The stairs of the last step small at the left. At “two answers” the third card gets a second way: “The pipeline lets two people ship at the same time”. At “one more first question” a second stair at the right with an own first card: “Why did version 2.4 go live at all?”, then the message from the shop to the bank as two small texts: 2.3 sends “amount: 1250”, 2.4 sends “total: 1250”, and the bank answers “no field amount”. Then the card “No test pays with a practice bank”. At the end three green points, one at the foot of each way.",
    ["Five is not a magic number. Sometimes three questions are enough, and sometimes you need seven.",
     "And one question can have two answers. Tom also shipped because the pipeline let him.",
     "And Zoe asks one more first question. Why did the bad version go live at all?",
     "In the log that Nina saved, the bank says: no field amount.",
     "A field is a value with a name. Version two point four sent the name total, and not amount.",
     "Nobody saw it before, because no test paid with a practice bank.",
     "So one evening has more than one cause. Follow each way to its end."],
    {2: 0.4, 5: 0.5, 6: 0.4})

step("A task with a name and a date",
    "At the top a pale card “We must be more careful”, with three empty places: name, date, check; it gets a red cross. Then a table with three rows, each at its sentence, and the columns “Task”, “Name”, “By”, “How do we see it?”. Row 1: “While an incident is open, only the worker ships”, “Tom”, “14 January”, “Tom tries to ship in a game: stop”. Row 2: “A test pays with a practice bank”, “Nina”, “14 January”, “Version 2.4 fails the test”. Row 3: “The graph also shows each minute alone”, “Sam”, “12 January”, “18:18 stands out”.",
    ["Each cause gets a task. What is a good one? Not this one: we must be more careful.",
     "Nobody knows who does it, by when, and how the team sees that it is done.",
     "So each task gets three things: one name, one date and one check.",
     "In an incident, only the worker can ship. Tom builds this by the fourteenth of January.",
     "The check: in the next game, Tom tries to ship, and the pipeline says stop.",
     "One name, and not a team, because each one in a team thinks that another one does it.",
     "Nina writes a test with a practice bank. Sam makes a graph that shows each minute alone."],
    {3: 0.6, 5: 0.4})

step("Did somebody do it?",
    "A calendar: 21 January, “10 minutes: the tasks”. The table of the last step comes back small. The terminal, folder first-thirty: typed: ./may-ship.sh Tom game.md, then its line “STOP: an incident is open. Only Nina ships. Ask Zoe.”. Beside it the page game.md with the lines “Worker: Nina” and “Over:” with nothing behind it; at “reads the page” these two lines light up. Row 1 of the table gets a green tick. Row 2 gets a green tick at “test”. Row 3 stays open at “not ready”, yellow, with a new date: “28 January”.",
    ["Tasks are easy to forget when the shop works again. So the review ends with one more date.",
     "Two weeks later, the team looks at the three tasks for ten minutes, and does each check.",
     "In a new game, Tom tries to ship. His small script is now the first step of the pipeline.",
     "It reads the page of the game. The worker is Nina, and the line “over” is still empty.",
     "So it says stop, and the pipeline ends there. If Zoe says yes, Nina can ship it.",
     "The test of Nina is ready too. The graph of Sam is not, so it gets a new date.",
     "A task is done when the check says so, not when somebody says so."],
    {2: 0.4, 5: 0.6, 6: 0.4})

step("When is less enough?",
    "Two cases from top to bottom, each with its answer at the right. “One person, 10 minutes”: one face and the page with three lines. “Many teams, some hours”: more faces, and at “hands over” Zoe's cloud “You lead now.” and the answer “Yes, I lead.”. At “other names” a small table: lead = incident commander, worker = operations lead, speaker = communications lead, writer = scribe.",
    ["You see a small fault, and you repair it alone in ten minutes. Then you need no roles.",
     "But write the times, also then. If it takes longer, the next person knows what you did.",
     "The other end is a long night. Then the lead gets tired, and gives the role away, by name.",
     "You lead now. Yes, I lead. Without this yes, nobody leads.",
     "Many companies use other names: the lead is often the incident commander.",
     "And the review often has the name postmortem. The jobs are the same."],
    {2: 0.4, 4: 0.5})

step("Dos and don’ts",
    "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “Say the word incident early”, “Say each change before you do it”, “Write the time of each change”. Do not: “Repair and lead at the same time”, “Trust an average of five minutes alone”, “Write a task with no name and no date”. Each line comes at its sentence.",
    ["Some rules help you in each incident.",
     "Say the word incident early, because a wrong start costs minutes, and a late one costs orders.",
     "Say each change before you do it, so another person can still say stop.",
     "Write the time of each change, because the chat shows only when people wrote.",
     "Do not repair and lead at the same time: one of the two stops.",
     "Do not trust an average alone. Look at each minute after a change.",
     "Do not write a task with no name and no date, because nobody does it."],
    {4: 0.4})

step("One hand on the wheel, and your turn",
    "The wheel of the opening, straight from the front, with the two hands of one person and the car on its road. Around it one map with three fields, each at its word: “Lead” (lead, worker, speaker, writer), “Stop” (old version back, one change at a time, wait ten minutes), “Learn” (timeline, causes, tasks with a name). Then the page incident.md with its empty lines, and a repository of the viewer. Below, two steps for the viewer: “1. Copy incident.md into your repository” and “2. Tell your team where it is”.",
    ["One day, at two past six, the shop breaks again, with another fault.",
     "This time, one person leads, and one hand changes the system. Customers hear the truth.",
     "First the damage stops. The team looks for the cause the next day, and it is not a person.",
     "Three words stay: lead, stop, learn.",
     "Now it is your turn. Put an empty page incident.md into your repository.",
     "It has a line for the level, four lines for the roles, and a place for the times.",
     "Then tell your team where it is, before the next evening like this one."],
    {4: 0.6})

RAW = json.dumps(S)
import sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from d73_values import WORDS
for k, v in WORDS.items(): RAW = RAW.replace(k, v)
S = json.loads(RAW)

STORY = {
    "slug": "d73-concept", "lesson": "d73", "title": "The first 30 minutes of an incident",
    "claim": "Give out the roles first, stop the damage second, and look for the cause third.",
    "idea": "A new version of a bookshop breaks the payments. Nina puts the old version back, and one minute later Tom undoes it with his own repair, so twelve people look in the wrong place for two hours. The next morning, Zoe fills the page incident.md from the chat, finds the hidden good minute, and sees that two changes crossed. A fire brigade shows the four jobs one time, in steps 8 and 9. Then the team plays the same evening again with four roles and fills the page a second time, and a review finds causes and tasks, and no guilty person.",
    "map": [["The lead", "The person who leads and holds no hose"], ["The worker, who changes the system", "The team with the hose"], ["The speaker", "The person who talks to the neighbours"],
            ["The writer, with the page incident.md", "The board with the times"], ["Stop the damage first", "First the water, then the question who left the candle on"]],
    "limits": [
        "The brigade trains its roles, and each jacket shows them. In a software team, somebody must say the roles aloud each time. Step 9 says this.",
        "The bookshop, its people, the chat and the times of the evening are an example. No real company is meant. The two hours are our choice.",
        "The payments of 18:00 to 18:30 come from a real run of a practice shop with three copies, as normal processes and not in a cluster (redo/brief/runs/d73/evenings.py): the three versions, the rollback and the version of Tom. The commands ran in a real cluster (boxes.log). The numbers for the time until 20:04 are calculated: 122 minutes with ten payments each.",
        "In the game, the team knows the fault. So its ten minutes are no proof that roles make a team quicker. Step 18 says this. The proof of the film is only that the first change was right, and that the second one took it back.",
        "Ten payments a minute, five minutes in the graph and ten minutes of wait are the settings of this shop. Another shop needs other numbers.",
        "The names lead, worker, speaker and writer are simple words of this lesson. Step 30 and the page give the names of Google and PagerDuty.",
        "The script may-ship.sh stops only the pipeline. A person with a right to the cluster can still go around it. The page says this."],
    "poster": "1.96", "fine": ["during", "missing", "nothing", "morning", "evening", "going"],
    "say": {"incident.md": "incident dot M D", "minutes.py": "minutes dot P Y", "kubectl": "cube control"},
    "view": {"open": [1], "analogy": [8, 9], "back": [17], "job": [18, 22], "where": [3, 4, 10, 23, 30], "when": [30], "dos": [31],
             "hard": {"an average hides one good minute": [5, 6], "two changes cross": [4, 7], "one person cannot do two jobs with words": [12, 13, 16], "stop the damage before the cause": [19, 20], "why ten minutes": [22],
                      "a person is not a cause": [24, 25], "from the damage to a cause": [26, 27], "a task that somebody does": [28, 29]}},
    "steps": S}
CMDS = ["python3 minutes.py payments-1.csv 18:15 18:21", "kubectl rollout undo deployment/bookshop", "./may-ship.sh Tom game.md"]
F.mkdir(parents=True, exist_ok=True)
(F / "story.json").write_text(json.dumps(STORY, indent=1, ensure_ascii=False) + "\n")
(F / "commands.txt").write_text("\n\n".join(CMDS) + "\n")
print(len(S), "steps", sum(len(l.split()) for s in S for l in s["lines"]), "words")
