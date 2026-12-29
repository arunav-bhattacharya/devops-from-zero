# All logs in one place: storyboard

**Claim:** The log goes away with its container, so send each line to one store at once.

**The idea:** Carl paid two times for one train ticket, and the log that knows the reason was deleted with the old container. A ship that sends each line of its log book to the harbour shows the cure one time, in steps 5 and 6. After that, the story is only the work of Max: he sends the lines of his ticket shop to Elasticsearch, plays the evening of Carl again, and finds the two payments of order 4711, the line that is missing, and the other customers who paid two times.

| Real thing | In the story |
|---|---|
| The container | The ship |
| Its log | The log book on the ship |
| Fluent Bit | The radio operator, who sends each new line |
| Elasticsearch | The archive in the harbour, with an index of all words |
| Kibana | The desk where you ask the archive |

## Where the comparison stops

1. A ship sinks by accident. A container is deleted on purpose, with each new version. Step 6 says this.
2. Carl, his bank account, the 26 December and the amounts are examples. The payment service of the lab is a text file, and no real money moves.
3. The film shows the evening of Carl again on a test system. The lines of the real evening are lost, and no store brings them back. The twenty seconds for a ticket are made long for the test.
4. Each terminal line and each row of Kibana comes from a real run (redo/brief/runs/d55). The long number of the container is cut after 12 characters.
5. “At once” means that Fluent Bit sends the new lines each second. A search finds them some seconds later. A line can still get lost when Fluent Bit stops at the wrong moment. The page shows this with a test.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Two payments and no log |  | 44 s |
| 2 | What is a container log? |  | 34 s |
| 3 | The log goes with its container |  | 34 s |
| 4 | Is it better on Kubernetes? |  | 29 s |
| 5 | A ship and its harbour | Harbour | 23 s |
| 6 | The lines in the harbour stay | Harbour | 29 s |
| 7 | What does a good line look like? |  | 33 s |
| 8 | What never goes into a line |  | 27 s |
| 9 | What is Fluent Bit? |  | 27 s |
| 10 | What is Elasticsearch? |  | 30 s |
| 11 | What is a document? |  | 28 s |
| 12 | Max starts all parts |  | 28 s |
| 13 | The first ticket comes in |  | 25 s |
| 14 | Why does a search find nothing? |  | 40 s |
| 15 | Text and keyword |  | 39 s |
| 16 | The evening of Carl again |  | 35 s |
| 17 | One log has half of the story |  | 25 s |
| 18 | What is Kibana? |  | 36 s |
| 19 | The line that is missing |  | 23 s |
| 20 | How does the same payment go through only one time? |  | 47 s |
| 21 | Who else paid two times? |  | 30 s |
| 22 | The full way of a line |  | 22 s |
| 23 | When do you need this? |  | 33 s |
| 24 | Dos and don’ts |  | 36 s |
| 25 | Carl again, and your turn |  | 39 s |

Total: about 13:16.

### 1. Two payments and no log

**Picture:** Carl in his armchair in the evening, with a phone (cu2-lamp). The large phone shows the page of his bank account: “26 December”, two rows “Train Tickets  −€48.00”; the first row comes at “bought”, the second at “two”. Signs: Expected “Reason in the log” (green, at “see”), Wrong “Log is deleted” (red, at “deleted”). Behind the scene, at “version”: a diary, straight and large, open at 26 December. The pages before “version 1.5” are torn out, only their red edges stand there. On the first new page stands “20:15 version 1.5 starts”. A small line at the torn place: “first payment: ?”. At the title the same diary is complete: the pages are back as copies, with green edges, and the two lines “payment taken” are marked.

1. Carl looks at his bank account. He bought one train ticket, but he paid for it two times.
2. Forty-eight euros, and forty-eight euros again.
3. He writes to your ticket shop, and your team wants to see what the program did.
4. But that evening, a new version of the program came, and Docker deleted the old container.
5. The log went away with it: the lines in which the program says what it does.
6. You pay the money back, but you do not know the reason. So it can happen again.
7. The cure is to keep all logs in one place, outside of the containers.
8. In this video, you send each line to one store, Elasticsearch, and find the double payment there.

### 2. What is a container log?

**Picture:** Max at the left with his laptop. At the right a shipping container with the name “tickets 1.4”. At “line” three short lines come out of it, one after the other: “app started”, “order received”, “payment taken”. They fall into a small paper roll that stands in a box “Docker” beside the container: the log. Then the terminal in the folder train-tickets: docker build and docker run together, then curl, then docker logs tickets-old with its three lines. At “same three” the lines of the terminal and of the paper roll light up together.

1. Max works on this shop. Its name is Train Tickets, and it runs in a container.
2. For each event, the program writes one line: the app started, an order came, a payment is taken.
3. Docker catches these lines and keeps them. This is the log of the container.
4. Max builds the old version, one point four, and starts one container with the name tickets-old.
5. With curl, he buys a ticket: order forty-seven oh nine, for forty-eight euros.
6. Then he asks for the log with docker logs. He sees the same three lines.

### 3. The log goes with its container

**Picture:** The terminal, larger, and the container with its paper roll at the right. docker stop tickets-old: the container turns grey, the roll stays. docker logs tickets-old: the three lines come again, green tick on the roll at “still”. typed: docker rm tickets-old. The container goes away, and the roll goes with it in the same movement. docker logs tickets-old: “Error response from daemon: No such container: tickets-old”, red with a cross. At “each new version” a small row: container 1.4 goes out, container 1.5 comes in, each with its own roll, and the roll of 1.4 is gone.

1. What happens to this log later? First, Max stops the container.
2. He asks for the log again, and the lines are still there. A stopped container keeps its log.
3. Then he uses docker rm, and this deletes the container.
4. He asks one more time. The answer: no such container. The log is deleted too.
5. A new version does the same thing. It deletes the old container and starts a new one.
6. The shop runs on, so nobody sees that a log is lost. You see it when you need a line.

### 4. Is it better on Kubernetes?

**Picture:** The known sign of Kubernetes. A node as a rack with one Pod “tickets” and its roll. At “crashes” the container in the Pod breaks (red) and a new one stands in the same Pod; the old roll stays beside the new one. The terminal: kubectl logs deploy/tickets --previous, one line, “app started” of 1.4, green tick at “last crash”. At “new version” the whole Pod goes away with its two rolls, and a new Pod with another name comes: red cross on the empty place. Then kubectl logs with the name of the old Pod: the word “not found” is red.

1. Is this better on Kubernetes? Only a little.
2. When a container crashes, its Pod stays, and a new container starts in it.
3. With the option previous, kubectl shows the log of the last crash.
4. But a new version deletes the Pod and makes a new one.
5. Max asks for the log of the old Pod by its name. The answer: not found.
6. So a container is a bad place for the only copy of a log.

### 5. A ship and its harbour

**Picture:** Soft 3D: a small cargo ship on calm water, with a radio mast, and a harbour house on the shore at the right. A captain on the bridge writes a line into a log book. At “radio” waves go from the mast to the harbour, and the same line comes on a page in the archive there. At “each” a second and a third line go the same way.

1. Think of a ship on the sea. Its captain writes each event into a log book.
2. The book is on the ship. When the ship sinks, the book sinks too.
3. So the radio operator sends each new line to the harbour at once.
4. In the harbour, an archive keeps the lines of all ships, and an index says where each word is.

### 6. The lines in the harbour stay

**Picture:** The same picture. The ship sinks slowly, and its book goes down with it (red). In the harbour, the lines stay, the last one is marked green at “last”. A desk in the archive: a woman asks, and a page comes. At “breaks” the names come on the parts, one after the other: ship = container, radio operator = Fluent Bit, archive = Elasticsearch, desk = Kibana. At “purpose” the ship is replaced by a new one from a crane: a container goes away on purpose.

1. One night, the ship sinks. But the harbour has each line, up to the last one.
2. At a desk, you ask for a word, and you get all lines with this word.
3. Our ship is the container. The lines must leave it at once, not when somebody needs them.
4. In one thing, the picture is wrong. A ship sinks by accident.
5. We delete a container on purpose, with each new version. So we lose logs again and again.

### 7. What does a good line look like?

**Picture:** Flat again. Two lines, one under the other. Above, in grey: “Payment for order 4711 is done, 48 euros” with question marks between the words at “guess”. Below, large, the JSON line of the shop as an anatomy, shortened: {"event": "payment taken", "order": "4711", "amount": 48.0, "version": "1.4"}. Each pair of name and value gets a mark at its word: event, order, amount, version. At “one event” the brace at the left and the end of the line are marked: one event, one line.

1. Before a line leaves the container, look at the line itself.
2. A sentence is good for a person. But a program must guess which part of it is the order number.
3. So the shop writes each line as JSON: each value has a name in front of it.
4. The event is payment taken. The order is forty-seven eleven. The amount is forty-eight.
5. The version says which program wrote the line. This will help Max later.
6. One event is one line. With these names, a store can search, count and compare.

### 8. What never goes into a line

**Picture:** The JSON line of the last step in the middle, green. From the left four cards try to go into it, one after the other, and each one stops at a red bar with a cross: “password”, “card number”, “name and address”. Then the word “order 4711” goes in, with a green tick. At “copies” the line multiplies into many small copies: store, backup, laptop.

1. Some things never go into a log line.
2. No password, and no secret key. No card number. No name and no address of a person.
3. Many people can read the logs, and there are many copies of them.
4. A password in a log is not a secret any more. You must change it on the same day.
5. The order number is enough. With it, the shop finds the customer in its own database.

### 9. What is Fluent Bit?

**Picture:** Three places from the left to the right: the container with Docker, Fluent Bit (its known sign), and an empty place “store”. A line with JSON goes from Docker into Fluent Bit. In it three small stations light up at their words: “input: takes the line”, “filter: makes fields”, “output: sends it on”. Between filter and output the line turns into a card with four rows: event, order, amount, version. At “deleted” the container goes away, and the card at the right stays, green. Look back at the ship only in the words.

1. Now we need the radio operator. In our shop, this is Fluent Bit, a small collector for logs.
2. It has three parts. The input takes each line from Docker, as soon as the app writes it.
3. The filter reads the JSON, and makes a field from each name.
4. The output sends the fields to a store.
5. This happens each second. When Docker deletes the container, its lines are already in the store.

### 10. What is Elasticsearch?

**Picture:** At the right the store with the known sign of Elasticsearch. Three lines lie in it, with the numbers 1, 2, 3. At “index” the last pages of a book open beside it: an index with words and page numbers. Then the same list for the log: “order → 1, 2, 3”, “payment → 2”, “ticket → 3”. At “payment” the word lights up, then its number, then line 2.

1. The store is Elasticsearch. It keeps the lines, and it can find words in them very quickly.
2. How does it do this? Look at the last pages of a thick book: the index.
3. There, each word has the numbers of its pages. So you do not read the full book.
4. Elasticsearch makes such a list when a line comes in: each word, and the lines that have it.
5. You ask for the word payment, and the list already knows the answer.

### 11. What is a document?

**Picture:** One card with the fields of one line: event, order, amount, version. At “document” it gets this name. Then the card goes into a drawer with the label “tickets-logs-2026.12.28”; more cards follow, each in the drawer of its day: 2026.12.27, 2026.12.28, 2026.12.29. At “oldest” the drawer at the left goes away as one piece. The star in “tickets-logs-*” goes over all drawers at the end.

1. Two new words. One line in the store, with all its fields, is a document.
2. Many documents together are an index. Here, the word means the drawer, not the list of words.
3. Fluent Bit makes one index for each day: tickets-logs, and then the date.
4. Why one for each day? Later, you can delete the oldest day in one piece.
5. With a star in place of the date, you search all days at one time.

### 12. Max starts all parts

**Picture:** At the left compose.yaml in the editor, only its four names: app, fluent-bit, elasticsearch, kibana. Under app the three lines “logging: / driver: fluentd / fluentd-address: 127.0.0.1:24224” get a mark at “sends”. Then the terminal. typed: docker compose up -d --build. Then docker compose ps with the four rows. The word “(healthy)” is marked at “healthy”. At “wait” a small clock.

1. Now Max does it. One file for Docker Compose names four parts, and the shop is one of them.
2. Three lines in this file say: Docker, send each line of the shop to Fluent Bit.
3. He starts all parts with docker compose up, and builds the shop with the same command.
4. Elasticsearch needs some time. The other parts wait until it is healthy.
5. Then docker compose ps shows four parts, and all of them are up.

### 13. The first ticket comes in

**Picture:** The terminal: curl -d amount=48 localhost:8000/orders/4710, “order 4710: accepted”. At the right the way of the line: container, Fluent Bit, Elasticsearch; a card goes along it at “goes”. Then the search with curl and jq, and the document, only these fields: @timestamp, event, order, version, container_id (12 letters and three dots). At “time” the first field is marked, at “container” the last one.

1. Max buys one ticket: order forty-seven ten.
2. The line goes from the shop to Fluent Bit, and from there to Elasticsearch.
3. He asks the store for this order, and gets the first document.
4. It has the fields of the shop: the event, the order and the version.
5. Two things are new. The time says when the line came, and one long number names the container.

### 14. Why does a search find nothing?

**Picture:** The terminal: the count for “payments”, output 0, red. The document beside it has the message “Payment for order 4710 is done”. Red question mark between them. Then _analyze: the sentence goes in at the left, and six small tiles come out: payment, for, order, 4710, is, done. At “token” they get their name. The word “payments” comes from above, looks for its tile and finds none (red cross at the s). Then the second count without the s: 1, green. Terminal: old lines go away when the next command comes.

1. One order is in the store, and it is paid. Max searches for the word payments. The answer is zero.
2. But the line says: payment for this order is done. Why does the store not find it?
3. Max asks how Elasticsearch cuts this text. It makes six words, in small letters.
4. Such a word is called a token. Here, a token is no secret, only a word in the list.
5. It has payment, but no payments with an s. And a search compares full tokens.
6. He searches for payment, and there it is: one line.
7. So zero does not always mean that nothing happened. Maybe you asked for the wrong word.

### 15. Text and keyword

**Picture:** The value “payment taken” in the middle. It goes two ways: up to “event”, type text, where it is cut into two tiles: payment | taken. Down to “event.keyword”, type keyword, where it stays one tile: payment taken. The word “payment” as a question goes to both: above 1 (green), below 0 (red). Then “payment taken” goes to the lower one: 1 (green). At “order number” the tile 4711 stands in the lower row with a tick. In the terminal only the last two counts.

1. Sometimes you do not want the parts of a value. You want the full value.
2. So Elasticsearch stores each text of the shop in two forms.
3. The first form is text. It is cut into tokens, and it is good for sentences.
4. The second form is a keyword. It stays in one piece, and it is good for names and numbers.
5. Max searches the event for the word payment. As text, he finds one line. As a keyword, zero.
6. The keyword needs the full value: payment taken.
7. An order number is such a value. You count orders, and you never search for half a number.

### 16. The evening of Carl again

**Picture:** At the left the orders 4711 (Carl, €48.00), 4712 (€31.50), 4713 (€96.00) come into the container 1.4, one after the other, with the terminal below: the three curl commands. The container shows three steps for each order: pay, make the ticket, save. At “twenty” a small clock at “make the ticket”. typed: VERSION=1.5 docker compose up -d --build app. At “deletes”, the container 1.4 goes away; its three orders stand in the volume with the word “open” (sand). Container 1.5 comes, reads “open”, and takes the three payments again: three red second coins.

1. Now Max plays that evening again, on his test system. Three orders come. The first is from Carl.
2. For each order, the shop takes the payment, makes the ticket, and then saves the order.
3. In this test, the ticket needs twenty seconds. In this time, Max starts version one point five.
4. Docker stops the old container and deletes it. It took the payments, but it saved nothing.
5. The new container starts and finds three open orders. It does not know that they are paid.
6. So it takes the payment for each of them again.

### 17. One log has half of the story

**Picture:** Two windows side by side. Left: docker compose logs app, only the lines of 1.5 for order 4711: order open, payment taken, order saved; a red gap above them with the text “version 1.4: no line”. Right: Elasticsearch with five cards of order 4711, two of 1.4 and three of 1.5, green. At “both” the two groups get their version signs.

1. Max asks Docker for the log of the shop. It begins with version one point five.
2. The lines of the old container are gone, as on the evening of Carl.
3. In this log, order forty-seven eleven has one payment, and all looks good.
4. But Elasticsearch has the lines of both containers, because each line left at once.
5. Now Max can ask what the old one did.

### 18. What is Kibana?

**Picture:** The real page of Kibana, Discover (redo/brief/runs/d55/kibana-two-lines.png): the dark top line, “Data view tickets-logs-*”, the search field, the time “Last 15 minutes”. First the small window “Create data view” with the index pattern tickets-logs-* at “pattern”. Then the search field, typed: order: "4711" and event: "payment taken". Two rows come: 00:36:26 payment taken 4711 48 1.4, and 00:36:30 payment taken 4711 48 1.5. At “two” the versions are marked in red. This is no terminal.

1. To ask questions, Max opens Kibana. It is a web page for the data in Elasticsearch.
2. First, he tells it where to look: the pattern tickets-logs with a star. This is a data view.
3. Then he writes a question in KQL, the search language of Kibana: a name, a colon and a value.
4. The order is forty-seven eleven, and the event is payment taken.
5. He gets two lines. Carl paid two times, and the second payment came four seconds after the first.
6. One line is from version one point four, and the other one is from version one point five.

### 19. The line that is missing

**Picture:** The search field gets shorter: order: "4711". Five rows, the oldest first: 1.4 order received, 1.4 payment taken, 1.5 order open, 1.5 payment taken, 1.5 order saved. Between row 2 and 3 an empty red place comes at “missing”: “1.4 order saved: no line”. Then at the right the payment service as a counter: two requests come, both without a number, both get “yes”.

1. Now he takes the second part of the question away, and sees all five lines of this order.
2. Version one point four took the payment. After it, one line is missing: order saved.
3. Version one point five found the order open, and paid again. This is the reason.
4. The log does not repair the fault. But without the log, nobody finds it.

### 20. How does the same payment go through only one time?

**Picture:** Left the shop in its two versions, right the payment service with an empty list. A request flies from version 1.4 to the service: €48.00 and “number 4711”; the money is taken, and 4711 goes into the list. The same request flies from version 1.5; the service finds 4711 in its list, and takes nothing, green. At “key” the word “number” on both requests turns into “key”. At “new number” a small red strip: with a new number at each try, €48 and €48. At “did not send” the red words: the shop sent no key.

1. How can the shop repair this? Version one point five does not know what the old one did.
2. But the payment service was there both times. It can know it, if each request brings a number.
3. The first request says: forty-eight euros, and the number forty-seven eleven for this payment.
4. The service takes the money, and writes the number into a list.
5. The second request brings the same number. It is in the list, so the service takes no money.
6. Such a number is called a key. Be careful: this key opens nothing, and it is no secret.
7. It must be the same at each try. With a new number each time, the service takes money again.
8. The shop did not send such a key. This is the fault to repair.

### 21. Who else paid two times?

**Picture:** Kibana again, now with one query in four lines: FROM tickets-logs-* | WHERE event == "payment taken" | STATS payments = COUNT(*) BY order | WHERE payments > 1. Each line lights up at its word, and beside it the data get smaller: all lines, the payments, a table with one row for each order (4710 1, 4711 2, 4712 2, 4713 2, 4714 1), then only the three rows with 2. The three rows stay, red, with 4712 and 4713 marked at “two more”.

1. Carl wrote to the shop. But who else paid two times, and did not see it?
2. For this, Max uses the second language of Kibana, ES QL. It works line by line, like a pipe.
3. Take all lines. Keep the payments. Count them for each order. Keep the orders with more than one.
4. The answer has three orders: the one of Carl, and two more.
5. On a real evening, these two customers get their money back before they write a letter.

### 22. The full way of a line

**Picture:** One drawing from the left to the right, three fields with a title: write, collect, search. In “write”: the ticket app and Docker. In “collect”: Fluent Bit with input, filter, output. In “search”: Elasticsearch, its index for each day, Kibana. The line of order 4711 goes the full way as a card. At “container” the app goes away and a new one comes; nothing else changes.

1. This is the full way of one line.
2. The shop writes it as JSON, and Docker takes it.
3. Fluent Bit collects it, makes its fields and sends it on.
4. Elasticsearch keeps it in the index of the day, and Kibana shows it to Max.
5. A container comes, and a container goes. The line stays.

### 23. When do you need this?

**Picture:** Two cases from top to bottom, each with its answer at the right. First: one rack, one container, “few new versions” and beside it a journal of the server with the line “logging driver: journald”, green. Then “the disk has a limit” small. Second: many racks with many containers, and one store beside them, green. At “memory” two bars: Elasticsearch about 1 GB, Kibana about 1 GB (measured in this lab). At the end a small shelf with labels: “Loki”.

1. Do you always need such a store? No.
2. With one server and few new versions, let Docker write to the journal of the server.
3. Then the lines stay when the container goes, and you need no new program.
4. With many servers, or many versions in a day, you need one store for all logs.
5. It has a price. In this small test, Elasticsearch and Kibana need about two gigabytes of memory.
6. Loki is a smaller store. It sorts the lines by labels, and it makes no list of all words.

### 24. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason, each at its sentence.

1. Some rules help you with each log.
2. Give each value a name, because a program cannot guess it.
3. Write the order number into each line, because one search then finds the full story.
4. Send each line at once, because the container can go away at any moment.
5. Do not write a password or a card number, because each copy keeps it.
6. Do not trust a zero, because the word in the store can be a different one.
7. Do not open the store to the internet with no password. Then anybody can read and delete lines.

### 25. Carl again, and your turn

**Picture:** Carl in his armchair. His account shows a third row at “back”: “Train Tickets  +€48.00”, green. Then the diary of the opening, small and complete, with the two marked lines and green edges. Below it two steps for the viewer: “1. Find the time of your last new version” and “2. Ask for one line from before it”.

1. Look at that evening one more time, now with one store for all logs.
2. The new version comes, and the old container goes away. Its lines are already in the store.
3. Max finds the two payments of Carl, and the reason. Then he adds the key to the shop.
4. Carl gets his forty-eight euros back, and the two others get their money too.
5. The log goes away with its container, so send each line to one store at once.
6. Now it is your turn. Ask for one line of your app from before your last new version.
7. If you cannot get it, you know what is missing.
