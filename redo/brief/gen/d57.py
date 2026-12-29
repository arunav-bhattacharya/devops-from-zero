"""Lesson d57, "Follow one request with OpenTelemetry", one part for each chapter of the film. Run: python3 redo/brief/gen/d57.py

Each output comes from a run on the test Mac (Docker with 7.75 GiB, Jaeger 2.23.0, Collector contrib 0.167.0, Redis 8.10.3, opentelemetry-distro 0.67b2). The scripts and
the logs: redo/brief/runs/d57/ (film, page, extra, spread, wait3, boxes, jaeger-*.png). The film: videos/story/d57. The files of the reader: labs/train-tickets/tracing.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d57_fig import FALL
LAB = ROOT.parent / "labs/train-tickets/tracing"
OT = "https://opentelemetry.io/docs/"
TAIL = "https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/processor/tailsamplingprocessor/README.md"
comp, coll, few, clean = ((LAB / f).read_text() for f in ("compose.yaml", "collector.yaml", "collector-few.yaml", "cleanup.py"))


def cut(text, a, b): return text[text.index(a):text.index(b)].rstrip()


ticket = cut(comp, "  ticket:\n", "\n  price:")
SHARED = cut(comp, "    OTEL_EXPORTER", "\nservices:")
PRIV = cut(coll, "processors:\n", "\nexporters:")
FEW = cut(few, "  tail_sampling:", "\nexporters:")
LOOP = cut(clean, "def clean(", "\n\ndef job")

S0 = """Each service writes one line for each order, with its own time. These are the four lines of the slow order in our run:

```text
$ docker compose logs --no-log-prefix | grep '"4902"'
{"level": "INFO", "event": "ticket sold", "order": "4902", "ms": 7887.6}
{"level": "INFO", "event": "price found", "order": "4902", "ms": 0.3}
{"level": "INFO", "event": "seat found", "order": "4902", "ms": 0.3}
{"level": "INFO", "event": "payment taken", "order": "4902", "ms": 45.5}
```

The store also counts its time. `usec_per_call` is the average of one command, in microseconds:

```text
$ docker compose exec store redis-cli info commandstats | grep cmdstat_set:
cmdstat_set:calls=460012,usec=194288,usec_per_call=0.42,...
```

The log counts in milliseconds, `ms`: 1,000 of them are one second. Redis counts in microseconds, `usec`: 1,000,000 of them are one second.

All these numbers are correct. Price, seat and payment need 46 ms together. Each clock starts when its program begins to work. The documentation of Redis says it too: the time of a command has no time for the talk with the client. So a wait before the work is in no number.

A request can wait at many places before the work starts:

| The line | Who stands in it |
|---|---|
| A pool of connections | A request that needs a free connection |
| The workers of a web server | A request, when all workers are busy |
| A message queue | A message, until a program takes it |
| A new try after a fault | The caller, during the pause between two tries |

A pool is a small number of open connections that a program uses again and again. A new connection for each write is slow, so most programs have a pool. The ticket service has a pool of four."""

S1 = """A trace has no file of its own. It is only the set of all spans with the same trace ID. This is one real span, the work of the payment service for order 4901:

| Field | Value | What it says |
|---|---|---|
| Name | `POST /payment/<order>` | The kind of work |
| Service | `payment` | Who measured it |
| Start and length | +5.4 ms, 30.1 ms | When, and how long |
| Trace ID | `95bc4b16cc61...` | The request |
| Parent | `77c64c515938...` | The span that called it |
| Kind | server | It answered a call |
| Attributes | `url.path`: `/payment/4901` | Facts about this one call |

The order number is not in the name, so you can compare all payments. Look at the field "Kind". One call between two services makes two spans: the caller measures a client span, and the other side measures a server span. The payment of order 4901 shows the difference:

| Span | Kind | Length |
|---|---|---|
| `ticket: POST` | client | 31.5 ms |
| `payment: POST /payment/<order>` | server | 30.1 ms |

The 1.4 ms between them are the way over the network and the start of the work. When this difference is large, the request waited between the two services.

So the numbers agree: one span for the order, two for each of the three calls, and one for the write to the store. The store itself makes no span. This is 1 + 3 x 2 + 1 = 8."""

S2 = """The standard W3C Trace Context says how the header looks. All tools that know it can work together:

```text
traceparent: 00-5f62b22d7a26c533e760eb64ed61601e-25a56420088f11a2-01
```

| Part | Length | What it is |
|---|---|---|
| `00` | 2 signs | The version of the format |
| `5f62b22d...601e` | 32 signs | The trace ID |
| `25a56420088f11a2` | 16 signs | The parent: the span that made this call |
| `01` | 2 signs | `01`: the caller keeps this trace. `00`: it does not |

The signs are 0 to 9 and a to f, in small letters. An ID with only zeros is not valid.

Two parts of OpenTelemetry do the work. In the caller, the library for requests writes the header. In the service that gets the call, the library for the web server reads it. When there is no header, or a wrong one, the service makes a new trace ID.

Three things to know:

- Do not trust a header from the internet. A stranger can write any number into it. At the first door of your system, you can delete the header or start a new trace.
- Never put personal data into such headers. They also go to services that are not yours.
- A message queue has no web headers. There, the number goes into the message, for example into its properties. Look if your library does this."""

S3 = """In `compose.yaml`, two things change for each service: the start command and some settings.

```yaml compose.yaml:4
""" + ticket + """
```

The settings that are the same for all four services stand at the top of the file:

```yaml compose.yaml:1
""" + SHARED + """
```

The names are a part of the standard, so they are the same in Java, Go or Node. Only the start is different in each language.

`opentelemetry-instrument` finds the libraries that your program uses, and it puts its own code around their functions. So each library needs its package: Flask, requests and Redis have one here. The command `opentelemetry-bootstrap -a requirements` prints the packages that fit your program.

It does not see all things:

- Your own functions make no spans. You can add them, as in the task of this page.
- A library that it does not know makes no spans. The same is true for a program that does not use the normal functions. The clean-up job is an example: it talks directly over its connection, so its 80,000 commands have no spans.
- You do not see the inside of the store, only the call to it.

A wrong setting is silent. We wrote `grpc` in place of `http/protobuf`, but the image has only the package for HTTP. The shop sold tickets as before, and Jaeger got no trace of the ticket service. The reason was only in the log: `Failed to auto initialize OpenTelemetry`. So test each new service with one request.

The Collector has its own file. This part takes personal data out:

```yaml collector.yaml:4
""" + PRIV + """
```

Look at your own spans for more such data. A name or an email in a web address also goes into `url.path` or `url.query`."""

S4 = """Read each waterfall in this order:

1. Look at the first row. Is the full time a problem?
2. Ignore each long bar that has other long bars inside it. It only waits for them.
3. Find the long bar with nothing inside it. In Jaeger, a black line in the bars shows the way of the time. It is the critical path.
4. Read the service of this bar. It is the one that waited or worked, not the one at the other end.
5. Compare with the other end: does it have a span or a number for the same call?

| What you see | What it means |
|---|---|
| Client span long, server span inside it also long | The time goes away in the other service |
| Client span long, server span short | The wait is between the two |
| Client span long, no server span | Look at the numbers of the other side. Here, the store has them |
| A gap between two bars | The service works or waits in its own code |

These are three traces from the lab: a good order, the slow one, and the same order after the repair.

| Row | Good | Slow | Repaired |
|---|---|---|---|
| `ticket POST /orders/<order>` | 37 ms | 7.9 s | 83 ms |
| `ticket GET` (price) | 1.9 ms | 7.7 ms | 5.7 ms |
| `price GET /price/<order>` | 0.5 ms | 1.6 ms | 0.9 ms |
| `ticket GET` (seat) | 1.7 ms | 7.1 ms | 10.2 ms |
| `seat GET /seat/<order>` | 0.5 ms | 1.2 ms | 0.8 ms |
| `ticket POST` (payment) | 31.5 ms | 50.5 ms | 59.8 ms |
| `payment POST /payment/<order>` | 30.1 ms | 45.2 ms | 50.7 ms |
| `ticket SET` | 0.3 ms | 7.8 s | 2.5 ms |

The slow order is the case "client span long, no server span". The bar `SET` had 7.8 seconds, and the store counts less than a microsecond for a write, on average. The code of the clean-up gives the reason:

```python cleanup.py:4
""" + LOOP + """
```

Each of the four workers takes a connection and gives it back only when all its carts are done. We tried two repairs, three runs each:

| Setting | How long the order needed |
|---|---|
| 4 workers, all carts in one piece | 4.9 s and 2.8 s (30,000 carts), 8.3 to 19.1 s (60,000 carts) |
| 4 workers, pieces of 100 carts | 3.2 s, 10.0 s and 3.2 s (30,000 carts) |
| 1 worker, all carts in one piece | 0.06 s, 0.05 s and 0.07 s (60,000 carts) |

Small pieces did not help. The worker gives its connection back, but it takes one again at once, before the ticket gets its turn. A pool is not a fair line. Only a free connection helps. The times change much from run to run, because the computer had other work."""

S5 = """The way of the number breaks at one program, and the rest of the trace is somewhere else. Look for these places:

| Where the number gets lost | What you see |
|---|---|
| A program with no OpenTelemetry in the middle | The trace ends there. The next service starts a new one |
| A proxy that takes unknown headers out | The same |
| A message queue | The program that reads the message has its own trace |
| Work in a new thread | Spans with no parent, each one in its own trace |

Then the second question: which traces do you keep? You can decide at two moments:

| | At the start (head) | At the end (tail) |
|---|---|---|
| Who decides | The first service | The Collector |
| What it knows | Only the trace ID | All spans of the trace |
| Keeps all slow traces? | No | Yes |
| What it costs | Almost nothing | Memory for all open traces |

The file `collector-few.yaml` decides at the end:

```yaml collector-few.yaml:9
""" + FEW + """
```

We sent 102 orders: 100 normal ones, one slow one, and one while the payment service was stopped. Jaeger got ten traces: the slow one, the one with the error, and 8 of the 100 others. In two more runs, SAMPLED of the 100 stayed. "10 percent" is an average, not an exact number.

`decision_wait` must be longer than your slowest request. If it is shorter, the Collector decides before the slow span is there. And with more than one Collector, all spans of one trace must go to the same one."""

S6 = """Take the smallest thing that answers your question:

| Your case | Use |
|---|---|
| One program and one database | A log line with the time of each call |
| "Is the shop slow today?" | A metric, as in [Rates and slow requests with PromQL](#d51) |
| "Where is the time of this request?" | A trace |
| "Why did this order fail?" | The logs of this order, as in [All logs in one place](#d55) |

The three work together. A metric gives the alarm, a trace shows the place, and a log tells the reason. For this, write the trace ID into each log line. OpenTelemetry can do it for programs that use the normal `logging` of Python.

What does it cost here? The Collector needs 47 MB of memory, and Jaeger needs 39 MB with some hundred traces. This Jaeger keeps all traces in memory: after a new start they are gone. For real work, it needs a database behind it.

The documentation of OpenTelemetry says when sampling helps: for example, when you have 1,000 or more traces each second. With a small shop, keep all of them."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Play the eight seconds", 10,
    ["Open the folder `labs/train-tickets/tracing`. Run the first three commands: start all parts, wait, buy a normal ticket. The first start downloads the images.",
     "Run the next three commands. They put old carts into the store, start the clean-up, and buy the ticket of Ivo.",
     "Run the last two commands. Add the times of price, seat and payment, and compare the sum with the time of the ticket service."],
    "The normal order answers at once, and the order 4902 waits. We had between 2 and 13 seconds on two computers, so your time is different. When your order is too fast, use 100000 carts. The three other services need about 50 ms together, and the store needs about 0.5 microseconds for a write.",
    "docker compose up -d --build\nsleep 10\ncurl -X POST localhost:8000/orders/4901\ndocker compose exec ticket python fill.py 40000\ncurl -X POST localhost:8000/clean-up\nsleep 1; curl -X POST localhost:8000/orders/4902\ndocker compose logs --no-log-prefix | grep '\"4902\"'\ndocker compose exec store redis-cli info commandstats | grep cmdstat_set:")
T1 = step("Read your first trace", 5,
    ["Run the command of the box. It buys one more normal ticket. Then wait 5 seconds.",
     "Open `http://localhost:16686`. Choose the service `ticket` at the left, and click \"Find Traces\".",
     "Click the newest trace. Count the rows, and compare the two rows of the payment.",
     "Click the row `payment`. Look for `url.path` in its attributes."],
    "The trace has 8 spans from 4 services. The row `ticket POST` is a little longer than the row `payment` inside it. The path is `/payment/4905`.",
    "curl -X POST localhost:8000/orders/4905")
T2 = step("Write the number yourself", 4,
    ["Run the first command. You are the caller now, and you choose the trace ID.",
     "Wait 5 seconds. Then open `http://localhost:16686/trace/4bf92f3577b34da6a3ce929d0e0e4736`.",
     "Run the last command. It sends an ID with only zeros. Then look for the newest trace of `ticket`."],
    "The first trace has your number and 8 spans. Jaeger calls it \"Incomplete\", because your curl made no span. The last order gets a new number, because an ID with only zeros is not valid.",
    "curl -H 'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' \\\n    -X POST localhost:8000/orders/4903\ncurl -H 'traceparent: 00-00000000000000000000000000000000-00f067aa0ba902b7-01' \\\n    -X POST localhost:8000/orders/4906")
T3 = step("Take the word away again", 5,
    ["Before you start: how many spans does an order have when the price service has no OpenTelemetry? Write your number down.",
     "In `compose.yaml`, find the line `command: opentelemetry-instrument python price.py`. Delete the word `opentelemetry-instrument`.",
     "Run the commands of the box. Wait 5 seconds, and open the newest trace of `ticket`.",
     "Put the word back, and run the first command again."],
    "The trace has 7 spans from 3 services. The row `ticket GET` for the price is still there, but nothing is inside it. The price service works as before.",
    "docker compose up -d price\nsleep 6\ncurl -X POST localhost:8000/orders/4908")
T4 = step("Repair the wait, and prove it", 6,
    ["In Jaeger, write `1s` into the field \"Min Duration\", and find the slow trace of order 4902. Open it, and find the long bar with nothing inside it.",
     "Run the commands of the box. The first one gives the clean-up only one worker.",
     "Find the newest trace, and compare its last bar with the slow one."],
    "The slow trace has the long bar `ticket SET`. After the repair, the order answers at once, also during the clean-up, and the bar `SET` has less than 10 milliseconds.",
    "WORKERS=1 docker compose up -d ticket\nsleep 6\ndocker compose exec ticket python fill.py 40000\ncurl -X POST localhost:8000/clean-up\nsleep 1; curl -X POST localhost:8000/orders/4902")
T5 = step("Break the trace, then keep only some", 8,
    ["Run the first three commands. The ticket service does not send the header now. In Jaeger, open the newest trace of `ticket`, and then the newest one of `payment`.",
     "Run the next two commands. They repair the header, start the Collector with the rules, and wait.",
     "Run the loop. It buys 100 normal tickets.",
     "Wait one minute. Then find all traces of `ticket` for the last 5 minutes, and count them."],
    "The order 4904 has one trace with 2 spans in `ticket`, and one more trace in each of the three other services. After the loop, about 10 of the 100 orders are in Jaeger.",
    "WITHOUT=requests docker compose up -d ticket\nsleep 6\ncurl -X POST localhost:8000/orders/4904\nCOLLECTOR=collector-few.yaml docker compose up -d\nsleep 6\nfor n in $(seq 5001 5100); do curl -s -o /dev/null -X POST localhost:8000/orders/$n; done")
T6 = step("Look at an order with an error", 5,
    ["Run the first command. It starts the normal Collector again.",
     "Run the next three commands. They stop the payment service and buy a ticket.",
     "Wait 5 seconds, and open the newest trace of `ticket`. Which bar has the red sign?",
     "Run the last command when you do not need the lab any more."],
    "The answer is `500`. The trace has 6 spans. The first row and the row `ticket POST` have the error, and the payment has no row. So the call failed before a program answered.",
    "docker compose up -d\nsleep 6\ndocker compose stop payment\ncurl -o /dev/null -w '%{http_code}\\n' -X POST localhost:8000/orders/5102\ndocker compose down")

FILM = "The film and the lesson diagram show this picture already. The part adds the real values, a table and exceptions."
SECTIONS = [
    {"h": "Eight seconds and no owner", "steps": [1, 4], "still": "3.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Four parts are fast, and the customer waits. Where is the time?",
     "next": "How can one picture show all parts of one order?",
     "refs": [{"title": "Redis: what the time of a command has in it", "url": "https://redis.io/docs/latest/commands/slowlog/", "kind": "docs"}]},
    {"h": "One number for one request", "steps": [5, 9], "still": "8.96", "body": S1, "try": T1, "no_figure": "The fields of a span have the same properties, so a table says it.",
     "q": "How can one picture show all parts of one order?",
     "next": "How does the next service learn the number?",
     "refs": [{"title": "OpenTelemetry: traces and spans", "url": OT + "concepts/signals/traces/", "kind": "docs"}]},
    {"h": "The number travels", "steps": [10, 10], "still": "10.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How does the next service learn the number?",
     "next": "Who writes the spans and the header, when the code of the shop does not change?",
     "refs": [{"title": "W3C: Trace Context", "url": "https://www.w3.org/TR/trace-context/", "kind": "docs"},
              {"title": "OpenTelemetry: context propagation", "url": OT + "concepts/context-propagation/", "kind": "docs"}]},
    {"h": "Trace a program without a change", "steps": [11, 14], "still": "14.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "Who writes the spans and the header, when the code of the shop does not change?",
     "next": "All parts run. Which bar tells where the time is?",
     "refs": [{"title": "OpenTelemetry: Python with no change of the code", "url": OT + "zero-code/python/", "kind": "docs"},
              {"title": "OpenTelemetry: the Collector", "url": OT + "collector/", "kind": "docs"}]},
    {"h": "Find the slow part", "steps": [15, 19], "still": "17.96", "body": S4, "figure": FALL, "try": T4,
     "q": "Which bar tells where the time is?",
     "next": "Can you trust each trace, and do you need all of them?",
     "refs": [{"title": "Jaeger 2.23: documentation", "url": "https://www.jaegertracing.io/docs/2.23/", "kind": "docs"}]},
    {"h": "Keep the right traces", "steps": [20, 21], "still": "20.96", "body": S5, "try": T5, "no_figure": "Two ways with the same questions are a table.",
     "q": "Can you trust each trace, and do you need all of them?",
     "next": "When is a trace the right tool, and when is a log enough?",
     "refs": [{"title": "OpenTelemetry: sampling", "url": OT + "concepts/sampling/", "kind": "docs"},
              {"title": "Collector: the tail sampling processor", "url": TAIL, "kind": "docs"}]},
    {"h": "When you need it", "steps": [22, 24], "still": "23.96", "body": S6, "try": T6, "no_figure": "Four cases with their answers are a table.",
     "q": "When is a trace the right tool, and when is a log enough?",
     "next": "The trace shows that a service waits. What must the caller do when the other side does not answer at all? The lesson [NEXT](#d58) goes on there.",
     "refs": [{"title": "OpenTelemetry: when to sample", "url": OT + "concepts/sampling/", "kind": "docs"}]},
]

L = {
    "id": "d57", "format": 2, "title": "Follow one request with OpenTelemetry", "minutes": 85, "film": "d57-concept", "terminal": {"dir": "tracing", "branch": ""},
    "lead": "Ivo waits eight seconds for his ticket, and his train leaves. Five programs work on it, and four teams say that their part is fast. All of them are right, because nobody measures the wait between the parts.",
    "goal": "By the end, you can start a service with OpenTelemetry and follow one order through four services. You can also find the bar where the time goes, and say which service waited.",
    "before": [
        {"id": "d55", "idea": "Each service writes one line of JSON for each event, with the order number in it."},
        {"id": "d21", "idea": "One file, `compose.yaml`, starts some containers together, and each one finds the others by name."},
        {"id": "d51", "idea": "An average hides the slow requests. A metric shows how many requests are slow, but not why."}],
    "warmup": {
        "q": "The ticket service writes an order to the store, and this call needs 7.8 seconds. The store says: on average, a write needs less than one microsecond. Who is wrong?",
        "options": ["The store, because its clock is not exact", "The ticket service, because it counts the network two times", "Both, because one of the numbers must be false", "Nobody, because the two clocks start at different times"],
        "answer": 3,
        "why": "The ticket service starts its clock when it wants to write. The store starts its clock when the command is there and its work begins. The wait between the two moments is only in the first number. The part \"Find the slow part\" shows what the ticket service waited for."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares a request with a parcel. One tracking number is on the label, and each depot scans the parcel when it comes in and when it goes out. So one page shows where the parcel waited. This picture stops at one place. A parcel is in one depot at a time, but a request can be in two services at the same time.",
    "in_your_world": "Look in the settings of your services for names that begin with `OTEL_`. If they are there, ask where the traces are, and open one slow request of today. In your cloud, the tool can have another name, but the waterfall looks the same. In a code review, look at each new call to another service: does the header go with it?",
    "mistake": "The usual mistake is to blame the name of the call. The bar says `SET` and `redis`, so somebody opens a ticket for the team of the store. But the first word of the row is `ticket`: this service measured the bar, and it waited in front of its own pool. Read the service first, then the name.",
    "compare": {
        "title": "Metric, log and trace",
        "head": ["Question", "Metric", "Log", "Trace"],
        "rows": [["What is it?", "A number over time", "A line for one event", "The way of one request"],
                 ["Is something wrong?", "Best tool", "Only if you search", "Only if you search"],
                 ["Where is the time?", "One number for each service", "You add the times yourself", "Best tool"],
                 ["Why did it happen?", "No answer", "Best tool", "Shows the place"],
                 ["What do you keep?", "All numbers", "All important lines", "The slow, the failed, and some others"]],
        "note": "Start with logs and metrics. Add traces when a request goes through more than one service."},
    "worked": {
        "title": "Be the ticket service for one order",
        "steps": [
            {"say": "Order 4902 comes in, with no header `traceparent`. So you make a new trace ID and start your first span. It has no parent.",
             "code": "trace  5f62b22d...601e\nspan   dd183322b684dc30   POST /orders/<order>   parent: none", "lang": "text"},
            {"say": "You need the price. You start a second span, and its parent is your first one. You write its number into the header of the call.",
             "code": "traceparent: 00-5f62b22d7a26c533e760eb64ed61601e-25a56420088f11a2-01", "lang": "text"},
            {"say": "The price service reads the header. Its span gets your trace ID, and its parent is `25a56420088f11a2`. You never see this span. It goes to the Collector."},
            {"say": "The answer comes, and you end your second span: 7.7 ms. You do the same for the seat and the payment."},
            {"say": "Now you want to write the order. You start the span `SET` and ask the pool for a connection. All four are taken, so you wait. Your span is open, and its clock runs."},
            {"say": "After 7.8 seconds, a connection is free. You send the command, the store answers, and you end the span. The wait is in your span, because you waited."}]},
    "lab": {
        "title": "Give the wait its own bar", "minutes": 25,
        "files": ["labs/train-tickets/tracing/ticket.py", "labs/train-tickets/tracing/cleanup.py", "labs/train-tickets/tracing/compose.yaml"],
        "run": "docker compose up -d --build ticket",
        "steps": ["The bar `SET` has the wait and the write in it. In this task, you separate them. Start the lab again with `docker compose up -d --build`.",
                  "In `ticket.py`, import `trace` from `opentelemetry`. Below the line with `app =`, make a tracer: `tracer = trace.get_tracer(\"ticket\")`.",
                  "In the function `buy`, replace the line with `store.set`. First take one connection with `line = store.client()`, inside a span with the name `wait for a connection`. Then write the order with `line.set`, and give the connection back.",
                  "Run the command above. Fill the store, start the clean-up, and buy the order 4902 one second later.",
                  "Open the newest trace. Read the length of the wait and the length of `SET`."],
        "hints": ["A span of your own is a `with` block: `with tracer.start_as_current_span(\"wait for a connection\"):`. The line with `store.client()` stands in this block.",
                  "The connection also needs a block, because it must go back to the pool at the end: `with line:`, and in it `line.set(f\"order:{order}\", json.dumps({**price, **seat}))`."],
        "done_when": "The trace has 9 spans. The bar `wait for a connection` has almost the full time, and `SET` is very short. In our run, it was 8,603 ms and 1.1 ms."},
    "drill": {
        "title": "Read four rows", "minutes": 5,
        "prompt": "Close this page. A trace has these four rows: `shop GET /basket` 3.1 s; inside it `shop GET` 3.0 s; inside this one `stock GET /stock` 0.02 s; and `shop SELECT` 0.05 s. Write down: which row do you look at, who waited, and what do you ask next? Then compare.",
        "answer": {"lang": "md", "src": "The row `shop GET` with 3.0 s. The first row is long only because this one is inside it.\n\nThe service `shop` waited. The service `stock` worked for 0.02 s, so it is not slow.\n\nThe wait is between the two. Ask: does `shop` have a free connection for this call, and does `stock` have a free worker to take it?"}},
    "recap": ["Each service starts its clock when its own work begins, so a wait before the work is in no log.",
              "A trace is all spans with the same trace ID. A span has a name, a start, a length and a parent.",
              "The header `traceparent` takes the trace ID to the next service.",
              "With `opentelemetry-instrument` in front of the command, a program makes spans, and its code stays the same.",
              "Look for the long bar with nothing inside it. It belongs to the service that waits.",
              "Keep all slow traces and all traces with an error, and only some of the others."],
    "quiz": [
        {"q": "The first row of a trace has 6 seconds. Inside it, one row has 5.9 seconds, and this row has nothing inside it. Which row do you look at?",
         "options": ["The first one, because it is the longest", "The one with 5.9 seconds", "Both, because both are slow", "The shortest one"],
         "answer": 1, "why": "The first row is long because it waits for the row inside it. The time goes away in the bar that has nothing inside it."},
        {"q": "The row says `ticket SET redis`, 7.8 seconds. Which sentence is certain?",
         "options": ["Redis needed 7.8 seconds for the write", "The network between them is broken", "The order was written two times", "The ticket service waited 7.8 seconds for this call"],
         "answer": 3, "why": "The ticket service measured the bar. It contains the wait for a connection, the way over the network and the work of the store. Only a second number tells you which part is long."},
        {"q": "After a change, the traces of the shop end at the payment service. Payment has its own traces with only its own spans. What is the first thing to check?",
         "options": ["Does the header `traceparent` go with the call to payment?", "Is the payment service slow?", "Does Jaeger have enough memory?", "Is the clock of the payment service correct?"],
         "answer": 0, "why": "Payment makes its own trace ID only when it gets no valid header. So the caller, or a proxy between them, did not send it."},
        {"q": "You keep 5 of 100 traces, and the first service decides at the start of each request. A customer had a slow order this morning. What do you find?",
         "options": ["Its trace, because slow traces always stay", "Only its slow span", "Probably nothing", "The trace, but with no times"],
         "answer": 2, "why": "At the start, nobody knows that the request gets slow. So it has the same chance as each other one: 5 of 100. To keep all slow traces, the Collector must decide at the end."},
        {"q": "A teammate searches the store of all logs for `payments` and gets zero lines. The log says \"Payment for order 4710 is done\". Why?", "from": "d55",
         "options": ["The line is too old", "The search compares full tokens, and no token has the s", "The log has no trace ID", "The search needs the number of the container"],
         "answer": 1, "why": "Elasticsearch cuts the text into tokens such as `payment`. A search for `payments` finds only the token with the s. Search for `payment`, or for the order number."}],
    "terms": [
        {"term": "Service", "plain": "A small program with one job. Other programs ask it over the network. In Kubernetes, a Service is a fixed name for Pods."},
        {"term": "Trace", "plain": "The way of one request through all programs, with the time of each step."},
        {"term": "Span", "plain": "One step in a trace: a name, a start, a length and a parent."},
        {"term": "Trace ID", "plain": "The random number that all spans of one request have."},
        {"term": "traceparent", "plain": "The header that takes the trace ID to the next service."},
        {"term": "OpenTelemetry", "plain": "An open standard with free tools. It makes traces, metrics and logs in the same form for all languages."},
        {"term": "Collector", "plain": "A program that takes the spans of all services, changes or drops some, and sends them on."},
        {"term": "Sampling", "plain": "Keep only a part of the traces, for example all slow ones and 10 percent of the others."}],
    "commands": [
        {"cmd": "docker compose up -d --build", "what": "Start the four services, the store, the Collector and Jaeger."},
        {"cmd": "opentelemetry-instrument python ticket.py", "what": "Start a Python program with spans. Its code stays the same."},
        {"cmd": "opentelemetry-bootstrap -a requirements", "what": "Print the packages of OpenTelemetry that fit your program."},
        {"cmd": "curl -X POST localhost:8000/orders/4901", "what": "Buy a ticket."},
        {"cmd": "curl -H 'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' -X POST localhost:8000/orders/4903", "what": "Buy a ticket with a trace ID that you choose."},
        {"cmd": "docker compose exec store redis-cli info commandstats", "what": "Ask the store how long its commands need."},
        {"cmd": "docker compose logs ticket", "what": "See why a service makes no spans."},
        {"cmd": "docker compose down", "what": "Stop all parts. The traces go away too."}],
    "explain_back": {
        "prompt": "A teammate says: \"The trace shows 7.8 seconds at Redis. We need a faster Redis.\" Explain what the bar says, and what you check before you buy something.",
        "answer": "The bar belongs to the ticket service, because this service measured it. It starts when the ticket service wants to write, and it ends when the answer is there. So the wait for a free connection is in it. I ask Redis for its own number: on average, less than a microsecond for a write. So a faster Redis changes nothing. I look at the pool of connections, and at who holds them. Here, a clean-up job took all four."},
    "interview": [
        {"q": "What is the difference between a trace and a span?",
         "a": "A span is one step with a name, a start, an end and a parent. A trace is all spans with the same trace ID, so it is the full way of one request. The parents make a tree of the spans, and a tool such as Jaeger draws it as a waterfall."},
        {"q": "How does the trace go from one service to the next?",
         "a": "With context propagation. The caller writes the trace ID and its own span ID into the header `traceparent`, in the form of W3C Trace Context. The next service reads it and uses the same trace ID. If one program does not send the header on, the trace breaks into parts."},
        {"q": "Why do you use a Collector and do not send the spans directly?",
         "a": "It is one place for all services. There I take out personal data, decide which traces to keep, and change the tool behind it with no change in the services. For a first test, the direct way is also good."},
        {"q": "Head sampling or tail sampling: when do you use which?",
         "a": "Head sampling decides at the start. It is cheap and simple, but it does not know if a request gets slow or fails. Tail sampling waits for the full trace, so it can keep all slow and failed ones. But it needs memory, and all spans of one trace must come to the same Collector."}],
    "deeper": {"minutes": 6, "body": """Why did small pieces not help? Look at one worker with `PIECE=100`. It gives its connection back after 100 carts. In the same moment, it asks for the next one. The ticket service also waits for a connection, but it sleeps and must wake up first. The worker is awake, so it often gets the connection again.

Such a wait has the name starvation: a program waits and waits, although the thing that it needs is free again and again. In our three runs with pieces, the order needed 3.2, 10.0 and 3.2 seconds.

These repairs work, because the ticket does not have to win a race:

- One worker. The clean-up can never take more than one of the four connections. This is our repair.
- A pool of its own for the clean-up. Then the two do not share a line at all.
- A time limit for the wait. The pool in `ticket.py` waits 60 seconds at most. With two seconds, Ivo gets an error quickly, and he can try again. This does not repair the cause, but the customer knows more.

Do not make the pool larger as the first repair. With 8 connections and 8 workers, the problem is the same."""},
    "sources": [
        {"title": "W3C: Trace Context", "url": "https://www.w3.org/TR/trace-context/"},
        {"title": "OpenTelemetry: traces and spans", "url": OT + "concepts/signals/traces/"},
        {"title": "OpenTelemetry: Python with no change of the code", "url": OT + "zero-code/python/"},
        {"title": "OpenTelemetry: the Collector", "url": OT + "collector/"},
        {"title": "OpenTelemetry: sampling", "url": OT + "concepts/sampling/"}],
}
course = {l["id"]: l["title"] for t in json.loads((ROOT / "content/course.json").read_text())["tracks"] for l in t["lessons"]}
SECTIONS[-1]["next"] = SECTIONS[-1]["next"].replace("NEXT", course["d58"])
SECTIONS[-1]["body"] = SECTIONS[-1]["body"].replace("Rates and slow requests with PromQL", course["d51"])
SECTIONS[5]["body"] = SECTIONS[5]["body"].replace("SAMPLED", "13 and 11")

try:
    L["stage"] = json.loads((ROOT / "content/stage/d57.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d57.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "tracing"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
