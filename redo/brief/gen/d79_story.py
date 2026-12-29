"""Writes videos/story/d79/story.json and commands.txt, the script of the film of d79. Run: python3 redo/brief/gen/d79_story.py
The numbers come from redo/brief/runs/d79 (d79_values.py says which log)."""
import json, pathlib
HERE = pathlib.Path(__file__).resolve(); OUT = HERE.parents[3] / "videos/story/d79"
V = {}
exec((HERE.parent / "d79_values.py").read_text())


def s(title, picture, more, *lines, **k):
    d = {"title": title, **k, "picture": " ".join(picture.split()), "lines": list(lines)}
    if more: d["more"] = more
    return d


STEPS = [
 s("Five hours on a Sunday", """Kate in the park with her phone (picture kate-phone). The large phone shows an alarm of the Teashop: “No customer can order”, and below it “Database: disk is dead”. At “second copy” a small green line on the phone: “Second copy: ready”. At “ask Peter” the guide on the phone: one line, “Ask Peter”. At “plane” a small plane, and the clock runs from 11:00 to 16:00.
   Signs: Expected “Two minutes” (green, tick), Wrong “Five hours” (red, cross) at “five hours”.
   At “nobody asked” the panel: a large house plant in a pot, straight from the front, with a card on a string. The card has three questions: “Who gives water?”, “Who cuts?”, “Who comes on Sunday?”. The three lines beside them are empty and red.
   At the title the cure: the same plant, and three names in green on the card: “Water: the cloud”, “Cut: Kate”, “Sunday: the cloud”.""", {"4": 0.3, "6": 0.4},
   "It is the best Sunday of the year for the Teashop, and no customer can order.",
   "You are on call, in a park, and your phone says: the disk of the database is dead.",
   "Your team has a second copy of the database, and it is ready.",
   "But nobody ever changed to this copy. The guide has one line: ask Peter.",
   "And Peter sits in a plane. So the shop sells nothing for five hours.",
   "For three years, the server had no fault. So nobody asked who does this work on a Sunday.",
   "The cure is a managed database: the cloud does this work, and a card says who does the rest.",
   "In this video, you build a managed database from code, and write down what stays your work.",
   open={"problem": "On the best Sunday of the year, the disk of the database dies. A second copy is ready, but nobody ever changed to it, and the one person who knows how sits in a plane for five hours.",
         "topic": "A managed database: the cloud does the work of the machine, and you do the rest",
         "promise": "You build a managed database from code, and write down what stays your work."}),
 s("What is behind the order button?", """Flat, from left to right, each thing at its word. A phone page of the Teashop with the button “Order”. The shop program on its server. The database as a cylinder “first copy” on a server (rack), and in it a small table “orders”: 5001 Assam, 5002 Sencha, 5003 Rooibos. At “two servers” a second rack with a cylinder “second copy” and the same three rows, a little paler, because it waits. At “disk” the first server gets a red cross on its disk; a new order goes from the shop to it and stops there. At the last sentence the three rows of the second copy get a green tick, and the line from the shop to it is missing.""", {"3": 0.4, "6": 0.4},
   "This was the Sunday of Kate. She is an engineer of the Teashop, an online shop for tea.",
   "When you tap on order, the shop gives your order to a database: a program that keeps data.",
   "Here it is Postgres. It keeps each order as one row in a table, on the disk of its server.",
   "The team rents two servers. The first one takes the orders.",
   "The second one gets a copy of each order, and it waits.",
   "The disk of the first one died, but the shop still asked this server. No answer came.",
   "So the orders were safe in the second copy. But the shop did not know the way to it."),
 s("Why not change it at once?", """The two copies side by side, each with its table of three rows (5001, 5002, 5003). At “come back” the red cross at the first server goes away and its light turns on again. At “two customers” two phones at the left: one order goes to the first copy (row “5004 Sencha”), one goes to the second copy (row “5004 Rooibos”). At “different” the two rows 5004 light up in red, one in each table. At “split brain” the name over both tables. At the last sentence a switch at the first server, open, with a question mark.""", {"2": 0.3, "4": 0.5, "6": 0.4},
   "Why does Kate not tell the second copy: take the orders now?",
   "Because the first one can come back. Some disks work again after a restart of the server.",
   "Then both copies take orders. Look at two customers, after order five thousand and three.",
   "Each copy gets an order with the number five thousand and four: here Sencha, there Rooibos.",
   "Now the two tables are different, and each one has an order that the other one does not have.",
   "This is called a split brain. A person must repair it, order by order.",
   "So first, somebody must be sure that the old one stays off. Only Peter knew how."),
 s("The work that a database makes", """A white list on paper, and a small picture for each line at its word: 1 “machine” a server with a broken part; 2 “disk” a drive that fills up to the top; 3 “updates” a Postgres with a small new version sign; 4 “copy each night” a moon and a box; 5 “second copy” two cylinders; 6 “change to it” an arrow from the first one to the second one, with a red question mark. The lines stay on the list. At “tea” a tea pot comes from the right, looks for a line, and finds none. At the last sentence the same list stands at two more shops: books, shoes.""", {"6": 0.3, "7": 0.4},
   "On Monday, Kate writes a list. Which work does this database make for people?",
   "The machine: one day a part breaks, and somebody must bring a new one.",
   "The disk: each order needs some space. When the disk is full, the shop cannot save an order.",
   "The updates: Postgres has faults too, and the repair comes as a small new version.",
   "A copy each night, for the day when somebody deletes a row by mistake.",
   "The second copy, and the change to it, for the day when the first server dies.",
   "Not one line of this list is about tea. A shop for books has the same list."),
 s("Clean uniforms each day", """Soft 3D: a restaurant with a kitchen, two cooks and one waiter in white uniforms. At “washing machine” an old washing machine in the back room, with soap and a tool box beside it. At “stops” water runs out of it, and the cooks stand there with grey spots on their uniforms. At “laundry” a small van stops at the door and brings a rail with clean uniforms; a second rail stands in the van.""", {"3": 0.3, "4": 0.4},
   "Think of a restaurant. The cooks and the waiters need clean uniforms each day.",
   "It can buy a machine that washes them. Then it needs soap, a repair, and somebody who knows it.",
   "And when the machine stops on a Saturday evening, nobody has a clean uniform.",
   "So the restaurant pays a laundry. It washes and repairs, and a second set is always ready.",
   "The laundry does this work for one hundred restaurants, each day.", beat="MAP", shows="Restaurant and laundry"),
 s("What the laundry does not know", """The same restaurant. At “who is a cook” the rail with the uniforms has empty name labels, and the owner of the restaurant writes “cook”, “cook”, “waiter” on them. At “how many” a paper with “6 uniforms”. At “pays” a bill with two lines: “first set”, “second set”. At “a part of the work” two halves of one card: left “equal for all: wash, repair, second set”, right “only yours: who, what, how many”. At the last sentence a cook drops a cup on one uniform, the second set on the rail stays clean, and beside it stands a small flat database with two copies and a question mark.""", {"3": 0.3, "4": 0.4},
   "But the laundry does not know who is a cook and who is a waiter.",
   "The restaurant says who gets which uniform, and how many it needs.",
   "It also pays for both sets, and one of them only waits.",
   "A database is the same: one part of the work is equal for all, and one part is yours.",
   "One thing is different. A mistake with one uniform does not touch the second set.",
   "A mistake in a database does, and Kate will see it.", beat="SHOW", shows="Restaurant and laundry"),
 s("What is a managed database?", """Two columns. Left “You rent a server”: a rack in a cloud, and on it one after the other “system”, “Postgres”, “updates”, “copies”, each with a small person Kate beside it. Right “You rent the database”: the same rack behind a closed white wall, the same four things, each with a small cloud. At “managed database” the name over the right column, then “RDS: Relational Database Service”. At “same commands” the line SELECT * FROM orders; goes from the shop through a small opening of the wall, and three rows come back. At “address” a sign on the wall: “address, user”. At “no way” the door to the machine is closed. A small note at the picture: “from the documentation”.""", {"2": 0.3, "3": 0.4, "5": 0.4},
   "In a cloud, Kate can rent a server and put Postgres on it. Then the list is still her work.",
   "Or she rents the database itself. Then the cloud looks after the machine, the disk and Postgres.",
   "This is called a managed database. At AWS, its name is RDS, the Relational Database Service.",
   "Relational means here: the data stands in tables. Inside is a real Postgres.",
   "So the shop sends the same commands as before. Kate gets an address and a user for it.",
   "But she gets no way into the machine. She cannot repair it, and she does not have to."),
 s("How large must it be?", """One machine with three empty places: processor, memory, disk; each fills at its word, with one small sign of its job (work, the rows that you use often, all rows). At “together” a frame closes around processor and memory, and three sizes of this frame stand in a row, small, medium, large. At “instance class” the name. The small one comes to the front: “db.t4g.small: 2 processors, 2 GB memory”. At “one thousand orders” a sum on paper: 1 order: about 1 KB; 1,000 orders a day: about 1 MB a day; then the disk “20 GB” with a very thin line of tea orders at its ground. At the last sentence an arrow at the disk that goes only up.""", {"3": 0.4, "5": 0.5},
   "Kate must still say how large it is, because AWS does not know how many people buy tea.",
   "A processor does the work, memory holds the rows that it uses often, and the disk keeps all rows.",
   "AWS sells the processor and the memory together, in fixed sizes. Such a size is an instance class.",
   "Kate begins with the class small, because she can change it later: two processors, two gigabytes.",
   "And the disk? One order needs about one kilobyte. So one thousand orders a day are one megabyte.",
   "Twenty gigabytes, the smallest disk of this kind, are enough for years.",
   "She begins small for a reason: she can make the disk larger later, but never smaller."),
 s("The database is a text", """The editor with cloud/main.tf (lines 10 to 27 of the file, notes), dark, block by block at its word: the head line resource "aws_db_instance" "orders"; then identifier; then engine, engine_version, instance_class, storage_type, allocated_storage; then db_subnet_group_name, and at the right the network of d12, small, with the two private subnets lit in two zones; then username. At “password” an empty line with a red mark for a moment, “not here”; at “store” the line manage_master_user_password = true, and at the right a small safe with the sign of AWS.""", {"3": 0.3, "5": 0.4},
   "Kate does not click on a website. She writes the database with Terraform, as a text.",
   "One block says what must exist: one database, with the name teashop.",
   "The next lines say how: Postgres, version eighteen, the small class, and twenty gigabytes.",
   "One line says where: in the private subnets. Nobody can reach them from the internet.",
   "The password does not stand here, because many people can read a text in Git.",
   "The line, manage master user password, tells AWS: make one, and keep it in your store for secrets."),
 s("One to add", """The black terminal, folder cloud, title “practice (moto)”. At the left on the laptop a small box “moto: answers like AWS, starts no database”; the real cloud of AWS far and pale, with a crossed line to it. typed: terraform plan. Then “# aws_db_instance.orders will be created”, some lines of the notes, “Plan: 1 to add, 0 to change, 0 to destroy.” Then the terminal is clear: terraform apply, “Apply complete! Resources: 1 added, 0 changed, 0 destroyed.”, and address = "teashop.aaaaaaaaaa.eu-central-1.rds.amazonaws.com". At “address” this line comes large under the terminal, with a colour for each part: name, some letters, region, rds.amazonaws.com. At the last sentence the shop with this address in its hand, and behind the address a white wall with no machine to see.""", {"2": 0.4, "3": 0.4, "5": 0.5},
   "She tries it with no account. A small program on her laptop, moto, answers as AWS does.",
   "It starts no database. It only keeps the settings, so Kate can see what her text asks for.",
   "Terraform plan says: one to add. No other thing changes.",
   "Terraform apply builds it. For a real one, AWS needs some minutes.",
   "The result is an address: the name teashop, some letters, the region, and the service.",
   "The shop gets this address. It does not know which machine stands behind it. Remember this."),
 s("The second copy follows", """At the left one managed database, alone, with a small question mark at its machine. Then the laptop of Kate with two shipping containers (Postgres sign): db1 and db2, each with its table (5001 Assam, 5002 Sencha, 5003 Rooibos), and db1 with its journal, a small notebook. A label for the terminal: “stand-in: two Postgres on a laptop”. The terminal, folder laptop: docker compose up -d --build --wait, only its last line. At “one line” a line comes at the end of the notebook. At “sends” the line goes over to db2, and db2 writes the same row into its table. At “five thousand and four” the real command (psql INSERT), “INSERT 0 1”; the row 5004 Earl Grey in db1, its line in the journal, its way to db2. At “asks” SELECT * FROM orders; in db2 with the four rows.""", {"3": 0.4, "5": 0.5, "7": 0.4},
   "One managed database is still one machine, and it can break too. So it needs a second copy.",
   "How does a second copy work? Kate looks at it on her laptop, with two containers: db1 and db2.",
   "In each one runs a Postgres, and db1 takes the orders.",
   "Postgres writes each change into its journal first: one new line at the end.",
   "Db1 sends each new line to db2, and db2 makes the same change in its own table.",
   "Kate saves an order in db1: five thousand and four, Earl Grey.",
   "Then she asks db2 for all orders, and the new one is there."),
 s("Is the second copy late?", """Calm and large, an example with three small numbers. db1 at the left, db2 at the right, and a way between them. Orders 1, 2 and 3 go into db1, and at each one a phone gets “saved”. At “already” the lines 1 and 2 arrive in db2; line 3 is still on the way. At “dies” db1 goes dark, and line 3 vanishes on its way; the phone of order 3 still says “saved”, now in red. Then back to the start, only with order 3: the line goes to db2 first, an “I have it” comes back, and only then the phone gets “saved”, green. At “synchronous” the name. At the last sentence a small clock on the way there and back.""", {"3": 0.5, "4": 0.5, "5": 0.5},
   "The line needs some time for its way. Is this a problem? Look at three orders.",
   "Db1 saves one, two and three, and tells each customer: saved.",
   "The lines one and two are in db2 already. Line three is still on its way.",
   "Now db1 dies. Customer three read the word saved, but this order is lost.",
   "So db1 must wait. It says saved only when db2 also has the line on its disk.",
   "This is called synchronous: a change counts only when both copies have it.",
   "It has a price. Each order now waits for the way to db2 and back."),
 s("What is a standby?", """db1 and db2 as in step 11. The terminal: the INSERT of order 5005 to teashop-db2, then “ERROR:  cannot execute INSERT in a read-only transaction”. At “read-only” an eye and a crossed pen at db2. At “split brain” the two different rows 5004 of step 3 come back for a moment, small and grey, with “cannot happen”. At “standby” the name over db2. At the last sentence the wall of the cloud: db1 has an opening, the standby has none; a small note “from the documentation”.""", {"2": 0.5, "5": 0.4},
   "Db2 has all the orders. Can it also take some of them? Kate sends a new order to db2.",
   "Db2 refuses: cannot execute insert in a read-only transaction. You can read, but not write.",
   "This is a protection. If only one copy takes orders, a split brain cannot happen.",
   "So db2 has one job: it follows, and it waits for the day when db1 fails.",
   "Such a copy is called a standby.",
   "The standby of AWS is even more quiet. It does not answer any question before that day."),
 s("One line, and a second zone", """The map of the region Frankfurt from d12: zone a and zone b, each with its own power sign. The database in zone a. At “beside” a second one comes into zone a, and both go dark at “one loss of power”. Then it stands in zone b. The editor with the new line multi_az = true, a green plus. The terminal, title “practice (moto)”: terraform plan, “~ multi_az = false -> true”, “Plan: 0 to add, 1 to change, 0 to destroy.” At the last sentences the way of the journal lines between the two zones, there and back.""", {"2": 0.4, "4": 0.4},
   "Where must the standby stand? Not beside the first one, because one loss of power stops both.",
   "A zone is one or more data centres with their own power. So the standby needs a second zone.",
   "In the text of Kate, this is one line: multi_az equals true. AZ means availability zone.",
   "Terraform plan says: one to change. This setting goes from false to true.",
   "She rents no second server, and she copies nothing. AWS does both.",
   "AWS also makes the first copy wait for the second one, as db1 waits for db2."),
 s("What does the second copy cost?", """A bill on paper, line by line at its word. “db.t4g.small, one hour: $0.037”. “720 hours: $26.64”. “20 GB disk, one month: $2.74”. “One zone: $29.38”. At “two times” a second column: “Two zones: $58.76”. A small note: “Frankfurt, price file of AWS, December 2026”. At “five hours” a second paper at the right with “Example” on it: 5 hours x $200 = $1,000. At the last sentence $1,000 : $29.38 = 34 months, as a row of 34 small calendar sheets.""", {"3": 0.4, "4": 0.4, "6": 0.5},
   "The standby only waits, but Kate pays for it. How much is this?",
   "In Frankfurt, one hour of the small class costs three point seven cents.",
   "A month has seven hundred and twenty hours. This makes twenty-six dollars and sixty-four cents.",
   "With the disk, one zone costs about twenty-nine dollars a month. Two zones cost double.",
   "So the second copy costs about twenty-nine dollars a month. Is it worth this?",
   "Say the shop sells tea for two hundred dollars in an hour. Then the five hours cost one thousand.",
   "This money pays for the second copy for thirty-four months, almost three years."),
 s("What is a failover?", """The laptop again, label “stand-in”. db1 green, db2 pale “standby”. The terminal, folder laptop. typed: docker kill teashop-db1; it prints teashop-db1, and db1 goes dark. At “promote” the command docker exec teashop-db2 psql -c "SELECT pg_promote();" with its answer “t”; db2 gets its full colour, and the word standby goes away: “main copy”. At “five thousand and five” the INSERT, “INSERT 0 1”, and the row 5005 Assam in db2. At “failover” the name with a large arrow from db1 to db2.""", {"2": 0.4, "4": 0.5, "5": 0.5},
   "Now Kate plays the Sunday on her laptop. With docker kill, she stops db1 at once.",
   "Db2 has all orders, but it still only waits. Nobody told it that its day is here.",
   "The command for this is pg_promote. It says: you are the main copy now.",
   "Postgres answers with a t, for true. Now Kate sends the new order again.",
   "This time, db2 saves it.",
   "Such a change is called a failover: the first one fails, and the second one takes over.",
   "This is the change that nobody was able to make on that Sunday."),
 s("The name stays", """The shop at the left with a small paper in its hand: “teashop-db”. In the middle a book of addresses with one line: teashop-db = 172.31.79.11. At the right db1 (…11, dark) and db2 (…12, green). At “gives the name” the line in the book changes to 172.31.79.12, and the arrow from the book turns from db1 to db2. The terminal: docker network connect ... (commands.txt), then docker exec teashop-shop getent hosts teashop-db with “172.31.79.12   teashop-db”. At “AWS” the long address of step 10 stands in the hand of the shop, and the same book has the sign of DNS.""", {"2": 0.4, "4": 0.4},
   "Db2 works. But does the shop ask it? It knows only the name teashop-db, and no address.",
   "Behind a name stands an address. Until now, it ended with eleven, and this was db1.",
   "Kate gives the name to db2. Now the same name leads to the address with twelve at its end.",
   "Nobody changed a line in the shop. The name stays, and the place behind it is new.",
   "AWS does it in the same way. The long address of the database stays the same.",
   "Only its entry in the DNS changes. The DNS is the address book of the internet."),
 s("Who sees that the first one is dead?", """The watcher as a small program between db1 and db2, with an eye and a clock. At “each second” small questions “are you there?” go to db1 and come back green. Then db1 goes dark, and three questions come back empty: (1), (2), (3). The terminal: ./takeover.sh with its real lines (notes), line by line at the words: no answer (1), (2), (3), “db1 is off”, “db2 takes orders”, “the name teashop-db leads to db2”. At “turns db1 off” a switch at db1 goes down, large. At “first off, then on” the two switches with the numbers 1 and 2.""", {"3": 0.4, "4": 0.4, "6": 0.4},
   "By hand, this needs a person at a desk. On a Sunday, a program must do it.",
   "Kate has a small watcher for this, takeover.sh. It asks db1 each second: are you there?",
   "One missing answer can be chance, and with ten, customers wait too long. So it waits for three.",
   "Then it turns db1 off, also when db1 already looks dead. So db1 can never take an order again.",
   "Only after this, it tells db2 to take over, and gives it the name.",
   "First off, then on. This order prevents the split brain, and Peter had it only in his head.",
   "With two zones, AWS watches the database for you, day and night. It does not say how."),
 s("The shop holds the old connection", """Two terminals: left the shop, right the watcher, both with the label “stand-in”. Left: docker exec teashop-shop python shop.py 20 --keep. A row of small orders goes to db1, a tick for each. At “stops db1” db1 goes dark; the orders after it get a red cross, one after the other. Right: db2 takes over after some seconds, green, and the orders still fail. Left at the end: “@@KEEP_OKN@@ orders saved, @@KEEP_BADN@@ orders lost”. At “connection” a line between the shop and db1, and its end at db1 hangs in the air; the name in the book already leads to db2.""", {"3": 0.4, "4": 0.4, "6": 0.4},
   "What does the shop feel? Kate starts a small one that sends orders for twenty seconds.",
   "The watcher runs too, and after about five seconds, she stops db1.",
   "The shop says: @@KEEP_OK@@ orders saved, @@KEEP_BAD@@ orders lost.",
   "But db2 was ready after some seconds. Why did the shop lose the other orders too?",
   "At its start, it opened one connection: an agreement between two programs that they talk.",
   "The program at the other end is dead, so this agreement is dead too.",
   "The name leads to db2 now, but the shop never looks up the name again."),
 s("A new connection", """The same two terminals. In the code of the shop, two small lines light up as a picture: “error? 1. new connection 2. the same order again”. Left: docker exec teashop-shop python shop.py 20, “connected: teashop-db is 172.31.79.11”, the line with the error, “connected: teashop-db is 172.31.79.12”, “@@NEW_ALLN@@ orders sent, 0 lost, @@NEW_ALLN@@ new rows in the table”, “the longest wait of an order: @@NEW_WAITN@@ s”. Above it a line of time of 20 seconds with a dot for each order: a gap of about @@NEW_WAIT@@ seconds after second five, and no red dot. At the last sentence the wall of the cloud, and the shop stands in front of it, on the side of Kate.""", {"3": 0.4, "4": 0.4, "5": 0.4},
   "So after an error, the shop must open a new connection, and send the same order again.",
   "For the new connection, it must look up the name again. So it finds db2.",
   "Kate starts the shop one more time, and stops db1 again.",
   "It sends @@NEW_ALL@@ orders, and none is lost.",
   "One order waited for about @@NEW_WAIT@@ seconds. This is the gap that a customer feels.",
   "No cloud can do this part for you, because the connection belongs to your program."),
 s("A dead machine says nothing", """Left: db1 with a small flag “I stop now” that goes to the shop; right: a machine with no power, and nothing comes. At “cuts” the cable between the shop and db1 is cut, and db1 still has its light (the command stands in try.sh). The terminal: ./try.sh silent --no-limit with “the shop still waits after 40 seconds, so I stop it”. A clock at the shop goes round. At “limit” two cards: too short, too long. Then a short bar “good answer: less than 1 s” and a longer one “limit: 5 s”. The terminal: ./try.sh silent, only its lines “0 lost” and “the longest wait of an order: @@LIM_WAITN@@ s”.""", {"3": 0.5, "5": 0.4},
   "In this test, the shop got an error at once, because the laptop told it that db1 is gone.",
   "A machine with no power tells nobody. The shop gets no error, only silence.",
   "So Kate cuts the network of db1. After forty seconds, the shop still waits for an answer.",
   "The shop needs a limit. Too short, and a slow answer counts as dead. Too long, and customers wait.",
   "A good answer comes in less than one second. So Kate sets the limit to five seconds.",
   "Then the shop gives up, and opens a new connection. The longest wait is now about @@LIM_WAIT@@ seconds."),
 s("The answer that got lost", """The way of one order in four small pictures, one after the other: 1 order goes to db1; 2 db1 and db2 both write it; 3 db1 goes dark; 4 the answer “saved” falls on its way to the shop. The shop has a question mark: “saved?”. At “two orders” the table with 5028 Sencha and 5029 Sencha, red, and two parcels. At “one time” the number 5028 stands at the order before it leaves the shop; both tries carry 5028, and at the table the second one meets the row and stops, green. The terminal: ./try.sh worst with “order @@TWICEN@@ was there already” and the line “... 0 lost ...”.""", {"2": 0.4, "4": 0.5, "5": 0.4},
   "Now the worst moment. An order is in both copies, and then db1 dies before it can say saved.",
   "The shop gets no answer. It cannot know that the order is safe, so it sends it again.",
   "Is the order in the table two times now? This depends on its number.",
   "If each try gets a new number, there are two orders, and the customer gets two parcels.",
   "So the shop chooses the number before the first try. In the table, a number comes only one time.",
   "Kate tests this moment, and the shop says: order @@TWICE@@ was there already.",
   "No order is lost, and no order is there two times."),
 s("One to two minutes in the real cloud", """Two lines of time with the same scale. Upper one “laptop, stand-in”: about @@NEW_WAIT@@ seconds, a very short piece. Lower one “AWS, from its documentation”: 60 to 120 seconds, a long piece with a soft end. At “five seconds” the first try of the shop on the lower line, with no answer, red; at “tries” small tries along the full piece, and the last one is green. The terminal is only a card here, not a run: aws rds reboot-db-instance --db-instance-identifier teashop --force-failover, with the note “for the real AWS”. At the last sentence the card of Kate with the line “test the failover: Kate”.""", {"2": 0.4, "4": 0.4, "6": 0.4},
   "The laptop needed some seconds. But AWS has real machines in two zones, so look at its own number.",
   "The documentation of AWS says: typically sixty to one hundred and twenty seconds.",
   "A very large change that is not complete can make it longer.",
   "Five seconds is the limit for one try. So the shop waits, and tries again for some minutes.",
   "Does it really do this? Kate can force a failover of the real one, with one command.",
   "She does this in a quiet hour, and looks at her shop.",
   "AWS changes to the second copy. Only you can test if your program can live with it."),
 s("The wrong command goes to both", """The laptop with db1 and db2 again, three rows each. The terminal: docker exec teashop-db1 psql -c "DELETE FROM orders;", “DELETE 3”. The three rows go out in db1. At “line” the line “delete all” goes through the journal way to db2, and the three rows go out there too. Then the question to db2: “count”, “0”. At “protects” two cards: “dead machine” with a green tick, “wrong command” with a red cross. At the last sentence a box with the sign “yesterday” stands apart from both.""", {"3": 0.4, "4": 0.4, "6": 0.4},
   "Is the data safe now? Kate makes a mistake on purpose. In db1, she types: delete from orders.",
   "She forgets the part with WHERE, so this means all rows. Postgres deletes three orders.",
   "The standby is still good, she hopes. She counts the orders in db2: zero.",
   "Why? The delete is a line in the journal too, and db2 follows each line.",
   "It does not know which line is a mistake.",
   "So a standby helps against a dead machine, and not against a wrong command.",
   "For this, you need something that keeps yesterday: a backup."),
 s("For how many days?", """A line of days, seven small boxes “copy” and under them the journal as a thin band. At “each moment” a finger slides along the band and stops anywhere. The terminal, title “practice (moto)”: the question aws rds describe-db-instances ... BackupRetentionPeriod, and its answer 0. At “zero” all seven boxes go away, red. Three cards side by side: “Terraform: 0”, “command of AWS: 1”, “website: 7”. Then the editor with backup_retention_period = 7, a green plus, and the plan: “~ backup_retention_period = 0 -> 7”. The seven boxes come back, green.""", {"2": 0.4, "4": 0.5, "5": 0.4},
   "RDS can make this backup for you: a copy each day, and the journal after it.",
   "With a copy and the journal, you can go back to each moment, as after a wrong command.",
   "For how many days? Kate wrote nothing about it, so she asks the practice cloud. It says: zero.",
   "Zero days means no backup at all, and Terraform gave no warning.",
   "With the command of AWS, the same gap means one day. On the website, it means seven.",
   "So never leave this line out. Kate writes seven days, because some mistakes show only days later.",
   "The largest value is thirty-five. But more days need more space, and this can cost money.",
   "Now the plan says: from zero to seven."),
 s("The way back is a second database", """A line of time with 14:30:00 “all orders deleted” (red) and 14:29:59 (green). The terminal, title “practice (moto)”: the command of commands.txt, broken with \\, and its answer "teashop-back.aaaaaaaaaa.eu-central-1.rds.amazonaws.com". Two databases side by side: teashop (empty table, still there) and teashop-back (three rows, green), each with its own address. At “still asks” the arrow of the shop goes to the empty one; then Kate gives the shop the new address, and the arrow turns. At “five minutes” a short grey piece at the end of the line of time: “not there yet”.""", {"2": 0.5, "3": 0.4, "5": 0.4},
   "Say the wrong command came at half past two. Kate wants the second before it.",
   "She asks for a restore to a point in time, with the old name, a new name, and the time.",
   "AWS does not change the old database. It builds a new one beside it, with a new address.",
   "So Kate can look at both, and nothing is lost while she looks.",
   "But the shop still asks the old address. This time, Kate must change it by hand.",
   "And the last minutes can be missing, because AWS saves the journal every five minutes.",
   "Moto brings no rows back. Only a test of your own can say how long a real one needs."),
 s("The database that nobody can delete", """The editor with the new line deletion_protection = true, a green plus. The terminal, title “practice (moto)”. typed: aws rds delete-db-instance --db-instance-identifier teashop --skip-final-snapshot. The answer: “Cannot delete protected DB Instance, please disable deletion protection and try again.” In front of the database a closed green guard. At “two steps” two small cards: “1 take the line out, a colleague reads it”, “2 delete”.""", {"3": 0.5, "5": 0.4},
   "One command is still dangerous: the one that deletes the database itself.",
   "So Kate adds one more line, deletion protection equals true, and applies it.",
   "Then she tries to delete the database, in the practice cloud.",
   "The answer is no: cannot delete protected DB instance.",
   "Who really wants it must first take this line out of the text, and a colleague reads this change.",
   "So one wrong command in the wrong terminal is not enough any more."),
 s("The hour of the updates", """A week as seven columns with 24 hours, and the orders of the Teashop as a soft hill in each day (an example). At “chose one” a small red window at Wednesday 06:38 to 07:08, in the morning hill. At “nine” a second, dashed one at 21:00 on Thursday, in the evening hill, with the source “documentation of AWS”: 21:00 to 05:00 UTC in Frankfurt. At “quiet” the window moves to Monday 03:00 to 03:30, in the valley, green. The editor line maintenance_window = "mon:03:00-mon:03:30" and the plan line “"wed:06:38-wed:07:08" -> "mon:03:00-mon:03:30"”. A small note “UTC”. At the last sentence a bar that begins in the window and goes over its end.""", {"3": 0.4, "4": 0.4, "5": 0.4},
   "The cloud also installs the updates, and some of them need a short stop of the database. When?",
   "You give it half an hour in each week. This is called the maintenance window.",
   "Kate chose none, so the practice cloud took one: Wednesday, at six thirty-eight.",
   "The real AWS picks one at random. It can be nine in the evening, when customers still order tea.",
   "She looks at her orders. The quietest time is Monday, at three in the morning.",
   "She writes this into the text. The clock is UTC, the world time.",
   "The window says when an update begins. A large one can take longer."),
 s("The card with names", """The plant card of the opening, large, and beside it the list of step 4. Each line gets its name at its word. Green with a small cloud: “machine”, “system and Postgres updates”, “copy each day”, “second copy and the change to it”. Then with the small Kate: “tables and users”, “slow questions”, “the shop: new connection, limit, number”. Then a third group “Kate chooses, the cloud does”: “size”, “days”, “window”, “limit of the disk”. At “test” the last two lines with a date: “test the failover”, “test the way back”. No line stays empty.""", {"2": 0.4, "4": 0.4, "6": 0.4},
   "Now Kate takes her list again, and writes a name beside each line.",
   "The machine, the updates, the copy each day, and the change to the second copy: the cloud.",
   "The tables, the users, and each slow question to the database: Kate. The cloud does not know tea.",
   "The size, the days and the window: Kate chooses, and the cloud does it.",
   "The full disk is here too. The cloud makes it larger, but only up to a limit that you write.",
   "Two tests get a date: the failover, and the way back.",
   "A line with no name is the next long Sunday."),
 s("When do you run it yourself?", """Two bills side by side. Left “two rented servers, two disks: $31.46 a month”. Right “managed, two zones: $58.76 a month”. Between them “$27.30”. At “list” the list of step 4 lies on the left bill, with a clock. At “extension” a Postgres with a small extra piece that does not fit through the wall. At “many databases” a row of twelve cylinders and a team of three people. At the last sentence one small container with a box “backup, tested” beside it.""", {"3": 0.4, "4": 0.3},
   "Is a managed database always better? Look at the price of the other way.",
   "Two rented servers of this size, with two disks, cost about thirty-one dollars a month.",
   "The managed one costs less than thirty dollars more. For this money, the cloud does the list.",
   "In most teams, the work costs more than that. But some teams have good reasons to run their own.",
   "You need an extension, an extra part for Postgres, or a right that the cloud does not give.",
   "Or you have many databases, and people who do this work each day.",
   "And for a test or a small tool, one Postgres in a container and a tested backup are enough."),
 s("Dos and don’ts", """Two columns, green and red, one line at a time, short: Do “two zones for the live shop”, “write the days”, “test the failover”; Don’t “no public address”, “no password in the code”, “no standby as a backup”. Each with its small picture from the film.""", {},
   "Some rules for your own database.",
   "Take two zones for a live shop, because one machine and one building can fail.",
   "Write the days of the backup down, because the number depends on the tool.",
   "Force a failover in a quiet hour, because only then you see what your program does.",
   "Do not give the database a public address, because only your shop must reach it.",
   "Do not write a password into the text, because Git keeps it for all who read it.",
   "And do not take a standby for a backup, because it follows each mistake."),
 s("A quiet Sunday", """Kate in the park again, calm, the phone in her hand. The clock 11:00; a short line “failover started”, two minutes later “failover completed”. The orders on the phone: a gap, then new ones. At “Monday” she reads it on her laptop with a cup of tea. At “your turn” the plant card with three empty lines, and at each question its line lights up: “Who updates it?”, “Who brings it back?”, “Who comes on Sunday?”. At the end the claim, large.""", {"3": 0.4, "6": 0.4},
   "Look at the Sunday of Kate one more time.",
   "The disk dies. The cloud gives the work and the name to the second copy.",
   "After about two minutes, the shop has a new connection, and the customers order tea again.",
   "Kate reads about it on Monday.",
   "Now it is your turn. Write a card for one database that you use.",
   "Who updates it? Who brings it back? And who comes on Sunday?",
   "The cloud takes care of the machine. Your data, your questions and your settings stay your work."),
]
T = json.dumps(STEPS, ensure_ascii=False)
for k, v in V.items(): T = T.replace(f"@@{k}@@", v)
assert "@@" not in T, T[T.index("@@"):][:60]
STEPS = json.loads(T)

COMMANDS = r'''
terraform plan

terraform apply

docker compose up -d --build --wait

docker exec teashop-db1 psql -c \
    "INSERT INTO orders VALUES (5004, 'Earl Grey');"

docker exec teashop-db2 psql -c "SELECT * FROM orders;"

docker exec teashop-db2 psql -c \
    "INSERT INTO orders VALUES (5005, 'Assam');"

docker kill teashop-db1

docker exec teashop-db2 psql -c "SELECT pg_promote();"

docker network connect --alias teashop-db \
    --ip 172.31.79.12 teashop-door teashop-db2

docker exec teashop-shop getent hosts teashop-db

./again.sh

./takeover.sh

docker exec teashop-shop python shop.py 20 --keep

docker exec teashop-shop python shop.py 20

./try.sh silent --no-limit

./try.sh silent

./try.sh worst

aws rds reboot-db-instance \
    --db-instance-identifier teashop --force-failover

docker exec teashop-db1 psql -c "DELETE FROM orders;"

docker exec teashop-db2 psql -c \
    "SELECT count(*) FROM orders;"

aws rds describe-db-instances \
    --query 'DBInstances[0].BackupRetentionPeriod'

aws rds restore-db-instance-to-point-in-time \
    --source-db-instance-identifier teashop \
    --target-db-instance-identifier teashop-back \
    --restore-time 2026-12-28T14:29:59Z \
    --query DBInstance.Endpoint.Address

aws rds delete-db-instance \
    --db-instance-identifier teashop --skip-final-snapshot
'''
STORY = {
 "slug": "d79-concept", "lesson": "d79", "title": "A database that the cloud runs",
 "claim": "A managed database takes the care of the machine from you, but your data, your queries and your settings stay your work.",
 "idea": "On the best Sunday of the year, the database of the Teashop dies. A second copy is ready, but only Peter knows how to change to it, and he sits in a plane. A laundry that washes the uniforms of a restaurant shows one time, in steps 5 and 6, which work one can give away. After that, the story is only the work of Kate: she lists the work, writes a managed database as code, stops a copy on her laptop to see what the shop feels, finds that the backup is off, and ends with a card that has a name on each line.",
 "map": [["The managed database (RDS)", "The laundry"], ["New software and new machines", "Wash and repair"], ["The second copy in a different zone", "A second set of uniforms, always ready"], ["Users, tables and queries", "Who gets which uniform"], ["The size and the bill", "How many uniforms you order"]],
 "limits": [
  "A mistake with one uniform does not touch the second set. A wrong command goes to the second copy too. Step 6 says this, and step 24 shows it.",
  "Three sources stand side by side, and the picture names each one. Moto keeps only the settings and starts no database. Two Postgres containers on a laptop are a stand-in for the failover. The rest comes from the documentation of AWS.",
  "The stand-in is not RDS. AWS does not tell how its watcher works. In the lab, the two copies stand on one computer, db2 answers questions that only read, and after the failover there is no new second copy. At AWS, a new standby comes by itself.",
  "The seconds of steps 19 to 22 come from the laptop (redo/brief/runs/d79) and say nothing about AWS. The 60 to 120 seconds come from its documentation.",
  "On the laptop, the name teashop-db leads to nothing for a moment, because db1 is off and db2 does not have it yet.",
  "The Teashop, Kate, Peter, the five hours, the two hundred dollars in an hour and the quiet hour on Monday are examples. The prices are those of AWS for Frankfurt on 28 December 2026, with no tax and no discount.",
  "One kilobyte for an order is an estimate."],
 "poster": "1.96", "fine": ["running", "working"], "say": {"RDS": "R D S", "AWS": "A W S", "DNS": "D N S", "UTC": "U T C", "db1": "D B one", "db2": "D B two", "Db1": "D B one", "Db2": "D B two", "teashop-db": "teashop D B", "multi_az": "multi A Z", "AZ": "A Z", "pg_promote": "P G promote", "takeover.sh": "takeover dot S H", "DB": "D B"},
 "view": {"open": [1], "analogy": [5, 6], "back": [7], "job": [8, 28], "where": [2, 11, 18, 29], "when": [30], "dos": [31],
          "hard": {"two copies that both take orders": [3, 18], "a second copy that is never late": [11, 12], "the name stays, the place changes": [17], "what the shop feels": [19, 20, 21], "the answer that got lost": [22], "a standby is no backup": [24, 25, 26]}},
 "steps": STEPS}
OUT.mkdir(exist_ok=True); (OUT / "story.json").write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n"); (OUT / "commands.txt").write_text(COMMANDS.strip() + "\n")
print(len(STEPS), "steps", sum(len(l.split()) for x in STEPS for l in x["lines"]), "words")
