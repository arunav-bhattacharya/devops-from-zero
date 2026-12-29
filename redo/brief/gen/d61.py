"""Lesson d61, "Dynatrace: one problem, one cause", one part for each chapter of the film. Run: python3 redo/brief/gen/d61.py

The outputs of the script and of the container come from runs on the test Mac: redo/brief/runs/d61/. All facts, names of apps and
buttons of Dynatrace come from its documentation, opened on 27 December 2026. Nobody signed up, so no screen and no query of
Dynatrace is measured. The film: videos/story/d61. The files of the reader: labs/ticketline. The text obeys ASD-STE100.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d61_fig import TIME
LAB = ROOT.parent / "labs/ticketline"
code = lambda name: (LAB / name).read_text().rstrip()
DT = "https://docs.dynatrace.com/latest/"
SCRIPT = code("find_cause.py")
BELOW = SCRIPT[SCRIPT.index("def sick_below"):SCRIPT.index("def problems")].rstrip()
DQL1, DQL2 = [q.split("\n", 1)[1].strip() for q in code("problems.dql").split("\n// ")[-2:]]

S0 = """Most alarms come from the part that the customers see, not from the part that broke.

The file `alarms.csv` has the 34 alarms of the evening. They are an example, sorted by tool, as four windows beside each other show them:

| Part | Alarms | First alarm | What it says |
|---|---|---|---|
| `web` | 12 | 19:55 | The pages are slow, and a check from outside fails |
| `checkout` | 9 | 19:54 | `payments` does not answer |
| `payments` | 8 | 19:53 | It cannot save the payment |
| `mail` | 4 | 19:58 | It cannot read the paid orders |
| `orders-db` | 1 | 19:52 | It has no free place for a connection |

Sorted by time, the database is first. But in real life, the clocks of four tools do not agree to the minute. Each tool also waits a different time before it sends an alarm. So the first line is a hint only.

Why was the database team so sure? We built this fault with PostgreSQL 18. Each open connection takes memory of the database, so there must be a limit. By default, PostgreSQL permits 100 connections, and it reserves 3 of them for administrators. One program took 97 and did not close them. A new connection of the shop got this answer:

```text
FATAL:  remaining connection slots are reserved for roles with the SUPERUSER ...
```

At this moment, the processor of the database container was at 0.01%. A graph of the processor looks perfect while nobody can buy a ticket."""

S1 = """The rule is short: go from a sick part to the sick part that it calls, until there is none below it.

The script of Emma needs a map. This is the complete file:

```text map.csv
""" + code("map.csv") + """
```

And this is the center of `find_cause.py`, one function of the file. The function `sick_below` asks two questions: is there a line on the map, and is the time near?

```python find_cause.py:7
""" + BELOW + """
```

The result for the full map:

```text
$ uv run find_cause.py alarms.csv map.csv
34 alarms, 5 sick parts

PROBLEM 1, alarms: 34
  probable cause: orders-db
  also affected:  checkout, mail, payments, web
```

The script is our model of the idea. It is not Dynatrace, and it knows much less:

| | The script | Dynatrace |
|---|---|---|
| The map | A file that you write | Drawn from the signals |
| The alarms | A file with an example | Events, made from the usual values and from your limits |
| Which alarms fit together | A line, and 15 minutes at most | A line, about 15 minutes, and the kinds of the two alarms |
| Which cause wins | The lowest sick part | A ranking by time and by the place on the map |"""

S2 = """Dynatrace needs two ways in: OneAgent for your programs, and the ActiveGate for things that you can only ask.

| Part | Where it runs | What it does |
|---|---|---|
| OneAgent | One on each server | It finds the programs and sends their numbers, logs and requests |
| ActiveGate | One in your network, or some | It passes on the signals of the agents, and it asks databases, clouds and Kubernetes |
| Extension | On the ActiveGate | The questions for one product, for example PostgreSQL |
| Grail | In the cloud of Dynatrace | It stores all signals |

Programs must start again. On Linux, the installer writes a library of OneAgent into the file `/etc/ld.so.preload`. Linux reads this file each time a program starts, and it loads the library into the program. A program that runs already does not get it. The documentation says it at the end of the installation: to monitor your processes, restart them. In the box, you see this way with a normal library of Linux.

The database needs its own setup too. OneAgent sees the calls to a database from the side of the program. To name the database as the cause, Dynatrace also needs an alarm from the database itself. For PostgreSQL on your own server, the documentation asks for these points:

1. An ActiveGate that reaches the database directly.
2. The extension for PostgreSQL, with a user for monitoring.
3. The same address of the database in the extension and in your program.
4. The health alert for the availability, switched on.

You already use OpenTelemetry? Dynatrace takes these signals too. The lesson [Follow one request with OpenTelemetry](#d57) explains them."""

S3 = """Smartscape is the map of all things and their links. A PurePath is the trace of one request through them.

In the store, the map has two kinds of records:

- A node is a thing: a service, a program, a server, a database.
- An edge is a link between two nodes. `calls` says who calls whom, and `runs_on` says what runs where.

The edges `calls` come from traces: when one service calls another one, the link is recorded for this time. Dynamic edges and old nodes go away after 35 days. This query lists the calls between services:

```text problems.dql
""" + DQL2 + """
```

We did not run the query, because the Playground needs a sign-up. Its commands and names come from the documentation.

PurePath is the name of Dynatrace for its traces. The app has the name Distributed Tracing. A trace is a row of spans: one span is one step of the work, with a start and an end.

Each signal has a label of its node, for example `dt.smartscape.service`. This label joins a number, a log line and a trace of the same service. Examples on the internet often have the older form `dt.entity.service`. Use the new form in new queries."""

S4 = """Two events become one problem only if a line links them and if their times are near.

The engine has the name Dynatrace Intelligence. Its former name is Davis, and names in the data keep it, for example `dt.davis.problems`.

An event is one thing that is not normal. It comes from the usual values, which Dynatrace learns, or from a firm limit, which you set. For the usual error rate of a service, it needs data of at least 20% of a week. So do not expect good events in the first hour.

Then the engine compares the kinds of two linked events. Some rules from the documentation:

| Link | Kinds that fit together | Where the cause is |
|---|---|---|
| A service calls a service | Slow and slow, or errors and errors | In the service that is called |
| A service calls PostgreSQL | Errors, and the database is not available | In the database |
| A service runs on a server | All kinds | In the server |
| A service calls a service | Both have not enough of a resource | In the service that calls: it sends too much work |

The last line surprises many people. The cause is not always below.

The times have rules too:

- Two linked events can start about 15 minutes apart, not more.
- A new problem waits in the state "Processing", usually for up to 3 minutes. Only then does the message go out.
- After 90 minutes, a problem takes no new events.
- A closed problem never opens again. A new event makes a new problem."""

S5 = """Read each problem in the same order: impact, root cause, one trace.

The Playground is a free environment of Dynatrace with example shops, for example Astroshop. It has faults that change.

**You need a sign-up with an email address and a password.** You must also accept the terms. We did not sign up for this lesson. So the box has the names from the documentation, and your list of problems is different from each other list.

The page of a problem has these parts in its tab "Overview":

| Part | Your question |
|---|---|
| Impact | Which services, programs and servers are sick? |
| Root cause | Which one began it, and where does it run? |
| Visual resolution path | How are they linked? |
| Automation and remediation | Which messages and actions started already? |

By default, the list shows the problems of the last 2 hours, and open problems always stay at the top. For a full week, write a query in a notebook. The language is DQL:

```text problems.dql
""" + DQL1 + """
```

Line by line:

1. `fetch` takes the records of all problems, and `from` gives the time range.
2. `filter not(...)` removes duplicates: the same incident, found two times.
3. `fields` picks four columns. The last one is a record with the type and the name of the cause.
4. `sort` puts the newest problem first, and `limit` stops after 20 lines.

Old examples have the column `root_cause_entity_name`. The documentation calls it deprecated: it will go away. The lesson [DQL: ask the right question](#d62) goes on with this language."""

S6 = """The map ends where nobody looks. In our script, the same 34 alarms then give three problems and two wrong names:

```text
$ uv run find_cause.py alarms.csv map-no-database.csv
34 alarms, 5 sick parts

PROBLEM 1, alarms: 1
  probable cause: orders-db
  no link on the map

PROBLEM 2, alarms: 29
  probable cause: payments
  also affected:  checkout, web

PROBLEM 3, alarms: 4
  probable cause: mail
  no link on the map
```

The documentation of Dynatrace names similar limits:

- A part with no alarm of its own breaks the chain at this place.
- A database with no extension and no cloud monitoring is never named as the cause.
- A service of another company is not named either. You see a problem on your service that calls it.
- Outages of a load balancer are not found as a cause.

A cause is also not a reason. In our PostgreSQL, this question found the reason:

```text
select application_name, count(*) from pg_stat_activity
where backend_type = 'client backend' group by 1 order by 2 desc
```

The answer was `sales-report | 97`. No map says that a report forgot to close its connections.

What does it cost? These are some list prices from the public price page, in US dollars, on 27 December 2026:

| What | Price |
|---|---|
| Full monitoring of a server, for each 8 GiB of memory | 58 a month |
| Monitoring of one database | 80 a month |
| Logs that you send | 0.20 for each GiB |
| Logs that a query reads (pay for each query) | 0.0035 for each GiB |

An example: 4 servers with 16 GiB and one database cost 4 × 2 × 58 + 80 = 544 dollars a month, and the data come on top. A contract usually runs for 1 to 3 years, with a minimum for each year."""

S7 = """These rules also help with other tools that join alarms.

Do this:

- Make a list of your databases, queues and outside services. For each one, say who watches it. A gap in this list is a wrong name in a problem.
- After the installation of the agent, plan a time when each program starts again. Then look if each one has requests.
- Set the limits that only you know. A service that is always slow looks normal to a tool that learns from its past. The lesson [SLOs, error budgets and alarms](#d49) shows how to write such a target.
- Look at the logs before you send them. They leave your network, and they can have names, addresses or keys in them.

Do not do this:

- Do not send the old 34 messages beside the new one. Let the message for a problem go to one place, and close the old way step by step.
- Do not start the free trial of 15 days in a week with no time. The Playground is enough to learn. It deletes a user who does not sign in for 90 days.
- Do not take the size of a problem as its danger. A problem with one part, the payments, can cost more than a problem with twenty.

You have only a few services? Then draw the map on paper, and give the alarm for free connections a higher level than the slow pages. The lesson [Alarms with Prometheus and Alertmanager](#d52) shows how to join alarms in a group with free tools."""


def step(title, minutes, steps, expect, src, lang="bash", name="Terminal"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": lang, "title": name, "src": src}}


T0 = step("Find line nineteen", 3,
    ["Open the folder `labs/ticketline` in the terminal. Run the first line of the box: it counts the alarms of each part.",
     "Run the second line. It shows the first alarms by time.",
     "Run the last line. It shows the place of the database in the list."],
    "`12 web` and `1 orders-db`. By time, `orders-db` is first, at 19:52. In the list, it is number 19, and grep shows line 20 of the file, because the first line has the names of the columns.",
    "tail -n +2 alarms.csv | cut -d, -f4 | sort | uniq -c\ntail -n +2 alarms.csv | sort -t, -k2,2 | head -n 4\ngrep -n orders-db alarms.csv")
T1 = step("Follow the map", 3,
    ["Run the first line of the box. It shows the map.",
     "Before you run the second line, say the answer: where does the path from `mail` end?",
     "Run the second line, and compare."],
    "One problem with 34 alarms, and the probable cause `orders-db`. The path from `mail` ends there too.",
    "cat map.csv\nuv run find_cause.py alarms.csv map.csv")
T2 = step("Load a library into an old and a new program", 4,
    ["Start Docker Desktop. Run the first line of the box, and read the script. It starts one program, writes the file `/etc/ld.so.preload`, and starts a second program.",
     "Say the result before you see it: which program has the library?",
     "Run the second line. All this occurs in a container, and it is gone at the end."],
    "`old: 0` and `new: 4`. The number counts the lines with the library in the memory map of the program. The old program does not have it.",
    "cat old-and-new.sh\ndocker run --rm -v \"$PWD\":/lab python:3.13-slim bash /lab/old-and-new.sh")
T3 = step("Give the map one more part", 4,
    ["The web page also calls a service for the seats. Run the first two lines of the box: they add the line to a copy of the map.",
     "Run the next two lines. They add an alarm: the seats are slow too.",
     "Run the script with the two copies.",
     "Run the last line. It removes the copies."],
    "One problem with 35 alarms and two probable causes: `orders-db` and `seats`. Both are sick, and both call no other sick part. The script cannot choose. Dynatrace makes a ranking, and you also look at a trace.",
    "cp map.csv my-map.csv\necho \"web,calls,seats\" >> my-map.csv\ncp alarms.csv my-alarms.csv\necho \"35,19:53,graphs,seats,SLOWDOWN,Response time high\" >> my-alarms.csv\nuv run find_cause.py my-alarms.csv my-map.csv\nrm my-map.csv my-alarms.csv")
T4 = step("Same minute, but not one problem", 5,
    ["Run the first three lines of the box. A backup server has an alarm in the same minute as the database, 19:52.",
     "Count the problems.",
     "Run the next two lines. Now the alarm of the database is one hour older.",
     "Say why the answer changed. Then run the last line, which removes the copies."],
    "First two problems: `backup` has no line to the shop, so the same minute does not help. Then three problems: the database, the payments with the checkout and the web page, and the mail program. One hour is more than 15 minutes, so the script does not link them.",
    "cp alarms.csv my-alarms.csv\necho \"35,19:52,graphs,backup,RESOURCE,Disk is 80 percent full\" >> my-alarms.csv\nuv run find_cause.py my-alarms.csv map.csv\nsed 's/19:52/18:52/' alarms.csv > early.csv\nuv run find_cause.py early.csv map.csv\nrm my-alarms.csv early.csv")
T5 = step("Follow one problem in the Playground", 15,
    ["Open `dynatrace.com`, select \"Try it free\", then \"Explore Playground\". The sign-up needs your email address. If you do not want this, read the steps, and do the task at the end of the lesson.",
     "Open the app \"Problems\". Select the ID of a problem that has a root cause. If you see none, make the time range longer.",
     "In \"Overview\", write down two affected services, the root cause, and the path between them.",
     "Select the root cause, then \"View traces\". Open one failed or slow request, and find its longest span.",
     "Open the app \"Notebooks\", add a section \"DQL\", copy the query from the box, and select \"Run\"."],
    "Four lines on your paper: the affected services, the cause, the path, the longest span. The query gives a table with four columns. Can you not find a button? Search for its name: the apps change often.",
    DQL1, "text", "DQL")
T6 = step("Take the database off the map", 3,
    ["Run the first line of the box. It shows what is different between the two maps.",
     "Run the second line.",
     "For each problem, say which team gets the call, and if it can repair the fault."],
    "The two lines with `orders-db` are gone. You see three problems. The teams of `payments` and `mail` get a call, and they cannot repair the fault.",
    "diff map.csv map-no-database.csv\nuv run find_cause.py alarms.csv map-no-database.csv")

FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."
SECTIONS = [
    {"h": "Thirty-four alarms", "steps": [1, 3], "still": "3.96", "body": S0, "try": T0, "no_figure": "Five parts with the same four properties are a table.",
     "q": "Why did five teams search for two hours, with the correct alarm in the list?",
     "next": "How do you find the cause when you know who calls whom?",
     "refs": [{"title": "PostgreSQL: the setting max_connections and the reserved connections", "url": "https://www.postgresql.org/docs/current/runtime-config-connection.html", "kind": "docs"}]},
    {"h": "A detective with threads", "steps": [4, 7], "still": "7.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "How do you find the cause when you know who calls whom?",
     "next": "Who collects the signals, and who asks the database?",
     "refs": [{"title": "Dynatrace: concepts of the root cause analysis", "url": DT + "intelligence/root-cause-analysis-concepts", "kind": "docs"}]},
    {"h": "The agent, the door and the store", "steps": [8, 11], "still": "10.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "Who collects the signals, and who asks the database?",
     "next": "How do these signals become a map?",
     "refs": [{"title": "Dynatrace: OneAgent", "url": DT + "ingest/oneagent", "kind": "docs"},
              {"title": "Dynatrace: OneAgent on Linux, and what the installer changes", "url": DT + "ingest/servers/linux/install-oneagent-on-linux", "kind": "docs"},
              {"title": "Dynatrace: ActiveGate", "url": DT + "ingest/dynatrace-activegate", "kind": "docs"},
              {"title": "Dynatrace: the extension for PostgreSQL", "url": DT + "observe/databases/extensions/postgresdb-remote-monitoring", "kind": "docs"}]},
    {"h": "The map and the request", "steps": [12, 13], "still": "12.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "How do these signals become a map?",
     "next": "How do many events become one problem?",
     "refs": [{"title": "Dynatrace: Smartscape on Grail", "url": DT + "operate/smartscape-on-grail", "kind": "docs"},
              {"title": "Dynatrace: traces and spans", "url": DT + "observe/distributed-tracing/concepts", "kind": "docs"}]},
    {"h": "From events to one problem", "steps": [14, 17], "still": "16.96", "body": S4, "figure": TIME, "try": T4,
     "q": "How do many events become one problem?",
     "next": "How does this look in the real tool?",
     "refs": [{"title": "Dynatrace: which alerts are merged, and the known limits", "url": DT + "intelligence/causal-ai-rca-in-ot", "kind": "docs"},
              {"title": "Dynatrace: how the usual values are learned", "url": DT + "intelligence/automated-multidimensional-baselining", "kind": "docs"}]},
    {"h": "A tour in the Playground", "steps": [18, 20], "still": "19.96", "body": S5, "try": T5, "no_figure": "Four parts of one page with one question each are a table.",
     "q": "How does this look in the real tool?",
     "next": "When is the named cause wrong, and what does the tool cost?",
     "refs": [{"title": "Dynatrace: the Playground", "url": DT + "adopt/playground", "kind": "docs"},
              {"title": "Dynatrace: the app Problems", "url": DT + "intelligence/introduction-problems-app", "kind": "docs"},
              {"title": "Dynatrace: the fields of a problem, with queries", "url": DT + "reference/semantic-dictionary/davis", "kind": "docs"}]},
    {"h": "Where it stops, and the price", "steps": [21, 22], "still": "21.96", "body": S6, "try": T6, "no_figure": FILM,
     "q": "When is the named cause wrong, and what does the tool cost?",
     "next": "Which rules keep the map complete?",
     "refs": [{"title": "Dynatrace: the price page", "url": "https://www.dynatrace.com/pricing/", "kind": "docs"},
              {"title": "Dynatrace: how the subscription works", "url": DT + "administer/license", "kind": "docs"}]},
    {"h": "Dos and don’ts", "steps": [23, 24], "still": "23.96", "body": S7, "no_figure": "Two lists of rules have no relation to draw.",
     "q": "Which rules keep the map complete?",
     "next": "One query listed the problems of a week. But what does a query say when its time range is wrong? The lesson [DQL: ask the right question](#d62) shows it.",
     "refs": [{"title": "Dynatrace: get started, Playground and trial", "url": DT + "adopt/get-started", "kind": "docs"}]},
]

L = {
    "id": "d61", "format": 2, "title": "Dynatrace: one problem, one cause", "minutes": 75, "film": "d61-concept", "terminal": {"dir": "ticketline", "branch": ""},
    "lead": "Four tools show 34 alarms, and five teams search for two hours. The cause is a database with no free connection. Emma wants a tool that knows which part needs which.",
    "goal": "By the end, you can follow alarms on a map to a probable cause. You can also say what each part of Dynatrace does, and where its answer can be wrong.",
    "before": [
        {"id": "d49", "idea": "An alarm is good only when a person must act. A target says how good a service must be."},
        {"id": "d52", "idea": "Alertmanager can put alarms with the same label into one group. It does not know who calls whom."},
        {"id": "d57", "idea": "A trace is the way of one request through all services, with the time of each step."}],
    "warmup": {
        "q": "A web page, a checkout and a payment service send 29 alarms. They need a database that nobody watches, and the database is the cause. What does a tool that follows the map name as the cause?",
        "options": ["The database, because all paths go there", "The payment service, because it is the last part with an alarm on the map", "The web page, because it has the most alarms", "Nothing, because it sees that a part is missing"],
        "answer": 1,
        "why": "The path goes down as far as somebody looks. Our script gave the payment service, with no doubt in its answer. The part \"Where it stops, and the price\" has the run."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the signals with photos on the wall of a detective, and the map with the threads between them. The detective follows the threads to one person. The picture stops at one place: a detective can go out and ask new questions. The tool follows only the threads that something measured. Where no camera was, the thread ends too early.",
    "in_your_world": "You meet this in a call with many teams, when each one shows a green graph of its own part. You also meet it in a pull request that adds a new database. The program gets its traces, but nobody watches the database. Ask in the review: who sees it when this part takes no new connection? The same idea is in other tools for monitoring too, often with the name \"service map\".",
    "mistake": "The usual mistake is to take the first alarm by time as the cause. In our example, this is correct by luck. Two parts can break in the same minute for different reasons, and a tool can report late. Take a cause only when there is a line from the sick part to it. Then open one request, and look if the time or the error is there.",
    "compare": {
        "title": "Who does which work?",
        "head": ["Work", "Free tools", "Dynatrace"],
        "rows": [["Collect the signals", "You add each program and each exporter", "OneAgent finds the programs. Databases need an extension"],
                 ["Keep them", "Often one store for each kind", "One store, Grail"],
                 ["Draw the map", "You, or a tool that reads your traces", "Smartscape, from the signals"],
                 ["Join alarms", "By labels and rules that you write", "By the lines of the map, the time and the kind"],
                 ["Pay", "Your servers and your time", "A price for each server, the data and queries"]],
        "note": "With a few services and one team, the middle column is enough. The right column is worth its price when nobody can draw the map from memory."},
    "worked": {
        "title": "Be the engine for one minute",
        "steps": [
            {"say": "You start at `mail`. Its first alarm is at 19:58. Does it call a part? Yes, one line goes to `orders-db`.",
             "code": "$ grep mail map.csv\nmail,calls,orders-db", "lang": "text"},
            {"say": "Is `orders-db` sick? Yes, since 19:52. The two times are 6 minutes apart, and 6 is less than 15. So the two belong together."},
            {"say": "Does `orders-db` call a part? No line begins there. So it is the end of the path, and the probable cause."},
            {"say": "Now take `web`. The path is `checkout`, `payments`, `orders-db`, with one minute between each two. It ends at the same place."},
            {"say": "The two paths have the same end, so they are one problem. You count its alarms: 12 + 9 + 8 + 4 + 1 = 34. You write one card, and you call one team."}]},
    "lab": {
        "title": "Break the chain, then draw your own map", "minutes": 20,
        "files": ["labs/ticketline/find_cause.py", "labs/ticketline/alarms.csv", "labs/ticketline/map.csv"],
        "run": "grep -v ',payments,' alarms.csv > silent.csv; uv run find_cause.py silent.csv map.csv",
        "steps": ["Open `labs/ticketline`. In this test, the payments are sick, but they send no alarm. Before you run anything, write down how many problems you expect, and their causes.",
                  "Run the command above. It takes the alarms of the payments out of the list. Compare the output with your answer.",
                  "Write one sentence: why is the checkout the cause of the first problem?",
                  "Now take the last incident of your own team. Write its map into `my-map.csv`, one line for each call.",
                  "Write its alarms into `my-alarms.csv`, with the six columns of `alarms.csv`. Run the script with your two files. If it names a wrong part, find the line or the alarm that is missing."],
        "hints": ["The map still has the line from the checkout to the payments. But the script asks for two things: a line, and an alarm at its end.",
                  "The mail program calls the database directly, so this pair stays together.",
                  "Keep the first line of the two files as it is. The script reads the names of the columns from it. The columns `nr`, `tool`, `kind` and `text` can stay empty."],
        "done_when": "You can explain the two problems of the first test. You also have a map of one real incident, and its cause is at the end of a path."},
    "drill": {
        "title": "Write the way of one signal", "minutes": 5,
        "prompt": "Close this page. The database of a shop takes no new connections. Write five lines, one for each step from the database to the card of the problem. Name the part of Dynatrace in each line. Then compare.",
        "answer": {"lang": "md", "src": "1. The ActiveGate asks the database, and it sees that the database is not available.\n2. Grail stores this signal, beside the signals that OneAgent sends from the servers.\n3. Smartscape has the lines: who calls the database, and what runs where.\n4. Dynatrace Intelligence takes the events, follows the lines, and compares the times and the kinds.\n5. A problem opens: one card with the affected parts and the probable cause."}},
    "recap": ["The part with the most alarms is not always the cause. In our example, the cause had 1 alarm of 34.",
              "The rule: follow the calls from a sick part to the last sick part. The times must be near.",
              "OneAgent works in programs that start after it. The ActiveGate passes signals on, and it asks databases.",
              "Grail keeps all signals, Smartscape is the map, and a PurePath is the trace of one request.",
              "Dynatrace Intelligence, with the older name Davis, joins linked events into one problem.",
              "A part that nobody watches gives a wrong name, and a cause is a place, not a reason."],
    "quiz": [
        {"q": "You install OneAgent on a server. You see the server and its programs, but no requests of the Java shop. What do you do first?",
         "options": ["Install an ActiveGate beside it", "Change the code of the shop", "Start the shop again", "Wait for one week"],
         "answer": 2, "why": "The agent gets into a program when the program starts. The shop started before it. A learning time of days is for the usual values, not for the requests."},
        {"q": "The checkout and a backup server have an event at 19:52. No line links them on the map. What do you expect?",
         "options": ["Two problems", "One problem, because the minute is the same", "One problem, with the backup server as the cause", "No problem, because two events are not enough"],
         "answer": 0, "why": "The same time alone is not sufficient. Without a link, the two events do not come together. One event is enough to open a problem."},
        {"q": "A problem names the payments as the cause. The team finds nothing wrong in its code. A trace shows: the payments wait seven seconds for an API of a bank. What happened?",
         "options": ["The engine compared only the times", "The trace is wrong, because the card names the payments", "The bank must install OneAgent on its servers", "The chain ended at the last part that has an event of its own"],
         "answer": 3, "why": "A service of another company is not named as the cause. The problem shows on the service that calls it. The trace gives you the next step."},
        {"q": "A problem is open for two hours. Now a new part of the same shop gets sick. What does Dynatrace do?",
         "options": ["It adds the part to the open problem", "It opens a new problem", "It closes the old problem", "It waits until the old problem ends"],
         "answer": 1, "why": "After 90 minutes, a problem takes no new events. So one long incident can have two cards. Compare the cause and the affected parts of both."},
        {"q": "Alertmanager puts all alarms with the label `team: shop` into one message. Why does this message still not name the cause?", "from": "d52",
         "options": ["It sends only the first alarm of the group", "It removes the alarms of the database", "A label says what belongs together, not who calls whom", "It joins alarms only after 15 minutes"],
         "answer": 2, "why": "A group makes one message from many alarms, and this helps already. But the labels have no direction. For a cause, you need the lines between the parts."}],
    "terms": [
        {"term": "OneAgent", "plain": "One program on each server. It finds the running programs and sends their numbers, logs and requests."},
        {"term": "ActiveGate", "plain": "The door between your network and Dynatrace. It also asks things that have no agent, for example a database."},
        {"term": "Grail", "plain": "The store of Dynatrace for all signals. You ask it with DQL."},
        {"term": "Smartscape", "plain": "The map of all things and their links: who calls whom, and what runs where."},
        {"term": "PurePath", "plain": "The name of Dynatrace for a trace: the way of one request, with its times."},
        {"term": "Event", "plain": "One thing that is not normal, for example a slow service or a database that does not answer."},
        {"term": "Dynatrace Intelligence", "plain": "The engine that joins events and finds the probable cause. Its older name is Davis."},
        {"term": "Problem", "plain": "One card for one incident, with its events, the affected parts and the probable cause."}],
    "commands": [
        {"cmd": "uv run find_cause.py alarms.csv map.csv", "what": "Join the alarms of the lab with the full map."},
        {"cmd": "uv run find_cause.py alarms.csv map-no-database.csv", "what": "The same, when nobody watches the database."},
        {"cmd": "tail -n +2 alarms.csv | sort -t, -k2,2", "what": "Sort the alarms by their time."},
        {"cmd": "fetch dt.davis.problems, from:now() - 7d", "what": "DQL: take the problems of the last seven days."},
        {"cmd": "smartscapeEdges \"calls\"", "what": "DQL: list the lines of the map that say who calls whom."}],
    "explain_back": {
        "prompt": "A teammate says: \"Dynatrace named the payment service as the root cause, so the payment team must repair it.\" Explain how the tool came to this name, and what you check before you agree.",
        "answer": "The tool started at a sick part and followed the calls to the last part that also has an event. This is the payment service. But the path ends there for one of two reasons: the payment service is the cause, or the part below it has no event, because nobody watches it. So I open one failed request and look for the longest or the failed step. If the payment service waits for a database or for another company, I look there. I also add the missing part to the monitoring."},
    "interview": [
        {"q": "How does Dynatrace find a root cause?",
         "a": "From the signals of OneAgent, extensions and OpenTelemetry, it keeps a map of services, processes, hosts and their calls. When values leave their usual range, it writes events. The engine follows the links between the parts with events. It compares the start times and the kinds of the events, and joins them into one problem. The most probable cause comes first. Time alone is not sufficient."},
        {"q": "What is the difference between OneAgent and an ActiveGate?",
         "a": "OneAgent runs on the host. It finds the processes there and collects metrics, logs and traces, also inside supported programs. An ActiveGate runs one time in the network. It passes the data of the agents on to Dynatrace, and it asks remote systems such as databases or cloud APIs. Without an ActiveGate, agents can connect directly if the network permits it."},
        {"q": "When is a platform such as Dynatrace worth its price?",
         "a": "When many teams have many services and nobody knows all dependencies. Then the time in each incident goes into the search. For a few services, Prometheus, a log store and traces with OpenTelemetry are enough. I compare the price for hosts, data and queries with the hours of the incidents, and I also count the strong tie to one vendor."},
        {"q": "The tool names a wrong root cause. What are the usual reasons?",
         "a": "A part in the chain has no monitoring, so the path stops too early. Or the parts below have no alert of their own. The two events can also be too far apart in time. I check one trace, find the part that is missing, and add it to the monitoring."}],
    "deeper": {"minutes": 6, "body": """Why does a problem sometimes come two times?

Signals do not come at the same moment. One check looks every minute, another one looks every five minutes. The engine must choose: it can wait until all is there, or it can tell you now. The documentation says that Dynatrace chooses the fast message, and it accepts two results of this choice:

- A problem grows. It begins with one event, and more events come into it. So read the card again after ten minutes. The cause can be different from the first message.
- A duplicate comes. Two problems are found, and later the engine sees that they are one. The second one gets the mark `dt.davis.is_duplicate`. For this reason, each query for problems has the line `filter not(dt.davis.is_duplicate)`.

Two views of the same problem are in the store. `dt.davis.problems` has the last state of each problem, one record for each. `dt.davis.problems.snapshots` has one record for each change. Take the first one to count problems. Take the second one to see how a problem grew.

And who learns what is normal? For some limits, Dynatrace takes the values of the last seven days and calculates the limit again each day. This is good for a disk that slowly gets more work. It has a price: when a service gets slower in small steps, the limit goes with it. A firm limit, such as "the payment needs less than two seconds", does not move. Use both."""},
    "sources": [
        {"title": "Dynatrace: concepts of the root cause analysis", "url": DT + "intelligence/root-cause-analysis-concepts"},
        {"title": "Dynatrace: which alerts are merged, and the known limits", "url": DT + "intelligence/causal-ai-rca-in-ot"},
        {"title": "Dynatrace: Smartscape on Grail", "url": DT + "operate/smartscape-on-grail"},
        {"title": "Dynatrace: the Playground", "url": DT + "adopt/playground"},
        {"title": "PostgreSQL: settings for connections", "url": "https://www.postgresql.org/docs/current/runtime-config-connection.html"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d61.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d61.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (2, 3, 4, 5, 7): L["sections"][n - 1]["try"]["code"]["in"] = "ticketline"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
