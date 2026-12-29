"""Lesson d49, "SLOs, error budgets and alarms", one part for each chapter of the film. Run: python3 redo/brief/gen/d49.py

Each output comes from a run on the test Mac (Docker Compose v5.1.4, python:3.13-slim, redis:8.10.3). The commands and the logs:
redo/brief/runs/d49/ (film, boxes, extra). The film: videos/story/d49. The files of the reader: labs/bookshop-watch.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d49_fig import PLACES
LAB = ROOT.parent / "labs/bookshop-watch"
code = lambda name: (LAB / name).read_text().rstrip()
BOOK, WORK = "https://sre.google/sre-book/", "https://sre.google/workbook/"

S0 = """Write down one thing for each alarm of a week: what did a person do? This list shows which alarms are useful, and it needs no new tool.

The file `alarms.csv` is an example of such a list. It has 201 alarms, with three fields:

```text
$ head -n 3 alarms.csv
time,alarm,what a person did
Fri 10:42,program started again,nothing
Fri 11:27,test server does not answer,nothing
```

Two hundred lines have the word `nothing`. These alarms were correct: the processor was busy, and the disk was half full. But they gave a person no work.

A person who gets many such alarms learns to ignore them. This is called **alarm fatigue**. The person does nothing wrong. The list is wrong.

| What a person did | What you do with the alarm |
|---|---|
| Nothing, each time | Move it to a dashboard, or delete it |
| Something, but in the day is early enough | Make a ticket from it |
| Something, and it was urgent | Keep it, and give it a note |

The SRE book of Google gives two numbers for a team that is on call. The median is zero incidents for each day. The upper limit is two in a shift of twelve hours, because the work for one incident takes about six hours. Two hundred alarms in a week are about 29 for each day."""

S1 = """Measure at the place where the customer is. A symptom is what the customer feels. A cause is what occurs inside the system.

The two frequently do not agree. In the box, you make both cases with a small bookshop on your computer. On the test Mac, three runs gave this:

| | Processor of the shop | One payment |
|---|---|---|
| A program uses all of one processor core | 99% to 116% | `paid`, 201, in 0.03 seconds |
| The store Redis is stopped | less than 0.1% | `payment failed`, 503 |

An alarm on the processor rings in the first case, and no customer has a problem. It stays silent in the second case, and no customer can pay.

Causes are not useless. After an alarm on a symptom, you need them to find the fault. So keep them on a dashboard, and look at them then.

One exception exists: a cause that becomes a symptom soon and for sure. A disk that is full in three hours is such a cause. The SRE book says: for causes, wake a person only when they are very definite and very near."""

S2 = """An SLI is good requests divided by all requests. So you decide two things: which requests count, and when a request is good.

For the payments of the bookshop, the team decides:

- All requests: each `POST` to `/pay`.
- Good: the status is below 500.

A status from 400 to 499 means that the request of the customer was wrong, for example a wrong address. The shop did its work, so this request is good. But look at these numbers too. When a new version of the shop sends a wrong form, a fault in your own code gets the status 400.

`curl` writes the status and the time of each answer, and `awk` divides:

```bash
awk '$1 < 500 {good++} END {print 100 * good / NR}' sli.txt
```

`$1` is the first field of the line, and `NR` is the number of lines.

An SLI for the speed has the same form: requests that are faster than a limit, divided by all requests. Do not use the time alone. On the test Mac, each failed payment took less than 0.2 seconds. So with a limit of 0.3 seconds, a count of the fast answers called all of them good. A payment is good when it is correct and fast:

```bash
awk '$1 < 500 && $2 <= 0.3 {good++} END {print 100 * good / NR}' sli.txt
```

You measure from your terminal here. For a real shop, the numbers come from the shop or from the server in front of it, day and night."""

S3 = """An SLO has four pieces: whose request, what is good, how much, and in which time. Write them into one file, so that all people read the same words:

```text
SLO for the payments of the bookshop
Request:  each POST to /pay
Good:     the status is below 500
Target:   99.9 percent in 30 days
Budget:   0.1 percent
Rule:     budget empty: repair first
```

The error budget is 100 percent minus the target. This small script calculates it, and part 5 uses it for the burn rate:

```python error_budget.py:21
""" + code("error_budget.py") + """
```

Each further 9 makes the budget ten times smaller. The shop gets 10,000 payments each day, so 300,000 in 30 days:

| Target | Payments that can fail | Or time with no good payment |
|---|---|---|
| 99% | 3,000 | 432 minutes |
| 99.9% | 300 | 43.2 minutes |
| 99.99% | 30 | 4.3 minutes |

With 99.99 percent, a person who gets up at night is already too late. Only a system that repairs itself can keep such a target.

The time in minutes is true only when each minute has the same number of payments. In the night, a shop gets fewer of them, so an hour at night costs less of the budget than an hour at noon.

Which target is the right one? Ask what the customers accept, not only what the system gives now. Start with a target that you can keep, and look at it again after three months.

An SLA is a different thing: a contract with a customer, which says what you pay when you miss it. Keep the SLO more strict than the SLA. Then you see the trouble before it costs money."""

S4 = """Divide the share that fails now by the budget. The result is the burn rate:

```text
burn rate = failed share / budget
20        = 2%           / 0.1%
```

A burn rate of 1 uses the budget in exactly the time of the SLO. For 99.9 percent in 30 days:

| Failed share | Burn rate | The full budget lasts | One hour uses |
|---|---|---|---|
| 0.1% | 1 | 30 days | 0.1% of it |
| 0.3% | 3 | 10 days | 0.4% of it |
| 2% | 20 | 1.5 days | 2.8% of it |
| 100% | 1,000 | 43.2 minutes | all of it, and more |

Why do you not use the number of failures? Fifty failures in an hour are much for a small shop and nothing for a large one. The burn rate has the size of the shop and the target in it, so one limit is good for all.

The burn rate always belongs to a time window. "Two percent" in the last five minutes can be one bad minute. "Two percent" in the last hour is a fault that stays."""

S5 = """Give each alarm a place with three questions. Must a person act? If yes: can it wait for the day? If no: does it help to find a cause?

For the SLO, the burn rate answers the second question. The SRE Workbook of Google has start values for a target of 99.9 percent:

| Place | Burn rate, long window | Also in the short window | Budget used |
|---|---|---|---|
| Page | above 14.4 in 1 hour | 5 minutes | 2% |
| Page | above 6 in 6 hours | 30 minutes | 5% |
| Ticket | above 1 in 3 days | 6 hours | 10% |

Why 14.4? The team wants to know it when one hour uses 2 percent of the budget. Thirty days have 720 hours, and 2 percent of 720 is 14.4. At this speed, a night of 8 hours takes 16 percent, and after 50 hours the budget is empty. For the ticket, 3 of 30 days at a burn rate of 1 are 10 percent.

In failed payments: this shop has 300 for the month, and 2 percent of them are 6. So more than 6 failed payments in one hour are a page. This is right for an equal stream of 10,000 payments in a day, about 417 in an hour.

The short window makes the alarm stop. After the repair, the last hour is still bad, but the last five minutes are good. The two windows must be above the value, so the phone is silent again at most five minutes after the repair.

Each page has a note. Keep it short, and write the command into it:

```text
Customers cannot pay
What it means:
  payments fail, the budget goes fast
Look first: does the store redis run?
  docker compose ps -a
Repair, and then pay one time:
  docker compose start --wait redis
No success after 15 minutes:
  call Leo
```

Tools such as Prometheus calculate the burn rate all the time and send the page. The lesson [Alarms with Prometheus and Alertmanager](#d52) writes these rules."""

S6 = """For a small app, use one check from outside. For an app with many customers and people on call, write an SLO.

| Your app | Use |
|---|---|
| A tool for your team, with some requests in a day | One check from outside, each minute, and a message in the day |
| A shop with ten orders in a day | The same check, and a phone that rings after three failures |
| A shop with thousands of orders in a day | An SLO for the payments, with a page and a ticket |
| Many apps and many teams | One or two SLOs for each app, all in the same form |

With few requests, the burn rate jumps. The SRE Workbook has this example: a service gets ten requests in an hour, and one of them fails. The burn rate of this hour is 1,000 for a target of 99.9 percent, so one failure wakes a person.

A check from outside is only as good as the page that it asks for. In the box, the front page of the shop answers 200 while no customer can pay. Choose a page that needs the same parts as the payment, but makes no order. In our shop, this is `/orders`, because it reads the store.

Look at the alarms again each week, with the list of part 1. An alarm that was good last year can be noise after a change in the system."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


LOOP = "for i in $(seq %d); do curl -s -o /dev/null \\\n  -w '%%{http_code} %%{time_total}\\n' -X POST localhost:8000/pay; done %s sli.txt"
STATS = "docker compose stats --no-stream --format 'table {{.Name}}\\t{{.CPUPerc}}'"
PAY = "curl -w '%{http_code} %{time_total}\\n' -X POST localhost:8000/pay"
T0 = step("Count what a person did", 3,
    ["Open the folder `labs/bookshop-watch` in the terminal. Run the first line of the box: it counts the alarms by name.",
     "Run the second line. It counts the third field: what a person did.",
     "Run the last line. It shows only the alarms that a person needed."],
    "Four names with 90, 50, 40 and 20 alarms, and `payments fail` with 1. The word `nothing` comes 200 times. The last line shows one alarm, of `Fri 02:10`.",
    "tail -n +2 alarms.csv | cut -d, -f2 | sort | uniq -c | sort -rn\ntail -n +2 alarms.csv | cut -d, -f3 | sort | uniq -c | sort -rn\ntail -n +2 alarms.csv | grep -v ',nothing$'")
T1 = step("A busy processor, and a stopped store", 6,
    ["Run the first line of the box. It starts the shop and its store Redis. The first start also builds the image, so it can take a minute.",
     "Run the next three lines. The first one keeps one processor core busy for 20 seconds. Read the processor and the payment.",
     "Run the next line, which waits until the 20 seconds are over. Then run the next three lines. They stop the store and show the same two numbers.",
     "Run the last line. It starts the store again."],
    "First the shop is near 100% CPU, and the payment is `paid`, with 201. Then the shop is near 0% CPU, and the answer is `payment failed`, with 503. Your numbers can be a little different.",
    "docker compose up -d --wait\ndocker compose exec -d shop timeout 20 python -c \"while True: pass\"\n" + STATS + "\n" + PAY + "\nsleep 20\ndocker compose stop redis\n" + STATS + "\n" + PAY + "\ndocker compose start --wait redis")
T2 = step("Measure two SLIs", 6,
    ["Run the first command of the box. It sends 200 payments, and writes the status and the time of each answer into `sli.txt`.",
     "Run the next two commands. They stop the store and add 20 payments to the file.",
     "Run the first line with `awk`. It is the share of payments with a status below 500.",
     "Run the next two lines with `awk`. The first one counts only the fast answers. The second one counts answers that are good and fast.",
     "Run the last line. It starts the store again."],
    "`90.9091`, then `100`, then `90.9091`. The second number is wrong: it calls the failed payments good, because they are fast.",
    LOOP % (200, ">") + "\ndocker compose stop redis\n" + LOOP % (20, ">>")
    + "\nawk '$1 < 500 {good++} END {print 100 * good / NR}' sli.txt\nawk '$2 <= 0.3 {good++} END {print 100 * good / NR}' sli.txt\n"
      "awk '$1 < 500 && $2 <= 0.3 {good++} END {print 100 * good / NR}' sli.txt\ndocker compose start --wait redis")
T3 = step("Three targets, three budgets", 3,
    ["Run the first line of the box. Read how many payments can fail.",
     "Before the next two lines, guess the numbers. Then run them.",
     "Run the last line. It asks for a target of 100 percent."],
    "300, then 3,000, then 30 payments. The last line gives an error: with 100 percent there is no budget, and the burn rate has no value.",
    "python3 error_budget.py 99.9 30 10000\npython3 error_budget.py 99 30 10000\npython3 error_budget.py 99.99 30 10000\npython3 error_budget.py 100 30 10000")
T4 = step("From failed payments to a burn rate", 5,
    ["Run the first line of the box. Now the shop makes 2 percent of its payments fail. The page `/test` exists only in this practice shop.",
     "Run the second line. It sends 50 payments each second, for 6 seconds, and counts the answers.",
     "Calculate the share that failed. Then run the third line, and compare.",
     "Run the fourth line for a small leak that stays for a week.",
     "Run the last line. It stops the fault."],
    "`201: 294, 503: 6`, and 6 of 300 is 2 percent. The burn rate is 20.0, and one hour uses 2.8% of the budget. The leak has a burn rate of 3.0, and in 168 hours it uses 70.0%.",
    "curl -X POST \"localhost:8000/test?fail=2\"\npython3 load.py 50 6\npython3 error_budget.py 99.9 30 10000 --failed 2 --hours 1\npython3 error_budget.py 99.9 30 10000 --failed 0.3 --hours 168\ncurl -X POST localhost:8000/test")
T5 = step("Test a note", 4,
    ["Run the first two lines of the box. The first one makes the fault, and the second one shows the symptom.",
     "Now read only the note in this part, and follow it: run the next line, and look for the store.",
     "Run the last two lines. They are the repair and the test."],
    "`payment failed`, then a list where `redis` has the status `Exited (0)`. After the repair, the answer is `paid` with an order number.",
    "docker compose stop redis\ncurl -X POST localhost:8000/pay\ndocker compose ps -a --format 'table {{.Service}}\\t{{.Status}}'\ndocker compose start --wait redis\ncurl -X POST localhost:8000/pay")
T6 = step("Ask for the page that counts", 4,
    ["Run the first line of the box. It stops the store, so no customer can pay.",
     "Run the second line. It is a check from outside that asks for the front page.",
     "Run the third line. It asks for the page `/orders`, which needs the store.",
     "Run the last line. It removes the shop and its orders."],
    "The first check says `good`. The second check says `The requested URL returned error: 503` and `call a person`.",
    "docker compose stop redis\ncurl -fsS -o /dev/null localhost:8000/ && echo good || echo \"call a person\"\ncurl -fsS -o /dev/null localhost:8000/orders && echo good || echo \"call a person\"\ndocker compose down")

FILM = "The film and the lesson diagram show this picture already. The part adds a table, the exact numbers and exceptions."
doc = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "The alarm that nobody heard", "steps": [1, 3], "still": "3.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Which of your alarms are useful?",
     "next": "If a busy processor is not a reason for an alarm, what is?",
     "refs": [doc("SRE book: Being on-call", BOOK + "being-on-call/")]},
    {"h": "What customers feel", "steps": [4, 6], "still": "6.96", "body": S1, "try": T1, "no_figure": "Two cases with the same two numbers are a table.",
     "q": "If a busy processor is not a reason for an alarm, what is?",
     "next": "How do you turn a symptom into a number?",
     "refs": [doc("SRE book: Monitoring distributed systems", BOOK + "monitoring-distributed-systems/"), doc("Prometheus: alerting practices", "https://prometheus.io/docs/practices/alerting/")]},
    {"h": "Measure it: SLI", "steps": [7, 9], "still": "9.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How do you turn a symptom into a number?",
     "next": "Is 90.9 percent good or bad?",
     "refs": [doc("SRE book: Service level objectives", BOOK + "service-level-objectives/"), doc("curl: the option -w", "https://curl.se/docs/manpage.html#-w")]},
    {"h": "The target and the budget", "steps": [10, 13], "still": "12.96", "body": S3, "try": T3, "no_figure": "Three targets with the same two numbers are a table.",
     "q": "Is 90.9 percent good or bad?",
     "next": "When some payments fail, how fast must you act?",
     "refs": [doc("SRE book: Embracing risk", BOOK + "embracing-risk/")]},
    {"h": "How fast the budget goes", "steps": [14, 15], "still": "15.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "When some payments fail, how fast must you act?",
     "next": "Which burn rate wakes a person, and which one waits for the morning?",
     "refs": [doc("SRE Workbook: Alerting on SLOs", WORK + "alerting-on-slos/")]},
    {"h": "Page, ticket or dashboard", "steps": [16, 21], "still": "19.96", "body": S5, "figure": PLACES, "try": T5,
     "q": "Which burn rate wakes a person, and which one waits for the morning?",
     "next": "Does each app need all this?",
     "refs": [doc("SRE Workbook: Alerting on SLOs", WORK + "alerting-on-slos/"), doc("SRE book: Monitoring distributed systems", BOOK + "monitoring-distributed-systems/")]},
    {"h": "When you need it", "steps": [22, 24], "still": "23.96", "body": S6, "try": T6, "no_figure": "Four cases with one answer each are a table.",
     "q": "Does each app need all this?",
     "next": "You counted 220 payments by hand. Who counts them day and night, and keeps each number with its time? The lesson [How Prometheus collects numbers](#d50) shows it.",
     "refs": [doc("Prometheus: alerting practices", "https://prometheus.io/docs/practices/alerting/")]},
]

L = {
    "id": "d49", "format": 2, "title": "SLOs, error budgets and alarms", "minutes": 80, "film": "d49-concept", "terminal": {"dir": "bookshop-watch", "branch": ""},
    "lead": "Frida is on call for a bookshop. Two hundred alarms in one week need no help from her, so she makes the phone silent. Then the payments fail, the correct alarm comes, and for almost five hours nobody hears it.",
    "goal": "By the end, you can measure the good share of the requests, set a target, and calculate its error budget and burn rate. You can also give each alarm its place: page, ticket, dashboard or delete.",
    "before": [
        {"id": "d04", "idea": "Each answer of a web server has a status, and 500 or more means that the server failed."},
        {"id": "d05", "idea": "`awk` reads a file line by line and counts the lines that you want."},
        {"id": "d21", "idea": "One file, `compose.yaml`, starts an app together with its database."}],
    "warmup": {
        "q": "A shop promises that 99.9 percent of its payments are good in 30 days. One night, all payments fail for 290 minutes. For how many months is this the allowed time?",
        "options": ["Less than one month", "About two months", "Between six and seven months", "About two years"],
        "answer": 2,
        "why": "30 days have 43,200 minutes, and 0.1 percent of them is 43.2 minutes. 290 divided by 43.2 is 6.7. This is correct when each minute has the same number of payments."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the alarms with a house. A page is the fire alarm: get up now. A ticket is the doorbell with a letter: today is early enough. A graph on the dashboard is the meter in the cellar: you look when you want. This picture stops at one place. A fire alarm knows only yes or no, but a burn rate also says how fast the trouble grows.",
    "in_your_world": "You meet these words on the status page of a cloud service, where the uptime of 90 days is an SLI. You meet them in a tool for on-call work such as PagerDuty or Grafana, where each alarm has a level such as \"page\" or \"ticket\". And you meet them before a release, when somebody asks: \"How much of our error budget is left?\"",
    "mistake": "The usual mistake is an SLO for each thing that you can measure: the processor, the memory, the number of restarts. Then you have thirty targets, and nobody can say if the customers are content. Start with one SLO for the one action that customers need most. For a shop, this is the payment.",
    "compare": {
        "title": "Which place is right?",
        "head": ["Question", "Page", "Ticket", "Dashboard"],
        "rows": [["When does a person look?", "In minutes, also at night", "In the day, this week", "During a search for a cause"],
                 ["What is on it?", "A symptom that burns the budget fast", "A slow leak, a disk that is almost full", "Processor, memory, restarts"],
                 ["What does it cost?", "Sleep", "One hour of work", "Nothing, until you look"],
                 ["What must be there?", "A note with the first command", "A name: who does it?", "A clear title"]],
        "note": "A fourth place is the bin. If an alarm fits in none of the three, delete it."},
    "worked": {
        "title": "How fast does the phone ring that night?",
        "steps": [
            {"say": "At 02:10, all payments fail. The target is 99.9 percent, so the budget is 0.1 percent."},
            {"say": "The rule for a page: the burn rate of the last hour is above 14.4. This is a failed share of 14.4 times 0.1, so 1.44 percent.",
             "code": "14.4 x 0.1% = 1.44%", "lang": "text"},
            {"say": "Before 02:10, all payments of the last hour were good. After one minute, one minute of sixty is bad.",
             "code": "1 / 60 = 1.7%", "lang": "text"},
            {"say": "1.7 is more than 1.44, so the rule is true in the first minute. This is correct when each minute has the same number of payments."},
            {"say": "The other window, 5 minutes, is also above the value: one minute of five is 20 percent."},
            {"say": "A tool also needs about a minute to count and to send. So the 02:12 of the story is possible, and Frida has still about 41 of the 43 minutes of the budget."}]},
    "lab": {
        "title": "An SLO for the speed of the shop", "minutes": 20,
        "files": ["labs/bookshop-watch/app.py", "labs/bookshop-watch/error_budget.py"],
        "run": "docker compose up -d --wait\ncurl -X POST \"localhost:8000/test?slow=400\"",
        "steps": ["Open `labs/bookshop-watch`, and run the two commands above. Now each payment waits 400 milliseconds.",
                  "Write one sentence: \"A payment is good when ...\". It must have a status and a limit of 0.3 seconds. The target is 99 percent in 30 days.",
                  "Send 180 payments with no wait, and 20 payments with the wait of 400 milliseconds, all into `sli.txt`. Use the loop of part 3. Switch the wait off with `curl -X POST localhost:8000/test`.",
                  "Calculate the SLI, the failed share and the burn rate for this target. Is it a page, a ticket or nothing?",
                  "Write a note with three lines for this alarm. Then run `docker compose down`."],
        "hints": ["Begin with the 20 slow payments, because the wait is on now. Use `>` for the first loop and `>>` for the second one.",
                  "The budget of 99 percent is 1 percent. Run `python3 error_budget.py 99 30 10000 --failed 10 --hours 1`.",
                  "For a target of 99 percent, a total failure has a burn rate of only 100. The value 14.4 is still a good start for a page."],
        "done_when": "Your SLI is 90 percent, and the burn rate is 10.0. You can say why one hour of this gives no page, but six hours do."},
    "drill": {
        "title": "Four numbers from memory", "minutes": 4,
        "prompt": "Close this page. The target is 99.5 percent in 30 days, and the shop gets 20,000 payments each day. Write down: the budget in percent, the payments that can fail, the burn rate when 1 percent fails, and how long the budget lasts then.",
        "answer": {"lang": "md", "src": "1. The budget is 100 - 99.5 = 0.5 percent.\n2. 30 x 20,000 = 600,000 payments, and 0.5 percent of them is 3,000.\n3. The burn rate is 1 / 0.5 = 2.\n4. The budget lasts 30 / 2 = 15 days."}},
    "recap": ["If the answer to an alarm is always \"nothing\", the alarm must go.",
              "Customers feel symptoms: an error, a slow page, no answer. Causes belong on a dashboard.",
              "An SLI is the share of good requests, and \"good\" needs a clear rule.",
              "An SLO is the target for the SLI in a time. The rest up to 100 percent is the error budget, and the team can use it.",
              "The burn rate is the failed share divided by the budget. With 1, the budget lasts exactly to the end.",
              "A fast burn is a page with a note, and a slow burn is a ticket. A small app needs only one check from outside."],
    "quiz": [
        {"q": "A photo service gets 2,000,000 uploads in 30 days, and its target is 99.95 percent. How many uploads can fail?",
         "options": ["100", "1,000", "5,000", "10,000"], "answer": 1,
         "why": "The budget is 100 minus 99.95, so 0.05 percent. 0.05 percent of 2,000,000 is 1,000."},
        {"q": "The database server has 95 percent CPU for an hour. All pages answer correctly in 0.1 seconds. What do you do with this alarm?",
         "options": ["Page: a server at 95 percent stops soon", "Page, but only in the night", "Ticket for a larger server today", "Dashboard: no customer feels it"], "answer": 3,
         "why": "The processor is a possible cause, and the customers get good answers. Look at it when a symptom comes, or when you plan more servers."},
        {"q": "The target is 99.9 percent. In the last three days, 0.2 percent of the requests failed, all the time. What is right?",
         "options": ["A page, because the budget is used two times", "Nothing, because 99.8 percent is almost the target", "A ticket: the burn rate is 2, and the budget lasts 15 days", "A page, because it lasts for three days already"], "answer": 2,
         "why": "0.2 divided by 0.1 is a burn rate of 2. This is above 1 for three days, so it needs work in the day. It is far below 6 and 14.4, so nobody has to wake up."},
        {"q": "Your SLI for the speed counts all answers below 0.3 seconds as good. The store of the shop stops, no payment is good, and this SLI still says 100 percent. Why?",
         "options": ["The failed answers are fast too, and the rule does not look at the status", "No customer comes at this time, so the shop is fast", "The SLI needs a longer time window", "The store has no influence on the payments"], "answer": 0,
         "why": "A shop that fails at once is fast. On the test Mac, each failed payment took less than 0.2 seconds. The rule must ask for two things: a good status and a good time."},
        {"q": "In `awk '$1 < 500' sli.txt | wc -l`, what does the pipe give to `wc`?", "from": "d05",
         "options": ["The name of the file sli.txt", "The number 500", "Only the lines whose first field is below 500", "All lines, with a mark on the good ones"], "answer": 2,
         "why": "`awk` with a condition and no action prints each line where the condition is true. The pipe gives these lines to `wc`, which counts them."}],
    "terms": [
        {"term": "On call", "plain": "One person gets the alarms for one week, also at night, and acts on them."},
        {"term": "Symptom", "plain": "What the customers feel: an error, a slow page or no answer. The thing behind it is a cause."},
        {"term": "SLI", "plain": "Service level indicator: the measured share of good requests."},
        {"term": "SLO", "plain": "Service level objective: the target for an SLI in a time, for example 99.9 percent in 30 days."},
        {"term": "Error budget", "plain": "The part that can fail: 100 percent minus the SLO."},
        {"term": "Burn rate", "plain": "How fast the budget goes: the failed share divided by the budget. With 1, it lasts exactly to the end of the time."},
        {"term": "Page", "plain": "An alarm that wakes a person or stops the work of a person."},
        {"term": "Ticket", "plain": "A line in the list of work for the day."}],
    "commands": [
        {"cmd": "curl -s -o /dev/null -w '%{http_code} %{time_total}\\n' localhost:8000/", "what": "Write only the status and the time of one answer."},
        {"cmd": "awk '$1 < 500 {good++} END {print 100 * good / NR}' sli.txt", "what": "Calculate the share of good requests in percent."},
        {"cmd": "python3 error_budget.py 99.9 30 10000", "what": "Show the error budget: the target, the days, the requests for each day."},
        {"cmd": "python3 error_budget.py 99.9 30 10000 --failed 2 --hours 1", "what": "Show the burn rate when 2 percent fail for one hour."},
        {"cmd": "docker compose ps -a", "what": "Show the containers of this folder, also the stopped ones."},
        {"cmd": "curl -fsS -o /dev/null localhost:8000/orders", "what": "Check a page from outside. A status of 400 or more gives an error."}],
    "explain_back": {
        "prompt": "The head of the shop says: \"I want one hundred percent, and an alarm for everything.\" Explain in four sentences why this makes the shop worse.",
        "answer": "With one hundred percent, each new version is too risky, so the shop does not get better, and the customers do not even see the difference. With a target of 99.9 percent, 0.1 percent can fail, and we use this budget for new versions. Alarms for everything teach the person on call to ignore them, and then the one real alarm is lost. So we wake a person only when customers lose the budget fast, and all other things wait for the day."},
    "interview": [
        {"q": "What is the difference between an SLI, an SLO and an SLA?",
         "a": "An SLI is a measured value, usually the share of good requests. An SLO is our own target for it in a time, for example 99.9 percent in 30 days. An SLA is a contract with a customer, and it says what we pay when we miss it. The SLO is more strict than the SLA, so we act before we pay."},
        {"q": "Why do you alarm on symptoms and not on causes?",
         "a": "A symptom always means that customers have a problem. A cause such as a busy processor frequently hurts nobody, and a new fault can have a cause that nobody thought of. One alarm on the symptom finds all of them. I keep the causes on a dashboard for the search."},
        {"q": "What does a team do when the error budget is empty?",
         "a": "It follows a rule that all agreed on before. Usually it stops new features and works on the faults until the SLI is good again. Repairs still go out. Without such a rule, an SLO is only a number on a page."},
        {"q": "Why does an alarm on the burn rate have two time windows?",
         "a": "The long window shows that the fault is large enough, for example 2 percent of the budget in one hour. The short window shows that it still continues. So a small blip does not ring, and the alarm stops at most five minutes after the repair."}],
    "deeper": {"minutes": 6, "body": """What happens with a simple rule: "page when the share of failures in the last 5 minutes is above 0.1 percent"?

It rings too frequently. Our shop gets about 35 payments in 5 minutes. One failure is already 2.9 percent, so each failed payment wakes Frida. And if exactly this one payment fails in a day, the shop uses one of its 300 allowed failures.

A long window repairs this, but it brings a new problem. After a full failure of 10 minutes, the last hour has a failed share of 17 percent. The share stays above 1.44 percent for almost one more hour, although the shop is good again. The alarm rings for a fault that is gone.

So the Workbook joins two windows, and the short one is one twelfth of the long one:

| Time after the repair | Last hour | Last 5 minutes | Page |
|---|---|---|---|
| 0 minutes | 17% | 100% | yes |
| 4 minutes | 17% | 20% | yes |
| 5 minutes | 17% | 0% | no |

The numbers of this table are arithmetic for a full failure of 10 minutes, with the same number of payments in each minute.

One more limit: a burn rate needs requests. If the network in front of the shop breaks, no payment arrives, and nothing fails. The SLI is then perfect or has no value. This is why the team of Frida also has the third alarm, "the shop does not answer", with a check from outside."""},
    "sources": [
        {"title": "SRE book: Service level objectives", "url": BOOK + "service-level-objectives/"},
        {"title": "SRE book: Embracing risk", "url": BOOK + "embracing-risk/"},
        {"title": "SRE book: Monitoring distributed systems", "url": BOOK + "monitoring-distributed-systems/"},
        {"title": "SRE Workbook: Alerting on SLOs", "url": WORK + "alerting-on-slos/"},
        {"title": "Prometheus: alerting practices", "url": "https://prometheus.io/docs/practices/alerting/"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d49.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d49.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (2, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-watch"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
