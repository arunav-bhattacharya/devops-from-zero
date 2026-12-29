# The first 30 minutes of an incident: storyboard

**Claim:** Give out the roles first, stop the damage second, and look for the cause third.

**The idea:** A new version of a bookshop breaks the payments. Nina puts the old version back, and one minute later Tom undoes it with his own repair, so twelve people look in the wrong place for two hours. The next morning, Zoe fills the page incident.md from the chat, finds the hidden good minute, and sees that two changes crossed. A fire brigade shows the four jobs one time, in steps 8 and 9. Then the team plays the same evening again with four roles and fills the page a second time, and a review finds causes and tasks, and no guilty person.

| Real thing | In the story |
|---|---|
| The lead | The person who leads and holds no hose |
| The worker, who changes the system | The team with the hose |
| The speaker | The person who talks to the neighbours |
| The writer, with the page incident.md | The board with the times |
| Stop the damage first | First the water, then the question who left the candle on |

## Where the comparison stops

1. The brigade trains its roles, and each jacket shows them. In a software team, somebody must say the roles aloud each time. Step 9 says this.
2. The bookshop, its people, the chat and the times of the evening are an example. No real company is meant. The two hours are our choice.
3. The payments of 18:00 to 18:30 come from a real run of a practice shop with three copies, as normal processes and not in a cluster (redo/brief/runs/d73/evenings.py): the three versions, the rollback and the version of Tom. The commands ran in a real cluster (boxes.log). The numbers for the time until 20:04 are calculated: 122 minutes with ten payments each.
4. In the game, the team knows the fault. So its ten minutes are no proof that roles make a team quicker. Step 18 says this. The proof of the film is only that the first change was right, and that the second one took it back.
5. Ten payments a minute, five minutes in the graph and ten minutes of wait are the settings of this shop. Another shop needs other numbers.
6. The names lead, worker, speaker and writer are simple words of this lesson. Step 30 and the page give the names of Google and PagerDuty.
7. The script may-ship.sh stops only the pipeline. A person with a right to the cluster can still go around it. The page says this.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A repair undoes a repair |  | 44 s |
| 2 | The shop on that Monday evening |  | 39 s |
| 3 | Twelve people in one call |  | 35 s |
| 4 | A page with holes |  | 37 s |
| 5 | What does an average hide? |  | 38 s |
| 6 | Zoe counts each minute alone |  | 34 s |
| 7 | Two switches, one lamp |  | 42 s |
| 8 | The fire brigade arrives |  | 31 s |
| 9 | Somebody must say the roles |  | 27 s |
| 10 | What is an incident? |  | 42 s |
| 11 | How bad is it? |  | 38 s |
| 12 | Try two jobs at one time |  | 32 s |
| 13 | What is the lead? |  | 36 s |
| 14 | What is the worker? |  | 33 s |
| 15 | Say it, do it, say what you see |  | 32 s |
| 16 | What is the speaker? |  | 36 s |
| 17 | What is the writer? |  | 41 s |
| 18 | The same evening as a game |  | 39 s |
| 19 | Stop the damage first |  | 36 s |
| 20 | What changed last? |  | 40 s |
| 21 | Tom has a repair too |  | 32 s |
| 22 | Why wait ten minutes? |  | 39 s |
| 23 | Three lengths on one line |  | 46 s |
| 24 | A person is not a cause |  | 39 s |
| 25 | What does no blame mean? |  | 33 s |
| 26 | Five times why |  | 37 s |
| 27 | One chain is not enough |  | 38 s |
| 28 | A task with a name and a date |  | 41 s |
| 29 | Did somebody do it? |  | 44 s |
| 30 | When is less enough? |  | 33 s |
| 31 | Dos and don’ts |  | 35 s |
| 32 | One hand on the wheel, and your turn |  | 37 s |

Total: about 19:44.

### 1. A repair undoes a repair

**Picture:** Zoe in the meeting room with her laptop (zoe-meeting); the chairs beside her are empty, because the others are in the call. The large screen of the laptop shows the call: twelve small faces, and the clock 18:02. At “nobody can pay” a payment page of the app “Bookshop” with “Payment failed”. At “eleven others” the counter of the call goes to 12. At “the old version” a line in the call: “Nina: old version is back”, the clock 18:18, and “Travel guide paid” in green. At “one minute later” the clock 18:19, the line “Tom: my repair is in”, and “Payment failed” comes back. Signs: Expected “Over in 10 minutes” (green), Wrong “Two hours” (red, at “two hours”). Behind the scene, at “the payments fail again”: one steering wheel, straight from the front, with six hands on it from all sides. Two hands pull to the left with the words “old version”, two pull to the right with the words “own repair”; these four are red. On the small screen above the wheel, the road goes straight, and the car stands across it. At the title (“The cure”) the same wheel with only the two hands of one person, the car on its road, and three small green signs beside it: “talks”, “writes”, “asks before each change”.

1. At two minutes past six, a new version of the bookshop starts, and nobody can pay.
2. Zoe and eleven others start to repair, all in one call.
3. After ten minutes, Nina puts the old version back, and the payments work.
4. One minute later, Tom brings in his own repair. He built it on the broken version.
5. The payments fail again. So Nina thinks that the old version did not help.
6. For two hours, the team looks in the wrong place, and nobody sees why.
7. The cure: one person leads, one person changes the system, and each change is said aloud.
8. In this video, you give out four roles, stop the damage first, and write a review with no blame.

### 2. The shop on that Monday evening

**Picture:** At the left a phone with the shop, “Travel guide, 12.50”, and the button “Pay”. At “ten customers” ten small coins on a line of one minute, one each six seconds, all green. In the middle the shop as a package with the number 2.3; an arrow goes from it to a bank, with the word “pay”, and “yes” comes back. At “its place” the package 2.4 comes and takes the place of 2.3, the clock 18:02. At “says no” the bank sends “no”, red, and the ten coins of the next minute turn red. At “one command” the old package 2.3 stands pale beside it, with an arrow back.

1. Zoe works for an online bookshop. One thing must always work there: the payment.
2. On a Monday evening, about ten customers pay in each minute.
3. For each payment, the shop asks a bank, and the bank says yes or no.
4. The shop is a program with a version number. Today, version two point three is in use.
5. At two minutes past six, version two point four takes its place. This is called going live.
6. Since then, the bank says no to each payment, and nobody in the team knows why.
7. The old version is still there. One command puts it back, and this is called a rollback.

### 3. Twelve people in one call

**Picture:** The clock 18:05 with a bell, then 18:08 and twelve faces in a call, with many speech clouds at the same time, so that no word can be read. At “the next morning” the clock says “Tuesday 9:00”, and Zoe sits at her desk with the chat as a long page; it scrolls slowly. Six lines stay in sight, large, one after the other (from chat.txt): “18:10 Victor: I think it is the network”, “18:12 Tom: maybe the shop does not wait long enough for the bank”, “18:13 boss: how long will it take?”, “18:17 Leo: did somebody answer the customers?”, “18:19 Sam: too many people speak in the call”, “18:42 Max: me. It was too small”. At “three things” three empty cards at the right: “Who decided?”, “Who changed what?”, “When?”. At “four times” the four lines of the boss light up. The three cards stay empty and get a red cross at the last sentence.

1. At five past six, an alarm comes. Three minutes later, twelve people are in one call.
2. All of them speak and try things, and many speak at the same time.
3. The next morning, Zoe wants to know what happened. She reads the chat of that evening.
4. It has forty-three messages. She looks for three things in it.
5. Who decided? Who changed what? And when?
6. She finds guesses. She finds the boss, who asks four times: how long will it take?
7. But she finds no decision, and some of the changes are not there.

### 4. A page with holes

**Picture:** The editor with an empty file incident.md. The title comes: “# Incident: nobody can pay”, then “## Times”. The lines come one after the other, each at its word: “18:02 version 2.4 goes live”, “18:05 the alarm comes”, “18:08 twelve people in one call”, “18:23 Nina: the old version did not help”, “20:04 Nina: the old version works”. Between 18:08 and 18:23 stands a yellow hole with a question mark, and between 18:23 and 20:04 a larger one. At “the same command” the last two lines light up, joined by a line with “the same command”; the first one has a red cross, the second one a green tick. At the last sentence a question mark over both.

1. Zoe opens an empty page with the name incident.md. It is a simple text file.
2. She writes one line for each fact: first the time, then what happened.
3. Two minutes past six: the new version goes live. Five past six: the alarm.
4. Twenty-three past six: Nina writes that the old version did not help.
5. Four minutes past eight: Nina tries the old version again, and now the shop works.
6. The same command failed one time, and it helped one time. How is this possible?
7. Between these lines, the page has holes. The answer is in one of them.

### 5. What does an average hide?

**Picture:** Nina small at the left with the graph page of the shop: a line that stays near the top, with the title “failed payments, last 5 minutes”. Then large: five boxes side by side, one for each minute, each with ten coins. Four boxes get ten red coins, one box (the fourth) gets ten green coins. At “forty” a sum under them: 10 + 10 + 10 + 0 + 10 = 40 of 50. At “eighty percent” one thick bar at 80 percent takes the place of the five boxes. At “average” the name comes in blue. At “one failed payment” a small second graph with a single red coin in a green minute, which makes only a small bump. At the last sentence the green box is seen pale behind the bar at 80 percent.

1. Why did Nina think that the old version did not help? She looked at the graph of the shop.
2. Each point of this graph counts the last five minutes together.
3. Take five minutes with ten payments each. In four of them, all ten payments fail.
4. In one minute, all ten payments are good. So forty of fifty payments failed.
5. This is eighty percent. One number for many minutes is called an average.
6. The graph uses an average so that one failed payment does not look like a disaster.
7. But it also works the other way: one good minute does not look like a repair.

### 6. Zoe counts each minute alone

**Picture:** The terminal, folder first-thirty, no branch. typed: python3 minutes.py payments-1.csv 18:15 18:21. Before it, at “one line”, three lines of the file payments-1.csv beside the terminal (notes). Then the output, eight lines (notes), one after the other. At “eighteen past six” the line 18:18 gets a green mark. At “the last column” the last column gets a frame; its numbers never fall below 82 percent, with a small red mark on them.

1. The shop also saves one line for each payment: the time, the version, and paid or failed.
2. A small script, minutes.py, counts these lines for each minute alone.
3. At fifteen, sixteen and seventeen minutes past six, all ten payments fail.
4. At eighteen minutes past six, nine of ten payments are good.
5. One minute later, all ten fail again.
6. The last column is the graph of Nina. In this time, it never falls below eighty-two percent.
7. So one good minute was there, and the graph did not show it.

### 7. Two switches, one lamp

**Picture:** The page incident.md at the right with its yellow hole. At “eighteen past six” the line “18:18 Nina puts version 2.3 back” comes into the hole, green; at “nineteen past six” the line “18:19 Tom brings in version 2.5, built on 2.4”, red. Then flat and large: a lamp on a stair with two switches, one below and one above, and a person at each one (Nina below, Tom above). At “Nina presses” the lamp goes on. At “Tom presses” it goes off. At “both say” two clouds: “My switch is broken”. At “at home” only Nina stands there, she presses, and the lamp stays on, green, with “20:04”. At the last sentence many pale hands at the switches go away, and one stays.

1. Zoe asks the team. At eighteen past six, Nina put the old version back.
2. At nineteen past six, Tom brought in his repair: version two point five.
3. He started from the broken version, so the fault came back with it.
4. It is like one lamp on a stair, with two switches. Nina presses, and the light goes on.
5. Tom presses his switch at almost the same time, and the light goes off again.
6. Both look at the dark lamp, and both say: my switch is broken.
7. At eight, Tom was at home. Nina pressed again, and the light stayed on.
8. So this evening did not need more hands. It needed one hand at a time.

### 8. The fire brigade arrives

**Picture:** Soft 3D: a street at night, a house with smoke from one window. A fire engine arrives. At “one person” a person with a white helmet stands on the street, with a radio and no hose, and looks at the full house. At “hose” a team of two with a hose goes to the window, and water comes. At “neighbours” one person stands with three neighbours on the other side of the street. At “board” one person writes on a board: “21:04 arrived”, “21:06 water on”. At the last sentence a small candle behind the window with a question mark, pale, and the water goes on.

1. A house burns, and the fire brigade arrives.
2. One person leads. This person stands on the street, sees the full house, and holds no hose.
3. One team works at the fire with the hose, and only this team.
4. One person talks to the neighbours, so nobody has to shout at the team.
5. One person writes each time on a board: arrived, water on, all people out.
6. And nobody asks now who left the candle on. First the water, then this question.

### 9. Somebody must say the roles

**Picture:** The same street. The four people get their plates, one after the other: “leads”, “works”, “talks”, “writes”. Beside each one the small flat face of the team: Zoe, Nina, Leo, Sam, each at “a team”. At “train” a small calendar with one mark in each week, and the signs on the jackets light up. At the last sentence the four faces of the team stand with no sign, and a speech cloud comes from Zoe: “Who does what?”.

1. Zoe sees four jobs in this picture: one leads, one works, one talks and one writes.
2. A team with a broken shop has the same four jobs.
3. On Monday, twelve people did a little of each job, so nobody did one of them fully.
4. One thing is different. The brigade trains, and each jacket shows the role.
5. A software team wears no jackets. So somebody must say the roles aloud, each time.

### 10. What is an incident?

**Picture:** At the left the clock 18:05 and the alarm. At “a normal day” three faces, each at an own desk with an own idea. Then three question cards, one below the other, each at its sentence: “Do customers feel it?”, “Does a second team have to help?”, “Is it still open after an hour?”. At “first ideas” a small label under the third card: “The first ideas are used up”. On Monday the first card gets a “yes” in blue. At “incident” the name comes in blue over the cards. At “say it early” two small sums side by side: “too early: 5 minutes of talk” and “too late: 10 payments each minute”.

1. When do you need these roles? Not for a small fault. So the team needs a sign to start.
2. Zoe writes three questions. Do customers feel the fault?
3. Must a second team help? Is the fault still there after one hour of work?
4. After an hour, your first ideas are used up, so you need more people.
5. One yes is enough. Then the fault is an incident: now it goes before all other work.
6. Somebody says this word aloud, and from this moment, the roles count.
7. Say it early. If it was not necessary, you lose some minutes of talk.
8. If you say it late, you lose ten payments in each minute.

### 11. How bad is it?

**Picture:** Three rows, one below the other, each with a small picture, and each comes at its sentence. Level 1: the payment page with a cross, “nobody can pay”, and a phone that rings at night. Level 2: a page with a grey place where the search was, “search is broken”, and a calendar of today. Level 3: a page of the team with a wrong colour, and a ticket. At “because” the reason lights up in each row: “each minute costs orders”, “customers have another way”, “no customer sees it”. At “the higher one” an arrow goes from row 2 up to row 1.

1. Not all incidents are a reason to wake twelve people. So Zoe writes three levels.
2. Level one: customers cannot do the thing that they came for, for example pay.
3. Call people now, also at night, because each minute costs orders.
4. Level two: a part is broken, for example the search, but customers have another way.
5. The team repairs it today, because customers feel it, but they can still buy.
6. Level three: no customer sees it. It becomes a ticket, a line in the list of work.
7. And between two levels, take the higher one, because it is easy to go down later.

### 12. Try two jobs at one time

**Picture:** A sheet of paper and a pen, large. At “count aloud” the numbers 30, 27, 24, 21 come out of a mouth, one after the other, and go on alone. At “write” the pen starts a line with an address, “12 Garden Street”; the numbers stop while the pen writes, and the pen stops while a number comes. At “one of the two stops” a clear gap in both rows. At “Nina” the same picture with Nina: in the upper row “the boss: how long?”, in the lower row a terminal with a command that is only half there.

1. Why does one person not do all four jobs? Try it, it needs ten seconds.
2. Count aloud from thirty down, in steps of three: thirty, twenty-seven, twenty-four.
3. Go on, and now write your address at the same time.
4. For most people, one of the two stops, because both jobs need words.
5. Nina has the same problem, when she repairs and the boss asks: how long will it take?
6. Her answer needs words, and her command needs words. So one of them waits, or goes wrong.

### 13. What is the lead?

**Picture:** The page incident.md at the right, new and empty, with four empty lines: Lead, Worker, Speaker, Writer. At the left Zoe, and around her four small cards: “How bad is it?”, “What do we know?”, “What do we do next?”, “Who does it?”. At “types no command” a terminal beside her gets a grey line through it. At “deep in one log line” a magnifying glass on one line, and the rest of the picture gets dark; then it gets light again. At “I lead” a speech cloud, and the line “Lead: Zoe” comes on the page.

1. The first job is to decide. Somebody must know the full picture and say what comes next.
2. This person is the lead. It is a role, not a rank: the lead need not be the boss.
3. The lead asks: how bad is it, what do we know, what do we do next, and who does it?
4. The lead types no command and repairs nothing.
5. Because a person who looks deep into one line of a log no longer sees the rest.
6. Who takes the role? The first one who says it. Zoe says: this is an incident, and I lead.

### 14. What is the worker?

**Picture:** The shop as a package in the middle. At the left many hands go to it; at “one person” all hands go away, only the hand of Nina stays. At “Nina, are you the worker” the cloud of Zoe, and at “yes” the cloud of Nina; the line “Worker: Nina” comes on the page. At “look” five faces with magnifying glasses look at graphs and logs, green. At “idea” a small card “idea” goes from Tom to Zoe, and from Zoe to Nina. A direct way from Tom to the shop gets a grey line through it.

1. The second job is to change the system. Only one person does it: the worker.
2. With one worker, two changes cannot cross, because all of them come from the same hand.
3. Zoe asks: Nina, are you the worker? Nina says yes.
4. The question needs a name and an answer. With “can somebody”, each one waits for another one.
5. All the others can still look: into the graphs, into the logs, into the code.
6. An idea goes to the lead. The lead decides, and then the worker does it.

### 15. Say it, do it, say what you see

**Picture:** Three speech clouds of Nina from left to right, each at its sentence: “I put version 2.3 back now.”, then a small terminal with a tick, then “It is back. I see a payment: paid.”. Under them a hand of Tom over a key: at “stop” his cloud “Wait, my repair starts too!”. At “one change” a scale: one weight, one result, with the words “I know what helped”; beside it two weights and one result, with a question mark.

1. Nina follows one small rule for each change. First she says what she will do.
2. I put version two point three back now. Then she waits a moment.
3. In this moment, another person can still say: stop.
4. Then she does it. And then she says what she sees, not what she hopes.
5. And she makes one change at a time, and looks at its result before the next one.
6. With two changes at once, nobody can say which one helped, and which one did damage.

### 16. What is the speaker?

**Picture:** At the left the boss and three customers with clouds: “how long?”, “can I pay?”. Their lines go to Nina, and she turns away from her terminal. At “speaker” Leo comes between them, the lines end at him, and Nina works again; the line “Speaker: Leo” comes on the page. Then a message, large, on the page of the shop, in three parts, each at its sentence: “You cannot pay at the moment.”, “We put the last version back.”, “Next news at 18:30.”. At “guess” a pale line “maybe the network?” gets a red cross.

1. The third job is to speak. The boss and the customers have questions, and they are right to ask.
2. The speaker answers all of them, so nobody has to ask the worker. Leo takes this role.
3. His message has three parts. What do customers feel? You cannot pay at the moment.
4. What do we do? We put the last version back.
5. When does the next news come? At half past six.
6. The time is important: a person who knows it need not ask again.
7. Leo writes only what is known. A guess that is wrong costs trust.

### 17. What is the writer?

**Picture:** Sam with the page incident.md, large. The line “Writer: Sam”. Then under “## Times” three lines, each at its word: “18:06 Zoe leads” (with the small word “fact”), “18:11 Zoe decides: version 2.3 goes back” (“decision”), “18:12 Nina: 2.3 is back” (“change”). At “late” a thirteenth person comes to the door, reads the page, and sits down with no question. At “chat” the two lines of the chat of Monday come: “18:21 Tom: ok my repair is in” and “18:23 Nina: ... the old version did not help”, and beside them the true order: 18:18 Nina, 18:19 Tom; two lines between them cross. At “small team” the four roles go to two faces: lead and speaker to one, worker to the other, and writer to the first one too.

1. The fourth job is to write. The writer puts one line on the page for each fact and each change.
2. First the time, then what happened. These lines together are the timeline.
3. Why not read the chat later? On Monday, Tom wrote first, and then Nina.
4. But Nina made her change before Tom. A chat shows when people write, not when they act.
5. The page also helps now: a person who comes late reads it, and need not ask.
6. In a small team, two people can share the four jobs: one works, and one does the rest.
7. But the worker never leads at the same time. You counted aloud, so you know why.

### 18. The same evening as a game

**Picture:** A calendar: “Wednesday”. A practice cluster as a second small shop with the sign “practice”, with practice customers as small coins, away from the real shop. The clock goes back to 18:00. At “goes live” 18:02 and version 2.4. At “alarm” 18:05. The page incident.md fills at the right: “18:02 version 2.4 goes live”, “18:05 the alarm comes”, “18:06 Zoe: this is an incident, and I lead”, “18:07 Nina, Leo and Sam say yes”, “18:08 level 1, because no customer can pay”, “18:09 Leo tells the customers. Next news at 18:30”. At the last sentence a small note: “They know the fault”.

1. On Wednesday, the team plays the evening again, with a practice shop and practice customers.
2. The clock says two past six, and the bad version goes live. At five past six, the alarm comes.
3. Zoe says: this is an incident, and I lead. Nina is the worker, Leo speaks, and Sam writes.
4. Nobody can pay, so it is level one. Leo sends the first message at nine minutes past six.
5. Four minutes after the alarm, all of this stands on the page.
6. The team knows the fault this time, so a quick end proves nothing.
7. They do not train the repair. They train the words.

### 19. Stop the damage first

**Picture:** A bath that runs over: water on the floor, the tap is open. At “look for the cause” a person looks at the pipes with a lamp, and the water rises. At “tap” a hand closes the tap, and the water stands still, green. Then the shop: at “ten payments” ten red coins fall in one minute, and one more row for each minute. Two cards side by side: “stop the damage: customers can pay again” (green, first) and “find the cause: why did it break?” (blue, later). At “save” a small paper “log of version 2.4” goes into a folder before the package 2.4 goes away.

1. Now Zoe has two questions. Why does the payment fail? And how can customers pay again soon?
2. When a bath runs over, you close the tap first. You do not look for the plan of the pipes.
3. Here it is the same: ten payments fail in each minute, also while the team thinks.
4. So the first aim is to stop the damage: customers can pay again.
5. For this, you often do not need the cause. You only need the last good state.
6. The cause can wait until tomorrow, but its traces cannot. So Nina first saves the log.

### 20. What changed last?

**Picture:** At the left a line of time with small marks: the shop was good for days, then the mark “18:02 version 2.4”, then red. Zoe's cloud: “What changed last?”. The clock 18:10, then 18:11 with the line “18:11 decision of Zoe: version 2.3 goes back” on the page. Then Nina's cloud: “I put 2.3 back now.” and the terminal, folder first-thirty: typed: kubectl rollout undo deployment/bookshop, and “deployment.apps/bookshop rolled back”. The clock 18:12. In the shop, 2.3 takes the place of 2.4. At “paid” the first green coin, and the line “18:12 Nina: 2.3 is back, payments work”.

1. At ten past six, Zoe asks one question: what changed last?
2. Until six, the shop worked. At two past six, a new version came. Nothing else changed.
3. This is not a proof. But to go back is quick, and you can take it back again.
4. So Zoe decides: version two point three goes back. Sam writes it down.
5. Nina says: I put two point three back now. She waits a moment, and nobody says stop.
6. The command is kubectl rollout undo, with the name of the shop. It is twelve past six.
7. Then she says what she sees: version two point three is back, and a payment is good.

### 21. Tom has a repair too

**Picture:** Tom with the package 2.5 under his arm, at the door of the shop. His cloud: “I have a repair. Can I ship it?”. Zoe's cloud: “Not now. We look at one change.” At “write” the line “18:13 Tom has version 2.5, not used” comes on the page, grey. The package goes on a shelf with the word “later”. Under the picture the minutes 18:12, 18:13, 18:14 with green coins. At “Monday” a small pale picture of the lamp and the two switches with “18:19”; at the last sentence only one hand is at the switch, and the lamp is on.

1. At thirteen past six, Tom says: I have a repair. Can I bring it in?
2. Zoe says: not now. We look at the change of Nina first.
3. Sam writes the idea on the page, so it is not lost, and Tom need not fight for it.
4. On Monday, nobody gave Tom an answer, because he never asked. Nobody told him to ask.
5. Now he asks, and nothing takes the place of version two point three.
6. The payments stay good at thirteen, fourteen and fifteen minutes past six.

### 22. Why wait ten minutes?

**Picture:** The graph of the shop, last five minutes, grows from 18:10 on: high until 18:12, then it falls in five steps to 0 at 18:17 (numbers in the notes). At “five minutes” a frame of five boxes moves along the minutes: the red boxes leave it one after the other. At “ten” the second five boxes, all green. At “one minute” a pale red mark: “Monday: 1 good minute”. Then the clock 18:22, Zoe's cloud “The incident is over.”, the line “Over: 18:22” on the page, and Leo's message: “You can pay again.”.

1. The payments are good. Is the incident over? On Monday, a good time ended after one minute.
2. The graph counts five minutes together. So it needs five good minutes to forget the bad ones.
3. At seventeen past six, it shows zero for the first time.
4. Zoe waits five minutes more, because a fault that comes back must have time to show itself.
5. Why not an hour? Because the team waits too, and an alarm still watches the shop.
6. At twenty-two past six, she says aloud: the incident is over.
7. Leo tells the customers that they can pay again. Without the word “over”, some people go on.

### 23. Three lengths on one line

**Picture:** Two lines of time, one above the other, with the same scale: “Monday” from 18:02 to 20:04 and “the game” from 18:02 to 18:12. At “three minutes” the pieces from 18:02 to 18:05 light up on both lines, with “until seen”. At “one hundred and twenty-two” the red piece of Monday, with “until stopped”. At “more than one thousand” its sum: 122 minutes x 10 payments = 1,220. At “no second change” the line of Monday ends at 18:18, the rest gets pale, and the sum is 16 x 10 = 160. At “third length” a mark far at the right behind a cut in the line, with “until repaired: days”. At “its own cure” three cards under the lines: “1. A better alarm”, “2. A quick way back”, “3. A calm repair”. At the last sentence two questions in their place: “Why did it break?” and “Why did it stay broken?”; the second one gets a blue frame.

1. On Thursday, the team sits together for one hour. Now they learn. This talk is the review.
2. It begins with the timeline. After three minutes, somebody saw the fault: the alarm came.
3. On Monday, the damage stopped after one hundred and twenty-two minutes.
4. With ten payments in each minute, more than one thousand two hundred payments failed.
5. With no second change, it is sixteen minutes, and about one hundred and sixty payments.
6. The third length is the repair of the cause. It can need days, because no customer waits for it.
7. Why three? Each one has its own cure: a better alarm, a quick way back, a calm repair.
8. So the question is not only why the shop broke. It is also: why did it stay broken?

### 24. A person is not a cause

**Picture:** A card “cause” with the words “Tom was careless”. At “be careful” the card gives only one task: “Tom: be more careful”. At “another person” the scene of 18:19 with a place for one person: the same call with too many voices, the same chat, the same open pipeline. Tom stands there; at “Leo” Tom goes out and Leo comes in, and his hand goes to the same key. The card gets a red cross at “the same thing”. A new card comes, green: “Two people could ship at the same time, and nobody saw it”.

1. One answer is quick: Tom was careless. He brought in a repair and asked nobody.
2. Test this answer. Take Tom away, and put Leo in his place.
3. Leo hears the same loud call, and he reads the same chat. Nobody tells him about Nina.
4. He has a good idea. The pipeline ships it: it brings the version live, and asks nobody.
5. So Leo does the same. If another person makes the same mistake, the person is not the cause.
6. The cause is what both had around them: the pipeline lets two people ship, and nobody sees it.
7. And you can change this. You cannot repair a person.

### 25. What does no blame mean?

**Picture:** Two rows, each with three pictures. Upper row, red: “Tom gets the blame”, then “next time, he says nothing”, then the page incident.md with a hole at 18:19. Lower row, green: “Tom tells what he saw”, then “18:19 Tom brings in version 2.5”, then the full page with no hole. At “review with no blame” the name comes in blue. At “what did you see” a card with two questions: “Why did you not think?” (grey, crossed out) and “What did you see at that moment?” (green).

1. Zoe has a second reason not to look for a guilty person.
2. Zoe found the good minute, but only Tom knew what happened at nineteen past six.
3. If Tom gets the blame, the next person says nothing, and the page keeps its hole.
4. So the team writes a review with no blame: it names what happened, and not who is bad.
5. It does not mean that nobody has to do anything. The tasks come soon.
6. It also changes the question. Zoe asks Tom: what did you see at that moment?

### 26. Five times why

**Picture:** Five cards like stairs that go down, each one at its sentence, with the word “why?” between them: “The damage took two hours”, “Nobody saw that the old version helped”, “After one minute, version 2.5 took its place”, “Tom did not know about the change of Nina”, “It stood nowhere”, “Nobody had the job to write”. At the last one a green task comes beside it: “One person writes”.

1. How do you come from the damage to such a cause? Ask why, again and again.
2. Why two hours? Because nobody saw that the old version helped.
3. Why did nobody see it? Because after one minute, the version of Tom took its place.
4. Why did Tom ship then? He knew nothing about the change of Nina.
5. Why did he not know? She said it in a loud call, and it stood nowhere.
6. Why did it stand nowhere? Because nobody had the job to write it down.
7. Stop here, because the team can change this: from now on, one person writes.

### 27. One chain is not enough

**Picture:** The stairs of the last step small at the left. At “two answers” the third card gets a second way: “The pipeline lets two people ship at the same time”. At “one more first question” a second stair at the right with an own first card: “Why did version 2.4 go live at all?”, then the message from the shop to the bank as two small texts: 2.3 sends “amount: 1250”, 2.4 sends “total: 1250”, and the bank answers “no field amount”. Then the card “No test pays with a practice bank”. At the end three green points, one at the foot of each way.

1. Five is not a magic number. Sometimes three questions are enough, and sometimes you need seven.
2. And one question can have two answers. Tom also shipped because the pipeline let him.
3. And Zoe asks one more first question. Why did the bad version go live at all?
4. In the log that Nina saved, the bank says: no field amount.
5. A field is a value with a name. Version two point four sent the name total, and not amount.
6. Nobody saw it before, because no test paid with a practice bank.
7. So one evening has more than one cause. Follow each way to its end.

### 28. A task with a name and a date

**Picture:** At the top a pale card “We must be more careful”, with three empty places: name, date, check; it gets a red cross. Then a table with three rows, each at its sentence, and the columns “Task”, “Name”, “By”, “How do we see it?”. Row 1: “While an incident is open, only the worker ships”, “Tom”, “14 January”, “Tom tries to ship in a game: stop”. Row 2: “A test pays with a practice bank”, “Nina”, “14 January”, “Version 2.4 fails the test”. Row 3: “The graph also shows each minute alone”, “Sam”, “12 January”, “18:18 stands out”.

1. Each cause gets a task. What is a good one? Not this one: we must be more careful.
2. Nobody knows who does it, by when, and how the team sees that it is done.
3. So each task gets three things: one name, one date and one check.
4. In an incident, only the worker can ship. Tom builds this by the fourteenth of January.
5. The check: in the next game, Tom tries to ship, and the pipeline says stop.
6. One name, and not a team, because each one in a team thinks that another one does it.
7. Nina writes a test with a practice bank. Sam makes a graph that shows each minute alone.

### 29. Did somebody do it?

**Picture:** A calendar: 21 January, “10 minutes: the tasks”. The table of the last step comes back small. The terminal, folder first-thirty: typed: ./may-ship.sh Tom game.md, then its line “STOP: an incident is open. Only Nina ships. Ask Zoe.”. Beside it the page game.md with the lines “Worker: Nina” and “Over:” with nothing behind it; at “reads the page” these two lines light up. Row 1 of the table gets a green tick. Row 2 gets a green tick at “test”. Row 3 stays open at “not ready”, yellow, with a new date: “28 January”.

1. Tasks are easy to forget when the shop works again. So the review ends with one more date.
2. Two weeks later, the team looks at the three tasks for ten minutes, and does each check.
3. In a new game, Tom tries to ship. His small script is now the first step of the pipeline.
4. It reads the page of the game. The worker is Nina, and the line “over” is still empty.
5. So it says stop, and the pipeline ends there. If Zoe says yes, Nina can ship it.
6. The test of Nina is ready too. The graph of Sam is not, so it gets a new date.
7. A task is done when the check says so, not when somebody says so.

### 30. When is less enough?

**Picture:** Two cases from top to bottom, each with its answer at the right. “One person, 10 minutes”: one face and the page with three lines. “Many teams, some hours”: more faces, and at “hands over” Zoe's cloud “You lead now.” and the answer “Yes, I lead.”. At “other names” a small table: lead = incident commander, worker = operations lead, speaker = communications lead, writer = scribe.

1. You see a small fault, and you repair it alone in ten minutes. Then you need no roles.
2. But write the times, also then. If it takes longer, the next person knows what you did.
3. The other end is a long night. Then the lead gets tired, and gives the role away, by name.
4. You lead now. Yes, I lead. Without this yes, nobody leads.
5. Many companies use other names: the lead is often the incident commander.
6. And the review often has the name postmortem. The jobs are the same.

### 31. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “Say the word incident early”, “Say each change before you do it”, “Write the time of each change”. Do not: “Repair and lead at the same time”, “Trust an average of five minutes alone”, “Write a task with no name and no date”. Each line comes at its sentence.

1. Some rules help you in each incident.
2. Say the word incident early, because a wrong start costs minutes, and a late one costs orders.
3. Say each change before you do it, so another person can still say stop.
4. Write the time of each change, because the chat shows only when people wrote.
5. Do not repair and lead at the same time: one of the two stops.
6. Do not trust an average alone. Look at each minute after a change.
7. Do not write a task with no name and no date, because nobody does it.

### 32. One hand on the wheel, and your turn

**Picture:** The wheel of the opening, straight from the front, with the two hands of one person and the car on its road. Around it one map with three fields, each at its word: “Lead” (lead, worker, speaker, writer), “Stop” (old version back, one change at a time, wait ten minutes), “Learn” (timeline, causes, tasks with a name). Then the page incident.md with its empty lines, and a repository of the viewer. Below, two steps for the viewer: “1. Copy incident.md into your repository” and “2. Tell your team where it is”.

1. One day, at two past six, the shop breaks again, with another fault.
2. This time, one person leads, and one hand changes the system. Customers hear the truth.
3. First the damage stops. The team looks for the cause the next day, and it is not a person.
4. Three words stay: lead, stop, learn.
5. Now it is your turn. Put an empty page incident.md into your repository.
6. It has a line for the level, four lines for the roles, and a place for the times.
7. Then tell your team where it is, before the next evening like this one.
