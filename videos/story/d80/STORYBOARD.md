# Functions and queues: storyboard

**Claim:** Put work that can wait into a queue, and make sure that the same message two times does no harm.

**The idea:** Ingrid gets two parcels, because the Teashop said error to an order that was paid: only the program for the email was down. A waiter who hangs a slip on a rail shows the cure one time, in steps 6 and 7. After that, the story is only the work of Peter: he puts a queue behind the order, sees the message come back, kills a worker after the email, and gives the work a number, so that a second try changes nothing. At the end, a function takes the place of the worker, with its first start and its price.

| Real thing | In the story |
|---|---|
| The order page | The waiter |
| The queue | The rail |
| A message | The slip with the number of the table |
| The worker, later the function | The cook, who takes the next slip |
| The mail program is down | The cook is away for five minutes |

## Where the comparison stops

1. A paper slip exists only one time. A message can come again, so the worker must look into its list. Step 7 names the difference, steps 15 to 19 show it.
2. The Teashop, its orders and its three hundred emails a day are invented. One second for an email is an example.
3. Each terminal shows a practice shop on the laptop (labs/tea-orders): moto 5.2.7 is the stand-in for SQS, and the money and the emails are lines in a list. Moto keeps one copy of a message in its memory, so it never gives a message two times by itself, and it forgets all messages when it stops. The title of each terminal says that this is the practice shop.
4. Moto runs a real Lambda function only in Docker. The film uses cloud.py, a small program of the lab, as the stand-in. Its two hundred milliseconds are the start of Python on a Mac in one run (50 to 330 in others), and not a time of Lambda. The times of Lambda in step 28 come from the documentation of AWS.
5. The prices are list prices for Frankfurt in December 2026, with no free amount and no tax: Lambda 0.0000166667 dollars for one gigabyte and second and 0.20 dollars for a million starts, a server t4g.micro 0.0096 dollars for an hour. The disk and the public address of a server cost extra.
6. A real payment service keeps the list of the numbers itself. In the practice shop, one table plays this part.
7. SQS also has queues that keep the order and remove a message that is sent two times (FIFO). The page speaks about them. A worker that dies after the email makes a second email there too.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One wish, two parcels |  | 48 s |
| 2 | Three jobs for one order |  | 38 s |
| 3 | What if the mail program is down? |  | 38 s |
| 4 | The second click |  | 36 s |
| 5 | What can wait? |  | 37 s |
| 6 | The slip on the rail |  | 29 s |
| 7 | The cook is away |  | 33 s |
| 8 | What is a queue? |  | 37 s |
| 9 | A queue on the laptop |  | 36 s |
| 10 | What is a message? |  | 38 s |
| 11 | The same failure, a different answer |  | 33 s |
| 12 | Who takes the message? |  | 36 s |
| 13 | Why take and delete are two things |  | 32 s |
| 14 | What is the visibility timeout? |  | 40 s |
| 15 | The worker dies after the work |  | 34 s |
| 16 | What does at least once mean? |  | 48 s |
| 17 | How long must a message hide? |  | 39 s |
| 18 | What does idempotent mean? |  | 40 s |
| 19 | A number that belongs to the order |  | 38 s |
| 20 | The same death again |  | 33 s |
| 21 | The small gap that stays |  | 37 s |
| 22 | The second click of Ingrid |  | 40 s |
| 23 | A message that always fails |  | 35 s |
| 24 | What is a dead-letter queue? |  | 46 s |
| 25 | Somebody must look there |  | 37 s |
| 26 | What is a function? |  | 43 s |
| 27 | Who does what now? |  | 34 s |
| 28 | The slow first start |  | 48 s |
| 29 | What does a function cost? |  | 37 s |
| 30 | When is something simpler better? |  | 36 s |
| 31 | Dos and don’ts |  | 39 s |
| 32 | One wish, one parcel, and your turn |  | 40 s |

Total: about 20:14.

### 1. One wish, two parcels

**Picture:** Ingrid at the counter of the post office (cu11-post). She has one parcel under her arm, and a second one, equal, stands on the counter; both have the sign of the Teashop. The large phone shows her orders: “4711  tea  €89.00  paid” and “4712  tea  €89.00  paid”. At “an error happened” the phone shows for a moment the red line “An error happened. Please try again.” Signs: Expected “One parcel” (green), Wrong “Two parcels, two payments” (red). Behind the scene, at “small program”: three people in a row, straight, who pass a full bucket; over them the words “pay”, “reserve”, “email”. The place of the third person is empty, and the water falls on the floor: the empty place and the puddle are red. At the title (“The cure”) a table stands at the third place, with three full buckets in a row; the third person comes and takes the first one, green.

1. At the post office, you get two parcels from the Teashop. You wanted only one.
2. You ordered tea for eighty-nine euros, and the shop said: an error happened, please try again.
3. So you tried again, and it worked. But the first order was good too: paid, packed and sent.
4. Only the small program for the email was down, and the shop called this an error.
5. In each test, this program was up. So nobody asked what happens when it is down.
6. The cure is a queue: a place where work waits until somebody can do it.
7. You put a queue behind the order. A function sends the email: code that runs only when work comes.
8. And you see why the same message can come two times, and how it then does no harm.

### 2. Three jobs for one order

**Picture:** Peter, engineer of the Teashop, small at the left with his laptop. In the middle one server (rack) with the program “order page”; at the right a second one with the program “mail program” and an envelope. From the left a phone with “1 tea, €89.00” sends a request. At “money” the first card “1 payment” gets a tick, at “reserves” the second one “2 tea” (a pack of tea on a shelf gets a paper with a name). At “email” the third one “3 email”; at “sends it a request” an arrow goes to the mail program; at “stands still” the order page gets a small hourglass and all else waits; at “answer” an arrow comes back. Only then, at the last sentence, the answer goes to the phone.

1. This was the order of Ingrid. Peter, an engineer of the Teashop, looks for the cause.
2. The order page is a program on a server. It gets a request from the browser: one tea, please.
3. Then it does three jobs, one after the other. First, it takes the money.
4. Second, it reserves the tea, so that nobody else can buy this pack.
5. Third comes the email: thank you for your order. This is the job of a different program.
6. So the order page sends a request to the mail program, and stands still until the answer comes.
7. Ingrid gets an answer only after this.

### 3. What if the mail program is down?

**Picture:** The terminal, folder tea-orders, title “practice shop”. ./practice.sh and its line (notes), source practice/env. Then typed: python order_direct.py ingrid, and its four lines, each at its word: at “money” the line payment, at “reserved” the line tea, at “does not answer” the line email (red), at “five hundred” the line answer (red). At the right, small, the three cards of step 2 with tick, tick, cross, and the mail program as a grey, empty server place. At “looked bad” one red frame goes around all three cards.

1. Peter builds a small practice shop on his laptop. Money and emails are only lines in a list there.
2. The first command starts the shop, and the second one connects the terminal to it.
3. He does not start the mail program. Then he sends the order of Ingrid.
4. The order gets the number forty-seven eleven. The money is taken, and the tea is reserved.
5. But the mail program does not answer.
6. So the order page answers with five hundred. This number means: an error in the server.
7. And it says: please try again. The last small job made the full order look bad.

### 4. The second click

**Picture:** The terminal, empty: ./mailer.sh start and its line; python order_direct.py ingrid and its four lines, the last one green. At “forty-seven twelve” the number 4712 gets a blue mark. Then the old lines go away: python look.py payments and its three lines; at “two lines” both rows get a red mark, with “2 x €89.00” beside them. At the right at “two questions” two cards come: “1  Why does a late email break a paid order?” and “2  Why is the second click a new order?”. At the last sentence the first card gets a blue frame, and the second one waits, pale.

1. Now he starts the mail program, and orders again, as Ingrid did.
2. This time, all three jobs are good. The answer is two hundred, and this means: good.
3. But look at the number: forty-seven twelve. For the shop, this is a new order.
4. The list of the payments has two lines: two times eighty-nine euros.
5. So Peter has two questions. Why can a late email break an order that is paid?
6. And why does the shop not see that the second click is the same wish?
7. He begins with the email. The second click comes later.

### 5. What can wait?

**Picture:** The three cards large in a row: “payment”, “tea”, “email”. Under each one its question at its sentence: “thank you with no money?”, “the last pack is gone?”, “one minute later?”. At “must” the first two get the word “now”, at “can wait” the third one the word “later”, green. Then the picture changes: the order page and the mail program as two servers with one straight arrow and the hourglass. At “direct call” the arrow gets its name in blue. At “same moment” both servers get a green light at the same time; at the last sentence the light of the mail program goes out, and a red card says: an error for a good payment.

1. Which jobs must be ready before Ingrid gets her answer?
2. The payment must. The shop cannot say thank you with no money.
3. The tea must be reserved too, or a different customer gets the last pack.
4. But the email can wait. If it comes one minute later, nobody has a problem.
5. Today, the page asks the mail program and waits for its answer. This is a direct call.
6. A direct call works only when both programs run at the same moment.
7. When the mail program is down, a good payment gets an error. But to pay, nobody needs an email.

### 6. The slip on the rail

**Picture:** Soft 3D: a restaurant, open at the front. At the left tables with guests, in the middle a waiter, at the right the kitchen with a cook, and between them a rail over the counter. At “writes a slip” a paper “table 4: soup”. At “stands beside the cook” the waiter stands in the kitchen with a clock over the head, and three guests lift a hand (red clocks). At “hangs” the waiter hangs the slip on the rail and goes back to the tables, green. At “next slip” the cook takes it from the rail. At the last sentence the slip on the rail gets the blue mark.

1. Think of a restaurant. A guest orders soup, and the waiter writes a slip: table four, soup.
2. If the waiter stands beside the cook until the soup is ready, all other guests wait.
3. So the waiter hangs the slip on a rail in the kitchen, and goes back to the guests.
4. When the cook is free, the cook takes the next slip from the rail.
5. The two people do not wait for each other. Only the slip waits.

### 7. The cook is away

**Picture:** The same restaurant. At “goes out” the cook leaves through the back door; the place at the stove is empty. At “new slips” the waiter hangs three slips: “table 4: soup”, “table 7: fish”, “table 2: soup”. At “comes back” the cook is there again and takes them from the left to the right; each table gets its plate. At “empty kitchen” a small pale picture at the side, with the words “with a direct call”: the waiter stands in the empty kitchen and says “error”, red. At “paper slip” one slip comes large to the front, with “1 x” beside it.

1. Now the cook goes out for five minutes. What happens to the orders?
2. The waiter sees no difference. New slips go on the rail: table four, table seven, table two.
3. The cook comes back, and takes one after the other. No order is lost.
4. The guests wait a little longer, but nobody has to order again.
5. With a direct call, the waiter stands in an empty kitchen, and must say: error.
6. One thing is different in a computer. A paper slip exists only one time. You will see why.

### 8. What is a queue?

**Picture:** Flat again. The order page at the left, the mail program at the right, a free place in the middle. At “memory” three small papers lie inside the order page; at “restarts” the server blinks and the papers are gone (red). At “of its own” a long tray comes in the middle, with room for papers in a row. At “puts” a paper goes from the left into it, at “takes it later” a paper leaves it at the right. At “queue” the name comes in blue. At “SQS” the sign of Amazon SQS stands over the tray, with the words “Simple Queue Service”. At “more than one data centre” three small data centres come below, each with a copy of the same paper; one gets dark, and the paper stays in the other two.

1. Peter wants such a rail between the order page and the mail program.
2. Can the order page keep the open emails in its own memory? If it restarts, they are gone.
3. So the rail must be a program of its own, on a different computer.
4. One program puts a piece of work there. Another program takes it later.
5. Such a place is called a queue.
6. You can rent one in the cloud. At AWS, it is SQS, the Simple Queue Service.
7. It keeps each piece of work in more than one data center, so one dead computer loses nothing.

### 9. A queue on the laptop

**Picture:** At the left the sign of moto as a small box on the laptop of Peter, with the words “answers like AWS”; at the right, far and pale, the cloud of AWS with a crossed line to it. The terminal: echo $AWS_ENDPOINT_URL and its line; at “localhost” this word gets a blue mark. Then the old lines go away and the command that makes the queue comes: EMAILS=$(aws sqs create-queue ...), four lines (commands.txt). At “emails” the name gets a mark; at “ten” the part VisibilityTimeout=10 gets a pale mark with a question mark. Then echo $EMAILS and its line. At the right the empty tray comes with the name “emails”.

1. The practice shop has a queue service too, and you need no account for it.
2. It is moto, a small program that answers like AWS, but on the laptop.
3. One look: the address for all AWS commands is localhost, so this same computer.
4. Now Peter asks the service for a queue with the name emails.
5. The setting with the number ten gets its own explanation later.
6. The answer is the address of the queue. The terminal keeps it in the variable EMAILS.
7. On the real AWS, a program also needs a role that may use this queue.

### 10. What is a message?

**Picture:** One slip, large, empty. At “number” the word “order” with 4711 comes on it, at “address” “to” with ingrid@example.com. At “message” the name in blue. At “JSON” the slip changes into the line {"order": 4711, "to": "ingrid@example.com"}. Then the editor with order.py: the lines 6 to 14 (notes); at “only one job” the two lines message = ... and queue("emails").send_message(...) get a blue mark, and beside them, pale and crossed, the old line send_email(...). At the last sentence a paper goes in a short way from the order page into the tray, with a tick.

1. What does Peter write on the slip? Only what the mail program needs for its work.
2. This is the number of the order, and the address for the email.
3. One such piece of text in a queue is called a message.
4. This one is JSON: a form of text where each value has a name.
5. In the new order page, only one job is different. The direct call to the mail program is gone.
6. In its place stands: send message. This puts the text into the queue.
7. The page still needs the queue, but it does not need the mail program any more.

### 11. The same failure, a different answer

**Picture:** The terminal, empty: python empty.py and its line, ./mailer.sh stop and its line. Then typed: python order.py ingrid, and its four lines; the line message in blue at its word, the line answer in green. Then the lines of the order go away: python look.py queue and its line “queue emails: 1 waiting, 0 hidden”; at “one message is waiting” the 1 gets a mark. At the right the picture: the order page with three ticks, the tray with one paper “4711”, and the mail program with no light. The phone of Ingrid shows “Thank you for your order.”

1. Peter empties the practice shop, so the numbers begin at forty-seven eleven again.
2. Then he stops the mail program, as on the bad day, and sends the same order to the new page.
3. The money is taken, the tea is reserved, and the message is in the queue.
4. The answer is two hundred: thank you for your order. Ingrid has no reason to click again.
5. And her email? Peter looks into the queue. One message is waiting there.
6. The work is not done, but it is also not lost.

### 12. Who takes the message?

**Picture:** Between the tray and the mail program a new program comes: “worker”. At “three things” three words stand around it in a circle, each at its word: “take”, “do the work”, “delete”. The paper goes from the tray to the worker, an arrow goes to the mail program, and at “delete” the paper in the tray goes away. Then the terminal: ./mailer.sh start and its line; typed: python worker.py, and its three lines; at “seconds” the column with “0 s” gets a pale mark. Then python look.py emails queue and its three lines; at “empty” the words “0 waiting” get green.

1. A message does nothing by itself. A program must come and take it.
2. Peter writes this program. It is called a worker, and it does three things in a circle.
3. It takes a message. It does the work, so it calls the mail program. Then it deletes the message.
4. The mail program is up again, and Peter starts the worker.
5. Each line begins with the seconds since the start: message taken, email sent, message deleted.
6. The queue is empty, and Ingrid has her email.
7. It came a few minutes late, but nobody saw an error.

### 13. Why take and delete are two things

**Picture:** The tray with the paper 4711, the worker beside it. First picture, with the words “what if the queue forgets at once?”: the paper leaves the tray and is in the hand of the worker; at “power” the worker goes dark and the paper with it; the tray is empty, and an envelope with a red cross. At “does not forget” the picture goes back: now the paper stays in the tray, but behind a grey cover (“hidden”), and the worker has a copy. A second worker looks into the tray and sees nothing. At “done” the first worker calls “done, delete it”, and the paper goes. At the last sentence, once more with no call: the cover opens and the paper is there again, blue.

1. Why three things? Can the queue not give the message away, and forget it at once?
2. Think of a worker that takes the message, and then its computer has no power.
3. The email is not sent. And no other program knows that somebody must send it.
4. So the queue does not forget. It keeps the message, and hides it from the other workers.
5. The worker must say: I am done, delete it now.
6. If this word does not come, the queue shows the message again.

### 14. What is the visibility timeout?

**Picture:** Left the tray with the paper under its cover, and over it a clock that counts down from 10. Right the terminal: ./take.sh and its line, with the number 1 at the front; at “second time” ./take.sh again and “no message”; at “ten seconds” sleep 10 while the clock goes to 0 and the cover opens; ./take.sh and its line with the number 2. At “visibility timeout” the name in blue over the clock. At “from one to two” both numbers get a mark, with the word “tries”.

1. How long does the queue wait for the word of the worker? It needs a limit.
2. This limit is the visibility timeout: a taken message stays hidden for this time.
3. Peter chose ten seconds, so that he can watch it. A new queue at AWS has thirty.
4. He puts in an order. Then a small script takes its message, and does not delete it.
5. He asks a second time, at once. No message, because it is hidden.
6. Peter waits ten seconds, and asks again. The same message is back.
7. The number in front went from one to two. The queue counts how often it gave the message out.

### 15. The worker dies after the work

**Picture:** The terminal, empty: python order.py ingrid in one line with only its last line of output (...  answer 200). Then typed: python worker.py --die and its three lines, the last one red. At the right the tray: the paper 4711 under its cover, the clock 10, and an envelope with a tick at Ingrid. At “comes back” the cover opens. Then python worker.py and its three lines, with “try 2” marked. Then the old lines go away: python look.py emails and its three lines; at “two lines” both rows get a red mark, and a second envelope comes to Ingrid.

1. Now a different case. The worker sends the email, and dies before it can say done.
2. Peter can test this. His practice worker has an option for it: die.
3. It takes the message, it sends the email, and it stops. The message is not deleted.
4. The queue does not hear the word. So after ten seconds, it shows the message again.
5. Peter starts a healthy worker. It takes the message, try two, and it sends the email.
6. The list of the emails has two lines. Ingrid gets the same email two times.

### 16. What does at least once mean?

**Picture:** Two rows, one below the other, on the same line of time. Upper row: “take”, a red cross, “email” pale. Lower row: “take”, “email” with a tick, a red cross. At “two times the same” a wall with a small window comes between the rows and the queue; through the window the queue sees in both rows only “took it” and “no answer”. At “choose” two cards: “forget it: maybe never done” (red) and “give it again: maybe done twice” (yellow). At “again” the second one gets the tick. At “at least once” the name in blue, with “1 time, or 2, or more”. At “copies” three small servers with a copy of the paper; one is dark for a moment; two copies are deleted, and then the dark one comes back with its paper.

1. Two cases: in one, the worker died before the email. In the other, it died after the email.
2. What does the queue see? The same thing two times: a message went out, and no word came back.
3. So it must choose. It can forget the message. Then maybe the work is never done.
4. Or it gives the message again. Then maybe the work is done two times.
5. It gives it again, because an email that nobody knows about is lost for ever.
6. This promise is called at least once: each message comes one time, or more often.
7. AWS has one more reason. It keeps copies on some servers, and one can be away when you delete.
8. Then its copy comes again later, also when no worker died. This is rare, but it happens.

### 17. How long must a message hide?

**Picture:** Two terminals side by side, “worker A” and “worker B”, each with its command: python worker.py --slow 15 and python worker.py. Over them one line of time from 0 to 16 seconds. At “fifteen” a long bar for A from 0 to 15; at “only ten” the cover of the message ends at 10, blue. At “second worker” the line of B: took 4711, try 2, at 10 on the line of time; its envelope. At “five seconds later” the envelope of A at 15. The small note “worker B started 2 seconds later, so its own clock shows 8 s”. At “longer than” the cover grows to 30 and takes in the full bar, green. At “not much too long” the end of the cover gets a small arrow “the next try waits until here”.

1. A message can also come back while the first worker still works.
2. Peter starts a slow worker: fifteen seconds for one email. But the message hides for only ten.
3. So after ten seconds, a second worker gets the same message, and sends the email.
4. Five seconds later, the slow worker is done, and sends it too. Two emails, and nobody died.
5. So the hidden time must be longer than the longest work.
6. But not much too long, because after a crash, the next try waits until this time is over.
7. A good number makes the second email rare, but not impossible. The worker itself needs a cure.

### 18. What does idempotent mean?

**Picture:** Two rows, each with the same order two times. Upper row, a price sign: “write: the price is €89”; before “€95”, after the first time “€89”, after the second time “€89”, green. Lower row, a shelf with ten packs of tea: “take one pack away”; 10, then 9, then 8, with a red mark on 8. At “idempotent” the name in blue at the upper row. At “Ansible” its sign, small, with “second run: 0 changes”. At “email” an envelope comes into the lower row: 0, 1, 2. At the last sentence an arrow goes from the lower row to the upper row.

1. Peter cannot stop the second try. But he can ask: what does a second try change?
2. Take this order: write on the sign that the price is eighty-nine euros.
3. Do it two times, and the sign shows the same. The second time changes nothing.
4. Now this order: take one pack from the shelf. Do it two times, and two packs are gone.
5. Work of the first kind is called idempotent: two times has the same result as one time.
6. You saw this word with Ansible: the second run changes nothing.
7. An email is work of the second kind. Peter must change the worker so that it is the first kind.

### 19. A number that belongs to the order

**Picture:** The worker with a message 4711, and beside it a list “sent”, empty, in a database. At “address” the address on the message gets a question mark (two orders of Ingrid, 4711 and 4830, with the same address). At “number” 4711 gets the blue mark. Then a way with one question: “4711 in the list?”. At “no” the way goes: send the email, write 4711 into the list, delete. At “yes” a short way: only delete, green. The words in order, one after the other. At “payment” the small picture of the payment service with its list, and the word “key”.

1. How can the worker know that this email went out already?
2. The address does not help, because Ingrid can order again next month.
3. But each order has its own number, and the message brings it: forty-seven eleven.
4. So the worker keeps a list of all numbers whose email is sent, and looks there first.
5. If the number is not there, it sends the email, writes the number down, and deletes the message.
6. If the number is there, it sends nothing. It only deletes the message.
7. You know this from the key of a payment: one number, and a list that remembers it.

### 20. The same death again

**Picture:** The terminal, empty: python order.py ingrid (only its last line). python worker_once.py --die and its three lines; at “in the list” the words get a mark, and at the right the list “sent” gets the row 4711. Then python worker_once.py and its three lines; at “finds the number” the line “4711 is in the list, no email” gets green. Then python look.py emails: “emails: 1” and its row, green. At the right the envelope of Ingrid: one. At the last sentence the list stands in a database outside the worker, while the worker goes dark and a new one comes.

1. Peter makes the same test again: one order, and a worker that dies before the delete.
2. The email goes out, and the number is in the list. Then the worker dies.
3. After ten seconds, the message comes back, as before. The queue still does the same.
4. But the next worker finds the number in the list. It sends no email, and deletes the message.
5. One order, two tries, one email.
6. The list stands in a database, outside the worker. A list in its memory dies with the worker.

### 21. The small gap that stays

**Picture:** A line of time, large, with two points: “email out” and “number in the list”, and a small yellow gap between them. At “exactly between” a red cross in the gap: envelope sent, list empty; “next try: a second email”. At “write the number first” the two points change their places, and the cross comes in the gap again: list 4711, no envelope; “next try: no email at all”, red. At “which mistake” both cases stand side by side. At “email first” the first one gets a tick. At the last sentence the long rest of the line, left and right of the gap, gets green.

1. Is it perfect now? Look at two moments: the email goes out, and the number goes into the list.
2. If the worker dies exactly between them, the number is not in the list. So a second one goes out.
3. Can Peter write the number first? Then a death in between means: in the list, but no email.
4. The two things are in two programs, so he cannot do both at one moment.
5. He can only choose which mistake is possible. Two emails are better than none.
6. So the email comes first. This gap is very short, and each later try finds the number.

### 22. The second click of Ingrid

**Picture:** The second card of step 4 comes to the front: “Why is the second click a new order?”. At the left the old way: two clicks, two numbers 4711 and 4712, pale and red. At “before the first click” the order page of the phone gets a small number in its corner, 4711, and both clicks carry it. The terminal, empty: python order_key.py 4711 ingrid two times, the first run with only its first line, the second one with all three lines; at “paid already” its line gets green. Then python look.py payments: “payments: 1” and its row. At “same row” the table payments with the column number: 4711, and a second 4711 that the table refuses.

1. Now the second question of Peter: the same wish, paid two times.
2. It is the same problem. The work was done, the answer was bad, and a second try came.
3. The shop gave each click a new number. So it did not see that the two belong together.
4. The cure: the page gets its number before the first click, and each click brings this number.
5. Peter sends order forty-seven eleven two times. The second time, the shop says: paid already.
6. It still answers thank you, and the list has one payment.
7. And this time without a gap: number and payment are one row. The table takes each number once.

### 23. A message that always fails

**Picture:** A slip with the address “otto.example.com”; at “at sign” the place where the sign is missing gets a red mark. The terminal: typed: python worker.py --seconds 35, and its eight lines (notes), two for each try, at the words of the fourth sentence. At the right a circle: tray, worker, error, tray; the paper goes round, and a counter goes 1, 2, 3, 4. At “four days” a calendar with four days, and at the end the paper falls out of the tray. At the last sentence three good papers wait behind the bad one.

1. One more kind of trouble. Otto orders tea, and forgets the at sign in his email address.
2. The mail program refuses this address, and it will refuse it each time.
3. The work is not done, so the worker does not delete the message. And it comes back.
4. Try one, try two, try three, try four: the same error each time.
5. It goes on until the queue throws the old message away. At AWS, this is usually after four days.
6. Each try takes time from the good messages, and nobody tells Otto that something is wrong.

### 24. What is a dead-letter queue?

**Picture:** The circle of step 23 with the bad paper. At “leave the circle” a second tray comes below, empty, with the name “emails-failed”. The terminal: aws sqs create-queue --queue-name emails-failed ... and its line; then aws sqs set-queue-attributes ... --attributes file://failed.json (commands.txt). At “three tries” the editor with failed.json shows for a moment, with maxReceiveCount 3 marked. At “dead-letter queue” the name in blue over the second tray. At “moves it” python worker.py (no line of output) and python look.py queue with its two lines; the paper goes from the circle into the second tray. At “one failure” the mail program goes dark for a moment and comes back, green.

1. This message must leave the circle, but it must not be lost. A person has to look at it.
2. So Peter makes a second queue, with the name emails-failed.
3. Then he gives the first queue a rule: after three tries, put the message there.
4. This is a dead-letter queue. At the post, a dead letter is a letter that nobody can deliver.
5. The message of Otto had four tries already. At the next question, the queue moves it.
6. Now the normal queue is empty, and one message is in emails-failed.
7. Why three tries, and not one? A program can be down for a moment, and then the next try works.
8. And why not thirty? Each try with a bad message takes time from the good ones.

### 25. Somebody must look there

**Picture:** The second tray with the one paper, and over it at “alarm” a bell with the rule “more than 0 messages”; a line goes to the phone of Peter. At “asks Otto” a short talk: “otto.example.com?” and “otto@example.com”. The terminal: python repair.py 4711 otto@example.com and its line; python worker_once.py and its three lines; python look.py emails queue and its last three lines. At “in this order” two small cards: “1 new message in”, “2 failed one out”, and between them a pale cross with the words “two messages, not zero”. At the last sentence the list “sent” of step 19 comes, green.

1. A dead-letter queue that nobody reads is only a slower way to lose work.
2. So Peter sets an alarm on it: more than zero messages, and his phone rings.
3. He reads the message, sees the bad address, and asks Otto for the right one.
4. A small script puts a new message into the first queue, and then deletes the failed one.
5. Why in this order? If the script dies in between, two messages are there, and not zero.
6. And two messages do no harm any more, because they have the same number.
7. The worker takes it, and Otto gets his email.

### 26. What is a function?

**Picture:** A line of 24 hours, large. On it 300 very small bars for the emails; at “five minutes” they go together to one short bar at the left: “5 minutes of work”. The long rest gets the words “23 hours 55 minutes: is there a message?”. At “look after” Peter with a server and three small cards: “updates”, “disk”, “alarms”. At “only when” the server goes away, and a small program comes on the line only at each message, and goes. At “function” the name in blue. At “Lambda” the sign of AWS Lambda.

1. The worker has one more problem. The shop sends three hundred emails a day, one second for each.
2. This is five minutes of work. All the other time, the worker only asks: is there a message?
3. Its server costs money in this time too, and Peter must look after it.
4. What if a program starts only when a message is there, and stops after the work?
5. A cloud can do this. You give it the code for one message, and it starts this code for you.
6. Such a piece of code is called a function. At AWS, the service for it is Lambda.
7. A server is still there, but AWS looks after it, and you rent only the seconds.

### 27. Who does what now?

**Picture:** The circle of the worker from step 12 with its three words. At “the cloud” the words “take” and “delete” move into a cloud with the sign of Lambda; the word “do the work” stays with Peter, blue. Then the editor with function.py: the lines 7 to 16 (notes); at “gets the message” the line def handler(event, context) gets a mark, at “list” the line if is_sent(number). At “ends well” a green way from the function to the cloud, and the paper in the tray goes; at “an error” a red way, and the paper comes back. At “role” a badge at the function with two lines: “receive from emails”, “delete from emails”.

1. Remember the three things of the worker: take, do the work, delete.
2. With a function, the cloud takes the message, and the cloud deletes it.
3. Only the middle is the code of Peter. It gets the message, and sends the email.
4. If the function ends well, the cloud deletes the message. After an error, the message comes back.
5. So the promise is still at least once, and the function needs the same list of numbers.
6. It also needs a role. In this one queue, it may take and delete messages, and nothing more.

### 28. The slow first start

**Picture:** Two terminals. The large one at the left, title “stand-in for Lambda”: typed: python cloud.py, and its lines (notes, step 28), one after the other. The small one at the right: python order.py ingrid, python order.py otto@example.com, later python order.py nina, only with their last line. Under them a line of time: at the first message a long bar “start” and a short bar “work”; at the second only a short bar; at “five seconds” the program goes away; at the third message the long bar comes again, blue. At “cold start” the name in blue at the long bar. At “AWS says” a scale from 0 to 1 second and more with the field “under 100 ms to over 1 second”, with “from the documentation”.

1. Moto needs Docker for this part. So here, a small Python program is the stand-in for Lambda.
2. It looks into the queue. When a message comes, it starts the function as a new program.
3. In this run, the first order needs about two hundred milliseconds, most of it to load Python.
4. The function waits for more work, so it is still there. The next order needs four milliseconds.
5. Here, it waits five seconds, so that Peter can see the stop. At the next order, it starts again.
6. Such a slow first start is called a cold start.
7. At the real Lambda, it takes from less than one hundred milliseconds to more than one second.
8. Nobody sees this in an email. On a page where a person waits, one more second is long.

### 29. What does a function cost?

**Picture:** A sheet of paper with two columns: “server” and “function”. At “cent” the row “1 hour: about 1 cent”, at “seven dollars” “30 days: about $7”, with a meter that runs all the time. In the other column at “seconds, times the memory” the words “seconds x memory”, then “300 a day x 30 = 9,000 emails”, “9,000 seconds, 1/8 gigabyte”, and at “two cents” “about $0.02”, green. Then a line, and below it at “never stops” the second case: “1 gigabyte, each second of 30 days”; server “about $7” green, function “about $43” red. The note “List prices, Frankfurt, December 2026”.

1. A small server costs about one cent for each hour, also when it only waits.
2. In thirty days, this is about seven dollars.
3. A function costs only while it runs: its seconds, times its memory.
4. Nine thousand emails in a month, one second for each, and a small memory: about two cents.
5. Now the other end: a function that never stops, with the same memory as the server.
6. For thirty days, it costs about forty-three dollars, and the server still costs seven.
7. So a function is cheap for work that comes now and then, and expensive for work that never ends.

### 30. When is something simpler better?

**Picture:** Four rows from top to bottom, each with its question at the left and its answer at the right. “work all day, or a job over 30 minutes”: a server with a worker. “the customer needs the result now”: the direct call, with a payment card. “a small shop”: a table “orders” with a column “email open”, and a clock with “5 minutes”. “one more thing to watch”: the tray with a bell and an eye. The answers get green at their words; the last row is yellow.

1. Does the work never stop, or does one job need more than thirty minutes?
2. Then take a normal server with a worker. Thirty minutes is the limit of a function at Lambda.
3. Does the customer need the result now, as with the payment? Then keep the direct call.
4. Is the shop small? Save the order, and write beside it: email open.
5. An email can wait five minutes, so a script looks that often. This table is a small queue too.
6. And a queue has its own price: one more thing to watch, and work that comes a little later.

### 31. Dos and don’ts

**Picture:** Two columns, dos in green and don’ts in red, one line at each sentence, short: “a number in each message”, “hide longer than the longest work”, “an alarm on failed messages”; “no error for work that can wait”, “no large file in a message”, “no trust in the order of messages”.

1. Some rules help you with each queue.
2. Give each message a number that belongs to the work, because the message can come again.
3. Hide a message longer than the longest work, or a second worker does the same work again.
4. Set an alarm on the dead-letter queue, because there a customer waits, and nobody knows it.
5. Do not say error to a customer because of a job that can wait. The customer clicks again.
6. Do not put a large file into a message. The limit is one megabyte, so send its name.
7. Do not trust the order of the messages, because a later one can come first.

### 32. One wish, one parcel, and your turn

**Picture:** Ingrid with her phone, and the row of the opening with the table at the third place. At “down” the mail program goes dark; the phone says “Thank you for your order.”, order 4711. At “clicks again” a second click with the same 4711: the row of the payments stays one. At “two messages” two papers 4711 in the tray; at “one email” one envelope goes to Ingrid, and the second paper goes away with the word “in the list”. At “one parcel” Ingrid at the counter with one parcel, green, and the sign “€89.00, one time”. Below, two steps for the viewer: “1. Find a call to a second program” and “2. What does the customer see when it is down?”.

1. Ingrid orders tea again, and the mail program is down, as on the bad day.
2. The shop says thank you. She clicks again, to be sure, and the page sends the same number.
3. So she pays one time. Two messages wait in the queue.
4. Later, the mail program is up again. The function gets two messages, and sends one email.
5. And at the post office, she gets one parcel.
6. Now it is your turn. Find one place where your app calls a second program.
7. What does the customer see when this program is down?
8. If the answer is error, ask one thing more: can this work wait?
