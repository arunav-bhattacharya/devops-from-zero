"""The script of the film d51, "Questions to Prometheus with PromQL". Run: python3 redo/brief/gen/d51_story.py  (writes videos/story/d51/story.json and commands.txt)

Each number of a terminal comes from redo/brief/runs/d51/film.log. The plan: docs/stories/g5.json. What changed and why: docs/stories/notes/d51.md."""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d51"
STEPS = []


def step(title, picture, lines, more=None, **k):
    s = {"title": title, **k, "picture": picture, "lines": lines}
    if more:
        s["more"] = {str(a): b for a, b in more.items()}
    STEPS.append(s)


step("The line that fell to zero",
     "Bruno (cu6-car: short grey hair, dark green jacket, grey shirt) stands on the street beside his car, with his phone. The phone shows the dashboard “Bookshop” with one graph, “Orders”. Its line goes up slowly to 90,000. At “noon” the line falls straight down, to the ground of the graph, and stays there. Signs: Expected “Orders come in” (green), Wrong “Orders at zero” (red). At “stops” a switch “Campaign” on the phone goes from on to off. "
     "Behind the scene, at “new version”: the mileage counter of a car, five wheels with the number 90 000, large. At “again at zero” all wheels turn to 00 000, and the zeros are red. Below it a road goes by, always at the same speed: this is “customers ordered all the time”. At “The cure” a speedometer stands beside the counter. Its needle is green and stands still, while the counter turns from 90 000 to 00 000 one more time.",
     ["Bruno runs a large campaign for a bookshop. On the street, he opens the graph of its orders.",
      "At noon, the line falls from ninety thousand to almost zero.",
      "He has only this graph on his phone, so he stops the campaign at once.",
      "Without it, the shop loses many orders. But nothing was broken: customers ordered all the time.",
      "At noon, the team started a new version, and the counter in the program began again at zero.",
      "The graph shows this raw counter, the number as it is. So a normal restart looks like a disaster.",
      "The cure: do not ask for the number of a counter. Ask for its speed.",
      "PromQL, the Prometheus Query Language, is made for such questions.",
      "In this video, you get orders for each minute, errors in percent, and slow requests."],
     {2: .6, 4: .6, 6: .6, 7: .5},
     open={"problem": "The graph on Bruno's phone shows the raw counter of the shop. A new version starts, the counter begins again at zero, and he stops a good campaign.",
           "topic": "PromQL, the language for questions to Prometheus",
           "promise": "You get orders for each minute, errors in percent, and slow requests."})

step("Why did nobody see it before?",
     "Flat. Leo (grey hair, glasses, dark blue top) at his desk with a laptop. The graph “Orders” large: a line that goes up over six weeks, from 0 to 90,000, with the marks “week 1” to “week 6” below it. At “only went up” the line grows from the left to the right, steep only in the last days, when the campaign runs. At “new version” a dashed upright line comes with the word “new version”, and right of it the line starts at 0. At “this was correct” a green tick at the zero. At “wrong question” the title of the graph, “Orders”, gets a red cross. At the last sentence an empty graph comes beside it, with the title “Orders for each minute” in blue and a question mark. A small note: Example numbers.",
     ["The next morning, Leo looks at this graph. He wants to know why nobody saw the fault before.",
      "The old version ran for six weeks. In this time, the line only went up, and it looked good.",
      "It counted ninety thousand orders, and then the new version came.",
      "The new program counts its own orders, so it began at zero. This was correct.",
      "The counter is right. But the graph asks the wrong question.",
      "Leo wants another graph: how many orders come in each minute?"],
     {2: .5, 4: .5, 6: .6})

step("The same fall on a laptop",
     "The black terminal, folder bookshop-watch. First: export COMPOSE_FILE=compose.yaml:compose.watch.yaml:compose.query.yaml. At “three files” three small files come beside it: “the shop”, “Prometheus”, “the customers”. Then docker compose up -d --wait, with only its last line. At the right three containers: the shop, Prometheus, and the script “customers”, from which small orange points (orders) go into the shop, five in each second. At “three hundred” a card “right answer: 300 orders for each minute”, which stays to the end of the step. Then typed: python3 ask.py 'shop_orders_total' and its row, see the notes. Then typed: docker compose restart shop, with its last line. The container of the shop turns grey for a moment, and is green again. Then the first question again, with the small number in red. Beside the terminal the small graph of the opening with the same fall. Eight lines at most.",
     ["Leo makes the same fault on his laptop. A setting names three files.",
      "They start the shop, Prometheus, which collects its numbers, and a script that plays customers.",
      "The script sends five payments each second. So the right answer is three hundred each minute.",
      "After some minutes, he asks for the counter: @@RAW1@@ orders.",
      "Now he restarts the shop, as the team did at noon.",
      "He waits for the next visit of Prometheus, and asks again: only @@RAW2@@.",
      "This is the graph of Bruno. The number is true, but it does not say how the shop sells."],
     {3: .5, 4: .5, 6: .6})

step("A step counter on your arm",
     "Soft 3D: a person walks on a path in a park, seen from the side, always at the same speed. Large in front: the arm with a step counter, a round display with one number. At “eight thousand” it shows 8,000. At “do you walk fast” two small pictures come beside it, a person on a bench and a person who walks, and both have the same 8,000. At “ten o’clock” a small clock 10:00 beside the number 8,000; at “one minute later” a second display with the clock 10:01 and 8,100. At “one hundred steps” a bridge between the two with the text “100 steps in 1 minute”, blue. At “battery” the display goes dark, a new small battery goes in, and the number is 0. The person walks on, with the same speed. At “two new looks” the two displays show 0 (10:05) and 100 (10:06), and the same blue bridge joins them.",
     ["Think of a step counter on your arm. It only goes up, and now it says eight thousand.",
      "Do you walk fast at this moment, or do you sit? The number does not say it.",
      "So look two times. At ten o’clock it says eight thousand.",
      "One minute later, it says eight thousand one hundred.",
      "The difference is one hundred steps in one minute. This is your speed.",
      "Then you put in a new battery, and the counter begins at zero. But you walk on as before.",
      "And two new looks show it: first zero, and one minute later one hundred."],
     {2: .6, 5: .6, 6: .5, 7: .6}, shows="Park")

step("Two looks give the speed",
     "The same park at the left, small and calm. At the right four pairs come one after the other, each at its word: “step counter” with “counter in the shop”, “new battery” with “restart”, “a look, with the time” with “a visit of Prometheus”, “difference divided by the time” with “PromQL”. The sign of Prometheus stands at the third pair. At “different” the display shows “today: 8,100” with a green tick, and beside it a small container with “since the last start: 90,000” with a question mark.",
     ["The counter in the shop is this step counter, and a restart is the new battery.",
      "Prometheus looks at it every fifteen seconds, and writes each number down with its time.",
      "PromQL does the last part: it takes these looks, and makes a speed from them.",
      "One thing is different. The steps of your day are a good number, because each day has a start.",
      "A program has no such day. It counts from its last start, and nobody asks for this."],
     {3: .6, 5: .6}, shows="Park")

step("What is a query?",
     "Flat again. At the left Leo, at the right the sign of Prometheus with its rows on a disk. At “query” an arrow goes from Leo to Prometheus with a question mark, and the word “query” in blue; at “PromQL” the word on the arrow. Then the terminal: curl localhost:8000/ (“Bookshop: open”), and python3 ask.py 'shop_responses_total' with two rows, see the notes. At “front page” the row with path=\"/\" gets a mark, at “payments” the row with path=\"/pay\". At “newest value” the two numbers at the end get a mark. At “changes nothing” a small lock at the rows on the disk. The field of the page of Prometheus (localhost:9090/query, “Enter expression”) comes for a moment at “the page of Prometheus”.",
     ["A question to Prometheus is called a query, and PromQL is its language.",
      "Leo sends each query with a small script, ask.py. The page of Prometheus also has a field for it.",
      "The simplest query is only a name. He takes shop_responses_total, the answers of the shop.",
      "He opened the front page one time. So he gets two rows: the front page, and the payments.",
      "At the end of each row is its newest value.",
      "A query only reads. It changes nothing, so you can try what you want."],
     {1: .5, 4: .5, 6: .5})

step("Choose the rows",
     "The query stands large in the middle and grows. First shop_responses_total, with the two rows below it. At “path” {path=\"/pay\"} comes behind the name in blue, the row of the front page goes away, and one row stays. Then the label changes to {code=~\"5..\"}: at “five hundred and three” small cards 500, 502, 503 stand below the 5, and at “fits a pattern” the sign =~ gets a mark; at “each dot” the two dots become two empty fields, into which 0 0, 0 2 and 0 3 go. At “no rows” the terminal shows python3 ask.py 'shop_responses_total{code=~\"5..\"}' and its answer: no rows. At the last sentence the two words “no rows” and the number 0 stand beside each other, with the sign ≠ between them.",
     ["Leo wants only the payments. So he writes a label in braces behind the name: the path slash pay.",
      "Now only this row comes back.",
      "And the errors? Their codes begin with a five, for example five hundred and three.",
      "The sign with the wave means: the value fits a pattern. Each dot is any one character.",
      "So this pattern fits all codes from five hundred to five hundred and ninety-nine.",
      "Prometheus answers: no rows. The shop had no error yet.",
      "This is not the same as zero, and it makes trouble later."],
     {2: .4, 5: .5, 7: .6})

step("What is a window?",
     "The terminal: python3 ask.py 'shop_orders_total[1m]' and its row with four times and values, see the notes. At “square brackets” [1m] gets a blue mark. Below it a line of time with points, one for each visit, 15 seconds apart; at “window” a blue frame comes over four points, and at “contains” it moves to the last four, up to now. At “seventy-five” small arrows between the four values, each with “+75”. At the last sentence the sum stands large: “75 in 15 seconds = 5 each second”.",
     ["For a speed, one value is not enough. Leo needs some values with their times.",
      "So he writes a time in square brackets behind the name. Here it is one minute.",
      "This is called a window. It contains all values of the last minute, up to now.",
      "He sees four values, because Prometheus visits the shop every fifteen seconds.",
      "From one visit to the next one, the counter grows by seventy-five.",
      "Seventy-five orders in fifteen seconds are five orders each second."],
     {3: .6, 5: .5, 6: .5})

step("What does rate do?",
     "The line of time of the step before, now with a window of five minutes: twenty points that go up. At “rate” its name in blue above the window. At “growth” an upright bar at the right side shows the growth, at “time” a flat bar below shows the time. Then the terminal: typed: python3 ask.py 'rate(shop_orders_total[5m])' and its row; then python3 ask.py 'rate(shop_orders_total[5m]) * 60' and its row. At “three hundred” the card of step 3, “right answer: 300 orders for each minute”, comes beside the result, and a green tick joins the two. The needle of the green speedometer of the opening stands beside them, small.",
     ["Nobody wants to calculate this by hand. PromQL has a function for it, with the name rate.",
      "It takes the values in the window, and divides their growth by the time.",
      "Leo takes a window of five minutes. The answer is almost exactly five orders each second.",
      "People think in minutes, so he multiplies by sixty, and gets three hundred.",
      "The script sends three hundred each minute, so his query is right."],
     {2: .6, 3: .4, 5: .6})

step("Restart the shop again",
     "Two graphs, one above the other, with the same time. Above: “shop_orders_total”, the raw counter in clay. Below: “rate(...) * 60” in green, at 300. The terminal below or beside them: docker compose restart shop, then the raw question with its small value, then python3 ask.py 'rate(shop_orders_total[5m]) * 60' with its value (all in the notes). At “falls” the upper line falls to zero, at “speed” the lower line gets a small dent and goes on. At “pair of values” the points of the window come large: the two points around the restart get a blue frame, with a red arrow down between them; at “means a restart” the word “restart” on this arrow; at “from zero on” the arrow turns into a green one, from 0 up to the new value. At “lost” some small orange points between the last visit and the restart turn grey.",
     ["Now the real test. Leo restarts the shop one more time.",
      "The raw counter falls from @@RAW3@@ to @@RAW4@@.",
      "But the speed only goes from three hundred to @@SPEED@@ orders each minute.",
      "How does this work? rate compares each value with the one before it.",
      "A counter never goes down. So a smaller value can only mean a restart.",
      "Then rate counts from zero on, and adds the new value to the growth.",
      "Only the orders between the last visit and the restart are lost, because nobody wrote them down."],
     {2: .4, 3: .7, 5: .6, 7: .5})

step("How long must the window be?",
     "The line of time with a visit every 15 seconds. A blue frame of 10 seconds lies between two points: it is empty, or it has one point. The terminal: python3 ask.py 'rate(shop_orders_total[10s])' and “no rows”. At “empty” a small graph with no line. At “four visits” the frame grows to one minute and has four points, with a green tick; at “fails” one of the four points gets a red cross, and three stay. At “longer” the frame grows to five minutes, and a graph beside it gets smooth; a graph with the short window beside it has small teeth.",
     ["How long must the window be? Leo tries ten seconds, and he gets no rows.",
      "Prometheus comes only every fifteen seconds, so this window has one value at most.",
      "One value has no growth. No error comes, and the graph stays empty.",
      "So take four visits or more. Here, this is one minute.",
      "Then one visit can fail, and you still get an answer.",
      "A longer window gives a calm line, but the line shows a change later. Leo stays with five minutes."],
     {3: .5, 5: .4, 6: .5})

step("Three copies of the shop",
     "At the left three containers with the sign of the shop: shop, shop2, shop3, each with a small counter of its own; the orange points of the customers go to all three. The terminal: export COMPOSE_PROFILES=three, docker compose up -d --wait (last line only), then python3 ask.py 'rate(shop_orders_total[5m])' with three rows. Then the old lines go away. typed: python3 ask.py 'sum by (path) (rate(shop_responses_total[5m]))' with one row, all in the notes. At “adds” the three rows go together into one. At “path” in the query a mark; the labels instance, job and code fall out of the rows and fade, path stays. At “five” this row gets a green mark.",
     ["In production, three copies of the shop run. Each copy counts only its own orders.",
      "Leo starts two more copies on his laptop, and waits five minutes.",
      "Now the same query gives three rows, one for each copy.",
      "Nobody wants to add three lines by eye. The function sum does it.",
      "With the word by, he names the label that stays. Here it is the path.",
      "One row stays, because the customers only pay: about five payments each second."],
     {3: .5, 5: .5, 6: .5})

step("First rate, then sum",
     "Two ways, one above the other. Above, green: three small counters, each with its own speedometer, and then one large speedometer: “first rate, then sum”. Below, red: three small counters go into one large counter, and then one speedometer: “first sum, then rate”. At “one thousand” each of the six small counters shows 1,000, and the large one 3,000. At “restarts” the second small counter turns to 0 in both ways; the large one falls to 2,000. At “two thousand new orders” the speedometer below goes to its red end, and a red peak comes in a small graph. At “each counter alone” the way above lights up: only one small speedometer has a short dent, the large one stands still. A small note: Example numbers.",
     ["The order is important: first rate, and then sum. Look at the wrong order.",
      "Three counters have one thousand orders each, so the sum is three thousand.",
      "One copy restarts. Its counter goes to zero, and the sum falls to two thousand.",
      "Now rate sees a sum that falls, and thinks that it began at zero.",
      "So it counts two thousand new orders that never came. The graph shows a high peak.",
      "In the right order, rate looks at each counter alone, and sees which one began again."],
     {3: .4, 5: .7, 6: .5})

step("How many requests fail?",
     "Three empty cards in a row: “How many?”, “How many fail?”, “How slow?”. The first one has a green tick and 300 each minute. The second one gets large. At “twenty errors” two groups of small squares: one with 30 squares, 20 of them red; one with a very large number of squares, 20 of them red and almost lost. At “divide” the query is built from two parts: above the line sum(rate(shop_responses_total{code=~\"5..\"}[5m])), below the line sum(rate(shop_responses_total[5m])). At “error share” this name in blue. At “two of one hundred” a block of 100 squares with 2 red ones, and 0.02 = 2%. At the last sentence the terminal with the query in three lines and “no rows”.",
     ["Leo has his first answer, the orders. The second question is: how many requests fail?",
      "Twenty errors in one minute: is this a lot? With thirty requests, yes. With ten thousand, no.",
      "So he divides: the errors each second, by all answers each second.",
      "The result is the error share. Zero point zero two means that two of one hundred requests fail.",
      "Leo sends the query to Prometheus, and again he gets no rows."],
     {2: .5, 4: .5, 5: .6})

step("No answer is not zero",
     "The query of the step before as a fraction. At “no row” the upper part is an empty dashed frame. At “stays nothing” the result is an empty dashed frame too, and a small graph has no line. Three small cards at “empty graph”, each at its word: “no error” with a green tick, “wrong name” with a red cross, “shop is dead” with a red cross; all three have the same empty graph. At “or vector” the words or vector(0) come into the upper part in blue, and the dashed frame gets a 0. The terminal shows the longer query and its answer 0. The graph gets a flat green line at 0. At the last sentence the lower part of the fraction gets a small lock.",
     ["The shop had no error yet. So a row with such a code does not exist.",
      "Nothing, divided by five, stays nothing. So the graph is empty on the best day.",
      "But an empty graph can also mean a wrong name, or a dead shop. Nobody can see the difference.",
      "So Leo adds the words or vector zero. They mean: when the left side has no rows, take a zero.",
      "Now the answer is zero, and each person can read it: no errors.",
      "He does this only for the errors. When all answers are gone, the graph must stay empty."],
     {2: .5, 3: .6, 5: .5})

step("What is p95?",
     "The third card, “How slow?”, gets large. One hundred small persons stand in one long row, or in ten rows of ten, from the left (fast) to the right (slow). Above them bars for their waiting time: ninety-four short ones, then higher ones. At “average” a dashed line very low, with a red cross. At “number ninety-five” a blue mark at this person, with the name “p95”. At “only five” the five at its right turn to clay. At the last sentence the five bars grow, the blue mark goes up, and the line of the average almost stays. A small note: Example numbers.",
     ["The third question is: how slow is the shop? An average hides the slow payments.",
      "So put one hundred payments into a row, from the fastest one to the slowest one.",
      "Now look at number ninety-five. Its time is called p95.",
      "Ninety-five payments took this time or less. Only five took longer.",
      "When some customers begin to wait, the average stays low, but p95 goes up."],
     {3: .6, 4: .4, 5: .6})

step("From the boxes to a number",
     "The boxes of the histogram of the shop in one row, with their limits 0.01, 0.025, 0.05, 0.1, 0.3, 0.5, 1, 2.5 and “all”; each box contains the smaller ones, so the bars go up to the right (real values in the notes, as shares of one hundred). At “le” the limits get a mark, and the word le stands at their left. At “three copies” three small rows go together into this one. At “looks for” a dashed line at 95 goes from the left to the bars, and stops in the box between 0.01 and 0.025; this box gets blue. The terminal with the query in three lines and its answer, see the notes. At “fifteen” the card “p95: 0.015 seconds”. At “estimate” the inside of the blue box turns to fog, with a question mark.",
     ["Prometheus has only the boxes of the histogram: each one counts the payments up to its limit.",
      "Leo takes the speed of each box, and adds the three copies.",
      "The label le, less than or equal, has the limit of the box. So this label must stay.",
      "Then the function histogram_quantile looks for the box in which number ninety-five is.",
      "The answer is about @@P95@@ milliseconds.",
      "It is an estimate. Prometheus knows the right box, but not the exact place in it."],
     {1: .4, 4: .5, 6: .6})

step("Three questions, one fault",
     "At the left the three copies of the shop and the store Redis below them; at the right the three cards of the step before, now with green values: 300 each minute, 0%, p95 @@P95S@@ s. The terminal: docker compose pause redis. At “freezes” Redis turns to ice blue with the sign of a pause; the orders wait in front of it with a small clock, 1 second, and turn red. At “two minutes” a small clock. Then the cards change one after the other, each at its word: @@ORD2@@ each minute, @@ERR2@@%, p95 @@P952@@ s, each in red. At “too high” the box from 1 to 2.5 seconds comes, with the real point near 1 and the estimate near its end. At the last sentence docker compose unpause redis, and Redis is green again. The queries are the ones of the steps before, so the terminal shows only the two commands.",
     ["Are these three answers right? Leo tests them with a real fault.",
      "He freezes Redis, the store of the orders. Now each payment waits one second, and then it fails.",
      "After two minutes, he asks his three questions again.",
      "The orders go down from three hundred to about @@ORD2W@@ each minute.",
      "The error share is @@ERR2W@@ percent. And p95 goes from milliseconds to more than two seconds.",
      "The estimate is too high: the real wait is one second, but the box ends at two and a half.",
      "But all three answers show the fault. Leo lets the store run again."],
     {2: .5, 4: .4, 5: .6, 6: .5})

step("What is a recording rule?",
     "Two copies of the same long query: one goes into a graph, one goes into a bell. At “not stay equal” one of them changes from [5m] to [1m], and this place gets a red mark. At “asks itself” the two copies go together into one, inside of Prometheus, and a round arrow with “every 15 seconds” goes around it. At “new name” an answer comes out as a new row with the name job:shop_orders:rate5m, and gets a new point at each turn. At “recording rule” this name in blue. Then the graph and the bell both ask for the short name. At “yesterday” the new row has points only right of a line “today”; the left side is empty.",
     ["These queries are long. A graph needs them, and an alarm needs the same ones.",
      "So somebody copies the query. Later, one copy changes, and the graph and the alarm do not agree.",
      "Prometheus has a better way: it can ask itself.",
      "Every fifteen seconds it runs the query, and keeps the answer under a new name.",
      "This is called a recording rule. The graph and the alarm now use the same short name.",
      "But a rule begins today. It has no values from yesterday."],
     {2: .5, 4: .5, 5: .5, 6: .4})

step("Leo writes his rules",
     "The editor with the file prometheus/rules/shop.yml, its first rule large: - record: job:shop_orders:rate5m and expr: sum by (job) (rate(shop_orders_total[5m])). At “record” and at “expr” the word gets a mark. At “second one” and “third one” only the record lines of the two others: job:shop_errors_per_response:ratio_rate5m and job:shop_response_seconds:p95_5m. Then the terminal: docker compose exec prometheus promtool check rules /etc/prometheus/rules/shop.yml with SUCCESS: 3 rules found. Then the editor with the end of prometheus/query.yml: rule_files: and - rules/*.yml, each with a green plus. Then the terminal again, empty: docker compose restart prometheus, and python3 ask.py 'job:shop_orders:rate5m * 60' with its value. At “three hundred” a green tick.",
     ["Leo writes a file with three rules. In each one, record is the new name, and expr is the query.",
      "The first one is for the orders, the second one for errors, the third one for slow requests.",
      "Then promtool, a tool of Prometheus, checks the form of the file. It finds three rules.",
      "In the file of Prometheus, two new lines say where the rules are. He restarts Prometheus.",
      "After some minutes, he asks for the new name, and multiplies by sixty.",
      "The answer is about three hundred orders each minute. This is the number for the graph of Bruno."],
     {1: .5, 3: .4, 6: .6})

step("The way of one number",
     "One large picture with six stations from the left to the right, joined by arrows; it builds at the words: “shop” (three containers, each with a counter), “visits” (points with their times), “window” (a blue frame over the last five minutes), “rate” (three small speedometers), “sum” (one large speedometer), “rule” (one row with the name job:shop_orders:rate5m), and at the end the graph on the phone. One order goes the full way as an orange point. At “restarts” one container at the left turns to zero, in red; the three small speedometers and the large one stay green, and the line on the phone goes on.",
     ["This is the way of the number, from a payment to the phone.",
      "A payment adds one to the counter in its copy of the shop.",
      "Prometheus writes the counters down, and the window takes the last five minutes.",
      "Then rate makes a speed from each counter, and sum adds the three copies.",
      "The rule keeps the answer, and the graph asks only for the name of the rule.",
      "One copy restarts, and its counter goes to zero. But the line on the phone goes on."],
     {4: .5, 6: .7})

step("When is a simpler thing enough?",
     "Four cases, each with its own thing at the right, one at each word: “invoice, orders of a day” with the sign of a database and an exact number; “a level now” with a gauge and only a name, shop_requests_now; “how fast, how many fail, how slow” with the sign of Prometheus, rate and a graph; “graph and alarm use the same query” with a recording rule. The first two have a grey frame with a green tick “simpler”. At “estimates” a small wave sign (about) at the number of Prometheus.",
     ["When do you need this, and when is a simpler thing enough?",
      "For an invoice, or for the exact orders of one day, ask the database. Prometheus only estimates.",
      "For a level, such as the requests that wait now, the name alone is enough. It needs no rate.",
      "Use rate when you ask: how fast, how many fail, how slow? And since when?",
      "For one question on one day, write the query by hand.",
      "Make a rule when a graph and an alarm need the same answer."],
     {2: .5, 4: .5})

step("Dos and don’ts",
     "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “rate() around each counter”, “First rate, then sum”, “A window of four visits or more”. Do not: “A raw counter on a dashboard”, “Read “no rows” as zero”, “The average of two p95 values”. Each line comes at its sentence.",
     ["Do this: put rate around each counter, because the raw number falls at each restart.",
      "Do this: first rate, then sum, because only rate can find a restart.",
      "Do this: take a window of four visits or more, because one of them can fail.",
      "Do not do this: show a raw counter to a person. A restart looks like a disaster.",
      "Do not do this: read an empty answer as zero. Maybe the name is wrong.",
      "And do not calculate the average of two p95 values. Add the boxes first, and then ask one time."])

step("The line goes on",
     "Bruno beside his car again (cu6-car), with his phone. The clock says 12:10, so the dent of five minutes is over. The dashboard “Bookshop” has the new graph, “Orders for each minute”: a green line at 10, with a small dent at noon, and it goes on to the right edge. Behind it, small and grey, the old counter falls to zero at the same moment. The switch “Campaign” stays on, green. Beside it, small, the two instruments of the opening: the counter with 00 000 and the speedometer with its green needle. Below two steps for the viewer: “1. Find a line that only goes up, or falls to zero” and “2. Put rate() around the name” with the line rate(shop_orders_total[5m]). A small note: Example numbers.",
     ["Some days later, the team starts a new version, again at noon. The raw counter falls to zero.",
      "Bruno stands beside his car, and looks at his new graph: orders for each minute.",
      "The line has a small dent at noon, and then it goes on. Ten orders come each minute.",
      "So the campaign continues, and the shop sells its books.",
      "Now it is your turn. Look for a graph whose line only goes up, or falls to zero.",
      "Put rate around the name, and look again."],
     {3: .7, 4: .4, 5: .4})

COMMANDS = r'''export COMPOSE_FILE=compose.yaml:compose.watch.yaml:compose.query.yaml

docker compose up -d --wait

python3 ask.py 'shop_orders_total'

docker compose restart shop

curl localhost:8000/

python3 ask.py 'shop_responses_total'

python3 ask.py 'shop_responses_total{path="/pay"}'

python3 ask.py 'shop_responses_total{code=~"5.."}'

python3 ask.py 'shop_orders_total[1m]'

python3 ask.py 'rate(shop_orders_total[5m])'

python3 ask.py 'rate(shop_orders_total[5m]) * 60'

python3 ask.py 'rate(shop_orders_total[10s])'

export COMPOSE_PROFILES=three

python3 ask.py 'sum by (path) (rate(shop_responses_total[5m]))'

python3 ask.py '
  sum(rate(shop_responses_total{code=~"5.."}[5m]))
  / sum(rate(shop_responses_total[5m]))'

python3 ask.py '
  (sum(rate(shop_responses_total{code=~"5.."}[5m])) or vector(0))
  / sum(rate(shop_responses_total[5m]))'

python3 ask.py '
  histogram_quantile(0.95, sum by (le) (
    rate(shop_response_seconds_bucket[5m])))'

docker compose pause redis

docker compose unpause redis

docker compose exec prometheus promtool check rules \
  /etc/prometheus/rules/shop.yml

docker compose restart prometheus

python3 ask.py 'job:shop_orders:rate5m * 60'
'''

# the numbers of redo/brief/runs/d51/film.log
VALUES = {"RAW1": "more than two thousand three hundred", "RAW2": "seventy", "RAW3": "one thousand seven hundred and twenty", "RAW4": "one hundred and forty-eight", "SPEED": "two hundred and eighty-four", "P95": "fifteen", "P95S": "0.015", "ORD2": "180", "ORD2W": "one hundred and eighty", "ERR2": "40", "ERR2D": "0.40", "ERR2W": "about forty", "P952": "2.3",
          "INC": "96.03", "STOPERR": "1, so all failed", "STOPP95": "0.08"}

S = {
    "slug": "d51-concept", "lesson": "d51", "title": "Questions to Prometheus with PromQL",
    "claim": "A counter starts again at zero after each restart, so ask for its speed and not for its number.",
    "idea": "Bruno, the campaign manager of the bookshop, sees a graph fall from ninety thousand orders to almost zero, and stops his campaign. But the graph shows a raw counter, and the team only started a new version. A step counter on an arm shows one time, in steps 4 and 5, how two looks at a number that only goes up give a speed. After that, the story is only the work of Leo on his laptop: the counter shop_orders_total, first raw, then after a restart, then as a speed, as a sum of three copies, as a share of errors, and at the end as a rule for the graph of Bruno.",
    "map": [["The counter in the program", "The step counter, which only goes up"], ["A restart", "A new battery: the steps begin at zero"],
            ["A visit of Prometheus", "One look at the step counter, with the time"], ["rate()", "The steps between two looks, divided by the time"]],
    "limits": ["The steps of a day are a useful number. The count of a program since its last start is almost never useful. Step 5 says this.",
               "The bookshop, the ninety thousand orders, the six weeks, the ten orders each minute, and the numbers in steps 2, 4, 5, 13, 14, 16 and 24 are examples.",
               "Bruno has only the shared dashboard on the street. A manager in the office can also look into the order system, and there he finds the exact number.",
               "Each terminal line comes from a real run (redo/brief/runs/d51) of the small shop in labs/bookshop-watch.",
               "The function rate() estimates. It misses the orders between the last visit and a restart, and it calculates to the edges of the window. So it is not for an invoice.",
               "The number p95 depends on the limits of the boxes. In step 18 the real wait is one second, and the estimate is more than two.",
               "The page and the graph of Prometheus and Grafana are not in the film. The page names them."],
    "poster": "1.96",
    "fine": ["morning", "nothing", "during", "recording"],
    "say": {"PromQL": "prom Q L", "shop_orders_total": "shop orders total", "shop_responses_total": "shop responses total", "ask.py": "ask dot P Y", "p95": "P ninety-five", "histogram_quantile": "histogram quantile",
            "le": "L E", "expr": "expression", "promtool": "prom tool"},
    "view": {"open": [1], "analogy": [4, 5], "back": [6], "job": [14, 20], "where": [2, 6, 19, 20], "when": [22], "dos": [23],
             "hard": {"a raw counter falls at each restart": [2, 3], "from a number to a speed": [8, 9], "rate sees the restart": [10], "first rate, then sum": [12, 13],
                      "no answer is not zero": [7, 15], "ninety-five of one hundred": [16, 17]}},
    "steps": STEPS,
}

if __name__ == "__main__":
    t = json.dumps(S, indent=1, ensure_ascii=False)
    for k, v in VALUES.items():
        t = t.replace(f"@@{k}@@", v or k)
    (OUT / "story.json").write_text(t + "\n")
    (OUT / "commands.txt").write_text(COMMANDS)
    print(len(STEPS), "steps,", sum(len(l.split()) for s in STEPS for l in s["lines"]), "words")
