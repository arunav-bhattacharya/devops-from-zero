"""Lesson d51, "Questions to Prometheus with PromQL", one part for each chapter of the film. Run: python3 redo/brief/gen/d51.py

Each output comes from a run on the test Mac (Prometheus v3.16.0, python:3.13-slim, redis:8.10.3): the function out() copies it from
redo/brief/runs/d51/film.log or extra.log, so the page and the log are always equal. The film: videos/story/d51. The files: labs/bookshop-watch.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d51_fig import LAYERS
from d51_story import VALUES as V
LAB = ROOT.parent / "labs/bookshop-watch"
code = lambda name: (LAB / name).read_text().rstrip()
PROM = "https://prometheus.io/docs/"


def out(cmd, n=1, log="film", only=None):
    """The n-th time that this command stands in the log, with its output. only: keep the lines with this text."""
    t, at = (ROOT / f"brief/runs/d51/{log}.log").read_text().split("\n"), 0
    for i, l in enumerate(t):
        if l == "$ " + cmd:
            at += 1
            if at == n:
                j = i + 1
                while j < len(t) and not t[j].startswith(("$ ", "## ", "# ")): j += 1
                o = [x.rstrip() for x in t[i + 1:j] if x.strip() and (only is None or only in x)]
                return "\n".join([l] + o)
    raise SystemExit(f"not in {log}.log ({n}): {cmd}")


ask = lambda q, n=1, **k: out(f"python3 ask.py '{q}'", n, **k)
SAME = '{instance="shop:8000", job="shop"}'


def term(*a):
    """A terminal of the page. On a phone, the value at the end of a long row is out of the picture, so "..." stands for the part that is equal in all rows."""
    t = "\n".join(a)
    t = t if "shop2:8000" in t else t.replace(SAME, "{...}")
    t = t.replace('", job="shop"}  1.', '", ...}  1.')
    t = re.sub(r"(shop\d?:8000\", \.\.\.}  1\.\d\d\d)\d+", r"\1...", t)
    t = re.sub(r"(?m)^shop_responses_total(\{code=)", r"...\1", t)
    t = re.sub(r"(?m)^job:[\w:]+(\{job=)", r"...\1", t)
    return "```text\n" + t + "\n```"
ERR = 'sum(rate(shop_responses_total{code=~"5.."}[5m])) / sum(rate(shop_responses_total[5m]))'
ERR0 = '(sum(rate(shop_responses_total{code=~"5.."}[5m])) or vector(0)) / sum(rate(shop_responses_total[5m]))'
P95 = "histogram_quantile(0.95, sum by (le) (rate(shop_response_seconds_bucket[5m])))"

S0 = """Look at the name before you believe a graph. A name that ends with `_total` is a counter, and its raw value says only how many since the last start.

These are the two answers of the lab, one before and one after a restart. The customers did not stop:

""" + term(ask("shop_orders_total"), "$ docker compose restart shop", ask("shop_orders_total", 2)) + """

The points in the braces stand for the labels `instance` and `job`. The counter has 2,344 orders before the restart, and 70 after it. The number is correct both times. The question is wrong. A raw counter also misleads you in other ways:

| What you see | What you can think | What is true |
|---|---|---|
| The line falls from 90,000 to almost zero | The orders stopped | The program started again |
| The line goes up all the time | The shop sells more and more | The program still runs |
| The line is flat | The shop is stable | Nobody orders |
| Copy 1 has 9,000, copy 2 has 200 | Copy 2 is broken | Copy 2 started later |

The third line is the dangerous one. A shop with no orders has a calm, flat line, high on the graph.

So the rule is short: **put `rate()` around each counter before a person sees it.** The next parts build this query step by step."""

S1 = """Write the name of a metric, and you have a query. The answer has one row for each time series, with its newest value. The language is PromQL, the Prometheus Query Language.

You can ask in three places:

| Place | When |
|---|---|
| `python3 ask.py '...'` | In the terminal. The lab uses it |
| `localhost:9090/query` | The page of Prometheus. The tab Table shows rows, the tab Graph draws a line |
| A dashboard such as Grafana | For graphs that stay |

The language is the same in all three. In the terminal, put the query into single quotes. Then the shell does not touch the double quotes and the braces inside.

Labels in braces choose the rows. Four signs are enough:

| Sign | Example | It keeps |
|---|---|---|
| `=` | `{path="/pay"}` | Exactly this value |
| `!=` | `{path!="/"}` | All other values. Type `!`, then `=` |
| `=~` | `{code=~"5.."}` | Values that fit a pattern: 500, 502, 503 |
| `!~` | `{path!~"/|/orders"}` | Values that do not fit the pattern |

The pattern must fit the full value. `{path=~"/pa"}` finds nothing, and `{path=~"/pa.*"}` finds `/pay`. Two labels with a comma between them must both be true.

""" + term(ask("shop_responses_total").replace('instance="shop:8000", job="shop"', "..."), ask('shop_responses_total{code=~"5.."}')) + """

The points stand for the name of the metric, and for `instance` and `job`. They are the same in both rows.

`no rows` is not an error, and it is not zero. It means: no time series fits the name and the labels. A wrong letter in the name gives the same answer. So when you get `no rows`, first ask only for the name, with no labels.

Prometheus does not look for a value at exactly this second. It takes the newest one of the last five minutes. A target that does not answer loses its rows at the next visit."""

S2 = """Put the window behind the name, and `rate()` around it. The answer is the growth for each second.

""" + term(ask("shop_orders_total[1m]"), ask("rate(shop_orders_total[5m])"), ask("rate(shop_orders_total[5m]) * 60")) + """

`rate()` always answers for one second, also with a window of five minutes. Multiply by 60 for a minute. The script of the lab sends 5 payments each second, so you can check the result.

Three functions look almost the same:

| Function | It answers | Use it for |
|---|---|---|
| `rate(x[5m])` | The growth for each second | Graphs, alarms and rules |
| `increase(x[5m])` | The growth in the full window | A number for a person: orders in the last hour |
| `irate(x[5m])` | The growth between the last two values | A detailed graph of a fast change. Not for alarms |

`increase()` is `rate()` multiplied by the length of the window. It is an estimate too, so it can give @@INC@@ orders for one minute. Prometheus has values only at its visits, and it calculates to the two ends of the window.

How long must the window be? Take four times `scrape_interval` or more. The lab has a visit every 15 seconds, so one minute is the smallest good window. With `[10s]`, the answer is `no rows`, and no error comes.

And after a restart? When a value is smaller than the one before it, `rate()` takes this as a new start from zero:

""" + term(ask("shop_orders_total", 4), ask("rate(shop_orders_total[5m]) * 60", 2), ask("resets(shop_orders_total[5m])")) + """

The answer is a little under 300. Orders between the last visit and the stop are lost, and the shop was away during its new start. `resets()` counts the restarts in the window."""

S3 = """Take the rate of each time series first, then add them. The word `by` names the labels that stay.

""" + term(ask("rate(shop_orders_total[5m])", 2), ask("sum by (path) (rate(shop_responses_total[5m]))")) + """

With no `by`, one row stays. `sum without (instance)` is the opposite: it removes only this label, and keeps all others. In the same way, `max`, `min`, `avg` and `count` make one row from many.

Prometheus does not accept `rate(sum(x)[5m])`. But it accepts a longer form with a colon, `[5m:]`, and there the wrong order is possible. This is one test with three copies, after a restart of only one:

""" + term(ask("sum(rate(shop_orders_total[5m])) * 60", log="extra"), ask("rate(sum(shop_orders_total)[5m:]) * 60", log="extra")) + """

The second number is almost two times the true one. No customer sent these orders. The copies ran for only seven minutes before the test. The older the counters are, the higher the peak is.

The error share is a division of two sums. The labels on both sides must be equal, so make one number of each side first:

""" + term(ask(ERR), ask(ERR0)) + """

With no error at all, the first form gives `no rows`. The words `or vector(0)` give a zero in this case. Put them only around the errors. The lower side must stay as it is: when the shop itself sends nothing, an empty graph is the true answer.

A last trap: do not compare the raw counters, such as all errors divided by all answers since the start. One bad hour is almost lost in a number that contains six weeks."""

S4 = """Ask the histogram for p95, and you know the time that 95 of 100 requests do not exceed. The query has three layers: the speed of each box, the sum of all copies, and the function.

""" + term(ask('sum by (le) (rate(shop_response_seconds_bucket{path="/pay"}[5m]))'), ask(P95)) + """

The label `le` means less than or equal. It is the limit of a box in seconds, and `+Inf` has all requests. `histogram_quantile` needs this label. Without it, the answer is `no rows`.

The box that contains number 95 is known, but the place in the box is not. Prometheus acts as if the requests lie evenly in it. So the answer is only as exact as the box is narrow. The test with the frozen store shows it:

| | Before | Store frozen for 2 minutes |
|---|---|---|
| Orders for each minute | about 300 | about @@ORD2@@ |
| Error share | 0 | @@ERR2D@@ |
| p95 | @@P95S@@ s | @@P952@@ s |

Each frozen payment waited 1 second, because this is the time limit of the shop. This is a little more than the box `1.0`, so the next box counts it, and that one ends at 2.5. The estimate is @@P952@@ seconds.

So put a limit exactly at the number that you promise. The promise of a shop can be "95 percent of the payments in 0.3 seconds". Then you do not need an estimate, because the box counts it:

""" + term(ask('sum(rate(shop_response_seconds_bucket{le="0.3"}[5m])) / sum(rate(shop_response_seconds_count[5m]))', log="extra")) + """

And never look at p95 alone. In another test, the store did not freeze: it was stopped. Then each payment failed fast. The error share was @@STOPERR@@, but p95 was only @@STOPP95@@ seconds. A fast failure makes the shop look fast."""

S5 = """Write a query as a rule when two people or two programs need the same answer. This is the complete file:

```yaml prometheus/rules/shop.yml:7
""" + code("prometheus/rules/shop.yml") + """
```

`record` is the new name, and `expr` is the query. A `|` permits more than one line. The second rule has another form of `or vector(0)`: zero times all answers. The result has the label `job` on both sides, and `vector(0)` has no label.

The names follow the documentation, with a colon between three pieces:

| Piece | In `job:shop_orders:rate5m` | It says |
|---|---|---|
| Level | `job` | Which labels stay |
| Metric | `shop_orders` | The name, with no `_total` after a rate |
| Operation | `rate5m` | What the rule did |

A rule keeps the number for each second. The graph multiplies by 60. So each rule has the same unit, and nobody has to guess.

Prometheus reads the file only when its own file names it. These two lines go to the end of `prometheus/query.yml`:

```yaml prometheus/query.yml
rule_files:
  - rules/*.yml
```

Check the form before the restart, and ask for the new name after it:

""" + term("$ docker compose exec prometheus promtool check rules \\\n  /etc/prometheus/rules/shop.yml", *out("docker compose exec prometheus promtool check rules /etc/prometheus/rules/shop.yml").split("\n")[1:],
           ask("job:shop_orders:rate5m * 60"), ask("job:shop_errors_per_response:ratio_rate5m"), ask("job:shop_response_seconds:p95_5m")) + """

In the last two answers, the points stand for the new name. `promtool` looks only at the form. A wrong name of a metric is good for it, and the rule then gives no rows. So ask one time for each new name.

A rule costs something too. Its answer is a new time series, and Prometheus runs the query every 15 seconds, also when nobody looks. Use `sum` in a rule, so that few rows stay."""

S6 = """Choose the source of the number by its question. PromQL is good for a speed, a share and a change over time.

| Your question | Use |
|---|---|
| How many orders in the last minutes, and is it less than before? | `rate()` or `increase()` |
| How many orders did the shop have on Friday, exactly? | The database of the shop |
| How many requests wait now? | The gauge, with only its name: `shop_requests_now` |
| What happened to the order of Bruno? | The log |
| Is the shop there at all? | `up`, or a check from outside |

Why not count the orders with Prometheus? It sees the counter only at its visits. The orders between the last visit and a crash are in no value, and `increase()` calculates to the ends of the window. For a graph, this is good enough. For money, it is not.

Before you give a graph to other people, read it with these three questions:

1. Does the title have a unit? "Orders for each minute" is clear, and "Orders" is not.
2. What does the line do at a restart? Restart one copy in a test, and look.
3. What does an empty graph mean? Write it below the graph, or make a zero with `or vector(0)`.

Three queries are a good start for each service: how many requests, how many fail, how slow. The words for this are rate, errors and duration, in short RED."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


FILES = "export COMPOSE_FILE=compose.yaml:compose.watch.yaml:compose.query.yaml"
a = lambda q: f"python3 ask.py '{q}'"
T0 = step("Make the line fall", 6,
    ["Open the folder `labs/bookshop-watch` in the terminal.",
     "Run the first two lines of the box. The shop, Prometheus and the customers start. The first start also builds the image.",
     "Wait two minutes, and ask for the counter.",
     "Run the last three lines. They restart the shop, wait for the next visit, and ask again."],
    "First a number of some hundred orders, then a much smaller one. The customers of the script order all the time.",
    FILES + "\ndocker compose up -d --wait\nsleep 120\n" + a("shop_orders_total") + "\ndocker compose restart shop\nsleep 25\n" + a("shop_orders_total"))
T1 = step("Choose rows with labels", 6,
    ["Run the first two lines of the box. They open two pages of the shop, so more rows come.",
     "Run the next two lines. The first one waits 20 seconds. Count the rows of the second one.",
     "Before you run each of the last four lines, say which rows come back.",
     "Open `localhost:9090/query` in the browser. Type `shop_orders_total`, press Execute, and look at the tab Graph."],
    "Three rows at first: `/`, `/orders` and `/pay`. Then one row, two rows, one row, and `no rows`. The graph in the browser has the fall of the restart.",
    "curl localhost:8000/\ncurl localhost:8000/orders\nsleep 20\n" + "\n".join(map(a, ["shop_responses_total", 'shop_responses_total{path="/pay"}', 'shop_responses_total{path!="/pay"}', 'shop_responses_total{path=~"/pa.*"}', 'shop_responses_total{path=~"/pa"}'])))
T2 = step("Make a speed of the counter", 6,
    ["Run the first two lines of the box. Subtract the first value from the last one, and divide by the seconds between them.",
     "Run the next line. Compare it with your result.",
     "Run the line with `* 60`. It gives the orders for each minute.",
     "Run the last line, and say why it has no rows."],
    "Four values, about 75 apart. Your result and `rate()` are near 5, and the third line is near 300. The window of 10 seconds has one value at most, so the answer is `no rows`.",
    "sleep 60\n" + "\n".join(map(a, ["shop_orders_total[1m]", "rate(shop_orders_total[1m])", "rate(shop_orders_total[1m]) * 60", "rate(shop_orders_total[10s])"])))
T3 = step("Three copies, one answer", 8,
    ["Run the first three lines of the box. They start two more copies, and wait two minutes.",
     "Run the next two lines. Compare three rows with one row.",
     "Run the line with the division. It is the error share, and it has no rows.",
     "Run the last line. The words `or vector(0)` make a zero."],
    "Three rows between 1.4 and 1.9, then one row near 5. Then `no rows`, and at the end `0`.",
    "export COMPOSE_PROFILES=three\ndocker compose up -d --wait\nsleep 120\n" + "\n".join(map(a, ["rate(shop_orders_total[1m])", "sum(rate(shop_orders_total[1m]))", ERR.replace("5m", "1m"), ERR0.replace("5m", "1m")])))
T4 = step("Freeze the store, and look at three answers", 8,
    ["Run the first line of the box. It is p95 of a healthy shop.",
     "Run the next two lines. They freeze Redis, and wait 90 seconds.",
     "Run the three queries: orders for each minute, error share, p95.",
     "Run the last line. The store runs again."],
    "p95 is less than 0.1 seconds at first. Then the orders are 0, the error share is 1, and p95 is near 2.4 seconds. The window is only one minute, so no good payment is in it.",
    a(P95.replace("5m", "1m")) + "\ndocker compose pause redis\nsleep 90\n" + "\n".join(map(a, ["sum(rate(shop_orders_total[1m])) * 60", ERR.replace("5m", "1m"), P95.replace("5m", "1m")])) + "\ndocker compose unpause redis")
T5 = step("Load three rules", 8,
    ["Open `prometheus/rules/shop.yml`, and read the three queries.",
     "Run the first line of the box. It checks the form of the file.",
     "Open `prometheus/query.yml`. Add two lines at the end: `rule_files:` and `  - rules/*.yml`, the second one with two spaces in front.",
     "Run the next two lines. Prometheus starts again and runs the rules.",
     "Run the last three lines. They ask for the three new names."],
    "`SUCCESS: 3 rules found`, then three rows with the label `job=\"shop\"`. The first one is near 300. It can be lower when your last test was less than five minutes ago, and then the error share is more than 0.",
    "docker compose exec prometheus promtool check rules /etc/prometheus/rules/shop.yml\ndocker compose restart prometheus\nsleep 60\n"
    + "\n".join(map(a, ["job:shop_orders:rate5m * 60", "job:shop_errors_per_response:ratio_rate5m", "job:shop_response_seconds:p95_5m"])))
T6 = step("Compare Prometheus with the store", 4,
    ["Run the first line of the box. The number is the last order in the store, so it is the exact count.",
     "Run the second line. It adds the raw counters of the three copies.",
     "Say where the difference comes from.",
     "Run the last line. It removes the containers and all numbers."],
    "The store has more orders than the counters. The orders before the restart in the first box are in the store, but the counter of this copy began again at zero.",
    "docker compose exec redis redis-cli get last-order\n" + a("sum(shop_orders_total)") + "\ndocker compose down -v")

FILM = "The film and the lesson diagram show this picture already. The part adds a table, the real outputs and the exact words."
doc = lambda t, u: {"title": t, "url": PROM + u, "kind": "docs"}
BASICS, FUNCS = doc("Prometheus: querying basics", "prometheus/latest/querying/basics/"), doc("Prometheus: query functions", "prometheus/latest/querying/functions/")
OPS, HIST = doc("Prometheus: operators", "prometheus/latest/querying/operators/"), doc("Prometheus: histograms and summaries", "practices/histograms/")
RULES, RNAMES = doc("Prometheus: recording rules", "prometheus/latest/configuration/recording_rules/"), doc("Prometheus: names of recording rules", "practices/rules/")
SECTIONS = [
    {"h": "The line that fell to zero", "steps": [1, 5], "still": "3.96", "body": S0, "try": T0, "no_figure": "Four cases with the same questions are a table, and the film shows the line that falls.",
     "q": "Why does the line fall, when nothing is broken?", "next": "How do you ask Prometheus for exactly the rows that you want?", "refs": [doc("Prometheus: metric types", "concepts/metric_types/")]},
    {"h": "Ask with a name", "steps": [6, 7], "still": "7.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "How do you ask Prometheus for exactly the rows that you want?", "next": "How does a number that only goes up become a speed?", "refs": [BASICS]},
    {"h": "From a number to a speed", "steps": [8, 11], "still": "10.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How does a number that only goes up become a speed?", "next": "Three copies give three speeds. How do they become one answer?", "refs": [FUNCS]},
    {"h": "Add and divide", "steps": [12, 15], "still": "13.96", "body": S3, "figure": LAYERS, "try": T3,
     "q": "Three copies give three speeds. How do they become one answer?", "next": "The shop answers, and nothing fails. But is it fast?", "refs": [OPS, FUNCS]},
    {"h": "How slow is it?", "steps": [16, 18], "still": "17.96", "body": S4, "try": T4, "no_figure": "Two moments of one test with three numbers are a table, and the film shows the boxes.",
     "q": "The shop answers, and nothing fails. But is it fast?", "next": "The queries are long now. Where do you keep them?", "refs": [HIST, FUNCS]},
    {"h": "Keep the answer as a rule", "steps": [19, 21], "still": "21.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "The queries are long now. Where do you keep them?", "next": "When is all this too much?", "refs": [RULES, RNAMES]},
    {"h": "When you need it", "steps": [22, 24], "still": "24.96", "body": S6, "try": T6, "no_figure": "Five questions with one answer each are a table.",
     "q": "When is all this too much?",
     "next": "The queries give good answers now, but only when somebody looks. Who looks on a Saturday evening? The lesson [Alarms with Prometheus and Alertmanager](#d52) lets a query ring.", "refs": [FUNCS]},
]

L = {
    "id": "d51", "format": 2, "title": "Questions to Prometheus with PromQL", "minutes": 85, "film": "d51-concept", "terminal": {"dir": "bookshop-watch", "branch": ""},
    "lead": "The graph of the orders falls from ninety thousand to almost zero, so Bruno stops his campaign. But nothing was broken. The team started a new version, and the counter in the program began again at zero.",
    "goal": "By the end, you can write queries for orders each minute, for errors in percent and for slow requests. You can also say why an answer is empty, and keep a query as a recording rule.",
    "before": [
        {"id": "d50", "idea": "Prometheus visits each target every 15 seconds in the lab. A time series is one name with one set of labels, and its values with their times."},
        {"id": "d50", "idea": "A counter only goes up, a gauge goes up and down, and a histogram counts times in boxes."},
        {"id": "d49", "idea": "An SLI is a number that you measure all the time, for example the share of good payments."}],
    "warmup": {
        "q": "Prometheus visits the shop every 15 seconds. You ask for `rate(shop_orders_total[10s])`. What do you get?",
        "options": ["The orders for each second in the last 10 seconds", "An error: the window is too short", "Zero", "No rows, and no error"],
        "answer": 3,
        "why": "A window of 10 seconds has one value at most, and one value has no growth. In the test, the answer was `no rows`, with no error. Part 3 shows how long the window must be."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares the counter with a step counter on your arm.\n\nThe step counter only goes up, and one look does not say if you walk or sit. Two looks with their times give your speed. A new battery sets it to zero, but you walk on, and two new looks show it. This picture stops at one place. The steps of a day are a good number, because each day has a start. A program counts from its last start, and nobody asks for this number.",
    "in_your_world": "You meet PromQL in the settings of each Grafana panel that has Prometheus as its source, and in each alert rule of Prometheus. Ready dashboards for Kubernetes are full of `sum by (...) (rate(...[5m]))`. Some cloud services for metrics accept PromQL too, so the same queries work there.",
    "mistake": "The usual mistake is `sum(shop_orders_total)` on a dashboard with the title \"Orders\". It looks good for weeks, because the line goes up. Then a new version starts, and the line falls. Use `sum(rate(shop_orders_total[5m])) * 60`, and write the unit into the title: \"Orders for each minute\".",
    "compare": {
        "title": "Which query for which kind of metric?",
        "head": ["Kind", "Query", "It answers"],
        "rows": [["Gauge", "`shop_requests_now`", "How much is it now?"],
                 ["Counter", "`sum(rate(shop_orders_total[5m]))`", "How fast does it grow?"],
                 ["Two counters", "`sum(rate(errors)) / sum(rate(all))`", "Which share?"],
                 ["Histogram", "`histogram_quantile(0.95, sum by (le) (rate(..._bucket[5m])))`", "How slow are the slow ones?"]],
        "note": "Look at the end of the name: `_total` is a counter, and `_bucket` is a histogram. Both need `rate()`. A gauge does not."},
    "worked": {
        "title": "Is the shop good enough for its promise?",
        "steps": [
            {"say": "The team promises: 99.9 percent of the payments get a good answer. Leo wants this number as one query."},
            {"say": "He begins on the inside, with the rows for the good payments. Their code is 201.",
             "code": 'shop_responses_total{\n  path="/pay", code="201"}', "lang": "text"},
            {"say": "It is a counter, so a window and `rate()` come around it.",
             "code": 'rate(shop_responses_total{\n  path="/pay", code="201"}[5m])', "lang": "text"},
            {"say": "Three copies give three rows, so `sum` comes around it. The other side is the same with all codes.",
             "code": 'sum(rate(shop_responses_total{\n  path="/pay", code="201"}[5m]))\n/\nsum(rate(shop_responses_total{\n  path="/pay"}[5m]))', "lang": "text"},
            {"say": "Now the check with numbers. With 5 payments each second and one failure in 50, the good ones are 4.9 each second.",
             "code": "4.9 / 5 = 0.98 = 98 percent\nthe promise:  99.9 percent", "lang": "text"},
            {"say": "What happens when all payments fail? The upper side has old rows with the speed 0, so the answer is 0, and this is right. But with new copies, a row with 201 does not exist, and the answer is empty. So an alarm also needs a rule for \"no answer\"."}]},
    "lab": {
        "title": "Repair five bad queries", "minutes": 20,
        "files": ["labs/bookshop-watch/bad-queries.txt", "labs/bookshop-watch/compose.query.yaml", "labs/bookshop-watch/prometheus/query.yml", "labs/bookshop-watch/prometheus/rules/shop.yml"],
        "run": FILES + "\nexport COMPOSE_PROFILES=three\ndocker compose up -d --wait\nsleep 100\ndocker compose restart shop2\nsleep 40\n"
               "while read -r q; do echo \"$q\"; python3 ask.py \"$q\"; done < bad-queries.txt",
        "steps": ["Run the commands above. They start the shop, restart one copy, and ask each query of the file `bad-queries.txt`.",
                  "For each of the five queries, write one sentence: what is wrong?",
                  "Write the file `good-queries.txt` with five repaired queries: orders each minute (three times), the error share, p95.",
                  "Run the last line of the box again, with `good-queries.txt`.",
                  "Run `docker compose down -v`."],
        "hints": ["Query 1 has no speed. Query 2 has the wrong order. Query 3 has a window that is too short.",
                  "Query 4 has `=` with a pattern, and it does not divide. Add `or vector(0)`, because the shop has no error.",
                  "Query 5 loses a label that `histogram_quantile` needs."],
        "done_when": "The first three repaired queries give the same number, between 270 and 300. In the test, the bad query 2 gave 757. The error share is 0, and p95 is a time in seconds."},
    "drill": {
        "title": "Calculate a rate by hand", "minutes": 4,
        "prompt": "Close this page. A counter has these values, one every 15 seconds: 940, 970, 1000, 20, 50. Write down: how many restarts does the window have? How much did the counter grow in all? How many is this for each second? And what does a graph of the raw counter show?",
        "answer": {"lang": "md", "src": "1. One restart, between 1000 and 20.\n2. The growth is 30 + 30 + 20 + 30 = 110. After the restart, the count begins at zero, so the 20 are new.\n3. Four times 15 seconds are 60 seconds. 110 / 60 is about 1.8 each second.\n4. The raw graph falls from 1000 to 20, and it looks as if all orders stopped."}},
    "recap": ["A raw counter falls to zero at each restart, so do not show it to a person.",
              "A query is a name with labels in braces. The answer `no rows` is not zero.",
              "`rate()` takes a window of values, and gives the growth for each second. It sees a restart.",
              "First `rate()`, then `sum by`. Errors divided by all answers give the error share.",
              "p95 is the time that 95 of 100 requests do not exceed. It is an estimate from the boxes.",
              "A recording rule keeps the answer of a query under a new name. For an exact number, ask the database."],
    "quiz": [
        {"q": "A dashboard shows `sum(shop_orders_total)`. At 15:00 the line falls from 48,000 to 31,000. The shop has three copies. What is the most probable reason?",
         "options": ["17,000 customers canceled their orders", "One of the three copies started again", "Prometheus lost its disk", "The shop has fewer visitors"], "answer": 1,
         "why": "A counter goes down only at a restart. One copy began again at zero, and the two others kept their numbers."},
        {"q": "Which query is right for the orders each minute of all copies?",
         "options": ["`sum(rate(shop_orders_total[5m])) * 60`", "`rate(sum(shop_orders_total)[5m:]) * 60`", "`sum(shop_orders_total) / 60`", "`rate(shop_orders_total) * 60`"], "answer": 0,
         "why": "First the rate of each copy, then the sum. The second form takes the restart of one copy as a new start of all orders. The third form is a raw counter, and the last one has no window."},
        {"q": "The query for the error share gives `no rows`. The shop works, and it had no error since its start. What do you do?",
         "options": ["Nothing: `no rows` is the same as 0", "Make the window longer", "Put `or vector(0)` around the errors", "Restart Prometheus"], "answer": 2,
         "why": "A row with a code such as 503 comes only after the first error. With no row, the division has no answer. `or vector(0)` gives a zero. A longer window finds no row either."},
        {"q": "All payments wait exactly 1.1 seconds. The boxes have the limits 1 and 2.5 seconds. What does `histogram_quantile(0.95, ...)` say?",
         "options": ["1.1 seconds", "1 second", "More than 2 seconds", "No rows"], "answer": 2,
         "why": "Prometheus knows only that the payments are between 1 and 2.5 seconds. It acts as if they lie evenly there, so number 95 of 100 is near the end of the box: 2.4 seconds."},
        {"q": "The error budget of a shop is 0.1 percent of the requests. The error share of the last hour is 0.002. How fast does the shop use its budget?", "from": "d49",
         "options": ["Half as fast as permitted", "Exactly as fast as permitted", "Two times as fast as permitted", "Twenty times as fast as permitted"], "answer": 2,
         "why": "0.002 is 0.2 percent. The burn rate is the failed share divided by the budget: 0.2 / 0.1 = 2."}],
    "terms": [
        {"term": "Query", "plain": "A question to Prometheus. It only reads."},
        {"term": "PromQL", "plain": "The Prometheus Query Language, the language of these questions."},
        {"term": "Window", "plain": "All values of a time, for example `[5m]`: the last five minutes."},
        {"term": "rate()", "plain": "The growth of a counter for each second, also over a restart."},
        {"term": "sum by", "plain": "Adds rows, and keeps only the labels that you name."},
        {"term": "Error share", "plain": "Failed requests divided by all requests."},
        {"term": "p95", "plain": "The time that 95 of 100 requests do not exceed."},
        {"term": "Recording rule", "plain": "A query that Prometheus runs again and again. It keeps the answer under a new name."}],
    "commands": [
        {"cmd": a("sum(rate(shop_orders_total[5m])) * 60"), "what": "Orders for each minute, all copies together."},
        {"cmd": a(ERR0), "what": "The error share. It is 0 when no error exists."},
        {"cmd": a(P95), "what": "p95 in seconds, from the boxes of the histogram."},
        {"cmd": a("shop_orders_total[1m]"), "what": "Show the values in a window, with their times."},
        {"cmd": a("resets(shop_orders_total[1h])"), "what": "Count the restarts of the last hour."},
        {"cmd": "docker compose exec prometheus promtool check rules /etc/prometheus/rules/shop.yml", "what": "Check the form of a file with rules."}],
    "explain_back": {
        "prompt": "Bruno asks: \"Why did the graph say zero, when the shop sold books all the time? And can I trust the new one?\" Answer him in four sentences, with no word of PromQL.",
        "answer": "The old graph showed how many orders the program counted since its last start, and at noon we started a new version, so it began at zero. The orders themselves were never lost: they are all in the database. The new graph shows how many orders come in each minute, and it goes on when we start a new version. It is an estimate for the last five minutes, so for the exact number of a day, ask us for the number from the database."},
    "interview": [
        {"q": "Why do you use `rate()` with a counter?",
         "a": "A counter says how many since the last start of the program. This number falls at each restart, and it does not say what happens now. `rate()` gives the growth for each second in a window, and it takes a fall as a restart, so the line goes on. I use a window of at least four times the scrape interval, so that one failed visit does no harm."},
        {"q": "Why must `rate()` come before `sum()`?",
         "a": "Only `rate()` can see a restart, and only in the counter of one copy. If I add the counters first, one restart makes the sum smaller. Then `rate()` takes the full rest of the sum as new requests, and the graph shows a peak that never happened."},
        {"q": "What is p95, and what is wrong with the average of the p95 of three servers?",
         "a": "95 of 100 requests are as fast as this time or faster. The average of three such values has no meaning, because a server with ten requests counts as much as one with ten thousand. I add the boxes of the histogram with `sum by (le)`, and ask one time. And I know that the answer is an estimate between two limits."},
        {"q": "An error graph is empty. What can it mean?",
         "a": "Three things: no error happened yet, the name or a label in the query is wrong, or the target is gone. I ask for the metric with no labels, and for `up`. For the graph, I add `or vector(0)` to the errors, so that a good day shows a zero."}],
    "deeper": {"minutes": 6, "body": """Why is the answer of `rate()` not exact? The first value and the last value of a window do not lie exactly at its two ends.

Take a window of 60 seconds with a visit every 15 seconds. It has four values, and they are only 45 seconds apart from the first to the last. `rate()` calculates in three steps:

```text
growth between the first and the last value     225 orders in 45 seconds
the same speed up to the two ends of the window  300 orders in 60 seconds
divided by the length of the window              5 orders each second
```

The second step is an estimate, called extrapolation. This is why `increase()` gives numbers that are not whole. If a gap at one end is much longer than the usual time between two visits, Prometheus does not go to the end. It adds only half of the usual time.

Two results follow from this:

- A new time series begins with its first value. Orders before this visit are not in the growth. If the first value of a new copy is 40, `rate()` does not know if these 40 are new.
- A rare event is hard to see. If a row with code 503 comes with the value 1 and stays there, its growth is 0. So the first error of a new row is not in the error share.

For the second case, let the program make the row at its start, with the value 0. In the Python library, one line does it:

```python
RESPONSES.labels(path="/pay", code="503")
```

Then the row exists before the first error, the query needs no `or vector(0)`, and the first error counts."""},
    "sources": [
        {"title": "Prometheus: querying basics", "url": BASICS["url"]}, {"title": "Prometheus: query functions", "url": FUNCS["url"]},
        {"title": "Prometheus: histograms and summaries", "url": HIST["url"]}, {"title": "Prometheus: recording rules", "url": RULES["url"]},
        {"title": "Prometheus: names of recording rules", "url": RNAMES["url"]}],
}
try:
    L["stage"] = json.loads((ROOT / "content/stage/d51.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-watch"
t = json.dumps(L, indent=1, ensure_ascii=False)
for k, v in V.items(): t = t.replace(f"@@{k}@@", v)
assert "@@" not in t, t[t.index("@@") - 40:t.index("@@") + 40]
target = ROOT / "content/lessons/d51.json"
target.write_text(t + "\n")
print("wrote", target.relative_to(ROOT))
