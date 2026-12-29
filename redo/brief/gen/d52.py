"""Lesson d52, "Alarms with Prometheus and Alertmanager", one part for each chapter of the film. Run: python3 redo/brief/gen/d52.py

Each output comes from a run on the test Mac (Prometheus v3.16.0, Alertmanager v0.35.1, node exporter v1.12.0): the function out() copies it from
redo/brief/runs/d52/*.log, so the page and the log are always equal. The film: videos/story/d52. The files: labs/bookshop-watch.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d52_fig import WAIT
LAB = ROOT.parent / "labs/bookshop-watch"
code = lambda name: (LAB / name).read_text().rstrip()
PROM = "https://prometheus.io/docs/"


def out(cmd, shown=None, n=1, log="film", drop=()):
    """The n-th time that this command stands in the log, with its output. shown: the command as the page breaks it. Equal labels become '...'."""
    t, at = (ROOT / f"brief/runs/d52/{log}.log").read_text().split("\n"), 0
    for i, l in enumerate(t):
        if l == "$ " + cmd:
            at += 1
            if at == n:
                j = i + 1
                while j < len(t) and not t[j].startswith(("$ ", "## ", "# ")): j += 1
                o = [x.rstrip() for x in t[i + 1:j] if x.strip() and not any(d in x for d in drop)]
                o = [x.replace('device="tmpfs", fstype="tmpfs", instance="node-exporter:9100", job="node", ', "..., ").replace('device="tmpfs",device_error="",fstype="tmpfs",', "...,").replace('Full", mountpoint="/orders", sev', 'Full", ..., sev') for x in o]
                return "\n".join(["$ " + (shown or cmd)] + o)
    raise SystemExit(f"not in {log}.log ({n}): {cmd}")


term = lambda *a: "```text\n" + "\n".join(a) + "\n```"
X, A = "docker compose exec ", "/etc/prometheus/"
OLD, NEW = 'node_filesystem_avail{mountpoint="/orders"}', 'node_filesystem_avail_bytes{mountpoint="/orders"}'
SIZE = 'node_filesystem_size_bytes{mountpoint="/orders"}'
STATE = "python3 ask.py 'count by (alertname, alertstate) (ALERTS)'"
ask = lambda q, *b, **k: out(f"python3 ask.py '{q}'", *b, **k)
two = lambda q, end="": f"python3 ask.py '\n  {q}\n  / {SIZE}{end}'"
CHECK, TEST = X + f"prometheus promtool check rules {A}alarms/bookshop.yml", X + f"prometheus promtool test rules {A}tests/bookshop_test.yml"
CHECK2, TEST2 = CHECK.replace(" promtool", " \\\n  promtool"), TEST.replace(" promtool", " \\\n  promtool")
LOGS = "docker compose logs --tail 3 receiver"
SIL = X + 'alertmanager amtool silence add alertname=CopyDown --duration=30m --comment="new version of the shop"'
SIL2 = X + 'alertmanager \\\n  amtool silence add alertname=CopyDown \\\n  --duration=30m --comment="new version of the shop"'

S0 = """Ask for the metric alone, with no limit, when an alarm never rings. This one question finds the most frequent fault:

""" + term(ask(OLD), out("curl -s localhost:9100/metrics | grep 'filesystem_avail.*orders'"), ask(NEW)) + """

The three points stand for labels that are equal in both outputs. The first name does not exist, so the answer is `no rows`. The page of the node exporter shows the real name.

This page writes large numbers in a short form. `e+08` means: move the point eight places to the right. So `1.0481664e+08` is 104,816,640, about 105 million bytes.

The node exporter changed many names in version 0.16.0, in 2018. The unit is now a part of the name:

| Old name | New name |
|---|---|
| `node_filesystem_avail` | `node_filesystem_avail_bytes` |
| `node_filesystem_size` | `node_filesystem_size_bytes` |
| `node_memory_MemAvailable` | `node_memory_MemAvailable_bytes` |
| `node_cpu` | `node_cpu_seconds_total` |

Old articles and old answers on the internet still have the names of the left column. A dashboard with such a name is empty, and somebody sees it. An alarm with such a name is only quiet.

Where can you see the state of a rule? The page `localhost:9090/alerts` shows each rule. A green rule is `inactive`. This means: the query gives no rows now. It does not mean that the query is right."""

S1 = """Write the query first, then the limit, then the file. A query is a question to Prometheus. A comparison in PromQL works as a filter: it keeps the rows for which it is true.

""" + term(ask(NEW + " / " + SIZE, two(NEW)), ask(NEW + " / " + SIZE + " < 0.10", two(NEW, " < 0.10"))) + """

0.9996 means that almost 100 percent is free. This is not less than 0.10, so the second question gives `no rows`. The alarm is not active.

This is the complete rule, still with the old names:

```yaml prometheus/alarms/bookshop.yml:7
""" + code("prometheus/alarms/bookshop.yml").split("\n\n")[0] + """
```

| Key | What it is |
|---|---|
| `groups` | The list of the groups in the file. Prometheus checks the rules of one group together, one after the other |
| `alert` | The name of the alarm |
| `expr` | The query with its limit. Each row is one alarm. The upright line behind it says: the text goes on in the lines below |
| `for` | How long the row must stay before the alarm rings |
| `labels` | Words for machines. Alertmanager reads `severity` |
| `annotations` | Words for the person who gets the message |

In the summary, `$value` is the result of the query, and `humanizePercentage` makes a percent number of it. `{{ $labels.instance }}` writes a label into the text.

An alarm has three states:

| State | It means |
|---|---|
| `inactive` | The query gives no row |
| `pending` | The row is there, but the time of `for` is not over |
| `firing` | The time is over. Prometheus sends the alarm out |

If the row is away at one check, the alarm goes back to `inactive`, and the time begins again. With no `for`, the alarm is `firing` at the first check.

Prometheus also keeps the active alarms as a metric with the name `ALERTS`. So a query can ask for them, and `no rows` means that no alarm is active. In the box, `count by (alertname, alertstate)` counts the alarms for each name and each state."""

S2 = """Check the form of the file, and then test what the rule does. These are two different commands, and only the second one finds the wrong name.

""" + term(out(CHECK, CHECK2)) + """

This is the complete test. The first part gives invented numbers. The second part says which alarm must come, and when:

```yaml prometheus/tests/bookshop_test.yml:12
""" + code("prometheus/tests/bookshop_test.yml") + """
```

`interval` is the time between two numbers, so `50 50 5 5` are the minutes 0, 1, 2 and 3. For a counter, there is a short form: `0+60x40` begins at 0 and adds 60, forty times. `0x12` is a 0, and then twelve more of them. The label `alertname` is not in `exp_labels`, because it stands above. All other labels must be there.

The test against the rule with the old names:

""" + term(out(TEST, TEST2)) + """

`exp` is what the test expects, and `got:[]` means that no alarm came. The command ends with the exit code 1, so a pipeline stops at it.

And now the same test, but with the old names in its numbers:

""" + term(out("grep series: prometheus/tests/bookshop_test.yml", drop=("input_series",)), out(TEST, TEST2, 2)) + """

It is green, and the alarm can still never ring. A test compares the rule only with your numbers. So **copy each name from the page of the exporter, and not from the rule.**"""

S3 = """Give each alarm the label `severity`, and let one route read it. This is the complete file of Alertmanager:

```yaml alertmanager/alertmanager.yml:9
""" + code("alertmanager/alertmanager.yml") + """
```

An alarm begins at the top. Then Alertmanager compares its labels with each line `matchers` below `routes`. The first line that fits takes it. If no line fits, the receiver at the top gets it. So no alarm is lost because of a label that nobody expected.

A `webhook` is a web address that gets the message as JSON. Alertmanager also knows many real services, such as email, Slack and PagerDuty. Their keys do not belong into this file in a repository: the settings also accept a path to a file with the key.

Check the file, and ask where an alarm goes:

""" + term(out(X + "alertmanager amtool check-config /etc/alertmanager/alertmanager.yml", X + "alertmanager amtool check-config \\\n  /etc/alertmanager/alertmanager.yml"),
           out(X + "alertmanager amtool config routes test severity=page", X + "alertmanager amtool \\\n  config routes test severity=page"),
           out(X + "alertmanager amtool config routes test severity=ticket", X + "alertmanager amtool \\\n  config routes test severity=ticket")) + """

Then let the alarm ring one time, on the full way. In the lab, a large file fills the small disk:

""" + term(out(X + "redis fallocate -l 95M /data/big-file", drop=("06:", "07:", "08:", "09:", "10:", "11:", "12:", "13:", "14:")), out(STATE, n=2), out(STATE, n=3), out("docker compose logs receiver")) + """

The message came @@WAIT@@ seconds after the file. The clock of the containers shows the time UTC.

Why does it take up to 195 seconds? Each wait has a setting:

- 15 seconds at most until the next visit: `scrape_interval`
- 15 seconds at most until the next check of the rule: `evaluation_interval`
- 120 seconds in the state `pending`: `for: 2m`
- 30 seconds for more alarms of the group: `group_wait`
- 15 seconds more when one check does not run, for example on a busy computer

The first four are 180 seconds. In six more runs, the message came after 163 to 177 seconds. These are the numbers that you change when an alarm must be faster. Begin with `for`, because it is the longest one.

On a real server, do not fill the disk. Write `< 1.00` in place of `< 0.10`, wait for the message, and set the limit back. The number in the message is then the real free space. In the test, it was @@FREE@@."""

S4 = """Read one message for one cause, and not one for each alarm. Two copies of the shop stop, and this is all that the receiver gets:

""" + term(out(STATE, n=4), out(LOGS)) + """

The line `group_by: [alertname]` puts alarms with the same name together. Three times control the messages:

| Setting | Normal value | It is the time |
|---|---|---|
| `group_wait` | 30 seconds | Before the first message of a new group |
| `group_interval` | 5 minutes | Before news about the same group |
| `repeat_interval` | 4 hours | Before the same message comes again |

A silence stops the messages of an alarm for a time. The alarm itself goes on in Prometheus:

""" + term(out(SIL, SIL2), out(STATE, n=5), out(X + "alertmanager amtool alert query --silenced", X + "alertmanager amtool alert query --silenced").replace(" does not answer", " ...").replace("Summary" + 30 * " ", "Summary" + 18 * " ")) + """

The answer of the first command is the id of the silence. No message came to the receiver in this time. `amtool silence expire` with this id ends the silence early.

A silence fits labels, so look at your labels before you make one. `alertname=CopyDown` stops all copies. `alertname=CopyDown instance=shop2:8000` stops only one. A silence with only `severity=page` stops each call, also the one for the full disk.

There is one more way to get fewer messages: `inhibit_rules` in the same file. Such a rule stops an alarm while another one is `firing`. An example: when the full server is down, nobody needs a message about each program on it."""

S5 = """Write a second rule that rings when the number is missing. The function `absent()` gives one row when its query has no rows:

""" + term(ask(f"absent({OLD})"), ask(f"absent({NEW})")) + """

The old name gives a row, and the real name gives none. So this rule goes below the two others:

```yaml prometheus/alarms/bookshop.yml:2
""" + (ROOT / "brief/runs/d52/missing.txt").read_text().strip("\n") + """
```

In the test, the node exporter stopped, and this came to the tickets:

""" + term(out("docker compose logs --tail 2 receiver", log="late")) + """

Three rules look almost the same, but each one finds another fault:

| Rule | It rings when |
|---|---|
| `up == 0` | A target of the list does not answer |
| `absent(up{job="node"})` | No target with this name is in the list |
| `absent(node_..._bytes{...})` | The target answers, but this number is not there |

When a number goes away, the rule waits for the next visit: there Prometheus sees that the exporter does not answer. After a restart of Prometheus, an old number can count for up to five minutes more.

`absent()` needs a fixed query. It cannot say which of ten disks is missing, because it only knows the labels that you write. So write one rule for each important number, not one for all.

Who watches Prometheus itself? A dead Prometheus sends no alarm. So one small check must run outside of it, for example at your cloud provider."""

S6 = """In a cluster, write the rule as an object, and give it the label that Prometheus looks for. The object contains the same rule as the file. These are its first lines:

```yaml kubernetes/prometheusrule.yaml:2
""" + "\n".join(code("kubernetes/prometheusrule.yaml").split("\n")[2:12]) + """
```

Why an object, and not a file? A file that you change in a Pod is gone when a new Pod starts. The cluster keeps its objects. But Prometheus reads only files, so a program must stand between the two.

Such a program is called an operator: it reads objects, and does the work of a person for one other program. The Prometheus Operator reads each `PrometheusRule`, and writes the rule files of Prometheus. The test ran with the Helm chart `kube-prometheus-stack`, and the name of the release was `monitoring`. The label `release` was missing at first:

""" + term(*[out(c, log="kube") for c in ("kubectl apply -f kubernetes/prometheusrule.yaml", "curl -s localhost:9090/api/v1/rules | jq -r '.data.groups[].name'", "kubectl -n shop get events")]) + """

The second command prints the groups of rules that Prometheus knows. After three minutes it printed nothing, and no event told why. A cluster can have more than one Prometheus, so each one has a filter for its rules. This command shows for which label this Prometheus looks:

""" + term(out("kubectl -n monitoring get prometheus -o jsonpath='{.items[0].spec.ruleSelector}'", "kubectl -n monitoring get prometheus \\\n  -o jsonpath='{.items[0].spec.ruleSelector}'", log="kube"),
           out("kubectl -n shop label prometheusrule bookshop release=monitoring", "kubectl -n shop label prometheusrule bookshop \\\n  release=monitoring", log="kube")) + """

About 30 seconds later, the group `bookshop` was there. The label comes from the chart, not from Kubernetes. Another installation can look for another label, or for all rules.

The same fault exists for a `ServiceMonitor`, the object that adds a target. So look at the page Rules after a new rule, and at the page Targets after a new target."""

S7 = """Make an alarm only when a person must do something. For all other numbers, a graph is enough.

| Question | If the answer is no |
|---|---|
| Does a customer feel it now, or soon? | Make a ticket or a graph |
| Can the person do something about it? | Make no alarm |
| Did the alarm ring one time, on the full way? | It is not ready |
| Does the summary say what is wrong, and where? | Write it again |

The disk alarm shows why the limit matters. At 95 of 100 megabytes, the shop still took orders. With the last 5 megabytes gone, it did not:

""" + term(out("curl -X POST localhost:8000/pay", log="late"), out("curl localhost:8000/", log="late")) + """

The front page still says `open`. So a check of the front page does not see this fault either.

Ten percent is a good start for a small disk. For a disk of ten terabytes, ten percent is one terabyte, and this is not urgent. Then ask how fast the disk fills. The function `predict_linear` draws the line of the last hours on, and the rule rings when the line meets zero in the next hours."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


FILES = "export COMPOSE_FILE=compose.yaml:compose.watch.yaml:compose.query.yaml:compose.alarm.yaml"
a = lambda q: f"python3 ask.py '{q}'"
START = "START=$(date +%s)\n"
wait = lambda name: f'until docker compose logs --since $START receiver \\\n  | grep -q "RINGS {name}"; do sleep 5; done\n'
NEWLOG = "docker compose logs --since $START receiver"
T0 = step("Ask with the old name and with the new one", 6,
    ["Open the folder `labs/bookshop-watch` in the terminal.",
     "Run the first two lines of the box. The shop, Prometheus and Alertmanager start. The first start also builds the image.",
     "Run the next two lines. They wait for the first visit, and ask with the old name.",
     "Run the last two lines. They show the page of the node exporter, and ask with the new name.",
     "Open `localhost:9090/alerts` in the browser. Look at the color of `DiskAlmostFull`."],
    "`no rows` for the old name. Then one line from the exporter, and a row with about 105 million bytes. In the browser, the broken rule is green.",
    FILES + "\ndocker compose up -d --wait\nsleep 30\n" + a(OLD) + "\ncurl -s localhost:9100/metrics | grep 'filesystem_avail.*orders'\n" + a(NEW))
T1 = step("Put a limit behind a query", 5,
    ["Run the first query. It is the free part of the disk, a number from 0 to 1.",
     "Before you run the second query, say if a row comes back.",
     "Run the third query. Its limit is above the number, so the row comes back. This is an alarm.",
     "Run the last line. No alarm is active, because the rule in the file has the old names."],
    "First a number near 1. Then `no rows`, then the number again, and then `no rows`.",
    two(NEW) + "\n" + two(NEW, " < 0.10") + "\n" + two(NEW, " < 1.10") + "\n" + STATE)
T2 = step("Let a test find the wrong name", 8,
    ["Run the first command. It checks the form, and finds no fault.",
     "Run the second command. The test fails, because no alarm came.",
     "Open `prometheus/alarms/bookshop.yml`. In the rule `DiskAlmostFull`, add `_bytes` to both names.",
     "Run the test again. When it is green, run the last command."],
    "`SUCCESS: 2 rules found`, then `FAILED` with `got:[]`. After your change, the same test says `SUCCESS`.",
    CHECK2 + "\n" + TEST2 + "\n" + TEST2 + "\ndocker compose restart prometheus")
T3 = step("Let the alarm ring", 8,
    ["Run the first command. It says who gets an alarm with this label.",
     "Run the next two lines. They keep the time, and fill the small disk.",
     "Run the line with `until`. It asks for the message every 5 seconds, and it stops when the message is there: after about three minutes.",
     "In this time, open `localhost:9090/alerts`. Load the page again some times, and look at `DiskAlmostFull`: first `pending`, then `firing`.",
     "Run the last three lines. They show the state and the message, and remove the large file."],
    "`pager`, then a wait. After it `firing`, and `PAGER: one message, 1 alarm` with about 4.9% free. No message after 5 minutes? Press Ctrl+C, and run the test of part 3 again: the rule still has an old name.",
    "docker compose exec alertmanager amtool \\\n  config routes test severity=page\n" + START + "docker compose exec redis fallocate -l 95M /data/big-file\n" + wait("DiskAlmostFull") + STATE + "\n" + NEWLOG + "\ndocker compose exec redis rm /data/big-file")
T4 = step("Two alarms, one message, and a silence", 8,
    ["Run the first three commands. They stop two copies of the shop, and wait for the message: about two minutes.",
     "In this time, look at `CopyDown` on the page `localhost:9090/alerts`. It has two alarms.",
     "Run the next line. Count the messages, and the alarms in it.",
     "Run the line with `silence add`, then the line with `silence query`. They make a silence, and show its end and its reason.",
     "Run the last line. The two copies start again."],
    "`TICKETS: one message, 2 alarms`, with one line for each copy. The message `OVER DiskAlmostFull` of part 4 can stand above it. Then the id of the silence, and a table with one row.",
    START + "docker compose stop shop2 shop3\n" + wait("CopyDown") + NEWLOG + "\n" + SIL2 + "\ndocker compose exec alertmanager amtool silence query\ndocker compose start shop2 shop3")
T5 = step("Write the rule for a missing number", 8,
    ["Run the first line. The function `absent` gives a row for the old name.",
     "Add the third rule from above at the end of `prometheus/alarms/bookshop.yml`. Keep the spaces at the left.",
     "Run the next three commands. The check must find three rules. The last one waits 30 seconds, because the new Prometheus must visit the exporter one time.",
     "Run the lines from `START` to `until`. They stop the exporter, and wait about three minutes. In this time, read the part about Kubernetes.",
     "Run the last two lines. They show the message, and start the exporter again."],
    "One row with the value 1, then `SUCCESS: 3 rules found`. The message goes to the tickets: `RINGS DiskNumberMissing`.",
    a(f"absent({OLD})") + "\n" + CHECK2 + "\ndocker compose restart prometheus\nsleep 30\n" + START + "docker compose stop node-exporter\n" + wait("DiskNumberMissing") + NEWLOG + "\ndocker compose start node-exporter")
T7 = step("Fill the disk to the end", 4,
    ["Run the first line. It writes until the small disk of the lab is full. The error message is right here.",
     "Run the next three lines. They wait until the last free page of the disk is used. Then you pay, and open the front page.",
     "Run the next three lines. They remove the file, and you pay again.",
     "Run the last line. It removes the containers and all numbers."],
    "`payment failed`, but the front page says `Bookshop: open`. After the file is away, the payment is good again.",
    "docker compose exec redis dd if=/dev/zero of=/data/big-file bs=1M\nsleep 20\ncurl -X POST localhost:8000/pay\ncurl localhost:8000/\ndocker compose exec redis rm /data/big-file\nsleep 5\ncurl -X POST localhost:8000/pay\ndocker compose down -v")

FILM = "The film and the lesson diagram show this picture already. The part adds a table, the real outputs and the exact words."
doc = lambda t, u: {"title": t, "url": u if u.startswith("http") else PROM + u, "kind": "docs"}
RULES, UNIT = doc("Prometheus: alerting rules", "prometheus/latest/configuration/alerting_rules/"), doc("Prometheus: tests for rules", "prometheus/latest/configuration/unit_testing_rules/")
AMC, AMO = doc("Alertmanager: configuration", "alerting/latest/configuration/"), doc("Alertmanager: groups, silences and inhibition", "alerting/latest/alertmanager/")
NODE, FUNCS = doc("Node exporter 0.16.0: the new names", "https://github.com/prometheus/node_exporter/releases/tag/v0.16.0"), doc("Prometheus: query functions", "prometheus/latest/querying/functions/")
OPER, PRACT = doc("Prometheus Operator: alarms", "https://prometheus-operator.dev/docs/developer/alerting/"), doc("Prometheus: what to alert on", "practices/alerting/")
Q = ["Why is an alarm green when its disk is full?", "What makes an alarm of a query?", "How do you find a wrong name before the night?", "The alarm goes out. Who gets the call?",
     "What happens when many alarms come at one time?", "Which alarm rings when no number comes?", "How does the rule get into a cluster?", "When is all this too much?"]
H = [("The alarm that never rang", [1, 6], "3.96", S0, T0, "The old and the new names are a table."),
     ("A query with a limit", [7, 9], "9.96", S1, T1, FILM),
     ("Test it before you need it", [10, 12], "12.96", S2, T2, FILM),
     ("Who gets the call", [13, 15], "15.96", S3, T3, None),
     ("One message, and a silence", [16, 17], "16.96", S4, T4, FILM),
     ("An alarm for no number", [18, 18], "18.96", S5, T5, "Three rules with the same question are a table."),
     ("The same on Kubernetes", [19, 21], "20.96", S6, None, FILM),
     ("When you need it", [22, 24], "24.96", S7, T7, "Four questions with one answer each are a table.")]
REFS = [[NODE], [RULES], [UNIT], [AMC], [AMO, AMC], [FUNCS], [OPER], [PRACT]]
SECTIONS = []
for i, (h, steps, still, body, box, nofig) in enumerate(H):
    s = {"h": h, "steps": steps, "still": still, "body": body, "q": Q[i], "refs": REFS[i],
         "next": Q[i + 1] if i < 7 else "The alarm calls Leo now. But where does he look first, at night, with one minute of time? The lesson [A dashboard that you read in one minute](#d53) builds this page."}
    if box: s["try"] = box
    s.update({"no_figure": nofig} if nofig else {"figure": WAIT})
    SECTIONS.append(s)

L = {
    "id": "d52", "format": 2, "title": "Alarms with Prometheus and Alertmanager", "minutes": 85, "film": "d52-concept", "terminal": {"dir": "bookshop-watch", "branch": ""},
    "lead": "Priya cannot order her book, because the disk of the order database is full. The team has an alarm for this. But its rule asks for a number with an old name, so it never rang, and nobody knew.",
    "goal": "By the end, you can write an alert rule, test it with invented numbers, and send its alarm to the right person. You can also find a rule that can never ring.",
    "before": [
        {"id": "d51", "idea": "The answer `no rows` is not zero. A wrong name gives `no rows` too, and no error."},
        {"id": "d50", "idea": "An exporter is a small helper that shows numbers for a program with no such page. The node exporter shows the numbers of a server."},
        {"id": "d49", "idea": "A page calls a person now. A ticket waits for the morning."}],
    "warmup": {
        "q": "A rule asks for a metric that does not exist. What does Prometheus show on its page Alerts?",
        "options": ["A red rule with an error", "A green, inactive rule", "A yellow, pending rule", "The rule is not on the page"],
        "answer": 1,
        "why": "The query gives no rows, and a rule with no rows is inactive. The page shows it in green, the same as a rule for a healthy disk. Part 3 finds the fault with a test."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares the alarm with a hospital at night.\n\nThe device at the bed is the rule: it measures one thing, and it beeps. The desk of the nurses is Alertmanager: it decides who gets the call. Twenty beeps after a power fault make one call, and this is called grouping. The note \"planned test, do not call\" is a silence. This picture stops at one place. A nurse sees a device that is not connected, but Alertmanager does not see a rule that can never ring.",
    "in_your_world": "You meet alert rules in the repository of your team, and in the ready charts for Kubernetes. Their folder often has the name `rules` or `alerts`. The tests with `promtool` run in the pipeline of the same repository. Grafana can also make alarms of its own. The questions stay the same: does the query give a row, how long, and who gets the message?",
    "mistake": "The usual mistake is to copy a rule from an article, run `promtool check rules`, and trust the word `SUCCESS`. The command checks only the form. Put the query without its limit into Prometheus. If the answer is `no rows`, the rule can never ring.",
    "compare": {
        "title": "Which check finds which fault?",
        "head": ["Check", "It finds", "It does not find"],
        "rows": [["`promtool check rules`", "A wrong form, a wrong PromQL sign", "A name that does not exist"],
                 ["`promtool test rules`", "A wrong limit, a wrong time, a wrong name", "A wrong name in the test itself"],
                 ["`amtool config routes test`", "A label that goes to the wrong receiver", "A receiver that does not answer"],
                 ["One real ring", "Each fault on the full way", "A name that changes later"]],
        "note": "The last gap needs a rule with `absent()`. It watches the number each day."},
    "worked": {
        "title": "When does the pager ring?",
        "steps": [
            {"say": "Leo wants to know how long the way takes. The disk goes under 10 percent at 15:00:00."},
            {"say": "Prometheus visits the node exporter every 15 seconds. In the worst case, it sees the new number 15 seconds later.", "code": "15:00:15   Prometheus has the number", "lang": "text"},
            {"say": "It checks the rule every 15 seconds too. Then the alarm is `pending`.", "code": "15:00:30   pending", "lang": "text"},
            {"say": "`for: 2m` adds two minutes.", "code": "15:02:30   firing", "lang": "text"},
            {"say": "Alertmanager waits 30 seconds for more alarms of the same group.", "code": "15:03:00   the message goes out", "lang": "text"},
            {"say": "So the message comes after three minutes at most, if each check runs on time. In the test it was @@WAIT@@ seconds. For a disk, this is fast enough. When payments fail, Leo takes a shorter `for`."}]},
    "lab": {
        "title": "Write an alarm for failed payments", "minutes": 25,
        "files": ["labs/bookshop-watch/prometheus/tests/payments_test.yml", "labs/bookshop-watch/prometheus/alarms/bookshop.yml", "labs/bookshop-watch/compose.alarm.yaml"],
        "run": FILES + "\ndocker compose up -d --wait\nT=/etc/prometheus/tests/payments_test.yml\ndocker compose exec prometheus promtool test rules $T\n"
               "docker compose exec prometheus promtool test rules $T\ndocker compose restart prometheus\n" + START + "curl -X POST \"localhost:8000/test?fail=50\"\n" + wait("PaymentsFail") + NEWLOG + "\ndocker compose down -v",
        "steps": ["Read `prometheus/tests/payments_test.yml`. It says what the alarm `PaymentsFail` must do.",
                  "Run the commands above up to the first test. It fails, because the rule is not there.",
                  "Write `prometheus/alarms/payments.yml` with one rule. It rings when more than 5 percent of the payments fail for one minute.",
                  "Run the test until it is green, then restart Prometheus.",
                  "Let it ring: the page `/test` makes half of the payments of one copy fail. The line with `until` waits two to three minutes for the message, so look at the alarm on `localhost:9090/alerts` in this time. Then run the last two lines: they show the message, and remove all containers."],
        "hints": ["Begin the file with `groups:`, `- name: payments` and `rules:`, as in `bookshop.yml`.",
                  "The query is a division: the rate of the payments with a code `5..`, by the rate of all payments. Use the window `[1m]`.",
                  "The test wants the label `severity: page`, and a summary with `{{ $value | humanizePercentage }}`."],
        "done_when": "The test says `SUCCESS`, and the receiver prints `PAGER: one message, 1 alarm` with `RINGS PaymentsFail`. One of three copies fails half of its payments, so expect about 17 percent. In our runs, the message said 14 to 19 percent."},
    "drill": {
        "title": "Play the clock of a rule", "minutes": 4,
        "prompt": "Close this page. A rule rings when less than 10 percent is free, with `for: 3m` and one check each minute. The free space in percent is, from minute 0 on: 12, 9, 8, 11, 9, 8, 7, 6. Write down: in which minutes is the alarm `pending`? In which minute is it `firing`?",
        "answer": {"lang": "md", "src": "1. It is pending in minutes 1 and 2. In minute 3 the value is 11, so the time begins again.\n2. It is pending again in minutes 4, 5 and 6.\n3. In minute 7, three minutes are over: the alarm is `firing`.\n4. With no `for`, it rings in minutes 1 and 2, and again from minute 4 on."}},
    "recap": ["An alert rule is a query with a limit. Each row that comes back is one alarm.",
              "A healthy disk and a wrong name both give `no rows`, and the rule is green.",
              "`for` is the time before an alarm rings: first pending, then firing.",
              "`promtool check rules` reads the form. `promtool test rules` finds a wrong name, if the test has the real one.",
              "Alertmanager decides who gets the message. It makes groups, and it stops silenced alarms.",
              "A rule with `absent()` rings when no number comes."],
    "quiz": [
        {"q": "The rule `DiskAlmostFull` is green for a year, and `promtool check rules` says SUCCESS. What do you know about it?",
         "options": ["The disk was never almost full", "The rule works", "Only that its form is right and that its query gives no rows", "The names of the metrics exist"], "answer": 2,
         "why": "No rows can mean a healthy disk or a wrong name. The check reads only the form."},
        {"q": "You write a rule test. From where do you copy the names of the metrics?",
         "options": ["From the rule, so that both are equal", "From the page `/metrics` of the exporter", "From an article", "You can invent them"], "answer": 1,
         "why": "If the rule has a wrong name and the test has the same one, the test is green and proves nothing. The exporter has the real names."},
        {"q": "An alarm has `for: 5m`. The limit is broken for four minutes, then it is good at one check, then it is broken again. When does the alarm ring?",
         "options": ["After one more minute", "At once", "After five more minutes", "Never"], "answer": 2,
         "why": "At the good check, the alarm goes back to inactive. The five minutes begin again."},
        {"q": "Thirty copies of an app stop at one time. `group_by` is `[alertname]`. How many messages come first?",
         "options": ["Thirty", "One, with all alarms that came in the time of `group_wait`", "None, because a group is silent", "One for each server"], "answer": 1,
         "why": "All alarms have the same name, so they are one group. Alarms that come later are in the next message, after `group_interval`."},
        {"q": "The query for the error share gives `no rows` on a day with no error. You want a line at zero. What do you add?", "from": "d51",
         "options": ["`or vector(0)` around the errors", "A longer window", "`absent()` around the full query", "`for: 5m`"], "answer": 0,
         "why": "`or vector(0)` takes a zero when the left side has no rows. `absent()` turns the answer around: it is for an alarm, not for a graph."}],
    "terms": [
        {"term": "Alert rule", "plain": "A query with a limit and a name. Each row of its answer is one alarm."},
        {"term": "Pending and firing", "plain": "Pending: the limit is broken, but the time of `for` is not over. Firing: the time is over, and the alarm goes out."},
        {"term": "Rule test", "plain": "A file with invented numbers, and the alarm that must come. The tool is `promtool test rules`."},
        {"term": "Alertmanager", "plain": "The program that decides who gets a message, when, and how often."},
        {"term": "Route and receiver", "plain": "The receiver is the place for messages. The route reads the labels, and chooses the receiver."},
        {"term": "Grouping", "plain": "Alarms with an equal label go out as one message."},
        {"term": "Silence", "plain": "A planned pause for an alarm, with an end, a name and a reason."},
        {"term": "PrometheusRule", "plain": "An object in Kubernetes that contains rules. The Prometheus Operator gives them to Prometheus."}],
    "commands": [
        {"cmd": "promtool check rules alarms/bookshop.yml", "what": "Check the form of a file with rules."},
        {"cmd": "promtool test rules tests/bookshop_test.yml", "what": "Run the rules with invented numbers."},
        {"cmd": STATE, "what": "Show which alarms are pending or firing."},
        {"cmd": "amtool config routes test severity=page", "what": "Ask who gets an alarm with this label."},
        {"cmd": "amtool silence add alertname=CopyDown --duration=30m --comment=\"new version\"", "what": "Pause one alarm for 30 minutes."},
        {"cmd": "kubectl get prometheusrule -A --show-labels", "what": "Show all rules in a cluster, with their labels."}],
    "explain_back": {
        "prompt": "The head of the bookshop asks: \"We paid for an alarm system. Why did nobody get a call on Saturday, and how do you know that it works now?\" Answer in four sentences.",
        "answer": "The alarm asked for a number with an old name, and the system does not treat a missing number as an error. So the alarm was green all the time, but it could never ring. We repaired the name, and now a test with invented numbers runs before each change. We also filled a test disk one time, and the message came to the pager after about three minutes."},
    "interview": [
        {"q": "What is the difference between Prometheus and Alertmanager?",
         "a": "Prometheus collects the numbers and checks the rules, so it says that something is wrong. Alertmanager gets the firing alarms and decides about the messages: it groups them, stops silenced ones, and takes the route to a receiver. Many Prometheus servers can use one Alertmanager, so the rules for calls are in one place."},
        {"q": "What does `for` do, and how do you choose its value?",
         "a": "The condition must be true at each check for this time, and only then is the alarm `firing`. It stops alarms for short peaks. The value is a choice between speed and calm. For failed payments I take one or two minutes. For a disk that fills slowly, I can take ten."},
        {"q": "How do you know that an alarm works?",
         "a": "I put the query without the limit into Prometheus, and look for a row. I write a test with promtool, with names from the exporter. And I let it ring one time on the full way, to see that the message arrives. For a number that can disappear, I add a rule with `absent()`."},
        {"q": "You apply a PrometheusRule, and the rule does not appear. What do you check?",
         "a": "First the labels: the object Prometheus has a `ruleSelector`, and the rule must have these labels. With kube-prometheus-stack, this is often `release` with the name of the Helm release. Then the `ruleNamespaceSelector`, and then the log of the Operator, for example for a wrong PromQL."}],
    "deeper": {"minutes": 5, "body": """What happens when an alarm goes on and off again? The free space is at the limit, and each log line changes the side:

```text
9.9%  10.1%  9.8%  10.2%  9.9%
```

With `for: 2m`, this alarm never rings, because it goes back to inactive each time. With no `for`, it rings and stops again and again. Two settings help:

- Take a calmer number. `avg_over_time(...[10m])` is the average of the last ten minutes, and it does not jump.
- Use `keep_firing_for`. The alarm stays firing for this time after the last broken check, so one good value does not end it.

```yaml
        for: 2m
        keep_firing_for: 10m
```

A restart of Prometheus is a second case. In the lab, you restart it after each change. An alarm with `for: 2m` that is `pending` at this moment begins again at zero. When `for` is ten minutes or more, Prometheus reads the time before the restart from its own metric `ALERTS_FOR_STATE`, and does not begin again.

You can also load the rules with no restart. Start Prometheus with `--web.enable-lifecycle`, and send a POST to `/-/reload`. If the new file has a fault, the old rules stay active, and the log says why."""},
    "sources": [{"title": x["title"], "url": x["url"]} for x in (RULES, UNIT, AMC, AMO, PRACT)],
}
try:
    L["stage"] = json.loads((ROOT / "content/stage/d52.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

VALUES = {}
exec((ROOT / "brief/runs/d52/values.txt").read_text())
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 8): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-watch"
t = json.dumps(L, indent=1, ensure_ascii=False)
for k, v in VALUES.items(): t = t.replace(f"@@{k}@@", v)
assert "@@" not in t, t[t.index("@@") - 40:t.index("@@") + 40]
target = ROOT / "content/lessons/d52.json"
target.write_text(t + "\n")
print("wrote", target.relative_to(ROOT))
