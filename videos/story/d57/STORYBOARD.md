# Follow one request with OpenTelemetry: storyboard

**Claim:** A trace follows one request through all programs, and shows the wait that no team measures.

**The idea:** Ivo waits eight seconds for a train ticket, and four of five teams say that their part is fast. A parcel with one tracking number shows the cure one time, in steps 5 and 6. After that, the story is only the work of Max: he starts four services with OpenTelemetry, plays the evening of Ivo again, finds one bar of 7.8 seconds that belongs to the ticket service, and gives the order a free connection to the store.

| Real thing | In the story |
|---|---|
| A request | The parcel |
| The trace ID | The number on the label |
| A span | One stay in one depot: the scan in and the scan out |
| The traceparent header | The label that travels with the parcel |
| Jaeger | The page that shows all scans in their order |

## Where the comparison stops

1. A parcel is at one place at a time. A request can wait for two services at one time, and one span can be inside another one. Step 6 says this.
2. Ivo, his train and his evening are examples, and no real money moves. The door with six seconds in step 4 is an example too.
3. Each terminal line and each bar comes from a real run (redo/brief/runs/d57). The computer had other work, so the same test with 40,000 carts needed between 4 and 13 seconds. The film shows two runs near eight seconds.
4. The clean-up has 40,000 real carts and really holds the four connections. Nothing in the lab only pretends to wait.
5. The film shows the evening again on a test system. The real evening has no trace, because nobody measured it then.
6. The trace has no span for the wait itself. The bar SET has the wait and the write in it. The task on the page adds a span for the wait: 8,603 ms of wait, and then 1.1 ms for SET.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Eight seconds and no owner |  | 45 s |
| 2 | What is a service? |  | 40 s |
| 3 | Four fast parts |  | 33 s |
| 4 | The time that nobody counts |  | 35 s |
| 5 | One number on the parcel | Depots | 28 s |
| 6 | The parcel is our request | Depots | 33 s |
| 7 | What is a trace? |  | 30 s |
| 8 | What is a span? |  | 33 s |
| 9 | What is a trace ID? |  | 29 s |
| 10 | The number travels in a header |  | 32 s |
| 11 | What is OpenTelemetry? |  | 34 s |
| 12 | One more word at the start |  | 34 s |
| 13 | What is the Collector? |  | 32 s |
| 14 | Max starts all parts |  | 33 s |
| 15 | A good order as a waterfall |  | 31 s |
| 16 | The evening of Ivo again |  | 33 s |
| 17 | Which bar is too long? |  | 43 s |
| 18 | Who stands in the line? |  | 43 s |
| 19 | The repair |  | 30 s |
| 20 | When the number gets lost |  | 43 s |
| 21 | What is sampling? |  | 38 s |
| 22 | When do you need this? |  | 33 s |
| 23 | Dos and don’ts |  | 39 s |
| 24 | Ivo again, and your turn |  | 37 s |

Total: about 14:01.

### 1. Eight seconds and no owner

**Picture:** Ivo on the platform beside the open doors of his train, with a phone (cu8-platform). The large phone shows the page of Train Tickets: “1 ticket, €19.50”, the button “Buy” is pressed at “buys”, then a circle that turns and a counter that grows to 8 s. At “close” the doors of the train close (a small train at the foot of the phone, or the sign alone). Signs: Expected “Ticket in a second” (green, at “buys”), Wrong “Eight seconds” (red, at “eight”). Behind the scene, at “Five”: the map of a metro line, straight, with five stations from top to bottom: ticket, price, seat, payment, store. A train goes from station to station, and a clock counts. Between payment and store it stands, and this part of the line gets red at “wait”. Beside each station a small time: price, seat, payment, store get a tick at “fast”, ticket gets “8 s”. At the title the same line is green from the first station to the last, the train goes through without a stop, and one number stands on the train (the trace).

1. Ivo stands beside his train. The doors are open, and he buys his ticket on the phone.
2. A ring turns on the page for eight seconds. The doors close, and the train leaves without him.
3. Five programs work on this ticket, and each team measures its own part.
4. The first team sees eight seconds. The four other teams say: my part is fast.
5. All of them are right, because nobody measures the wait between two parts.
6. So nobody looks for it, and the next customer also stays on the platform.
7. The cure is a trace: one number and one line of time for the full way of a request.
8. In this video, you use OpenTelemetry to follow one request, and you find the slow part.

### 2. What is a service?

**Picture:** Max at the left with his laptop. In the middle a large card “Train Tickets”. At “small” it opens into four shipping containers in a row: ticket, price, seat, payment, each with its job in two words at its sentence (“takes the order”, “€19.50”, “seat 3C”, “takes the money”). At “store” a fifth thing at the right: Redis, with its known sign. Arrows at the last sentence: from ticket to price, back; to seat, back; to payment, back; then to the store. The arrows come one after the other, never all at one time.

1. Max works on this shop. Its name is Train Tickets, and it is not one large program any more.
2. It is four small programs. Each one runs alone, has one job, and answers over the network.
3. Such a program is a service. On Kubernetes, the same word means a fixed name for some Pods.
4. The ticket service takes the order. The price service knows the price.
5. The seat service finds a seat, and the payment service takes the money.
6. The store at the end is a database. It keeps each order.
7. One click of Ivo is one request. The ticket service asks the others, then it writes to the store.

### 3. Four fast parts

**Picture:** Terminal, folder tracing. First command, then its four lines, one after the other; the ms at the end of each line lights up at its number (7887.6 red; 0.3, 0.3 and 45.5 green). Then the second command with one line; only “usec_per_call=0.42” is marked green at “microsecond”. At the right a sum on paper: 0.3 + 0.3 + 45.5 + 0.0004 = about 46 ms, and below it, from “eight seconds” on, a long red bar for 7,888 ms with a very small green piece at its left: 46 ms. A red question mark on the rest at “missing”.

1. Each service writes its own time into the log. Max looks for the order of Ivo: forty-nine oh two.
2. The ticket service needed almost eight seconds.
3. The price service and the seat service: less than one millisecond each.
4. The payment service: forty-six milliseconds.
5. The store counts too. On average, a write takes less than a microsecond, a millionth of a second.
6. So the four parts need forty-six milliseconds together. But Ivo waited eight seconds.
7. Almost the full time is missing, and it is in no log.

### 4. The time that nobody counts

**Picture:** A door with a line in front of it, flat and simple: at the right one service as a box with a door and its own clock on the wall inside; at the left requests as small cards that wait. At “arrives” a card comes and stands in the line. The clock inside stands at 0 while the card waits, and a grey clock above the line runs: 5 s. At “starts” the card goes in and the clock inside begins, and it stops after 1 s. Two bars below: “the service says: 1 s” in green, “the customer waits: 6 s”, with the first 5 s in red. The numbers have the small note “Example numbers”. At the last sentence the five stations of the opening line come small, with four gaps between them, and each gap gets a question mark.

1. How can time go away? Look at one service with a line in front of its door.
2. A request arrives, but the service is busy. So the request waits for five seconds.
3. Then the service starts to work, and its clock starts only now. One second later, it is ready.
4. The service says: I needed one second. For the customer, it was six.
5. Nobody lies here. The wait in the line belongs to no service.
6. Max has five programs, so he has many places for such a line. He needs to see all of them.

### 5. One number on the parcel

**Picture:** Soft 3D: a parcel on a counter gets a label with a number at “number”. Then three depots in a row from left to right, each with a gate at the left and a gate at the right. The parcel goes through the first depot: a scan light at the gate in (“08:00”), a scan light at the gate out (“08:10”). In the second depot it goes in (“09:00”) and stands on a shelf; the clock of the depot turns; it comes out at “17:00”. Then the third one quickly. The page on a phone of a woman shows the scans as a list, in their order, and the long stay is marked red at “waited”.

1. Think of a parcel. At the start, it gets a label with one number.
2. On its way it goes through some depots, and each depot reads the number two times.
3. One scan when the parcel comes in, and one scan when it goes out.
4. All scans with this number come on one page, in their order.
5. So you see at once where the parcel waited: eight hours on a shelf in the second depot.

### 6. The parcel is our request

**Picture:** The same picture. The names come on the parts, one after the other, each at its word: parcel = “request”, number on the label = “trace ID”, the scan in and the scan out of one depot = “span”, the page with all scans = “Jaeger”. At “wrong” the parcel stands alone at one depot; at “two” a second small parcel splits off and is at another depot at the same time, and at “inside” a small box stands in a larger one.

1. Our parcel is the request of Ivo. Each service is a depot.
2. The number on the label is the trace ID, and it goes with the request to each service.
3. One stay in one depot, with its two scans, is a span.
4. And the page with all the scans is a program with the name Jaeger.
5. In one thing, the picture is wrong. A parcel is at one place at a time.
6. A request can be in two services at one time, and one span can be inside another one.

### 7. What is a trace?

**Picture:** One line of time, large, from 0 ms to 37 ms, empty. The request of the order 4901 goes over it from left to right. Five short pieces fall on the line at their words: ask for the price, ask for the seat, take the payment, write to the store, and one long piece over all of them: the order. The full thing gets a frame and its name “trace” at “trace”. Beside it, small, a log with four separate lines that have no order and no line between them (grey).

1. We begin with a good order: number forty-nine oh one. It is ready after thirty-seven milliseconds.
2. Four things happened: ask for the price, ask for the seat, take the payment, write to the store.
3. Put them on one line of time, each one with its start and its end.
4. This is a trace: the story of one request, with all its steps and all its times.
5. A log tells you what one service did. A trace tells you what happened to one request.

### 8. What is a span?

**Picture:** The piece “take the payment” of the last step comes out and gets large, as a card with five rows that come one after the other: name “POST /payment/<order>”, service “payment”, start “+5.4 ms”, length “30.1 ms”, parent “POST of the ticket service”. Then a small tree at the right: at the top “ticket: POST /orders/<order>”, below it its call “ticket: POST”, below that “payment: POST /payment/<order>”. The line from child to parent lights up at “parent”. At “first” the top one is marked: no parent.

1. Each step in the trace is a span. Look at one of them: the work of the payment service.
2. A span has a name, a start, and an end. So you know how long it was: thirty milliseconds.
3. It also knows its parent: the step that called it. Here, this is the call of the ticket service.
4. With the parents, the spans make a tree. The first span has no parent. It is the full order.
5. Without the parent, you have eight loose times, and you do not know who waited for whom.

### 9. What is a trace ID?

**Picture:** Many spans in one big heap, small cards from many orders at one time, all grey. At “number” each card shows the first signs of a long number: 95bc…, 5f62…, 92e6…. At “same” the eight cards with 5f62… light up blue, come out of the heap and stand in one column in the order of time. Above them the full number: 5f62b22d7a26c533e760eb64ed61601e, 32 signs in four groups of eight. At “random” dice or nothing, only a small text “random”.

1. The shop sells many tickets at the same time. Which span belongs to which order?
2. For this, each request gets one number at its start. The trace ID is this number.
3. It is random and has thirty-two signs, so two requests do not get the same one.
4. Each span of this request has the same trace ID in it.
5. So a search for one number gives you all eight spans of one order, and no other span.

### 10. The number travels in a header

**Picture:** Two containers: ticket at the left, price at the right. A request goes from left to right as a letter with two short lines on it: “GET /price/4902” and, at “line”, “traceparent: 00-5f62b22d7a26c533e760eb64ed61601e-25a56420088f11a2-01”. Then the camera goes to this line, and it comes large, in four parts below each other, each one at its word: 00 “version”, 5f62… “trace ID”, 25a5… “parent span”, 01 “the caller keeps this trace”. Then back: the letter arrives, and the price service makes its own span with the same trace ID and the parent 25a5….

1. The ticket service has the number. How does the price service learn it?
2. Each web request has some lines before its content. Such a line is a header.
3. The ticket service adds one more header. Its name is traceparent.
4. The long part in the middle is the trace ID. After it comes the span that made this call.
5. The price service reads the header, and uses the same trace ID for its own span.
6. So two programs write into one trace, and they never talk about it.

### 11. What is OpenTelemetry?

**Picture:** The ticket service as a large open container. Inside, three small blocks that the program uses: Flask (takes requests), requests (asks other services), redis (writes to the store), each with its small sign or name. At “OpenTelemetry” its sign comes and puts a small sensor on each of the three blocks. A request goes through, and at each block a span falls out. At “standard” three tools stand at the right with the same plug: Jaeger, and two empty cards “your next tool”.

1. Does Max have to write all this himself? No. He uses OpenTelemetry.
2. It is an open standard for traces, metrics and logs, with free tools for many languages.
3. The ticket service uses three libraries: to take a request, to send one, to write to the store.
4. OpenTelemetry knows these libraries, and it measures each call from the outside.
5. So the spans and the header come from OpenTelemetry, and the code of the shop stays the same.
6. And because it is a standard, Max can change the tool that shows the traces later.

### 12. One more word at the start

**Picture:** Editor with compose.yaml, only the part of the ticket service. First “command: python ticket.py”. At “word” the word opentelemetry-instrument comes in front of python and the line gets green. Then the line “OTEL_SERVICE_NAME: ticket” at “name”, and “OTEL_EXPORTER_OTLP_ENDPOINT: http://collector:4318” at “where”. At “packages” a small second file requirements.txt with its five lines that begin with opentelemetry. At the end the same change on three small files: price, seat, payment.

1. Look at the start of the ticket service. The command is: python, and the name of the file.
2. Max puts one word in front of it: opentelemetry-instrument.
3. This small program adds the measurement to the libraries, and then it starts the shop.
4. A name says which service this is, and an address says where the spans go.
5. The image also needs the packages of OpenTelemetry: five lines in the list of the packages.
6. Max does the same for the three other services. He did not touch one line of their code.

### 13. What is the Collector?

**Picture:** At the left the four containers. In the middle one more container with the sign of OpenTelemetry: Collector. At the right Jaeger. Spans go from the left into the Collector. One span opens as a small card with four rows: “url.path: /orders/4902”, “status: 200”, “client.address: 172.24.0.1”, “user_agent.original: iPhone”. At “address” the third row turns red and falls out, at “browser” the fourth one. The clean card goes on to Jaeger with a green tick. At “Without” four arrows go from the four services directly to Jaeger, and the red rows go with them.

1. The spans do not go directly to the page. First, they go to the Collector.
2. The Collector is one program that takes the spans of all services, and sends them on.
3. Why one more part? Because a span can have personal data in it.
4. Here, it has the network address of the customer, and the name of the browser.
5. Two lines in the Collector take them out, for all services at one time.
6. Without it, each team must do this alone, and one team forgets it.

### 14. Max starts all parts

**Picture:** Terminal at the lower left: typed: docker compose up -d --build. Only the last three lines of the output. Above and at the right the big picture grows, in three fields: “make” (ticket, price, seat, payment, each with a small sensor), “collect” (Collector), “show” (Jaeger with its sign). The store stands beside the ticket service, with no sensor. Each thing comes at its word. Dotted lines for the spans go from the four services to the Collector and then to Jaeger; full lines for the requests go from ticket to price, seat, payment and the store. At “page” a browser with localhost:16686.

1. The place that shows the traces is Jaeger. It keeps the spans, and it has a web page.
2. Now all parts are in one file for Docker Compose, and Max starts them with one command.
3. Look at the full picture. It has three fields: make, collect, show.
4. At the left, four services make spans. In the middle, the Collector takes personal data out.
5. At the right, Jaeger shows the traces on its page.
6. The store makes no spans here. The ticket service measures the call to it. Remember this.

### 15. A good order as a waterfall

**Picture:** Terminal, small, at the top: curl -X POST localhost:8000/orders/4901 and its answer. Then the page of Jaeger large (jaeger-normal.png is the model): eight rows, names at the left as a tree, bars at the right on a scale from 0 to 36.8 ms. The rows come one after the other from the top at “row”. ticket POST /orders/<order> 36.8 ms; ticket GET 1.9 ms; price 450 µs; ticket GET 1.7 ms; seat 465 µs; ticket POST 31.5 ms; payment 30.1 ms; ticket SET 267 µs. At “stairs” a thin line goes along the left ends of the bars, from the upper left to the lower right. The two payment bars are marked at “payment”.

1. First, Max buys a normal ticket: order forty-nine oh one.
2. Then he opens the page of Jaeger. One order gives eight spans, and each span is one row.
3. The bar shows when the span started and how long it was. The bars go down like stairs.
4. So this picture has the name waterfall.
5. The bar at the top is the full order: thirty-seven milliseconds.
6. Most of this time is the payment, with thirty milliseconds. This is how a good order looks.

### 16. The evening of Ivo again

**Picture:** Terminal, three commands, one after the other: docker compose exec ticket python fill.py 40000 -> 40000 old carts are in the store; curl -X POST localhost:8000/clean-up -> clean-up started; typed: curl -X POST localhost:8000/orders/4902. At “waits” the cursor stands below the command, and a large counter at the right goes from 0 to 7.9 s. Only then the answer: order 4902: seat 3C, 19.50 euros. Before it, at “carts”, at the right a heap of old shopping carts, and at “clean-up” a broom beside it.

1. Now the slow one. Max plays the evening of Ivo again on this test system.
2. At that time, a job ran beside the shop: the clean-up. It deletes old carts that nobody paid.
3. Max does not know if this is important. But a good test has everything that ran at that time.
4. He puts forty thousand old carts into the store, and starts the clean-up.
5. One second later, he buys the ticket of Ivo, order forty-nine oh two.
6. And the terminal waits, almost eight seconds. Then the answer comes.

### 17. Which bar is too long?

**Picture:** The page of Jaeger with the slow trace (jaeger-slow.png is the model): the same eight rows as before, the scale goes from 0 to 7.9 s. The bars in the middle are only thin lines at the left: 7.7 ms, 1.6 ms, 7.1 ms, 1.2 ms, 50.5 ms, 45.2 ms. The first row and the last row are long: 7.9 s and 7.8 s. At “inside” the six short bars and the last one stand in a bracket below the first bar. At “last” the last row gets the red mark: “ticket  SET  7.8 s”. At “name” the word ticket in this row gets the blue mark. At “store” the store comes at the right with its own small clock: 0.4 µs, green tick.

1. Eight spans again, but look at the bars. Two of them are long now.
2. The first one is the full order. It is long because all other spans are inside it.
3. So look for a long bar with nothing inside it. It is the last one: SET, seven point eight seconds.
4. SET is the command that writes the order to the store. So is the store slow?
5. No. Look at the name in front of the bar: ticket. The ticket service measured it.
6. The bar starts when the ticket service wants to write, and it ends when it has the answer.
7. On average, a write takes the store less than one microsecond. The rest is a wait in front of it.

### 18. Who stands in the line?

**Picture:** At the left the ticket service, at the right the store. Between them four pipes: “4 connections”. At “needs” a small order card goes through one pipe and comes back. Then at “clean-up” four workers of the clean-up job come from below, each one takes one pipe, and the pipes get red one after the other. The order card 4902 stands in front of the four full pipes. Below, the three lines of the log: clean-up started (40000 carts), ticket sold (4902, 7860.2 ms), clean-up done (9537 ms); each gets its mark at its word. At “free” the first worker goes away, one pipe is free, the card goes through at once.

1. The ticket service has four connections to the store. Each write needs one of them.
2. To open a new one for each order takes time. So all orders share these four, again and again.
3. In the log, Max sees that the clean-up started before the order, and ended after it.
4. Then he reads the code of this job. It has four workers.
5. Each worker takes one connection, and keeps it until its ten thousand carts are done.
6. So all four connections are taken, and the order of Ivo waits until one is free.
7. The trace did not know this reason. But it showed the place: one service, one call.
8. Without it, Max has five programs to search.

### 19. The repair

**Picture:** The same picture with the four pipes. At “one worker” three of the workers go away, one stays: one pipe is red-brown (taken), three are free and green. The card 4902 comes and goes through a free pipe at once. Terminal below: WORKERS=1 docker compose up -d ticket (only the last line of its output), then the order again and its answer. At “new trace” the two waterfalls stand below each other on the same scale from 0 to 8 s: before 7.9 s (long, red), after 0.08 s (a thin green line). A small table at the last sentence: clean-up before 9.5 s, now 14.3 s; ticket before 7.9 s, now 0.08 s.

1. The repair is small. The clean-up gets only one worker, so it takes only one connection.
2. The three other connections stay free for the tickets.
3. Max starts the ticket service again with this setting, and plays the same evening one more time.
4. Order forty-nine oh two is ready after eighty-three milliseconds.
5. In the new trace, the write to the store needs less than three milliseconds.
6. The clean-up now needs fourteen seconds and not ten. But no customer waits for it.

### 20. When the number gets lost

**Picture:** Terminal: typed: curl -H 'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' \ -X POST localhost:8000/orders/4903 and its answer. At the right one trace card with the number 4bf92f35… and eight spans, green. Then WITHOUT=requests docker compose up -d ticket and the order 4904. At “four” the one card is replaced by four small ones, each with another number: ad592b41… ticket 2 spans, b09a61cf… price 1 span, 81e4648f… seat 1 span, 36a00c77… payment 1 span, all with a red edge. Between ticket and the three others the letters go without their header line (an empty place, red).

1. All of this needs one thing: each program must send the number on. Max tests it.
2. First, he writes a header himself and sends it with curl. The number begins with four, B, F.
3. In Jaeger, all eight spans have this number. So the shop takes the number and sends it on.
4. Then he switches off the part that adds the header to the calls of the ticket service.
5. The next order works as before, but now it has four short traces and not one.
6. Price, seat and payment got no number, so each one made a new one.
7. So when a trace ends too early, look at its last program. It did not send the number on.

### 21. What is sampling?

**Picture:** At the left a stream of small trace cards, very many, mostly grey-green and short, goes into the Collector. At the right a shelf: Jaeger. At “all” the shelf gets full to its edge. Then in the Collector three rules come as three small gates, each at its word: “error: keep”, “slower than 1 s: keep”, “others: 10 of 100”. The stream goes again: the red card (error) and the long card (slow) go through, eight green ones too, all others fall out at the bottom. Counter: 102 orders in, 10 traces kept. At “end” a clock on the Collector: 30 s.

1. A real shop has very many orders, and each one makes eight spans. All of them cost space.
2. Most of these traces are good and look the same. So you do not need all of them.
3. Sampling means: keep only a part of the traces. But which part?
4. The Collector can wait until a trace is complete, and then decide.
5. Max gives it three rules. Keep each trace with an error. Keep each slow one. Keep a few others.
6. In his test with one hundred and two orders, ten traces stay.
7. The slow order and the order with the error are both there.

### 22. When do you need this?

**Picture:** Two cases from top to bottom, each with its answer at the right. First: one container and one database, and beside them a log line with “ms: 45.5”, green. Second: many small services with arrows between them, and beside them a waterfall, green. At “question” two short questions stand below: “Which service is slow?” -> trace, “Why did it do this?” -> log. A line joins the two at “both”: the trace ID stands in the log line too.

1. Do you always need traces? No.
2. With one program and one database, a log line with the time of each call is enough.
3. You need a trace when one request goes through some services, and different teams own them.
4. Then the first question is always: where is the time? A trace answers it with one picture.
5. It does not replace the log. The trace shows the place, and the log tells the reason.
6. Many teams write the trace ID into each log line. Then one number finds both.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason, each at its sentence.

1. Some rules help you with each trace.
2. Give each service its own name, because a bar with no name helps nobody.
3. Look for the long bar with nothing inside it, because the bars above it only wait for it.
4. Take personal data out in the Collector, because one place is easy to check.
5. Do not blame the service at the other end, because the bar belongs to the service that waits.
6. Do not trust an average, because one slow order is not visible in a thousand fast ones.
7. Do not keep only a random part of the traces, because the slow one is probably not in it.

### 24. Ivo again, and your turn

**Picture:** Ivo sits in his train at the window, with the ticket on the phone: “Seat 3C”, green tick. Beside him the metro line of the opening, small, green from the first station to the last, with one number on the train and “0.08 s”. Below it two steps for the viewer, one after the other: “1. Take one slow page. Add the times of all its parts” and “2. Compare the sum with the wait of the customer”. At “gap” a small red gap between two bars.

1. Look at Ivo one more time. The doors are open, and he buys his ticket.
2. The clean-up runs again, but three connections are free. The ticket comes at once.
3. He sits on his train, on seat three C.
4. A trace follows one request through all programs, and shows the wait that no team measures.
5. Now it is your turn. Take one slow page of your app, and add the times of all its parts.
6. Compare the sum with the time that your customer waits.
7. When you find a gap, no team measures it. A trace shows you where it is.
