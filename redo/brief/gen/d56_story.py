"""The film of d56, "Collect the logs of a whole cluster". Run: python3 redo/brief/gen/d56_story.py   (writes story.json and commands.txt in videos/story/d56)
Each output of a terminal comes from redo/brief/runs/d56 (boxes-film.log, film2.log, film3.log, norule.log, extra.log, lost.log). The runs were on 28 December; the film writes 15 May for this day, and moves all other days in the same way."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d56"
S = []


def step(title, picture, *lines, more=None, **k):
    s = {"title": title, **k, "picture": picture, "lines": list(lines)}
    if more: s["more"] = {str(a): b for a, b in more.items()}
    S.append(s)


step("The logs stop on the ninth",
     "Ines at the window of a train, with a phone (cu3-train). The large phone shows her ticket: “Train Tickets”, “15 May”, “Seat 12A”. At “another” a second ticket comes beside it, “Seat 12A” too, both numbers red. At “fourteenth” a small line under each one: “bought on 14 May”. Signs: Expected “Lines of May 14” (green, at “log”), Wrong “Last line: May 9” (red, at “ninth”). "
     "Behind the scene, at “disk”: a rain barrel under a pipe, straight and large. A mark at the side says “95 %”. The barrel is full to the mark, and its lid is closed. The new water runs down at the outside into the ground: red. Five small drops with the days 10, 11, 12, 13, 14 lie on the ground at “five”. At the title the same barrel: an open tap at the bottom, the oldest water goes out, the level stays under the mark, and the new water goes in. Tap and level are green.",
     "Ines sits on the train, and another passenger has a ticket for the same seat: twelve A.",
     "Both bought it yesterday, on the fourteenth of May.",
     "Your team opens the log, the lines in which the shop writes what it does, and looks for this day.",
     "But the last line is from the ninth. That day, the disk of the log store was nearly full.",
     "So the store refused each new line. The shop sold tickets as always, and nobody saw it.",
     "Five full days of logs do not exist.",
     "The cure is an end date: old lines go away in time, and new lines always find a place.",
     "In this video, you collect the logs of many computers, and let old lines go in time.",
     more={4: .5, 6: .6},
     open={"problem": "The disk of the log store was nearly full on the ninth, so it refused each new line, and nobody saw it.",
           "topic": "Collect the logs of a whole cluster, and give old lines an end date",
           "promise": "You collect the logs of each computer with Fluent Bit, and old lines go away before the disk is full."})

step("How full is the disk?",
     "Max at the left with his laptop. In the middle the programs of the shop as three small containers; each one writes lines at “line”. The lines go into one store at the right, with the known sign of Elasticsearch at its name. In the store a disk. Then the terminal: curl with _cat/allocation and grep, output “store 95”. At “ninety-five” the disk fills to 95 % and the number turns red.",
     "Max works on this shop, Train Tickets. Its programs write one line for each event.",
     "All these lines go to one place, so that one search finds them.",
     "This place is Elasticsearch: a program that keeps lines on its disk and searches in them.",
     "With curl, Max sends it a question from his terminal: how full is your disk?",
     "The answer is ninety-five percent. Of one hundred places, only five are free.",
     more={3: .5, 5: .6})

step("The store says no",
     "The terminal: the second curl, one line {“event”: “test”} to the index of the ninth. The line flies to the store. Of the answer, first only 429, large. At “two hundred” a small row: “200 good”, “429 refused”. At “reason” the text “disk usage exceeded flood-stage watermark” comes under it, and the line stops at a closed lid (red cross). At “old line” a question goes to the store, and a line of May 3 comes back (green tick).",
     "Does the store still take a new line? Max sends one, only as a test.",
     "Each answer of such a store begins with a number, the status code. Two hundred is good.",
     "He gets four twenty-nine: I do not take it. The text behind it gives the reason: the disk.",
     "But when he asks for an old line, it comes at once.",
     "So the team searched as always, and saw no fault.",
     "Two questions are open. How do the lines come here, and why did nobody make space?",
     more={3: .6, 5: .5})

step("A letter box in each street",
     "Soft 3D: a small town with three streets, and a letter box in each one. People put letters into the boxes. In each street one post worker with a bag stands at the box and empties it. All three go to one sorting centre in the middle at “sorting”. At “stamp” a stamp comes down on one letter, large: “street 2, box 2”.",
     "Think of a town. A letter box stands in each street, and people put their letters in it.",
     "Each street has its own post worker. This worker empties the box, and does it again and again.",
     "All letters go to one sorting centre, and there you find each of them.",
     "Before a letter leaves, it gets a stamp. The stamp says where it comes from.",
     more={2: .5, 4: .5}, beat="MAP", shows="Town")

step("The town and the computers",
     "The same picture. The names come on the parts, each at its word: street = one computer, letter box = a folder on it, letters = log lines, post worker = Fluent Bit, sorting centre = Elasticsearch. At “wrong”: the worker of the post goes home in the evening; beside it Fluent Bit with a bookmark in a long paper.",
     "In the shop, a street is one computer, because the programs run on more than one.",
     "The letter box is a folder on this computer, and the letters are the log lines.",
     "The post worker is Fluent Bit, a small program that collects lines and sends them on.",
     "The sorting centre is Elasticsearch.",
     "In one thing, the picture is wrong. A post worker comes a few times each day.",
     "Fluent Bit reads all the time, and it remembers the last line that it read.",
     more={4: .5})

step("Many computers work as one",
     "The big picture for the camera, flat. First one rack with the shop; it goes out (red), and the shop is away. Then three racks in one frame, with the known sign of Kubernetes at its name; the word “node” comes on each rack, “cluster” on the frame. Names under the racks: control-plane, worker, worker2. Then two Pods (known sign) with the shop: one on worker, one on worker2. At “laptop” the frame gets smaller and stands in the laptop of Max: “for practice”.",
     "Why more than one computer? When one stops, the shop must run on.",
     "So Kubernetes manages a group of computers: a cluster. Each computer in it is a node.",
     "The shop runs in a Pod, the small house around a container.",
     "Two Pods have the same program. Kubernetes puts one on this node, and one on that node.",
     "To see each part, Max makes a small cluster on his laptop, only for practice. It has three nodes.",
     more={2: .5, 4: .5})

step("Where does a line go first?",
     "The camera goes into the node “worker”. In the Pod the program writes a line, at “writes”: “app started”. The line falls out of the container. At “keeps” it falls into a file on the disk of the node. The terminal: docker exec train-tickets-worker ls /var/log/containers, four names, each cut with “...”. A small note at “container”: “practice: a node is a container”. At “one file” the last name lights up.",
     "The program writes the line “app started”. It does not know Elasticsearch, and it sends nothing.",
     "Somebody must keep the line. The node does it: it writes the line into a file on its disk.",
     "Max looks at these files. In his practice cluster, each node is a container on the laptop.",
     "So he uses docker exec, which runs a command in a container, and lists the folder.",
     "Each container on this node has one file here. The last one is the file of the shop.",
     more={2: .6, 5: .5})

step("The name of the file helps",
     "The name of the last file, large, over the full width: tickets-7d79b7bf-qjlsq_default_shop-....log. It is taken apart at its words: Pod “tickets-7d79b7bf-qjlsq”, namespace “default”, container “shop”. At “namespace” a small folder with the name “default”, beside it a second one “logging”. At “later” the three parts get a light frame and a small stamp.",
     "Look at the long name of this file. It has three parts, with a line between them.",
     "First comes the name of the Pod.",
     "Then comes the namespace. This is a folder for names in the cluster, and this one is default.",
     "The third part is the container: shop. Behind it comes only its ID, a long number.",
     "So the name of the file says who wrote the lines in it. We need this later.",
     more={3: .5, 5: .5})

step("The node throws lines away",
     "A small example, large in the middle: a file with room for three lines. Lines 1, 2, 3 fall in; it is full. At “new file” a second file comes, lines 4, 5, 6. At “seventh” a third file comes, and the first one with 1, 2, 3 falls out: red at “gone”. Title of the example “2 files with 3 lines”. Then at “rotation” the name. At “five” the real numbers: five files, “10 MB each”. At “fifty” beside them “5 x 10 = 50 MB for each container”; it goes away at “leave”.",
     "A disk has an end, so a file cannot grow for ever. What does the node do?",
     "Take a small example: a file has a place for three lines, and the node keeps two files.",
     "Lines one, two and three go into the first file. Then the node begins a new file.",
     "With line seven, it begins again. Now it has too many files, and the first one is deleted.",
     "Lines one, two and three are gone. This change of files is called log rotation.",
     "A real node normally keeps five files for each container, with ten megabytes in each.",
     "Why not more? Many containers share this disk, and each one takes these fifty megabytes.",
     "So a line can stay here only for some time. It must leave the node before its file goes.",
     more={4: .6, 5: .6, 7: .5, 8: .4})

step("One collector on each node",
     "The three nodes of the big picture, each with its folder. At “three copies” three Fluent Bits (known sign) come: two on worker, one on worker2, none on control-plane; its folder is red at “nobody”. The label “Deployment: 3 copies”. Then they go, and at “each node” one comes into each node, one after the other, green. At the name the label “DaemonSet”. At “new node” a fourth rack comes in from the right, and half a second later its Fluent Bit stands in it.",
     "Fluent Bit must read these files. It can read only the disk of its own node.",
     "What if Max starts three copies with a Deployment, the rule for a number of Pods?",
     "Then two copies can stand on one node, and another node has none. Nobody reads its folder.",
     "So he needs another rule: not three, but one on each node.",
     "Kubernetes has this rule. Its name is DaemonSet.",
     "A daemon is a helper that works in the background, and the set is all of them together.",
     "When a new node comes to the cluster, it gets its helper by itself.",
     more={3: .6, 5: .6})

step("Max installs the collector",
     "At the left the editor with fluent-bit-values.yaml, only these lines: inputs: - name: tail / path: /var/log/containers/*.log / filters: - name: kubernetes / outputs: - name: es / host: elasticsearch. The three groups get a mark at their words: “read”, “change”, “send”. At “Helm” its known sign, with a parcel “chart”. Then the terminal, large. typed: helm upgrade --install fluent-bit fluent/fluent-bit -n logging -f fluent-bit-values.yaml. Output, three lines: NAME: fluent-bit / NAMESPACE: logging / STATUS: deployed.",
     "The collector needs some files: the rule for each node, its rights, and its settings.",
     "Other people wrote them already. Helm installs such a parcel of files, a chart.",
     "Max writes only his own settings: read this folder, change the lines, and send them to the store.",
     "The command is helm upgrade with the option install: the first time it installs, later it updates.",
     "The option n gives the namespace, here with the name logging. The option f gives his file.",
     "After some seconds, Helm says: deployed.",
     more={3: .6})

step("Is there one on each node?",
     "The terminal: kubectl -n logging get pods -o wide, only the columns NAME, STATUS and NODE, four rows: elasticsearch-..., fluent-bit-... three times. Beside it the three nodes. At “three” each row of Fluent Bit gets a line to its node, one after the other: train-tickets-control-plane, train-tickets-worker, train-tickets-worker2, green.",
     "Max does not believe the word deployed. He looks.",
     "He asks for the Pods in this namespace. The option wide also shows the node of each one.",
     "Three rows have the name Fluent Bit, and behind each one stands another node.",
     "So each folder has its reader now.",
     more={3: .6})

step("The node that refuses Pods",
     "The node control-plane large, with the brain of the cluster in it: a list “which Pod runs where”. At “busy” a loud Pod comes in, and the brain gets slow (red). At “sign” a no-entry sign comes at its door, with the name “taint”. A Pod of the shop comes and goes away. Then Fluent Bit comes with a permit in its hand, “toleration”, and goes in (green). At “without” the count: “2 collectors, 3 nodes”, red.",
     "One of the three nodes is special: the control plane. It decides which Pod runs where.",
     "If other programs make it busy, all nodes wait for it. So it refuses normal Pods.",
     "It has a sign at its door, and this sign is called a taint.",
     "But it writes logs too. So the collector needs a permit for this door: a toleration.",
     "It stands in the settings of Max.",
     "He takes it away as a test. Then only two collectors run, and no error comes.",
     more={3: .5, 4: .5, 6: .6})

step("Which Pod wrote this line?",
     "The terminal: curl -d seat=12A localhost:8000/orders/4820, “order 4820: seat 12A is yours”. At the right the line that comes out, a card with three fields: event “seat sold”, order “4820”, seat “12A”. The two Pods stand behind it with the same program. At “which” a red question mark on an empty place of the card: “from: ?”.",
     "Now all lines come to the store. Max buys a ticket: order forty-eight twenty, for seat twelve A.",
     "The shop writes one line. It has three values, and each value has a name: this is a field.",
     "The event is seat sold, and then come the order and the seat.",
     "But two Pods run the same program. Which one sold the seat?",
     "The line does not say it. The Pod does not think of it, because it knows only itself.",
     more={4: .6})

step("The stamp on the line",
     "The card of the last step at the left, the long name of the file above it (from step 8). At “adds” the Pod and the namespace come down from the name; the node comes from the rack on which this Fluent Bit stands. They become new fields on the card, green: pod_name “tickets-7d79b7bf-qjlsq”, namespace_name “default”, host “train-tickets-worker”. At “filter” the station in the middle of Fluent Bit lights up: read, change, send. Its name comes: “Kubernetes filter”.",
     "Who knows the answer? The name of the file knows it, and Fluent Bit reads this file.",
     "So before it sends the line, Fluent Bit adds fields: the Pod, the namespace, and also the node.",
     "This is the stamp of the post worker.",
     "A part that changes lines on their way is a filter. This one is the Kubernetes filter.",
     "Now each line in the store says where it comes from.",
     "Later, this stamp shows why two people have the same seat.",
     more={2: .6, 4: .5})

step("One error, eight pieces",
     "The terminal: curl -d seat=99Z localhost:8000/orders/4830, “order 4830: error”. Then at the left the traceback of Python, the eight real lines (notes), the last one “KeyError: 99”. At “each line” each line flies as a card of its own into the store: eight red cards, mixed with grey cards of other Pods. At “last” only the card with KeyError lights up, and the card with the line of code lies far away.",
     "Max buys seat ninety-nine Z. This row does not exist, so the program has an error.",
     "Python writes a traceback for it: the lines of code that led to the error, and then its name.",
     "These are eight lines. A person sees one error.",
     "But Fluent Bit takes each line as one event. So the store gets eight pieces.",
     "Max searches for the error, and finds only the last piece. The line of code is in another one.",
     more={3: .4, 4: .6})

step("Where does an event begin?",
     "The same eight lines at the left, under them one JSON line of the shop that begins with {. At “first letters” the first letters of the lines get a mark: “Traceback” and “{” blue, the seven lines between them grey. A brace holds the grey lines to the line above them. At “rule” the name “multiline”. Then the eight lines slide together into one card (green) and go into the store, count 1.",
     "How can a program know which lines belong together? Look at the first letters.",
     "A normal line of the shop begins with a brace. An error begins with the word traceback.",
     "The other seven lines begin with neither. So they belong to the line above them.",
     "Max writes this down as a rule for Fluent Bit. The name of this is multiline.",
     "He buys the wrong seat one more time. Now the store has one event, with all eight lines.",
     "Each program writes its errors in its own form. So test the rule with a real error of yours.",
     more={3: .5, 5: .6})

step("One drawer for each day",
     "The store as a cupboard with drawers, one for each day: k8s-logs-2026.05.05 up to k8s-logs-2026.05.15. The line of order 4820 goes into the drawer of the fifteenth. At the name the word “index” comes on a drawer. At “one box” a small picture at the side: one large box, single cards out of it, one after the other; the box keeps its size (red). At “one piece” the drawer of the fifth goes out as a whole (green), its place is free.",
     "Now the second question: why was the disk full? Look at how the store keeps the lines.",
     "It has a drawer for each day, and the day stands in its name. Such a drawer is an index.",
     "The line of today goes into the last index. K8s means Kubernetes: K, eight letters, and s.",
     "Why not one large box for all days? Because one day the old lines must go.",
     "Out of one box, the store must take line after line, and this is slow.",
     "But a drawer goes away as one piece, and its space on the disk is free.",
     more={2: .5, 6: .5})

step("When is the disk full?",
     "The disk as an upright glass. At “three hundred twenty” the size “320 MB”. For each day one layer of “27 MB” falls in, with its date: 1, 2, 3 ... The counter goes with it: 27, 54, 81. At “eleven” eleven layers, 297 MB; at “twelve” the next layer does not fit under the mark (red). At “nothing” all layers are still there, also the oldest.",
     "The practice store has a very small disk, so that Max can fill it: three hundred twenty megabytes.",
     "One day of lines needs twenty-seven. Two days need fifty-four, and so on.",
     "After eleven days, nearly all of it is used. On day twelve, the lines have no place.",
     "Nobody made a mistake on day twelve. It is only the day when the sum is too large.",
     "The store does not delete old lines by itself, because it does not know which ones you need.",
     more={3: .6, 5: .5})

step("Why it closes before the end",
     "The glass again. First without a mark: the level goes to 100 %, and the sign of Elasticsearch turns grey: “error 503” (red). At “before” the level goes back, and a red mark comes at 95 % with the name “watermark”. The level climbs to it, and a lid closes. Three small signs at their words: new line (red cross), search (green tick), delete an index (green tick). At “flood stage” this name stands at the mark. At “ninety-nine” and “eighty” the three signs go, and one card for each question comes: “Why not 99 %?”, “Why not 80 %?”.",
     "What if the store uses the disk up to the last place?",
     "Max tried it in practice. The store writes its own notes here too. With no place, it cannot work.",
     "So it must close before the end, while some space is free.",
     "So it has a mark, like a line on a glass: a watermark. This one is at ninety-five percent.",
     "Over this mark, it takes no new line. This is the four twenty-nine from the start.",
     "A search still works, and you can still delete a day. The name of this last mark is flood stage.",
     "Why not ninety-nine? The store looks at its disk every thirty seconds, and lines come in between.",
     "Why not eighty? Then one fifth of the disk stays empty for ever.",
     more={2: .6, 4: .5, 5: .5, 7: .6})

step("The same fault in the test",
     "The terminal: python3 fill.py, the last three lines of its output (“k8s-logs-2026.05.13  disk 78 percent”, “k8s-logs-2026.05.14  disk 87 percent”, “k8s-logs-2026.05.15  disk 95 percent”). Beside it the drawers of the days fill one after the other, and the glass climbs with them to 95. Then the curl with one line, of the answer: 429. Red cross on the closed lid.",
     "Max wants to see this fault in his practice store, and not in the store of the shop.",
     "A small script writes ten old days and the day of today, up to ninety-five percent.",
     "Then he sends one line, and gets four twenty-nine, the same answer as from the store of the shop.",
     "Now he can try the cure, and nobody loses a log.",
     more={2: .5, 3: .5})

step("Where do the new lines wait?",
     "The way of a line from the left to the right: container, file on the node, Fluent Bit, closed store. A card goes from Fluent Bit to the store, comes back with “429”, a small clock, goes again. At “memory” Fluent Bit has a tray with three places: cards 1, 2, 3 lie in it, full. At “stops” it stops its reading, and cards 4, 5, 6 stay in the file on the node. At “opens” the lid opens, and all cards go in their order into the store (green).",
     "The shop still sells tickets, and it still writes lines. Where do they go?",
     "Fluent Bit sends a line, and the store says no. So it waits some seconds, and tries again.",
     "New lines wait in its memory. But this memory has an end too.",
     "Say it has a place for three lines. When it is full, Fluent Bit reads no more.",
     "Line four stays in the file on the node, and waits there.",
     "When the store opens again soon, all lines come, only later.",
     more={2: .5, 4: .5, 6: .5})

step("Which lines are lost?",
     "The two files of step 9 on the node, with room for three lines each. Fluent Bit still stands before line 4. New lines come; the file with 4, 5, 6 falls out: red at “deletes”. Then the test: at the left a quiet Pod, “300 lines”, bar full, green. At the right a loud Pod, “60,000 lines”, bar 15,066 at “most”, the rest red. A small line: “store closed for 75 seconds”.",
     "But the node changes its files, and the oldest one goes away.",
     "The node does not ask if Fluent Bit read it. So a line that waits too long is deleted.",
     "Max tests it. He closes the store for a little more than a minute, and two Pods write.",
     "A quiet Pod writes three hundred lines, and all of them come later.",
     "A loud Pod writes sixty thousand. Most of them never come.",
     "The store of the shop was closed for days. So the lines of these days are lost.",
     more={2: .6, 5: .6})

step("Max opens the store again",
     "The terminal. typed: curl -s -X DELETE localhost:9200/k8s-logs-2026.05.05, output {“acknowledged”:true}. The drawer of the fifth goes away as one piece, and the glass falls from 95 to 86 percent. At “second mark” a sand mark at 90 %. At “itself” the lid opens alone (green), after a small clock. Then the waiting cards of Fluent Bit go into the drawer of the fifteenth: orders 4840, 4841, 4842, green.",
     "How does he open the store? He makes space, and deletes the oldest day, the fifth of May.",
     "This is final. So he reads the name two times before he sends the command.",
     "The disk falls to eighty-six percent.",
     "The store has a second mark, at ninety. Under it, the store opens by itself after some seconds.",
     "Why not at ninety-four? Because the next lines close it again at once.",
     "Now the orders that waited come in. But in some days, the disk is full again.",
     more={3: .4, 4: .6, 6: .5})

step("A rule with an age",
     "Ten drawers, 05.06 to 05.15, each with its age under it: 9 days, 8 days, ... today. A tired Max with a calendar at “each day” (red: “forgot it”). At “write” the editor with seven-days.json, complete (seven lines); “min_age”: “7d” gets a mark at “age”, “delete” at “action”. At the name the word “lifecycle”. Then the terminal: curl -X PUT localhost:9200/_ilm/policy/seven-days ... -d @seven-days.json, {“acknowledged”:true}. At “people” a green brace under the drawers from the ninth to today; at “eleven” in its place “Today and 10 days: 11 x 27 = 297 of 320 MB”, red.",
     "Must a person delete a day each morning? A person is ill, or forgets it.",
     "The store knows the age of each drawer. So it can do the job, when it has a rule.",
     "The rule needs one age and one action. After seven days: delete the index.",
     "From its first line to its end, an index has a life. So this rule is called a lifecycle.",
     "Max writes it into a file, and sends it to the store under the name seven-days.",
     "Why seven? His team says: people report a wrong ticket in the first days after the sale.",
     "Why not ten? Ten days and today are eleven, and eleven days nearly fill this disk.",
     more={3: .6, 4: .5, 6: .4, 7: .5})

step("Each new drawer gets the rule",
     "The drawers with no mark; the rule stands beside them as a card, and no line goes to a drawer (at “no drawer”). Then tomorrow's drawer comes in from the right, empty: k8s-logs-2026.05.16. At “stencil” a stencil with two windows lies over it: “rule: seven-days” and “order: keyword”. When it lifts, both are printed on the drawer (green). At “star” the name k8s-logs-* stands on the stencil. Then the terminal: curl -X PUT localhost:9200/_index_template/k8s-logs ... -d @template.json, {“acknowledged”:true}.",
     "The rule is there, but nothing happens. No drawer knows that the rule is for it.",
     "And tomorrow, the store makes a new drawer, while Max sleeps.",
     "So he gives the store a stencil. It prints the same things on each new drawer.",
     "One is the rule. The other is the kind of a field: the order is a keyword, in one piece.",
     "On the stencil stands a name with a star: k8s-logs, and then any day.",
     "This is an index template. The store uses it when it makes an index with such a name.",
     more={3: .6, 6: .5})

step("And the old drawers?",
     "The drawers from the sixth to the fifteenth. The stencil stands at the right and touches only the new one. At “by hand” the terminal: curl -X PUT 'localhost:9200/k8s-logs-*/_settings' ... -d @old-indices.json, {“acknowledged”:true}; the rule is printed on each old drawer, one after the other. Then the drawers of the sixth, the seventh and the eighth go away by themselves; the glass falls from 86 to 61 percent (green).",
     "Max looks again. The drawers from last week are there, and the disk is at eighty-six percent.",
     "Why? A stencil works only at the moment when a drawer is made. These are older.",
     "So he gives them the rule one time by hand, with one command for all of them.",
     "Some seconds later, the sixth, the seventh and the eighth of May go away.",
     "He deleted nothing himself, and the disk is at sixty-one percent.",
     more={2: .6, 5: .6})

step("Why was the seat sold two times?",
     "The terminal: the loop with three calls, its three answers (“order 4821: seat 12A is yours”, “order 4822: seat 12A is not free”, “order 4823: seat 12A is not free”); the first one red. Then the search for the sales of seat 12A, two rows: event, order, name of the Pod: seat sold  4821  tickets-7d79b7bf-np62w, seat sold  4820  tickets-7d79b7bf-qjlsq. At “two Pods” the ends of the two names are marked red. "
     "Below it the two Pods, each with a list of its own at “own list”: at the left “12A: 4820”, at the right “12A: 4821”. At “one list” one list in a database between the two, green.",
     "The store takes lines again. So Max can look for the double seat, here in his test.",
     "Order forty-eight twenty has seat twelve A. He tries to buy the same seat three more times.",
     "The first time, the shop sells the seat again. The next two times, it says no.",
     "He asks the store for all sales of this seat. Two lines come, and the stamps show two Pods.",
     "Each Pod keeps its own list of sold seats. So one does not know what the other one sold.",
     "The repair is one list for both, in a database. Without the stamp, nobody sees this.",
     more={3: .6, 4: .7, 5: .5})

step("The full way of a line",
     "The map, one drawing from the left to the right, three fields with a title: write, collect, keep. In “write”: the Pod and the log file on the node. In “collect”: Fluent Bit on each node, with multiline and the Kubernetes filter. In “keep”: Elasticsearch with an index for each day, the index template and the lifecycle. The line of order 4820 goes the full way as a card. At “eighty” a bell at the disk of the store with “80 %”; at “busy” the layers of the glass get thicker. At “normal” and “eighty” two small cards: “A normal week, 61 %: no alarm” and “From 80 to 95 %: one more day fits”.",
     "This is the full way of a line, in three parts: write, collect, keep.",
     "A Pod writes it, and it stands in a file on the node.",
     "Fluent Bit takes it, puts the pieces of an error together, and adds the stamp.",
     "The store puts it into the drawer of its day, and after seven days this drawer goes away.",
     "One thing more. In a busy week, each day needs more space, and seven days can be too many.",
     "So an alarm calls a person at eighty percent, before the store closes.",
     "Why eighty? A normal week stays under it, so the alarm does not ring for nothing.",
     "And from eighty to ninety-five, one more day of lines still has a place.",
     more={4: .4, 5: .4, 6: .4, 8: .4})

step("When do you need this?",
     "Three cases from top to bottom, each with its answer at the right, each at its sentence. One server: “the journal of the server”. A small cluster: “the log service of the cloud, or Loki with seven days”. Many teams that search for words and numbers in all lines: Elasticsearch with its known sign. At “memory” a bar for the small test: about 2.7 GB for the full lab, of it about 1.4 GB for Elasticsearch.",
     "Do you always need all of this? No.",
     "With one server, its own log is enough: the journal. All lines are in one place already.",
     "For a small cluster, use the log service of your cloud, or Loki, a store that needs less memory.",
     "Take Elasticsearch when many people search for words and numbers in all lines.",
     "Then plan its disk, its memory, and a person who looks after it.",
     "But each store needs an end date for old lines, because each disk has an end.",
     more={4: .4})

step("Dos and don’ts",
     "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason, each at its sentence.",
     "Some rules help with each log store.",
     "Set the end date on the first day, because you do not choose the day when the disk is full.",
     "Make an alarm for no new line, because the shop does not feel this fault.",
     "Test with a real error, because half of an error helps nobody.",
     "Do not raise the last mark of the disk. You get some hours, and no more space.",
     "Do not delete files of the store by hand, because this breaks its data. Delete a full day.",
     "Do not keep all lines for ever, because old lines take the place of new ones.")

step("The fourteenth is there",
     "The barrel of the opening, small, with its open tap, green. Beside it seven drawers, from the ninth to the fifteenth, the fourteenth marked in green at “fourteenth”. Then Ines in the train with a new seat: “Seat 14C”, green, at “new seat”. Below it two steps for the viewer: “1. The oldest line: is there an end date?” and “2. The newest line: does it still store?”.",
     "Now look at the ninth of May again, with an end date.",
     "The oldest day goes away in time, the disk has space, and the store takes each new line.",
     "So the lines of the fourteenth are there. The team sees the reason, and Ines gets a new seat.",
     "A log store without an end date fills its disk, and then it refuses the new lines.",
     "Now it is your turn. Ask your log store for its oldest line and for its newest line.",
     "The oldest one shows if you have an end date. The newest one shows if the store still works.",
     more={3: .6, 4: .5})

D = {
    "slug": "d56-concept", "lesson": "d56", "title": "Collect the logs of a whole cluster",
    "claim": "A log store without an end date for old lines fills its disk, and then it refuses the new ones.",
    "idea": "Two passengers have the same seat, and the lines of the day of the sale do not exist: the disk of the log store was full on the ninth of May. A town with a letter box and a post worker in each street shows the collector one time, in steps 4 and 5. After that, the story is only the work of Max: he collects the lines of three nodes with Fluent Bit, fills the disk of a small test store, sees the same error, opens the store again, and gives each index an end date.",
    "map": [["A node", "A street"], ["The folder with the log files", "The letter box in this street"], ["Fluent Bit on each node", "The post worker of this street"],
            ["The names of Pod, namespace and node on each line", "The stamp on the letter"], ["Elasticsearch", "The sorting centre"]],
    "limits": ["A post worker comes some times each day and keeps nothing. Fluent Bit reads all the time and remembers its last line. Step 5 says this.",
               "Ines, the train and the days in May are examples. The runs were on 28 December 2026. The film writes 15 May for this day and moves each other day in the same way; nothing else in the output is changed.",
               "The film shows the work on a small test cluster (kind, three nodes) with a disk of 320 MB. The store of the shop is a story. Its answer at 95 percent is the answer of the test store. In the film, both stores have the address localhost:9200, and the title of the terminal says which one it is.",
               "The 95 percent is the default for normal disks. On a disk of more than two terabytes, the store closes when less than 100 GB are free.",
               "After the ninth, a new index for the next day finds no place on the full disk. The error is then 503, not 429. The page shows this.",
               "The numbers of the lost lines come from a test with small log files on the node (two of 1 MB). A node with normal settings keeps five files of 10 MB for each container, so it can wait longer.",
               "The team can also find the double seat in its database. The log is necessary for the reason. The rule after seven days also deletes the fourteenth, so the search must come in time."],
    "poster": "1.96", "fine": ["logging", "nothing", "morning", "evening", "missing", "during", "sorting"],
    "say": {"helm upgrade": "helm upgrade", "k8s-logs": "K eight S logs", "K8s": "K eight S", "fluent-bit": "fluent bit", "seven-days": "seven days", "curl": "curl", "DaemonSet": "daemon set", "kubectl": "cube control"},
    "view": {"open": [1], "analogy": [4, 5], "back": [15], "job": [21, 28], "where": [2, 7, 11, 12], "when": [30], "dos": [31],
             "hard": {"where the log of a container is": [7, 8], "files that change": [9], "one collector on each node": [10, 12, 13], "who wrote the line": [14, 15], "one error in one piece": [16, 17], "a day as one piece": [18], "the sum of the days": [19], "the marks of the disk": [20, 24],
                      "lines that wait and lines that are lost": [22, 23], "a rule with an age": [25, 26, 27], "why the seat was sold two times": [28]}},
    "steps": S}
if __name__ == "__main__":
    F.mkdir(exist_ok=True, parents=True)
    (F / "story.json").write_text(json.dumps(D, ensure_ascii=False, indent=1) + "\n")
    (F / "commands.txt").write_text(r"""curl -s 'localhost:9200/_cat/allocation?h=node,disk.percent' \
    | grep store

curl -s -H 'Content-Type: application/json' \
    localhost:9200/k8s-logs-2026.05.09/_doc \
    -d '{"event": "test"}' | jq '.status, .error.reason'

docker exec train-tickets-worker ls /var/log/containers

helm upgrade --install fluent-bit fluent/fluent-bit \
    -n logging -f fluent-bit-values.yaml

kubectl -n logging get pods -o wide

curl -d seat=12A localhost:8000/orders/4820

curl -d seat=99Z localhost:8000/orders/4830

python3 fill.py

curl -s -H 'Content-Type: application/json' \
    localhost:9200/k8s-logs-2026.05.15/_doc \
    -d '{"event": "test"}' | jq '.status, .error.reason'

curl -s -X DELETE localhost:9200/k8s-logs-2026.05.05

curl -s -X PUT localhost:9200/_ilm/policy/seven-days \
    -H 'Content-Type: application/json' -d @seven-days.json

curl -s -X PUT localhost:9200/_index_template/k8s-logs \
    -H 'Content-Type: application/json' -d @template.json

curl -s -X PUT 'localhost:9200/k8s-logs-*/_settings' \
    -H 'Content-Type: application/json' -d @old-indices.json

for n in 4821 4822 4823; do \
    curl -d seat=12A localhost:8000/orders/$n; done

curl -s \
    'localhost:9200/k8s-logs-*/_search?q=seat:12A+AND+event:"seat+sold"' \
    | jq -r '.hits.hits[]._source
      | [.event, .order, .kubernetes.pod_name] | join("  ")'
""")
    print(len(S), "steps", sum(len(l.split()) for s in S for l in s["lines"]), "words")
