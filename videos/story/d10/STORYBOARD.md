# Names, addresses and ports: storyboard

**Claim:** A name leads to an address, and a resolver keeps this address for a time. After a move, the old server must send all orders on.

**The idea:** Laura orders a book on the morning after the shop moved to a new server. The resolver of her mobile network still has the old address, and the old server still runs, so it takes the order and nobody sees it. A move to a new flat shows the parts one time, in steps 3 and 4. After that, the story is only the work of Sam: he finds the old address in the cache and the two lost orders on the old server, tests the port of the new one, lets the old server send all on, and makes a plan for the next move.

| Real thing | In the story |
|---|---|
| The name of the shop | Your name |
| DNS | The address book of the town |
| The answer in the cache | The note of the friend |
| The time to live | How long the friend can use the note |
| The IP address | The street and the house |
| The port | The number of the door in the house |
| The old server that sends requests on | The post, which brings letters to the new house |

## Where the comparison stops

1. You can call a friend and tell the new address. Nobody can call the cache of a network: it asks again only when the time is over. Step 4 says this. The owner of a resolver can empty it, as Sam does in the office.
2. The Bookshop, Laura, the orders and the times of the day are examples. The addresses 203.0.113.x are reserved for documents (RFC 5737), and the lab uses them in a closed network of containers.
3. Each terminal line comes from a real run with NSD 4.8.0 (name server), Unbound 1.19.2 (resolver) and nginx 1.24.0 in containers (redo/brief/runs/d10). The clock of the containers was set forward, so the count of 24 hours is real for the resolver, but the test did not need a day.
4. One day is the rule for a cache that obeys the record. Some programs keep an address for longer, for example until their next start, and an open connection stays open. So the old server stops only when its log stays empty.
5. The firewall of the test drops the messages. Other firewalls refuse them, and then the answer is “refused”. The database in the test is only a small program that listens on port 5432.
6. For step 19, no message to Laura was sent. The text on her phone is an example.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | An order that nobody sees |  | 39 s |
| 2 | In the office, all is well |  | 38 s |
| 3 | The address book and the note | Street | 32 s |
| 4 | The letter in the old house | Street | 30 s |
| 5 | What is a server? |  | 35 s |
| 6 | What is a network? |  | 44 s |
| 7 | What is an IP address? |  | 44 s |
| 8 | What is DNS? |  | 31 s |
| 9 | What is a record? |  | 39 s |
| 10 | What is a cache? |  | 35 s |
| 11 | What is the time to live? |  | 39 s |
| 12 | The life of one old answer |  | 39 s |
| 13 | The orders on the old server |  | 34 s |
| 14 | What is a port? |  | 39 s |
| 15 | What is a connection? |  | 42 s |
| 16 | Is the port open? |  | 31 s |
| 17 | Refused, or no answer |  | 35 s |
| 18 | The full path in one picture |  | 30 s |
| 19 | The error names the part |  | 45 s |
| 20 | The old server sends all on |  | 37 s |
| 21 | Two orders move by hand |  | 39 s |
| 22 | A move with no lost order |  | 39 s |
| 23 | Do you need this plan? |  | 35 s |
| 24 | Dos and don’ts |  | 39 s |
| 25 | The order arrives, and your turn |  | 39 s |

Total: about 15:29.

### 1. An order that nobody sees

**Picture:** Laura on the street in the morning with her phone (customer-street). The large phone shows the page of the Bookshop: “The Blue Harbour”, “18.00”, a button “Buy”; at “pays” the line “Paid”, at “confirmation” the text “Thank you. Your order is 3120.” Signs: Expected “Order at new server” (green), Wrong “Order at old server” (red), at “never”. Behind the scene, at “moved”: an old telephone book, open, straight and large, at the page “www.bookshop.example”. The number under the name is “203.0.113.20”; at “old address” it gets red. A small note in the corner of the page says “use this page for 24 hours”. At “took her order” a parcel slip “Order 3120” slides to a small dark server with the word “old”, and no person stands there. At the title the same page has the number “203.0.113.80” in green with a tick, and the note says “use this page for 60 seconds”. Small note: “Example addresses”.

1. Laura orders a book on her phone this morning, and she pays for it.
2. She gets a confirmation. But this book will never come.
3. Yesterday evening, your bookshop moved to a new server.
4. The mobile network of Laura still had the old address, and the old server was still on.
5. So it took her order and her money. No error came, and nobody looks at this server any more.
6. The address book of the internet is called DNS, and each answer in it has a time to live.
7. In this video, you see how a name gets an address, how long it lives, and which step fails.

### 2. In the office, all is well

**Picture:** Sam at his desk at the left. At “support” a message on his screen: “Laura asks: when does my book come? Order 3120.” Then the terminal on the new server, in the folder shop: tail -n 3 /data/orders.txt, output three lines (notes). At “Paul” the last line gets a blue mark: “3120 08:03 Paul The_Night_Train 12.00”. At “not in the list” the name Laura stands under the list with a red cross. At “opens the shop” the browser of Sam with the page of the Bookshop and a green tick. At the last sentence the phone of Laura and the laptop of Sam stand side by side, with the same name www.bookshop.example over them, and two arrows go to two different places; the right end of the arrow of Laura is a question mark.

1. Sam is the engineer of the shop. He moved it yesterday, at seven in the evening.
2. Now it is ten in the morning, and the support team writes to him.
3. Laura asks when her book comes. Her order has the number thirty-one twenty.
4. Sam reads the orders on the new server. Thirty-one twenty is there, but it belongs to Paul.
5. The order of Laura is not in the list.
6. He opens the shop on his laptop, and all is well. No alarm came in the night.
7. Laura uses the same name for the shop as Sam. How can she get to a different place?

### 3. The address book and the note

**Picture:** Soft 3D: a street with two houses. At the left the old house with the number 20, at the right the new house with the number 80. A person carries a box from the old house to the new one at “move”. At “address book” a large book on a stand, with one line: a name and a house. At “looks up” a friend reads the book, at “note” the friend writes a small note. At “one day” the note gets a small clock. At “door” the front of a house lights up: several doors with numbers, one of them is blue. No red here.

1. You move to a new flat. In the address book of your town, you change the line with your name.
2. A friend wants to send you a letter. She looks up your name and finds the street and the house.
3. She does not go to the book for each letter. She writes the address on a small note.
4. The book says how long she can use this note: one day.
5. Many people live in the house, so she also writes the number of your door on the letter.

### 4. The letter in the old house

**Picture:** The same street. At “one hour before” the note in the hand of the friend shows the house 20 and gets a red edge. The letter goes to the old house and falls into an old letter box; it stays there. At “nothing comes back” the friend waits with a calm face and the person in the new house looks at an empty box. At “post” a post worker takes the letter from the old house and carries it to the new house, with a green tick. At “computer” the note grows and its clock runs to zero, then the note falls into a paper bin.

1. But your friend looked up your name one hour before you moved.
2. Her note has the old house on it, so her letter goes there and stays in the old box.
3. It does not come back to her. She thinks that all is well.
4. For such letters, you ask the post to bring them from the old house to the new one.
5. You can also call your friend. But nobody can call the note in a computer. Its time must end.

### 5. What is a server?

**Picture:** Flat again. The phone of Laura at the left, a server as a rack at the right with the sign of the Bookshop. At “question” a message goes to the rack, at “sends back” the page “The Blue Harbour” comes to the phone. At “old server” the rack gets the name “old”. At “copied” a second rack, “new”, comes under it, and the shop program and a list “orders” move into it as copies. At “two servers” each rack has its own list of orders, open beside it. The old rack has a small green light: it is on.

1. The shop is a program. It must run on a computer that is always on.
2. A computer that waits for questions and answers them is called a server.
3. Laura taps a book. The question of her phone is called a request. The server sends back the page.
4. Until yesterday, all this was on the old server. Sam copied the shop and its orders to a new one.
5. He did not stop the old server, because he wanted a way back.
6. So now two servers have the same shop, and each one has its own list of orders.

### 6. What is a network?

**Picture:** The phone of Laura at the upper left, the servers of the shop at the right, and nothing between them: at “How” a dashed line with a question mark. At “office” a frame with three laptops and a small box comes at the lower left; at “cable” lines join them to the box. At “send” a letter goes from one laptop to an other one, through the box. At “network” the frame gets this name. At “not” a letter waits at the box, for a computer outside. At “router” the box gets its name, a second router comes in the middle, and the letter goes to it. At “right” the third router stands at the servers, and the letter arrives. At “mobile” the phone gets its own frame and its own router, joined to the middle. At “internet” one large frame closes around all.

1. The server does not stand beside Laura. How does her question get there?
2. Begin small. In the office, three computers are joined to one small box, by cable or by radio.
3. Each one can send a message to the other two. Computers that are joined like this are a network.
4. Now one of them has a message for a computer that is not in the office.
5. The small box is a router. It passes the message on to a router of the next network.
6. This one passes it on too, until the message comes to the right network.
7. The mobile network of Laura has its routers too, and they are joined to the others.
8. All these networks together are the internet.

### 7. What is an IP address?

**Picture:** The two racks of the step before. At “number” the word “IP address” stands large, and under it “203.0.113.20” in four fields with points between them; each field lights up one after the other. At “ends with twenty” this number moves to the old rack, at “eighty” the number “203.0.113.80” to the new rack; the last fields are blue. At “same” the first three fields get one frame, with “the same network” under it. Then a message as an envelope with the line “to: 203.0.113.20”; it goes along a line of three small routers to the old rack. At “does not ask” a router reads only the line “to”. Small note: “Example addresses”.

1. How does a router know for which computer a message is? The message needs an address.
2. So each machine on a network has a number, the IP address. IP is short for internet protocol.
3. It has four parts, and each part is a number from zero to two hundred and fifty-five.
4. The address of the old server ends with twenty. The address of the new one ends with eighty.
5. The first three parts are the same, because the two servers stand in the same network.
6. Each message has the address of its receiver on it. A router reads it and passes the message on.
7. With the old address on it, a message goes to the old server. The network does not ask why.

### 8. What is DNS?

**Picture:** The phone of Laura with the address line of the browser: www.bookshop.example. At “numbers” a question mark between the name and the two racks. At “address book” an open book comes into this place, with the title “DNS”. The name goes in at the left, the number 203.0.113.20 comes out at the right, at its words. At “new entry” the number in the book changes to 203.0.113.80 and the name does not move. At “without” three phones, each with a paper of numbers, one line of them crossed out in red.

1. But Laura did not type a number. She typed the name of the shop.
2. People remember names, and machines need numbers.
3. DNS, the domain name system, is an address book. You give it a name, and it gives you an address.
4. The phone asks for the address before it sends the first message to the shop.
5. When the shop moves, the number in the book changes, and the name stays.
6. Without this book, each customer must learn a new number after each move.

### 9. What is a record?

**Picture:** A small server with an open book in it: “name server of the shop”. Its page grows. One line comes in four parts, one after the other at the words: “www.bookshop.example.”, “86400”, “A”, “203.0.113.20”, with the small titles name, time, type, address. At “yesterday at seven” the last part changes to “203.0.113.80”. Then the terminal in the folder shop: dig @203.0.113.10 +noall +answer www.bookshop.example, output “www.bookshop.example. 86400 IN A 203.0.113.80”; the address gets a green mark at “new address”. At the last sentence the phone of Laura stands at the other side with the old number and a question mark.

1. Who writes this book? Each owner of a name writes the page for this name.
2. The page is on a computer that is called a name server. Sam looks after the page of the shop.
3. One line on it is called a record. It has the name, a time, a type, and the address.
4. The type A means that the answer is an address with four parts.
5. Yesterday at seven, Sam changed this one line, from twenty to eighty.
6. He asks the name server now, with the tool dig. The new address is there.
7. So the book is right. Why does Laura not get the new address?

### 10. What is a cache?

**Picture:** From left to right: three phones, one of them of Laura; a server with the word “resolver of the mobile network”; the name server with the open book. At “asks a helper” a question goes from a phone to the resolver. At “one time” one question goes on to the name server, and the answer comes back. At “keeps” the answer lies as a note in a small drawer of the resolver, with the word “cache”. The questions of the next two phones get their answer from the drawer, and nothing goes to the name server. At “office” a second resolver with the word “office” comes below, small, with the laptop of Sam. At “does not hear” the line in the book changes to 80, and the note in the drawer still says 20 (red).

1. The phone does not ask the name server itself. It asks a helper, the resolver.
2. The mobile network of Laura has a resolver. The office of Sam has a different one.
3. The resolver asks the name server one time, and then it keeps the answer.
4. This store of answers is called a cache. The next phone gets its answer from there.
5. Without a cache, each phone in the country asks the name server of this one shop.
6. But the resolver does not hear of a change. It gives the old answer, until its time is over.

### 11. What is the time to live?

**Picture:** The record of step 8, small at the top: the part “86400” is blue, and at “one day” the words “1 day” stand under it. The terminal, title “office”. typed: dig +noall +answer www.bookshop.example. Output “www.bookshop.example. 32400 IN A 203.0.113.80”, the address green at “new address”. At “mobile network” the phone of Sam stands beside his laptop with the sign of a hotspot, and the title of the terminal says “mobile network”; the old lines go away. The same command (not typed), output “www.bookshop.example. 28800 IN A 203.0.113.20”; the address red at “old address”. At “eight hours” a card “28,800 seconds = 8 hours”. At “seconds later” the command again, output with “28795”; the two numbers get a mark.

1. How long is this time? The record says it, in seconds.
2. This number is the time to live. For the shop, it is eighty-six thousand four hundred: one day.
3. Sam looks at it. He types dig, two options for a short answer, and the name of the shop.
4. In the office, the new address comes, because he emptied the cache of the office after the move.
5. Then he connects his laptop to the mobile network, and asks the same question.
6. Now the old address comes. Twenty-eight thousand eight hundred seconds are left: eight hours.
7. A few seconds later, the number is smaller. The cache counts down.

### 12. The life of one old answer

**Picture:** One line of time over the full width, from 18:00 to 18:00 on the next day. At each word one mark comes, and nothing stands there before: 18:00 “the resolver asks” with the note 203.0.113.20; 19:00 “the move”, over it the book with 203.0.113.80; 08:10 “Laura orders”, with her phone; 10:00 “Sam asks”; 18:00 “the time is over”. A red bar “old address” grows from the first 18:00 to 08:10, then on to 18:00. After it a short green bar “new address”. At “fourteen hours” the length from 18:00 to 08:10 gets a small measure “14 h 10 min”. At the last sentence the part from 19:00 to 18:00 gets a frame.

1. The resolver of the mobile network asked at six in the evening, one hour before the move.
2. It got the old address, and it can keep this answer for one day.
3. At seven, Sam changed the record. The resolver did not hear of it.
4. At ten past eight in the morning, Laura ordered. The answer in the cache was fourteen hours old.
5. So each phone in this network went to the old server.
6. At six in the evening, the time is over. The resolver asks again, and gets the new address.
7. So after a move, an old answer can live for one full time to live.

### 13. The orders on the old server

**Picture:** The old rack in the middle, dark around it, with its green light. The terminal, title “old server”, folder shop: tail -n 3 /data/orders.txt. Output: “3118 18:47 Clara A_Garden_in_May 15.50”, “3119 21:32 Omar Maps_of_the_North 24.00”, “3120 08:10 Laura The_Blue_Harbour 18.00”. At “two orders” the last two lines get a red mark, and a line “19:00 the move” stands over them. At “two times” the last line of the new server from step 2 comes beside it: “3120 08:03 Paul The_Night_Train 12.00”, and the two numbers 3120 get a red mark. At “error is loud” a red error card with a bell; at “silent” the old rack with its green light and no bell.

1. If no server stands at the old address, an error comes. But the old server answered.
2. It had the full shop, and it took each order that came.
3. Sam reads its list of orders with the command tail. It shows the last lines of a file.
4. Two orders came after the move. Omar ordered in the evening, and Laura in the morning.
5. The two servers counted on from the same number. So order thirty-one twenty is there two times.
6. An error is loud, and somebody looks. A healthy old server is silent.

### 14. What is a port?

**Picture:** The new rack grows until it fills the middle, open: three programs in it, each behind a small door with a number: the shop with “443”, the database (the sign of PostgreSQL) with “5432”, the login of Sam with “22”. At “address” the line “203.0.113.80” leads to the rack. At “port” the numbers of the doors light up. At “shop” a message goes to the door 443, at “database” the door 5432 lights up. At “browser” the address line of the browser of Laura: “https://www.bookshop.example”, with a grey “:443” behind it. At the last sentence “203.0.113.80:443” stands large, in two colours.

1. Sam wants the old server to send each order on to the new one. An address alone is not enough.
2. Many programs run on one server: the shop, the database, and the login for Sam.
3. The address finds the machine. The port is a number that finds the program on it.
4. A program listens on its port. The shop listens on port four hundred and forty-three.
5. This is the port for HTTPS, the protected way to send web pages. The database has its own port.
6. Laura never types a port, because the browser adds it.
7. Address and port together lead to one program on one machine.

### 15. What is a connection?

**Picture:** The old rack at the upper left, the new rack at the upper right with its door 443, and a line down from each of them. At “order” an order waits at the old rack. At “lost” the order gets lost on its way (red). At “question” the first arrow: “Do you listen?”. At “yes” the arrow back: “Yes, I listen”. At “order” in sentence 4 the third arrow: “Order 1”. At “connection” a frame closes around the arrows, with this name. At “counts” the orders get the numbers 1 and 2; order 2 gets lost, and it goes out again. At “rules” a card “TCP”. At “price” the first two arrows get a clock.

1. Can the old server send an order now? It has the address and the port.
2. But perhaps nobody listens there. Then the order gets lost, and a shop must lose no order.
3. So it first sends a short question: do you listen?
4. The new server answers: yes, I listen. Only now does the first order go out.
5. This agreement between two programs is called a connection.
6. In a connection, each message gets a number. If one gets lost, it goes out again.
7. The rules for this are called TCP. The letters mean transmission control protocol.
8. This has a price: the question and the yes need time, before the first order can go.

### 16. Is the port open?

**Picture:** The old rack at the left, the new rack at the right with its door 443. The terminal, title “old server”. typed: nc -zv 203.0.113.80 443. At “connection” a thin line goes from the old rack to the door 443. Output: “Connection to 203.0.113.80 443 port [tcp/https] succeeded!”, with a green mark at “succeeded”. At “machine” the rack gets a tick, at “program” the door gets a tick. At “page” a third, empty place “page” with a question mark.

1. Can the old server open a connection to the shop on the new one? Sam tests this first.
2. The tool nc tries to open a connection, and says what happened. It sends no data.
3. On the old server, he types nc, two options, the address of the new server, and the port.
4. The answer is: succeeded. The machine is there, and a program listens on this port.
5. It does not say that the shop works well. For this, you must ask for a page.

### 17. Refused, or no answer

**Picture:** The same two racks. Now the new rack has three doors: 443 (green), 8080 with an empty room behind it, 5432 with a wall and a guard in front of it. The terminal, title “old server”: nc -zv 203.0.113.80 8080, output “nc: connect to 203.0.113.80 port 8080 (tcp) failed: Connection refused”; a line goes to the door 8080 and comes back at once, red at “refused”. Then nc -zv -w 3 203.0.113.80 5432: a counter 1, 2, 3 runs, the line ends at the guard, output “nc: connect to 203.0.113.80 port 5432 (tcp) timed out: Operation now in progress”, red at “timed out”. At “good here” the guard gets a green tick. At the last sentence two cards: “refused: a fast no” and “timeout: silence”.

1. What does a fault look like? Sam tries two other ports on the new server.
2. On port eighty eighty, the answer comes at once: connection refused.
3. The machine is there, but no program listens on this port.
4. On the port of the database, no answer comes. After three seconds, nc stops: timed out.
5. A firewall is a guard in front of the ports. Here, it throws the messages away and says nothing.
6. This is good, because nobody outside needs the database.
7. So refused is a fast no, and a timeout is silence.

### 18. The full path in one picture

**Picture:** One map in three fields: Look up, Connect, Answer. Left: the phone of Laura, the resolver with its cache, the name server with the record. Middle: the line with “203.0.113.20” and the port “443”. Right: the program of the shop, in the old rack. The new rack stands under it, not reached. Each field lights up at its word, and one order goes the full way from the left to the right. At “worked” each field gets a green tick. At “old” the note in the cache gets red. At “no error” the place for an error message stays empty.

1. This is the full path of the order of Laura, in three parts: look up, connect, answer.
2. Look up: the phone asks the resolver. If its cache is empty, the resolver asks the name server.
3. Connect: the phone takes this address and the port, and opens a connection.
4. Answer: the program behind the port takes the order.
5. For Laura, each part worked, so no error came.
6. Only one thing was wrong: the address in the cache was old.

### 19. The error names the part

**Picture:** The same map, small at the top, with its three fields. Under it three rows, each at its words, with the real error text and the part that it names. Row 1 under Look up: “curl: (6) Could not resolve host: ww.bookshop.example”. Row 2 under Connect: “Connection refused”. Row 3 under Connect: “timed out”. At the right of each row the place where you look: “the name”, “the program and its port”, “the address and the firewall”. The terminal of row 1, title “laptop”: curl -I https://ww.bookshop.example, with the missing w marked red. At “in this order” the numbers 1, 2, 3 come: name, port, page.

1. When a connection does fail, the text of the error names the part.
2. Sam uses the tool curl. It asks for a page like a browser, and shows the answer as text.
3. He leaves out one w in the name. Curl finds no address for this name, and stops.
4. This is part one. DNS does not know this name, so read each letter of it.
5. Refused is part two. The machine is there, so look at the program and its port.
6. A timeout is part two also. No answer came, so look at the address and at the firewall.
7. Test in this order: first the name, then the port, then the page.
8. Each part that works is one place less where you must look.

### 20. The old server sends all on

**Picture:** The old rack in the middle, the new one at the right, the mobile network with the phones at the left. The editor with the file site.conf of nginx: “location / {”, “proxy_pass http://127.0.0.1:8000;”. At “one line” the line changes to “proxy_pass https://203.0.113.80:443;”, blue. Then the terminal, title “old server”: nginx -t, output “... syntax is ok” and “... test is successful”; nginx -s reload, output “[notice] signal process started”. The old lines go away. Title “mobile network”: dig +noall +answer www.bookshop.example, output with “26996” and “203.0.113.20”; then curl -I https://www.bookshop.example, output “HTTP/1.1 200 OK” and “X-Served-By: new”, green at “new”. In the picture, an order goes from a phone to the old rack and on to the new one. A small card: “more lines: on the page of the lesson”.

1. Sam cannot empty the cache of the mobile network. But the old server belongs to him.
2. Its web server, nginx, gives each request to the shop on the same machine.
3. He changes this line. The setting proxy_pass gets the address of the new server, and the port.
4. He tests the settings, and nginx reads them again.
5. In the mobile network, dig still gives the old address.
6. But now the page comes from the new server. The line at the end says: served by new.
7. An old address does not lose an order any more. It is only a longer way.

### 21. Two orders move by hand

**Picture:** At the left the list of the old server with the two orders of Omar and Laura, at the right the list of the new server. At “web page” the page with “Buy” and “18.00” and a red cross, with “18.00” two times. The terminal, title “new server”: python3 shop.py add 21:32 Omar Maps_of_the_North 24.00, output “order 3121 added”; python3 shop.py add 08:10 Laura The_Blue_Harbour 18.00, output “order 3122 added”. The two lines move to the right list at their words. At “message” the phone of Laura: “Your order has a new number: 3122.” (example). At “Rita” a line “3123 17:41 Rita A_Garden_in_May 15.50” comes from the phone over the old rack into the new list. At “six” a clock with 18:00, and dig with “86400” and “203.0.113.80”, green.

1. Two orders are still only in the list of the old server.
2. Sam does not use the web page for them, because then Laura pays two times.
3. The shop has a small command that adds a paid order. He uses it for Omar, and then for Laura.
4. Her order gets a new number, thirty-one twenty-two, and she gets a message about it.
5. In the afternoon, Rita orders a book. Her phone uses the old address too.
6. But her order comes into the new list, because the old server sends it on.
7. At six in the evening, the time is over. The mobile network gets the new address.

### 22. A move with no lost order

**Picture:** The line of time of step 11 again, now for the same move with a plan, with new marks: “day 1, 19:00: time to live 60”, “wait 24 hours”, “day 2, 19:00: the move”, “19:01: new address”, “log is empty: stop”. At “sixty seconds” the record changes: “86400” to “60”. At “waits” the bar of the old answers runs out over one day. At “curl” the terminal, title “laptop”. typed: curl -I --resolve www.bookshop.example:443:203.0.113.80 \ https://www.bookshop.example. Output “HTTP/1.1 200 OK”, “X-Served-By: new”, green. At “copies” the list, at “record” the number 20 to 80, at “sends all on” the arrow from the old rack to the new one: three small ticks. At “one minute” the red bar is very short: “61 seconds”. At “stops” the old rack gets dark.

1. Now the same move with a plan. One day before it, Sam makes the time to live short: sixty seconds.
2. Then he waits one day, because the old answers with the long time must end first.
3. Before the move, he tests the new server with curl. The option resolve gives it the address.
4. So curl does not ask DNS, and the page comes from the new server.
5. Then the move: he stops new orders, copies the list, sends all on, and the record changes.
6. After about one minute, the resolver has the new address.
7. When no request comes to the old server any more, he stops it.

### 23. Do you need this plan?

**Picture:** Three questions from top to bottom, with the answer at the right, each at its word. First: “Only the program changes” with the same address 203.0.113.80 and “do not touch DNS”, green. Second: “A load balancer stands in front” with one name, one load balancer and two servers behind it, one of them changes; “the name stays”, green. Third: “A page that only shows text” with two racks and “let both run for one day”, green. Last row: “Customers write data” with a list of orders, and “the full plan”, blue.

1. Do you need this plan for each change? Three questions help you.
2. Do you change only the program, and the address stays? Then do not touch DNS at all.
3. Does a load balancer stand in front? It gives each request to one of the servers behind it.
4. The name leads to the load balancer. You change a server behind it, and the name stays.
5. Does your page only show text? Then let the two servers run for one day. Nothing gets lost.
6. But if customers write data, such as orders, use the full plan.

### 24. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason, each at its sentence.

1. Some rules help you with each name and each move.
2. Before a move, make the time to live short and wait, because the old answers must end first.
3. Let the old server send all on, because some programs keep an address for longer.
4. Ask from a different network too, because the cache of your office is not the cache of a customer.
5. Do not let two servers write orders, because then you have two lists.
6. Do not restart a server before you read the error, because the error names the part.
7. Do not keep sixty seconds for all time, because then the resolvers ask much more often.

### 25. The order arrives, and your turn

**Picture:** The scene of the opening again: Laura on the street, calm. Her large phone shows “The Blue Harbour”, “18.00”, “Paid”. The page of the telephone book has “203.0.113.80” in green, and the note “use this page for 60 seconds”. Her order goes to the new rack; the shop packs a book, and at “arrives” the book is in her hands. Below two steps for the viewer: “1. Ask two times: dig +noall +answer your-app.example”, with the seconds marked in a sample line, and “2. Write down the time to live”.

1. Look at the morning of Laura one more time, now with the plan.
2. The answer in the cache is less than one minute old, so her phone gets the new address.
3. The new server takes her order, the shop packs the book, and it arrives.
4. A name leads to an address, and a resolver keeps this address for a time.
5. After a move, the old server must send all orders on, until this time is over.
6. Now ask dig for the name of your own app, two times.
7. Look at the seconds in the answer. This is how long your network can keep an old address.
