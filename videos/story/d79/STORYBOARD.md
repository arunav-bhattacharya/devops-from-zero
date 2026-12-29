# A database that the cloud runs: storyboard

**Claim:** A managed database takes the care of the machine from you, but your data, your queries and your settings stay your work.

**The idea:** On the best Sunday of the year, the database of the Teashop dies. A second copy is ready, but only Peter knows how to change to it, and he sits in a plane. A laundry that washes the uniforms of a restaurant shows one time, in steps 5 and 6, which work one can give away. After that, the story is only the work of Kate: she lists the work, writes a managed database as code, stops a copy on her laptop to see what the shop feels, finds that the backup is off, and ends with a card that has a name on each line.

| Real thing | In the story |
|---|---|
| The managed database (RDS) | The laundry |
| New software and new machines | Wash and repair |
| The second copy in a different zone | A second set of uniforms, always ready |
| Users, tables and queries | Who gets which uniform |
| The size and the bill | How many uniforms you order |

## Where the comparison stops

1. A mistake with one uniform does not touch the second set. A wrong command goes to the second copy too. Step 6 says this, and step 24 shows it.
2. Three sources stand side by side, and the picture names each one. Moto keeps only the settings and starts no database. Two Postgres containers on a laptop are a stand-in for the failover. The rest comes from the documentation of AWS.
3. The stand-in is not RDS. AWS does not tell how its watcher works. In the lab, the two copies stand on one computer, db2 answers questions that only read, and after the failover there is no new second copy. At AWS, a new standby comes by itself.
4. The seconds of steps 19 to 22 come from the laptop (redo/brief/runs/d79) and say nothing about AWS. The 60 to 120 seconds come from its documentation.
5. On the laptop, the name teashop-db leads to nothing for a moment, because db1 is off and db2 does not have it yet.
6. The Teashop, Kate, Peter, the five hours, the two hundred dollars in an hour and the quiet hour on Monday are examples. The prices are those of AWS for Frankfurt on 28 December 2026, with no tax and no discount.
7. One kilobyte for an order is an estimate.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Five hours on a Sunday |  | 47 s |
| 2 | What is behind the order button? |  | 42 s |
| 3 | Why not change it at once? |  | 40 s |
| 4 | The work that a database makes |  | 40 s |
| 5 | Clean uniforms each day | Restaurant and laundry | 28 s |
| 6 | What the laundry does not know | Restaurant and laundry | 32 s |
| 7 | What is a managed database? |  | 37 s |
| 8 | How large must it be? |  | 42 s |
| 9 | The database is a text |  | 33 s |
| 10 | One to add |  | 33 s |
| 11 | The second copy follows |  | 38 s |
| 12 | Is the second copy late? |  | 38 s |
| 13 | What is a standby? |  | 33 s |
| 14 | One line, and a second zone |  | 34 s |
| 15 | What does the second copy cost? |  | 38 s |
| 16 | What is a failover? |  | 36 s |
| 17 | The name stays |  | 37 s |
| 18 | Who sees that the first one is dead? |  | 43 s |
| 19 | The shop holds the old connection |  | 36 s |
| 20 | A new connection |  | 31 s |
| 21 | A dead machine says nothing |  | 38 s |
| 22 | The answer that got lost |  | 41 s |
| 23 | One to two minutes in the real cloud |  | 40 s |
| 24 | The wrong command goes to both |  | 36 s |
| 25 | For how many days? |  | 45 s |
| 26 | The way back is a second database |  | 42 s |
| 27 | The database that nobody can delete |  | 29 s |
| 28 | The hour of the updates |  | 39 s |
| 29 | The card with names |  | 38 s |
| 30 | When do you run it yourself? |  | 42 s |
| 31 | Dos and don’ts |  | 36 s |
| 32 | A quiet Sunday |  | 34 s |

Total: about 19:54.

### 1. Five hours on a Sunday

**Picture:** Kate in the park with her phone (picture kate-phone). The large phone shows an alarm of the Teashop: “No customer can order”, and below it “Database: disk is dead”. At “second copy” a small green line on the phone: “Second copy: ready”. At “ask Peter” the guide on the phone: one line, “Ask Peter”. At “plane” a small plane, and the clock runs from 11:00 to 16:00. Signs: Expected “Two minutes” (green, tick), Wrong “Five hours” (red, cross) at “five hours”. At “nobody asked” the panel: a large house plant in a pot, straight from the front, with a card on a string. The card has three questions: “Who gives water?”, “Who cuts?”, “Who comes on Sunday?”. The three lines beside them are empty and red. At the title the cure: the same plant, and three names in green on the card: “Water: the cloud”, “Cut: Kate”, “Sunday: the cloud”.

1. It is the best Sunday of the year for the Teashop, and no customer can order.
2. You are on call, in a park, and your phone says: the disk of the database is dead.
3. Your team has a second copy of the database, and it is ready.
4. But nobody ever changed to this copy. The guide has one line: ask Peter.
5. And Peter sits in a plane. So the shop sells nothing for five hours.
6. For three years, the server had no fault. So nobody asked who does this work on a Sunday.
7. The cure is a managed database: the cloud does this work, and a card says who does the rest.
8. In this video, you build a managed database from code, and write down what stays your work.

### 2. What is behind the order button?

**Picture:** Flat, from left to right, each thing at its word. A phone page of the Teashop with the button “Order”. The shop program on its server. The database as a cylinder “first copy” on a server (rack), and in it a small table “orders”: 5001 Assam, 5002 Sencha, 5003 Rooibos. At “two servers” a second rack with a cylinder “second copy” and the same three rows, a little paler, because it waits. At “disk” the first server gets a red cross on its disk; a new order goes from the shop to it and stops there. At the last sentence the three rows of the second copy get a green tick, and the line from the shop to it is missing.

1. This was the Sunday of Kate. She is an engineer of the Teashop, an online shop for tea.
2. When you tap on order, the shop gives your order to a database: a program that keeps data.
3. Here it is Postgres. It keeps each order as one row in a table, on the disk of its server.
4. The team rents two servers. The first one takes the orders.
5. The second one gets a copy of each order, and it waits.
6. The disk of the first one died, but the shop still asked this server. No answer came.
7. So the orders were safe in the second copy. But the shop did not know the way to it.

### 3. Why not change it at once?

**Picture:** The two copies side by side, each with its table of three rows (5001, 5002, 5003). At “come back” the red cross at the first server goes away and its light turns on again. At “two customers” two phones at the left: one order goes to the first copy (row “5004 Sencha”), one goes to the second copy (row “5004 Rooibos”). At “different” the two rows 5004 light up in red, one in each table. At “split brain” the name over both tables. At the last sentence a switch at the first server, open, with a question mark.

1. Why does Kate not tell the second copy: take the orders now?
2. Because the first one can come back. Some disks work again after a restart of the server.
3. Then both copies take orders. Look at two customers, after order five thousand and three.
4. Each copy gets an order with the number five thousand and four: here Sencha, there Rooibos.
5. Now the two tables are different, and each one has an order that the other one does not have.
6. This is called a split brain. A person must repair it, order by order.
7. So first, somebody must be sure that the old one stays off. Only Peter knew how.

### 4. The work that a database makes

**Picture:** A white list on paper, and a small picture for each line at its word: 1 “machine” a server with a broken part; 2 “disk” a drive that fills up to the top; 3 “updates” a Postgres with a small new version sign; 4 “copy each night” a moon and a box; 5 “second copy” two cylinders; 6 “change to it” an arrow from the first one to the second one, with a red question mark. The lines stay on the list. At “tea” a tea pot comes from the right, looks for a line, and finds none. At the last sentence the same list stands at two more shops: books, shoes.

1. On Monday, Kate writes a list. Which work does this database make for people?
2. The machine: one day a part breaks, and somebody must bring a new one.
3. The disk: each order needs some space. When the disk is full, the shop cannot save an order.
4. The updates: Postgres has faults too, and the repair comes as a small new version.
5. A copy each night, for the day when somebody deletes a row by mistake.
6. The second copy, and the change to it, for the day when the first server dies.
7. Not one line of this list is about tea. A shop for books has the same list.

### 5. Clean uniforms each day

**Picture:** Soft 3D: a restaurant with a kitchen, two cooks and one waiter in white uniforms. At “washing machine” an old washing machine in the back room, with soap and a tool box beside it. At “stops” water runs out of it, and the cooks stand there with grey spots on their uniforms. At “laundry” a small van stops at the door and brings a rail with clean uniforms; a second rail stands in the van.

1. Think of a restaurant. The cooks and the waiters need clean uniforms each day.
2. It can buy a machine that washes them. Then it needs soap, a repair, and somebody who knows it.
3. And when the machine stops on a Saturday evening, nobody has a clean uniform.
4. So the restaurant pays a laundry. It washes and repairs, and a second set is always ready.
5. The laundry does this work for one hundred restaurants, each day.

### 6. What the laundry does not know

**Picture:** The same restaurant. At “who is a cook” the rail with the uniforms has empty name labels, and the owner of the restaurant writes “cook”, “cook”, “waiter” on them. At “how many” a paper with “6 uniforms”. At “pays” a bill with two lines: “first set”, “second set”. At “a part of the work” two halves of one card: left “equal for all: wash, repair, second set”, right “only yours: who, what, how many”. At the last sentence a cook drops a cup on one uniform, the second set on the rail stays clean, and beside it stands a small flat database with two copies and a question mark.

1. But the laundry does not know who is a cook and who is a waiter.
2. The restaurant says who gets which uniform, and how many it needs.
3. It also pays for both sets, and one of them only waits.
4. A database is the same: one part of the work is equal for all, and one part is yours.
5. One thing is different. A mistake with one uniform does not touch the second set.
6. A mistake in a database does, and Kate will see it.

### 7. What is a managed database?

**Picture:** Two columns. Left “You rent a server”: a rack in a cloud, and on it one after the other “system”, “Postgres”, “updates”, “copies”, each with a small person Kate beside it. Right “You rent the database”: the same rack behind a closed white wall, the same four things, each with a small cloud. At “managed database” the name over the right column, then “RDS: Relational Database Service”. At “same commands” the line SELECT * FROM orders; goes from the shop through a small opening of the wall, and three rows come back. At “address” a sign on the wall: “address, user”. At “no way” the door to the machine is closed. A small note at the picture: “from the documentation”.

1. In a cloud, Kate can rent a server and put Postgres on it. Then the list is still her work.
2. Or she rents the database itself. Then the cloud looks after the machine, the disk and Postgres.
3. This is called a managed database. At AWS, its name is RDS, the Relational Database Service.
4. Relational means here: the data stands in tables. Inside is a real Postgres.
5. So the shop sends the same commands as before. Kate gets an address and a user for it.
6. But she gets no way into the machine. She cannot repair it, and she does not have to.

### 8. How large must it be?

**Picture:** One machine with three empty places: processor, memory, disk; each fills at its word, with one small sign of its job (work, the rows that you use often, all rows). At “together” a frame closes around processor and memory, and three sizes of this frame stand in a row, small, medium, large. At “instance class” the name. The small one comes to the front: “db.t4g.small: 2 processors, 2 GB memory”. At “one thousand orders” a sum on paper: 1 order: about 1 KB; 1,000 orders a day: about 1 MB a day; then the disk “20 GB” with a very thin line of tea orders at its ground. At the last sentence an arrow at the disk that goes only up.

1. Kate must still say how large it is, because AWS does not know how many people buy tea.
2. A processor does the work, memory holds the rows that it uses often, and the disk keeps all rows.
3. AWS sells the processor and the memory together, in fixed sizes. Such a size is an instance class.
4. Kate begins with the class small, because she can change it later: two processors, two gigabytes.
5. And the disk? One order needs about one kilobyte. So one thousand orders a day are one megabyte.
6. Twenty gigabytes, the smallest disk of this kind, are enough for years.
7. She begins small for a reason: she can make the disk larger later, but never smaller.

### 9. The database is a text

**Picture:** The editor with cloud/main.tf (lines 10 to 27 of the file, notes), dark, block by block at its word: the head line resource "aws_db_instance" "orders"; then identifier; then engine, engine_version, instance_class, storage_type, allocated_storage; then db_subnet_group_name, and at the right the network of d12, small, with the two private subnets lit in two zones; then username. At “password” an empty line with a red mark for a moment, “not here”; at “store” the line manage_master_user_password = true, and at the right a small safe with the sign of AWS.

1. Kate does not click on a website. She writes the database with Terraform, as a text.
2. One block says what must exist: one database, with the name teashop.
3. The next lines say how: Postgres, version eighteen, the small class, and twenty gigabytes.
4. One line says where: in the private subnets. Nobody can reach them from the internet.
5. The password does not stand here, because many people can read a text in Git.
6. The line, manage master user password, tells AWS: make one, and keep it in your store for secrets.

### 10. One to add

**Picture:** The black terminal, folder cloud, title “practice (moto)”. At the left on the laptop a small box “moto: answers like AWS, starts no database”; the real cloud of AWS far and pale, with a crossed line to it. typed: terraform plan. Then “# aws_db_instance.orders will be created”, some lines of the notes, “Plan: 1 to add, 0 to change, 0 to destroy.” Then the terminal is clear: terraform apply, “Apply complete! Resources: 1 added, 0 changed, 0 destroyed.”, and address = "teashop.aaaaaaaaaa.eu-central-1.rds.amazonaws.com". At “address” this line comes large under the terminal, with a colour for each part: name, some letters, region, rds.amazonaws.com. At the last sentence the shop with this address in its hand, and behind the address a white wall with no machine to see.

1. She tries it with no account. A small program on her laptop, moto, answers as AWS does.
2. It starts no database. It only keeps the settings, so Kate can see what her text asks for.
3. Terraform plan says: one to add. No other thing changes.
4. Terraform apply builds it. For a real one, AWS needs some minutes.
5. The result is an address: the name teashop, some letters, the region, and the service.
6. The shop gets this address. It does not know which machine stands behind it. Remember this.

### 11. The second copy follows

**Picture:** At the left one managed database, alone, with a small question mark at its machine. Then the laptop of Kate with two shipping containers (Postgres sign): db1 and db2, each with its table (5001 Assam, 5002 Sencha, 5003 Rooibos), and db1 with its journal, a small notebook. A label for the terminal: “stand-in: two Postgres on a laptop”. The terminal, folder laptop: docker compose up -d --build --wait, only its last line. At “one line” a line comes at the end of the notebook. At “sends” the line goes over to db2, and db2 writes the same row into its table. At “five thousand and four” the real command (psql INSERT), “INSERT 0 1”; the row 5004 Earl Grey in db1, its line in the journal, its way to db2. At “asks” SELECT * FROM orders; in db2 with the four rows.

1. One managed database is still one machine, and it can break too. So it needs a second copy.
2. How does a second copy work? Kate looks at it on her laptop, with two containers: db1 and db2.
3. In each one runs a Postgres, and db1 takes the orders.
4. Postgres writes each change into its journal first: one new line at the end.
5. Db1 sends each new line to db2, and db2 makes the same change in its own table.
6. Kate saves an order in db1: five thousand and four, Earl Grey.
7. Then she asks db2 for all orders, and the new one is there.

### 12. Is the second copy late?

**Picture:** Calm and large, an example with three small numbers. db1 at the left, db2 at the right, and a way between them. Orders 1, 2 and 3 go into db1, and at each one a phone gets “saved”. At “already” the lines 1 and 2 arrive in db2; line 3 is still on the way. At “dies” db1 goes dark, and line 3 vanishes on its way; the phone of order 3 still says “saved”, now in red. Then back to the start, only with order 3: the line goes to db2 first, an “I have it” comes back, and only then the phone gets “saved”, green. At “synchronous” the name. At the last sentence a small clock on the way there and back.

1. The line needs some time for its way. Is this a problem? Look at three orders.
2. Db1 saves one, two and three, and tells each customer: saved.
3. The lines one and two are in db2 already. Line three is still on its way.
4. Now db1 dies. Customer three read the word saved, but this order is lost.
5. So db1 must wait. It says saved only when db2 also has the line on its disk.
6. This is called synchronous: a change counts only when both copies have it.
7. It has a price. Each order now waits for the way to db2 and back.

### 13. What is a standby?

**Picture:** db1 and db2 as in step 11. The terminal: the INSERT of order 5005 to teashop-db2, then “ERROR: cannot execute INSERT in a read-only transaction”. At “read-only” an eye and a crossed pen at db2. At “split brain” the two different rows 5004 of step 3 come back for a moment, small and grey, with “cannot happen”. At “standby” the name over db2. At the last sentence the wall of the cloud: db1 has an opening, the standby has none; a small note “from the documentation”.

1. Db2 has all the orders. Can it also take some of them? Kate sends a new order to db2.
2. Db2 refuses: cannot execute insert in a read-only transaction. You can read, but not write.
3. This is a protection. If only one copy takes orders, a split brain cannot happen.
4. So db2 has one job: it follows, and it waits for the day when db1 fails.
5. Such a copy is called a standby.
6. The standby of AWS is even more quiet. It does not answer any question before that day.

### 14. One line, and a second zone

**Picture:** The map of the region Frankfurt from d12: zone a and zone b, each with its own power sign. The database in zone a. At “beside” a second one comes into zone a, and both go dark at “one loss of power”. Then it stands in zone b. The editor with the new line multi_az = true, a green plus. The terminal, title “practice (moto)”: terraform plan, “~ multi_az = false -> true”, “Plan: 0 to add, 1 to change, 0 to destroy.” At the last sentences the way of the journal lines between the two zones, there and back.

1. Where must the standby stand? Not beside the first one, because one loss of power stops both.
2. A zone is one or more data centres with their own power. So the standby needs a second zone.
3. In the text of Kate, this is one line: multi_az equals true. AZ means availability zone.
4. Terraform plan says: one to change. This setting goes from false to true.
5. She rents no second server, and she copies nothing. AWS does both.
6. AWS also makes the first copy wait for the second one, as db1 waits for db2.

### 15. What does the second copy cost?

**Picture:** A bill on paper, line by line at its word. “db.t4g.small, one hour: $0.037”. “720 hours: $26.64”. “20 GB disk, one month: $2.74”. “One zone: $29.38”. At “two times” a second column: “Two zones: $58.76”. A small note: “Frankfurt, price file of AWS, December 2026”. At “five hours” a second paper at the right with “Example” on it: 5 hours x $200 = $1,000. At the last sentence $1,000 : $29.38 = 34 months, as a row of 34 small calendar sheets.

1. The standby only waits, but Kate pays for it. How much is this?
2. In Frankfurt, one hour of the small class costs three point seven cents.
3. A month has seven hundred and twenty hours. This makes twenty-six dollars and sixty-four cents.
4. With the disk, one zone costs about twenty-nine dollars a month. Two zones cost double.
5. So the second copy costs about twenty-nine dollars a month. Is it worth this?
6. Say the shop sells tea for two hundred dollars in an hour. Then the five hours cost one thousand.
7. This money pays for the second copy for thirty-four months, almost three years.

### 16. What is a failover?

**Picture:** The laptop again, label “stand-in”. db1 green, db2 pale “standby”. The terminal, folder laptop. typed: docker kill teashop-db1; it prints teashop-db1, and db1 goes dark. At “promote” the command docker exec teashop-db2 psql -c "SELECT pg_promote();" with its answer “t”; db2 gets its full colour, and the word standby goes away: “main copy”. At “five thousand and five” the INSERT, “INSERT 0 1”, and the row 5005 Assam in db2. At “failover” the name with a large arrow from db1 to db2.

1. Now Kate plays the Sunday on her laptop. With docker kill, she stops db1 at once.
2. Db2 has all orders, but it still only waits. Nobody told it that its day is here.
3. The command for this is pg_promote. It says: you are the main copy now.
4. Postgres answers with a t, for true. Now Kate sends the new order again.
5. This time, db2 saves it.
6. Such a change is called a failover: the first one fails, and the second one takes over.
7. This is the change that nobody was able to make on that Sunday.

### 17. The name stays

**Picture:** The shop at the left with a small paper in its hand: “teashop-db”. In the middle a book of addresses with one line: teashop-db = 172.31.79.11. At the right db1 (…11, dark) and db2 (…12, green). At “gives the name” the line in the book changes to 172.31.79.12, and the arrow from the book turns from db1 to db2. The terminal: docker network connect ... (commands.txt), then docker exec teashop-shop getent hosts teashop-db with “172.31.79.12 teashop-db”. At “AWS” the long address of step 10 stands in the hand of the shop, and the same book has the sign of DNS.

1. Db2 works. But does the shop ask it? It knows only the name teashop-db, and no address.
2. Behind a name stands an address. Until now, it ended with eleven, and this was db1.
3. Kate gives the name to db2. Now the same name leads to the address with twelve at its end.
4. Nobody changed a line in the shop. The name stays, and the place behind it is new.
5. AWS does it in the same way. The long address of the database stays the same.
6. Only its entry in the DNS changes. The DNS is the address book of the internet.

### 18. Who sees that the first one is dead?

**Picture:** The watcher as a small program between db1 and db2, with an eye and a clock. At “each second” small questions “are you there?” go to db1 and come back green. Then db1 goes dark, and three questions come back empty: (1), (2), (3). The terminal: ./takeover.sh with its real lines (notes), line by line at the words: no answer (1), (2), (3), “db1 is off”, “db2 takes orders”, “the name teashop-db leads to db2”. At “turns db1 off” a switch at db1 goes down, large. At “first off, then on” the two switches with the numbers 1 and 2.

1. By hand, this needs a person at a desk. On a Sunday, a program must do it.
2. Kate has a small watcher for this, takeover.sh. It asks db1 each second: are you there?
3. One missing answer can be chance, and with ten, customers wait too long. So it waits for three.
4. Then it turns db1 off, also when db1 already looks dead. So db1 can never take an order again.
5. Only after this, it tells db2 to take over, and gives it the name.
6. First off, then on. This order prevents the split brain, and Peter had it only in his head.
7. With two zones, AWS watches the database for you, day and night. It does not say how.

### 19. The shop holds the old connection

**Picture:** Two terminals: left the shop, right the watcher, both with the label “stand-in”. Left: docker exec teashop-shop python shop.py 20 --keep. A row of small orders goes to db1, a tick for each. At “stops db1” db1 goes dark; the orders after it get a red cross, one after the other. Right: db2 takes over after some seconds, green, and the orders still fail. Left at the end: “23 orders saved, 76 orders lost”. At “connection” a line between the shop and db1, and its end at db1 hangs in the air; the name in the book already leads to db2.

1. What does the shop feel? Kate starts a small one that sends orders for twenty seconds.
2. The watcher runs too, and after about five seconds, she stops db1.
3. The shop says: twenty-three orders saved, seventy-six orders lost.
4. But db2 was ready after some seconds. Why did the shop lose the other orders too?
5. At its start, it opened one connection: an agreement between two programs that they talk.
6. The program at the other end is dead, so this agreement is dead too.
7. The name leads to db2 now, but the shop never looks up the name again.

### 20. A new connection

**Picture:** The same two terminals. In the code of the shop, two small lines light up as a picture: “error? 1. new connection 2. the same order again”. Left: docker exec teashop-shop python shop.py 20, “connected: teashop-db is 172.31.79.11”, the line with the error, “connected: teashop-db is 172.31.79.12”, “84 orders sent, 0 lost, 84 new rows in the table”, “the longest wait of an order: 3.0 s”. Above it a line of time of 20 seconds with a dot for each order: a gap of about three seconds after second five, and no red dot. At the last sentence the wall of the cloud, and the shop stands in front of it, on the side of Kate.

1. So after an error, the shop must open a new connection, and send the same order again.
2. For the new connection, it must look up the name again. So it finds db2.
3. Kate starts the shop one more time, and stops db1 again.
4. It sends eighty-four orders, and none is lost.
5. One order waited for about three seconds. This is the gap that a customer feels.
6. No cloud can do this part for you, because the connection belongs to your program.

### 21. A dead machine says nothing

**Picture:** Left: db1 with a small flag “I stop now” that goes to the shop; right: a machine with no power, and nothing comes. At “cuts” the cable between the shop and db1 is cut, and db1 still has its light (the command stands in try.sh). The terminal: ./try.sh silent --no-limit with “the shop still waits after 40 seconds, so I stop it”. A clock at the shop goes round. At “limit” two cards: too short, too long. Then a short bar “good answer: less than 1 s” and a longer one “limit: 5 s”. The terminal: ./try.sh silent, only its lines “0 lost” and “the longest wait of an order: 5.9 s”.

1. In this test, the shop got an error at once, because the laptop told it that db1 is gone.
2. A machine with no power tells nobody. The shop gets no error, only silence.
3. So Kate cuts the network of db1. After forty seconds, the shop still waits for an answer.
4. The shop needs a limit. Too short, and a slow answer counts as dead. Too long, and customers wait.
5. A good answer comes in less than one second. So Kate sets the limit to five seconds.
6. Then the shop gives up, and opens a new connection. The longest wait is now about six seconds.

### 22. The answer that got lost

**Picture:** The way of one order in four small pictures, one after the other: 1 order goes to db1; 2 db1 and db2 both write it; 3 db1 goes dark; 4 the answer “saved” falls on its way to the shop. The shop has a question mark: “saved?”. At “two orders” the table with 5028 Sencha and 5029 Sencha, red, and two parcels. At “one time” the number 5028 stands at the order before it leaves the shop; both tries carry 5028, and at the table the second one meets the row and stops, green. The terminal: ./try.sh worst with “order 5028 was there already” and the line “... 0 lost ...”.

1. Now the worst moment. An order is in both copies, and then db1 dies before it can say saved.
2. The shop gets no answer. It cannot know that the order is safe, so it sends it again.
3. Is the order in the table two times now? This depends on its number.
4. If each try gets a new number, there are two orders, and the customer gets two parcels.
5. So the shop chooses the number before the first try. In the table, a number comes only one time.
6. Kate tests this moment, and the shop says: order five thousand and twenty-eight was there already.
7. No order is lost, and no order is there two times.

### 23. One to two minutes in the real cloud

**Picture:** Two lines of time with the same scale. Upper one “laptop, stand-in”: about three seconds, a very short piece. Lower one “AWS, from its documentation”: 60 to 120 seconds, a long piece with a soft end. At “five seconds” the first try of the shop on the lower line, with no answer, red; at “tries” small tries along the full piece, and the last one is green. The terminal is only a card here, not a run: aws rds reboot-db-instance --db-instance-identifier teashop --force-failover, with the note “for the real AWS”. At the last sentence the card of Kate with the line “test the failover: Kate”.

1. The laptop needed some seconds. But AWS has real machines in two zones, so look at its own number.
2. The documentation of AWS says: typically sixty to one hundred and twenty seconds.
3. A very large change that is not complete can make it longer.
4. Five seconds is the limit for one try. So the shop waits, and tries again for some minutes.
5. Does it really do this? Kate can force a failover of the real one, with one command.
6. She does this in a quiet hour, and looks at her shop.
7. AWS changes to the second copy. Only you can test if your program can live with it.

### 24. The wrong command goes to both

**Picture:** The laptop with db1 and db2 again, three rows each. The terminal: docker exec teashop-db1 psql -c "DELETE FROM orders;", “DELETE 3”. The three rows go out in db1. At “line” the line “delete all” goes through the journal way to db2, and the three rows go out there too. Then the question to db2: “count”, “0”. At “protects” two cards: “dead machine” with a green tick, “wrong command” with a red cross. At the last sentence a box with the sign “yesterday” stands apart from both.

1. Is the data safe now? Kate makes a mistake on purpose. In db1, she types: delete from orders.
2. She forgets the part with WHERE, so this means all rows. Postgres deletes three orders.
3. The standby is still good, she hopes. She counts the orders in db2: zero.
4. Why? The delete is a line in the journal too, and db2 follows each line.
5. It does not know which line is a mistake.
6. So a standby helps against a dead machine, and not against a wrong command.
7. For this, you need something that keeps yesterday: a backup.

### 25. For how many days?

**Picture:** A line of days, seven small boxes “copy” and under them the journal as a thin band. At “each moment” a finger slides along the band and stops anywhere. The terminal, title “practice (moto)”: the question aws rds describe-db-instances ... BackupRetentionPeriod, and its answer 0. At “zero” all seven boxes go away, red. Three cards side by side: “Terraform: 0”, “command of AWS: 1”, “website: 7”. Then the editor with backup_retention_period = 7, a green plus, and the plan: “~ backup_retention_period = 0 -> 7”. The seven boxes come back, green.

1. RDS can make this backup for you: a copy each day, and the journal after it.
2. With a copy and the journal, you can go back to each moment, as after a wrong command.
3. For how many days? Kate wrote nothing about it, so she asks the practice cloud. It says: zero.
4. Zero days means no backup at all, and Terraform gave no warning.
5. With the command of AWS, the same gap means one day. On the website, it means seven.
6. So never leave this line out. Kate writes seven days, because some mistakes show only days later.
7. The largest value is thirty-five. But more days need more space, and this can cost money.
8. Now the plan says: from zero to seven.

### 26. The way back is a second database

**Picture:** A line of time with 14:30:00 “all orders deleted” (red) and 14:29:59 (green). The terminal, title “practice (moto)”: the command of commands.txt, broken with \, and its answer "teashop-back.aaaaaaaaaa.eu-central-1.rds.amazonaws.com". Two databases side by side: teashop (empty table, still there) and teashop-back (three rows, green), each with its own address. At “still asks” the arrow of the shop goes to the empty one; then Kate gives the shop the new address, and the arrow turns. At “five minutes” a short grey piece at the end of the line of time: “not there yet”.

1. Say the wrong command came at half past two. Kate wants the second before it.
2. She asks for a restore to a point in time, with the old name, a new name, and the time.
3. AWS does not change the old database. It builds a new one beside it, with a new address.
4. So Kate can look at both, and nothing is lost while she looks.
5. But the shop still asks the old address. This time, Kate must change it by hand.
6. And the last minutes can be missing, because AWS saves the journal every five minutes.
7. Moto brings no rows back. Only a test of your own can say how long a real one needs.

### 27. The database that nobody can delete

**Picture:** The editor with the new line deletion_protection = true, a green plus. The terminal, title “practice (moto)”. typed: aws rds delete-db-instance --db-instance-identifier teashop --skip-final-snapshot. The answer: “Cannot delete protected DB Instance, please disable deletion protection and try again.” In front of the database a closed green guard. At “two steps” two small cards: “1 take the line out, a colleague reads it”, “2 delete”.

1. One command is still dangerous: the one that deletes the database itself.
2. So Kate adds one more line, deletion protection equals true, and applies it.
3. Then she tries to delete the database, in the practice cloud.
4. The answer is no: cannot delete protected DB instance.
5. Who really wants it must first take this line out of the text, and a colleague reads this change.
6. So one wrong command in the wrong terminal is not enough any more.

### 28. The hour of the updates

**Picture:** A week as seven columns with 24 hours, and the orders of the Teashop as a soft hill in each day (an example). At “chose one” a small red window at Wednesday 06:38 to 07:08, in the morning hill. At “nine” a second, dashed one at 21:00 on Thursday, in the evening hill, with the source “documentation of AWS”: 21:00 to 05:00 UTC in Frankfurt. At “quiet” the window moves to Monday 03:00 to 03:30, in the valley, green. The editor line maintenance_window = "mon:03:00-mon:03:30" and the plan line “"wed:06:38-wed:07:08" -> "mon:03:00-mon:03:30"”. A small note “UTC”. At the last sentence a bar that begins in the window and goes over its end.

1. The cloud also installs the updates, and some of them need a short stop of the database. When?
2. You give it half an hour in each week. This is called the maintenance window.
3. Kate chose none, so the practice cloud took one: Wednesday, at six thirty-eight.
4. The real AWS picks one at random. It can be nine in the evening, when customers still order tea.
5. She looks at her orders. The quietest time is Monday, at three in the morning.
6. She writes this into the text. The clock is UTC, the world time.
7. The window says when an update begins. A large one can take longer.

### 29. The card with names

**Picture:** The plant card of the opening, large, and beside it the list of step 4. Each line gets its name at its word. Green with a small cloud: “machine”, “system and Postgres updates”, “copy each day”, “second copy and the change to it”. Then with the small Kate: “tables and users”, “slow questions”, “the shop: new connection, limit, number”. Then a third group “Kate chooses, the cloud does”: “size”, “days”, “window”, “limit of the disk”. At “test” the last two lines with a date: “test the failover”, “test the way back”. No line stays empty.

1. Now Kate takes her list again, and writes a name beside each line.
2. The machine, the updates, the copy each day, and the change to the second copy: the cloud.
3. The tables, the users, and each slow question to the database: Kate. The cloud does not know tea.
4. The size, the days and the window: Kate chooses, and the cloud does it.
5. The full disk is here too. The cloud makes it larger, but only up to a limit that you write.
6. Two tests get a date: the failover, and the way back.
7. A line with no name is the next long Sunday.

### 30. When do you run it yourself?

**Picture:** Two bills side by side. Left “two rented servers, two disks: $31.46 a month”. Right “managed, two zones: $58.76 a month”. Between them “$27.30”. At “list” the list of step 4 lies on the left bill, with a clock. At “extension” a Postgres with a small extra piece that does not fit through the wall. At “many databases” a row of twelve cylinders and a team of three people. At the last sentence one small container with a box “backup, tested” beside it.

1. Is a managed database always better? Look at the price of the other way.
2. Two rented servers of this size, with two disks, cost about thirty-one dollars a month.
3. The managed one costs less than thirty dollars more. For this money, the cloud does the list.
4. In most teams, the work costs more than that. But some teams have good reasons to run their own.
5. You need an extension, an extra part for Postgres, or a right that the cloud does not give.
6. Or you have many databases, and people who do this work each day.
7. And for a test or a small tool, one Postgres in a container and a tested backup are enough.

### 31. Dos and don’ts

**Picture:** Two columns, green and red, one line at a time, short: Do “two zones for the live shop”, “write the days”, “test the failover”; Don’t “no public address”, “no password in the code”, “no standby as a backup”. Each with its small picture from the film.

1. Some rules for your own database.
2. Take two zones for a live shop, because one machine and one building can fail.
3. Write the days of the backup down, because the number depends on the tool.
4. Force a failover in a quiet hour, because only then you see what your program does.
5. Do not give the database a public address, because only your shop must reach it.
6. Do not write a password into the text, because Git keeps it for all who read it.
7. And do not take a standby for a backup, because it follows each mistake.

### 32. A quiet Sunday

**Picture:** Kate in the park again, calm, the phone in her hand. The clock 11:00; a short line “failover started”, two minutes later “failover completed”. The orders on the phone: a gap, then new ones. At “Monday” she reads it on her laptop with a cup of tea. At “your turn” the plant card with three empty lines, and at each question its line lights up: “Who updates it?”, “Who brings it back?”, “Who comes on Sunday?”. At the end the claim, large.

1. Look at the Sunday of Kate one more time.
2. The disk dies. The cloud gives the work and the name to the second copy.
3. After about two minutes, the shop has a new connection, and the customers order tea again.
4. Kate reads about it on Monday.
5. Now it is your turn. Write a card for one database that you use.
6. Who updates it? Who brings it back? And who comes on Sunday?
7. The cloud takes care of the machine. Your data, your questions and your settings stay your work.
