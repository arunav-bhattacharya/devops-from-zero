"""The script of the film d77, "Load tests before the big day". Run: python3 redo/brief/gen/d77_story.py
It writes videos/story/d77/story.json and commands.txt. The numbers come from redo/brief/runs/d77 (film.log, next.log, more.log)."""
import json, pathlib
TOP = pathlib.Path(__file__).resolve().parents[3]; OUT = TOP / "videos/story/d77"; OUT.mkdir(parents=True, exist_ok=True)
STEPS = []


def step(title, picture, *lines, more=None, **kw):
    s = {"title": title, **kw, "picture": picture, "lines": list(lines)}
    if more: s["more"] = {str(k): v for k, v in more.items()}
    STEPS.append(s)


step("Rain moves the concert",
     "Felix at the bus stop in the rain with his phone (cu4-bus). The large phone is the app Ticketline, the clock says 18:00: “Tonight: the hall, not the park”, and a button “Change my ticket”. At “loads” the page has only a loading ring. Signs: Expected “A ticket for the hall” (green), Wrong “The page loads and loads” (red). "
     "Behind the scene, at “same minute”: a lake with ice, cut from the side, straight, with a ruler for its thickness. At “one person” a single person stands on the ice, and all is well. Then a crowd comes from the shore, and at “loads and loads” the ice has a red crack under it. "
     "At the title the same ice carries green weights that the team put there, a mark says how much it holds, and the crowd stays below the mark.",
     "It rains, so the big concert of tonight moves from the park into a hall.",
     "The concert begins in one hour, and each guest must change the ticket in the app.",
     "Felix does it at the bus stop. But twenty thousand others do it in the same minute.",
     "The page loads and loads. All of them tap again and again, and the shop never gets free.",
     "The first song begins, and Felix still has a ticket for the park.",
     "The team did test this page. One person changed one ticket, in less than a second.",
     "A load test sends a crowd before the real crowd comes.",
     "In this video, you make this crowd, find the part that breaks first, and repair it.",
     more={4: 0.4, 5: 0.6},
     open={"problem": "Twenty thousand guests change their ticket in the same minute, and the page loads and loads. The team tested it with one person.",
           "topic": "Load test: send a crowd before the real crowd comes",
           "promise": "You make a crowd, find the part that breaks first, and repair it."})

step("The test that was green",
     "Ingrid at her desk with a laptop, the next morning. On the laptop a test report as a card: “1 guest, 1 ticket, 0.2 s” with a green tick. At “correct” the tick gets larger. At “different question” two questions stand below each other: “Does it work for one?” with the green tick, and “Does it work for all at the same time?” with an empty place. At the last sentence the second question gets the blue mark.",
     "Ingrid leads the team that runs the shop Ticketline. The next morning, she reads the old test.",
     "One guest, one ticket, two tenths of a second. The new ticket was correct.",
     "So the test was right. But it answered a different question.",
     "It asked: does the page work for one person?",
     "Nobody asked: does it still work when all of them come at the same time?",
     "For this question, one guest is not enough. She needs a crowd.",
     more={3: 0.4, 5: 0.5})

step("Heavy sacks on a new stand",
     "Soft 3D: a new grandstand of a stadium, with empty rows of seats. At “sack” two workers carry heavy sacks and put one on each seat, row by row. At “bends” a worker looks at a beam below the stand, which bends a little, and at a mark on a ruler beside it. At “one beam” only one beam bends more than the others, and it goes over the mark (clay). At “stronger” a second beam comes beside it, and it goes back under the mark (green). Then visitors come and sit down.",
     "Think of a new grandstand. Before the first visitor comes, workers put a heavy sack on each seat.",
     "Then they look below: how far does the stand bend? A mark shows how far it is allowed to bend.",
     "One beam bends too far, and all the others are fine.",
     "So they make this one beam stronger, and they put the same sacks there again.",
     "Now the stand stays below the mark. Only now may the visitors come in.",
     more={2: 0.4, 4: 0.5}, beat="MAP", shows="A grandstand")

step("The stand and the shop",
     "The same picture. The pairs come one by one, each at its word: the sacks = the invented guests, the mark = the limit, how far it bends = how long a guest waits, the one beam = the first full part of the shop. At “sit still” the sacks stay, and beside them small guests come and go through the shop. At “empty” the stand with sacks has no person, and the real shop gets a small sign “not here”.",
     "The sacks are invented guests, and the stand is the shop.",
     "How far the stand bends is how long a guest waits. The mark is the longest wait that you accept.",
     "And the one beam is the part of the shop that is full first.",
     "One thing is different. A sack sits still, but guests come and go in each second.",
     "So for a shop, you do not count how many are there. You count how many come in one second.",
     "One thing is the same: in the test, the stand is empty. So test a copy, not the live shop.",
     more={3: 0.4, 5: 0.6}, beat="SHOW", shows="A grandstand")

step("How many guests come in one second?",
     "Flat. At “message” one message goes to a field of small phones, all at the same time. At “twenty thousand” the number 20,000 and a clock with one minute. Then the calculation, one part after the other: 20,000 guests : 60 seconds = 333 guests in each second. At “rate” the name comes under the 333, blue. At the last sentence two cards: “spread over the hour: 6 in each second” (pale) and “all in one minute: 333” (blue mark).",
     "How large must the crowd be? Ingrid calculates it from the real evening.",
     "The message about the hall went to all guests at the same moment: to twenty thousand phones.",
     "People open it at once. So in the worst case, all of them tap in one minute: in sixty seconds.",
     "Twenty thousand divided by sixty is about three hundred thirty-three guests in each second.",
     "Such a number, so many in each second, is called a rate.",
     "Over the full hour, it is only six in each second. So count the worst minute, not the hour.",
     more={4: 0.6, 5: 0.4})

step("Four windows, one minute each",
     "Flat, straight from the front: the old ticket office at the park, with four windows in a row and a clerk at each one. At “one minute” a guest stands at each window, and a clock goes round one time; then these four go away with a ticket, and the next four stand there. At “four guests” the sum: 4 windows, 1 minute for each guest = 4 guests in a minute. At “half a minute” the clock goes only half round, and the sum changes to 8, then it goes back to 4.",
     "What can a shop carry? Take something small first: the old ticket office at the park.",
     "It has four windows. Each guest needs one minute, and has a window for all of this time.",
     "So in one minute, four guests get a ticket. In ten minutes, it is forty.",
     "Change one number: a guest needs only half a minute. Then eight guests fit into one minute.",
     "So you need two numbers: how many windows, and how long each guest keeps one.",
     more={3: 0.5, 4: 0.5})

step("Six come, four go",
     "The same four windows, again one minute for each guest. At “three” three guests come, all go to a window at once, one window stays free: green. At “six” six guests come: four go to the windows, two stand in a queue. A small table grows beside it: after 1 minute 2, after 2 minutes 4, after 10 minutes 20. At “last one” the last person of the queue gets the blue mark, and the sum: 20 guests : 4 in a minute = 5 minutes. At the last sentence two bars: “at the window 1 min”, green, and “in the queue 5 min”, red.",
     "Now three guests come in each minute. All of them find a free window, so nobody waits.",
     "Then six come in each minute. Four get a ticket, and two are left. They stand in a queue.",
     "In the next minute, two more are left. After ten minutes, twenty people stand there.",
     "The last one waits until all twenty have a ticket. With four in a minute, this is five minutes.",
     "The clerks are as fast as before: one minute for each guest. Only the queue is new.",
     "So the change is sudden. Up to four in a minute, nobody waits. Above four, the wait only grows.",
     more={2: 0.4, 4: 0.7, 6: 0.6})

step("The windows are full, and nobody works hard",
     "One window large. The minute of one guest as a bar: 5 seconds “write the seat”, 50 seconds “on the phone with the hall”, 5 seconds “write the code”. At “phone” the clerk holds a phone and waits, her hands lie still. At “busy” a small dial “work of the clerk” stands low, green. The guest stands at the window all the time, and the queue behind him grows. At “keeps the window” the window gets a red frame.",
     "Look at one of these minutes. The clerk writes the seat down. This needs five seconds.",
     "Then she calls the hall and waits on the phone for the code of the door. This needs fifty seconds.",
     "At the end, she writes the code on the ticket. This needs five seconds more.",
     "So for most of the minute, she only waits. Nobody here works hard.",
     "But the guest keeps the window all the time, and nobody else can use it.",
     "All windows are full, the queue grows, and still no person is busy. Remember this picture.",
     more={4: 0.5, 6: 0.6})

step("A small copy on the laptop",
     "The big picture of this film, which stays until the end. At the left a phone with a guest, in the middle the shop as a container, at the right the database with the known sign of Postgres; above the shop the door system of the hall, with a small sign “stand-in”. Before it, at “ten equal copies”, a row of ten containers with 333 above it; one of them comes to the front, and 333 becomes 33. Terminal, folder ticketline-load: typed: docker compose up -d --build --wait, and its last lines.",
     "Back to the shop. Ingrid does not send her crowd to the live shop, because real guests buy there.",
     "The live shop runs in ten equal copies, and each one takes one tenth of the guests.",
     "So she builds one copy on her laptop, and it must carry thirty-three guests in each second.",
     "Docker Compose starts three containers: three packed programs. The first one is the shop.",
     "The second one is the database Postgres, which keeps all tickets.",
     "The third one is a stand-in for the door system of the hall. It makes the codes for the door.",
     more={3: 0.6})

step("The way of one guest",
     "The big picture. Terminal: curl -d 4711 localhost:8000/swap and its answer. Then the same way again, slowly, along the picture with a clock that counts in milliseconds: at “seat” from the shop to the database, the row 4711 gets seat 1; at “code” from the shop to the hall, 200 ms, long; at the last trip back to the database, the row gets the code H00001. Below, the bar of this one request: a very short piece, a long piece “the hall”, a very short piece. The sum: about 0.2 s.",
     "First she is the guest. With the tool curl, she sends the number of a ticket: forty-seven eleven.",
     "The answer comes: a seat in the hall, and a code for the door.",
     "The shop did three things. It took a free seat and wrote it into the database.",
     "Then it asked the hall for the code. This needs two tenths of a second.",
     "At the end, it wrote the code into the database. Each of the two writes is very short.",
     "So one guest needs a little more than two tenths. It is the minute of the clerk, only faster.",
     more={2: 0.4, 6: 0.5})

step("One guest, written down",
     "At the left the editor with guest.js: line by line, each at its word: the import of http, the line with number, the line http.post. At the right the big picture, small. At “k6” a container with the known sign of k6 comes in front of the shop, at the left. At “run” the terminal: docker compose run --rm k6 run /load/guest.js, and from the report only the two lines http_req_duration and iterations. At “report” a frame around them.",
     "To make a crowd, she needs a program that plays guests. She takes k6, a free tool.",
     "Such a test with invented guests is a load test.",
     "k6 wants to know what one guest does. So she writes the file guest.js, in JavaScript.",
     "One guest is two lines. The first one takes the next ticket number, the second one sends it.",
     "Then she starts k6, also in a container. With no other option, it plays one guest, one time.",
     "k6 writes a report. One iteration, this is one guest, needed @ONEW@ milliseconds.",
     "One second has one thousand milliseconds. So this is again a little more than two tenths.",
     more={4: 0.5, 6: 0.4})

step("What is a virtual user?",
     "Ten small figures inside of the k6 container, numbered 1 to 10. One figure large in front: it sends a ticket, waits with a clock, gets the answer, and sends the next one at once, in a circle. At “virtual user” the name, blue. Terminal: typed: docker compose run --rm k6 run --vus 10 --duration 30s /load/guest.js, then three lines of the report: iterations with its rate, http_req_duration. At the last sentence the time gets a green tick.",
     "One guest is no crowd. So she tells k6 to play ten guests for thirty seconds.",
     "Each one sends a ticket, waits for the answer, and sends the next one, again and again.",
     "Such an invented guest is a virtual user. In the command, V U S is the short form of it.",
     "The report counts about @POLRW@ requests in each second, and an answer needs half a second.",
     "Alone, it was two tenths. But half a second is fine too. So is the shop ready for the evening?",
     more={2: 0.4, 4: 0.5})

step("Guests who are too polite",
     "The ten figures again, and a dial “requests in each second”. Upper half: the answer needs 0.5 s, so each guest sends 2 in a second, 10 x 2 = 20. At “five seconds” the clock gets longer: 10 guests in 5 seconds = 2 in a second, and the dial falls from 20 to 2, red. At “real guests” the bus stop with Felix: he taps, and he does not look at the others; beside him a new phone and a new phone, in each second. At the last sentence two rows: “polite: a slow shop gets fewer guests” and “real: a slow shop gets the same crowd”.",
     "No. These ten guests are too polite. No new ticket comes before an old one is ready.",
     "Calculate it. An answer needs half a second, so each guest sends two in a second. Ten send twenty.",
     "Now the shop gets very slow, and an answer needs five seconds.",
     "Then ten guests send only ten requests in five seconds. This is two in one second.",
     "So exactly when the shop is in trouble, this test takes the crowd away.",
     "Felix at the bus stop does not do that. He taps when he gets the message.",
     "He does not know how many others still wait.",
     more={2: 0.5, 4: 0.6, 5: 0.6})

step("Guests who come at a rate",
     "At the left the editor with crowd.js, only the lines of the scenario: executor, rate, timeUnit, duration, preAllocatedVUs; each line lights up at its word. At the right a line of seconds, 1, 2, 3, and under each second exactly 33 small guests who come in, also while the older ones still stand there and wait. At “arrival rate” the name in blue. At “keeps two thousand ready” a room in the k6 container with 2,000 figures; each new guest takes one figure out, and gives it back with the answer.",
     "So Ingrid writes a second file with the same guest. But now, the clock decides when a guest comes.",
     "Rate is the number of new guests. Time unit is one second, and duration is thirty seconds.",
     "With a rate of thirty-three, thirty-three new guests come in each second.",
     "They also come when the first ones wait. This is an arrival rate: real people come like this.",
     "k6 still needs a virtual user for each guest who waits. So she lets it keep two thousand ready.",
     "Why two thousand? Thirty-three guests for thirty seconds are one thousand. Later, she sends more.",
     more={3: 0.4, 4: 0.6})

step("Two people in the slow end",
     "Twenty small guests in one row, from the fastest one to the slowest one. Above each one a bar: eighteen times 0.2 s, then two times 6.2 s, clay. At “average” the sum on paper: 18 x 0.2 + 2 x 6.2 = 16, and 16 : 20 = 0.8 s; a dashed line at 0.8, and a green tick that then turns into a question mark. At “number nineteen” the blue mark at the nineteenth guest, with 6.2 s. At “p95” the name, and “19 of 20 = 95 of 100”.",
     "The crowd can come. But which number says if all is well? Take twenty guests with their times.",
     "Eighteen of them need two tenths of a second. Two of them need more than six seconds.",
     "The average is eight tenths. It is under one second, and it looks fine.",
     "But it is the time of nobody, and it hides the two people who wait.",
     "So put the times into a row, from fast to slow, and look at number nineteen of twenty.",
     "It is more than six seconds, and you see the trouble at once.",
     "Nineteen of twenty is the same as ninety-five of one hundred. So this number is called p95.",
     "And why not the very last one? One guest alone can be slow by chance, so leave a few out.",
     more={3: 0.5, 5: 0.5, 7: 0.6})

step("The limit comes before the test",
     "The editor with crowd.js, only the lines of thresholds: http_req_duration: ['p(95)<3000'] and http_req_failed: ['rate<0.01']; each one lights up at its sentence, and in plain words beside it: “95 of 100 guests: under 3 seconds”, “errors: fewer than 1 of 100”. At “threshold” the name, blue. At “after the test” two people look at a number “4 s”: one says “good”, one says “bad”. At the last sentence the mark of the grandstand, small, for one moment.",
     "And how long may a guest wait? Ingrid asks the team, and they agree on three seconds.",
     "Longer, and people tap again. Much shorter, and each small delay of the laptop stops the test.",
     "So she writes: p95 must stay below three thousand milliseconds.",
     "The second limit is for errors: fewer than one of one hundred. One alone can fail by chance.",
     "Such a limit in the test is a threshold. k6 compares it with its numbers, and says yes or no.",
     "Why before the test? After it, each person finds a reason why the number is good enough.",
     more={2: 0.4, 3: 0.4, 4: 0.5})

step("Ten guests in each second",
     "The big picture with k6 at the left. Terminal: typed: docker compose run --rm k6 run -e RATE=10 /load/crowd.js. The report: the part THRESHOLDS with two green ticks and their values. At “ten” ten dots in each second go through the shop, evenly, and none waits. At the right a small table begins: rate, p95. The rows 1 and 10 come in, green.",
     "Now the first real test. The word rate gives the number, and she begins small.",
     "With one guest in each second, all is well. So she takes ten.",
     "Thirty seconds later, the report comes: two limits, two green ticks.",
     "Ninety-five of one hundred guests have their ticket in less than half a second.",
     "Why does she begin so small? Now she knows that her test works, and what a normal time is.",
     "And why only thirty seconds? If a queue grows, you see it soon. A short test is quick to repeat.",
     more={3: 0.4})

step("Thirty-three guests in each second",
     "The same picture, RATE=33. The dots come faster, and in front of the shop a crowd grows. The report: p(95)<3000 with a red cross and p(95)=@P33S@s; rate<0.01 with a green tick and rate=0.00%. The table gets the row 33, red. At “no error” the green tick gets a large question mark. A cup of tea or something like it is not there.",
     "Then she sends the crowd of the evening: thirty-three in each second.",
     "The report has a red cross. Now p95 is not two tenths of a second. It is about @P33W@ seconds.",
     "The crowd is only three times as large as before, but the wait is about @FACTOR@ times as long.",
     "And look at the second limit: no error. Each guest gets a correct ticket, but far too late.",
     "So a page that counts only errors stays green on this evening.",
     more={2: 0.7, 4: 0.6})

step("The wait grows with each second",
     "A chart that grows from left to right: across the seconds in which a guest comes (0 to 30), up the time until the answer (0 to 20 s). The points come with the voice: a guest at the start 0.2 s, a guest at 15 s about @MIDN@ s, a guest at the end about @ENDN@ s; they are on one straight line. More points (second in which the guest came: wait): @SERIES@. Beside it a second small chart “rate 10”: flat. At “known picture” the four windows with their queue, small.",
     "When does this happen? Ingrid looks at the guests in the order in which they came.",
     "The first ones get their ticket at once. Nothing is wrong with the shop.",
     "A guest who comes after fifteen seconds waits about @MIDW@ seconds.",
     "A guest who comes at the end waits about @ENDW@ seconds.",
     "The wait grows with each second, on a straight line. You know this picture from the four windows.",
     "More guests come in than go out. So somewhere in this shop, people stand in a queue.",
     more={4: 0.6, 5: 0.5})

step("Which part is full?",
     "The big picture with the crowd of 33 all the time. Terminal: docker stats --no-stream, with only the columns NAME, CPU %, MEM USAGE: the rows shop, db, hall, k6 with the real values. At each word a dial at the part: shop @CPUS@ %, database @CPUD@ %, hall @CPUH@ %; all low and green; the dial of the shop ends at 50 %. At “k6” its dial too. At the last sentence all dials are green, and the crowd before the shop still grows, red.",
     "Where is this queue? During the test, docker stats shows Ingrid how busy each part is.",
     "One processor that works all the time has one hundred percent. This shop has half of one: fifty.",
     "The shop needs about @CPUSW@ percent, and the database about @CPUDW@. Both are almost free.",
     "The memory is free too. So the usual page with the graphs says: a quiet evening.",
     "And k6, the program that makes the crowd? It also has time, so the test itself is not the problem.",
     "All parts are free, and all guests wait. It is the picture of the clerks on the phone.",
     more={3: 0.5, 6: 0.6})

step("What is a connection pool?",
     "The shop and the database large. At “line” one thin line between them, with the word “connection”. At “opens” a new line is built: a handshake, a small clock, and in the database a small helper takes a place. At “four” four lines stand there all the time, numbered 1 to 4; a request takes line 2, sends its write, and gives the line back to a small rack: the pool. At “fifth” four requests hold the four lines, and a fifth one stands in front of the empty rack.",
     "One more thing stands between the shop and the database: the connections.",
     "A connection is an open line between two programs. Without one, the shop cannot ask the database.",
     "A new line for each guest costs time, and each open line needs a place in the database.",
     "So the shop opens some lines at its start and keeps them. A request takes one and gives it back.",
     "Such a store of open lines is a connection pool. In this shop, it has four.",
     "And when all four are taken? Then the next guest waits until a line comes back.",
     more={4: 0.5, 6: 0.6})

step("Four open lines that do nothing",
     "Two terminals below each other. First: curl localhost:8000/line and the answer: lines 4, free 0, guests who wait @WAITN@. Then typed: docker compose exec db psql -f /lines.sql and its answer: idle in transaction | 4. At “idle” the four lines between the shop and the database stand still, grey, and each one is held by a request that looks up to the hall. At “transaction” a small frame BEGIN ... COMMIT around the two writes, with the wait for the hall in the middle.",
     "Is the queue here? The shop says: four lines, none free, and @WAITW@ guests wait.",
     "And what do the four lines do in this moment? She asks the database.",
     "Its answer: idle in transaction, four times. Idle means: it does nothing.",
     "A transaction is a group of commands that belong together. Here it began, and it did not end yet.",
     "So the database waits for the shop, and the shop waits for the hall.",
     "The four lines are the four windows. All are taken, and nobody works.",
     more={1: 0.5, 3: 0.5, 6: 0.7})

step("The sum that you can do in your head",
     "The four lines as four windows, with a clock of 0.2 s. The sum comes part by part: 1 second : 0.2 seconds = 5 guests on one line; 4 lines x 5 = 20 guests in each second. A mark at 20, blue. Then 33 come, 20 go, 13 stay; the table: after 1 s 13, after 2 s 26, after 30 s 390. At “last one” 390 : 20 = 19.5 s. At the right the chart of step 19, small, with its last point: @ENDN@ s, green tick “the sum fits”.",
     "Now calculate. A guest keeps a line for two tenths of a second.",
     "So in one second, one line serves five guests, one after the other.",
     "Four lines serve twenty. This is all that the shop can do in one second.",
     "Thirty-three come, twenty go, and thirteen are left. In each second, thirteen more.",
     "After thirty seconds, three hundred ninety people stand in the queue.",
     "The last one waits until they are gone, twenty in each second. This is almost twenty seconds.",
     "The test says @ENDW@. Each guest needs a little more time, so the sum explains the test.",
     "And the ten polite guests? Twenty go in one second, so ten need half a second. It fits too.",
     more={3: 0.6, 4: 0.5, 6: 0.7})

step("The neck of the bottle",
     "A bottle, straight from the side, upside down, and water that runs out through its neck. At “neck” the neck gets the blue mark. At “wider bottle” the body gets wider, and the same thin stream comes out. Then the shop in the same form: guests, processor, lines, database as four pieces of a pipe; the piece “4 lines” is narrow. At “faster computer” the piece “processor” gets wider: the stream stays the same, 20 in each second. At “wider neck” the narrow piece opens.",
     "Turn a full bottle over. How fast the water comes out depends only on its neck.",
     "A wider bottle does not help. The neck is the narrowest place, and all water goes through it.",
     "In a system, the first full part has the same effect. So its name is bottleneck.",
     "Here it is the four lines. A faster processor changes nothing, because the old one was free too.",
     "So never repair the part that you know best. Find the first full part, and repair this one.",
     more={2: 0.4, 3: 0.5})

step("Are more lines the answer?",
     "Two ways side by side. Left “more lines”: 8 lines instead of 4, the sum 8 x 5 = 40 guests in each second; the test with 33: green tick, small. At “one hundred” the database with a board of 100 places; ten copies with four lines take 40, with eight lines 80. At “nothing” all lines are grey most of the time. Right “less time on the line”: the bar of one guest from step 10; the long piece “the hall” gets the blue mark.",
     "The sum has two numbers, so there are two ways. More lines, or less time on each line.",
     "Eight lines serve forty guests in each second. In a test, this works, and the limits hold.",
     "But each line takes a place in the database, and it has only one hundred of them.",
     "Ten copies with eight lines take eighty places. So the next, larger concert does not fit.",
     "And why buy more windows, when the clerks only wait on the phone?",
     "So first look at the second number: for what does a guest need the line all this time?",
     more={2: 0.4, 4: 0.5, 6: 0.4})

step("Give the line back while you wait",
     "The editor two times, side by side: swap1.py and swap2.py. In swap1.py the block with pool.connection() has the three lines; the line ask_hall in it gets red. In swap2.py the line ask_hall stands outside, between two short blocks, green. Below, the bar of one guest: in red the time with a line, 0.2 s; then two very short green pieces, and between them the long piece without a line. At “window” the guest of the ticket office steps to the side, and the next one stands at the window.",
     "The code tells it. The shop takes a line, writes the seat, asks the hall, and writes the code.",
     "Only then does it give the line back. So it holds the line while it waits for the hall.",
     "In the new version, the shop writes the seat, and gives the line back at once.",
     "Then it asks the hall, with no line. When the code comes, it takes a line again and writes it.",
     "At the window, it is the same: take a step to the side while the clerk waits for the hall.",
     "This has a price: for a moment, a guest has a seat and no code. What if the hall fails?",
     "Then the guest taps again. The shop finds the same seat, and asks for the code one more time.",
     more={2: 0.5, 4: 0.6, 6: 0.5})

step("The same crowd again",
     "Terminal: typed: VERSION=2 docker compose up -d --wait shop, then the command with RATE=33 again. The report: two green ticks, p(95)=@P33BRAW@. The big picture: 33 dots in each second go through, no queue, and the four lines are free most of the time. Table: “33, before: @P33S@ s” red, “33, after: @P33BS@ s” green. At “one thing” the two test cards beside each other: same rate, same time, same laptop; only the version is different.",
     "Ingrid starts version two of the shop, and sends exactly the same crowd.",
     "Two green ticks. Before, p95 was @P33W@ seconds. Now it is two tenths of a second.",
     "The laptop is the same, the database is the same, and four lines are still enough.",
     "She changed only one thing between the two tests. So she knows what helped.",
     "With two changes at the same time, nobody knows which one did it.",
     more={2: 0.7, 4: 0.4})

step("Go on to the next wall",
     "Two terminals. At the left RATE=66: two green ticks, and the table grows: 33, 66, green. Then RATE=400: a red cross, p(95)=@P400RAW@. At the right docker stats: the row shop @CPU400@ %, and its dial stands at its end, 50 %, red; the row db @CPUD400@ %. The four lines are mostly free, green. At “more copies” a second container of the shop comes beside the first one, only as an idea, dashed. At the last sentence a card: “one copy: at least 66 in each second”.",
     "And if the next concert is larger? She sends two times as many, sixty-six. The limits hold.",
     "Then she wants to see the next wall. With four hundred, the red cross comes back.",
     "So a different part is full now. She looks at each part again.",
     "This time, the processor of the shop is at its end: it uses all of its fifty percent.",
     "For this kind of full, more copies of the shop help, because each copy brings its own processor.",
     "Ingrid writes it down: one copy carries sixty-six, two times what the evening needs.",
     more={3: 0.5, 5: 0.5})

step("Can the test itself be full?",
     "The k6 container large, with its room of virtual users. First the old shop with the slow answers: at “each guest who waits” figures leave the room and stand in the queue before the shop. Then a room with only 50: soon it is empty, and new guests who want to come are crossed out in grey: “dropped iterations @DROP@”. The report line dropped_iterations gets the red mark. At “own processor” the dial of k6, and on the laptop below k6, shop and database share one computer.",
     "One question stays open. Can k6 itself be the first full part?",
     "Each guest who waits needs a virtual user. Ingrid tries the old shop with only fifty of them.",
     "Soon all fifty wait, and no one is left to play the next guest. So this guest never comes.",
     "The report calls them dropped iterations. Here, there are @DROPW@ of them.",
     "Then the crowd was too small, and p95 looks far too good. So read this number in each report.",
     "Look at the processor of k6 too, because here, k6 and the shop share one laptop.",
     more={3: 0.5, 4: 0.4})

step("A test that can say no",
     "The terminal: the end of the run with the old shop, then echo $? and @EXIT@, red; then the same with the new shop: 0, green. At “pipeline” a row of steps as in GitHub Actions: build, test, load test, release; at “stops” the step load test is red, and release stays grey. At “small one” a clock 30 s beside it.",
     "Next month, somebody changes the code again. Who remembers to test it with a crowd?",
     "k6 ends with an exit code, the number that a program gives back. Zero means good.",
     "When a threshold does not hold, the code is @EXITW@.",
     "So the test fits into the pipeline, the fixed steps that each change goes through.",
     "If somebody holds the line too long again, the pipeline stops, and the change does not go out.",
     more={3: 0.5, 5: 0.4})

step("When is a small test enough?",
     "Three cards, one after the other: “an app for ten users”: one small test, one time; “a known big day”: the full test, with the crowd of the worst minute; “a shop of somebody else”: red, a stop sign. At “localhost” the address of the lab with a green lock: the crowd stays inside of the laptop. At “attack” a crowd that comes from many places to a strange shop, red.",
     "Do you always need all of this? An app with ten users needs one small test before it starts.",
     "You need the full test before a big day: a sale, a concert, the last day for a form.",
     "Then count the worst minute, and test one copy with its part of the crowd.",
     "One rule has no exception: send a crowd only to your own system, or with a written yes.",
     "For a shop of somebody else, your crowd is an attack. It stops real customers.",
     "Here all parts run on one laptop, and the crowd never leaves it.",
     more={4: 0.6, 5: 0.5})

step("Dos and don’ts",
     "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason, each at its sentence.",
     "Take these rules into your next load test.",
     "Let the guests come at a rate, because real people do not wait for each other.",
     "Write the limit down before the test, because after it, each number looks good enough.",
     "Do the sum first, lines and seconds, because then you know if you can believe the test.",
     "Do not change two things between two tests, because then you do not know what helped.",
     "Do not look only at the processor, because a full part can wait and do nothing.",
     "Do not test the live shop, because your crowd takes the place of real guests.",
     more={4: 0.5})

step("The rain again, and your turn",
     "Felix at the bus stop in the rain, his phone with “Hall, seat 1, code H00001”, green. The ice of the opening, small, with the green weights and the mark, and the crowd below the mark. Then four lines between the shop and the database, mostly free. Below, for the viewer, two lines, one after the other: “1. How many guests come in your worst minute?” and “2. Divide by 60”. At the last sentence the sum of the film with empty fields: lines ... , seconds ... , guests in each second ....",
     "Look at Felix one more time. It rains, the concert moves, and twenty thousand people tap.",
     "This time, a crowd was there before them, and it found the four full lines.",
     "So his page answers at once: a seat in the hall, and a code for the door.",
     "A shop has a number that it can carry. You can calculate it, and then you test it.",
     "Now it is your turn. How many customers come to your app in its worst minute?",
     "Divide this number by sixty, and write it down. This is the rate of your first load test.",
     more={3: 0.5, 5: 0.6})

try: N = json.loads((TOP / "redo/brief/runs/d77/numbers.json").read_text())
except FileNotFoundError: N = {}; print("no numbers yet")


def fill(o):
    if isinstance(o, str):
        for k, v in N.items(): o = o.replace(f"@{k}@", v)
        assert not N or "@" not in o, o
        return o
    return {k: fill(v) for k, v in o.items()} if isinstance(o, dict) else [fill(v) for v in o] if isinstance(o, list) else o


S = {
    "slug": "d77-concept", "lesson": "d77", "title": "Load tests before the big day",
    "claim": "Send a crowd before the real crowd comes, and find the first part that is full.",
    "idea": "Rain moves a concert into a hall, and twenty thousand guests change their ticket in the same minute. A new grandstand with a sack on each seat shows the idea one time, in steps 3 and 4. After that, the story is only the work of Ingrid: she calculates with four windows of a ticket office how a queue grows, "
            "writes one guest in k6, lets thirty-three of them come in each second, finds four connections that are full while no processor is busy, repairs this one part, and sends the same crowd again.",
    "map": [["The load test", "The sacks on all seats"], ["How long a guest waits", "How far the stand bends"],
            ["The limit that you write down before", "The mark for the bend that is still allowed"], ["The first part that is full", "The one beam that bends too far"]],
    "limits": [
        "Sacks sit still, and guests come and go in each second. Step 4 says this.",
        "The four windows in steps 6 to 8 are no second comparison. They are the smallest example for the sum, with numbers that one can calculate in the head. Step 22 and step 26 look back at them for one sentence each.",
        "Felix, the concert, the 20,000 guests and the ten copies of the shop are examples. That all guests come in one minute is the worst case, and step 5 says so.",
        "In the opening, the shop does not get free because people tap again and again. The lab has no such second tap. Without it, the queue of 20,000 guests is gone after about 100 seconds.",
        "Each terminal line comes from a real run (redo/brief/runs/d77) on a Mac with 12 cores that also had other work. Where a test ran three or five times, the film shows the middle one. The times change from run to run, and with ten times more work than processors, the good version fails too.",
        "20 guests in each second is a calculation: four lines, 0.2 seconds each. The real shop needs some milliseconds more for each guest, so it carries a little less than 20.",
        "The door system of the hall is a stand-in that waits 0.2 seconds. A real one can become slower with a crowd, and then it is a full part of its own.",
        "k6, the shop and the database share one laptop. For a real test, k6 runs on its own computer."],
    "poster": "1.96",
    "fine": [],
    "say": {"k6": "K six", "p95": "P ninety-five", "guest.js": "guest dot J S", "V U S": "V U S", "Postgres": "post-gress", "docker stats": "docker stats"},
    "view": {"open": [1], "analogy": [3, 4], "back": [5], "job": [9, 29], "where": [2, 9, 20, 30], "when": [31], "dos": [32],
             "hard": {"why a queue grows": [6, 7], "full and not busy": [8, 22], "guests who do not wait for each other": [12, 14], "the average hides the slow end": [15, 15], "lines and seconds give the limit": [21, 23]}},
    "steps": STEPS}

CMDS = r"""docker compose up -d --build --wait

curl -d 4711 localhost:8000/swap

docker compose run --rm k6 run /load/guest.js

docker compose run --rm k6 run --vus 10 --duration 30s /load/guest.js

docker compose run --rm k6 run \
    -e RATE=10 /load/crowd.js

docker compose run --rm k6 run \
    -e RATE=33 /load/crowd.js

docker stats --no-stream

curl localhost:8000/line

docker compose exec db \
    psql -f /lines.sql

VERSION=2 docker compose up \
    -d --wait shop

docker compose run --rm k6 run \
    -e RATE=66 /load/crowd.js

docker compose run --rm k6 run \
    -e RATE=400 /load/crowd.js

echo $?
"""
if __name__ == "__main__":
    (OUT / "story.json").write_text(json.dumps(fill(S), indent=1, ensure_ascii=False) + "\n"); (OUT / "commands.txt").write_text(CMDS)
    print(len(STEPS), "steps,", sum(len(l.split()) for s in STEPS for l in s["lines"]), "words")
