"""Lesson d62, "DQL: ask the right question", one part for each chapter of the film. Run: python3 redo/brief/gen/d62.py

The outputs of ask.py, check.py and helm come from runs on the test Mac: redo/brief/runs/d62/. All facts about Dynatrace come from its
documentation, opened on 27 December 2026. Nobody signed up, so no query ran in Dynatrace. The film: videos/story/d62. The files of the
reader: labs/ticketline-report. The text obeys ASD-STE100.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d62_fig import LIMIT
LAB = ROOT.parent / "labs/ticketline-report"
code = lambda name: (LAB / name).read_text().rstrip()
DT = "https://docs.dynatrace.com/latest/"
DQL = DT + "reference/dynatrace-query-language/"

S0 = """A query that runs can still answer a different question. This is the file behind the report of Paula:

```text report.dql
""" + code("report.dql") + """
```

Line by line:

1. `fetch logs` takes the log lines from the store.
2. The first `filter` keeps the lines of the payments.
3. The second `filter` keeps the lines with the level ERROR.
4. `summarize` counts the lines that are left.

In our example, the payment service writes one line for each payment, good or bad. So one ERROR line is one failed payment.

You do not need an account for this lesson. The folder `labs/ticketline-report` has the log lines of seven days in one file, and a Python script that runs a query on this file. The script is our model. It knows seven commands of DQL, and its rules come from the documentation of Dynatrace. We compared it with five examples and four rules of the official reference, and all nine gave the same result.

**No query of this lesson ran in Dynatrace itself**, because this needs a sign-up. Each output on this page is an example from our file."""

S1 = """The range comes from the first of these places that has one: the query, the app, the default of two hours.

| Where the query runs | Who gives the range, if the query has none |
|---|---|
| Notebook | The time picker of the section |
| Dashboard | The picker of the dashboard. The first time, it stands at the last 2 hours |
| Workflow, the action "Execute DQL Query" | Nobody, so the last 2 hours count |
| Call from a program, by API | The call. If it says nothing, the last 2 hours count |

The same query, two times:

```text
$ uv run ask.py logs.csv report.dql
errors
3
$ uv run ask.py logs.csv report.dql --picker 7d
errors
412
```

You can write a range in these forms:

| In the query | Meaning |
|---|---|
| `fetch logs, from: now() - 7d` | The last seven days, until now |
| `fetch logs, from: -24h, to: -2h` | The last day, but not the last two hours |
| `fetch logs, timeframe: "2026-11-12T12:00:00Z/2026-11-19T12:00:00Z"` | From a fixed time to a fixed time |

When the query has a range, a notebook switches its picker off for this section. This is good: nobody can change the range by accident.

The answer of a workflow also has a part `metadata`, with the time range that was used. Send this range with the number. Our script prints it with `--metadata`."""

S2 = """The operator starts the programs, and the DynaKube says which ones.

First install the operator. The command comes from the documentation:

```text
$ helm install dynatrace-operator \\
    oci://public.ecr.aws/dynatrace/dynatrace-operator \\
    --namespace dynatrace --create-namespace
```

Then the operator needs a key for your Dynatrace. The names in `< >` are for your own values:

```text
$ kubectl -n dynatrace create secret generic dynakube \\
    --from-literal="apiToken=<OPERATOR_TOKEN>" \\
    --from-literal="dataIngestToken=<DATA_INGEST_TOKEN>"
```

This is the DynaKube of Nina:

```yaml dynakube.yaml:10
""" + "\n".join(code("dynakube.yaml").split("\n")[2:]) + """
```

| Entry | What it starts, and what that brings |
|---|---|
| `logMonitoring` | One log program on each server. It brings what containers write to standard output |
| `oneAgent` | OneAgent inside new Pods, only in namespaces with this label. It brings the requests |
| `activeGate` | One ActiveGate. It brings the state of the cluster, and it is the way out |

Now she applies the file, gives the shop its label, and starts the payments again:

```text
$ kubectl apply -f dynakube.yaml
$ kubectl -n dynatrace get dynakube
$ kubectl label namespace shop monitoring=dynatrace
$ kubectl -n shop rollout restart deployment payments
```

The second command must show the status `Running`.

Two gaps are easy to miss:

- The log program reads only standard output and standard error. A program that writes into a file inside its container sends nothing.
- The operator changes a Pod only when the Pod is made. An old Pod has no OneAgent until it starts again.

We did not run these commands against a cluster, because the key needs an account. We read the chart (version 1.11.2) and checked the file against the schema in it. `ENVIRONMENTID` and `TAG` are places for your own values."""

S3 = """Look at ten records first, and copy the names of the fields.

```text
$ uv run ask.py logs.csv 1-look.dql
timestamp            loglevel  k8s.workload.name  content
2026-11-19 10:00:34  INFO      web                page sent
2026-11-19 10:01:28  INFO      payments           order 42941: paid
2026-11-19 10:04:37  INFO      payments           order 42942: paid
...
```

These are the usual names for a log line from Kubernetes:

| Field | What it has |
|---|---|
| `timestamp` | The time of the line |
| `loglevel` | The level, for example `ERROR` or `INFO` |
| `content` | The text of the line |
| `k8s.namespace.name`, `k8s.workload.name`, `k8s.pod.name` | Where the line comes from |

Now the wrong name. Only one word is different:

```text 3-wrong-name.dql
""" + code("3-wrong-name.dql") + """
```

The answer is `0`. Three rules together make this zero:

1. A field that a record does not have is `null`.
2. A comparison with `null` gives `null`, and not true. So `filter` drops the record.
3. `summarize` with no `by` always gives one record. The count of no records is 0.

The second rule also hits you from the other side. `filter loglevel != "INFO"` drops each record that has no level at all. If you want these records too, write:

```text
| filter isTrueOrNull(loglevel != "INFO")
```

Two commands show you the names without a search: `describe logs` lists the known fields. `fieldsSnapshot logs` lists the fields that your records have, and it costs nothing."""

S4 = """The last form of the query counts all payments, counts the errors, and shows how far back it looked.

```text new-report.dql
""" + code("new-report.dql") + """
```

```text
$ uv run ask.py logs.csv new-report.dql
payments  errors  oldest
2000      412     2026-11-12 12:26:27
```

`count()` counts all records. `countIf(...)` counts only the records that fit. `min(timestamp)` is the time of the oldest record.

Read the three values together:

| payments | errors | What it means |
|---|---|---|
| 2,000 | 412 | A real answer, and a bad week |
| 2,000 | 0 | A good week, or a wrong name inside `countIf` |
| 0 | 0 | A wrong name or range, or no data came in |

The order of the commands counts too. A `limit` before `summarize` makes a false count, because `summarize` sees only these few records.

A wide range has a price. Dynatrace measures the uncompressed data that a query reads. An example with 100 GB of logs a day: seven days are 700 GB, or 652 GiB. If one run reads all of it, this costs 2.28 dollars at the list price of 0.0035 dollars for each GiB.

A report each week is cheap. A dashboard that asks each minute for eight hours makes 480 runs, and up to 1,094 dollars a day. Some contracts include the queries, so look into yours.

A wide range also has a limit. By default, `fetch` stops after 500 GB. With `scanLimitGBytes: -1`, it reads all data of the range:

```text
fetch logs, from: now() - 7d, scanLimitGBytes: -1
```"""

S5 = """A release check is one query, one limit, and somebody who gives the time of the test.

```text failed-share.dql
""" + code("failed-share.dql") + """
```

```text
$ uv run check.py test-runs.csv failed-share.dql \\
    2026-11-25T14:00 2026-11-25T14:15
failed payments: 2.25 percent, limit: 1.0
result: fail
$ echo $?
1
```

The script ends with 1, so a pipeline stops at this step. The same command with `2026-11-25T15:30 2026-11-25T15:45` gives 0.25 percent and `result: pass`.

In Dynatrace, the tool for this is the Site Reliability Guardian. Its words:

| Word | Meaning | In our script |
|---|---|---|
| Objective | One question with its limits | The file `failed-share.dql` |
| Warning | The value is near the limit | More than 0.5 percent |
| Failure | The value is past the limit | More than 1 percent |
| Validation | One test of all objectives for one time range | One start of `check.py` |

The way from the pipeline to the answer:

1. The pipeline tells Dynatrace: this deployment is finished.
2. A workflow starts the validation, with the time range of the test.
3. The guardian writes the result back as an event. The worst single result is the result of all.
4. The pipeline asks for this event, and goes on or stops.

**Here, leave the range out of the query.** The documentation says that the validation gives it. So you can check an older release again, and the query looks at the time of that release.

**Write `100.0 *` first.** In DQL, a whole number divided by a whole number is a whole number, and the rest is gone. So 9 / 400 is 0, and a check with this query passes until each payment fails:

```text failed-share-whole.dql
""" + code("failed-share-whole.dql") + """
```"""

S6 = """These rules help with each query language, also with PromQL, LogQL and SQL.

Do this:

- Write the range into each query that runs alone: a report, a workflow, a script.
- Test a new query with a short range, and then make it wide.
- Put `sort` at the end. A `sort` directly after `fetch` makes the query slow.
- Prove a zero. Ask the same query for a time when you know that errors occurred. If it still says zero, the query is wrong.

Do not do this:

- Do not write a range into the query of a release check. The check gives it.
- Do not copy an old query from the internet without a look at its field names. For example, the documentation calls `dt.entity.process_group` deprecated: it will go away.
- Do not use a check with very few requests. With 10 payments, one fault is 10 percent, and the release stops for no good reason.

You have only one app? Then you need no DQL for this. A saved search in the store that you have, with a fixed range of seven days, gives the same report. The lesson [Logs beside the graphs with Loki](#d54) and the lesson [All logs in one place](#d55) show two such stores."""


def step(title, minutes, steps, expect, src, lang="bash", name="Terminal"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": lang, "title": name, "src": src}}


T0 = step("Find the three and the four hundred and twelve", 3,
    ["Open the folder `labs/ticketline-report` in the terminal. Run the first line of the box. This is the answer that Paula got.",
     "Run the second line. It counts the same lines with `grep`, in the full file.",
     "Run the last line. It shows the first and the last time in the file."],
    "The query says 3, and `grep` says 412. The file begins on 12 November and ends on 19 November, so it has seven days.",
    "uv run ask.py logs.csv report.dql\ngrep -c ERROR,payments logs.csv\nsed -n '2p;$p' logs.csv | cut -d, -f1")
T1 = step("Look at what the query has read", 3,
    ["Run the first line of the box. The two lines at the end show the range and the number of lines that the query has read.",
     "Say what the second command shows before you run it.",
     "Run the second line, and compare."],
    "First a range of two hours, Thursday 10:00 to 12:00, and 91 lines. Then a range of seven days and 2,589 lines. The answers are 3 and 412.",
    "uv run ask.py logs.csv report.dql --metadata\nuv run ask.py logs.csv report.dql --metadata --picker 7d")
T2 = step("See what the operator brings", 4,
    ["You need `helm` and the internet, but no account and no cluster. The first line of the box downloads the chart and writes its objects into a file.",
     "Run the second line. It lists the programs that the chart starts.",
     "Run the third line. It counts the places where the file has the type `DynaKube`.",
     "Run the last line. It removes the file."],
    "Two Deployments and one DaemonSet, besides roles and accounts. No line starts a log program: the operator starts it later, when a DynaKube asks for it. The count is more than 0, because the chart brings the new type into the cluster.",
    "helm template dynatrace-operator oci://public.ecr.aws/dynatrace/dynatrace-operator --include-crds > operator.yaml\ngrep -E '^kind: (Deployment|DaemonSet)' operator.yaml\ngrep -c 'kind: DynaKube' operator.yaml\nrm operator.yaml")
T3 = step("Make a zero", 4,
    ["Run the first line of the box, and read the names in the first row.",
     "Run the second line. It shows the four errors of the last two hours.",
     "Run the third line. This query asks for `level`.",
     "Run the last two lines. They make a copy with the true name, and ask again."],
    "Ten records, then four errors, then `0`, then `4`. The two queries differ in one word, and the wrong one does not stop.",
    "uv run ask.py logs.csv 1-look.dql\nuv run ask.py logs.csv 2-errors.dql\nuv run ask.py logs.csv 3-wrong-name.dql\nsed 's/level ==/loglevel ==/' 3-wrong-name.dql > my.dql\nuv run ask.py logs.csv my.dql")
T4 = step("Count, make it wide, and break the count", 5,
    ["Run the first two lines of the box. The only difference is the range.",
     "Run the third line: the query of the new report.",
     "The next line writes a query with `limit 10` before the count. Say the number of payments that you expect.",
     "Run the last line, and compare."],
    "First 3 and 1. Then 412, 38 and 21: the web page comes into the list. The new report says 2000, 412 and 12 November. The last query sees ten lines only, so it says 5 payments and 0 errors.",
    "uv run ask.py logs.csv 4-count.dql\nuv run ask.py logs.csv 5-week.dql\nuv run ask.py logs.csv new-report.dql\nsed 's/^| filter/| limit 10\\n| filter/' new-report.dql > my.dql\nuv run ask.py logs.csv my.dql")
T5 = step("Stop a release, then break the check", 5,
    ["Run the first command of the box. It checks the first test, and `echo $?` shows the exit code.",
     "Run the second command. It checks the second test.",
     "Run the last command. It checks the first test again, but with whole numbers only.",
     "Say why this result is dangerous."],
    "`fail` with exit code 1, then `pass` with 0. The last command says 0.00 percent and `pass` for the bad test. A check that almost never fails is worse than no check, because you trust it.",
    "uv run check.py test-runs.csv failed-share.dql 2026-11-25T14:00 2026-11-25T14:15; echo $?\nuv run check.py test-runs.csv failed-share.dql 2026-11-25T15:30 2026-11-25T15:45; echo $?\nuv run check.py test-runs.csv failed-share-whole.dql 2026-11-25T14:00 2026-11-25T14:15; echo $?")

FILM = "The film and the lesson diagram show this picture already. The part adds commands, tables and exceptions."
SECTIONS = [
    {"h": "The same query, two answers", "steps": [1, 2], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "How can a query with no fault give a wrong report?",
     "next": "Who decides which hours a query looks at?",
     "refs": [{"title": "Dynatrace: use DQL queries", "url": DQL + "dql-guide", "kind": "docs"}]},
    {"h": "Who gives the time range?", "steps": [3, 6], "still": "6.96", "body": S1, "try": T1, "no_figure": "Four places with the same question are a table.",
     "q": "Who decides which hours a query looks at?",
     "next": "Are all log lines in the store at all?",
     "refs": [{"title": "Dynatrace: the action Execute DQL Query, and what is different in a workflow", "url": DT + "operate/default-workflow-actions/dql-query-workflow-action", "kind": "docs"},
              {"title": "Dynatrace: Notebooks", "url": DT + "observe/dashboards-and-notebooks/notebooks", "kind": "docs"},
              {"title": "Dynatrace: Dashboards, and their time range", "url": DT + "observe/dashboards-and-notebooks/dashboards-new", "kind": "docs"}]},
    {"h": "How the data come in", "steps": [7, 9], "still": "9.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "Are all log lines in the store at all?",
     "next": "What is the name of a field in the store?",
     "refs": [{"title": "Dynatrace: install the operator and the DynaKube", "url": DT + "ingest/setup-on-k8s/deployment/application-observability", "kind": "docs"},
              {"title": "Dynatrace: logs from Kubernetes", "url": DT + "ingest/setup-on-k8s/deployment/k8s-log-monitoring", "kind": "docs"},
              {"title": "Dynatrace: how the operator works", "url": DT + "ingest/setup-on-k8s/how-it-works/dynatrace-operator", "kind": "docs"}]},
    {"h": "First the names, then the filter", "steps": [10, 13], "still": "13.96", "body": S3, "try": T3, "no_figure": "Fields with the same properties are a table.",
     "q": "What is the name of a field in the store?",
     "next": "How do you get one number that a person can trust?",
     "refs": [{"title": "Dynatrace: the fields of a log record", "url": DT + "reference/semantic-dictionary/log/general", "kind": "docs"},
              {"title": "DQL: operators, and comparisons with null", "url": DQL + "operators", "kind": "docs"},
              {"title": "DQL: fetch, describe and fieldsSnapshot", "url": DQL + "commands/data-source-commands", "kind": "docs"}]},
    {"h": "Count, and show the range", "steps": [14, 17], "still": "16.96", "body": S4, "figure": LIMIT, "try": T4,
     "q": "How do you get one number that a person can trust?",
     "next": "Can the same query stop a bad release?",
     "refs": [{"title": "DQL: summarize, with examples", "url": DQL + "commands/aggregation-commands", "kind": "docs"},
              {"title": "Dynatrace: how log queries are counted, with prices", "url": DT + "administer/license/log-analytics/log-analytics-dps-consumption", "kind": "docs"}]},
    {"h": "A query that stops a release", "steps": [18, 20], "still": "20.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "Can the same query stop a bad release?",
     "next": "Which rules keep a number honest?",
     "refs": [{"title": "Dynatrace: automated release validation", "url": DT + "operate/quality-gates", "kind": "docs"},
              {"title": "Dynatrace: objectives of a guardian, with best practices", "url": DT + "operate/site-reliability-guardian-reference", "kind": "docs"}]},
    {"h": "Dos and don’ts", "steps": [21, 23], "still": "22.96", "body": S6, "no_figure": "Two lists of rules have no relation to draw.",
     "q": "Which rules keep a number honest?",
     "next": "Your numbers are true now. But is all code in your release your own code? The lesson [The software supply chain](#d63) looks at this.",
     "refs": [{"title": "Dynatrace: best practices for DQL", "url": DT + "best-practices/reference/dql-best-practices", "kind": "docs"}]},
]

L = {
    "id": "d62", "format": 2, "title": "DQL: ask the right question", "minutes": 70, "film": "d62-concept", "terminal": {"dir": "ticketline-report", "branch": ""},
    "lead": "A weekly report says three failed payments, so Paula says yes to a big sale. In truth, 412 payments failed. The query was correct, but it looked only at the last two hours.",
    "goal": "By the end, you can write a DQL query line by line, with its time range and the true field names. You can also use it in a report and in a release check.",
    "before": [
        {"id": "d61", "idea": "Dynatrace keeps numbers, log lines and requests in one store, Grail. OneAgent goes into a program only when the program starts."},
        {"id": "d55", "idea": "A Pod or a container takes its log lines with it when it goes. A log store keeps them."},
        {"id": "d49", "idea": "A target says how good a service must be, for example 99 percent of requests with no error."}],
    "warmup": {
        "q": "A query counts the lines with `level == \"ERROR\"`. The store has 2,589 lines, and the field in them has the name `loglevel`. What do you expect as the result?",
        "options": ["The query stops, because the field does not exist", "All 2,589 lines, because the filter has no effect", "The count is 0", "The correct count, because the names are similar"],
        "answer": 2,
        "why": "The field is not there, so its value is null, and the filter keeps no line. The count of no lines is 0. The part \"First the names, then the filter\" has the run."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the query with a question to a shop assistant. The owner asks for the sales of the week, and the assistant tells only the sales of his own shift. The question needs its days, and the query needs its range. The picture stops at one place: you can ask the assistant again. A number in a report stands there alone, and nobody can ask it.",
    "in_your_world": "You meet this in each graph with a time picker. You open a graph, it is calm, and you close it. But the picker stood at the last fifteen minutes, and the fault was at night. You also meet it in a pull request that adds a report or an alarm. Ask in the review: who gives the range here, and what does this query say when a field name is wrong?",
    "mistake": "The usual mistake is to test the query in a notebook and then copy it into a workflow. The notebook adds its own range, so the test is good. The workflow adds nothing, so the report is wrong from the first day. Write the range into the query before you test it. Then the two places run the same question.",
    "compare": {
        "title": "You know SQL: what is the same?",
        "head": ["Work", "SQL", "DQL"],
        "rows": [["Choose the data", "`FROM logs`", "`fetch logs`"],
                 ["Keep some rows", "`WHERE`", "`filter`"],
                 ["Keep some columns", "`SELECT a, b`", "`fields a, b`"],
                 ["Count for each part", "`GROUP BY part`", "`summarize count(), by: {part}`"],
                 ["Largest first", "`ORDER BY n DESC`", "`sort n desc`"],
                 ["A column that does not exist", "An error", "The value null, and the query runs"],
                 ["No time given", "All rows", "The range of the app, or 2 hours"]],
        "note": "The last two rows are the dangerous ones. In DQL, the commands also run in the order in which you write them, from top to bottom."},
    "worked": {
        "title": "Is this zero good news?",
        "steps": [
            {"say": "A colleague says: \"The web page had no errors.\" The query has no range, so you first look at what it has read. Two hours, 91 lines.",
             "code": "$ uv run ask.py logs.csv 4-count.dql --metadata\nk8s.workload.name  errors\npayments           3\nmail               1\n\nrange: Thu 19 Nov 10:00 to Thu 19 Nov 12:00\nlines read: 91", "lang": "text"},
            {"say": "The web page is not in the list. A part with no errors has no row, because `filter` dropped all its lines before the count."},
            {"say": "So you ask for the week, with the same names.",
             "code": "$ uv run ask.py logs.csv 5-week.dql\nk8s.workload.name  errors\npayments           412\nmail               38\nweb                21", "lang": "text"},
            {"say": "Now the web page has 21 errors. This also proves that the name `web` and the field are correct."},
            {"say": "The sentence of the colleague was true for two hours. The better sentence has the range in it: \"No errors on the web page since ten o’clock, but 21 in the last seven days.\""}]},
    "lab": {
        "title": "Write a report of your own", "minutes": 20,
        "files": ["labs/ticketline-report/logs.csv", "labs/ticketline-report/new-report.dql", "labs/ticketline-report/ask.py"],
        "run": "cp new-report.dql mail.dql",
        "steps": ["The mail program sends the tickets. Write a report for it: how many lines, how many errors, and the oldest line, for seven days. Start with the copy from the command above.",
                  "Change the filter for the part, and rename the first value. Run the query with `--metadata`.",
                  "Add one line that calculates the errors in percent. Use the command `fieldsAdd`.",
                  "Break it on purpose: write a wrong name for the level. Say which of your values shows the fault, and which one does not.",
                  "Now take one graph or report of your own team. Write three lines: what it counts, its time range, and who gives this range."],
        "hints": ["The name of the part is `mail`. The field stays `k8s.workload.name`.",
                  "The new line can be `| fieldsAdd percent = 100.0 * errors / mails`. It goes to the end, because it uses the two counts.",
                  "With a wrong name inside `countIf`, the number of mails stays correct, and the errors are 0. So a good total does not prove the name. Look at one record first."],
        "done_when": "Your report says 356 lines, 38 errors and about 10.7 percent. You also know who gives the range of one graph of your team."},
    "drill": {
        "title": "Write the query with no help", "minutes": 5,
        "prompt": "Close this page. Write a query for this question: which part of the shop had the most errors in the last seven days? Write one line for each command. Say after each line what comes out. Then compare.",
        "answer": {"lang": "md", "src": "1. `fetch logs, from: now() - 7d` gives all log lines of seven days.\n2. `| filter loglevel == \"ERROR\"` gives only the lines with an error.\n3. `| summarize errors = count(), by: {k8s.workload.name}` gives one row for each part, with its count.\n4. `| sort errors desc` puts the largest count at the top.\n\nThe range stands in the first line. The two field names come from a look at ten records."}},
    "recap": ["A query with no range takes the range of the app. If the app has none, it takes the last two hours.",
              "In our example, the same query said 412 in the notebook and 3 in the report.",
              "A wrong field name does not stop a query. The count is 0, and it looks like good news.",
              "The operator installs the programs that collect the data, and the DynaKube says what to collect.",
              "Show the number of all records and the oldest one, and write the range into the title.",
              "In a release check, the check gives the range: the time of the test."],
    "quiz": [
        {"q": "Your query with no range shows 412 in a notebook. You put it into a workflow for each Thursday. What does the workflow count?",
         "options": ["The last seven days, because the notebook had this range", "All data in the store", "The time since the last run", "The last two hours"],
         "answer": 3, "why": "The range of the notebook was in its picker, and not in the query. A workflow has no picker, so the default of two hours counts."},
        {"q": "Your new report says: payments 0, errors 0. What do you do first?",
         "options": ["Write to the team that the week was perfect", "Look at ten records of this range with no filter", "Make the range longer than seven days", "Add a sort at the end"],
         "answer": 1, "why": "A shop with sales has payments. So the name, the range or the way of the data is wrong. Ten raw records show which one."},
        {"q": "A release check divides `countIf(...)` by `count()` and multiplies by 100. In a test, 30 of 400 requests fail. What does the check say?",
         "options": ["7.5 percent, and it fails", "It stops with an error", "0 percent, and it passes", "30 percent, and it fails"],
         "answer": 2, "why": "The two counts are whole numbers, so 30 / 400 is 0, and 0 times 100 stays 0. Write `100.0 *` first."},
        {"q": "You check a release of last month one more time. The query of the check has `from: now() - 2h` in it. What is wrong?",
         "options": ["It counts the last two hours, and not the time of the old release", "Nothing, because two hours is the default", "The range is too short for a percent value", "A check cannot look at an old release"],
         "answer": 0, "why": "The range in the query wins over the range of the check. Leave it out, and the check gives the time of that release."},
        {"q": "The DynaKube is there and its state is good. The log lines of the payments come in, but none of their requests. The Pods run since Monday. What is missing?", "from": "d61",
         "options": ["A longer time range", "A new start of the payments", "A second operator", "The command `describe logs`"],
         "answer": 1, "why": "OneAgent goes into a program when it starts. In Kubernetes, the operator adds it only to a new Pod. The log program reads the lines from outside, so they come in without a new start."}],
    "terms": [
        {"term": "DQL", "plain": "The Dynatrace Query Language: commands with a pipe between them. It reads data and never changes them."},
        {"term": "Time range", "plain": "The piece of time that a query looks at, from a start to an end."},
        {"term": "Operator", "plain": "A program in the cluster that installs a different tool and looks after it."},
        {"term": "DynaKube", "plain": "The file that tells the Dynatrace Operator what to collect from the cluster."},
        {"term": "filter", "plain": "The command that keeps only the records that fit."},
        {"term": "summarize", "plain": "The command that makes one row from many records, for example a count."},
        {"term": "null", "plain": "No value. A field that a record does not have is null."},
        {"term": "Release check", "plain": "A question with a limit that runs before a release and can stop it."}],
    "commands": [
        {"cmd": "fetch logs, from: now() - 7d", "what": "Take the log lines of the last seven days."},
        {"cmd": "| filter loglevel == \"ERROR\"", "what": "Keep only the lines with an error."},
        {"cmd": "| summarize errors = count(), by: {k8s.workload.name}", "what": "Count them for each part."},
        {"cmd": "| sort errors desc", "what": "Put the largest number first."},
        {"cmd": "uv run ask.py logs.csv report.dql --metadata", "what": "Run a query on the file of the lab, and show its range."},
        {"cmd": "kubectl -n dynatrace get dynakube", "what": "Show the state of the DynaKube in the cluster."}],
    "explain_back": {
        "prompt": "A manager says: \"The weekly report shows zero errors, so we can release.\" Explain why you want to look at two things first.",
        "answer": "First I look at the range. If the query has no range and runs alone, it looks only at the last two hours, and the title still says \"week\". Then I look at the names. If a field name is wrong, the query does not stop. It keeps no line, and the count of no lines is zero. So I ask for the number of all requests and for the oldest record. If the report says zero errors of two thousand payments since last Thursday, and the names are correct, then I believe it."},
    "interview": [
        {"q": "A query gives different results in a dashboard and in a scheduled job. What do you check?",
         "a": "First the time range. A dashboard passes its own range to a query that has none, and a job often falls back to a default. In Dynatrace, this is the last two hours. Then the time zone: a workflow uses UTC, and a dashboard uses the zone of the user. Then limits on the number of records and on the data that is read. I write the range into the query, so that both run the same question."},
        {"q": "How does DQL differ from SQL?",
         "a": "DQL is a pipeline. The commands run from top to bottom, and each one gets the table of the one before it. The schema comes at the time of reading, so a field that does not exist is null and not an error. The time range is a part of the fetch command. And DQL only reads. Filter early, summarize later, and sort at the end."},
        {"q": "What does the Dynatrace Operator do in a cluster?",
         "a": "It reads custom resources of the kind DynaKube and brings the cluster into the state that they describe. It starts an ActiveGate and the log module. Its webhook changes new Pods, so that OneAgent runs inside. Existing Pods stay as they are until they start again."},
        {"q": "How do you build a release gate from monitoring data?",
         "a": "I choose a few questions that users feel, such as the share of failed requests, each with a warning and a failure limit. A load test runs on a test system. The pipeline sends the start and the end of the test, and the check runs the queries for this time only. The pipeline stops when the worst result is a failure. I also test the gate with a bad release, because a gate that never fails is useless."}],
    "deeper": {"minutes": 6, "body": """Four more ways to a number that is quietly wrong.

- 1,000 records: a workflow gives back 1,000 records at most, if the query has no `limit`. A list with 1,000 rows is probably cut. A count with `summarize` is one record, so it does not have this problem.
- The time zone: a workflow uses UTC. A notebook uses the zone of the user. A range such as `-1d@d`, "since the start of yesterday", snaps to midnight. So it begins at a different hour in the two places. Set the zone in the action.
- `filter not` and `filterOut`: the two look the same. `filter not loglevel == "INFO"` drops the records with no level. `filterOut loglevel == "INFO"` keeps them. If your numbers do not add up, look here.
- A sample: with `samplingRatio: 100`, the query reads one of 100 records. You must multiply the count by 100, and rare errors can be missing. The result is only an estimate.

A workflow has an option "Fail on empty result". It sounds like the cure for a wrong name, but it does not help with a count. A `summarize` with no `by` always gives one record, and here it has the value 0. So the result is not empty.

What helps is a second condition. Let the workflow send the report only if the number of all payments is more than 0. If not, let it send a different message: "The report found no data." A person looks at this at once."""},
    "sources": [
        {"title": "Dynatrace: use DQL queries", "url": DQL + "dql-guide"},
        {"title": "Dynatrace: the action Execute DQL Query", "url": DT + "operate/default-workflow-actions/dql-query-workflow-action"},
        {"title": "Dynatrace: best practices for DQL", "url": DT + "best-practices/reference/dql-best-practices"},
        {"title": "Dynatrace: the operator and the DynaKube", "url": DT + "ingest/setup-on-k8s/deployment/application-observability"},
        {"title": "Dynatrace: automated release validation", "url": DT + "operate/quality-gates"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d62.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d62.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6): L["sections"][n - 1]["try"]["code"]["in"] = "ticketline-report"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
