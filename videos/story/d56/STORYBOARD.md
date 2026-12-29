# Collect the logs of a whole cluster: storyboard

**Claim:** A log store without an end date for old lines fills its disk, and then it refuses the new ones.

**The idea:** Two passengers have the same seat, and the lines of the day of the sale do not exist: the disk of the log store was full on the ninth of May. A town with a letter box and a post worker in each street shows the collector one time, in steps 4 and 5. After that, the story is only the work of Max: he collects the lines of three nodes with Fluent Bit, fills the disk of a small test store, sees the same error, opens the store again, and gives each index an end date.

| Real thing | In the story |
|---|---|
| A node | A street |
| The folder with the log files | The letter box in this street |
| Fluent Bit on each node | The post worker of this street |
| The names of Pod, namespace and node on each line | The stamp on the letter |
| Elasticsearch | The sorting center |

## Where the comparison stops

1. A post worker comes some times each day and keeps nothing. Fluent Bit reads all the time and remembers its last line. Step 5 says this.
2. Ines, the train and the days in May are examples. The runs were on 28 December 2026. The film writes 15 May for this day and moves each other day in the same way; nothing else in the output is changed.
3. The film shows the work on a small test cluster (kind, three nodes) with a disk of 320 MB. The store of the shop is a story. Its answer at 95 percent is the answer of the test store. In the film, both stores have the address localhost:9200, and the title of the terminal says which one it is.
4. The 95 percent is the default for normal disks. On a disk of more than two terabytes, the store closes when less than 100 GB are free.
5. After the ninth, a new index for the next day finds no place on the full disk. The error is then 503, not 429. The page shows this.
6. The numbers of the lost lines come from a test with small log files on the node (two of 1 MB). A node with normal settings keeps five files of 10 MB for each container, so it can wait longer.
7. The team can also find the double seat in its database. The log is necessary for the reason. The rule after seven days also deletes the fourteenth, so the search must come in time.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The logs stop on the ninth |  | 46 s |
| 2 | How full is the disk? |  | 27 s |
| 3 | The store says no |  | 33 s |
| 4 | A letter box in each street | Town | 24 s |
| 5 | The town and the computers |  | 32 s |
| 6 | Many computers work as one |  | 29 s |
| 7 | Where does a line go first? |  | 31 s |
| 8 | The name of the file helps |  | 28 s |
| 9 | The node throws lines away |  | 48 s |
| 10 | One collector on each node |  | 37 s |
| 11 | Max installs the collector |  | 33 s |
| 12 | Is there one on each node? |  | 19 s |
| 13 | The node that refuses Pods |  | 32 s |
| 14 | Which Pod wrote this line? |  | 29 s |
| 15 | The stamp on the line |  | 31 s |
| 16 | One error, eight pieces |  | 29 s |
| 17 | Where does an event begin? |  | 36 s |
| 18 | One drawer for each day |  | 37 s |
| 19 | When is the disk full? |  | 31 s |
| 20 | Why it closes before the end |  | 46 s |
| 21 | The same fault in the test |  | 24 s |
| 22 | Where do the new lines wait? |  | 32 s |
| 23 | Which lines are lost? |  | 33 s |
| 24 | Max opens the store again |  | 33 s |
| 25 | A rule with an age |  | 42 s |
| 26 | Each new drawer gets the rule |  | 35 s |
| 27 | And the old drawers? |  | 28 s |
| 28 | Why was the seat sold two times? |  | 38 s |
| 29 | The full way of a line |  | 45 s |
| 30 | When do you need this? |  | 32 s |
| 31 | Dos and don’ts |  | 39 s |
| 32 | The fourteenth is there |  | 37 s |

Total: about 17:54.

### 1. The logs stop on the ninth

**Picture:** Ines at the window of a train, with a phone (cu3-train). The large phone shows her ticket: “Train Tickets”, “15 May”, “Seat 12A”. At “another” a second ticket comes beside it, “Seat 12A” too, both numbers red. At “fourteenth” a small line under each one: “bought on 14 May”. Signs: Expected “Lines of May 14” (green, at “log”), Wrong “Last line: May 9” (red, at “ninth”). Behind the scene, at “disk”: a rain barrel under a pipe, straight and large. A mark at the side says “95 %”. The barrel is full to the mark, and its lid is closed. The new water runs down at the outside into the ground: red. Five small drops with the days 10, 11, 12, 13, 14 lie on the ground at “five”. At the title the same barrel: an open tap at the bottom, the oldest water goes out, the level stays under the mark, and the new water goes in. Tap and level are green.

1. Ines sits on the train, and another passenger has a ticket for the same seat: twelve A.
2. Both bought it yesterday, on the fourteenth of May.
3. Your team opens the log, the lines in which the shop writes what it does, and looks for this day.
4. But the last line is from the ninth. That day, the disk of the log store was nearly full.
5. So the store refused each new line. The shop sold tickets as always, and nobody saw it.
6. Five full days of logs do not exist.
7. The cure is an end date: old lines go away in time, and new lines always find a place.
8. In this video, you collect the logs of many computers, and let old lines go in time.

### 2. How full is the disk?

**Picture:** Max at the left with his laptop. In the middle the programs of the shop as three small containers; each one writes lines at “line”. The lines go into one store at the right, with the known sign of Elasticsearch at its name. In the store a disk. Then the terminal: curl with _cat/allocation and grep, output “store 95”. At “ninety-five” the disk fills to 95 % and the number turns red.

1. Max works on this shop, Train Tickets. Its programs write one line for each event.
2. All these lines go to one place, so that one search finds them.
3. This place is Elasticsearch: a program that keeps lines on its disk and searches in them.
4. With curl, Max sends it a question from his terminal: how full is your disk?
5. The answer is ninety-five percent. Of one hundred places, only five are free.

### 3. The store says no

**Picture:** The terminal: the second curl, one line {“event”: “test”} to the index of the ninth. The line flies to the store. Of the answer, first only 429, large. At “two hundred” a small row: “200 good”, “429 refused”. At “reason” the text “disk usage exceeded flood-stage watermark” comes under it, and the line stops at a closed lid (red cross). At “old line” a question goes to the store, and a line of May 3 comes back (green tick).

1. Does the store still take a new line? Max sends one, only as a test.
2. Each answer of such a store begins with a number, the status code. Two hundred is good.
3. He gets four twenty-nine: I do not take it. The text behind it gives the reason: the disk.
4. But when he asks for an old line, it comes at once.
5. So the team searched as always, and saw no fault.
6. Two questions are open. How do the lines come here, and why did nobody make space?

### 4. A letter box in each street

**Picture:** Soft 3D: a small town with three streets, and a letter box in each one. People put letters into the boxes. In each street one post worker with a bag stands at the box and empties it. All three go to one sorting centre in the middle at “sorting”. At “stamp” a stamp comes down on one letter, large: “street 2, box 2”.

1. Think of a town. A letter box stands in each street, and people put their letters in it.
2. Each street has its own post worker. This worker empties the box, and does it again and again.
3. All letters go to one sorting center, and there you find each of them.
4. Before a letter leaves, it gets a stamp. The stamp says where it comes from.

### 5. The town and the computers

**Picture:** The same picture. The names come on the parts, each at its word: street = one computer, letter box = a folder on it, letters = log lines, post worker = Fluent Bit, sorting centre = Elasticsearch. At “wrong”: the worker of the post goes home in the evening; beside it Fluent Bit with a bookmark in a long paper.

1. In the shop, a street is one computer, because the programs run on more than one.
2. The letter box is a folder on this computer, and the letters are the log lines.
3. The post worker is Fluent Bit, a small program that collects lines and sends them on.
4. The sorting center is Elasticsearch.
5. In one thing, the picture is wrong. A post worker comes a few times each day.
6. Fluent Bit reads all the time, and it remembers the last line that it read.

### 6. Many computers work as one

**Picture:** The big picture for the camera, flat. First one rack with the shop; it goes out (red), and the shop is away. Then three racks in one frame, with the known sign of Kubernetes at its name; the word “node” comes on each rack, “cluster” on the frame. Names under the racks: control-plane, worker, worker2. Then two Pods (known sign) with the shop: one on worker, one on worker2. At “laptop” the frame gets smaller and stands in the laptop of Max: “for practice”.

1. Why more than one computer? When one stops, the shop must run on.
2. So Kubernetes manages a group of computers: a cluster. Each computer in it is a node.
3. The shop runs in a Pod, the small house around a container.
4. Two Pods have the same program. Kubernetes puts one on this node, and one on that node.
5. To see each part, Max makes a small cluster on his laptop, only for practice. It has three nodes.

### 7. Where does a line go first?

**Picture:** The camera goes into the node “worker”. In the Pod the program writes a line, at “writes”: “app started”. The line falls out of the container. At “keeps” it falls into a file on the disk of the node. The terminal: docker exec train-tickets-worker ls /var/log/containers, four names, each cut with “...”. A small note at “container”: “practice: a node is a container”. At “one file” the last name lights up.

1. The program writes the line “app started”. It does not know Elasticsearch, and it sends nothing.
2. Somebody must keep the line. The node does it: it writes the line into a file on its disk.
3. Max looks at these files. In his practice cluster, each node is a container on the laptop.
4. So he uses docker exec, which runs a command in a container, and lists the folder.
5. Each container on this node has one file here. The last one is the file of the shop.

### 8. The name of the file helps

**Picture:** The name of the last file, large, over the full width: tickets-7d79b7bf-qjlsq_default_shop-....log. It is taken apart at its words: Pod “tickets-7d79b7bf-qjlsq”, namespace “default”, container “shop”. At “namespace” a small folder with the name “default”, beside it a second one “logging”. At “later” the three parts get a light frame and a small stamp.

1. Look at the long name of this file. It has three parts, with a line between them.
2. First comes the name of the Pod.
3. Then comes the namespace. This is a folder for names in the cluster, and this one is default.
4. The third part is the container: shop. Behind it comes only its ID, a long number.
5. So the name of the file says who wrote the lines in it. We need this later.

### 9. The node throws lines away

**Picture:** A small example, large in the middle: a file with room for three lines. Lines 1, 2, 3 fall in; it is full. At “new file” a second file comes, lines 4, 5, 6. At “seventh” a third file comes, and the first one with 1, 2, 3 falls out: red at “gone”. Title of the example “2 files with 3 lines”. Then at “rotation” the name. At “five” the real numbers: five files, “10 MB each”. At “fifty” beside them “5 x 10 = 50 MB for each container”; it goes away at “leave”.

1. A disk has an end, so a file cannot grow for ever. What does the node do?
2. Take a small example: a file has a place for three lines, and the node keeps two files.
3. Lines one, two and three go into the first file. Then the node begins a new file.
4. With line seven, it begins again. Now it has too many files, and the first one is deleted.
5. Lines one, two and three are gone. This change of files is called log rotation.
6. A real node normally keeps five files for each container, with ten megabytes in each.
7. Why not more? Many containers share this disk, and each one takes these fifty megabytes.
8. So a line can stay here only for some time. It must leave the node before its file goes.

### 10. One collector on each node

**Picture:** The three nodes of the big picture, each with its folder. At “three copies” three Fluent Bits (known sign) come: two on worker, one on worker2, none on control-plane; its folder is red at “nobody”. The label “Deployment: 3 copies”. Then they go, and at “each node” one comes into each node, one after the other, green. At the name the label “DaemonSet”. At “new node” a fourth rack comes in from the right, and half a second later its Fluent Bit stands in it.

1. Fluent Bit must read these files. It can read only the disk of its own node.
2. What if Max starts three copies with a Deployment, the rule for a number of Pods?
3. Then two copies can stand on one node, and another node has none. Nobody reads its folder.
4. So he needs another rule: not three, but one on each node.
5. Kubernetes has this rule. Its name is DaemonSet.
6. A daemon is a helper that works in the background, and the set is all of them together.
7. When a new node comes to the cluster, it gets its helper by itself.

### 11. Max installs the collector

**Picture:** At the left the editor with fluent-bit-values.yaml, only these lines: inputs: - name: tail / path: /var/log/containers/*.log / filters: - name: kubernetes / outputs: - name: es / host: elasticsearch. The three groups get a mark at their words: “read”, “change”, “send”. At “Helm” its known sign, with a parcel “chart”. Then the terminal, large. typed: helm upgrade --install fluent-bit fluent/fluent-bit -n logging -f fluent-bit-values.yaml. Output, three lines: NAME: fluent-bit / NAMESPACE: logging / STATUS: deployed.

1. The collector needs some files: the rule for each node, its rights, and its settings.
2. Other people wrote them already. Helm installs such a parcel of files, a chart.
3. Max writes only his own settings: read this folder, change the lines, and send them to the store.
4. The command is helm upgrade with the option install: the first time it installs, later it updates.
5. The option n gives the namespace, here with the name logging. The option f gives his file.
6. After a few seconds, Helm says: deployed.

### 12. Is there one on each node?

**Picture:** The terminal: kubectl -n logging get pods -o wide, only the columns NAME, STATUS and NODE, four rows: elasticsearch-..., fluent-bit-... three times. Beside it the three nodes. At “three” each row of Fluent Bit gets a line to its node, one after the other: train-tickets-control-plane, train-tickets-worker, train-tickets-worker2, green.

1. Max does not believe the word deployed. He looks.
2. He asks for the Pods in this namespace. The option wide also shows the node of each one.
3. Three rows have the name Fluent Bit, and behind each one stands another node.
4. So each folder has its reader now.

### 13. The node that refuses Pods

**Picture:** The node control-plane large, with the brain of the cluster in it: a list “which Pod runs where”. At “busy” a loud Pod comes in, and the brain gets slow (red). At “sign” a no-entry sign comes at its door, with the name “taint”. A Pod of the shop comes and goes away. Then Fluent Bit comes with a permit in its hand, “toleration”, and goes in (green). At “without” the count: “2 collectors, 3 nodes”, red.

1. One of the three nodes is special: the control plane. It decides which Pod runs where.
2. If other programs make it busy, all nodes wait for it. So it refuses normal Pods.
3. It has a sign at its door, and this sign is called a taint.
4. But it writes logs too. So the collector needs a permit for this door: a toleration.
5. It stands in the settings of Max.
6. He takes it away as a test. Then only two collectors run, and no error comes.

### 14. Which Pod wrote this line?

**Picture:** The terminal: curl -d seat=12A localhost:8000/orders/4820, “order 4820: seat 12A is yours”. At the right the line that comes out, a card with three fields: event “seat sold”, order “4820”, seat “12A”. The two Pods stand behind it with the same program. At “which” a red question mark on an empty place of the card: “from: ?”.

1. Now all lines come to the store. Max buys a ticket: order forty-eight twenty, for seat twelve A.
2. The shop writes one line. It has three values, and each value has a name: this is a field.
3. The event is seat sold, and then come the order and the seat.
4. But two Pods run the same program. Which one sold the seat?
5. The line does not say it. The Pod does not think of it, because it knows only itself.

### 15. The stamp on the line

**Picture:** The card of the last step at the left, the long name of the file above it (from step 8). At “adds” the Pod and the namespace come down from the name; the node comes from the rack on which this Fluent Bit stands. They become new fields on the card, green: pod_name “tickets-7d79b7bf-qjlsq”, namespace_name “default”, host “train-tickets-worker”. At “filter” the station in the middle of Fluent Bit lights up: read, change, send. Its name comes: “Kubernetes filter”.

1. Who knows the answer? The name of the file knows it, and Fluent Bit reads this file.
2. So before it sends the line, Fluent Bit adds fields: the Pod, the namespace, and also the node.
3. This is the stamp of the post worker.
4. A part that changes lines on their way is a filter. This one is the Kubernetes filter.
5. Now each line in the store says where it comes from.
6. Later, this stamp shows why two people have the same seat.

### 16. One error, eight pieces

**Picture:** The terminal: curl -d seat=99Z localhost:8000/orders/4830, “order 4830: error”. Then at the left the traceback of Python, the eight real lines (notes), the last one “KeyError: 99”. At “each line” each line flies as a card of its own into the store: eight red cards, mixed with grey cards of other Pods. At “last” only the card with KeyError lights up, and the card with the line of code lies far away.

1. Max buys seat ninety-nine Z. This row does not exist, so the program has an error.
2. Python writes a traceback for it: the lines of code that led to the error, and then its name.
3. These are eight lines. A person sees one error.
4. But Fluent Bit takes each line as one event. So the store gets eight pieces.
5. Max searches for the error, and finds only the last piece. The line of code is in another one.

### 17. Where does an event begin?

**Picture:** The same eight lines at the left, under them one JSON line of the shop that begins with {. At “first letters” the first letters of the lines get a mark: “Traceback” and “{” blue, the seven lines between them grey. A brace holds the grey lines to the line above them. At “rule” the name “multiline”. Then the eight lines slide together into one card (green) and go into the store, count 1.

1. How can a program know which lines belong together? Look at the first letters.
2. A normal line of the shop begins with a brace. An error begins with the word traceback.
3. The other seven lines begin with neither. So they belong to the line above them.
4. Max writes this down as a rule for Fluent Bit. The name of this is multiline.
5. He buys the wrong seat one more time. Now the store has one event, with all eight lines.
6. Each program writes its errors in its own form. So test the rule with a real error of yours.

### 18. One drawer for each day

**Picture:** The store as a cupboard with drawers, one for each day: k8s-logs-2026.05.05 up to k8s-logs-2026.05.15. The line of order 4820 goes into the drawer of the fifteenth. At the name the word “index” comes on a drawer. At “one box” a small picture at the side: one large box, single cards out of it, one after the other; the box keeps its size (red). At “one piece” the drawer of the fifth goes out as a whole (green), its place is free.

1. Now the second question: why was the disk full? Look at how the store keeps the lines.
2. It has a drawer for each day, and the day stands in its name. Such a drawer is an index.
3. The line of today goes into the last index. K8s means Kubernetes: K, eight letters, and s.
4. Why not one large box for all days? Because one day the old lines must go.
5. Out of one box, the store must take line after line, and this is slow.
6. But a drawer goes away as one piece, and its space on the disk is free.

### 19. When is the disk full?

**Picture:** The disk as an upright glass. At “three hundred twenty” the size “320 MB”. For each day one layer of “27 MB” falls in, with its date: 1, 2, 3 ... The counter goes with it: 27, 54, 81. At “eleven” eleven layers, 297 MB; at “twelve” the next layer does not fit under the mark (red). At “nothing” all layers are still there, also the oldest.

1. The practice store has a very small disk, so that Max can fill it: three hundred twenty megabytes.
2. One day of lines needs twenty-seven. Two days need fifty-four, and so on.
3. After eleven days, nearly all of it is used. On day twelve, the lines have no place.
4. Nobody made a mistake on day twelve. It is only the day when the sum is too large.
5. The store does not delete old lines by itself, because it does not know which ones you need.

### 20. Why it closes before the end

**Picture:** The glass again. First without a mark: the level goes to 100 %, and the sign of Elasticsearch turns grey: “error 503” (red). At “before” the level goes back, and a red mark comes at 95 % with the name “watermark”. The level climbs to it, and a lid closes. Three small signs at their words: new line (red cross), search (green tick), delete an index (green tick). At “flood stage” this name stands at the mark. At “ninety-nine” and “eighty” the three signs go, and one card for each question comes: “Why not 99 %?”, “Why not 80 %?”.

1. What if the store uses the disk up to the last place?
2. Max tried it in practice. The store writes its own notes here too. With no place, it cannot work.
3. So it must close before the end, while some space is free.
4. So it has a mark, like a line on a glass: a watermark. This one is at ninety-five percent.
5. Over this mark, it takes no new line. This is the four twenty-nine from the start.
6. A search still works, and you can still delete a day. The name of this last mark is flood stage.
7. Why not ninety-nine? The store looks at its disk every thirty seconds, and lines come in between.
8. Why not eighty? Then one fifth of the disk stays empty for ever.

### 21. The same fault in the test

**Picture:** The terminal: python3 fill.py, the last three lines of its output (“k8s-logs-2026.05.13  disk 78 percent”, “k8s-logs-2026.05.14  disk 87 percent”, “k8s-logs-2026.05.15  disk 95 percent”). Beside it the drawers of the days fill one after the other, and the glass climbs with them to 95. Then the curl with one line, of the answer: 429. Red cross on the closed lid.

1. Max wants to see this fault in his practice store, and not in the store of the shop.
2. A small script writes ten old days and the day of today, up to ninety-five percent.
3. Then he sends one line, and gets four twenty-nine, the same answer as from the store of the shop.
4. Now he can try the cure, and nobody loses a log.

### 22. Where do the new lines wait?

**Picture:** The way of a line from the left to the right: container, file on the node, Fluent Bit, closed store. A card goes from Fluent Bit to the store, comes back with “429”, a small clock, goes again. At “memory” Fluent Bit has a tray with three places: cards 1, 2, 3 lie in it, full. At “stops” it stops its reading, and cards 4, 5, 6 stay in the file on the node. At “opens” the lid opens, and all cards go in their order into the store (green).

1. The shop still sells tickets, and it still writes lines. Where do they go?
2. Fluent Bit sends a line, and the store says no. So it waits a few seconds, and tries again.
3. New lines wait in its memory. But this memory has an end too.
4. Say it has a place for three lines. When it is full, Fluent Bit reads no more.
5. Line four stays in the file on the node, and waits there.
6. When the store opens again soon, all lines come, only later.

### 23. Which lines are lost?

**Picture:** The two files of step 9 on the node, with room for three lines each. Fluent Bit still stands before line 4. New lines come; the file with 4, 5, 6 falls out: red at “deletes”. Then the test: at the left a quiet Pod, “300 lines”, bar full, green. At the right a loud Pod, “60,000 lines”, bar 15,066 at “most”, the rest red. A small line: “store closed for 75 seconds”.

1. But the node changes its files, and the oldest one goes away.
2. The node does not ask if Fluent Bit read it. So a line that waits too long is deleted.
3. Max tests it. He closes the store for a little more than a minute, and two Pods write.
4. A quiet Pod writes three hundred lines, and all of them come later.
5. A loud Pod writes sixty thousand. Most of them never come.
6. The store of the shop was closed for days. So the lines of these days are lost.

### 24. Max opens the store again

**Picture:** The terminal. typed: curl -s -X DELETE localhost:9200/k8s-logs-2026.05.05, output {“acknowledged”:true}. The drawer of the fifth goes away as one piece, and the glass falls from 95 to 86 percent. At “second mark” a sand mark at 90 %. At “itself” the lid opens alone (green), after a small clock. Then the waiting cards of Fluent Bit go into the drawer of the fifteenth: orders 4840, 4841, 4842, green.

1. How does he open the store? He makes space, and deletes the oldest day, the fifth of May.
2. This is final. So he reads the name two times before he sends the command.
3. The disk falls to eighty-six percent.
4. The store has a second mark, at ninety. Under it, the store opens by itself after a few seconds.
5. Why not at ninety-four? Because the next lines close it again at once.
6. Now the orders that waited come in. But in a few days, the disk is full again.

### 25. A rule with an age

**Picture:** Ten drawers, 05.06 to 05.15, each with its age under it: 9 days, 8 days, ... today. A tired Max with a calendar at “each day” (red: “forgot it”). At “write” the editor with seven-days.json, complete (seven lines); “min_age”: “7d” gets a mark at “age”, “delete” at “action”. At the name the word “lifecycle”. Then the terminal: curl -X PUT localhost:9200/_ilm/policy/seven-days ... -d @seven-days.json, {“acknowledged”:true}. At “people” a green brace under the drawers from the ninth to today; at “eleven” in its place “Today and 10 days: 11 x 27 = 297 of 320 MB”, red.

1. Must a person delete a day each morning? A person is ill, or forgets it.
2. The store knows the age of each drawer. So it can do the job, when it has a rule.
3. The rule needs one age and one action. After seven days: delete the index.
4. From its first line to its end, an index has a life. So this rule is called a lifecycle.
5. Max writes it into a file, and sends it to the store under the name seven-days.
6. Why seven? His team says: people report a wrong ticket in the first days after the sale.
7. Why not ten? Ten days and today are eleven, and eleven days nearly fill this disk.

### 26. Each new drawer gets the rule

**Picture:** The drawers with no mark; the rule stands beside them as a card, and no line goes to a drawer (at “no drawer”). Then tomorrow's drawer comes in from the right, empty: k8s-logs-2026.05.16. At “stencil” a stencil with two windows lies over it: “rule: seven-days” and “order: keyword”. When it lifts, both are printed on the drawer (green). At “star” the name k8s-logs-* stands on the stencil. Then the terminal: curl -X PUT localhost:9200/_index_template/k8s-logs ... -d @template.json, {“acknowledged”:true}.

1. The rule is there, but nothing happens. No drawer knows that the rule is for it.
2. And tomorrow, the store makes a new drawer, while Max sleeps.
3. So he gives the store a stencil. It prints the same things on each new drawer.
4. One is the rule. The other is the kind of a field: the order is a keyword, in one piece.
5. On the stencil stands a name with a star: k8s-logs, and then any day.
6. This is an index template. The store uses it when it makes an index with such a name.

### 27. And the old drawers?

**Picture:** The drawers from the sixth to the fifteenth. The stencil stands at the right and touches only the new one. At “by hand” the terminal: curl -X PUT 'localhost:9200/k8s-logs-*/_settings' ... -d @old-indices.json, {“acknowledged”:true}; the rule is printed on each old drawer, one after the other. Then the drawers of the sixth, the seventh and the eighth go away by themselves; the glass falls from 86 to 61 percent (green).

1. Max looks again. The drawers from last week are there, and the disk is at eighty-six percent.
2. Why? A stencil works only at the moment when a drawer is made. These are older.
3. So he gives them the rule one time by hand, with one command for all of them.
4. A few seconds later, the sixth, the seventh and the eighth of May go away.
5. He deleted nothing himself, and the disk is at sixty-one percent.

### 28. Why was the seat sold two times?

**Picture:** The terminal: the loop with three calls, its three answers (“order 4821: seat 12A is yours”, “order 4822: seat 12A is not free”, “order 4823: seat 12A is not free”); the first one red. Then the search for the sales of seat 12A, two rows: event, order, name of the Pod: seat sold  4821  tickets-7d79b7bf-np62w, seat sold  4820  tickets-7d79b7bf-qjlsq. At “two Pods” the ends of the two names are marked red. Below it the two Pods, each with a list of its own at “own list”: at the left “12A: 4820”, at the right “12A: 4821”. At “one list” one list in a database between the two, green.

1. The store takes lines again. So Max can look for the double seat, here in his test.
2. Order forty-eight twenty has seat twelve A. He tries to buy the same seat three more times.
3. The first time, the shop sells the seat again. The next two times, it says no.
4. He asks the store for all sales of this seat. Two lines come, and the stamps show two Pods.
5. Each Pod keeps its own list of sold seats. So one does not know what the other one sold.
6. The repair is one list for both, in a database. Without the stamp, nobody sees this.

### 29. The full way of a line

**Picture:** The map, one drawing from the left to the right, three fields with a title: write, collect, keep. In “write”: the Pod and the log file on the node. In “collect”: Fluent Bit on each node, with multiline and the Kubernetes filter. In “keep”: Elasticsearch with an index for each day, the index template and the lifecycle. The line of order 4820 goes the full way as a card. At “eighty” a bell at the disk of the store with “80 %”; at “busy” the layers of the glass get thicker. At “normal” and “eighty” two small cards: “A normal week, 61 %: no alarm” and “From 80 to 95 %: one more day fits”.

1. This is the full way of a line, in three parts: write, collect, keep.
2. A Pod writes it, and it stands in a file on the node.
3. Fluent Bit takes it, puts the pieces of an error together, and adds the stamp.
4. The store puts it into the drawer of its day, and after seven days this drawer goes away.
5. One thing more. In a busy week, each day needs more space, and seven days can be too many.
6. So an alarm calls a person at eighty percent, before the store closes.
7. Why eighty? A normal week stays under it, so the alarm does not ring for nothing.
8. And from eighty to ninety-five, one more day of lines still has a place.

### 30. When do you need this?

**Picture:** Three cases from top to bottom, each with its answer at the right, each at its sentence. One server: “the journal of the server”. A small cluster: “the log service of the cloud, or Loki with seven days”. Many teams that search for words and numbers in all lines: Elasticsearch with its known sign. At “memory” a bar for the small test: about 2.7 GB for the full lab, of it about 1.4 GB for Elasticsearch.

1. Do you always need all of this? No.
2. With one server, its own log is enough: the journal. All lines are in one place already.
3. For a small cluster, use the log service of your cloud, or Loki, a store that needs less memory.
4. Take Elasticsearch when many people search for words and numbers in all lines.
5. Then plan its disk, its memory, and a person who looks after it.
6. But each store needs an end date for old lines, because each disk has an end.

### 31. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason, each at its sentence.

1. Some rules help with each log store.
2. Set the end date on the first day, because you do not choose the day when the disk is full.
3. Make an alarm for no new line, because the shop does not feel this fault.
4. Test with a real error, because half of an error helps nobody.
5. Do not raise the last mark of the disk. You get a few hours, and no more space.
6. Do not delete files of the store by hand, because this breaks its data. Delete a full day.
7. Do not keep all lines for ever, because old lines take the place of new ones.

### 32. The fourteenth is there

**Picture:** The barrel of the opening, small, with its open tap, green. Beside it seven drawers, from the ninth to the fifteenth, the fourteenth marked in green at “fourteenth”. Then Ines in the train with a new seat: “Seat 14C”, green, at “new seat”. Below it two steps for the viewer: “1. The oldest line: is there an end date?” and “2. The newest line: does it still store?”.

1. Now look at the ninth of May again, with an end date.
2. The oldest day goes away in time, the disk has space, and the store takes each new line.
3. So the lines of the fourteenth are there. The team sees the reason, and Ines gets a new seat.
4. A log store without an end date fills its disk, and then it refuses the new lines.
5. Now it is your turn. Ask your log store for its oldest line and for its newest line.
6. The oldest one shows if you have an end date. The newest one shows if the store still works.
