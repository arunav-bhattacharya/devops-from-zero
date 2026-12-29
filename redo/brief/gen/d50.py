"""Lesson d50, "How Prometheus collects numbers", one part for each chapter of the film. Run: python3 redo/brief/gen/d50.py

Each output comes from a run on the test Mac (Prometheus v3.16.0, node exporter v1.12.0, python:3.13-slim, redis:8.10.3). The commands
and the logs: redo/brief/runs/d50/ (film, boxes, crash). The film: videos/story/d50. The files of the reader: labs/bookshop-watch.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d50_fig import WAYS
LAB = ROOT.parent / "labs/bookshop-watch"
code = lambda name: (LAB / name).read_text().rstrip()
PROM = "https://prometheus.io/docs/"

S0 = """Before you add a label, multiply. The number of rows is the number of values of each label, all multiplied together. Prometheus calls one such row a **time series**.

This is the change that stopped the graphs. It is one word in the list of labels:

```python customer_metrics.py:2
RESPONSES = Counter("shop_responses_total", "Answers of the shop",
                    ["path", "code", "customer"])
```

| Labels of the metric | Values | Time series at most |
|---|---|---|
| `path`, `code` | 3 paths, 3 codes | 9 |
| `path`, `code`, `customer` in the test | and 3 customers | 27 |
| `path`, `code`, `customer` in the shop | and 30,000 customers | 270,000 |

These numbers are the upper limit. A time series comes only after its first answer, so three customers who only pay make three time series. This is why the test looked good: the growth comes with the customers, not with the code.

Then multiply again by the copies of the shop. Each copy shows its own page, and Prometheus keeps the time series of each copy separately.

The number of time series of a metric is its **cardinality**. The documentation of Prometheus gives two limits for it. Keep most metrics below 10. When a metric can have more than 100, look for another way."""

S1 = """The page `/metrics` is plain text. Each line without `#` is one number, and you can read it with `curl`:

```text
$ curl -s localhost:8000/metrics | grep shop_responses_total
# HELP shop_responses_total Answers of the shop
# TYPE shop_responses_total counter
shop_responses_total{code="201",path="/pay"} 2.0
```

`HELP` is a sentence for people. `TYPE` is the kind of the metric. The third line is the number with its name and its labels.

The shop does not write this text itself. The library `prometheus_client` does it. Your code makes the counter one time, adds one at each answer, and shows the page.

```python
RESPONSES = Counter("shop_responses_total", "Answers of the shop",
                    ["path", "code"])
...
RESPONSES.labels(path=path, code=str(answer.status_code)).inc()
...
return generate_latest(), 200, {"Content-Type": CONTENT_TYPE_LATEST}
```

The names follow four rules. A good name tells you what you count, with no look into the code:

| Rule | Example |
|---|---|
| The app comes first | `shop_...` |
| The unit is in the name, and it is a base unit | `_seconds`, not milliseconds; `_bytes`, not megabytes |
| A counter ends with `_total` | `shop_orders_total` |
| The value of a label is not in the name | `shop_responses_total{code="503"}`, not `shop_503_total` |

The library also shows numbers about the program itself, for example `process_resident_memory_bytes`, the memory that it uses."""

S2 = """Two files are enough: one says what Prometheus reads, and one starts it. This is the first one:

```yaml prometheus/prometheus.yml:3
""" + code("prometheus/prometheus.yml") + """
```

`scrape_interval` is the time between two visits. The lab uses 15 seconds, and with no setting it is one minute. A visit can take 10 seconds at most (`scrape_timeout`). After that, it counts as failed.

A `job` is a group of targets that do the same work. In Compose, the name of a service is also its address in the network, so the target is `shop:8000` and not `localhost:8000`. From inside the container, `localhost` is Prometheus itself.

The second file starts the two programs. It also mounts the file with the metrics into the shop, so you can test another file later:

```yaml compose.watch.yaml:11
""" + code("compose.watch.yaml") + """
```

For each visit, Prometheus writes the number `up`. It is 1 after a good visit and 0 after a failed one. The page `localhost:9090/targets` also shows the reason. Here are the most usual ones:

| Text on the page Targets | What it means |
|---|---|
| `connection refused` | The computer is there, but no program listens on this port |
| `no such host` | The name in the target is wrong, or the container is stopped |
| `context deadline exceeded` | The answer took more than 10 seconds |
| `server returned HTTP status 404` | The program is there, but it has no page `/metrics` |

A job that runs for 20 seconds and stops can be gone before the first visit. For this one case, there is the Pushgateway: the job leaves its result there, and Prometheus gets it. The documentation says: use it only for the result of such a job, not for a normal service."""

S3 = """A time series is a name, one set of labels, and many pairs of a time and a value. One pair is called a sample. Prometheus adds the labels `job` and `instance` from its own file, so the page of the shop does not have them.

The kind of the metric decides which question you can ask:

| Kind | Question | Do not |
|---|---|---|
| Counter | How fast does it grow? | Show the raw count: it falls to zero at each restart |
| Gauge | What is it now? | Calculate a rate of it |
| Histogram | How many were faster than 0.3 seconds? | Take an average only |

The shop has one of each kind: the counter `shop_orders_total`, the gauge `shop_requests_now` and the histogram `shop_response_seconds`.

A histogram writes three names. Each one begins with the name of the histogram. For one path of the shop, this makes 11 time series:

| End of the name | What it is |
|---|---|
| `_bucket` | 9 time series, one for each box. The label `le` is the limit (less than or equal), and `+Inf` counts all |
| `_sum` | 1 time series: all times added |
| `_count` | 1 time series: the number of answers |

Each box contains the smaller boxes. So the box 0.3 divided by the box `+Inf` is the share of the answers that took 0.3 seconds or less.

There is a fourth kind, the summary. It calculates values such as "99 percent are faster than" inside the program. You cannot add such values of two copies of the shop, so use a histogram for your own times. Prometheus also has native histograms, which need no fixed boxes and fewer time series.

The lesson [Questions to Prometheus with PromQL](#d51) asks all these questions."""

S4 = """Count before and after a change. Two questions are enough: how many time series does my app have, and which metric has the most?

On the test Mac, the shop had 26 time series after two pages were open. The first look at `/orders` made 12 more: one for the counter, and 11 for the histogram.

The question for this number is `count({__name__=~"shop_.*"})`. The braces choose the time series whose name begins with `shop_`: the dot stands for any letter, and the star repeats it. Then `count` counts them.

With the label for the customer, 1,000 customers made 1,000 time series for one metric. How many stop Prometheus? This depends on its memory. The test gave Prometheus only 64 MB, and sent 5,000 new customers in each step:

@@CRASH@@

`Exited (137)` means that Linux killed the program. The code is 128 plus 9, and 9 is the signal "kill". With the normal memory of 1 GB, the same 30,000 time series were no problem: Prometheus used about 120 MB.

The exact number changes from run to run. In another test, one of two runs lived with 40,000 customers. So do not remember the number 30,000. Remember that the number has no end when strangers can make new values. A larger server holds more, but customers, pages and copies multiply fast.

After the crash, a new start does not help. Prometheus keeps a log of the last hours on its disk (the write-ahead log) and reads it at the start. In the test, it was dead again in less than 40 seconds. You have three ways out: more memory, a rule that drops the metric, or an empty disk. The last one costs you the old numbers."""

S5 = """Ask two questions, and you have the name of the fault. The first one gives the metric, the second one the label:

```text
$ python3 ask.py 'topk(3, count by (__name__) ({__name__=~".+"}))'
shop_responses_total  30000
node_nfs_requests_total  99
node_cpu_seconds_total  96
```

`{__name__=~".+"}` means: each metric with a name, so all of them. `count by (__name__)` counts the time series for each name, and `topk(3, ...)` keeps the three largest. On a large Prometheus, this question is expensive. Then open the page `localhost:9090/tsdb-status` first. It has the same list, and also the labels with the most values.

Then repair it in this order:

1. Stop the growth now. You do not need a new version of the app. A rule in the job drops the metric at the door:

```yaml prometheus/prometheus.yml:5
  - job_name: shop
    metric_relabel_configs:
      - source_labels: [__name__]
        regex: shop_responses_total
        action: drop
```

Then run `docker compose restart prometheus`. A question can still show the old rows for five minutes, but no new ones come.

2. Take the label out of the code, and remove the rule.
3. Set a limit, so that the next bad label stops only its own app:

```yaml prometheus/prometheus.yml:2
  - job_name: shop
    sample_limit: 500
```

`sample_limit` counts the lines of one visit. Above the limit, Prometheus throws the full visit away, and `up` is 0. The reason on the page Targets is `sample limit exceeded`. So choose a limit with much room: the shop shows about 50 lines, and the limit is ten times that.

After the repair, the count of the metric is correct at the next visit. The memory comes back later, because Prometheus clears old time series only when it writes a block to the disk, usually every two hours.

And which value can be a label? The figure has the three questions."""

S6 = """For one small app, start with one check from outside. Use Prometheus when you ask "how was it before?" for many programs.

| Your case | Use |
|---|---|
| One small app | A service that asks for one page each minute, and the log |
| An app on a cloud platform | The graphs of the platform. Look if they are enough |
| Many containers or servers | Prometheus, with one job for each kind |
| "What did customer 17 do?" | The log |
| Exact amounts, such as an invoice | The database. Prometheus sees only the value at each visit |

How much disk do you need? The documentation gives 1 to 2 bytes for one sample, and Prometheus keeps the numbers for 15 days with no other setting. On the test Mac, the full lab has about 2,300 time series, and each one gets a sample every 15 seconds:

```text
15 days = 1,296,000 seconds
2,300 / 15      = 153 each second
153 x 1,296,000 = 199 million
199 million x 2 = 400 MB
```

Three things double this amount: two times the time series, two times the days, or visits that come two times as frequently.

One Prometheus also needs someone who watches it. A dead Prometheus sends no alarm. So let a check from outside ask for its page `/-/ready` each minute."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


BOTH = "export COMPOSE_FILE=compose.yaml:compose.watch.yaml"
TOP = "python3 ask.py 'topk(3, count by (__name__) ({__name__=~\".+\"}))'"
T0 = step("Find the one word", 3,
    ["Open the folder `labs/bookshop-watch` in the terminal.",
     "Run the first line of the box. It shows the differences between the good file and the bad one.",
     "Find the new label. Then answer: how many values can it have?",
     "Run the second line. It shows how the good file handles a wrong address."],
    "The line with `RESPONSES = Counter(...)` has one more word, `\"customer\"`, and nobody knows its last value. In the good file, each wrong address gets the one value `other`.",
    "diff shop_metrics.py customer_metrics.py\ngrep -n -A2 'def path_label' shop_metrics.py")
T1 = step("Read the page of the shop", 6,
    ["Run the first line of the box. It says that Compose uses two files. It is good for this terminal window.",
     "Run the second line. It starts the shop and its store Redis. The first start also builds the image.",
     "Pay two times. Then read the page, and find `HELP`, `TYPE` and the value.",
     "Run the last two lines. Open a wrong address, and look for its path in the labels."],
    "`paid: order 1` and `paid: order 2`, then one line with the value `2.0`. After the wrong address, a second line comes: `code=\"404\",path=\"other\"`.",
    BOTH + "\ndocker compose up -d --wait shop\ncurl -X POST localhost:8000/pay\ncurl -X POST localhost:8000/pay\n"
    "curl -s localhost:8000/metrics | grep shop_responses_total\ncurl -s -o /dev/null localhost:8000/wp-login.php\ncurl -s localhost:8000/metrics | grep '^shop_responses_total'")
T2 = step("Start Prometheus, and stop one target", 8,
    ["Run the first two lines of the box. Prometheus and the node exporter start, and the check says if the file is correct.",
     "Open `localhost:9090/targets` in the browser. Wait until all three rows are `UP`.",
     "Run the next three lines. They stop the node exporter, wait for the next visit, and ask for `up`.",
     "Look at the page Targets again, and read the reason.",
     "Run the last line. It starts the node exporter again."],
    "`SUCCESS`, then three rows: the job `node` has the value 0, and the two others have 1. The page Targets shows `DOWN` and `no such host`.",
    "docker compose up -d --wait\ndocker compose exec prometheus promtool check config /etc/prometheus/prometheus.yml\ndocker compose stop node-exporter\nsleep 20\npython3 ask.py 'up'\ndocker compose start node-exporter")
T3 = step("See the samples of one time series", 6,
    ["Run the first three lines of the box. They pay, open the front page, and wait for the next visit.",
     "Run the fourth line, and count the rows. Compare the labels.",
     "Run the fifth line. The `[1m]` asks for all samples of the last minute.",
     "Run the last line. It shows the boxes of the histogram for the payments. Find the smallest limit whose box has all of them."],
    "One row for each pair of path and code. With `[1m]`, each row has three or four times and values, 15 seconds apart. The box `+Inf` has the number of all payments.",
    "curl -X POST localhost:8000/pay\ncurl localhost:8000/\nsleep 20\npython3 ask.py 'shop_responses_total'\npython3 ask.py 'shop_responses_total{path=\"/pay\"}[1m]'\n"
    "python3 ask.py 'shop_response_seconds_bucket{path=\"/pay\"}'")
T4 = step("Add one path, then one thousand customers", 8,
    ["Run the first line of the box, and write the number down.",
     "Run the next three lines. They open the page `/orders` for the first time, wait, and count again.",
     "Run the next two lines. Now the shop uses the file with the label for the customer.",
     "Run the last three lines. One thousand customers pay, and you count only this metric."],
    "The second number is 12 more than the first one. The last number is 1000: one time series for each customer.",
    "python3 ask.py 'count({__name__=~\"shop_.*\"})'\ncurl localhost:8000/orders\nsleep 20\npython3 ask.py 'count({__name__=~\"shop_.*\"})'\nexport METRICS=./customer_metrics.py\n"
    "docker compose up -d --wait shop\npython3 customers.py 1 1000\nsleep 20\npython3 ask.py 'count(shop_responses_total)'")
T5 = step("Find it, limit it, take it out", 10,
    ["The bad label of part 5 is still in the shop. Run the first line of the box. It gives you the metric.",
     "Open `localhost:9090/tsdb-status`. Find the table with the label names, and read its first row.",
     "Open `prometheus/prometheus.yml` in your editor. Below `- job_name: shop`, add the line `    sample_limit: 500`, with four spaces in front.",
     "Run the lines from `docker compose restart prometheus` to the first `up`. The shop shows too many lines, so its visit fails.",
     "Run the last four lines. They take the bad label out of the shop, wait, and ask again."],
    "`shop_responses_total` has 1000 time series, and the label `customer` has 1000 values. With the limit, `up` of the shop is 0, and the two others are 1. After the repair, all three are 1.",
    TOP + "\ndocker compose restart prometheus\nsleep 25\npython3 ask.py 'up'\nunset METRICS\n"
    "docker compose up -d --wait shop\nsleep 20\npython3 ask.py 'up'")
T6 = step("How large is your Prometheus?", 4,
    ["Run the first line of the box. It is the number of time series in the memory.",
     "Run the second line. It is the memory that Prometheus uses, in bytes.",
     "Run the third line. It shows how many lines each target gives at one visit.",
     "Run the last line. It removes the containers and all numbers."],
    "Some thousand time series, about 100,000,000 bytes, and three rows. The lines of the node exporter depend on the computer: two tests gave 698 and 1,434. The shop gives fewer than 100.",
    "python3 ask.py 'prometheus_tsdb_head_series'\npython3 ask.py 'process_resident_memory_bytes{job=\"prometheus\"}'\npython3 ask.py 'scrape_samples_scraped'\ndocker compose down -v")

FILM = "The film and the lesson diagram show this picture already. The part adds a table, the complete files and the exact words."
doc = lambda t, u: {"title": t, "url": u, "kind": "docs"}
NAMING, INSTR = doc("Prometheus: metric and label naming", PROM + "practices/naming/"), doc("Prometheus: instrumentation", PROM + "practices/instrumentation/")
CONF, STORE = doc("Prometheus: configuration", PROM + "prometheus/latest/configuration/configuration/"), doc("Prometheus: storage", PROM + "prometheus/latest/storage/")
SECTIONS = [
    {"h": "The graphs that stopped", "steps": [1, 4], "still": "4.96", "body": S0, "try": T0, "no_figure": "Three cases with the same two numbers are a table.",
     "q": "How can one word stop all graphs?",
     "next": "Where do the numbers of the shop come from?",
     "refs": [NAMING, INSTR]},
    {"h": "One page with numbers", "steps": [5, 6], "still": "6.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "Where do the numbers of the shop come from?",
     "next": "The page knows only this moment. Who remembers the old values?",
     "refs": [doc("Prometheus: exposition formats", PROM + "instrumenting/exposition_formats/"), NAMING]},
    {"h": "Prometheus makes its round", "steps": [7, 11], "still": "10.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "Who remembers the old values?",
     "next": "In which form does Prometheus keep the values?",
     "refs": [CONF, doc("Prometheus: jobs and instances", PROM + "concepts/jobs_instances/"), doc("Prometheus: when to use the Pushgateway", PROM + "practices/pushing/")]},
    {"h": "What a time series is", "steps": [12, 14], "still": "12.96", "body": S3, "try": T3, "no_figure": "Three kinds with the same questions are a table, and the film shows the boxes.",
     "q": "In which form does Prometheus keep the values?",
     "next": "What does one more value in a label cost?",
     "refs": [doc("Prometheus: data model", PROM + "concepts/data_model/"), doc("Prometheus: metric types", PROM + "concepts/metric_types/")]},
    {"h": "What a label costs", "steps": [15, 17], "still": "17.96", "body": S4, "try": T4, "no_figure": "The steps of one test with the same numbers are a table.",
     "q": "What does one more value in a label cost?",
     "next": "How do you find the bad label, and what do you do first?",
     "refs": [STORE, INSTR]},
    {"h": "Find and remove the bad label", "steps": [18, 20], "still": "18.96", "body": S5, "figure": WAYS, "try": T5,
     "q": "How do you find the bad label, and what do you do first?",
     "next": "Does each app need Prometheus?",
     "refs": [CONF, NAMING]},
    {"h": "When you need it", "steps": [21, 24], "still": "21.96", "body": S6, "try": T6, "no_figure": "Five cases with one answer each are a table.",
     "q": "Does each app need Prometheus?",
     "next": "Prometheus has your counters now. But a raw counter falls to zero at each restart. How do you get orders for each minute from it? The lesson [Questions to Prometheus with PromQL](#d51) shows it.",
     "refs": [STORE]},
]

L = {
    "id": "d50", "format": 2, "title": "How Prometheus collects numbers", "minutes": 85, "film": "d50-concept", "terminal": {"dir": "bookshop-watch", "branch": ""},
    "lead": "The bookshop gets slow, and in the same minute all graphs stop. Leo needs them now. A colleague added one word to a measurement, and this word filled the memory of the program that watches the shop.",
    "goal": "By the end, you can read a page with metrics, let Prometheus collect it, and say what a time series is. You can also count what a label costs, find a bad one, and take it out.",
    "before": [
        {"id": "d04", "idea": "Each answer of a web server has a status: 200 is good, 404 is a wrong address, 503 is a failure."},
        {"id": "d21", "idea": "Docker Compose starts some containers together, and each one finds the others by name."},
        {"id": "d49", "idea": "An SLI is a number that you measure all the time, for example the share of good payments."}],
    "warmup": {
        "q": "A counter has two labels: `path` with 3 values, and `code` with 4 values. A colleague adds a third label, `customer`, and the shop has 10,000 customers. How many rows can this one counter have at most?",
        "options": ["10,007", "10,012", "40,000", "120,000"],
        "answer": 3,
        "why": "The values multiply: 3 x 4 x 10,000 = 120,000. Before the change, the limit was 12. With three copies of the shop, it is 360,000."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares Prometheus with a nurse in the night.\n\nThe page `/metrics` is the screen beside the bed: it shows only this moment. The nurse goes from bed to bed and writes each value into the chart, with its time. She also sees an empty bed, and nobody told her. This picture stops at one place. A nurse has a line for each patient, and this is right in a hospital. In Prometheus, a line for each customer is the fault.",
    "in_your_world": "You meet the page `/metrics` in many tools that you use already: Kubernetes, Argo CD, Traefik and Grafana all have one. You meet a time series behind each line of a Grafana dashboard. And you meet cardinality on the bill of a cloud service for metrics, because many of them count the active time series.",
    "mistake": "The usual mistake is the full address as a label, for example `/orders/1042`. Each order makes a new path, and each robot that tries wrong addresses makes more. Use the path as the code names it, `/orders/<id>`, and one value such as `other` for all wrong addresses.",
    "compare": {
        "title": "Metric or log?",
        "head": ["Question", "Metric", "Log"],
        "rows": [["What does it answer?", "How many, how fast, how full?", "What happened to this one?"],
                 ["What does one more request cost?", "Nothing: a number grows by one", "One more line"],
                 ["What does one more customer cost?", "Nothing, if the customer is no label", "Nothing"],
                 ["Good for an alarm?", "Yes, a question gets an answer fast", "Only with more tools"],
                 ["Where does customer 17 belong?", "Not here", "Here"]],
        "note": "You need the two together. The metric says that payments fail, and since when. The log says which ones, and why."},
    "worked": {
        "title": "Can the shop have a label for the country?",
        "steps": [
            {"say": "The head of the shop asks: \"How many payments come from each country?\" The shop sends books to 12 countries."},
            {"say": "First question: can you write down all values now? Yes, there are 12, and a new one comes about one time in a year."},
            {"say": "Now multiply. The counter `shop_responses_total` has 3 paths and 3 codes, so 9 time series at most. With the country, this is the result for one copy of the shop:",
             "code": "3 x 3 x 12 = 108 time series", "lang": "text"},
            {"say": "That is above the 100 of the documentation, so look for a smaller way. The question is only about payments, not about each page and each code. So make a new counter with one label.",
             "code": "PAID = Counter(\"shop_paid_total\", \"Paid orders\", [\"country\"])", "lang": "python"},
            {"say": "It has 12 time series for each copy, so 36 in all. The histogram does not get the label: there, each country costs 11 time series for each path."},
            {"say": "Last question: who gives the value? Take the country from the list of the shop, not from the text of the customer. For all others, write `other`."}]},
    "lab": {
        "title": "Stop a small Prometheus, and protect it", "minutes": 20,
        "files": ["labs/bookshop-watch/compose.watch.yaml", "labs/bookshop-watch/customer_metrics.py", "labs/bookshop-watch/customers.py", "labs/bookshop-watch/prometheus/prometheus.yml"],
        "run": BOTH + "\nexport METRICS=./customer_metrics.py PROM_MEMORY=64m\ndocker compose down -v\ndocker compose up -d --wait\npython3 customers.py 1 60000\nsleep 20\ndocker compose ps -a --format 'table {{.Service}}\\t{{.Status}}'",
        "steps": ["If the line `sample_limit: 500` is in `prometheus/prometheus.yml`, remove it. Then run the commands above. Wait until the last one is ready.",
                  "Find the code of the dead container. Then run `docker compose start prometheus`, wait 40 seconds, and look again.",
                  "Write one sentence: why does a new start not help?",
                  "Add the line `sample_limit: 500` again. Run the commands above one more time, all of them.",
                  "Ask for `up`. Then run `unset METRICS PROM_MEMORY` and `docker compose down -v`."],
        "hints": ["The code is in the column of the status: `Exited (137)`. 137 is 128 plus the signal 9.",
                  "At its start, Prometheus reads the time series of the last hours from its disk, so the memory is full again.",
                  "If Prometheus lives in the first test, send more customers: `python3 customers.py 60001 90000`. The exact number changes from run to run.",
                  "If Prometheus lives after the new start, ask for `up`. The shop can have 0 there: its page is now so long that a visit takes more than 10 seconds and fails. Then no new rows come."],
        "done_when": "With no limit, Prometheus is `Exited (137)`, and in most runs again after the new start. With the limit, it is `Up` after 60,000 customers, and only the shop has `up` 0."},
    "drill": {
        "title": "Read one line, and count", "minutes": 4,
        "prompt": "Close this page. Look at this line: `shop_response_seconds_bucket{le=\"0.3\",path=\"/pay\"} 1940.0`. Write down: the name, the labels, the value, the kind of the metric, and what the line says in one sentence. The histogram has 8 limits and the shop has 3 paths: how many time series is that?",
        "answer": {"lang": "md", "src": "1. The name is shop_response_seconds_bucket. The labels are le and path. The value is 1940.\n2. The kind is a histogram, and this is one of its boxes.\n3. Since the start of the shop, 1,940 payments took 0.3 seconds or less.\n4. 8 limits and +Inf are 9 boxes. With the sum and the count, each path has 11, so 3 paths have 33."}},
    "recap": ["The page `/metrics` shows numbers with names, and it knows only this moment.",
              "Prometheus comes to each target, every 15 seconds in the lab, and keeps each value with its time. When nobody answers, `up` is 0.",
              "A time series is one name with one set of labels. Another value in a label makes another time series.",
              "A counter only goes up, a gauge goes up and down, and a histogram counts times in boxes.",
              "A label gets a few fixed values. A customer, an email or an order belongs in the log.",
              "`topk` with `count by (__name__)` finds the largest metric, and `sample_limit` protects all others."],
    "quiz": [
        {"q": "The program `mail` crashes at 14:00. Prometheus visits it every 15 seconds. How does Prometheus know about the crash?",
         "options": ["Its next visit fails, and it writes `up` 0", "`mail` sends a last message before it stops", "Docker calls Prometheus", "It does not know it: the graph goes on with the last value"], "answer": 0,
         "why": "Prometheus starts each visit itself. When nobody answers, it writes a zero for this target. A dead program cannot send a message."},
        {"q": "A histogram has the label `path` and 8 limits, so 11 time series for each path. The app has 4 paths. Somebody adds the label `method` with 3 values. How many time series can it have at most?",
         "options": ["47", "56", "132", "1,331"], "answer": 2,
         "why": "11 x 4 x 3 = 132. All labels multiply, also `le`, the label of the boxes."},
        {"q": "Which label is right for the counter of the answers?",
         "options": ["`email`, because then you find a customer fast", "`status`, with values such as 200, 404 and 503", "`order`, because each order is important", "`time`, with the minute of the answer"], "answer": 1,
         "why": "A status has a few fixed values. An email, an order or a minute gets a new value all the time, so the number of time series has no end. Prometheus writes the time itself."},
        {"q": "Prometheus is `Exited (137)`. You start it again with the same memory, and less than 40 seconds later it is dead again. What is the most probable reason?",
         "options": ["Port 9090 is in use", "The file prometheus.yml has a fault", "The image is damaged", "It reads the time series of the last hours from the disk, and the memory is full again"], "answer": 3,
         "why": "137 means killed, here because of the memory. The write-ahead log is still on the disk, and Prometheus reads it at the start. A wrong file or a used port gives an error text and another code."},
        {"q": "In Compose, the target in `prometheus.yml` is `shop:8000`. Why is `localhost:8000` wrong?", "from": "d21",
         "options": ["Prometheus accepts only names with a colon", "Port 8000 is closed for browsers", "Inside its container, `localhost` is Prometheus itself, not the shop", "`localhost` works only with https"], "answer": 2,
         "why": "Each container has its own `localhost`. Compose gives each service a name in the network, and this name leads to the container of the shop."}],
    "terms": [
        {"term": "Metric", "plain": "A number with a name, for example `shop_orders_total`."},
        {"term": "Label", "plain": "A name and a value in the braces, for example `code=\"503\"`. It says to which part the number belongs."},
        {"term": "Target", "plain": "One page with numbers that Prometheus visits."},
        {"term": "Scrape", "plain": "One visit of Prometheus to a target."},
        {"term": "Exporter", "plain": "A small helper that shows numbers for a program with no such page, for example for Linux."},
        {"term": "Time series", "plain": "One name with one set of labels, and all its values with their times."},
        {"term": "Histogram", "plain": "A metric that counts times or sizes in boxes with fixed limits."},
        {"term": "Cardinality", "plain": "The number of time series that a metric has. The values of all labels multiply."}],
    "commands": [
        {"cmd": "curl -s localhost:8000/metrics | grep '^shop_'", "what": "Read the numbers of the shop, without the comments."},
        {"cmd": "docker compose exec prometheus promtool check config /etc/prometheus/prometheus.yml", "what": "Check the file before you start Prometheus again."},
        {"cmd": "python3 ask.py 'up'", "what": "Show which targets answered at the last visit."},
        {"cmd": "python3 ask.py 'shop_responses_total[1m]'", "what": "Show the values of the last minute with their times."},
        {"cmd": "python3 ask.py 'topk(5, count by (__name__) ({__name__=~\".+\"}))'", "what": "Show the five metrics with the most time series."},
        {"cmd": "curl -s localhost:9090/api/v1/query --data-urlencode 'query=up'", "what": "Ask with curl, with no script. The answer is JSON."}],
    "explain_back": {
        "prompt": "A colleague wants a label with the email of the customer, \"because it is only one word\". Explain in four sentences why this is a bad idea, and what is better.",
        "answer": "Each new email makes a new time series, and Prometheus keeps all of them in its memory. In the test we have three customers, so we see no problem, but the shop has thousands. Then Prometheus uses all its memory and is killed, and we lose the graphs of all apps, not only of ours. Write the email or the number of the customer into the log line of the payment, and give the metric only the path and the status."},
    "interview": [
        {"q": "Why does Prometheus get the numbers, and the apps do not send them?",
         "a": "Prometheus has the list of the targets, so it knows when one does not answer, and writes `up` 0. I can read the same page with curl when I look for a fault. And the app does not wait for the monitoring: when Prometheus is dead, the app works as before. For short jobs, which are gone before a visit, there is the Pushgateway."},
        {"q": "What is cardinality, and why is it important?",
         "a": "It is the number of time series, so all values of all labels multiplied. Prometheus keeps the active ones in memory. A label with no fixed list of values, such as a customer number, makes this number grow with no end, until Prometheus is killed. I keep labels to a few fixed values, and set `sample_limit` for each job."},
        {"q": "Prometheus has no memory left. What do you do?",
         "a": "First I give it more memory, because it reads its last hours again at the start. Then I ask for the metrics with the most time series, or open the page TSDB status, and find the label. I drop the metric with a rule in the job, so the growth stops at once. After that, the team takes the label out of the code, and I add a limit."},
        {"q": "When do you use a counter, a gauge or a histogram?",
         "a": "A counter for things that happen, such as requests: I look at how fast it grows. A gauge for a level, such as requests that wait or memory: I read it as it is. A histogram for times and sizes, because an average hides the slow ones."}],
    "deeper": {"minutes": 6, "body": """A label can have few values at each moment, and still make many time series. This is called churn.

Think of the shop on Kubernetes. Each new version starts new copies, and each copy has a new address. The address is in the label `instance`, so all time series of the shop come a second time under a new name. With 10 copies and 50 lines, one release makes 500 new time series. With 20 releases in a day, it is 10,000, although only 500 of them are alive at each moment.

The old ones do not leave the memory at once. Prometheus keeps the newest two or three hours in the memory, in the head. About every two hours, it writes a block to the disk and clears the time series that got no new value. So a time series that lived for one minute can cost memory for hours.

You can see it in two numbers of Prometheus itself:

| Question | What it shows |
|---|---|
| `prometheus_tsdb_head_series` | All time series in the memory, also the ones that ended |
| `sum(scrape_samples_scraped)` | The lines of the last visit, so only the ones that live |

In the test, the first number stayed at about 32,000 directly after the repair, while the shop showed only some lines again. If the first number is much larger than the second one all the time, look for churn.

`sample_limit` does not see this, because it counts only the lines of one visit. Each visit is small, and only the sum over hours is large. So also make an alarm for `prometheus_tsdb_head_series`: ring when it is two times as large as one day before."""},
    "sources": [
        {"title": "Prometheus: overview", "url": PROM + "introduction/overview/"},
        {"title": "Prometheus: metric and label naming", "url": PROM + "practices/naming/"},
        {"title": "Prometheus: instrumentation", "url": PROM + "practices/instrumentation/"},
        {"title": "Prometheus: configuration", "url": PROM + "prometheus/latest/configuration/configuration/"},
        {"title": "Prometheus: storage", "url": PROM + "prometheus/latest/storage/"}],
}
CRASH = """| Customers | Time series, all targets | Prometheus with 64 MB |
|---|---|---|
| none | about 2,200 | runs |
| 5,000 | about 7,200 | runs |
| 20,000 | about 22,300 | runs |
| 25,000 | about 27,300 | runs |
| 30,000 | no answer | `Exited (137)`, in three of three runs |"""
for s in L["sections"]:
    s["body"] = s["body"].replace("@@CRASH@@", CRASH)

try:
    L["stage"] = json.loads((ROOT / "content/stage/d50.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d50.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (2, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-watch"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
