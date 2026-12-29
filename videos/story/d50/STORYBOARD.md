# How Prometheus collects numbers: storyboard

**Claim:** Each new value of a label makes new time series, so give a label only a few fixed values.

**The idea:** Leo is on call for the bookshop. In the minute when the shop gets slow, all graphs stop, because a label with the customer number filled the memory of Prometheus. A nurse on her round shows one time, in steps 3 and 4, why a program that comes again and again and writes down values is useful. After that, the story is only the work of Leo on his laptop: the metric shop_responses_total goes from the page of the shop into Prometheus, he counts its time series, gives it the bad label, stops a small Prometheus with it, finds the label, and takes it out.

| Real thing | In the story |
|---|---|
| Prometheus | The nurse |
| A target | A bed |
| The page /metrics | The screen beside the bed, which knows only this moment |
| A time series | One line in the chart: this bed, this measurement |
| A scrape | One look at one bed on the round |

## Where the comparison stops

1. A nurse has a line for each patient, and this is right in a hospital. In Prometheus, a line for each customer is the fault. Step 4 says this.
2. The bookshop, the times of the two afternoons, the forty requests that wait, and the numbers in the graphs of steps 2, 7, 13, 14 and 24 are examples.
3. Each terminal line comes from a real run (redo/brief/runs/d50) of the small shop in labs/bookshop-watch.
4. The thirty thousand customers are the number for a Prometheus with only 64 megabytes, on the test computer, and the exact number changes from run to run. They are not a limit of Prometheus. A normal server holds many more time series. What counts is the product of customers, pages and copies of the shop.
5. A histogram can also have the native form, with no fixed boxes and with fewer time series. The page says this.
6. Prometheus can also receive numbers that a program sends to it, for example with OTLP. The film shows the normal way.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The graphs that stopped |  | 46 s |
| 2 | What did Leo lose? |  | 28 s |
| 3 | A nurse on her round | Hospital | 27 s |
| 4 | One line for each bed | Hospital | 32 s |
| 5 | What is a metric? |  | 39 s |
| 6 | Read one line from left to right |  | 32 s |
| 7 | What is Prometheus? |  | 29 s |
| 8 | What is a scrape? |  | 30 s |
| 9 | What is an exporter? |  | 27 s |
| 10 | Leo starts Prometheus |  | 26 s |
| 11 | A target that does not answer |  | 34 s |
| 12 | What is a time series? |  | 36 s |
| 13 | A count and a level |  | 32 s |
| 14 | Times go into boxes |  | 33 s |
| 15 | What does one new value cost? |  | 36 s |
| 16 | One word more |  | 35 s |
| 17 | Until the memory is full |  | 37 s |
| 18 | Find the bad label |  | 38 s |
| 19 | Take it out |  | 37 s |
| 20 | A limit for each visit |  | 37 s |
| 21 | Show, collect, ask |  | 32 s |
| 22 | When is a simpler thing enough? |  | 29 s |
| 23 | Dos and don’ts |  | 37 s |
| 24 | The graph is there again |  | 37 s |

Total: about 13:26.

### 1. The graphs that stopped

**Picture:** Leo (grey hair, glasses, dark blue top) on a bench in a large station hall (leo-phone), with his phone. The phone shows the dashboard “Bookshop” with three graphs. At “ten past three” the clock says 15:10, the line “Time for one answer” goes up, and in the same moment all three lines end; the rest of each graph stays empty. Signs: Expected “Graph until now” (green), Wrong “Graph stops” (red). Behind the scene, at “each customer”: a chest of drawers in a small room. Each drawer has the number of one customer: 1, 2, 3. New red drawers come at the top (17, 18, 19 and so on), until the chest goes through the ceiling at “the memory is full”. At “dead” the sign of Prometheus gets a red cross; the shop beside it is only slow (a round wait sign). At “The cure” the same chest has four drawers with fixed names: 200, 404, 500, 503. They are green, and the chest fits into the room.

1. At ten past three, many customers come. The bookshop gets slow, and all its graphs stop.
2. Leo is on call. He looks at his phone, and he needs these graphs now.
3. Last week, a colleague added one word to a measurement: the number of the customer.
4. So each customer makes a new row of numbers, and all rows stay in the memory.
5. In the test there were three customers. Today there are many thousands, and the memory is full.
6. The shop is only slow, but Prometheus, the program that watches it, is dead.
7. Such a word is called a label. The cure: a label gets only a few fixed values.
8. In this video, you see how Prometheus gets its numbers, and you find and remove a bad label.

### 2. What did Leo lose?

**Picture:** Flat. At the left the shop: a card with the name “Bookshop”, with a round wait sign. At “a small page” a white page comes out of it, with the address /metrics and one line: “requests that wait now   40”. Leo with his phone at the right looks at it. At “before” a question mark comes at the left of the 40, in an empty graph with the times 14:10 to 15:10: only one point stands at its right end. At “this moment” the point gets the word “now” in blue. At “gone” the rest of the graph, one hour, gets a red frame with the words “the last hour”. A small note: Example numbers.

1. The shop itself still runs. Can Leo not ask the shop?
2. Yes, he can. The shop shows its numbers on a small page.
3. The page says: forty requests wait for their answer now.
4. But is forty a lot? And how many were there before the shop got slow?
5. The page does not know this. It shows only this moment.
6. Leo needs the last hour, with a time at each number. Exactly this is gone.

### 3. A nurse on her round

**Picture:** Soft 3D: a hospital room at night with four beds in one row, each with a patient. Beside each bed stands a screen with a pulse line and one number: 62, 71, 68, 80. At “remembers nothing” the 71 at bed two changes to 74, and the 71 fades. At “a nurse” the nurse comes from the left with a chart on a board, and goes from bed to bed; at each bed the number of the screen goes into the chart. At “comes again” the clock on the wall goes from 1:00 to 2:00, she makes the same round, and a second column comes into the chart.

1. Think of a hospital at night. Beside each bed is a screen.
2. It shows the pulse of one patient, at this moment.
3. The screen remembers nothing. A new value comes, and the old one is gone.
4. So a nurse goes from bed to bed, reads each screen, and writes the pulse into a chart.
5. One hour later, she makes the same round again. Each value in the chart has its time.

### 4. One line for each bed

**Picture:** The same room; the chart comes near and large: four lines (“Bed 1, pulse” to “Bed 4, pulse”), columns with the times 1:00, 2:00, 3:00. At “one bed and one measurement” line 4 gets a blue mark. At “empty” the patient of bed three is gone, the bed is empty, and in line 3 the last field has a line “no value”. At “Prometheus” the sign of Prometheus stands beside the nurse; at “the page of the shop” the small white page /metrics stands beside a screen. At “right in a hospital” a green tick at the chart. At “the fault” a long red chart, whose lines are “Customer 1”, “Customer 2”, “Customer 3” and go down out of the picture.

1. In the morning, the doctor reads the chart and sees the full night.
2. Each line belongs to one bed and one measurement: bed four, pulse.
3. Bed three is empty now. Nobody told the nurse, but she sees it on her round.
4. Prometheus is this nurse, and the page of the shop is the screen beside the bed.
5. One thing is different. A nurse has a line for each patient, and this is right in a hospital.
6. In Prometheus, a line for each customer is exactly the fault.

### 5. What is a metric?

**Picture:** Flat again. The black terminal, folder bookshop-watch. First: export COMPOSE_FILE=compose.yaml:compose.watch.yaml. At its word two small files come beside it: “compose.yaml: the shop”, “compose.watch.yaml: the programs that watch it”. Then docker compose up -d --wait shop, with the last line “Container bookshop-watch-shop-1 Healthy”; at the right the container of the shop with the name “Bookshop”. Then curl -X POST localhost:8000/pay: “paid: order 1”. Then typed: curl -s localhost:8000/metrics | grep '^shop_responses_total'. Its line: shop_responses_total{code="201",path="/pay"} 1.0. At “a name” the name gets a blue mark, at “a number” the 1.0. At “again” the old lines go away; the payment and the question come a second time, and the line ends with 2.0. Eight lines at most.

1. Later, Leo sits at his desk. He starts a copy of the shop on his laptop, with Docker.
2. A setting names two files: one for the shop, and one for the programs that watch it.
3. He starts only the shop, and pays one time.
4. Then he asks for the page with the numbers. Its address ends with metrics.
5. The page has many lines, so grep keeps only the ones that he wants to see.
6. The line has a name and, at its end, a number. This is a metric: a number with a name.
7. Leo pays again, and asks again. The number goes from one to two.

### 6. Read one line from left to right

**Picture:** Only the line, very large, in the middle: shop_responses_total{code="201",path="/pay"} 2.0. Its parts light up one after the other in blue, each with a short word below: “name”, “labels”, “value”. At “slash pay” the part path="/pay", at “two hundred and one” the part code="201", with a small card “201 = paid”. At the last sentence the two labels become two questions below the line: “How many for this page?” at path and “How many errors?” at code.

1. Read this line from the left to the right.
2. First comes the name: shop_responses_total. It counts the answers of the shop.
3. In the braces are the labels. A label says to which part of the shop the number belongs.
4. Here, the path is slash pay, and the code is two hundred and one. This means: paid.
5. At the end is the value: two such answers since the shop started.
6. With labels, Leo can ask later: how many for this page? And how many of them were errors?

### 7. What is Prometheus?

**Picture:** At the left the shop with its page, which shows “2.0”; the old “1.0” falls out of the page and fades at “forgot”. At “Prometheus” its sign comes at the right, large, with the name. At “gets the page” an arrow goes from Prometheus to the shop, and a copy of the page comes back; this happens two times. At “with its time” a table grows beside Prometheus: “23:01:00  1”, “23:01:15  2”, “23:01:30  2”. At “disk” the sign of a disk under the table. At “sends nothing” an arrow from the shop to Prometheus comes in grey and gets a red cross; the arrow from Prometheus to the shop stays in blue. At the last sentence Prometheus turns grey with a red cross, and a payment of a customer still goes through the shop, with a green tick. A small note: Example times.

1. The page shows a two now, and it forgot the one from before. So another program must remember it.
2. This program is Prometheus.
3. It gets the page of the shop again and again, and keeps each value with its time, on a disk.
4. Look at the direction. The shop sends nothing. Prometheus comes and gets the numbers.
5. So the shop never waits for Prometheus.
6. When Prometheus is dead, the customers can still pay. Only the graphs stop.

### 8. What is a scrape?

**Picture:** One arrow from Prometheus to the page of the shop and back, with the name “scrape” at its word; at “target” the page gets the name “target”. Then the editor with the file prometheus/prometheus.yml, the real lines: global: / scrape_interval: 15s / (empty) / scrape_configs: / - job_name: shop / static_configs: / - targets: ["shop:8000"]. At “every fifteen seconds” the line scrape_interval gets a mark, and a small clock ticks: 0, 15, 30, 45. At “shop” the line job_name, at “port eight thousand” the line targets. At “adds” the address grows below the editor: http://shop:8000 and then /metrics. At “Without” the lines of the job turn grey, no arrow goes to the shop, and the values 1, 2, 3 fall out of its page.

1. One visit of Prometheus is called a scrape. A page that it visits is called a target.
2. Both are in the file prometheus.yml, a small text file.
3. The first setting says how frequently: every fifteen seconds.
4. Below are the jobs: each is a group of targets. The first is the shop, on port eight thousand.
5. Prometheus adds slash metrics, and the address is complete.
6. Without this job, the shop still counts. But nobody comes, and each old value is lost.

### 9. What is an exporter?

**Picture:** The editor of step 8 gets two more lines at “second job”: - job_name: node / - targets: ["node-exporter:9100"] (static_configs between them). At the right a server as a rack with the sign of Linux; at “processor, memory and disk” three small gauges on it. At “no such page” an empty white page with a question mark at the rack. At “small helper” a small box comes onto the rack, reads the three gauges, and shows a page /metrics with three lines. At “exporter” it gets this name in blue. At “Redis” and “Postgres” their signs come, each with its own small helper.

1. The second job is the server: its processor, its memory and its disk.
2. But Linux has no such page. Prometheus cannot read it directly.
3. So a small helper runs on the server. It reads the numbers of Linux, and shows them as a page.
4. Such a helper is called an exporter. This one has the name node exporter.
5. For Redis, for Postgres and for many other programs, you can find an exporter too.

### 10. Leo starts Prometheus

**Picture:** The terminal. typed: docker compose up -d --wait. Of its output only the last four lines: “Container bookshop-watch-node-exporter-1 Healthy”, “... redis-1 Healthy”, “... prometheus-1 Healthy”, “... shop-1 Healthy”. At the right the containers: shop and Redis are there already, Prometheus and node exporter come at their words. Then the page of Prometheus in a browser window, address localhost:9090/targets, title “Target health”, with three rows: node http://node-exporter:9100/metrics UP, prometheus http://localhost:9090/metrics UP, shop http://shop:8000/metrics UP. Each row comes at its word, with the green sign UP. An arrow from Prometheus to each of the three, and one round arrow to itself.

1. One command starts the two missing parts: Prometheus and the node exporter.
2. Prometheus has a page of its own, on port ninety ninety. Leo opens the list of the targets.
3. It has three rows: the node exporter, Prometheus and the shop.
4. Yes, Prometheus also reads its own numbers. So it can also say how full it is.
5. Each row says up. This means: the last visit was good.

### 11. A target that does not answer

**Picture:** The terminal: docker compose stop node-exporter, output “Container bookshop-watch-node-exporter-1 Stopped”. The container turns grey. A small clock runs to 15 at “next visit”: the arrow from Prometheus goes to the grey container and comes back empty. Then python3 ask.py 'up' with three rows: up{instance="localhost:9090", job="prometheus"}  1, up{instance="node-exporter:9100", job="node"}  0, up{instance="shop:8000", job="shop"}  1. At “zero” the row of node gets a red mark. At “cannot call” a grey program with a closed mouth line, that is: an arrow that does not start. At the end docker compose start node-exporter, and the container is green again.

1. What does Prometheus do when a target is dead? Leo tests it.
2. He stops the node exporter, and waits for the next visit.
3. Then he asks Prometheus. The small script ask.py sends his question, and it is only one word: up.
4. Prometheus writes this number at each visit: one for a good answer, zero for no answer.
5. The shop has a one, and the node exporter has a zero.
6. A dead program cannot call for help. But Prometheus comes, and sees that nobody answers.
7. Leo starts the node exporter again.

### 12. What is a time series?

**Picture:** The terminal: curl -X POST localhost:8000/pay (“paid: order 3”) and curl localhost:8000/ (“Bookshop: open”). Then python3 ask.py 'shop_responses_total' with two rows: shop_responses_total{code="200", instance="shop:8000", job="shop", path="/"}  1 and shop_responses_total{code="201", instance="shop:8000", job="shop", path="/pay"}  3. At “added” the labels instance and job get a mark in both rows. Then the old lines go away: python3 ask.py 'shop_responses_total{code="201"}[1m]' and the row with four times and the values 2, 2, 3, 3 (the real times are in the notes). At “time series” the row becomes a line of four points beside the terminal, with the name “time series” in blue. At “another value” the word path="/pay" changes to path="/orders", and a second line comes below the first one.

1. Leo pays one more time, and opens the front page. Then he asks for the metric of the start.
2. He gets two rows. The name is the same, but the labels are different.
3. Prometheus added two labels: the job from the file, and the address of the shop.
4. Now he asks for one minute, and gets one row with its times: two, two, three, three.
5. This is a time series: one name, one set of labels, and the values with their times.
6. Another value in one label makes another time series. This rule stopped the graphs of Leo.

### 13. A count and a level

**Picture:** Two graphs beside each other. Left, at “counter”: the line of shop_responses_total goes up in steps: 0, 40, 90, 150; at “starts again” it falls to 0 and goes up again. At “how fast” a small slope mark at the line. Right, at “gauge”: the line of shop_requests_now goes up and down: 2, 5, 40, 12, 3; at “as it is” the last point gets its number 3. The names “counter” and “gauge” in blue above the graphs, each at its word. A small note: Example numbers.

1. Not all metrics are of the same kind. Three kinds are enough for the start.
2. The first kind only goes up, for example the answers of the shop. It is called a counter.
3. When the shop starts again, its counter begins at zero.
4. So the count alone does not say much. More important is how fast it grows.
5. The second kind goes up and down: the requests that wait at this moment.
6. It is called a gauge, and you read its value as it is.

### 14. Times go into boxes

**Picture:** At the left ten small payments as points with their times: nine at 0.03 s and one at 2 s; at “average” the number “0.23 s” comes and gets a red cross. Then a row of eight boxes with their limits: 0.01, 0.025, 0.05, 0.1, 0.3, 0.5, 1, 2.5 seconds, and a last one “all”. At “thirty milliseconds” one payment falls into the box 0.05, and at “each larger box” the same payment also counts in 0.1, 0.3, 0.5, 1, 2.5 and “all”: each of these boxes shows 1, the two small ones 0. At “histogram” the name in blue above the row. At the last sentence each box gets its own small time series below it, and these lines light up one after the other. A small note: Example numbers.

1. The third kind is for times. How long does a payment take?
2. An average hides the slow ones. One customer waits two seconds, and nobody sees it.
3. The shop has boxes with fixed limits. The first is ten milliseconds: one hundredth of a second.
4. Each box counts the payments that are not slower than its limit.
5. A payment of thirty milliseconds counts in the box of fifty, and in each larger box.
6. This kind is called a histogram. It costs more, because each box is a time series.

### 15. What does one new value cost?

**Picture:** The terminal: python3 ask.py 'count({__name__=~"shop_.*"})' and 26. At the right twenty-six small rows in an exact block, each one a time series, blue. Then curl localhost:8000/orders with its three lines (order 3, order 2, order 1, each “customer guest”). At “next visit” a small clock. The same question again: 38. At the right twelve more rows come below the block, first one, then eleven, in a second blue. At “cardinality” the word above the block, with the number 38. At “three pages” three small pages: /, /pay, /orders, with a green tick. At the second sentence the question comes in three parts, each with its words: count = “how many?”, the braces with =~ = “the name fits a pattern”, shop_.* = “shop_, then any letters”.

1. How many time series does the shop have now? Leo asks Prometheus to count them: twenty-six.
2. The question on the screen means: count all time series whose name begins with shop.
3. Then he opens one page that nobody opened before: the list of the orders.
4. After the next visit, he counts again: thirty-eight.
5. One new path made twelve time series: one for the answers, and eleven for the times.
6. The number of time series of a metric is called its cardinality.
7. This shop has only three pages, so the number stays small. This is good.

### 16. One word more

**Picture:** The editor with one line of shop_metrics.py: RESPONSES = Counter("shop_responses_total", "Answers of the shop", ["path", "code"]). At “customer” the list grows to ["path", "code", "customer"], the new word in red. Then the terminal: export METRICS=./customer_metrics.py, docker compose up -d --wait shop, python3 customers.py 1 1000 with “201: 1000”, python3 ask.py 'count(shop_responses_total)' with 1000. While the script runs, the chest of the opening does not come back; small red rows fill a block at the right until it has 1,000. At “three customers” a small block with 3 rows beside it, with a green tick that turns grey. At “multiply” a short sum: customers x pages x copies of the shop.

1. Now Leo tests the change of last week. In the code, the counter has two labels: path and code.
2. The colleague added a third one: customer. It is only one word.
3. Leo starts the shop with this change. A script sends one thousand customers, and each one pays.
4. He counts only this metric, and gets one thousand time series. One for each customer.
5. The test of the colleague had three customers, so it made three rows. No error, and no alarm.
6. And these numbers multiply: the customers, the pages, and the copies of the shop.

### 17. Until the memory is full

**Picture:** Prometheus in the middle as a container with a vertical memory bar beside it, a line at its top “64 MB”. The terminal: PROM_MEMORY=64m docker compose up -d --wait prometheus, then python3 customers.py 1 30000 with “201: 30000”. While it runs, red rows go into the container, and the bar grows to the line. Then docker compose ps -a --format 'table {{.Service}}\t{{.Status}}': the header and four rows; “prometheus  Exited (137)” gets a red mark, “shop  Up” a green one. At “too much memory” the bar is over the line, red. At “again” docker compose start prometheus: the bar begins at zero, the rows come back from the disk below, the bar goes over the line, and the container is dead a second time.

1. Prometheus keeps the newest values of each time series in the memory, so its answers are fast.
2. How many are too many? This depends on the memory. Leo gives it only sixty-four megabytes.
3. Then thirty thousand customers come. The shop answers all of them.
4. But Prometheus has the status exited, with the code one hundred and thirty-seven.
5. This means: it was killed, because it used too much memory.
6. Leo starts it again, and it dies again. It reads all rows back from the disk.
7. A real server has more memory. But a real shop also has more customers.

### 18. Find the bad label

**Picture:** The terminal: docker compose up -d --wait prometheus; the line of the memory bar moves up to “1 GB”, and the container is green. Then typed: python3 ask.py 'topk(3, count by (__name__) ({__name__=~".+"}))' with three rows: shop_responses_total  30000, node_nfs_requests_total  99, node_cpu_seconds_total  96. Beside it three bars; the first one is so long that it leaves the picture, red. Then the page of Prometheus, address localhost:9090/tsdb-status, title “TSDB status”, with the table “Top 10 label names with value count”: customer 30000, __name__ 611, le 93. The row customer comes last, at its word, with a red mark. At “two looks” the two results stand beside each other: “which metric” and “which label”. At the second sentence the three parts of the question stand below, from the inside to the outside: all metrics, the rows of each name, the three largest.

1. Leo gives Prometheus its normal memory back, and now it runs.
2. He asks Prometheus: count the time series of each metric name, and show the three largest.
3. The first one has thirty thousand, and the second one has only ninety-nine.
4. So he knows the metric. But which of its labels is the bad one?
5. Prometheus has a page for this: TSDB status. TSDB means time series database.
6. The page has a list of labels, and the top one is customer, with thirty thousand values.
7. Leo did not read any code. He looked at two places, and he has the name of the fault.

### 19. Take it out

**Picture:** The editor line of step 16: the word "customer" gets a red minus and goes away. The terminal: unset METRICS, docker compose up -d --wait shop, curl -X POST -d customer=17 localhost:8000/pay with “paid: order 31004”, python3 ask.py 'count(shop_responses_total)' with 1. The block of red rows at the right turns grey, and one green row stays. At “hours” a small clock at the grey rows, and they fade. Then docker compose logs shop | grep 'customer 17$' and one line of the log: the time, “order 31004 paid, customer 17” (see the notes); customer 17 gets a green mark. At the end two cards: “Metric: how many?” and “Log: who?”.

1. Leo takes the word out of the code. He starts the shop again, and pays as customer seventeen.
2. After the next visit, he counts again: one time series.
3. The old rows leave the memory too, but only after some hours.
4. And what if he wants to know what customer seventeen did? The question is good.
5. But its place is the log. One line has the time, the order and the customer.
6. A log line is written one time. A time series gets a new value every fifteen seconds.
7. So a metric says how many, and a log says who.

### 20. A limit for each visit

**Picture:** The editor with prometheus.yml: at “one line” sample_limit: 500 comes below job_name: shop, with a green plus. Beside it the page of the shop with “about 50 lines” and a line at 500 far above it. The terminal: docker compose restart prometheus, export METRICS=./customer_metrics.py, docker compose up -d --wait shop, python3 customers.py 1 1000 with “201: 1000”; then the old lines go away: python3 ask.py 'up' with the shop 0 (red), node 1, prometheus 1. At “throws” the long page of the shop comes to Prometheus and goes into a bin. In the page Targets the row shop has DOWN and the words “sample limit exceeded”. At “lives” Prometheus is green, and the graphs of the others continue; the graph of the shop has a gap. At the end the word customer goes away again, and the shop is green. At “sample” one line of the page with its value, and “1 line = 1 sample”.

1. One bad app must not stop the graphs of all the others.
2. Leo adds a line to the job: a sample limit of five hundred. One sample is one value.
3. The page of the shop has about fifty lines, so this leaves enough room.
4. Now he tests it: the bad label again, and one thousand customers.
5. The page has too many lines, so Prometheus throws the full visit away. For the shop, up is zero.
6. The graphs of the shop stop, but Prometheus lives, and all other graphs continue.
7. After the test, Leo takes the bad label out again.

### 21. Show, collect, ask

**Picture:** One large picture with three fields beside each other, which builds from the left to the right. “Show”: the shop with its page /metrics, and the node exporter with its page. “Collect”: the arrow “scrape, every 15 s” from Prometheus to each page, Prometheus itself, and below it the time series on the disk. “Ask”: Leo with the script ask.py, the query page of Prometheus, and a dashboard with a graph. Each part comes at its word. At “limit” a small gate stands at the arrow of the shop. At the last sentence shop_responses_total goes the full way as a small blue card: from the page, to the disk, to the graph.

1. This is the full way in one picture, in three fields: show, collect, ask.
2. The shop and the exporter show their numbers, each on its own page.
3. Prometheus collects them every fifteen seconds. The limit stands at its door.
4. On the disk, each value goes into its time series.
5. Then people ask: Leo with his script, the page of Prometheus, or a dashboard with graphs.
6. So one payment becomes a number on a page, a point in a row, and a line on a phone.

### 22. When is a simpler thing enough?

**Picture:** Two cases beside each other. Left, at “one small app”: one small shop; a clock that sends one request each minute to it, and a log with some lines, both with a green tick. At “cloud platform” a cloud with a ready graph. Right, at “many programs”: six containers and two servers, with Prometheus in the middle and one graph for all. At “before” an empty hour in the graph fills with a line. At the last sentence one customer with a question mark, and an arrow to the log, not to Prometheus.

1. Does each app need Prometheus? No.
2. For one small app, the log is enough, and a service that asks for the page each minute.
3. Many cloud platforms also show such graphs, and you install nothing.
4. Take Prometheus when you have many programs, and one place must show them all.
5. Take it when you ask: how was it before? And when a number must wake a person.
6. But for the question of one customer, open the log.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “A few fixed values in a label”, “One name for all wrong addresses”, “A limit for each scrape”. Do not: “Customer, email or order in a label”, “A label for later”, “No look at up”. Each line comes at its sentence.

1. Do this: give a label only a few fixed values, for example a path or a status.
2. Do this: give all wrong addresses one name, because strangers can invent new ones all day.
3. Do this: set a limit for each scrape, because then one bad app stops only itself.
4. Do not do this: put a customer, an email or an order into a label. Each one makes new rows.
5. Do not do this: add a label because you may need it later. It costs memory now.
6. And do not forget the metric up, because a dead target shows no error, only a gap.

### 24. The graph is there again

**Picture:** Leo on the bench in the station hall again (leo-phone), with his phone. The clock says 15:10. The dashboard “Bookshop” has all three graphs, and each line goes to the right edge, to the point “now”, green. At “two to forty” the graph “Requests that wait” is large: flat at 2, then from 15:05 up to 40. Beside it, small, the chest of the opening with its four green drawers 200, 404, 500, 503. Below two steps for the viewer: “1. Ask for your five largest metrics” with the question topk(5, count by (__name__) ({__name__=~".+"})) and “2. Look at the labels of the first one”. A small note: Example numbers.

1. It is ten past three again, some days later. Many customers come, and the shop gets slow.
2. Leo looks at his phone, and this time all graphs are there.
3. A new customer makes no new row, so the memory has enough room.
4. Forty requests wait now, not two, and this began at five past three.
5. Now he knows where to look first.
6. Now it is your turn. Ask your Prometheus for the five metrics with the most time series.
7. Look at the labels of the first one. Is one of them a customer or an order? Take it out.
