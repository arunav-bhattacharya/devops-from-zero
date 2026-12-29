# Dynatrace: one problem, one cause: storyboard

**Claim:** Dynatrace knows which part needs which. So it joins many alarms into one problem with a probable cause.

**The idea:** Ingrid has five teams of a ticket shop in one phone call. Four tools show thirty-four alarms, and after two hours one team finds the cause: the database takes no new connections. A detective with photos and threads shows the idea one time, in steps 4 and 5. After that, the story is the work of Emma: she tests the rule with a small script, draws the parts of Dynatrace for her own shop, and then follows one problem in the free Playground.

| Real thing | In the story |
|---|---|
| Events and other signals | The photos |
| Smartscape, the map | The threads |
| Dynatrace Intelligence (older name: Davis) | The detective, who follows the threads |
| Probable cause | The person at the end of the threads |

## Where the comparison stops

1. A detective can ask new questions. Dynatrace follows only lines that something measured, so a part that nobody watches has no photo. Steps 5, 10 and 21 say this.
2. Ticketline, the thirty-four alarms, the five teams, the two hours, the eight seconds and the card with its number are examples. No run of Dynatrace stands behind them.
3. The terminal lines of steps 7 and 21 are real runs of a small script in labs/ticketline. The script is a model of the idea “follow the map”, and not Dynatrace. The test with the library in step 9 is a real run with a normal library of Linux; that OneAgent uses this way comes from its documentation.
4. The full database is measured too: PostgreSQL 18 with its default of one hundred connections, and a program that holds ninety-seven of them (redo/brief/runs/d61). Three places are reserved for administrators.
5. All names of parts, apps and buttons of Dynatrace come from its documentation of December 2026. The film shows no copy of a screen. The Playground needs a sign-up, and we did not sign up.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Thirty-four alarms, one cause |  | 39 s |
| 2 | One evening in four tools |  | 38 s |
| 3 | What did no tool know? |  | 43 s |
| 4 | Photos on a wall | Detective | 25 s |
| 5 | The threads show the way | Detective | 25 s |
| 6 | The rule: go down to the last sick part |  | 33 s |
| 7 | Emma tests the rule |  | 39 s |
| 8 | What is OneAgent? |  | 36 s |
| 9 | An old program must start again |  | 33 s |
| 10 | What is an ActiveGate? |  | 34 s |
| 11 | What is Grail? |  | 31 s |
| 12 | What is Smartscape? |  | 35 s |
| 13 | What is a PurePath? |  | 31 s |
| 14 | What is not normal? |  | 34 s |
| 15 | From the events to the cause |  | 34 s |
| 16 | What is a problem? |  | 28 s |
| 17 | All parts in one picture |  | 28 s |
| 18 | A free place to practice |  | 32 s |
| 19 | From the card to one request |  | 30 s |
| 20 | One question to the store |  | 36 s |
| 21 | Where does it stop? |  | 36 s |
| 22 | When do you need it? |  | 34 s |
| 23 | Dos and don’ts |  | 38 s |
| 24 | The phone call again, and your turn |  | 33 s |

Total: about 13:22.

### 1. Thirty-four alarms, one cause

**Picture:** Ingrid at home in the evening (cu11-phone), on the phone. Her screen is a call with a clock and five tiles with the names Web, Checkout, Payments, Mail, Database. The clock starts at 20:00. At “thirty-four” a list of alarms fills the screen beside the call: “Page is slow”, “Failed payments high”, “No email sent”, each with the same grey bell. At “my part is fine” each tile says these words in quotes, one after the other. At “two hours” the clock goes to 22:00. Signs: Expected “One cause” (green) at “one alarm”; Wrong “34 alarms” (red) at “thirty-four”. Behind the scene, at “database”: a spider web, straight from the front, with thirty-four small drops on it. One knot low in the web is torn, red and small. At “line nineteen” a thin mark goes to this knot, with the label “line 19”. At the title the cure: the same web, the threads from the drops to this knot are deep blue, and the knot is green with the words “one cause”.

1. At eight in the evening, you have five teams of your ticket shop in one phone call.
2. Four tools show thirty-four alarms: slow pages, failed payments, missing emails.
3. Each team says: my part is fine, the fault comes from somebody else.
4. After two hours, one of them finds it: the database takes no new connections.
5. One alarm said this from the start, in line nineteen, and it looked like all the others.
6. Dynatrace is a tool that knows which part needs which, so it joins many alarms into one problem.
7. In this video, you see how it gets the signals, draws the map, and finds the cause.

### 2. One evening in four tools

**Picture:** Emma (cast) at her desk at the left on the next morning, a cup beside her. Beside her a screen. At “four tools” four window tabs come: graphs, logs, requests, page check. They are neutral windows with no brand and the note “Example”. At “graphs” a line of response times goes up at 19:55. At “logs” five log lines, one of them “remaining connection slots are reserved”. At “requests” one bar chart of a slow request POST /pay. At “page check” a small globe with two cities and a red cross. At “not link” the four windows stand beside each other, and between them are empty gaps with question marks.

1. This was the evening of Ingrid, head of operations at Ticketline, a shop for concert tickets.
2. The next morning, Emma looks at it again. She looks after the systems of the shop.
3. The shop has four tools, and each one looks at a different thing.
4. The first tool draws graphs: the pages get slow at five to eight.
5. The second tool keeps logs: the lines that each program writes about its work.
6. The third tool follows single requests, and the fourth one opens the page from outside.
7. All four tell the truth. But no tool says how its alarms link to the others.

### 3. What did no tool know?

**Picture:** The big picture of the shop, which later steps use again: five parts, one level under the other. Top: web (a browser page). Below it checkout, below it payments, and at the bottom orders-db (the known sign of PostgreSQL). mail (an envelope) stands beside payments, one level above the database. At “calls” an arrow goes from web to checkout, then to payments, then to orders-db, and at “mail” from mail to orders-db. At “places” the database shows a field of 100 small squares. At “no place” 97 of them are taken, all by one unknown colour, and the last 3 have a small lock with the words “for administrators”. At “cannot save” payments gets a red cross, then checkout waits (a clock), then web, then mail. At “from the bottom” the red marks grow upward one time more, level by level. At the last sentence the arrows fade, and only the five parts with their alarm numbers stay: web 12, checkout 9, payments 8, mail 4, orders-db 1.

1. So Emma draws the shop. The web page calls the checkout, and the checkout calls the payments.
2. The payments save each order in the database. The mail program reads the orders from there.
3. A database has a fixed number of places for connections, because each open one takes memory.
4. This one has one hundred places. On this evening, no place was free.
5. So the payments cannot save an order, the checkout waits, and the pages get slow.
6. The mail program cannot read the orders, so no email goes out.
7. One fault at the bottom, and four sick parts above it.
8. But no tool had this map. The web page had twelve alarms, and the database only one.

### 4. Photos on a wall

**Picture:** Soft 3D: the office of a detective, a cork wall with many photos in exact rows, all of one evening. The detective stands in front of it with one photo in the hand. At “thirty-four” the wall is full. At “alone” one photo gets a light: a man in front of a shop. No thread is there yet. At the last sentence question marks between the photos.

1. A detective has the same trouble with a wall full of photos.
2. Each photo is from the same evening, and each one is real.
3. But one photo alone does not say who began it.
4. The same evening is no proof. Two strangers can walk past the same shop.
5. So the wall is full, and the detective still does not know who to ask first.

### 5. The threads show the way

**Picture:** The same wall. At “thread” the detective puts a blue thread between two photos, then more, until a net is there. At “follows” a light runs along the threads from the top photo down to one photo, which gets a green ring. At “camera” one empty frame stands on the wall, with a dashed line around it: here nobody took a photo, and the thread ends there.

1. So the detective joins the photos with threads: this person met that person.
2. Then the detective follows the threads, from photo to photo, until they end at one person.
3. This is the person to ask first.
4. Dynatrace does this with software: the photos are the signals, and the threads are its map.
5. One limit is the same: where no camera was, the thread ends too early.

### 6. The rule: go down to the last sick part

**Picture:** Flat again: the big picture of the shop with its five parts. A blue ring stands on web. At “sick” web has a red mark. At “calls” the ring moves down to checkout (red mark), then payments, then orders-db. At “no sick part below” an empty line under orders-db, and the ring stops and gets the label “probable cause”. At “mail” a second ring goes from mail to orders-db too, and the two rings meet. At “time” five clocks stand beside the parts: 19:52 orders-db, 19:53 payments, 19:54 checkout, 19:55 web, 19:58 mail.

1. With such a map, the search becomes a simple rule.
2. Start at a sick part, for example the web page. Does it call another sick part? Then go down.
3. The checkout is sick too, so go down again. The payments are sick, so go down again.
4. The database is sick, and it calls no other part. So stop: this is the probable cause.
5. Now start at the mail program. You come to the same place.
6. The time must fit too: all five parts became sick in six minutes.

### 7. Emma tests the rule

**Picture:** Left: the editor with map.csv (five lines: from,link,to / web,calls,checkout / checkout,calls,payments / payments,calls,orders-db / mail,calls,orders-db). Each line comes with its arrow of the big picture. Right: the terminal, folder ticketline. typed: uv run find_cause.py alarms.csv map.csv. The real output of the notes. At “one problem” the line PROBLEM 1 gets a mark, at “cause” the line “probable cause: orders-db”. At “not Dynatrace” a small note stands below the terminal: “a model of the idea, not Dynatrace”.

1. Emma wants to see this rule work. She writes the map into a small file: who calls whom.
2. A second file has the thirty-four alarms: the time, the tool, the part and the text.
3. Then she starts a small Python script that follows the map.
4. The answer has one problem with all thirty-four alarms, and one probable cause: the database.
5. This script is only a model of the idea. It is not Dynatrace.
6. She wrote the four lines of the map by hand. In a real system, they are old after a week.
7. So who draws the map each minute, and who collects the signals?

### 8. What is OneAgent?

**Picture:** At the left Emma with the open documentation (a page with the title OneAgent). In the middle one server as a rack with three running apps: checkout, payments, mail. At “one program” a small new block “OneAgent” comes to the foot of the rack. At “finds” a light goes to each of the three apps, and each one gets a small tick. At “numbers”, “logs” and “requests” three streams come out of the rack, each with its sign: a line, text rows, a chain of bars. The streams go up to a cloud with the name Dynatrace. At “no line of code” an editor with the code of an app stands beside it, unchanged. Note: “Example shop”.

1. Emma reads the documentation of Dynatrace, and she draws each part for her own shop.
2. Dynatrace is a paid service. It runs in the cloud of its maker, and it needs signals from you.
3. The first part is OneAgent: one program on each server.
4. It finds the programs that run there, and it sees which kind each one is.
5. Then it sends three things: numbers, log lines, and the way of each request.
6. For the usual languages, nobody changes a line of code for this.
7. In the story of the detective, OneAgent takes the photos.

### 9. An old program must start again

**Picture:** One server, large. At the left the program payments, which runs since Monday. At “after” OneAgent comes to the server. At “new” a second program starts: on its way in it goes past OneAgent and gets a small blue part. At “old” payments stands there with no blue part, and its request chain is an empty dashed box. At “starts it again” payments stops, starts, goes past OneAgent and gets its blue part; the dashed box fills with a chain of bars, green tick. The terminal (shell bash, root@test) shows the command bash old-and-new.sh and the two real lines “old: 0” and “new: 4” at “small test”.

1. One thing surprises many teams: the agent comes, and no request is visible.
2. On Linux, OneAgent goes into a program at the moment when the program starts.
3. The payments started last Monday, before the agent was there. So they run without it.
4. Emma tests this way with a small script and a normal library, in a container.
5. The old program has zero parts of the library in its memory, and the new one has four.
6. So she starts each old program again, one after the other, in a quiet hour.

### 10. What is an ActiveGate?

**Picture:** The company network as a light frame. In it three servers with OneAgent and, alone, the database server with no agent sign (dashed). At the right, outside, the cloud Dynatrace. A firewall stands between. At “one door” a block “ActiveGate” comes at the edge of the frame; the lines of the three servers go to it, and one line goes out. At “asks” a line goes from the ActiveGate to the database, and an answer comes back: “free places: 0”. At “without it” this line fades and the database is grey, “not watched”.

1. Many servers have no open way to the internet, and this makes them safer.
2. So Dynatrace has a second part: the ActiveGate, one door for the full network.
3. All agents send their signals to it, and only the door talks to the cloud.
4. The ActiveGate has another job. It asks the things that have no agent inside.
5. For the database of the shop, it signs in with a user for this job, and reads the state.
6. Without this step, the database is a wall with no camera. Remember this for later.

### 11. What is Grail?

**Picture:** The cloud Dynatrace opens: one large store with the name Grail. The three streams of the servers go in: numbers, log lines, requests. At “four tools” the four windows of step 2 stand at the left, each with its own small store. At “one store” the four stores go together into one. At “label” three records come out of it, a number, a log line and a request, and each one has the same small label “payments”. At “question” a search line stands above the store.

1. All signals go into one store. Its name is Grail.
2. Before, the shop had four tools with four stores, and Emma had to compare them by hand.
3. In Grail, the numbers, the log lines and the requests are in one place.
4. And each record has a label: which part of the system sent me?
5. So a slow request and an error line of the payments find each other.
6. One language asks questions about all of it. You see one small question later.

### 12. What is Smartscape?

**Picture:** The big picture of the shop, first only the five parts with no arrow. At “request” one small dot goes from web to checkout, and behind it an arrow stays. Then more dots, and the arrows checkout to payments, payments to orders-db, mail to orders-db stay too. At “runs on” a second kind of line goes down from payments to a process and to a server. At “new server” one more copy of payments comes with its arrows by itself, green tick. At “four lines” the file map.csv of step 7 stands small at the side and turns grey.

1. Now the map. Dynatrace calls it Smartscape, and nobody draws it by hand.
2. When the web page calls the checkout, the agents see this request at the two ends.
3. So a line stays on the map: the web page calls the checkout.
4. The map has a second kind of line: this program runs on this server.
5. When a new copy starts, it comes onto the map by itself.
6. This is the file with four lines that Emma wrote, but it is always up to date.
7. For the detective, these are the threads.

### 13. What is a PurePath?

**Picture:** One request, large: “POST /pay”. It goes as a dot through checkout, payments and orders-db. Under it a bar for each part grows from the left: checkout 8.0 s, payments 7.8 s, in it “wait for a connection” 7.6 s in red. Small note: Example numbers. At “trace” the word trace stands beside the word PurePath. At “the map” the small big picture comes back at the side: many requests make the map, one request is one way through it.

1. The map shows all ways. Sometimes you need only one: the way of a single request.
2. Such a record is called a trace. The name in Dynatrace is PurePath.
3. One customer pays, and this takes eight seconds. Where do they go?
4. The checkout waits for the payments, and the payments wait for the database.
5. Almost the full time is one bar: wait for a connection.
6. So the map says where to look, and the PurePath shows what the request did there.

### 14. What is not normal?

**Picture:** A graph of the response time of the web page over seven days, a calm wave with a light band around it: “usual”. At “learns” the band grows from left to right with the days. At “eight seconds” the line jumps out of the band, and this point gets a red mark with the word “event”. At “firm limit” a horizontal line “no free place” stands in a second, smaller graph for the database. Note: Example numbers.

1. Signals and a map are not enough. Something must say: this value is not normal.
2. Dynatrace learns the usual values of each service, for example from the last seven days.
3. The web page answers in less than one second on a usual evening. Now it needs eight.
4. The value leaves the usual band, so Dynatrace writes an event: one thing that is not normal.
5. For other things, you set a firm limit yourself.
6. On this evening, the shop has many events at the same time. This is still only a list.

### 15. From the events to the cause

**Picture:** The big picture again with red event marks on all five parts. At “Dynatrace Intelligence” a light with this name comes above it; at “Davis” the older name stands beside it in grey: “older name: Davis”. At “follows” the ring of step 6 goes down web, checkout, payments, orders-db. At “backup” a sixth part stands at the side with no line, with an event of the same minute, 19:52; it stays outside of the blue frame that closes around the five parts. The frame gets the label “one problem”.

1. Now all parts work together. The engine has the name Dynatrace Intelligence.
2. Its older name is Davis, and you still find this name in the data.
3. It takes the events and follows the lines of the map, as in the script of Emma.
4. From the web page it goes down to the last sick part: the database.
5. The same time alone is not enough. The backup server also has an event at this minute.
6. But no line goes from the shop to the backup server. So this event is a different problem.

### 16. What is a problem?

**Picture:** One card, large, with the note “Example, not a screen of Dynatrace”. Its rows come at their words: the number P-1042, the title “Failure rate increase”, “Probable cause: orders-db”, “Affected: web, checkout, payments, mail”, “Status: active”. Behind it the thirty-four small alarm cards slide into the one card at “one message”. At “team” one telephone tile, Database, gets a light; the four others stay calm.

1. The result is one card. Dynatrace calls it a problem.
2. It has a number and a title, so all teams talk about the same thing.
3. It names the affected parts: the web page, the checkout, the payments and the mail.
4. And it names the probable cause: the database.
5. So one message goes out, not thirty-four, and the first call goes to one team.
6. When all its events end, the problem closes by itself.

### 17. All parts in one picture

**Picture:** One map in three fields: collect, keep, explain. Left, collect: servers with OneAgent, the database, the ActiveGate at the edge. Middle, keep: Grail with Smartscape and PurePath. Right, explain: Dynatrace Intelligence and the card problem. Each part lights up at its name; at the last sentence one signal runs through the full picture from the database to the card.

1. This is the full path in one picture. It has three fields: collect, keep, explain.
2. OneAgent collects on each server, and the ActiveGate is the door and asks the database.
3. Grail keeps all signals. Smartscape is the map, and a PurePath is one way through it.
4. Dynatrace Intelligence follows the map, and it writes one problem.
5. One signal goes this way: the database is full, a record in Grail, a problem with a cause.

### 18. A free place to practice

**Picture:** Emma at her laptop. At “Playground” a drawn, neutral sandbox with four small shops stands beside her; one has the name Astroshop. The two words that she selects stand as plain labels, with the note “names from the documentation”: “Try it free”, then “Explore Playground”. Then a simple list, drawn as an idea and marked “Example”, with three rows; the first row gets a blue ring at “chooses one”. No screen of Dynatrace is copied.

1. Emma does not install anything today. Dynatrace has a free Playground with example shops.
2. It needs an email address and a password. On the page of Dynatrace, she selects: try it free.
3. Her evening is not in there. But other shops are, and they have faults all the time.
4. She opens the app Problems. It lists the problems of the last two hours.
5. Your list has other rows, because the faults change each day.
6. She chooses one with a cause, and selects its number.

### 19. From the card to one request

**Picture:** The same path as in the shop, drawn as four large cards from left to right, with the note “Example”: problem, impact, root cause, requests. At “Impact” a list of affected parts, at “Root cause” one part with a red mark and below it its program and its server, at “path” a small chain of three circles, the last one red. At “View traces” a bar chart of one request with one long bar. A blue ring goes from card to card.

1. The page of a problem has an overview, and Emma reads it in this order.
2. First, the part Impact: which services are sick?
3. Then the part Root cause: which service began it, in which program, on which server?
4. A small graph shows the path between them. This is the map, only for this problem.
5. Then she selects View traces, and opens one failed request.
6. She looks for the longest bar. In the same service? Then the card is probably right.

### 20. One question to the store

**Picture:** A dark query field with five lines, which come one after the other (labs/ticketline/problems.dql, first query, without “limit 20”): fetch dt.davis.problems, from:now() - 7d / | filter not(dt.davis.is_duplicate) / | fields event.start, display_id, event.name, / root_cause.smartscape_entity / | sort event.start desc. Beside each line a small drawing: a full store, a sieve, four columns, an arrow from new to old. At the end an empty table with the four columns and the note “your result”. No invented rows.

1. The list shows two hours. Emma wants to see the full week, so she writes a question.
2. The language is DQL, and a notebook is the place for it.
3. The first line takes the problems of the last seven days. Here you see the old name Davis again.
4. The second line removes duplicates: the same problem, found two times.
5. The third line picks the columns: start, number, title and root cause.
6. The last line puts the newest problem first.
7. This is the start of a good weekly meeting: what broke, and which part began it?

### 21. Where does it stop?

**Picture:** The terminal, folder ticketline. typed: uv run find_cause.py alarms.csv map-no-database.csv. The real output of the notes, three problems. Beside it the big picture; at “without the database” the two arrows to orders-db go away. At “three problems” three separate frames close: the web page with checkout and payments; mail alone; orders-db alone. A red mark stands on payments: “wrong cause”. At “report” the picture goes into the database: 97 of 100 places have the name sales-report. At “person” Emma finds it.

1. Now the limits. Emma goes back to her script, and takes the database off the map.
2. This is a shop where nobody told the ActiveGate about the database.
3. The same thirty-four alarms give three problems, and the two large ones name a wrong part.
4. So the map is only as good as the things that somebody watches.
5. And the cause is a place, not a reason. Why was the database full?
6. Emma finds it herself: a sales report opened ninety-seven connections, and closed none.
7. So read the card as a strong hint, and not as a proof.

### 22. When do you need it?

**Picture:** Three questions from top to bottom, and the answer at the right of each. 1 “Can one person draw your system?” yes: free tools and good alarm groups. 2 “Many services, many teams?” yes: a platform with a map. 3 “May your data leave your network?” no: ask first. At “price” three small meters: servers, stored data, questions; and a contract with a clock 1 to 3 years.

1. Do you need this for your shop? Ask three questions.
2. Can one person draw your system from memory? Then free tools and good alarm groups are enough.
3. Do many teams have many services, and nobody knows all the lines? Then the map is worth its price.
4. The price is money: for each server, for the data that you keep, and for many questions.
5. It is also a strong tie. Contracts usually run for one to three years.
6. Last question: are your logs permitted to leave your network? Ask this before you begin.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason.

1. Some rules help you with each tool of this kind.
2. Watch the databases too, because without them the card names a wrong part.
3. Start your programs again after the agent is there, because it sees them only from their start.
4. Open one request before you repair, because the cause is only probable.
5. Do not join alarms only by their time, because two things can break in the same minute.
6. Do not keep all your old alarms on, because thirty-four messages hide the one that counts.
7. And do not start the free trial too early. It ends after fifteen days, and the Playground stays.

### 24. The phone call again, and your turn

**Picture:** Ingrid at home again, small, and the web of the opening with the green knot. The phone shows one message: “1 problem, probable cause: orders-db” with the note “Example”. One tile of the call, Database, is there; four tiles are dark. At “your turn” a sheet of paper with three lines: first alarm, cause, the parts between. Then the map of the shop, drawn by hand.

1. Look at the evening one more time, now with a map.
2. At eight o’clock, the phone of Ingrid shows one problem, and it names the database.
3. She calls one team. They stop the report, and the shop sells tickets again.
4. The thirty-four alarms were all true. But only the map shows which part made the others sick.
5. Now take your last incident. Write down the first alarm, the cause, and the parts between them.
6. If you cannot draw the lines, you know what is missing. Begin with this map.
