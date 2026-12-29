"""The film of d55, "All logs in one place". Run: python3 redo/brief/gen/d55_story.py   (writes story.json and commands.txt in videos/story/d55)
Each output of a terminal comes from redo/brief/runs/d55 (film.log, kube.log, lost.log)."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d55"
S = []


def step(title, picture, *lines, more=None, **k):
    s = {"title": title, **k, "picture": picture, "lines": list(lines)}
    if more: s["more"] = {str(a): b for a, b in more.items()}
    S.append(s)


step("Two payments and no log",
     "Carl in his armchair in the evening, with a phone (cu2-lamp). The large phone shows the page of his bank account: “26 December”, two rows “Train Tickets  −€48.00”; the first row comes at “bought”, the second at “two”. "
     "Signs: Expected “Reason in the log” (green, at “see”), Wrong “Log is deleted” (red, at “deleted”). Behind the scene, at “version”: a diary, straight and large, open at 26 December. The pages before “version 1.5” are torn out, only their red edges stand there. "
     "On the first new page stands “20:15 version 1.5 starts”. A small line at the torn place: “first payment: ?”. At the title the same diary is complete: the pages are back as copies, with green edges, and the two lines “payment taken” are marked.",
     "Carl looks at his bank account. He bought one train ticket, but he paid for it two times.",
     "Forty-eight euros, and forty-eight euros again.",
     "He writes to your ticket shop, and your team wants to see what the program did.",
     "But that evening, a new version of the program came, and Docker deleted the old container.",
     "The log went away with it: the lines in which the program says what it does.",
     "You pay the money back, but you do not know the reason. So it can happen again.",
     "The cure is to keep all logs in one place, outside of the containers.",
     "In this video, you send each line to one store, Elasticsearch, and find the double payment there.",
     more={2: .5, 5: .5},
     open={"problem": "Carl paid two times, and the log that knows the reason went away with the old container.",
           "topic": "All logs in one place: a store outside of the containers",
           "promise": "You send each log line to Elasticsearch at once, and you find the double payment there."})

step("What is a container log?",
     "Max at the left with his laptop. At the right a shipping container with the name “tickets 1.4”. At “line” three short lines come out of it, one after the other: “app started”, “order received”, “payment taken”. They fall into a small paper roll that stands in a box “Docker” beside the container: the log. "
     "Then the terminal in the folder train-tickets: docker build and docker run together, then curl, then docker logs tickets-old with its three lines. At “same three” the lines of the terminal and of the paper roll light up together.",
     "Max works on this shop. Its name is Train Tickets, and it runs in a container.",
     "For each event, the program writes one line: the app started, an order came, a payment is taken.",
     "Docker catches these lines and keeps them. This is the log of the container.",
     "Max builds the old version, one point four, and starts one container with the name tickets-old.",
     "With curl, he buys a ticket: order forty-seven oh nine, for forty-eight euros.",
     "Then he asks for the log with docker logs. He sees the same three lines.",
     more={2: .6, 3: .6})

step("The log goes with its container",
     "The terminal, larger, and the container with its paper roll at the right. docker stop tickets-old: the container turns grey, the roll stays. docker logs tickets-old: the three lines come again, green tick on the roll at “still”. typed: docker rm tickets-old. The container goes away, and the roll goes with it in the same movement. "
     "docker logs tickets-old: “Error response from daemon: No such container: tickets-old”, red with a cross. At “each new version” a small row: container 1.4 goes out, container 1.5 comes in, each with its own roll, and the roll of 1.4 is gone.",
     "What happens to this log later? First, Max stops the container.",
     "He asks for the log again, and the lines are still there. A stopped container keeps its log.",
     "Then he uses docker rm, and this deletes the container.",
     "He asks one more time. The answer: no such container. The log is deleted too.",
     "A new version does the same thing. It deletes the old container and starts a new one.",
     "The shop runs on, so nobody sees that a log is lost. You see it when you need a line.",
     more={2: .5, 4: .7})

step("Is it better on Kubernetes?",
     "The known sign of Kubernetes. A node as a rack with one Pod “tickets” and its roll. At “crashes” the container in the Pod breaks (red) and a new one stands in the same Pod; the old roll stays beside the new one. The terminal: kubectl logs deploy/tickets --previous, one line, “app started” of 1.4, green tick at “last crash”. "
     "At “new version” the whole Pod goes away with its two rolls, and a new Pod with another name comes: red cross on the empty place. Then kubectl logs with the name of the old Pod: the word “not found” is red.",
     "Is this better on Kubernetes? Only a little.",
     "When a container crashes, its Pod stays, and a new container starts in it.",
     "With the option previous, kubectl shows the log of the last crash.",
     "But a new version deletes the Pod and makes a new one.",
     "Max asks for the log of the old Pod by its name. The answer: not found.",
     "So a container is a bad place for the only copy of a log.",
     more={3: .5, 4: .5})

step("A ship and its harbour",
     "Soft 3D: a small cargo ship on calm water, with a radio mast, and a harbour house on the shore at the right. A captain on the bridge writes a line into a log book. At “radio” waves go from the mast to the harbour, and the same line comes on a page in the archive there. At “each” a second and a third line go the same way.",
     "Think of a ship on the sea. Its captain writes each event into a log book.",
     "The book is on the ship. When the ship sinks, the book sinks too.",
     "So the radio operator sends each new line to the harbour at once.",
     "In the harbour, an archive keeps the lines of all ships, and an index says where each word is.",
     more={2: .5, 3: .5}, beat="MAP", shows="Harbour")

step("The lines in the harbour stay",
     "The same picture. The ship sinks slowly, and its book goes down with it (red). In the harbour, the lines stay, the last one is marked green at “last”. A desk in the archive: a woman asks, and a page comes. At “breaks” the names come on the parts, one after the other: ship = container, radio operator = Fluent Bit, archive = Elasticsearch, desk = Kibana. "
     "At “purpose” the ship is replaced by a new one from a crane: a container goes away on purpose.",
     "One night, the ship sinks. But the harbour has each line, up to the last one.",
     "At a desk, you ask for a word, and you get all lines with this word.",
     "Our ship is the container. The lines must leave it at once, not when somebody needs them.",
     "In one thing, the picture is wrong. A ship sinks by accident.",
     "We delete a container on purpose, with each new version. So we lose logs again and again.",
     more={1: .4, 3: .5}, beat="SHOW", shows="Harbour")

step("What does a good line look like?",
     "Flat again. Two lines, one under the other. Above, in grey: “Payment for order 4711 is done, 48 euros” with question marks between the words at “guess”. Below, large, the JSON line of the shop as an anatomy, shortened: {"
     "\"event\": \"payment taken\", \"order\": \"4711\", \"amount\": 48.0, \"version\": \"1.4\"}. Each pair of name and value gets a mark at its word: event, order, amount, version. At “one event” the brace at the left and the end of the line are marked: one event, one line.",
     "Before a line leaves the container, look at the line itself.",
     "A sentence is good for a person. But a program must guess which part of it is the order number.",
     "So the shop writes each line as JSON: each value has a name in front of it.",
     "The event is payment taken. The order is forty-seven eleven. The amount is forty-eight.",
     "The version says which program wrote the line. This will help Max later.",
     "One event is one line. With these names, a store can search, count and compare.",
     more={2: .5, 3: .6, 5: .5}, say_note=None)

step("What never goes into a line",
     "The JSON line of the last step in the middle, green. From the left four cards try to go into it, one after the other, and each one stops at a red bar with a cross: “password”, “card number”, “name and address”. Then the word “order 4711” goes in, with a green tick. At “copies” the line multiplies into many small copies: store, backup, laptop.",
     "Some things never go into a log line.",
     "No password, and no secret key. No card number. No name and no address of a person.",
     "Many people can read the logs, and there are many copies of them.",
     "A password in a log is not a secret any more. You must change it on the same day.",
     "The order number is enough. With it, the shop finds the customer in its own database.",
     more={2: .6, 4: .4})

step("What is Fluent Bit?",
     "Three places from the left to the right: the container with Docker, Fluent Bit (its known sign), and an empty place “store”. A line with JSON goes from Docker into Fluent Bit. In it three small stations light up at their words: “input: takes the line”, “filter: makes fields”, “output: sends it on”. Between filter and output the line turns into a card with four rows: event, order, amount, version. "
     "At “deleted” the container goes away, and the card at the right stays, green. Look back at the ship only in the words.",
     "Now we need the radio operator. In our shop, this is Fluent Bit, a small collector for logs.",
     "It has three parts. The input takes each line from Docker, as soon as the app writes it.",
     "The filter reads the JSON, and makes a field from each name.",
     "The output sends the fields to a store.",
     "This happens each second. When Docker deletes the container, its lines are already in the store.",
     more={2: .5, 3: .5, 4: .5})

step("What is Elasticsearch?",
     "At the right the store with the known sign of Elasticsearch. Three lines lie in it, with the numbers 1, 2, 3. At “index” the last pages of a book open beside it: an index with words and page numbers. Then the same list for the log: “order → 1, 2, 3”, “payment → 2”, “ticket → 3”. At “payment” the word lights up, then its number, then line 2.",
     "The store is Elasticsearch. It keeps the lines, and it can find words in them very quickly.",
     "How does it do this? Look at the last pages of a thick book: the index.",
     "There, each word has the numbers of its pages. So you do not read the full book.",
     "Elasticsearch makes such a list when a line comes in: each word, and the lines that have it.",
     "You ask for the word payment, and the list already knows the answer.",
     more={3: .6, 4: .6})

step("What is a document?",
     "One card with the fields of one line: event, order, amount, version. At “document” it gets this name. Then the card goes into a drawer with the label “tickets-logs-2026.12.28”; more cards follow, each in the drawer of its day: 2026.12.27, 2026.12.28, 2026.12.29. At “oldest” the drawer at the left goes away as one piece. The star in “tickets-logs-*” goes over all drawers at the end.",
     "Two new words. One line in the store, with all its fields, is a document.",
     "Many documents together are an index. Here, the word means the drawer, not the list of words.",
     "Fluent Bit makes one index for each day: tickets-logs, and then the date.",
     "Why one for each day? Later, you can delete the oldest day in one piece.",
     "With a star in place of the date, you search all days at one time.",
     more={1: .6, 2: .6, 3: .5})

step("Max starts all parts",
     "At the left compose.yaml in the editor, only its four names: app, fluent-bit, elasticsearch, kibana. Under app the three lines “logging: / driver: fluentd / fluentd-address: 127.0.0.1:24224” get a mark at “sends”. Then the terminal. typed: docker compose up -d --build. Then docker compose ps with the four rows. The word “(healthy)” is marked at “healthy”. At “wait” a small clock.",
     "Now Max does it. One file for Docker Compose names four parts, and the shop is one of them.",
     "Three lines in this file say: Docker, send each line of the shop to Fluent Bit.",
     "He starts all parts with docker compose up, and builds the shop with the same command.",
     "Elasticsearch needs some time. The other parts wait until it is healthy.",
     "Then docker compose ps shows four parts, and all of them are up.",
     more={2: .5, 4: .4})

step("The first ticket comes in",
     "The terminal: curl -d amount=48 localhost:8000/orders/4710, “order 4710: accepted”. At the right the way of the line: container, Fluent Bit, Elasticsearch; a card goes along it at “goes”. Then the search with curl and jq, and the document, only these fields: @timestamp, event, order, version, container_id (12 letters and three dots). At “time” the first field is marked, at “container” the last one.",
     "Max buys one ticket: order forty-seven ten.",
     "The line goes from the shop to Fluent Bit, and from there to Elasticsearch.",
     "He asks the store for this order, and gets the first document.",
     "It has the fields of the shop: the event, the order and the version.",
     "Two things are new. The time says when the line came, and one long number names the container.",
     more={3: .5})

step("Why does a search find nothing?",
     "The terminal: the count for “payments”, output 0, red. The document beside it has the message “Payment for order 4710 is done”. Red question mark between them. Then _analyze: the sentence goes in at the left, and six small tiles come out: payment, for, order, 4710, is, done. At “token” they get their name. The word “payments” comes from above, looks for its tile and finds none (red cross at the s). "
     "Then the second count without the s: 1, green. Terminal: old lines go away when the next command comes.",
     "One order is in the store, and it is paid. Max searches for the word payments. The answer is zero.",
     "But the line says: payment for this order is done. Why does the store not find it?",
     "Max asks how Elasticsearch cuts this text. It makes six words, in small letters.",
     "Such a word is called a token. Here, a token is no secret, only a word in the list.",
     "It has payment, but no payments with an s. And a search compares full tokens.",
     "He searches for payment, and there it is: one line.",
     "So zero does not always mean that nothing happened. Maybe you asked for the wrong word.",
     more={1: .5, 3: .7, 4: .6, 5: .5})

step("Text and keyword",
     "The value “payment taken” in the middle. It goes two ways: up to “event”, type text, where it is cut into two tiles: payment | taken. Down to “event.keyword”, type keyword, where it stays one tile: payment taken. The word “payment” as a question goes to both: above 1 (green), below 0 (red). Then “payment taken” goes to the lower one: 1 (green). "
     "At “order number” the tile 4711 stands in the lower row with a tick. In the terminal only the last two counts.",
     "Sometimes you do not want the parts of a value. You want the full value.",
     "So Elasticsearch stores each text of the shop in two forms.",
     "The first form is text. It is cut into tokens, and it is good for sentences.",
     "The second form is a keyword. It stays in one piece, and it is good for names and numbers.",
     "Max searches the event for the word payment. As text, he finds one line. As a keyword, zero.",
     "The keyword needs the full value: payment taken.",
     "An order number is such a value. You count orders, and you never search for half a number.",
     more={3: .6, 4: .7, 5: .6})

step("The evening of Carl again",
     "At the left the orders 4711 (Carl, €48.00), 4712 (€31.50), 4713 (€96.00) come into the container 1.4, one after the other, with the terminal below: the three curl commands. The container shows three steps for each order: pay, make the ticket, save. At “twenty” a small clock at “make the ticket”. typed: VERSION=1.5 docker compose up -d --build app. At “deletes”, the container 1.4 goes away; its three orders stand in the volume with the word “open” (sand). "
     "Container 1.5 comes, reads “open”, and takes the three payments again: three red second coins.",
     "Now Max plays that evening again, on his test system. Three orders come. The first is from Carl.",
     "For each order, the shop takes the payment, makes the ticket, and then saves the order.",
     "In this test, the ticket needs twenty seconds. In this time, Max starts version one point five.",
     "Docker stops the old container and deletes it. It took the payments, but it saved nothing.",
     "The new container starts and finds three open orders. It does not know that they are paid.",
     "So it takes the payment for each of them again.",
     more={2: .5, 4: .6, 5: .5})

step("One log has half of the story",
     "Two windows side by side. Left: docker compose logs app, only the lines of 1.5 for order 4711: order open, payment taken, order saved; a red gap above them with the text “version 1.4: no line”. Right: Elasticsearch with five cards of order 4711, two of 1.4 and three of 1.5, green. At “both” the two groups get their version signs.",
     "Max asks Docker for the log of the shop. It begins with version one point five.",
     "The lines of the old container are gone, as on the evening of Carl.",
     "In this log, order forty-seven eleven has one payment, and all looks good.",
     "But Elasticsearch has the lines of both containers, because each line left at once.",
     "Now Max can ask what the old one did.",
     more={3: .6, 4: .5})

step("What is Kibana?",
     "The real page of Kibana, Discover (redo/brief/runs/d55/kibana-two-lines.png): the dark top line, “Data view tickets-logs-*”, the search field, the time “Last 15 minutes”. First the small window “Create data view” with the index pattern tickets-logs-* at “pattern”. Then the search field, typed: order: \"4711\" and event: \"payment taken\". Two rows come: 00:36:26 payment taken 4711 48 1.4, and 00:36:30 payment taken 4711 48 1.5. At “two” the versions are marked in red. This is no terminal.",
     "To ask questions, Max opens Kibana. It is a web page for the data in Elasticsearch.",
     "First, he tells it where to look: the pattern tickets-logs with a star. This is a data view.",
     "Then he writes a question in KQL, the search language of Kibana: a name, a colon and a value.",
     "The order is forty-seven eleven, and the event is payment taken.",
     "He gets two lines. Carl paid two times, and the second payment came four seconds after the first.",
     "One line is from version one point four, and the other one is from version one point five.",
     more={2: .5, 3: .5, 5: .7})

step("The line that is missing",
     "The search field gets shorter: order: \"4711\". Five rows, the oldest first: 1.4 order received, 1.4 payment taken, 1.5 order open, 1.5 payment taken, 1.5 order saved. Between row 2 and 3 an empty red place comes at “missing”: “1.4 order saved: no line”. Then at the right the payment service as a counter: two requests come, both without a number, both get “yes”.",
     "Now he takes the second part of the question away, and sees all five lines of this order.",
     "Version one point four took the payment. After it, one line is missing: order saved.",
     "Version one point five found the order open, and paid again. This is the reason.",
     "The log does not repair the fault. But without the log, nobody finds it.",
     more={2: .7, 3: .6})

step("How does the same payment go through only one time?",
     "Left the shop in its two versions, right the payment service with an empty list. A request flies from version 1.4 to the service: €48.00 and “number 4711”; the money is taken, and 4711 goes into the list. The same request flies from version 1.5; the service finds 4711 in its list, and takes nothing, green. At “key” the word “number” on both requests turns into “key”. At “new number” a small red strip: with a new number at each try, €48 and €48. At “did not send” the red words: the shop sent no key.",
     "How can the shop repair this? Version one point five does not know what the old one did.",
     "But the payment service was there both times. It can know it, if each request brings a number.",
     "The first request says: forty-eight euros, and the number forty-seven eleven for this payment.",
     "The service takes the money, and writes the number into a list.",
     "The second request brings the same number. It is in the list, so the service takes no money.",
     "Such a number is called a key. Be careful: this key opens nothing, and it is no secret.",
     "It must be the same at each try. With a new number each time, the service takes money again.",
     "The shop did not send such a key. This is the fault to repair.",
     more={2: .5, 4: .5, 5: .7, 6: .6, 8: .4})

step("Who else paid two times?",
     "Kibana again, now with one query in four lines: FROM tickets-logs-* | WHERE event == \"payment taken\" | STATS payments = COUNT(*) BY order | WHERE payments > 1. Each line lights up at its word, and beside it the data get smaller: all lines, the payments, a table with one row for each order (4710 1, 4711 2, 4712 2, 4713 2, 4714 1), then only the three rows with 2. The three rows stay, red, with 4712 and 4713 marked at “two more”.",
     "Carl wrote to the shop. But who else paid two times, and did not see it?",
     "For this, Max uses the second language of Kibana, ES QL. It works line by line, like a pipe.",
     "Take all lines. Keep the payments. Count them for each order. Keep the orders with more than one.",
     "The answer has three orders: the one of Carl, and two more.",
     "On a real evening, these two customers get their money back before they write a letter.",
     more={2: .4, 3: 1.0, 4: .6})

step("The full way of a line",
     "One drawing from the left to the right, three fields with a title: write, collect, search. In “write”: the ticket app and Docker. In “collect”: Fluent Bit with input, filter, output. In “search”: Elasticsearch, its index for each day, Kibana. The line of order 4711 goes the full way as a card. At “container” the app goes away and a new one comes; nothing else changes.",
     "This is the full way of one line.",
     "The shop writes it as JSON, and Docker takes it.",
     "Fluent Bit collects it, makes its fields and sends it on.",
     "Elasticsearch keeps it in the index of the day, and Kibana shows it to Max.",
     "A container comes, and a container goes. The line stays.",
     more={5: .5})

step("When do you need this?",
     "Two cases from top to bottom, each with its answer at the right. First: one rack, one container, “few new versions” and beside it a journal of the server with the line “logging driver: journald”, green. Then “the disk has a limit” small. Second: many racks with many containers, and one store beside them, green. At “memory” two bars: Elasticsearch about 1 GB, Kibana about 1 GB (measured in this lab). At the end a small shelf with labels: “Loki”.",
     "Do you always need such a store? No.",
     "With one server and few new versions, let Docker write to the journal of the server.",
     "Then the lines stay when the container goes, and you need no new program.",
     "With many servers, or many versions in a day, you need one store for all logs.",
     "It has a price. In this small test, Elasticsearch and Kibana need about two gigabytes of memory.",
     "Loki is a smaller store. It sorts the lines by labels, and it makes no list of all words.",
     more={3: .5, 5: .5})

step("Dos and don’ts",
     "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason, each at its sentence.",
     "Some rules help you with each log.",
     "Give each value a name, because a program cannot guess it.",
     "Write the order number into each line, because one search then finds the full story.",
     "Send each line at once, because the container can go away at any moment.",
     "Do not write a password or a card number, because each copy keeps it.",
     "Do not trust a zero, because the word in the store can be a different one.",
     "Do not open the store to the internet with no password. Then anybody can read and delete lines.",
     more={4: .5})

step("Carl again, and your turn",
     "Carl in his armchair. His account shows a third row at “back”: “Train Tickets  +€48.00”, green. Then the diary of the opening, small and complete, with the two marked lines and green edges. Below it two steps for the viewer: “1. Find the time of your last new version” and “2. Ask for one line from before it”.",
     "Look at that evening one more time, now with one store for all logs.",
     "The new version comes, and the old container goes away. Its lines are already in the store.",
     "Max finds the two payments of Carl, and the reason. Then he adds the key to the shop.",
     "Carl gets his forty-eight euros back, and the two others get their money too.",
     "The log goes away with its container, so send each line to one store at once.",
     "Now it is your turn. Ask for one line of your app from before your last new version.",
     "If you cannot get it, you know what is missing.",
     more={5: .6})

for s in S: s.pop("say_note", None)
D = {
    "slug": "d55-concept", "lesson": "d55", "title": "All logs in one place",
    "claim": "The log goes away with its container, so send each line to one store at once.",
    "idea": "Carl paid two times for one train ticket, and the log that knows the reason was deleted with the old container. A ship that sends each line of its log book to the harbour shows the cure one time, in steps 5 and 6. After that, the story is only the work of Max: he sends the lines of his ticket shop to Elasticsearch, plays the evening of Carl again, and finds the two payments of order 4711, the line that is missing, and the other customers who paid two times.",
    "map": [["The container", "The ship"], ["Its log", "The log book on the ship"], ["Fluent Bit", "The radio operator, who sends each new line"],
            ["Elasticsearch", "The archive in the harbour, with an index of all words"], ["Kibana", "The desk where you ask the archive"]],
    "limits": ["A ship sinks by accident. A container is deleted on purpose, with each new version. Step 6 says this.",
               "Carl, his bank account, the 26 December and the amounts are examples. The payment service of the lab is a text file, and no real money moves.",
               "The film shows the evening of Carl again on a test system. The lines of the real evening are lost, and no store brings them back. The twenty seconds for a ticket are made long for the test.",
               "Each terminal line and each row of Kibana comes from a real run (redo/brief/runs/d55). The long number of the container is cut after 12 characters.",
               "“At once” means that Fluent Bit sends the new lines each second. A search finds them some seconds later. A line can still get lost when Fluent Bit stops at the wrong moment. The page shows this with a test."],
    "poster": "1.96", "fine": ["morning", "evening", "nothing", "missing", "during"],
    "say": {"JSON": "jay-son", "KQL": "K Q L", "ES QL": "E S Q L", "curl": "curl", "tickets-old": "tickets old", "tickets-logs": "tickets logs", "docker rm": "docker R M", "docker compose ps": "docker compose P S", "kubectl": "cube control"},
    "view": {"open": [1], "analogy": [5, 6], "back": [9], "job": [16, 21], "where": [2, 3, 4, 12, 18], "when": [23], "dos": [24],
             "hard": {"the log is a part of the container": [2, 3, 4], "a line that a program can read": [7, 9], "an index of words": [10, 14], "document and index": [11], "text and keyword": [15], "why the shop paid two times": [16, 17, 19], "a key is only a number for one payment": [20], "one question for all orders": [21]}},
    "steps": S}
F.mkdir(exist_ok=True, parents=True)
(F / "story.json").write_text(json.dumps(D, ensure_ascii=False, indent=1) + "\n")
(F / "commands.txt").write_text(r"""docker build -q -t tickets:1.4 .

docker run -d --name tickets-old \
    -p 8000:8000 tickets:1.4

curl -d amount=48 localhost:8000/orders/4709

docker logs tickets-old

docker stop tickets-old

docker rm tickets-old

kubectl logs deploy/tickets --previous

kubectl logs tickets-b5cd6fc5b-n56l9

docker compose up -d --build

docker compose ps

curl -d amount=48 localhost:8000/orders/4710

curl 'localhost:9200/tickets-logs-*/_search?q=order:4710' \
    | jq '.hits.hits[0]._source'

curl 'localhost:9200/tickets-logs-*/_count?q=message:payments' \
    | jq .count

curl -H 'Content-Type: application/json' \
    localhost:9200/_analyze \
    -d '{"text": "Payment for order 4710 is done"}' \
    | jq -r '.tokens[].token'

curl 'localhost:9200/tickets-logs-*/_count?q=message:payment' \
    | jq .count

curl 'localhost:9200/tickets-logs-*/_count?q=event:payment' \
    | jq .count

curl 'localhost:9200/tickets-logs-*/_count?q=event.keyword:payment' \
    | jq .count

curl -d amount=48 localhost:8000/orders/4711

curl -d amount=31.50 localhost:8000/orders/4712

curl -d amount=96 localhost:8000/orders/4713

VERSION=1.5 docker compose up -d --build app

docker compose logs app
""")
print(len(S), "steps", sum(len(l.split()) for s in S for l in s["lines"]), "words")
