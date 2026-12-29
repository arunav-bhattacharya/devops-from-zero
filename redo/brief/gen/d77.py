"""Lesson d77, "Load tests before the big day", one part for each chapter of the film. Run: python3 redo/brief/gen/d77.py

Each output comes from a run (k6 2.4.0, postgres:18, Python 3.13, psycopg 3.3.11). The scripts and the logs: redo/brief/runs/d77/. The numbers: numbers.json there, made by values.py.
The film: videos/story/d77. The files of the reader: labs/ticketline-load. The text obeys ASD-STE100. The page has the work at the desk, and does not tell the story of the film again.
"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d77_fig import F4, F7, N
LAB = ROOT.parent / "labs/ticketline-load"
guest, crowd, one, two = ((LAB / f).read_text().rstrip() for f in ("load/guest.js", "load/crowd.js", "swap1.py", "swap2.py"))
K = "https://grafana.com/docs/k6/latest/"
PG = "https://www.postgresql.org/docs/18/"
POOL = "https://www.psycopg.org/psycopg3/docs/advanced/pool.html"
RUN = "docker compose run --rm k6 run "


def cut(text, a, b=None): return text[text.index(a):text.index(b) if b else None].rstrip()


S0 = """A test with one guest is necessary. It answers the question "is the result correct?". But a shop has parts that all guests share, and with one guest, no shared part is ever full. So a second question needs a second test.

| Test | Its question | What it sends |
|---|---|---|
| Test with one guest | Is the result correct? | One guest |
| Load test | Does it hold with the crowd that you expect? | The worst minute, one time |
| Breakpoint test | Where does it break? | More and more, until a limit does not hold |
| Soak test | Does it hold all day? | A normal crowd, for hours |

This lesson does the second one and the third one. In all four tests, the guests are invented, and the system is a copy.

The copy must be like the real shop in the parts that can be full. The real shop of Ticketline has ten equal copies. Each copy has four lines to the database. So one copy with four lines must carry one tenth of the crowd. If your test copy has other numbers than the real one, your result has them too."""

S1 = """Two calculations come before the test. The first one gives the size of the crowd, in guests for each second:

```text
20,000 guests : 60 seconds = 333
333 : 10 copies = 33 for one copy
```

Take the worst minute, not the day. A day hides the crowd, as an average does:

| You count | In each second |
|---|---|
| 20,000 guests over one day | 0.2 |
| The same guests over one hour | 5.6 |
| The same guests in one minute | 333 |

Where do you get the number? Look into the log or the metrics of your last big day, and count the requests in the fullest minute. If you have no such day, ask who sends the message to the customers, and to how many.

The second calculation gives the wall. A place is a thing that only one guest can have at a time: a window, a line to the database, a worker.

```text
places : seconds for one guest
   = guests in each second
```

Four windows and one minute for each guest give four guests in a minute. As long as fewer guests come, the queue stays empty. When more come, the difference stays in the queue in each minute, and the wait grows until the crowd ends.

This simple sum has two edges. It needs guests who come evenly. Real guests come in small groups, so a short queue can also stand there when the places are only 80 percent full. And it needs the same time for each guest. When some guests need longer, take the average time."""

S2 = """k6 is a program for load tests. You write the guest in JavaScript, and k6 plays it. This is the full guest:

```js load/guest.js:7
""" + guest + """
```

`iterationInTest` counts the guests of the test from zero. So each guest has a different ticket number, and after 20,000 guests, the numbers begin again. This is important. If all guests take the same ticket, the database works on one single row, and you test a shop that does not exist.

The report has some lines that you need, and many that you can ignore at first:

| Line | What it says |
|---|---|
| `http_req_duration` | The time from the request to the end of the answer |
| `http_req_failed` | The share of requests with an error |
| `iterations` | How many guests were ready, in all and in each second |
| `dropped_iterations` | Guests who never came. The line is only there when it is not zero |

In `http_req_duration`, `avg` is the average, `med` is the middle one of all times, and `p(95)` is p95. The unit is `ms`, and 1,000 of them are one second.

In the address `http://shop:8000`, `shop` is the name of the container. So the request stays in the private network of Docker Compose and never leaves your computer."""

S3 = """k6 can play guests in two ways. The documentation calls them the closed and the open model:

| | Polite guests (closed) | Guests at a rate (open) |
|---|---|---|
| What you give | A number of virtual users | New guests in each second |
| When does the next guest come? | When an answer is there | When the clock says so |
| When the shop is slow | Fewer requests | The same number of requests |
| Good for | A fixed group, for example 20 people in an office | Customers from the internet |

This is the file for the second way:

```js load/crowd.js:5
""" + cut(crowd, "export const", "  thresholds:") + """
```

The number of polite guests never grows, so their queue cannot grow either. We sent @POLN@ requests with ten polite guests: @POLR@ in each second, and p95 was @POLP@ seconds. This test passes a limit of three seconds. With 100 polite guests, p95 is @POL100@ seconds, and by the sum, it stays there, also if the test runs for an hour. Neither number tells you that the wait has no end.

`preAllocatedVUs` is the number of virtual users that k6 makes before the start. A guest who waits keeps one of them.

How many do you need? In the worst case, all guests of the test wait at the same time: 33 guests in each second, for 30 seconds, are 990. Later you send 66, and these are 1,980. So the file has 2,000. Each virtual user needs some memory. So for a longer test, multiply the rate by the longest wait that you expect."""

S4 = """A threshold is a line with a number of the report, a sign and a limit:

```js load/crowd.js:2
""" + cut(crowd, "  thresholds:", "};\n\nexport default") + """
```

After the run, k6 writes each threshold with its result. These are the lines with 10 guests in each second, and then with 33:

```text
$ """ + RUN + """-e RATE=10 /load/crowd.js
...
    http_req_duration
    ✓ 'p(95)<3000' p(95)=@P10RAW@
    http_req_failed
    ✓ 'rate<0.01' rate=0.00%
```

```text
$ """ + RUN + """-e RATE=33 /load/crowd.js
...
    http_req_duration
    ✗ 'p(95)<3000' p(95)=@P33RAW@
    http_req_failed
    ✓ 'rate<0.01' rate=0.00%
```

These are our runs with version 1 of the shop. For 33, it is the middle one of five, and the five lie between @LOW33@ and @HIGH33@ seconds:

| Guests a second | p95 | Result |
|---|---|---|
| 1 | @P1@ | holds |
| 10 | @P10@ | holds |
| 15 | @P15@ | holds |
| 33 | @P33S@ s | does not hold |

Between 15 and 33, there is no soft change. This is normal for a part with a fixed number of places. Up to its limit you see nothing, and then the queue begins to grow.

One warning: k6, the shop and the database share your computer here. We ran the same test on a Mac that had much other work at the same time, and p95 with 18 guests was 12.8 seconds. So close other heavy programs. If the test with 10 guests does not hold, the computer is busy, not the shop. For a real test, k6 runs on a computer of its own.

How do you choose the limit of three seconds? Ask what the customer does. For a new ticket, three seconds are fine. After that, people think that nothing happens, and they tap again. For a search that runs with each letter, it is too slow.

Then look at the normal time, here 0.2 seconds. The limit must be some times larger, or a small delay of the computer stops the test.

Write the limit for the slow end, p95 or p99, and one more for errors. Without the limit for errors, a shop that refuses each guest at once passes your test, because an error is quick."""

S5 = """You know that guests wait. Now go through the parts, one after the other, while the crowd runs. For each part, ask two questions: how busy is it, and how many places does it have?

```text
$ docker stats --no-stream
NAME     CPU %   MEM USAGE
@STATS@
```

The real print has more columns and longer names. 100 percent is one processor that works all the time. The shop can use 50 percent, because `compose.yaml` gives it half a processor (`cpus: 0.5`), like each copy of the live shop. The second question needs the numbers of the shop and of the database:

```text
$ curl localhost:8000/line
@LINE33@
$ docker compose exec db psql -f /lines.sql
        state        | count
---------------------+-------
 idle in transaction |     4
(1 row)
```

| State of a line | What it means |
|---|---|
| `active` | The database works for this line now |
| `idle` | The line is open and free. It waits for a command |
| `idle in transaction` | A program began a transaction and does something else now |

Four times `idle in transaction` is the proof: the four lines are taken, and the database does nothing for them. Look for this state in your own database too. A transaction that stays open also keeps its row locks.

Other parts can be full in the same silent way:

| Part with places | How you see that it is full |
|---|---|
| Lines to the database | The wait in the pool, `idle in transaction` |
| Workers of a web server | Requests that wait, a processor that is free |
| A service of somebody else | The status 429, or slow answers |
| Open files and connections | The error "too many open files" |

Your own app must show these numbers, because `docker stats` does not know them. In this shop, the address `/line` does it. In a real app, put the same numbers on the page for Prometheus, as in [d50 title](#d50)."""

S6 = """This is the function of version 1. The block below `with` has a line to the database from its first row to its last one:

```python swap1.py:4
""" + cut(one, "def swap") + """
```

In version 2, the call to the hall stands outside of the two blocks:

```python swap2.py:4
""" + cut(two, "def swap") + """
```

The end of a `with` block also ends the transaction, so the seat is saved before the call. This has a price. If the hall does not answer, the ticket has a seat and no code. The shop is ready for this: the first command keeps a seat that is there already (`COALESCE(seat, ...)`). So when the guest tries again, the seat is the same, and the code comes.

The same crowd of 33, with the two ways to repair it:

| Setting | The sum | p95 |
|---|---|---|
| Version 1, 4 lines | 20 in each second | @P33S@ s |
| Version 1, 8 lines | 40 in each second | @L8@ |
| Version 2, 4 lines | far more than 33 | @P33BMS@ |

Eight lines work too. But a line needs a place in the database, and Postgres has 100 places if nobody changes the setting. All copies of all programs share them.

After the repair, go on with version 2 until a limit does not hold again:

| Guests a second | p95 | Processor of the shop |
|---|---|---|
| 33 | @P33BMS@ | @CPU33B@% |
| 66 | @P66@ | @CPU66@% |
| 400 | @P400@ | @CPU400@% |

Now the processor of the shop is the first full part: it uses all of its 50 percent. The database has work for each guest too, but it needs only @CPUD400@ percent. For this kind of full, more copies of the shop help, or a larger part of a processor. The lesson [d43 title](#d43) shows how.

Do not let one number deceive you. During this run, the address `/line` shows no free line too. This is a result, not the cause: a shop with no processor time also holds each line longer. The database showed most of the four lines as `idle`, so it had no work for them.

The proof is a test with one change. We gave version 2 16 lines in place of 4. With 400 guests, the limit still did not hold. So the lines are not the full part.

The report of this run also has `dropped_iterations`. The shop is so slow that all 2,000 virtual users wait, and k6 cannot send all 400. For this question it is no problem, because the limit fails already with the smaller crowd.

For 33, the row is the middle one of five runs, and for 66 and 400 of three. The wall is somewhere between 66 and 400, and the exact place moves with your computer and its other work. So run each test three times, and at a quiet time. Then write the number down with its date: one copy carries 66 guests in each second, and the evening needs 33. It is true for this version, this setting and this computer."""

S7 = """k6 gives the exit code 99 when a threshold does not hold, so a pipeline stops at this step:

```text
$ """ + RUN + """-e RATE=33 /load/crowd.js
...
level=error msg="thresholds on metrics 'http_req_duration' have been crossed"
$ echo $?
99
```

A runner in the cloud is a small computer with a different speed on each day. So a time limit there can fail with no reason. For each change, take a small crowd and a generous limit. Do the large test before the big day, on a copy that is like the real shop.

| Your case | What is enough |
|---|---|
| Ten users in one office | All ten in the same second, for 30 seconds, one time |
| A normal shop | A small test in the pipeline |
| A sale, a concert, the last day for a form | The worst minute on a copy, some weeks before |
| A service of somebody else in your path | A stand-in. Ask first if you want to test the real one |

The last row is important. When your shop calls the payment service of a bank, your crowd goes there too. Then you test the bank, and you do not have its yes. A crowd that nobody allowed is an attack. It can also cost real money, for example for each email that your test sends. In this lab, the hall is a stand-in for this reason."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Be the first guest", 8,
    ["Open the folder `labs/ticketline-load`, and run the first command. It starts the shop, the database and the hall. The first start downloads the images.",
     "Run the second command. You change the ticket 4711.",
     "Run the third command. It asks the shop for its lines to the database."],
    "The second command prints `ticket 4711: hall, seat 1, code H00001`. The third one prints `lines 4, free 4, guests who wait 0`.",
    "docker compose up -d --build --wait\ncurl -d 4711 localhost:8000/swap\ncurl localhost:8000/line")
T1 = step("Let the queue grow on paper", 5,
    ["Six guests come in each minute, and four windows need one minute for each. Write down: how many people stand in the queue after ten minutes?",
     "Run the first command and compare. The numbers are the windows, the time for one guest, the new guests, and how long they come.",
     "Now the shop: 4 lines, 0.2 seconds, 33 guests, 30 seconds. Calculate first, and then run the second command."],
    "The first command prints `after 10: 20 in the queue, and the last one waits 5`. The second one prints `33 come, 20 can go, 13 stay`, and then `after 30: 390 in the queue, and the last one waits 19.5`.",
    "python3 wait.py 4 1 6 10\npython3 wait.py 4 0.2 33 30")
T2 = step("Play one guest with k6", 5,
    ["Run the first command. It downloads k6 and plays one guest.",
     "In the report, find `http_req_duration` and `iterations`.",
     "Run the second command. It asks the database for the first three tickets."],
    "The report says `iterations: 1`, and the time is about 210 ms. We had @ONE@ ms in one run. In the table, ticket 1 has the place `hall`, a seat and a code. The tickets 2 and 3 still have the place `park`.",
    RUN + "/load/guest.js\ndocker compose exec db psql -c \"SELECT * FROM ticket WHERE number <= 3 ORDER BY number\"")
T3 = step("Send polite guests", 5,
    ["Before you start: the shop can serve 20 guests in each second. How long does each of 100 polite guests wait? Write your number down.",
     "Run the first command, with 10 polite guests.",
     "Run the second command, with 100 of them. Compare p95 and the number of requests in each second."],
    "Both runs have about 20 requests in each second. With 10 guests, the average is about 0.5 seconds. With 100 guests, it is about 5 seconds: 100 divided by 20.",
    RUN + "--vus 10 --duration 30s /load/guest.js\n" + RUN + "--vus 100 --duration 30s /load/guest.js")
T4 = step("Find the wall", 5,
    ["Run the first command, with 10 new guests in each second. Look for the two green ticks.",
     "Run the second command, with 33. It needs almost one minute, because k6 waits for the last guests.",
     "In the report, compare p95 with the sum of the last box."],
    "With 10, both limits hold. With 33, the line `p(95)<3000` has a cross, and p95 is about @P33N@ seconds. The slowest guest (`max`) waits about @ENDN@ seconds.",
    RUN + "-e RATE=10 /load/crowd.js\n" + RUN + "-e RATE=33 /load/crowd.js")
T5 = step("Look at each part during the test", 7,
    ["The first command starts the crowd in the background (`-d`), so the terminal stays free.",
     "`sleep 15` waits until a queue stands there. Then the three other commands look at the parts.",
     "Run all lines together. Then wait one minute before the next box, or two crowds come at the same time.",
     "Which part is busy? Which part is full?"],
    "No container is near 100 percent. The shop has no free line, and more than 100 guests wait. The database shows `idle in transaction` four times. So the lines are full, and nobody is busy.",
    "docker compose run --rm -d k6 run -e RATE=33 /load/crowd.js\nsleep 15\ndocker stats --no-stream\ncurl localhost:8000/line\ndocker compose exec db psql -f /lines.sql")
T6 = step("Repair it, and find the next wall", 8,
    ["Run the first command. It starts version 2 of the shop.",
     "Run the second command: the same crowd as before.",
     "Run the third command, with two times as many guests. Then run the last command, with 400.",
     "During the last run, start `docker stats --no-stream` in a second terminal. Which part is it now?"],
    "With 33, p95 is about 0.2 seconds. With 66, both limits hold too. With 400, the limit for the time does not hold, and the processor of the shop is near 50 percent, all that it may use.",
    "VERSION=2 docker compose up -d --wait shop\n" + RUN + "-e RATE=33 /load/crowd.js\n" + RUN + "-e RATE=66 /load/crowd.js\n" + RUN + "-e RATE=400 /load/crowd.js")
T7 = step("Let the test say no", 5,
    ["Run the first command. It starts the old version again.",
     "Run the next two commands directly after each other. The second one prints the exit code of the first one.",
     "The last two commands remove the lab and its two images. Run them after the task \"How many lines does the old version need?\"."],
    "The exit code is `99`. With version 2, it is `0`.",
    "VERSION=1 docker compose up -d --wait shop\n" + RUN + "-e RATE=33 /load/crowd.js\necho $?\ndocker compose --profile load down -v\ndocker image rm ticketline-load:1.0 grafana/k6:2.4.0")

FILM = "The film and the lesson diagram show this picture already. The part adds exact values, a table and exceptions."
SECTIONS = [
    {"h": "One person is no crowd", "steps": [1, 4], "still": "4.96", "body": S0, "try": T0, "no_figure": "Four tests with their questions are a table.",
     "q": "The test was green. Why did the shop stop?", "next": "How large must the crowd be, and what can a shop carry?",
     "refs": [{"title": "k6: kinds of load tests", "url": K + "testing-guides/test-types/", "kind": "docs"}]},
    {"h": "Calculate before you test", "steps": [5, 8], "still": "7.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "How large must the crowd be, and what can a shop carry?", "next": "How do you make a guest that is no person?",
     "refs": []},
    {"h": "Write one guest", "steps": [9, 11], "still": "10.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How do you make a guest that is no person?", "next": "How do many guests come, one after the other or all at once?",
     "refs": [{"title": "k6: the numbers of the report", "url": K + "using-k6/metrics/reference/", "kind": "docs"}]},
    {"h": "Guests who do not wait for each other", "steps": [12, 14], "still": "14.96", "body": S3, "figure": F4, "try": T3,
     "q": "How do many guests come, one after the other or all at once?", "next": "Which number says yes or no?",
     "refs": [{"title": "k6: open and closed model", "url": K + "using-k6/scenarios/concepts/open-vs-closed/", "kind": "docs"},
              {"title": "k6: a constant arrival rate", "url": K + "using-k6/scenarios/executors/constant-arrival-rate/", "kind": "docs"}]},
    {"h": "Write the limit, then find the wall", "steps": [15, 19], "still": "19.96", "body": S4, "try": T4, "no_figure": "The film shows the wait that grows. Five runs with their results are a table.",
     "q": "Which number says yes or no?", "next": "The wait grows. Which part of the shop is full?",
     "refs": [{"title": "k6: thresholds", "url": K + "using-k6/thresholds/", "kind": "docs"}]},
    {"h": "Name the full part", "steps": [20, 24], "still": "22.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "All parts are free, and all guests wait. Which part is full?", "next": "How do you repair this part, and what comes after it?",
     "refs": [{"title": "PostgreSQL: the state of a connection", "url": PG + "monitoring-stats.html", "kind": "docs"},
              {"title": "psycopg: connection pools", "url": POOL, "kind": "docs"}]},
    {"h": "Repair one thing and test again", "steps": [25, 29], "still": "27.96", "body": S6, "figure": F7, "try": T6,
     "q": "How do you repair this part, and what comes after it?", "next": "When do you do this test, and against which system?",
     "refs": [{"title": "PostgreSQL: the number of connections", "url": PG + "runtime-config-connection.html", "kind": "docs"},
              {"title": "k6: dropped iterations", "url": K + "using-k6/scenarios/concepts/dropped-iterations/", "kind": "docs"}]},
    {"h": "When you need it", "steps": [30, 33], "still": "32.96", "body": S7, "try": T7, "no_figure": "Four cases with their answers are a table.",
     "q": "When do you do this test, and against which system?",
     "next": "The shop holds the crowd now. But what do you do when its data is gone? The lesson [NEXT](#d74) goes on there.",
     "refs": [{"title": "k6: thresholds and the exit code", "url": K + "using-k6/thresholds/", "kind": "docs"}]},
]

L = {
    "id": "d77", "format": 2, "title": "Load tests before the big day", "minutes": 80, "film": "d77-concept", "terminal": {"dir": "ticketline-load", "branch": ""},
    "lead": "A concert moves into a hall, and 20,000 guests change their ticket in the same minute. The page loads and loads, although no processor is busy. The team did test it, with one person.",
    "goal": "By the end, you can calculate how many guests an app can serve, and send this crowd with k6. You can also name the first part that is full, repair it, and prove it with the same test.",
    "before": [
        {"id": "d21", "idea": "One file, `compose.yaml`, starts some containers together, and each one finds the others by name."},
        {"id": "d43", "idea": "A load test sends invented customers. More copies help when the processor or the memory is full."},
        {"id": "d50", "idea": "A metric is a number with a name that a program shows, for example how many requests came."}],
    "warmup": {
        "q": "A ticket office has four windows, and each guest needs one minute. Six new guests come in each minute. How long does a guest wait who comes after ten minutes?",
        "options": ["One minute", "About one and a half minutes", "About five minutes", "Nobody can say it"],
        "answer": 2,
        "why": "Four guests go in each minute, so two are left. After ten minutes, 20 people stand in the queue. Four of them get a ticket in each minute, so the last one waits 20 : 4 = 5 minutes. The part \"Calculate before you test\" does the same with the shop."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares a load test with a new grandstand that gets a heavy sack on each seat before the first visitor comes. A mark says how far it may bend, and the one beam that bends too far gets stronger. This picture stops at one place. A sack sits still, but guests come and go. So for a shop, you count how many come in each second, not how many are there.",
    "in_your_world": "Find the setting for the lines to the database in your app. Its name often has the word `pool` in it, for example `maximumPoolSize` in Java or `pool_size` in Python. Multiply it by the number of your copies, and compare the result with `SHOW max_connections`. Then look in the code: which call to another service stands inside of a transaction?",
    "mistake": "The usual mistake is to look at the processor, see 10 percent, and say: the shop has much room. A part with a fixed number of places can be full while it does nothing. The second mistake is to buy a larger computer then. It has the same four lines.",
    "compare": {
        "title": "Two kinds of full",
        "head": ["Question", "The processor is full", "The places are full"],
        "rows": [["What do you see?", "The percent is near its limit", "Low percent, and a long wait"],
                 ["Example", "A calculation, a large picture", "Lines to a database, workers"],
                 ["Where do you look?", "`docker stats`", "The wait in the pool, the state of the lines"],
                 ["What helps?", "More copies, or less work", "Less time with a place, or more places"],
                 ["What does not help?", "More places", "A faster processor"]],
        "note": "More copies of the app also bring more places. But they do it only until the database has no place left."},
    "worked": {
        "title": "Be the shop for one second",
        "steps": [
            {"say": "The second begins, and all four lines are free. The first four guests come. Each one gets a line, and you write a seat for each."},
            {"say": "You ask the hall for four codes. It needs 0.2 seconds. You still hold the four lines, and they do nothing.",
             "code": "lines 4, free 0, guests who wait 0", "lang": "text"},
            {"say": "In these 0.2 seconds, two or three more guests come. No line is free, so they stand in your queue.",
             "code": "lines 4, free 0, guests who wait 3", "lang": "text"},
            {"say": "The codes come. You write them, and give the lines back. The next four guests take them at once. This happens five times in the second: 5 x 4 = 20 guests."},
            {"say": "The second is over. 33 guests came, and 20 have their ticket. So 13 stand in the queue when the next second begins.",
             "code": "33 come, 20 can go, 13 stay", "lang": "text"},
            {"say": "Now do it again with version 2. After the write of the seat, you give the line back. The next guest takes it at once, while the first one waits for the hall with no line. Nobody stands in your queue."}]},
    "lab": {
        "title": "How many lines does the old version need?", "minutes": 20,
        "files": ["labs/ticketline-load/compose.yaml", "labs/ticketline-load/swap1.py", "labs/ticketline-load/load/crowd.js"],
        "run": "VERSION=1 LINES=5 docker compose up -d --build --wait",
        "steps": ["The team cannot change the code before the concert. It can only change the setting `LINES`. Find a number of lines with which version 1 carries 33 guests in each second, with some room.",
                  "Calculate it first. How many guests does one line serve in one second, and how many lines do 33 guests need? Write your number down.",
                  "The command above starts the shop with 5 lines. Run it, send 33 guests in each second, and read p95.",
                  "Your number has almost no room. Add two lines to it, start the shop again, and send the same crowd.",
                  "The real shop has ten copies. How many of the 100 places in the database do they take now?"],
        "hints": ["One line serves 1 : 0.2 = 5 guests in one second. So you need 33 : 5 lines.",
                  "33 : 5 = 6.6. There is no half line, so take the next larger number."],
        "done_when": "The test fails with 5 lines and passes with 9. In our runs, p95 was @L5@ with 5 lines, and @L9@ with 9. The sum says 7, but 7 lines serve only 35 guests in each second. When each guest needs a little longer than 0.2 seconds, this is not enough.\n\nNine lines serve 45. Ten copies then take 90 places, so only 10 stay free for all other programs. It is good for one evening, and version 2 is the real repair."},
    "drill": {
        "title": "One more sum", "minutes": 5,
        "prompt": "Close this page. An app has 10 workers. Each request keeps a worker for 0.5 seconds. In the worst minute, 1,800 requests come.\n\nWrite down three numbers. How many requests come in each second? How many can the app serve? How long does the last one of this minute wait? Then compare.",
        "answer": {"lang": "md", "src": "1,800 : 60 = 30 requests come in each second.\n\nOne worker serves 1 : 0.5 = 2 in a second, so 10 workers serve 20.\n\n10 requests stay in each second. After 60 seconds, 600 wait. The last one waits 600 : 20 = 30 seconds.\n\nThe app needs 15 workers, or each request must need less time. 15 workers are the exact number with no room, so take some more."}},
    "recap": ["A test with one guest shows that the result is correct. It cannot show that a shared part gets full.",
              "Count the worst minute, and divide by 60. This is the rate of your test.",
              "Places divided by seconds for one guest gives the guests in each second. Above this number, a queue grows.",
              "Real guests come at a rate, and polite guests hide the queue. Write the limits for p95 and for errors before the test.",
              "A part can be full while no processor is busy. Look at its places, for example the lines to the database.",
              "Repair the first full part, change nothing else, and send the same crowd again."],
    "quiz": [
        {"q": "An app has 6 lines to its database, and each request keeps one for 0.1 seconds. How many requests can it serve in one second?",
         "options": ["6", "10", "60", "600"],
         "answer": 2, "why": "One line serves 1 : 0.1 = 10 requests in a second. Six lines serve 6 x 10 = 60."},
        {"q": "A test with 50 virtual users, who wait for each answer, shows 25 requests in each second. The team makes the app two times as slow. What happens to the number of requests?",
         "options": ["It falls, because each user waits longer", "It stays at 25", "It grows", "k6 stops with an error"],
         "answer": 0, "why": "In this kind of test, the next request comes only after the last answer. A slow app gets fewer requests, so the test is easier when the app is worse. With an arrival rate, the number stays the same."},
        {"q": "During a load test, p95 is 12 seconds, the processor of the app has 8 percent, and there is no error. What do you look at first?",
         "options": ["A computer with more processors", "The network cable", "The number of errors, for a longer time", "The parts with a fixed number of places, for example the pool"],
         "answer": 3, "why": "Nobody is busy, and all wait. So the guests wait for a place: a line to the database, a worker, or a different service."},
        {"q": "Your report says `dropped_iterations: 340`. What does it mean?",
         "options": ["The shop refused 340 guests", "340 answers were wrong", "k6 had no free virtual user for 340 guests, so they never came", "340 guests were faster than the limit"],
         "answer": 2, "why": "The crowd was smaller than you asked for. Often the shop is slow and all virtual users wait. Give k6 more virtual users, and look at the processor of its computer."},
        {"q": "One copy of a shop is at 90 percent of its processor request, and its autoscaler has the target 50 percent. What happens?", "from": "d43",
         "options": ["The copy stops at once", "The autoscaler starts more copies", "The memory limit grows", "Nothing, because the shop has no error"],
         "answer": 1, "why": "The autoscaler compares the measured use with the request. Above the target, it adds copies. This helps when the processor is full. In this lesson, the processor was free, so an autoscaler with this rule does nothing."}],
    "terms": [
        {"term": "Rate", "plain": "How many come in one unit of time, for example 33 guests in each second."},
        {"term": "Virtual user", "plain": "An invented guest in a load test program. It sends requests as a person does."},
        {"term": "Arrival rate", "plain": "New guests come at fixed times, also when the first ones still wait."},
        {"term": "Threshold", "plain": "A limit in the test, written down before the run. The program compares it with its numbers and says yes or no."},
        {"term": "Connection pool", "plain": "A store of open lines to a database. A request takes one, uses it and gives it back."},
        {"term": "Idle in transaction", "plain": "A line on which a transaction began, but the database has nothing to do for it now."},
        {"term": "Bottleneck", "plain": "The first part of a system that is full. All others wait for it."},
        {"term": "Dropped iteration", "plain": "A guest whom k6 did not send, because all its virtual users were taken."}],
    "commands": [
        {"cmd": "docker compose up -d --build --wait", "what": "Start the shop, the database and the hall."},
        {"cmd": "curl -d 4711 localhost:8000/swap", "what": "Change one ticket by hand."},
        {"cmd": "python3 wait.py 4 0.2 33 30", "what": "Calculate the queue: places, time for one guest, new guests, how long."},
        {"cmd": RUN + "--vus 10 --duration 30s /load/guest.js", "what": "Ten polite guests for 30 seconds."},
        {"cmd": RUN + "-e RATE=33 /load/crowd.js", "what": "33 new guests in each second."},
        {"cmd": "docker stats --no-stream", "what": "Show how busy each container is, one time."},
        {"cmd": "docker compose exec db psql -f /lines.sql", "what": "Show what the lines to the database do."},
        {"cmd": "VERSION=2 docker compose up -d --wait shop", "what": "Start the shop with the repair."}],
    "explain_back": {
        "prompt": "A teammate says: \"The processor has 10 percent, so our shop can carry ten times as many customers.\" Explain with a sum why this can be false.",
        "answer": "The processor is only one part. Our shop has four lines to the database, and a guest keeps one for 0.2 seconds. So one line serves five guests in a second, and four lines serve 20. When 33 come, 13 are left in each second, and the queue grows. The processor stays at 10 percent, because the guests only wait. So I look for the part with the smallest number, and I test it with a crowd."},
    "interview": [
        {"q": "What is the difference between an open and a closed model in a load test?",
         "a": "In a closed model, a fixed number of virtual users send a request, wait for the answer, and send the next one. When the system gets slow, the load goes down, and the test hides the problem. In an open model, new requests come at a rate, also when old ones still wait. Customers from the internet behave like this, so I use an arrival rate for them."},
        {"q": "How do you find a bottleneck?",
         "a": "I raise the load step by step until a limit does not hold. During the test, I look at each part: how busy it is, and how many of its places are taken. A part with a full processor is easy to see. A full pool or full workers show a low processor and a long wait. I change this one part, and then I send the same load again."},
        {"q": "How large must a connection pool be?",
         "a": "I multiply the requests in each second by the time that one request keeps a connection. With 33 requests and 0.2 seconds, it is 6.6, so 7 is the smallest number, and I add some room. Then I check that all copies together stay below the limit of the database. And first I ask if the time can be shorter, for example with no call to another service inside of the transaction."},
        {"q": "Why do you look at p95 and not at the average?",
         "a": "The average mixes many quick answers with a few very slow ones, so it can look good while some customers wait. For p95, I put all times into a row. 95 of 100 are not slower than this number. When a part begins to get full, p95 goes up first."}],
    "deeper": {"minutes": 6, "body": """The sum of this lesson has a second form, and it has a name: Little's law.

```text
guests in each second
   x seconds for one guest
   = guests inside
```

It is true for each part, as long as the same number of guests comes in and goes out. With 33 guests in each second and 0.2 seconds for each, 6.6 guests hold a line at each moment. So 7 lines are the smallest number. This is the task of this page.

You can turn it around. Ten polite guests are always inside of the shop, and the shop serves about 20 in each second. So each one is inside for 10 : 20 = 0.5 seconds. In our run, the average was @POLA@ seconds.

And you can use it for the hall. In version 2, no line is taken while a guest waits for the code. But the guest is still there. With 66 guests in each second, 13 guests wait for the hall at each moment. 

So the wait did not go away. It moved to a part that has more places. A real door system also has a fixed number of places. Ask its owner for this number, and test with a stand-in that has the same limit.

What happens when the crowd does not end? In this shop, a guest waits for a line for 30 seconds at most, and then gets an error. This limit is good. Without it, the queue grows until the memory is full.

Some shops go one step further. They show a page with the text "You are number 390, please wait", and the page asks again by itself. Then nobody taps again and again, and the shop always has as many guests inside as it can serve."""},
    "sources": [
        {"title": "k6: open and closed model", "url": K + "using-k6/scenarios/concepts/open-vs-closed/"},
        {"title": "k6: a constant arrival rate", "url": K + "using-k6/scenarios/executors/constant-arrival-rate/"},
        {"title": "k6: thresholds", "url": K + "using-k6/thresholds/"},
        {"title": "PostgreSQL 18: connections and their limit", "url": PG + "runtime-config-connection.html"},
        {"title": "psycopg 3: connection pools", "url": POOL}],
}


def fill(o):
    if isinstance(o, str):
        for k, v in N.items(): o = o.replace(f"@{k}@", v)
        left = re.findall(r"@[A-Z0-9]+@", o); assert not left, left
        return o
    return {k: fill(v) for k, v in o.items()} if isinstance(o, dict) else [fill(v) for v in o] if isinstance(o, list) else o


course = {l["id"]: l["title"] for t in json.loads((ROOT / "content/course.json").read_text())["tracks"] for l in t["lessons"]}
SECTIONS[-1]["next"] = SECTIONS[-1]["next"].replace("NEXT", course["d74"]); SECTIONS[5]["body"] = SECTIONS[5]["body"].replace("d50 title", course["d50"]); SECTIONS[6]["body"] = SECTIONS[6]["body"].replace("d43 title", course["d43"])
L = fill(L)
try: L["stage"] = json.loads((ROOT / "content/stage/d77.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "ticketline-load"
out = ROOT / "content/lessons/d77.json"; out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n"); print("wrote", out.relative_to(ROOT))
