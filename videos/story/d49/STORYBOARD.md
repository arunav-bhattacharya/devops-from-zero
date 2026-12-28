# SLOs, error budgets and alarms: storyboard

**Claim:** Write down what is good enough, and wake a person only when the customers lose it too fast.

**The idea:** Frida is on call for the bookshop. After two hundred alarms that needed no person, her phone is on silent, and she misses the one that counts: the payments fail. A house with a doorbell, a fire alarm and a meter shows the three ways to tell a person something, one time, in steps 4 and 5. After that, the story is only the work of Leo, who works in the same team: he measures the good share of the payments, gives it a target, gets a budget and a speed from it, and gives each alarm of the week its place.

| Real thing | In the story |
|---|---|
| A page: an alarm that wakes a person | The fire alarm: get up now |
| A ticket | The doorbell with a letter: today is early enough |
| A graph on the dashboard | The meter in the cellar: you look when you want |
| Too many alarms | A fire alarm that rings for each piece of toast |

## Where the comparison stops

1. A fire alarm knows only yes or no. An error budget also shows how fast the trouble grows. Step 5 says this.
2. The bookshop, the two hundred alarms with their four numbers, the times of the two nights, the 10,000 payments for each day and the 40 failed payments of step 13 are examples.
3. Each terminal line comes from a real run (redo/brief/runs/d49) of the small shop in labs/bookshop-watch. The rest is arithmetic of the script error_budget.py, with the same number of payments in each minute. A real shop has fewer payments in the night, so the night costs fewer payments than its minutes say.
4. The values 14.4 in one hour and 1 in three days are the start values of the SRE Workbook of Google for a target of 99.9 percent. The book also uses a second, shorter time window. The page says this.
5. A phone can let one number ring through silent mode. This helps only when the number is rare, so the list of alarms must be short first.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The alarm that nobody heard |  | 41 s |
| 2 | What does “on call” mean? |  | 37 s |
| 3 | What did a person do? |  | 38 s |
| 4 | A doorbell and a fire alarm | House | 32 s |
| 5 | The alarm that rings for toast | House | 32 s |
| 6 | What do the customers feel? |  | 32 s |
| 7 | A copy of the shop on the laptop |  | 24 s |
| 8 | What is an SLI? |  | 36 s |
| 9 | Leo breaks the store and counts again |  | 38 s |
| 10 | What is an SLO? |  | 29 s |
| 11 | Why not one hundred percent? |  | 28 s |
| 12 | What is an error budget? |  | 38 s |
| 13 | A budget is there to use |  | 29 s |
| 14 | What is a burn rate? |  | 34 s |
| 15 | Two faults, two speeds |  | 35 s |
| 16 | What is a page? |  | 37 s |
| 17 | Why fourteen point four? |  | 42 s |
| 18 | What is a ticket? |  | 35 s |
| 19 | Each alarm gets its place |  | 36 s |
| 20 | A note for two in the morning |  | 30 s |
| 21 | From a payment to an alarm |  | 30 s |
| 22 | When is a simpler thing enough? |  | 29 s |
| 23 | Dos and don’ts |  | 36 s |
| 24 | Thursday night again |  | 40 s |

Total: about 13:38.

### 1. The alarm that nobody heard

**Picture:** Frida at her kitchen table at night (cu12-night), with her phone. The phone shows a list of alarms of the app “Bookshop”: “Processor busy”, “Program started again”, “Disk half full”, each new one at its word, all with the same grey bell. At “silent” the bell of the phone gets a line through it. At “ten past two” the clock says 02:10 and the line “Payments fail” comes into the list, in the same grey as the others, with the number 201. Signs: Expected “Frida wakes up” (green), Wrong “Alarm on silent” (red). Behind the scene, at “same”: a wall with two hundred small bells in exact rows, all of them move. One bell in the middle is red, and it rings in the same way as the others. At “seven” the clock says 07:00. At the title the wall has only three bells. One is large and green, with the name “Customers cannot pay”.

1. In one week, your phone gets two hundred alarms about your online bookshop.
2. A busy processor, a program that starts again, a disk that is half full: none of them needs you.
3. So on Thursday night, you put the phone on silent.
4. At ten past two, the payments fail, and the right alarm comes: number two hundred and one.
5. It looks the same as all the others, so nobody hears it, and until seven, no customer can pay.
6. The cure is an SLO: a target that says how good the shop must be for its customers.
7. In this video, you write a target, calculate an error budget, and keep the few alarms that count.

### 2. What does “on call” mean?

**Picture:** Frida and her phone at the left. A calendar with seven days comes at “week”, each day with a sun and a moon. At “Friday” Leo stands beside her (Leo: grey hair, glasses, dark blue top), at a desk with a screen. At the right the shop: a box with the name “Bookshop”, and below it its store with the sign of Redis. At “stopped” the store gets a red cross, and the line between the shop and the store breaks; three payments arrive at the shop, and each one gets a red cross. At “One command” the store is green again. At the end two bars, one under the other: repair 1 minute, very short, and wait 4 h 50 min, very long and red.

1. This was the week of Frida, an engineer on call for the bookshop.
2. On call means: for one week, the alarms of the shop come to her phone, day and night.
3. When something breaks, she gets up and repairs it.
4. On Friday morning, she looks for the fault together with Leo, who works in the same team.
5. The shop keeps its orders in a store, the database Redis. This store stopped at ten past two.
6. Without the store, each payment failed.
7. One command starts the store again. This takes one minute, but the shop waited almost five hours.

### 3. What did a person do?

**Picture:** A long printed list on the desk of Leo and Frida. It folds into a table with four rows, and one row comes at each number: “90  Processor busy”, “50  Program started again”, “40  Disk half full”, “20  Test server does not answer”. At the right a column “What did a person do?”; in each row the word “nothing” comes. A counter below grows: 90, 140, 180, 200. At the last sentence row 201 comes below the table: “1  Payments fail”, in red, with the words “start the store again”, and beside it the same grey bell as in the four rows.

1. Leo prints all the alarms of the week, and asks one question: what did a person do?
2. Ninety times, the processor, the part that calculates, was busy. Frida looked, and did nothing.
3. Fifty times, a program stopped and started again. It ran well after that, so she did nothing.
4. Forty times, a disk was half full. The other half was free.
5. Twenty times, a test server did not answer. The team does not use this server any more.
6. These are two hundred alarms, and the answer is always the same: nothing.
7. Only the next one needed a person, and it had the same sound.

### 4. A doorbell and a fire alarm

**Picture:** Soft 3D: a house, open at the front, with two floors and a cellar, and one person in it. At “doorbell” the bell at the front door rings, and a letter lies on the mat. The person drinks the coffee first and then gets the letter. At “fire alarm” the round device on the ceiling gets a red ring, and the person stands up at once. At “cellar” the water meter in the cellar comes, with a small light; it makes no sound. At the end all three have a sign: “today”, “now”, “when you want”.

1. Think of a house with a doorbell and a fire alarm.
2. The doorbell rings, because a letter is there. It is good to know, but nothing burns.
3. You can drink your coffee, and get the letter after that.
4. The fire alarm rings: get up now, and act.
5. In the cellar is a meter for the water. It never rings, and you look at it when you want.
6. So the house has three ways to tell you something, and only one of them can wake you.

### 5. The alarm that rings for toast

**Picture:** The same house. A toaster in the kitchen; a small cloud goes up, and the fire alarm rings with a red ring, three times. The first time the person runs; the third time the person takes the battery out, and the device turns grey. At “real fire” a flame comes in the kitchen, the device stays grey, and it gets a red cross. At “Frida” the phone of Frida stands for a moment beside the grey device, with its bell and a line through it. At “yes or no” two large words beside the device: “yes / no”. At “how fast” a flame that grows, with a small scale beside it.

1. Now the fire alarm also rings for each piece of toast.
2. On the first day, you run. After two weeks, you take the battery out.
3. You did nothing strange. The alarm taught you that it means nothing.
4. Then a real fire comes, and the house is silent.
5. The phone of Frida had the same problem: one sound for each small thing.
6. One thing is different: a fire alarm knows only yes or no.
7. Leo also wants to know how fast the trouble grows.

### 6. What do the customers feel?

**Picture:** Flat again. The phone of a customer at the left with the page of the bookshop: a book, 18 dollars, the button “Pay”. At the right, behind a line, the inside of the shop: a processor with 95 %, a program with a round arrow, a disk. At “three things” three states of the phone come one after the other: “payment failed” (error), a page with a round wait sign (slow), an empty page (no answer). Above the phone the word “symptom” in blue at its word. Above the inside of the shop the word “cause” at its word. At the last sentence lines go from many small causes to the one symptom on the phone.

1. Which alarm of the shop is the fire alarm? Leo starts with the customers.
2. A customer opens the shop, picks a book and pays. A busy processor means nothing to this person.
3. Customers feel three things: an error, a slow page, or no answer at all.
4. What the customers feel is called a symptom.
5. The thing behind it, for example a full disk or a stopped store, is called a cause.
6. One symptom can have a hundred causes. So one alarm on the symptom finds them all.

### 7. A copy of the shop on the laptop

**Picture:** The black terminal, folder bookshop-watch. The command docker compose up -d --wait; its last two lines: “Container bookshop-watch-redis-1 Healthy”, “Container bookshop-watch-shop-1 Healthy”. At the right two containers come at their words: the shop with the name “Bookshop”, and Redis with its sign, with a line between them. Then typed: curl -X POST localhost:8000/pay. The answer: “paid: order 1”. One small payment goes from the terminal to the shop, then to the store, and back, green.

1. Leo wants to measure one symptom: payments that fail.
2. He does not break the real shop for this. He starts a copy of it on his laptop, with Docker.
3. One command starts the two parts: the shop, and its store Redis.
4. Then he pays one time with curl, a tool that sends a request from the terminal.
5. The shop answers: paid, order one.

### 8. What is an SLI?

**Picture:** At the left a formula that builds in the middle of the picture: “good payments” over a line, “all payments” under it, and “= SLI” at the word SLI, with its long name below. Then one answer of the shop as a card: “201 paid”, green; a second card “503 payment failed”, red; between them a line with “500”. Then the terminal with the loop, two lines: for i in $(seq 200); do curl -s -o /dev/null \ and -w '%{http_code}\n' -X POST localhost:8000/pay; done > sli.txt. The file sli.txt beside it fills with small lines “201”, and its counter runs from 0 to 200. At the end the word “metric” stands over the number.

1. One good payment does not say much. How good is the shop for all customers?
2. Leo counts the good payments, and divides them by all payments.
3. This share is called an SLI. The long name is service level indicator.
4. Each answer of the shop has a status, a number. Five hundred or more: the shop failed.
5. So a payment is good when its status is below five hundred.
6. A loop sends two hundred payments with curl, and writes each status into the file sli.txt.
7. A number that you measure again and again is also called a metric.

### 9. Leo breaks the store and counts again

**Picture:** The terminal. typed: awk '$1 < 500' sli.txt | wc -l, output 200. At the right two hundred small squares in exact rows, all green, and above them “SLI 100 %”. Then docker compose stop redis: the container Redis gets grey with a red cross. The second loop (seq 20, >> sli.txt): twenty more squares come, all red, with “503”. The awk line again: 200. Then wc -l < sli.txt: 220. The number above the squares goes from 100 % down to 90.9 %, and it is red. The older commands go away when the new ones come, eight lines at most.

1. Now the file has two hundred lines, one for each payment.
2. awk reads the file and keeps each line with a status below five hundred. wc counts these lines.
3. The answer is two hundred. All payments are good, so the SLI is one hundred percent.
4. Then Leo makes the fault of the night: he stops the store.
5. He sends twenty more payments, and each of them gets the status five hundred and three.
6. awk still finds two hundred good lines, but the file has two hundred and twenty.
7. The SLI falls to ninety point nine percent. Now the symptom has a number.

### 10. What is an SLO?

**Picture:** The number 90.9 % with a question mark. Then a scale from 90 to 100 percent: the needle stands at 90.9. At “target” a line comes on the scale at 99.9, green. Beside it a card, like a short file with the name slo.txt: “payments: 99.9% good in 30 days”. At “one thousand” a field of a thousand small dots, and one of them is red. At the last sentence two words: under the needle “SLI: what you measure”, at the line “SLO: what you want”.

1. Is ninety point nine percent good or bad? Without a target, nobody can say it.
2. So the team writes down a target for the SLI, and a time for it.
3. For the payments, they take ninety-nine point nine percent, in thirty days.
4. This target is an SLO, a service level objective.
5. It means: of one thousand payments, nine hundred and ninety-nine must be good.
6. The SLI is what you measure. The SLO is what you want.

### 11. Why not one hundred percent?

**Picture:** The card slo.txt; its number changes to 100 % and gets a question mark. A row of steps goes up: 99 %, 99.9 %, 99.99 %. On each step stands a pile of coins, and each pile is much higher than the one before (no numbers on the piles). At “phone network” the way from the customer to the shop: the phone, the mast of the network, the shop. The mast blinks red; the shop is green. At the end the number on the card is 99.9 % again, with a green tick.

1. Why does the team not write one hundred percent? No shop can keep this promise.
2. Each new version of the shop is a small risk. With one hundred percent, no change is possible.
3. And each more exact target costs much more: more servers, more tests, more work.
4. The customers do not even see the difference, because their phone network fails more frequently.
5. So the right target is the one where the customers are content.

### 12. What is an error budget?

**Picture:** A long bar: 99.9 % green, and at its end a very small piece. The camera goes near to this piece: 0.1 %, blue, with the name “error budget”. Then the terminal: typed: python3 error_budget.py 99.9 30 10000. Three short pointers show the three numbers: target, days, payments of one day. The output, three lines: “target: 99.9% good in 30 days”, “budget: 300 of 300,000 requests can fail”, “budget: or 43.2 minutes with no good answer”. The numbers 300 and 43.2 minutes get a mark at their words. At the end two bars of time: 43 minutes (blue), and the night with 290 minutes (red), almost seven times as long.

1. The target also says how much can fail: one hundred minus ninety-nine point nine.
2. This small rest, zero point one percent, is called the error budget.
3. How much is it for the shop? Leo has a small script for this.
4. He gives it three numbers: the target, the days, and ten thousand payments for each day.
5. In thirty days, the shop gets three hundred thousand payments, and three hundred of them can fail.
6. In time, this is forty-three minutes in which no payment goes through.
7. The night of Frida had two hundred and ninety minutes. This is the budget of more than six months.

### 13. A budget is there to use

**Picture:** A tank with the mark “300 payments”, full and blue. A new version of the shop comes as a box “version 2”. It fails: 40 small red payments go out of the tank, and the level falls to 260. The version gets repaired and turns green. The next versions come: 3, 4. Then the tank is empty, red. The road of the new versions gets closed, and Leo works on the shop with a tool. At “rule” the card slo.txt has a second line: “budget empty: repair first”.

1. The team can use this budget, as long as some of it is left.
2. A new version of the shop comes, and it has a fault. Forty payments fail.
3. This is not good, but the budget has room for it. The team repairs the fault and continues.
4. When the budget is empty, the team makes no new features. It repairs the shop first.
5. All agreed on this rule before, so nobody must discuss it in a bad moment.

### 14. What is a burn rate?

**Picture:** Two tanks beside each other, each with 300 payments. The left one gets empty drop by drop over a line of thirty days. The right one gets empty in one night. At “burn rate” the name comes over a round speed meter. Then three cards, one after the other: “0.1 % fail, burn rate 1, 30 days”, “1 % fail, burn rate 10, 3 days”, “100 % fail, burn rate 1,000, 43 minutes”. With each card, the tank below gets empty faster, and the needle of the meter goes up.

1. Three hundred failures in thirty days are in the plan. Three hundred in one night are not.
2. So Leo also needs the speed: how fast does the budget go?
3. This speed is the burn rate: the share that fails now, divided by the budget.
4. Zero point one percent fail: the burn rate is one, and the budget lasts exactly thirty days.
5. One percent fails: the burn rate is ten, and the budget is gone after three days.
6. All payments fail: the burn rate is one thousand, and the budget lasts forty-three minutes.

### 15. Two faults, two speeds

**Picture:** The terminal. First python3 error_budget.py 99.9 30 10000 --failed 2 --hours 1 with its three lines: “burn rate: 20.0”, “the full budget lasts 1.5 days”, “used in 1 h: 2.8% of the budget”. Beside it a line of time of thirty days, on which a red bar gets empty after 1.5 days. Then the old lines go away, and the second command comes: --failed 0.3 --hours 168, with “burn rate: 3.0”, “the full budget lasts 10.0 days”, “used in 168 h: 70.0% of the budget”. A second bar, orange, gets empty after 10 days, and its first seven days have a mark: 70 %. At the end the first bar has the word “now”, the second one the word “this week”.

1. Leo calculates two faults. In the first one, two percent of the payments fail for one hour.
2. The burn rate is twenty. If nobody acts, the budget is gone in one and a half days.
3. In the second one, only zero point three percent fail, but they fail all week.
4. The burn rate is three. This is a slow leak, and the budget lasts ten days.
5. But in this one week, the leak takes seventy percent of the budget.
6. So the first fault needs a person now. The second one needs a person this week.

### 16. What is a page?

**Picture:** The word “page”, and beside it an old pager, a small device with a short line of text, which turns into the phone of Frida. Then a gate with two questions, one under the other: “Do customers feel it now?” and “Can a person do something now?”. A red alarm goes through both with two green ticks, and the phone rings. A grey alarm “Processor busy” stops at the first question. At “fourteen point four” the speed meter of step 14 comes, with a line at 14.4. One lost payment: the needle moves a little. A night with no payments: the needle goes over the line.

1. An alarm that wakes a person has its own name: a page.
2. In the past, it came to a pager, a small device that people carried before the phone.
3. A page costs sleep, so it must pass two questions.
4. Do customers feel it now? And can a person do something about it now?
5. For the speed, Leo takes a value from a book of Google: a burn rate of fourteen point four.
6. When the last hour is faster than this, the phone rings.
7. One lost payment does not wake Frida. When all payments fail, she knows it after some minutes.

### 17. Why fourteen point four?

**Picture:** A long bar: the budget of 30 days, cut into 30 days, 720 hours. At “two percent” its first small piece gets amber, true to scale. Below it the calculation: 2% of 720 hours = 14.4 hours. At “speed” two rows: one hour on the clock, 14.4 hours of the budget. At “morning” three cards with what is left: after 1 hour 98%, after 8 hours 84%, after 2 days nothing. At “shop” 300 failures in 30 days, 2% = 6, and the phone that rings.

1. Why fourteen point four, and not ten? You can calculate this number.
2. The budget is for thirty days. These are seven hundred and twenty hours.
3. A small part can go in each hour. But the book says: two percent in one hour is too much.
4. Two percent of seven hundred and twenty hours are fourteen point four hours.
5. So at this speed, one hour takes the budget of more than fourteen hours.
6. Can it wait? Eight hours of sleep cost sixteen percent, and after about two days, all is gone.
7. In this shop, two percent of three hundred failures are six.
8. So with more than six failed payments in one hour, the phone rings.

### 18. What is a ticket?

**Picture:** The slow leak as a small drop at the tank. A list with the title “Work for today” and three lines: “New payment method”, “Payments: 0.3 % fail, all week” (this one comes at “ticket”, with a blue mark), “Update the documentation”. A sun over it. A line on the speed meter at 1, with the words “3 days”. The leak has its needle at 3, over this line and under 14.4. At the end Frida sleeps, her phone is dark, and in the morning Leo takes the line from the list.

1. And the slow leak? It can wait for the morning, but it cannot wait for a month.
2. So it becomes a ticket: one line in the list of work for the day.
3. The book has a value for this too: a burn rate above one, for three days.
4. At a burn rate of one, three days take ten percent of the budget. So a person must look.
5. The leak has a burn rate of three, so it gets its ticket.
6. In the morning, Leo opens the ticket and looks for the cause. Nobody lost any sleep.

### 19. Each alarm gets its place

**Picture:** The table of step 3 at the left with its four rows. At the right four places, one under the other: page (red bell), ticket (list), dashboard (a graph), delete (a bin). Each row goes to its place at its word: “Processor busy” and “Program started again” to the dashboard, “Disk half full” to the ticket, and its text changes to “Disk almost full”; “Test server” goes into the bin. Then three alarms come to the place page, at their words: “Customers cannot pay”, “The shop is very slow”, “The shop does not answer”. A counter for the night goes from 200 to 3.

1. Now Leo takes the list of the week again, and gives each alarm a place.
2. The busy processor goes to the dashboard, the screen with the graphs. It is a cause.
3. The restarts go there too. They help Frida when she looks for the cause of a real fault.
4. The disk gets a ticket, but only when it is almost full.
5. The test server is gone, so Leo deletes its alarms.
6. For the night, he writes three alarms, and each one is a symptom.
7. Customers cannot pay. The shop is very slow. The shop does not answer.

### 20. A note for two in the morning

**Picture:** The phone with the page “Customers cannot pay”. Under it a note comes with three lines, each at its word: “What it means: payments fail”, “Look first: the store Redis”, “If this does not help: call Leo”. Then the terminal: docker compose start --wait redis, with the last line “Container bookshop-watch-redis-1 Healthy”. The container Redis turns green. Then curl -X POST localhost:8000/pay, and “paid: order 202”, with a green tick on the note.

1. One thing is still missing. At two in the morning, nobody thinks fast.
2. So each page gets a short note with three lines.
3. What does this alarm mean? What do I look at first? And who can help me?
4. For the payments, the note says: look at the store Redis first, and start it again.
5. Leo tests his own note on the laptop. He starts the store, and pays one more time.
6. The shop answers: paid. The note is correct.

### 21. From a payment to an alarm

**Picture:** One drawing that builds from the left to the right. The customers with their payments; the counter with good and all (SLI); the scale with its line at 99.9 % (SLO); the tank (error budget); the speed meter (burn rate). At the right the meter has three ways out: “fast” to the phone (page), “slow” to the list (ticket), and from the inside of the shop a separate way to the graph (dashboard). At the last sentence the sign of Prometheus stands at the counter, in place of the hand of Leo.

1. This is the full way in one picture.
2. The customers pay, and each payment is good or bad. The SLI is the good share.
3. The SLO is the target for it, and the rest is the error budget.
4. The burn rate shows how fast the budget goes.
5. Fast means a page, and slow means a ticket. The causes stay on the dashboard.
6. Leo counted by hand. For a real shop, a program counts all the time, for example Prometheus.

### 22. When is a simpler thing enough?

**Picture:** Two cases beside each other. Left, at “ten orders”: a small shop with ten small squares, one of them red, and the number 90 %, with a red cross on the percent sign. Below it, at “one check”: a clock that sends one request each minute from outside to the shop, with a green tick. At “front page” the two pages of the shop: the front page with 200, green, and the payment with 503, red; the check goes first to the front page (a red cross on this way), then to the payment page (a green tick). Right, at “many customers”: the large shop with the card slo.txt.

1. Does each app need all this? No.
2. A shop with ten orders in a day learns nothing from a percentage: one failure is ten percent.
3. For such a shop, one check from outside is enough: each minute, a service asks for a page.
4. But ask for the page that counts. In that night, the front page was good, and the payments failed.
5. Write an SLO when many customers need the app, and when people are on call for it.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “Alarm on symptoms”, “A note and a second person”, “Look at the alarms each week”. Do not: “A page for a cause”, “A target of 100 %”, “An alarm that nobody answers”. Each line comes at its sentence.

1. Do this: make alarms for symptoms, because one of them finds many causes.
2. Do this: give each page a note, and a second person, for a night when the first one sleeps.
3. Do this: look at the alarms of each week, and ask what a person did.
4. Do not do this: wake a person for a busy processor. It does its work, and no customer feels it.
5. Do not do this: promise one hundred percent. Then each small fault breaks the promise.
6. And do not keep an alarm that nobody answers, because it hides the one that counts.

### 24. Thursday night again

**Picture:** Frida at her kitchen table again, at night. The phone shows only one alarm, large and green-framed: “Customers cannot pay”, with the note under it. The clock goes from 02:10 to 02:12 at “rings”, then to 02:25 at “payments go through”. Two bars of time: the old night with 290 minutes (grey), the new one with 15 minutes (green), and beside them the budget with 43 minutes. Then the wall of the opening with its three bells, small. Below two steps for the viewer: “1. Take your last ten alarms” and “2. Write what a person did”.

1. It is Thursday night again. The store stops at ten past two, and the payments fail.
2. Two minutes later, the phone of Frida rings. It is the only alarm of this night.
3. It says: customers cannot pay. Under it is the note: look at the store first.
4. She starts the store again, and at twenty-five past two, the payments go through.
5. These are fifteen minutes. The budget of the month has room for them.
6. Now it is your turn. Take your last ten alarms, and write next to each one what a person did.
7. Is the answer nothing? Then move the alarm to the dashboard, or delete it.
