"""The script of the film of d57, "Follow one request with OpenTelemetry". Run: python3 redo/brief/gen/d57_story.py
It writes videos/story/d57/story.json and commands.txt. Each number comes from redo/brief/runs/d57."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d57"
S = []


def step(title, picture, lines, more=None, **k):
    d = {"title": title, **k, "picture": picture, "lines": lines}
    if more: d["more"] = {str(a): b for a, b in more.items()}
    S.append(d)


step("Eight seconds and no owner",
    "Ivo on the platform beside the open doors of his train, with a phone (cu8-platform). The large phone shows the page of Train Tickets: “1 ticket, €19.50”, the button “Buy” is pressed at “buys”, then a circle that turns and a counter that grows to 8 s. At “close” the doors of the train close (a small train at the foot of the phone, or the sign alone). Signs: Expected “Ticket in a second” (green, at “buys”), Wrong “Eight seconds” (red, at “eight”). Behind the scene, at “Five”: the map of a metro line, straight, with five stations from top to bottom: ticket, price, seat, payment, store. A train goes from station to station, and a clock counts. Between payment and store it stands, and this part of the line gets red at “wait”. Beside each station a small time: price, seat, payment, store get a tick at “fast”, ticket gets “8 s”. At the title the same line is green from the first station to the last, the train goes through without a stop, and one number stands on the train (the trace).",
    ["Ivo stands beside his train. The doors are open, and he buys his ticket on the phone.",
     "A ring turns on the page for eight seconds. The doors close, and the train leaves without him.",
     "Five programs work on this ticket, and each team measures its own part.",
     "The first team sees eight seconds. The four other teams say: my part is fast.",
     "All of them are right, because nobody measures the wait between two parts.",
     "So nobody looks for it, and the next customer also stays on the platform.",
     "The cure is a trace: one number and one line of time for the full way of a request.",
     "In this video, you use OpenTelemetry to follow one request, and you find the slow part."],
    {2: 0.5, 5: 0.6},
    open={"problem": "Ivo waits eight seconds for his ticket and misses the train, and four of five teams say that their part is fast.",
          "topic": "A trace with OpenTelemetry: the full way of one request, with the time of each step",
          "promise": "You follow one request through all programs, and you find the wait that no team measures."})

step("What is a service?",
    "Max at the left with his laptop. In the middle a large card “Train Tickets”. At “small” it opens into four shipping containers in a row: ticket, price, seat, payment, each with its job in two words at its sentence (“takes the order”, “€19.50”, “seat 3C”, “takes the money”). At “store” a fifth thing at the right: Redis, with its known sign. Arrows at the last sentence: from ticket to price, back; to seat, back; to payment, back; then to the store. The arrows come one after the other, never all at one time.",
    ["Max works on this shop. Its name is Train Tickets, and it is not one large program any more.",
     "It is four small programs. Each one runs alone, has one job, and answers over the network.",
     "Such a program is a service. On Kubernetes, the same word means a fixed name for some Pods.",
     "The ticket service takes the order. The price service knows the price.",
     "The seat service finds a seat, and the payment service takes the money.",
     "The store at the end is a database. It keeps each order.",
     "One click of Ivo is one request. The ticket service asks the others, then it writes to the store."],
    {2: 0.5, 3: 0.5})

step("Four fast parts",
    "Terminal, folder tracing. First command, then its four lines, one after the other; the ms at the end of each line lights up at its number (7887.6 red; 0.3, 0.3 and 45.5 green). Then the second command with one line; only “usec_per_call=0.42” is marked green at “microsecond”. At the right a sum on paper: 0.3 + 0.3 + 45.5 + 0.0004 = about 46 ms, and below it, from “eight seconds” on, a long red bar for 7,888 ms with a very small green piece at its left: 46 ms. A red question mark on the rest at “missing”.",
    ["Each service writes its own time into the log. Max looks for the order of Ivo: forty-nine oh two.",
     "The ticket service needed almost eight seconds.",
     "The price service and the seat service: less than one millisecond each.",
     "The payment service: forty-six milliseconds.",
     "The store counts too. On average, a write takes less than a microsecond, a millionth of a second.",
     "So the four parts need forty-six milliseconds together. But Ivo waited eight seconds.",
     "Almost the full time is missing, and it is in no log."],
    {2: 0.4, 5: 0.6, 6: 0.6})

step("The time that nobody counts",
    "A door with a line in front of it, flat and simple: at the right one service as a box with a door and its own clock on the wall inside; at the left requests as small cards that wait. At “arrives” a card comes and stands in the line. The clock inside stands at 0 while the card waits, and a grey clock above the line runs: 5 s. At “starts” the card goes in and the clock inside begins, and it stops after 1 s. Two bars below: “the service says: 1 s” in green, “the customer waits: 6 s”, with the first 5 s in red. The numbers have the small note “Example numbers”. At the last sentence the five stations of the opening line come small, with four gaps between them, and each gap gets a question mark.",
    ["How can time go away? Look at one service with a line in front of its door.",
     "A request arrives, but the service is busy. So the request waits for five seconds.",
     "Then the service starts to work, and its clock starts only now. One second later, it is ready.",
     "The service says: I needed one second. For the customer, it was six.",
     "Nobody lies here. The wait in the line belongs to no service.",
     "Max has five programs, so he has many places for such a line. He needs to see all of them."],
    {2: 0.6, 3: 0.5, 4: 0.5})

step("One number on the parcel",
    "Soft 3D: a parcel on a counter gets a label with a number at “number”. Then three depots in a row from left to right, each with a gate at the left and a gate at the right. The parcel goes through the first depot: a scan light at the gate in (“08:00”), a scan light at the gate out (“08:10”). In the second depot it goes in (“09:00”) and stands on a shelf; the clock of the depot turns; it comes out at “17:00”. Then the third one quickly. The page on a phone of a woman shows the scans as a list, in their order, and the long stay is marked red at “waited”.",
    ["Think of a parcel. At the start, it gets a label with one number.",
     "On its way it goes through some depots, and each depot reads the number two times.",
     "One scan when the parcel comes in, and one scan when it goes out.",
     "All scans with this number come on one page, in their order.",
     "So you see at once where the parcel waited: eight hours on a shelf in the second depot."],
    {1: 0.5, 3: 0.4, 5: 0.5}, beat="MAP", shows="Depots")

step("The parcel is our request",
    "The same picture. The names come on the parts, one after the other, each at its word: parcel = “request”, number on the label = “trace ID”, the scan in and the scan out of one depot = “span”, the page with all scans = “Jaeger”. At “wrong” the parcel stands alone at one depot; at “two” a second small parcel splits off and is at another depot at the same time, and at “inside” a small box stands in a larger one.",
    ["Our parcel is the request of Ivo. Each service is a depot.",
     "The number on the label is the trace ID, and it goes with the request to each service.",
     "One stay in one depot, with its two scans, is a span.",
     "And the page with all the scans is a program with the name Jaeger.",
     "In one thing, the picture is wrong. A parcel is at one place at a time.",
     "A request can be in two services at one time, and one span can be inside another one."],
    {2: 0.4, 4: 0.6}, beat="SHOW", shows="Depots")

step("What is a trace?",
    "One line of time, large, from 0 ms to 37 ms, empty. The request of the order 4901 goes over it from left to right. Five short pieces fall on the line at their words: ask for the price, ask for the seat, take the payment, write to the store, and one long piece over all of them: the order. The full thing gets a frame and its name “trace” at “trace”. Beside it, small, a log with four separate lines that have no order and no line between them (grey).",
    ["We begin with a good order: number forty-nine oh one. It is ready after thirty-seven milliseconds.",
     "Four things happened: ask for the price, ask for the seat, take the payment, write to the store.",
     "Put them on one line of time, each one with its start and its end.",
     "This is a trace: the story of one request, with all its steps and all its times.",
     "A log tells you what one service did. A trace tells you what happened to one request."],
    {2: 0.5, 4: 0.6})

step("What is a span?",
    "The piece “take the payment” of the last step comes out and gets large, as a card with five rows that come one after the other: name “POST /payment/<order>”, service “payment”, start “+5.4 ms”, length “30.1 ms”, parent “POST of the ticket service”. Then a small tree at the right: at the top “ticket: POST /orders/<order>”, below it its call “ticket: POST”, below that “payment: POST /payment/<order>”. The line from child to parent lights up at “parent”. At “first” the top one is marked: no parent.",
    ["Each step in the trace is a span. Look at one of them: the work of the payment service.",
     "A span has a name, a start, and an end. So you know how long it was: thirty milliseconds.",
     "It also knows its parent: the step that called it. Here, this is the call of the ticket service.",
     "With the parents, the spans make a tree. The first span has no parent. It is the full order.",
     "Without the parent, you have eight loose times, and you do not know who waited for whom."],
    {1: 0.4, 3: 0.6, 4: 0.5})

step("What is a trace ID?",
    "Many spans in one big heap, small cards from many orders at one time, all grey. At “number” each card shows the first signs of a long number: 95bc…, 5f62…, 92e6…. At “same” the eight cards with 5f62… light up blue, come out of the heap and stand in one column in the order of time. Above them the full number: 5f62b22d7a26c533e760eb64ed61601e, 32 signs in four groups of eight. At “random” dice or nothing, only a small text “random”.",
    ["The shop sells many tickets at the same time. Which span belongs to which order?",
     "For this, each request gets one number at its start. The trace ID is this number.",
     "It is random and has thirty-two signs, so two requests do not get the same one.",
     "Each span of this request has the same trace ID in it.",
     "So a search for one number gives you all eight spans of one order, and no other span."],
    {2: 0.5, 4: 0.6})

step("The number travels in a header",
    "Two containers: ticket at the left, price at the right. A request goes from left to right as a letter with two short lines on it: “GET /price/4902” and, at “line”, “traceparent: 00-5f62b22d7a26c533e760eb64ed61601e-25a56420088f11a2-01”. Then the camera goes to this line, and it comes large, in four parts below each other, each one at its word: 00 “version”, 5f62… “trace ID”, 25a5… “parent span”, 01 “the caller keeps this trace”. Then back: the letter arrives, and the price service makes its own span with the same trace ID and the parent 25a5….",
    ["The ticket service has the number. How does the price service learn it?",
     "Each web request has some lines before its content. Such a line is a header.",
     "The ticket service adds one more header. Its name is traceparent.",
     "The long part in the middle is the trace ID. After it comes the span that made this call.",
     "The price service reads the header, and uses the same trace ID for its own span.",
     "So two programs write into one trace, and they never talk about it."],
    {3: 0.6, 4: 0.6, 5: 0.5})

step("What is OpenTelemetry?",
    "The ticket service as a large open container. Inside, three small blocks that the program uses: Flask (takes requests), requests (asks other services), redis (writes to the store), each with its small sign or name. At “OpenTelemetry” its sign comes and puts a small sensor on each of the three blocks. A request goes through, and at each block a span falls out. At “standard” three tools stand at the right with the same plug: Jaeger, and two empty cards “your next tool”.",
    ["Does Max have to write all this himself? No. He uses OpenTelemetry.",
     "It is an open standard for traces, metrics and logs, with free tools for many languages.",
     "The ticket service uses three libraries: to take a request, to send one, to write to the store.",
     "OpenTelemetry knows these libraries, and it measures each call from the outside.",
     "So the spans and the header come from OpenTelemetry, and the code of the shop stays the same.",
     "And because it is a standard, Max can change the tool that shows the traces later."],
    {2: 0.5, 4: 0.6})

step("One more word at the start",
    "Editor with compose.yaml, only the part of the ticket service. First “command: python ticket.py”. At “word” the word opentelemetry-instrument comes in front of python and the line gets green. Then the line “OTEL_SERVICE_NAME: ticket” at “name”, and “OTEL_EXPORTER_OTLP_ENDPOINT: http://collector:4318” at “where”. At “packages” a small second file requirements.txt with its five lines that begin with opentelemetry. At the end the same change on three small files: price, seat, payment.",
    ["Look at the start of the ticket service. The command is: python, and the name of the file.",
     "Max puts one word in front of it: opentelemetry-instrument.",
     "This small program adds the measurement to the libraries, and then it starts the shop.",
     "A name says which service this is, and an address says where the spans go.",
     "The image also needs the packages of OpenTelemetry: five lines in the list of the packages.",
     "Max does the same for the three other services. He did not touch one line of their code."],
    {2: 0.7, 4: 0.5})

step("What is the Collector?",
    "At the left the four containers. In the middle one more container with the sign of OpenTelemetry: Collector. At the right Jaeger. Spans go from the left into the Collector. One span opens as a small card with four rows: “url.path: /orders/4902”, “status: 200”, “client.address: 172.24.0.1”, “user_agent.original: iPhone”. At “address” the third row turns red and falls out, at “browser” the fourth one. The clean card goes on to Jaeger with a green tick. At “Without” four arrows go from the four services directly to Jaeger, and the red rows go with them.",
    ["The spans do not go directly to the page. First, they go to the Collector.",
     "The Collector is one program that takes the spans of all services, and sends them on.",
     "Why one more part? Because a span can have personal data in it.",
     "Here, it has the network address of the customer, and the name of the browser.",
     "Two lines in the Collector take them out, for all services at one time.",
     "Without it, each team must do this alone, and one team forgets it."],
    {2: 0.4, 5: 0.7})

step("Max starts all parts",
    "Terminal at the lower left: typed: docker compose up -d --build. Only the last three lines of the output. Above and at the right the big picture grows, in three fields: “make” (ticket, price, seat, payment, each with a small sensor), “collect” (Collector), “show” (Jaeger with its sign). The store stands beside the ticket service, with no sensor. Each thing comes at its word. Dotted lines for the spans go from the four services to the Collector and then to Jaeger; full lines for the requests go from ticket to price, seat, payment and the store. At “page” a browser with localhost:16686.",
    ["The place that shows the traces is Jaeger. It keeps the spans, and it has a web page.",
     "Now all parts are in one file for Docker Compose, and Max starts them with one command.",
     "Look at the full picture. It has three fields: make, collect, show.",
     "At the left, four services make spans. In the middle, the Collector takes personal data out.",
     "At the right, Jaeger shows the traces on its page.",
     "The store makes no spans here. The ticket service measures the call to it. Remember this."],
    {2: 0.6, 3: 0.4, 6: 0.5})

step("A good order as a waterfall",
    "Terminal, small, at the top: curl -X POST localhost:8000/orders/4901 and its answer. Then the page of Jaeger large (jaeger-normal.png is the model): eight rows, names at the left as a tree, bars at the right on a scale from 0 to 36.8 ms. The rows come one after the other from the top at “row”. ticket POST /orders/<order> 36.8 ms; ticket GET 1.9 ms; price 450 µs; ticket GET 1.7 ms; seat 465 µs; ticket POST 31.5 ms; payment 30.1 ms; ticket SET 267 µs. At “stairs” a thin line goes along the left ends of the bars, from the upper left to the lower right. The two payment bars are marked at “payment”.",
    ["First, Max buys a normal ticket: order forty-nine oh one.",
     "Then he opens the page of Jaeger. One order gives eight spans, and each span is one row.",
     "The bar shows when the span started and how long it was. The bars go down like stairs.",
     "So this picture has the name waterfall.",
     "The bar at the top is the full order: thirty-seven milliseconds.",
     "Most of this time is the payment, with thirty milliseconds. This is how a good order looks."],
    {2: 0.6, 3: 0.5, 5: 0.4})

step("The evening of Ivo again",
    "Terminal, three commands, one after the other: docker compose exec ticket python fill.py 40000 -> 40000 old carts are in the store; curl -X POST localhost:8000/clean-up -> clean-up started; typed: curl -X POST localhost:8000/orders/4902. At “waits” the cursor stands below the command, and a large counter at the right goes from 0 to 7.9 s. Only then the answer: order 4902: seat 3C, 19.50 euros. Before it, at “carts”, at the right a heap of old shopping carts, and at “clean-up” a broom beside it.",
    ["Now the slow one. Max plays the evening of Ivo again on this test system.",
     "At that time, a job ran beside the shop: the clean-up. It deletes old carts that nobody paid.",
     "Max does not know if this is important. But a good test has everything that ran at that time.",
     "He puts forty thousand old carts into the store, and starts the clean-up.",
     "One second later, he buys the ticket of Ivo, order forty-nine oh two.",
     "And the terminal waits, almost eight seconds. Then the answer comes."],
    {2: 0.4, 5: 0.5, 6: 0.6})

step("Which bar is too long?",
    "The page of Jaeger with the slow trace (jaeger-slow.png is the model): the same eight rows as before, the scale goes from 0 to 7.9 s. The bars in the middle are only thin lines at the left: 7.7 ms, 1.6 ms, 7.1 ms, 1.2 ms, 50.5 ms, 45.2 ms. The first row and the last row are long: 7.9 s and 7.8 s. At “inside” the six short bars and the last one stand in a bracket below the first bar. At “last” the last row gets the red mark: “ticket  SET  7.8 s”. At “name” the word ticket in this row gets the blue mark. At “store” the store comes at the right with its own small clock: 0.4 µs, green tick.",
    ["Eight spans again, but look at the bars. Two of them are long now.",
     "The first one is the full order. It is long because all other spans are inside it.",
     "So look for a long bar with nothing inside it. It is the last one: SET, seven point eight seconds.",
     "SET is the command that writes the order to the store. So is the store slow?",
     "No. Look at the name in front of the bar: ticket. The ticket service measured it.",
     "The bar starts when the ticket service wants to write, and it ends when it has the answer.",
     "On average, a write takes the store less than one microsecond. The rest is a wait in front of it."],
    {3: 0.7, 5: 0.6, 7: 0.6})

step("Who stands in the line?",
    "At the left the ticket service, at the right the store. Between them four pipes: “4 connections”. At “needs” a small order card goes through one pipe and comes back. Then at “clean-up” four workers of the clean-up job come from below, each one takes one pipe, and the pipes get red one after the other. The order card 4902 stands in front of the four full pipes. Below, the three lines of the log: clean-up started (40000 carts), ticket sold (4902, 7860.2 ms), clean-up done (9537 ms); each gets its mark at its word. At “free” the first worker goes away, one pipe is free, the card goes through at once.",
    ["The ticket service has four connections to the store. Each write needs one of them.",
     "To open a new one for each order takes time. So all orders share these four, again and again.",
     "In the log, Max sees that the clean-up started before the order, and ended after it.",
     "Then he reads the code of this job. It has four workers.",
     "Each worker takes one connection, and keeps it until its ten thousand carts are done.",
     "So all four connections are taken, and the order of Ivo waits until one is free.",
     "The trace did not know this reason. But it showed the place: one service, one call.",
     "Without it, Max has five programs to search."],
    {1: 0.4, 2: 0.4, 5: 0.6, 6: 0.6})

step("The repair",
    "The same picture with the four pipes. At “one worker” three of the workers go away, one stays: one pipe is red-brown (taken), three are free and green. The card 4902 comes and goes through a free pipe at once. Terminal below: WORKERS=1 docker compose up -d ticket (only the last line of its output), then the order again and its answer. At “new trace” the two waterfalls stand below each other on the same scale from 0 to 8 s: before 7.9 s (long, red), after 0.08 s (a thin green line). A small table at the last sentence: clean-up before 9.5 s, now 14.3 s; ticket before 7.9 s, now 0.08 s.",
    ["The repair is small. The clean-up gets only one worker, so it takes only one connection.",
     "The three other connections stay free for the tickets.",
     "Max starts the ticket service again with this setting, and plays the same evening one more time.",
     "Order forty-nine oh two is ready after eighty-three milliseconds.",
     "In the new trace, the write to the store needs less than three milliseconds.",
     "The clean-up now needs fourteen seconds and not ten. But no customer waits for it."],
    {2: 0.5, 4: 0.7, 6: 0.4})

step("When the number gets lost",
    "Terminal: typed: curl -H 'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' \\ -X POST localhost:8000/orders/4903 and its answer. At the right one trace card with the number 4bf92f35… and eight spans, green. Then WITHOUT=requests docker compose up -d ticket and the order 4904. At “four” the one card is replaced by four small ones, each with another number: ad592b41… ticket 2 spans, b09a61cf… price 1 span, 81e4648f… seat 1 span, 36a00c77… payment 1 span, all with a red edge. Between ticket and the three others the letters go without their header line (an empty place, red).",
    ["All of this needs one thing: each program must send the number on. Max tests it.",
     "First, he writes a header himself and sends it with curl. The number begins with four, B, F.",
     "In Jaeger, all eight spans have this number. So the shop takes the number and sends it on.",
     "Then he switches off the part that adds the header to the calls of the ticket service.",
     "The next order works as before, but now it has four short traces and not one.",
     "Price, seat and payment got no number, so each one made a new one.",
     "So when a trace ends too early, look at its last program. It did not send the number on."],
    {3: 0.5, 5: 0.7, 6: 0.4})

step("What is sampling?",
    "At the left a stream of small trace cards, very many, mostly grey-green and short, goes into the Collector. At the right a shelf: Jaeger. At “all” the shelf gets full to its edge. Then in the Collector three rules come as three small gates, each at its word: “error: keep”, “slower than 1 s: keep”, “others: 10 of 100”. The stream goes again: the red card (error) and the long card (slow) go through, eight green ones too, all others fall out at the bottom. Counter: 102 orders in, 10 traces kept. At “end” a clock on the Collector: 30 s.",
    ["A real shop has very many orders, and each one makes eight spans. All of them cost space.",
     "Most of these traces are good and look the same. So you do not need all of them.",
     "Sampling means: keep only a part of the traces. But which part?",
     "The Collector can wait until a trace is complete, and then decide.",
     "Max gives it three rules. Keep each trace with an error. Keep each slow one. Keep a few others.",
     "In his test with one hundred and two orders, ten traces stay.",
     "The slow order and the order with the error are both there."],
    {3: 0.5, 5: 0.6, 6: 0.5})

step("When do you need this?",
    "Two cases from top to bottom, each with its answer at the right. First: one container and one database, and beside them a log line with “ms: 45.5”, green. Second: many small services with arrows between them, and beside them a waterfall, green. At “question” two short questions stand below: “Which service is slow?” -> trace, “Why did it do this?” -> log. A line joins the two at “both”: the trace ID stands in the log line too.",
    ["Do you always need traces? No.",
     "With one program and one database, a log line with the time of each call is enough.",
     "You need a trace when one request goes through some services, and different teams own them.",
     "Then the first question is always: where is the time? A trace answers it with one picture.",
     "It does not replace the log. The trace shows the place, and the log tells the reason.",
     "Many teams write the trace ID into each log line. Then one number finds both."],
    {2: 0.5, 5: 0.5})

step("Dos and don’ts",
    "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason, each at its sentence.",
    ["Some rules help you with each trace.",
     "Give each service its own name, because a bar with no name helps nobody.",
     "Look for the long bar with nothing inside it, because the bars above it only wait for it.",
     "Take personal data out in the Collector, because one place is easy to check.",
     "Do not blame the service at the other end, because the bar belongs to the service that waits.",
     "Do not trust an average, because one slow order is not visible in a thousand fast ones.",
     "Do not keep only a random part of the traces, because the slow one is probably not in it."],
    {4: 0.5})

step("Ivo again, and your turn",
    "Ivo sits in his train at the window, with the ticket on the phone: “Seat 3C”, green tick. Beside him the metro line of the opening, small, green from the first station to the last, with one number on the train and “0.08 s”. Below it two steps for the viewer, one after the other: “1. Take one slow page. Add the times of all its parts” and “2. Compare the sum with the wait of the customer”. At “gap” a small red gap between two bars.",
    ["Look at Ivo one more time. The doors are open, and he buys his ticket.",
     "The clean-up runs again, but three connections are free. The ticket comes at once.",
     "He sits on his train, on seat three C.",
     "A trace follows one request through all programs, and shows the wait that no team measures.",
     "Now it is your turn. Take one slow page of your app, and add the times of all its parts.",
     "Compare the sum with the time that your customer waits.",
     "When you find a gap, no team measures it. A trace shows you where it is."],
    {3: 0.5, 4: 0.6})

J = {
    "slug": "d57-concept", "lesson": "d57", "title": "Follow one request with OpenTelemetry",
    "claim": "A trace follows one request through all programs, and shows the wait that no team measures.",
    "idea": "Ivo waits eight seconds for a train ticket, and four of five teams say that their part is fast. A parcel with one tracking number shows the cure one time, in steps 5 and 6. After that, the story is only the work of Max: he starts four services with OpenTelemetry, plays the evening of Ivo again, finds one bar of 7.8 seconds that belongs to the ticket service, and gives the order a free connection to the store.",
    "map": [["A request", "The parcel"], ["The trace ID", "The number on the label"], ["A span", "One stay in one depot: the scan in and the scan out"],
            ["The traceparent header", "The label that travels with the parcel"], ["Jaeger", "The page that shows all scans in their order"]],
    "limits": ["A parcel is at one place at a time. A request can wait for two services at one time, and one span can be inside another one. Step 6 says this.",
               "Ivo, his train and his evening are examples, and no real money moves. The door with six seconds in step 4 is an example too.",
               "Each terminal line and each bar comes from a real run (redo/brief/runs/d57). The computer had other work, so the same test with 40,000 carts needed between 4 and 13 seconds. The film shows two runs near eight seconds.",
               "The clean-up has 40,000 real carts and really holds the four connections. Nothing in the lab only pretends to wait.",
               "The film shows the evening again on a test system. The real evening has no trace, because nobody measured it then.",
               "The trace has no span for the wait itself. The bar SET has the wait and the write in it. The task on the page adds a span for the wait: 8,603 ms of wait, and then 1.1 ms for SET."],
    "poster": "1.96",
    "fine": ["evening", "sampling", "nothing", "missing", "everything", "during"],
    "say": {"curl": "curl", "Jaeger": "yay-ger", "traceparent": "trace parent", "OpenTelemetry": "open telemetry", "opentelemetry-instrument": "open telemetry instrument",
            "SET": "set", "ID": "I D", "clean-up": "clean up", "Redis": "reddis", "oh": "oh", "B, F": "bee, eff"},
    "view": {"open": [1], "analogy": [5, 6], "back": [9], "job": [15, 20], "where": [2, 3, 12, 15], "when": [22], "dos": [23],
             "hard": {"the wait belongs to nobody": [3, 4], "trace, span and trace ID": [7, 9], "the number goes from program to program": [10, 20],
                      "a program that does not change": [11, 12], "the long bar belongs to the service that waits": [17, 18]}},
    "steps": S}
CMDS = r"""docker compose logs --no-log-prefix | grep '"4902"'

docker compose exec store redis-cli info commandstats \
    | grep cmdstat_set:

docker compose up -d --build

curl -X POST localhost:8000/orders/4901

docker compose exec ticket python fill.py 40000

curl -X POST localhost:8000/clean-up

curl -X POST localhost:8000/orders/4902

docker compose logs --no-log-prefix ticket | tail -3

WORKERS=1 docker compose up -d ticket

curl -H 'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' \
    -X POST localhost:8000/orders/4903

WITHOUT=requests docker compose up -d ticket

curl -X POST localhost:8000/orders/4904
"""
F.mkdir(parents=True, exist_ok=True)
(F / "story.json").write_text(json.dumps(J, indent=1, ensure_ascii=False) + "\n"); (F / "commands.txt").write_text(CMDS)
print(len(S), "steps,", sum(len(l.split()) for s in S for l in s["lines"]), "words")
