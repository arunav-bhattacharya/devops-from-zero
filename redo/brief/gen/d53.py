"""Lesson d53, "A dashboard that you read in one minute", one part for each chapter of the film. Run: python3 redo/brief/gen/d53.py

Each output comes from a run on the test Mac (Grafana 13.3.0, Prometheus v3.16.0): the function out() copies it from
redo/brief/runs/d53/film.log, so the page and the log are always equal. The film: videos/story/d53. The files: labs/campus.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d53_fig import GAP
LAB = ROOT.parent / "labs/campus"
code = lambda name: (LAB / name).read_text().rstrip()
bare = lambda name: "\n".join(l.split("  #")[0].rstrip() for l in code(name).split("\n") if not l.lstrip().startswith("#"))
GD = "https://grafana.com/docs/grafana/latest/"


def out(cmd, shown=None, n=1, log="film", drop=()):
    """The n-th time that this command stands in the log, with its output. shown: the command as the page breaks it."""
    t, at = (ROOT / f"brief/runs/d53/{log}.log").read_text().split("\n"), 0
    k = cmd.count("\n") + 1
    for i in range(len(t)):
        if "\n".join(t[i:i + k]) == "$ " + cmd:
            at += 1
            if at == n:
                j = i + k
                while j < len(t) and not t[j].startswith(("$ ", "## ", "# ")): j += 1
                return "\n".join(["$ " + (shown or cmd)] + [x.rstrip() for x in t[i + k:j] if x.strip() and not any(d in x for d in drop)])
    raise SystemExit(f"not in {log}.log ({n}): {cmd}")


term = lambda *a: "```text\n" + "\n".join(a) + "\n```"
SH = '''sum(rate(campus_responses_total{service="courses", code=~"5.."}[1m]))
  / sum(rate(campus_responses_total{service="courses"}[1m]))'''
ASK = f"python3 ask.py '\n  {SH}'"
WAIT = "python3 ask.py --wait '\n  " + SH + " > 0.9'"
UP = "docker compose up -d --wait"
SRC = "grafana/provisioning/datasources/prometheus.yaml"
DSQ = lambda e, step, frm: "curl -X POST localhost:3000/api/ds/query -H 'Content-Type: application/json' -d '" + json.dumps({"queries": [{"refId": "A", "datasource": {"uid": "prometheus"}, "expr": e, "range": True, "intervalMs": step, "maxDataPoints": 1000}], "from": frm, "to": "now"}, separators=(",", ":")) + "' | jq -r '.results.A.frames[0].schema.meta.executedQueryString'"
said = lambda c: "\n".join(out(c).split("\n")[1:])

S0 = """Look at the old page first, and try to find the answer in it. This command shows that the lab works:

""" + term(out("curl localhost:8000/"), out("curl localhost:8000/courses/7")) + """

The campus has three small programs, the services `courses`, `library` and `homework`. Each one counts its answers, and [Prometheus collects these counts](#d50) every 15 seconds.

A dashboard is a page with pictures of such numbers. A person opens it to see if all is well. The old dashboard of the campus has one graph with 44 lines:

| What is wrong | What it does to the reader |
|---|---|
| 44 lines on one scale | A small line lies on the floor, below a large one |
| No unit | 0.9 can be a time, a share or a count |
| Two lines with the name `value` | The reader cannot ask for the right one |
| One color for all lines | The list below the graph does not help |

The new page starts from three questions, and each one has a reason:

| Question | Why the person on call asks it |
|---|---|
| Is it broken? | If not, the work is done |
| Since when? | Then you can ask what changed in this minute |
| Where? | You must know which part to repair |

A line that answers none of the three does not belong on this page. It can still be useful: ask Prometheus for it on the day when you need it."""

S1 = """Give Grafana one address, and it can draw each number that Prometheus has. Grafana is a program with a web page. It keeps your questions, sends them to other programs, and draws the answers.

An entry with such an address is a data source. In the lab, it is a file:

```yaml """ + SRC + """:7
""" + bare(SRC).strip("\n") + """
```

| Line | What it says |
|---|---|
| `name` | The name in the lists of Grafana |
| `type` | The language that Grafana must speak: here PromQL |
| `uid` | A fixed short name. The dashboards use it, so `name` can change |
| `url` | The container `prometheus`, port 9090 |
| `isDefault` | A new panel takes this source, if you choose no other one |
| `timeInterval` | How often Prometheus collects. Part 5 needs it |

Why is `localhost` wrong in the line `url`? Grafana runs in a container of its own. There, `localhost` is this container, and no Prometheus is in it.

Grafana keeps no measurements. Stop Prometheus, and ask Grafana if it is well:

""" + term(out("docker compose stop prometheus"), out("curl localhost:3000/api/health")) + """

Grafana still works, but its panels have nothing to draw. They say `No data`, and the box of the errors is green also now. So a color alone is not an answer. When a panel is empty, look at three places, in this order: does Prometheus run, does it have the number, is the question right?"""

S2 = """Build one number before you build a page. First ask for the number in the terminal:

""" + term(out("docker compose stop redis"), out(ASK, log="share")) + """

`redis` is the store of the courses, a small database. Without it, 11 of 12 requests fail, because only the front page needs no store. And 11 / 12 is about 0.917. In the lab, the number moves a little, between 0.915 and 0.919. The upper line of the question counts the failed requests, and the lower line counts all. This is the [error share](#d51).

In Grafana, a question with its picture is a panel. The box below builds one. These are the pictures that you need most:

| Picture | Its question |
|---|---|
| Stat | How much is it now? One large number |
| Time series | How does it change? A line |
| Table | Which one of many? |
| Bar gauge | Who has the most? |

A new panel shows 0.917 in green. This green says nothing. Two settings repair it.

**The unit** says what a number means. It changes the picture, not the number in Prometheus:

| Number | Unit in Grafana | The panel shows |
|---|---|---|
| 0.917 | Percent (0.0-1.0) | 91.7% |
| 91.7 | Percent (0-100) | 91.7% |
| 0.1 | seconds (s) | 100 ms |
| 6 | requests/sec (rps) | 6 req/s |

Take care with the two kinds of percent. With the wrong one, 0.917 becomes 0.917%, and this looks like a good day.

**The threshold** is a limit with a color. A new panel has one at 80, in red. Grafana compares it with the number in Prometheus, not with the 91.7 on the page. A share is never more than 1, so it never gets there. Write your own limits in the same way: 0.01 for one percent, and 0.05 for five.

How do you choose a limit? Ask what a person must do there. Below 1 percent: nothing. From 1 percent: look. From 5 percent: act now. If nobody has to do anything, take no color.

Both directions have a cost. With a lower limit, a person acts, and the fault was gone already. With a higher one, many students wait before somebody acts."""

S3 = """Put the answer to the first question at the top, and at the left. A phone shows the panels one below the other, and the left one comes first.

The first row has four numbers. These are their questions in `campus.json`. The three points stand for `campus_responses_total{service="$service"}`:

| Panel | Question | Unit |
|---|---|---|
| Errors | failed requests / all requests | Percent |
| Requests | `sum(rate(...[1m]))` | req/s |
| Time (95 of 100), or p95 | `histogram_quantile(0.95, ...)` | seconds |
| Does it answer? | `min(up{...})` | yes or no |

Each number closes a gap of another one:

- If a cable breaks, no request arrives. Then `Errors` must divide zero by zero. The box is empty, and no number is over a limit, so it stays green. Only `Requests` says why: 0.0.
- If each answer needs ten seconds, `Errors` can still say 0%. Only the time shows it.
- `up` is 1 when Prometheus can visit the service. In the lab it stays 1 while 91.7% of the requests fail, because the program itself runs. So never read it alone.

These three things, requests, errors and time, are also known as the RED method: rate, errors, duration.

What if nothing failed until now? Then no counter with a code `5..` exists, and the question gives no rows. The panel says `No data`, and a tired reader does not know if this is good. The file uses `or`, as in [Questions to Prometheus with PromQL](#d51). Here the question stands in three lines, and in the file it is one line:

```promql campus.json:2
(sum(rate(campus_responses_total{service="$service", code=~"5.."}[1m]))
  or 0 * sum(rate(campus_responses_total{service="$service"}[1m])))
  / sum(rate(campus_responses_total{service="$service"}[1m]))
```

If the first line has no rows, the second one gives a zero. Now a good day says 0.0%, in green.

The second row shows errors, requests and time as lines, over the last 30 minutes. With 5 minutes, the start of the fault can be gone. With a full day, one minute is too small to see. A vertical jump gives you the minute. Compare it with the list of your releases."""

S4 = """Write `$__rate_interval` as the window in each question of a graph. Do not write a fixed time there.

A graph is made of points. For each point, Prometheus answers the question one time, and looks back over the window. The way between two points is the step. Grafana chooses it from the time on the screen and the width of the graph. These steps come from the graphs of the lab, which have about 1,000 points:

| Time on the screen | Step | Window `[1m]` sees |
|---|---|---|
| 30 minutes | 15 seconds | All |
| 24 hours | 1 minute | All, but only just |
| 7 days | 10 minutes | 1 minute of 10 |
| 30 days | 30 minutes | 1 minute of 30 |

Grafana can say what it asked. This is the same question for both times, and `...` stands for the name of the counter:

```text
""" + "30 minutes   " + "@@Q30@@" + "\n" + "7 days       " + "@@Q7@@" + """
```

`$__rate_interval` is the larger one of these two times:

- the step and one visit of Prometheus: 10 minutes and 15 seconds;
- four visits of Prometheus: 1 minute.

Why four visits? `rate()` needs at least two values in the window, and one visit can fail. This is why the data source has the line `timeInterval`: without it, Grafana does not know your 15 seconds.

A script of the lab invents numbers for seven days, with one fault of four minutes. The highest error share that the two graphs show:

| Window | Highest point |
|---|---|
| `[1m]` | @@P1@@ |
| `[$__rate_interval]` | @@P2@@ |

The real share was 91.7% in these four minutes. The long window mixes them with six good minutes, so the peak is lower. A long graph shows that something happened. Then make the time shorter, and read the real number.

For the large numbers of the first row, `[1m]` is right. They ask only for now."""

S5 = """Answer "where?" in two ways: a table for the pages of one service, and a list for the services.

The table has one line for each path. A path is the part of an address after the name, for example `/courses/7`. With the store stopped, the closed row at the bottom shows this:

@@TABLE@@

What do the broken lines have in common? This is the next question of a person on call. Here, both pages read from the store.

For the services, the page has a variable: a place with a name in each question. At the top of the page, you choose what goes into it.

```text
{service="$service"}  in the file
{service="library"}   your choice
```

Grafana fills the list with this question: `label_values(campus_responses_total, service)`. It asks Prometheus for all values of the label `service`. So a new service comes into the list by itself.

| You want | Write in the question |
|---|---|
| One service at a time | `service="$service"` |
| Some services, or `All` | `service=~"$service"` |

Why the other sign? For two services, Grafana writes `library|homework` into the place. This is a pattern, and only `=~` reads patterns. With `=`, the panel is empty.

The choice also stands in the address of the page: `localhost:3000/d/campus?var-service=library`. Put such a link into the message of your alarm. Then the page opens with the right service."""

S6 = """Save the page as a file, and let Grafana read the file. Then the page is not lost with the disk of one computer, and each change has a name and a reason.

Behind the picture, a dashboard is a text in the format JSON: names with their values, one inside the other. This is a piece of the panel `Errors`:

```json grafana/dashboards/campus.json:4
@@PANEL@@
```

Check the form, and save the file in Git:

""" + term(out("jq empty grafana/dashboards/campus.json"), out("git add grafana"), out('git commit -m "Dashboard for the campus"')) + """

`jq empty` prints nothing when the form is right. With a missing comma, it says where the problem is:

""" + term(out("jq empty grafana/dashboards/campus.json", n=2, drop=("[exit",))) + """

The comma is missing at the end of the line before. Such a file does not break the page: in the test, Grafana wrote an error into its log and went on with the old version.

One more small file says where the dashboards are. Provisioning means that Grafana gets such things from files, at its start:

```yaml grafana/provisioning/dashboards/campus.yaml:6
""" + bare("grafana/provisioning/dashboards/campus.yaml").strip("\n") + """
```

| Line | What it says |
|---|---|
| `allowUiUpdates: false` | The button Save in the browser does not change this page |
| `updateIntervalSeconds: 30` | Grafana looks for a new file every 30 seconds. A change of a page can wait so long, and looking more often is only work |
| `path` | The folder, as the container sees it |

So how do you change the page? Click Edit and try it in the browser. When it is good, click Save. Grafana says that it cannot save, and shows the new JSON. Copy it into the file, and open a [pull request](#d23)."""

S7 = """Build a page of your own only for an app that your team must repair. For the rest, something simpler is enough:

| You want | Take |
|---|---|
| One answer, one time | The page Query of Prometheus |
| A page for a database or a web server | A ready dashboard from grafana.com |
| A call at night | An alarm. A page calls nobody |
| Is our app well? | Your own page with three rows |

A ready dashboard can have many more panels than you need. Keep the ones that answer your three questions.

How do you know that a page is good? The person who built it cannot say this. Break something on a test system, give the page to a colleague, and count the seconds. Then ask which panel was not clear.

And how often must the page ask again? The lab says every 15 seconds, the same time as the visits of Prometheus. Faster gives the same numbers, and only more work for Prometheus."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


GOOD = "python3 ask.py --wait '\n  sum(rate(campus_responses_total{service=\"courses\"}[1m])) > 5'"
T0 = step("Find the answer on the old page", 8,
    ["Open the folder `labs/campus` in the terminal.",
     "Run the first line. It starts all containers. The first start also builds the image.",
     "Run the next two commands. The first one waits until Prometheus has numbers. The second one stops the store of the courses.",
     "Run the last command. It waits until most requests fail.",
     "Open `localhost:3000/d/campus-old` in the browser. Search for the line at 0.9, and count the seconds."],
    "A number above 0.9 in the terminal. On the page, two lines have the name `value`, and one of them is at about 0.9.",
    UP + "\n" + GOOD + "\ndocker compose stop redis\n" + WAIT)
T1 = step("See that Grafana keeps no numbers", 5,
    ["Open `localhost:3000/d/campus`. This is the new page.",
     "Run the two commands. The first one stops Prometheus. The answer of the second one says that Grafana itself is well.",
     "Reload the page in the browser. Each panel says `No data` and has a small red sign.",
     "Start Prometheus again: `docker compose start --wait prometheus`. Then reload the page. The numbers are back."],
    "`\"database\": \"ok\"` from Grafana while Prometheus is stopped. After the start, the old numbers are there too, because Prometheus has them on its disk.",
    "docker compose stop prometheus\ncurl localhost:3000/api/health")
T2 = step("Build the panel Errors", 12,
    ["Run the commands. They make sure that the store is stopped, and ask for the error share.",
     "Open `localhost:3000/login`. Sign in with the user `admin` and the password `admin`, and click Skip. This is right only on your own computer.",
     "Open `localhost:3000/dashboard/new`. Click the picture below Panel, then Configure visualization. Click Code, paste the question (the two lines inside the quotes), and click Run queries.",
     "Click All visualizations, then Stat. The number is green. At the right, write the title `Errors`, and choose the unit `Percent (0.0-1.0)`.",
     "Go down to Thresholds. Write 0.05 in place of 80. The number gets red."],
    "First about 0.917 in green, then about 91.7% in green, and at the end 91.7% in red. Click Back and Save, if you want to keep the page.",
    "docker compose stop redis\n" + WAIT)
T3 = step("Read the four numbers", 5,
    ["Open `localhost:3000/d/campus`, and read the first row. Say in one sentence what is wrong.",
     "Run the two commands. The store starts, and the second command waits until no request fails.",
     "Look at the page again. `Errors` is green, and the line of the second row shows both minutes: the start and the end of the fault.",
     "Say what `Errors` and `Requests` show when no student comes. Then run `docker compose stop students`, and look at the page after one minute.",
     "Start the students again: `docker compose start students`."],
    "With no students, `Errors` is empty and green, and `Requests` says 0.0. The time is different on each computer. With the store stopped, a quiet Mac showed 95 ms. A busy one showed 414 ms, as in the film.",
    "docker compose start redis\npython3 ask.py --wait '\n  sum(rate(campus_responses_total{service=\"courses\", code=~\"5..\"}[1m])) == 0'")
T4 = step("Lose a fault, and find it again", 6,
    ["Run the first two commands. They make the numbers of seven days, and give them to Prometheus.",
     "Run the third command. Prometheus starts again, and reads them.",
     "Open `localhost:3000/d/windows`. The two graphs show the same numbers. Only the window is different.",
     "At the top right, choose Last 30 days in place of Last 7 days. Then look at the peak again."],
    "The upper graph is flat at 0%. The lower one has a peak three days ago. On 30 days, the peak is lower, about 12%, because the window is longer.",
    "python3 make_week.py > prometheus/week.txt\ndocker compose exec prometheus promtool \\\n  tsdb create-blocks-from openmetrics --quiet \\\n  /etc/prometheus/week.txt /prometheus\ndocker compose restart prometheus")
T5 = step("Find the place of the fault", 6,
    ["Run the first two commands. The store stops again, and the second one waits for the errors.",
     "On `localhost:3000/d/campus`, click the row `Where?`. Read which pages fail.",
     "At the top, choose `library`, and then `homework`. Look at `Errors` each time.",
     "Run the last command. It asks Prometheus for the names in the list."],
    "`/courses` and `/courses/<id>` have 100%, and `/` has 0%. The two other services have 0%. The last command gives three rows.",
    "docker compose stop redis\n" + WAIT + "\npython3 ask.py 'count by (service) (campus_responses_total)'")
T6 = step("Change the page through its file", 8,
    ["Open `grafana/dashboards/campus.json` in your editor. Find the first `\"title\": \"Errors\"`, and write `\"title\": \"Failed requests\"` there. Save the file.",
     "Run the commands. `jq` prints nothing when the form is right. The loop asks Grafana each second, 40 times at most, until the new title is there.",
     "Reload the page in the browser. Then sign in, click Edit and Save, and read why Grafana does not save.",
     "Take your change back: `git checkout grafana/dashboards/campus.json`."],
    "`the new page is there`, after about 30 seconds at most. If nothing comes, the new title is not in the file. In the browser: `This dashboard cannot be saved from the Grafana UI because it has been provisioned from another source.`",
    "jq empty grafana/dashboards/campus.json\nfor n in $(seq 40); do \\\n  curl -s localhost:3000/api/dashboards/uid/campus \\\n  | grep -q 'Failed requests' \\\n  && echo \"the new page is there\" && break; \\\n  sleep 1; done")

FILM = "The film and the lesson diagram show this picture already. The part adds tables, the real outputs and the exact words."
doc = lambda t, u: {"title": t, "url": u if u.startswith("http") else GD + u, "kind": "docs"}
BEST, SOURCES, THRESH, UNITS = doc("Grafana: good dashboards", "visualizations/dashboards/build-dashboards/best-practices/"), doc("Grafana: data sources", "datasources/"), doc("Grafana: thresholds", "visualizations/panels-visualizations/configure-thresholds/"), doc("Grafana: units and other settings", "visualizations/panels-visualizations/configure-standard-options/")
RATE, PROV, CREATE = doc("Grafana: variables and the rate interval for Prometheus", "datasources/prometheus/template-variables/"), doc("Grafana: provisioning", "administration/provisioning/"), doc("Grafana: make a dashboard", "visualizations/dashboards/build-dashboards/create-dashboard/")
Q = ["What must a page say in the first minute?", "Where does Grafana get its numbers?", "How does a number say that it is bad?", "Which numbers say that it is broken, and since when?",
     "Why is a fault not on a long graph?", "Which part is broken?", "How do you keep the page, and change it?", "When do you need your own page?"]
H = [("Three questions first", [1, 4], "4.96", S0, T0, "Faults and questions with one reason each are tables."),
     ("Grafana asks, Prometheus answers", [5, 9], "8.96", S1, T1, FILM),
     ("A number with a unit and a limit", [10, 15], "15.96", S2, T2, FILM),
     ("Two rows: is it broken, since when", [16, 18], "16.96", S3, T3, FILM),
     ("A window that grows with the graph", [19, 21], "21.96", S4, T4, None),
     ("One page for all services", [22, 25], "24.96", S5, T5, FILM),
     ("Keep the page in Git", [26, 29], "28.96", S6, T6, FILM),
     ("When you need it", [30, 32], "32.96", S7, None, "Four cases with one answer each are a table.")]
REFS = [[BEST], [SOURCES], [CREATE, UNITS, THRESH], [BEST], [RATE], [RATE], [PROV], [BEST]]
SECTIONS = []
for i, (h, steps, still, body, box, nofig) in enumerate(H):
    s = {"h": h, "steps": steps, "still": still, "body": body, "q": Q[i], "refs": REFS[i],
         "next": Q[i + 1] if i < 7 else "The page says that the courses are broken, and since when. But what did the program itself say in this minute? The lesson [Logs beside the graphs with Loki](#d54) puts its words beside the lines."}
    if box: s["try"] = box
    s.update({"no_figure": nofig} if nofig else {"figure": GAP})
    SECTIONS.append(s)

L = {
    "id": "d53", "format": 2, "title": "A dashboard that you read in one minute", "minutes": 80, "film": "d53-concept", "terminal": {"dir": "campus", "branch": ""},
    "lead": "Iris gets an alarm in the evening. Her page has forty-four lines and no unit, so she needs twenty-five minutes for an answer that was there from the start. This lesson builds a page that says it in one minute.",
    "goal": "By the end, you can build a dashboard that says if an app is broken, since when, and where. You can also keep it as a file in Git.",
    "before": [
        {"id": "d50", "idea": "Prometheus visits each program again and again, and keeps its numbers. A label, such as `service`, says to whom a number belongs."},
        {"id": "d51", "idea": "The error share is the failed requests divided by all requests. `rate()` looks back over a window, for example `[1m]`. And p95 is the time that 95 of 100 requests do not exceed."},
        {"id": "d21", "idea": "`docker compose up` starts all containers of one file, and `docker compose stop` stops one of them."}],
    "warmup": {
        "q": "A graph in Grafana shows the last seven days. Where are these numbers?",
        "options": ["In the database of Grafana", "In Prometheus. Grafana asks for them each time", "In the file of the dashboard", "In your browser, from the first visit"],
        "answer": 1,
        "why": "Grafana keeps the questions and the pictures, but no measurements. Part 2 stops Prometheus, and the page is empty."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the dashboard with the weather map on television.\n\nThe sun or the storm is the first row: one look, and you know. The degrees are the units. The red field of a storm warning is a threshold, a limit with a color. Your own region is the list at the top of the page. This picture stops at one place: the weather map also shows tomorrow. A dashboard shows only what was measured until now.",
    "in_your_world": "Your team has a Grafana, or a page in its cloud that works in the same way. Look at the page that the alarm links to. Is the first number the one that a customer feels? Has each panel a unit? Which file does the page come from, and who reads its changes? If nobody knows the file, the page lives only in one database.",
    "mistake": "The usual mistake is to add one more panel after each incident. Each one is right, and after a year the page has forty. Nobody can read it at night. Before you add a panel, ask which of the three questions it answers. If it answers none, make a second page, or keep only the question.",
    "compare": {
        "title": "Which setting helps the reader?",
        "head": ["Setting", "Without it", "With it"],
        "rows": [["Title", "`value`", "Errors"], ["Unit", "0.917", "91.7%"], ["Threshold", "Green, because 0.917 is under 80", "Red from 5%"],
                 ["`or 0 * ...`", "No data", "0.0%"], ["`$__rate_interval`", "A short fault is not on the graph", "A peak"], ["Variable", "Three pages for three services", "One page"]],
        "note": "None of these settings changes a number in Prometheus. They change only what a person understands."},
    "worked": {
        "title": "How large is the step of a graph?",
        "steps": [
            {"say": "Alice looks at 30 days on a graph with room for about 1,000 points. What does her window see?"},
            {"say": "30 days have 43,200 minutes. Divide them by the points.", "code": "43,200 / 1,000 = 43 minutes", "lang": "text"},
            {"say": "Grafana takes a round number near it. In the lab, it asked with a step of 30 minutes.", "code": "@@Q24@@", "lang": "text"},
            {"say": "With the fixed window `[1m]`, each point looks at one minute. The other minutes are not seen.", "code": "30 - 1 = 29 minutes not seen", "lang": "text"},
            {"say": "The rate interval takes the step and one visit of 15 seconds. This is the `30m15s` above, and no minute is lost."}]},
    "lab": {
        "title": "Repair a page with four faults", "minutes": 25,
        "files": ["labs/campus/grafana/dashboards/practice.json", "labs/campus/check_page.py", "labs/campus/README.md"],
        "run": UP + "\npython3 check_page.py grafana/dashboards/practice.json",
        "steps": ["Run the two commands. The first one starts the campus. The second one reads the file of the page, and names its four faults.",
                  "Open `localhost:3000/d/practice`. It has four panels, and each one has one fault.",
                  "Repair them in your editor, one after the other. Save the file, and look at the page after 30 seconds.",
                  "Run `jq empty grafana/dashboards/practice.json`, and then the check again, until it says `0 faults`.",
                  "Stop the store: `docker compose stop redis`. After one minute, `Errors` on your page must be red. At the end, remove all containers and numbers: `docker compose down -v`."],
        "hints": ["The limits stand below `thresholds`, in `steps`. The number is a share, so five percent is 0.05.",
                  "`campus.json` has the same panels with the right settings. Compare the lines `unit` and `expr`.",
                  "In a graph, the window is `[$__rate_interval]`. In the question of a large number, `[1m]` can stay."],
        "done_when": "`check_page.py` says `4 panels, 0 faults`. With the store stopped, `Errors` is red and says about 91.7%. When you choose `library`, all four panels change."},
    "drill": {
        "title": "Read a page in one minute", "minutes": 4,
        "prompt": "Close this page. A dashboard says this:\n\n Errors: green, with no number. Requests: 0.0 req/s. Time: empty. Does it answer? yes.\n\nThe line of the requests fell from 6 to 0 at 14:20. Write down: is it broken? Since when? Where do you look first, and why not in the app?",
        "answer": {"lang": "md", "src": "1. Yes, it is broken. The students get nothing, although no request fails.\n2. Since 14:20, because the line of the requests falls there.\n3. Look at the way to the app first: the name, the network, the server in front of it. The app answers the visits of Prometheus, so the program runs.\n4. `Errors` is empty, because zero divided by zero has no answer. An empty box is not good news, also when it is green."}},
    "recap": ["A dashboard answers three questions in one minute: is it broken, since when, and where.",
              "Grafana asks and draws. The numbers stay in Prometheus.",
              "A panel is one question with one picture. Its unit says what the number means.",
              "A threshold is a limit with a color. A new panel has it at 80, and this is wrong for a share.",
              "In a graph, the window is `$__rate_interval`. A variable makes one page for all services.",
              "The page is a JSON file in Git, and Grafana loads it at its start."],
    "quiz": [
        {"q": "All panels are empty. `localhost:3000/api/health` says that Grafana is well. What do you check first?",
         "options": ["If the disk of Grafana is full", "If Prometheus runs, because Grafana asks it for each number", "If the file of the dashboard is in Git", "If the browser is new"], "answer": 1,
         "why": "Grafana keeps no measurements. If its source does not answer, it has nothing to draw."},
        {"q": "A new panel shows an error share of 0.917 in green. Why?",
         "options": ["0.917 is a good value", "Prometheus sends the color", "The first limit of a new panel is 80, and a share is never more than 1", "Green means that the number is new"], "answer": 2,
         "why": "Each new panel has the limit 80. For a share, write 0.05. And give it the unit, so a person sees 91.7%."},
        {"q": "A fault of four minutes is on the graph of 30 minutes, but not on the graph of seven days. The question has the window `[1m]`. What do you do?",
         "options": ["Make Prometheus collect faster", "Write `[$__rate_interval]` as the window", "Write `[7d]` as the window", "Give the graph a red limit"], "answer": 1,
         "why": "On seven days, the points are ten minutes apart, and each one looks at one minute. The rate interval is as wide as the gap."},
        {"q": "`Errors` is green and has no number. `Requests` says 0.0 req/s, at noon. What is true?",
         "options": ["All is well", "Nobody reaches the app, so no share exists", "The app is slow", "Grafana is broken"], "answer": 1,
         "why": "No request arrives, so there is nothing to divide. This is why the two numbers stand side by side."},
        {"q": "The error share gives no rows, because no request failed yet. What is the difference between `no rows` and 0?", "from": "d51",
         "options": ["There is none", "`no rows` means that no such number exists. 0 is a number", "`no rows` is an error in the question", "0 means that Prometheus is stopped"], "answer": 1,
         "why": "Before the first failure, no counter with a code `5..` exists. With `or 0 * ...`, the page shows a real zero, and the reader does not need to guess."}],
    "terms": [
        {"term": "Dashboard", "plain": "A page with pictures of numbers. A person looks at it to see if all is well."},
        {"term": "Grafana", "plain": "A program that asks other programs for numbers and draws the answers on a page."},
        {"term": "Data source", "plain": "One program that Grafana can ask, with its kind and its address."},
        {"term": "Panel", "plain": "One box on a dashboard: a question, and a picture for its answer."},
        {"term": "Threshold", "plain": "A limit that changes the color of a panel."},
        {"term": "Rate interval", "plain": "The window `$__rate_interval`. Grafana makes it as wide as the gap between two points."},
        {"term": "Dashboard variable", "plain": "A place with a name in the questions of a page. You choose its value in a list at the top."},
        {"term": "Provisioning", "plain": "Grafana reads its sources and dashboards from files, so nobody clicks them together."}],
    "commands": [
        {"cmd": UP, "what": "Start the campus, Prometheus and Grafana, and wait until they are ready."},
        {"cmd": "curl localhost:3000/api/health", "what": "Ask Grafana if it is well."},
        {"cmd": "python3 ask.py --wait 'up == 0'", "what": "Ask Prometheus each second until a row comes. This script belongs to the lab."},
        {"cmd": "jq empty grafana/dashboards/campus.json", "what": "Check the form of a JSON file. No answer is good."},
        {"cmd": "docker compose logs grafana | grep level=error", "what": "Find out why Grafana did not take a file."}],
    "explain_back": {
        "prompt": "The head of the university asks: \"You had a page with forty-four lines. Why did Iris need twenty-five minutes, and why are four numbers better?\" Answer in four sentences.",
        "answer": "The right number was on the old page, but it had no unit and no clear name, so Iris had to guess. The new page starts with the question that she has in the evening: is it broken? It says 91.7% errors, in red, and below it shows since when and where. Iris tested it with a fault that we made ourselves, and she had the answer in less than one minute."},
    "interview": [
        {"q": "What does Grafana store, and what does it not store?",
         "a": "It stores dashboards, users and settings, in a small database or in files. It does not store the measurements. For each panel, it sends the question to the data source, for example Prometheus, each time when somebody looks. So an empty page is usually a problem of the source or of the question."},
        {"q": "How do you build a dashboard for a person on call?",
         "a": "I start with three questions: is it broken, since when, and where. The first row has the error share, the requests, the time and `up`, as large numbers with units and with limits. The second row shows the same as lines. A closed row has the details. Then I make a fault on a test system, and a colleague who did not build the page reads it."},
        {"q": "Why do you use `$__rate_interval` and not `[5m]`?",
         "a": "The gap between two points of a graph grows with the time on the screen. If the window is shorter than the gap, a short fault falls between two points. `$__rate_interval` is at least as wide as the gap, and at least four visits of Prometheus."},
        {"q": "How do you stop changes that nobody reviewed?",
         "a": "The dashboards are JSON files in Git, and Grafana loads them by provisioning, with `allowUiUpdates: false`. In the browser I can try a change, but I cannot save it there. It goes into the file and through a pull request, and a check reads the form of the file."}],
    "deeper": {"minutes": 6, "body": """What happens when you copy a page out of Grafana, and put it into the folder? Two things can surprise you.

First the form. Grafana 13 knows two forms of the JSON. The old one begins with `title` and `panels`, as in the lab. The new one begins like an object of Kubernetes:

```json
{
  "apiVersion": "dashboard.grafana.app/v2",
  "kind": "Dashboard",
  "metadata": { "name": "campus" }
}
```

@@FORM@@

Then the dollar sign. In the YAML files of the provisioning, Grafana replaces `$NAME` with an environment variable. So a real dollar sign is written `$$` there. In the JSON file of a dashboard, `$service` stays as it is.

There is also a third way. The Foundation SDK of Grafana is a library: your program describes the page, and writes the JSON. This helps when you have fifty pages with the same rows. For one page, it is only more work.

And who may look? The lab permits everybody to look with no sign-in, because each port answers only on your own computer. A Grafana of a team needs a real sign-in. A dashboard shows how many customers you have, and where you are weak."""},
    "sources": [{"title": x["title"], "url": x["url"]} for x in (BEST, RATE, THRESH, PROV, CREATE)],
}
try:
    L["stage"] = json.loads((ROOT / "content/stage/d53.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

VALUES = {}
exec((ROOT / "brief/runs/d53/values.txt").read_text())
for q in ("Q30", "Q7", "Q24"): VALUES[q] = re.sub(r"campus_responses_total|week_responses_total", "...", VALUES[q])      # short, so the window stays in sight on a phone
b = json.loads(code("grafana/dashboards/campus.json"))["panels"][0]
piece = {"title": b["title"], "type": b["type"], "fieldConfig": {"defaults": {"unit": b["fieldConfig"]["defaults"]["unit"], "decimals": 1, "thresholds": {"steps": b["fieldConfig"]["defaults"]["thresholds"]["steps"]}}}}
panel = json.dumps(piece, indent=2)
for s in piece["fieldConfig"]["defaults"]["thresholds"]["steps"]:
    panel = panel.replace(json.dumps(s, indent=2).replace("\n", "\n" + " " * 10), json.dumps(s))
VALUES["PANEL"] = panel
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6): L["sections"][n - 1]["try"]["code"]["in"] = "campus"
t = json.dumps(L, indent=1, ensure_ascii=False)
for k, v in VALUES.items(): t = t.replace(f"@@{k}@@", json.dumps(v, ensure_ascii=False)[1:-1])
assert "@@" not in t, t[t.index("@@") - 40:t.index("@@") + 40]
target = ROOT / "content/lessons/d53.json"
target.write_text(t + "\n")
print("wrote", target.relative_to(ROOT))
