"""Lesson d54, "Logs beside the graphs with Loki", one part for each chapter of the film. Run: python3 redo/brief/gen/d54.py

Each output comes from a run (Loki 3.7.9, Alloy v1.21.3, Grafana 13.3.0): the function out() copies it from
redo/brief/runs/d54/film.log, so the page and the log are always equal. The film: videos/story/d54. The files: labs/campus-logs.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d54_fig import READ
LAB = ROOT.parent / "labs/campus-logs"
code = lambda name: (LAB / name).read_text().rstrip()
GD, LK = "https://grafana.com/docs/grafana/latest/", "https://grafana.com/docs/loki/latest/"
LOG = (ROOT / "brief/runs/d54/film.log").read_text().split("\n")


SHORT = 73


def out(cmd, shown=None, n=1, keep=None, cut=None, raw=0):
    """The n-th time that this command stands in the log, with its output. shown: the command as the page breaks it. keep: only the lines with this text, after a line `...`. cut: the length of a line."""
    at, k = 0, cmd.count("\n") + 1
    for i in range(len(LOG)):
        if "\n".join(LOG[i:i + k]) == "$ " + cmd:
            at += 1
            if at == n:
                j = i + k
                while j < len(LOG) and not LOG[j].startswith(("$ ", "## ", "clock ")): j += 1
                R = [x.rstrip() for x in LOG[i + k:j] if x.strip() and (not keep or keep in x)]
                R = [re.sub(r'\{"time": .*?"path": "[^"]*", ', "{... ", x) for x in R] if cut == SHORT else R      # the time and the page stand in the line, but the page is too narrow for them
                return "\n".join(["$ " + (shown or cmd)] + (["..."] if keep and not raw else []) + [x if not cut or len(x) <= cut else x[:cut - 4].rstrip() + " ..." for x in R])
    raise SystemExit(f"not in film.log ({n}): {cmd}")


said = lambda c, **k: "\n".join(out(c, **k).split("\n")[1:])
term = lambda *a: "```text\n" + "\n".join(a) + "\n```"
FILES = "docker compose -f compose.yaml -f compose.loki.yaml"
UP, UP2 = "docker compose up -d --wait", FILES + " up -d --wait"
UP2S = "docker compose -f compose.yaml \\\n  -f compose.loki.yaml up -d --wait"
DOWN = "docker compose -f compose.yaml \\\n  -f compose.loki.yaml down -v"
READY = "until curl -s localhost:3100/ready | grep -q '^ready'; do sleep 1; done"
H = '{service="homework"}'
COUNT = f"sum(count_over_time({H} |= \"ConnectionError\" [1m]))"
ALL = "docker compose logs"

S0 = """Before you add a new program, compare the two names and the two clocks that you have already. These two commands show them:

""" + term(out("docker compose ps --format '{{.ID}} {{.Service}}'", keep="homework"), out("docker compose logs -t --no-log-prefix --tail 2 homework", cut=73)) + """

The option `-t` puts the time of Docker in front of each line. It ends with `Z`, and so does the time that the program wrote. `Z` means UTC, the world time.

| Where you look | Name of the app | Clock |
|---|---|---|
| The graph in Grafana | `homework`, from `prometheus.yml` | Your own |
| The file of Docker on the server | @@ID@@... | UTC |
| The text of the line | no name | UTC |

On the evening of David, 17:15 in the graph was 16:15 in the log. To change UTC into your time, add the difference of your time zone. `date` prints your clock, and `date -u` prints the world time.

Three things to know about the difference:

- It changes in many countries two times a year. Paris is one hour ahead of UTC in winter, and two hours in summer.
- It can be half an hour too: India is five and a half hours ahead.
- UTC never jumps. This is why a program writes it. With a local clock, one hour comes two times in autumn, and nobody can put these lines into order.

On a Linux server, Docker keeps the lines in `/var/lib/docker/containers`, one folder and one file for each container. On a Mac, this folder is inside the small Linux computer of Docker. You see it only through Docker.

A line about one event is a log line. Here it is JSON: names with their values. A good line for a request has the time, the page, the result, how long it took, and the text of an error. It never has a password or a key."""

S1 = """Give your lines one or two labels, and leave everything else in the text. A label is a name with a value, such as `service="homework"`. All lines with the same labels are one stream.

| Value | Label? | Why |
|---|---|---|
| Service | Yes | Few values, and each question begins with it |
| System: live, test | Yes | Two or three values |
| Status | No | It is in the line, and `json` reads it |
| Student, order, address | No | Each new one makes a new stream |

The numbers multiply. Three services, two systems and two data centers are 3 × 2 × 2 = 12 streams. With 1,000 students as a label, they are 12,000.

A script of the lab sends the same 1,000 lines in both ways, and then 6,000:

""" + term(out("python3 wrong_label.py 1000"), out("python3 wrong_label.py 6000").replace("error 429: ", "error 429:\n  ").split(" when trying")[0] + " ...") + """

The limit of Loki is 5,000 streams at one time, if you do not change it. Do not make it larger. Take the bad label out.

What does Loki do with the text? It packs the lines of a stream together, about as a zip file does, and writes the pack to the disk. Lines of one stream look alike, so the pack is small. In the lab, a day with 67 MB of text needed about 8 MB on the disk. With one line in each stream, there is nothing to pack. The 1,000 lines with the bad label made 1,000 packs, and they needed about as much disk as the full day.

When you ask, Loki does two things:

1. It looks at its short list of labels, and takes the packs of the right streams and the right time.
2. It unpacks them, and reads each line."""

S2 = """Bring the lines to Loki with two small files: one for the containers, and one for Alloy, the collector.

`docker compose` can read two files. The second one adds to the first:

""" + term(out(UP2, UP2S, keep="alloy-1 Healthy"), out("curl localhost:3100/ready")) + """

Just after the start, the last command can say `Ingester not ready: waiting for 15s after being ready`. Wait, and ask again.

The file of Alloy has four blocks. Each one gives its result to the next one:

| Block | Its job |
|---|---|
| `discovery.docker` | Ask Docker which containers of this project run |
| `discovery.relabel` | Make our label from what Docker knows |
| `loki.source.docker` | Read each new line of these containers |
| `loki.write` | Send the lines to the address of Loki |

This is the second block, where the name comes from:

```text loki/config.alloy
""" + re.search(r'discovery\.relabel "campus" \{.*?\n\}', code("loki/config.alloy"), re.S)[0] + """
```

`source_labels` is the name that Compose wrote on the container. The long word ends with `compose_service`. `target_label` is our word. In `prometheus.yml` stands the same word: `labels: {service: homework}`. If one side says `app` and the other one `service`, nothing breaks. But then a person must translate again.

Grafana needs the address, as for each data source:

```yaml grafana/loki.yaml:7
""" + code("grafana/loki.yaml").split("\n", 1)[1].split("  #")[0].rstrip() + "\n" + code("grafana/loki.yaml").split("\n")[-1] + """
```

What happens when a part stops?

| Stopped | What the students feel | What you lose |
|---|---|---|
| Alloy | Nothing | Nothing at first. Docker keeps the lines, and Alloy goes on where it stopped |
| Alloy, and then you delete a container | Nothing | The lines that Alloy did not read |
| Loki | Nothing | Alloy tries again up to 10 times. After that, it gives up on these lines |

**Take care with one line of `compose.loki.yaml`:** `/var/run/docker.sock` is the door of Docker. Who can use this door can start each container, and so has all rights on the computer. The `:ro` behind it does not change this. So give it only to a program that you trust, and never open the port of Alloy to the internet."""

S3 = """Write each question in this order: shelf, text, fields. Then Loki reads as little as possible.

| Part | Example | Its meaning |
|---|---|---|
| Labels | `{service="homework"}` | Take these streams. Always needed |
| Contains | <code>&#124;= "store"</code> | Keep lines with this text |
| Contains not | `!= "/page"` | Drop lines with this text |
| Pattern | <code>&#124;~ "50[0-9]"</code> | Keep lines that fit the pattern |
| Fields | <code>&#124; json</code> | Read the names in the line |
| Compare | <code>&#124; status >= 500</code> | Keep lines with such a value |

The script `look.py` of the lab sends a question, and prints the newest lines. First the text alone:

""" + term(out(f"python3 look.py '{H} |= \"503\"'", cut=SHORT)) + """

`store` in the error is the small database of the homework, and it is stopped here. The first line is a good one, with the status 201. It is here because the student has the number 1503. So ask for the field:

""" + term(out(f"python3 look.py '{H} | json | status >= 500'", f"python3 look.py '{H}\n  | json | status >= 500'", cut=SHORT)) + """

The three points stand for the time and the page, which `look.py` prints too. The last row says how many lines Loki read for the answer. Look at it when a question is slow.

Four things that surprise people:

- Capital letters count. `|= "error"` finds `"error":`, but not `ConnectionError`. For both, write `|~ "(?i)error"`.
- Loki looks only at the time that you give it. `look.py` takes 15 minutes, and Grafana takes the time at the top of the page.
- `no lines` can mean that the label is wrong. First ask for the labels alone, and then add the rest.
- `| json` does not change the stored line. It reads the names each time you ask."""

S4 = """Use Explore for a question that you ask one time, and a dashboard for a question that comes back.

This is the way in Explore, from the point to the line:

1. At the left, choose Prometheus, and draw the error line of the service.
2. Click Split. At the right, choose Loki, and write the question for the failed lines.
3. Look at the chain sign beside the time. After a split, the two sides are linked: they always show the same time. If they are not, click it.
4. Draw with the mouse over the minutes where the line goes up. Both sides show only these minutes.
5. Turn the order of the lines, so that the oldest one stands at the top. Read the first ones.

The error of the campus has four parts:

| Part | Its meaning |
|---|---|
| `ConnectionError` | The kind of error: no connection |
| `Error -2` | The number of the system for "this name is not known" |
| `store:6379` | Where the program wanted to go: name and port |
| `Name or service not known` | Nobody has this name now |

In the network of Compose, a container has its name only while it runs. So an unknown name means here: the container `store` is stopped. With `Connection refused`, the container runs, but the program in it does not listen.

For the next evening, the lab has the page `localhost:3000/d/homework`. It has two panels, and both ask with the same label and the same time:

| Panel | Source | Question |
|---|---|---|
| Errors | Prometheus | failed requests / all requests of `homework` |
| Failed requests | Loki | <code>{service="homework"} &#124; json &#124; status >= 500</code> |

Keep the order: the graph above, the lines below. The eye goes from the jump down to the lines. And do not put all lines on the page. The good ones hide the bad ones."""

S5 = """Count log lines only for a reason that no counter knows. Then make the count an alarm.

""" + term(out(f"python3 look.py '{COUNT}'", f"python3 look.py 'sum(count_over_time(\n  {H} |= \"ConnectionError\" [1m]))'")) + """

This was asked while the store was stopped, and the answer is about 54. With the store back, it falls to `no answer` after a minute. `count_over_time` counts the lines of a window, here one minute. `sum` adds all streams together.

In Grafana, an alert rule has two boxes: a question, and a limit for its answer. This is the first rule in `grafana/alarm.yaml`, with only its important lines:

```yaml grafana/alarm.yaml
title: StoreAway
expr: sum(count_over_time(
  {service="homework"}
    |= "ConnectionError" [1m]))
type: threshold
evaluator: {type: gt, params: [5]}
for: 1m
noDataState: OK
```

| Line | Reason |
|---|---|
| `gt`, `[5]` | `gt` is "greater than": more than 5. One or two failures can be a short break. A stopped store makes about 54 in a minute |
| `for: 1m` | A break that ends in less than a minute does not call a person |
| `noDataState: OK` | No such line is good news |

The rule is asked every 10 seconds. Grafana takes only times that you can divide by 10. With 15 seconds, it did not start in our test.

What must happen when the answer is empty? You choose it for each rule:

| `noDataState` | Take it when |
|---|---|
| `OK` | The question looks for bad lines |
| `Alerting` | The question counts all lines, and silence is bad |
| `NoData` | You want a message of its own for this. This is the normal value |

So the second rule, `NoLines`, counts all lines of `homework` in two minutes, and it has `Alerting`. The lab shows both. The messages come to a script that plays a phone:

""" + term(out("docker logs campus-logs-messages-1", n=3)) + """

`RESOLVED` repeats the text of the alarm, but it means: this is over.

A contact point is the place for messages: an email address, a chat, or the address of a program. It is the same idea as the [receiver of Alertmanager](#d52). A notification policy says which alarm goes to which contact point. Here, all go to `phone`.

Which program gets which alarm? Keep the alarms on numbers in Prometheus, because they also ring when Grafana is stopped. Put the alarms on log lines into Grafana. Never make the same alarm in both."""

S6 = """Choose the tool by the question that people ask most. Loki reads the lines at the time of the question. Another kind of tool writes a list of all words when a line comes.

One day of the campus has 864,000 lines, invented by a script. They have the label `day="example"`, so they never stand between the real lines. One of them has the number of a lost parcel. With no service and no hour, Loki must read all of them. The day lies between 50 and 23 hours before now, so the question names these two times:

""" + term(out("python3 look.py --since 50h --until 23h '{day=\"example\"} |= \"8841\"'", "python3 look.py --since 50h --until 23h \\\n  '{day=\"example\"} |= \"8841\"'", n=2, cut=SHORT)) + """

""" + "@@SMALL@@" + """

| Your question | Take |
|---|---|
| Why did this app fail at 17:15? | Loki: you know the app and the time |
| Which app wrote this number, at any time? | A list of all words, for example Elasticsearch |
| How many, how fast, since when? | Prometheus |
| What did my one container say just now? | `docker compose logs --since 10m` |

The second kind has its price in memory and disk each day, also on days when nobody asks. The lesson [All logs in one place](#d55) builds it, and shows its list.

If you take Loki, decide three things on the first day:

- The labels: the same words as in Prometheus.
- The end date: the lab deletes lines after 7 days (`retention_period: 168h`), so you can still find a fault from five days ago. With no such line, Loki keeps them until the disk is full.
- Who can read: log lines show what people did. The lab has no sign-in, because its ports answer only on your own computer."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Find two names and two clocks", 6,
    ["Open the folder `labs/campus-logs` in the terminal.",
     "Run the first line. It starts the campus with Prometheus and Grafana. The first start also builds the image.",
     "Run the next two lines. Write down the number of the container `homework`, and the time in its newest line.",
     "Run the last two lines. Which of the two clocks belongs to the log?"],
    "A number such as `@@ID@@` beside `homework`. The time in the line ends with `Z`, and it is the time of `date -u`. If you live in the time zone of London, the two clocks can be equal in winter.",
    UP + "\ndocker compose ps --format '{{.ID}} {{.Service}}'\ndocker compose logs -t --no-log-prefix --tail 2 homework\ndate\ndate -u")
T2 = step("Bring the lines to Loki", 8,
    ["Run the first command. It adds Loki, Alloy and a script that plays a phone. The images need about 300 MB as a download.",
     "Run the second command. It waits until Loki is ready, usually about 20 seconds. If nothing comes after two minutes, press Ctrl+C, and read `docker logs campus-logs-loki-1`.",
     "Ask for the lines of the last minutes, with their labels.",
     "Run the last two commands. They wait one minute, and count the lines of the three services in this minute."],
    "Five lines with `{service=\"homework\"}` in front. The count is about 360 for the courses, 180 for the library and 60 for the homework.",
    UP2S + "\n" + READY + f"\npython3 look.py --wait --labels '{H}'\nsleep 60\npython3 look.py 'sum by (service) (count_over_time(\n  {{service=~\"courses|library|homework\"}}[1m]))'")
T1 = step("Calculate streams before you make them", 4,
    ["Take a paper. An app has 4 services, in 2 systems, on 3 servers. How many streams do these three labels make?",
     "Now somebody adds the label `customer`, with 500 values. Calculate again. Then run the line of the box, and compare your two numbers with it.",
     "Which label do you take out? Where does its value go?"],
    "4 × 2 × 3 = 24 streams. With the customers, up to 12,000. Take out `customer`, and write it into the line. In part 3 you start Loki, and the lab at the end shows its answer to too many streams.",
    "python3 -c 'print(4 * 2 * 3, 4 * 2 * 3 * 500)'")
T3 = step("Find the failed hand-ins", 8,
    ["Run the first command: a hand-in that works, for the student 1503.",
     "Run the next three. The store stops, David cannot hand in, and `sleep 2` gives his line the time to come to Loki.",
     "Ask for the text `503`. Find the line that does not belong there.",
     "Ask for the status. Then ask for the student 1042."],
    "The question for the text also gives the good line of the student 1503. The question for the status does not. The last one gives one line, with `ConnectionError`.",
    f"curl -X POST 'localhost:8000/hand-in?student=1503'\ndocker compose stop store\ncurl -X POST 'localhost:8000/hand-in?student=1042'\nsleep 2\npython3 look.py '{H} |= \"503\"'\npython3 look.py '{H} | json | status >= 500'\npython3 look.py '{H} | json | student = 1042'")
T4 = step("Go from the graph to the reason", 8,
    ["Run the two commands. The store is stopped, and a hand-in fails. Wait two minutes.",
     "Open `localhost:3000/d/homework`. Draw with the mouse over the place where the line goes up. The lines below change too.",
     "Open `localhost:3000/explore`, and do the five steps of this part. The two questions stand in the panels of the page.",
     "Leave the store stopped. The next box starts it again."],
    "The terminal says `error, try again`. In both places, the lines say `connecting to store:6379`.",
    "docker compose stop store\ncurl -X POST 'localhost:8000/hand-in?student=1042'")
T5 = step("Let both alarms ring", 12,
    ["Run the first two commands. The store stops, and the second one waits for the message, for about a minute and a half. If you have this message already, it comes at once.",
     "Start the store again.",
     "Before you run the next command, say what `StoreAway` does when Alloy is stopped. Then run it and the command after it, and wait for the message, for about four minutes. If it does not come after six minutes, press Ctrl+C, and look at the state of the two rules on `localhost:3000/alerting/list`.",
     "Start Alloy again, and wait four minutes. Then run the last command, and look at all messages. If `RESOLVED NoLines` is not there, wait one minute, and run it one more time."],
    "First `FIRING StoreAway`. While Alloy is stopped, `StoreAway` stays silent, and `FIRING NoLines` comes. At the end, both say `RESOLVED`.",
    "docker compose stop store\nuntil docker logs campus-logs-messages-1 | grep 'FIRING StoreAway'; do sleep 5; done\ndocker compose start --wait store\ndocker stop campus-logs-alloy-1\nuntil docker logs campus-logs-messages-1 | grep 'FIRING NoLines'; do sleep 5; done\ndocker start campus-logs-alloy-1\ndocker logs campus-logs-messages-1")
T6 = step("Let Loki read a full day", 6,
    ["Run the first command. It brings an invented day with 864,000 lines to Loki. This needs less than a minute.",
     "Search for the parcel 8841 in the full day.",
     "Do the same search in one hour of one service. Compare the last rows of the two answers."],
    "The first question finds the line in `library`, and reads 864,000 lines. The second one finds nothing, because the service is wrong. But it reads only a small part of the lines. On your computer, the times are different.",
    "python3 make_day.py\npython3 look.py --since 50h --until 23h \\\n  '{day=\"example\"} |= \"8841\"'\npython3 look.py --since 30h --until 29h \\\n  '{day=\"example\", service=\"homework\"} |= \"8841\"'")

FILM = "The film and the lesson diagram show this picture already. The part adds tables, the real outputs and the exact words."
doc = lambda t, u: {"title": t, "url": u, "kind": "docs"}
LABELS, OVER, LOGQL = doc("Loki: good labels", LK + "get-started/labels/bp-labels/"), doc("Loki: overview", LK + "get-started/overview/"), doc("LogQL: questions for log lines", LK + "query/log_queries/")
ALLOY, SOCK = doc("Alloy: read the logs of Docker", "https://grafana.com/docs/alloy/latest/reference/components/loki/loki.source.docker/"), doc("Docker: protect the access", "https://docs.docker.com/engine/security/protect-access/")
EXPL, NODATA = doc("Grafana: start with Explore", GD + "explore/get-started-with-explore/"), doc("Grafana: no data and errors", GD + "alerting/fundamentals/alert-rule-evaluation/nodata-and-error-states/")
CONTACT, RET, JSONF = doc("Grafana: contact points", GD + "alerting/fundamentals/notifications/contact-points/"), doc("Loki: delete old lines", LK + "operations/storage/retention/"), doc("Docker: the log files", "https://docs.docker.com/engine/logging/drivers/json-file/")
Q = ["Why does nobody find the line?", "How does Loki find a line with so few labels?", "How do the lines come to Loki, with the right name?", "How do you ask for the failed requests only?",
     "How do you get from a point in the graph to its reason?", "How do log lines call a person?", "When is Loki the right tool?"]
P = [("Two clocks that do not agree", [1, 6], "5.96", S0, T0, FILM), ("A shelf with a label", [7, 13], "11.96", S1, T1, FILM), ("Bring the lines to Loki", [14, 17], "15.96", S2, T2, FILM),
     ("Search with LogQL", [18, 21], "21.96", S3, T3, "The parts of a question are a table, because each one has the same three properties."), ("Graph and log side by side", [22, 23], "22.96", S4, T4, FILM),
     ("One alarm from the logs", [24, 27], "27.96", S5, T5, FILM), ("When you need it", [28, 32], "28.96", S6, T6, None)]
REFS = [[JSONF], [LABELS, OVER], [ALLOY, SOCK], [LOGQL], [EXPL], [NODATA, CONTACT], [OVER, RET]]
SECTIONS = []
for i, (h, steps, still, body, box, nofig) in enumerate(P):
    s = {"h": h, "steps": steps, "still": still, "body": body, "q": Q[i], "refs": REFS[i],
         "next": Q[i + 1] if i < 6 else "Loki reads the text at the time of the question. How does a store find a word at once, and what does this cost? The lesson [All logs in one place](#d55) builds such a store.", "try": box}
    s.update({"no_figure": nofig} if nofig else {"figure": READ})
    SECTIONS.append(s)

L = {
    "id": "d54", "format": 2, "title": "Logs beside the graphs with Loki", "minutes": 85, "film": "d54-concept", "terminal": {"dir": "campus-logs", "branch": ""},
    "lead": "David hands in his work at ten to six, and gets an error. The graph shows it since a quarter past five. The reason stands in a log with another name and another clock. This lesson brings the two together.",
    "goal": "By the end, you can bring log lines to Loki, find the reason for a point in a graph, and count lines for an alarm.",
    "before": [
        {"id": "d53", "idea": "Grafana asks other programs, such as Prometheus, and draws the answers. A data source is one such program, with its address."},
        {"id": "d50", "idea": "Prometheus keeps numbers. A label, such as `service`, says to whom a number belongs, and each new value of a label makes a new row."},
        {"id": "d52", "idea": "An alert rule is a query with a limit and a time. A receiver is the place that gets the message."}],
    "warmup": {
        "q": "You search ten million log lines for one word. You give Loki no service, only the word. What does it do?",
        "options": ["It looks into a list of all words", "It reads all the lines", "It asks Prometheus", "It says that this is not possible"],
        "answer": 1,
        "why": "Loki has a list only for the labels, not for the words. With a label and one hour, it reads few lines. With none, it reads all. Part 2 explains why this is still a good trade."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares Loki with a library. The signs hang on the shelves, not on the pages.\n\nYou walk to the shelf with the right sign, and read there. The sign is the label, the shelf is the stream, and the pages are the log lines. Alloy is the person who brings the new books. The picture stops at the speed: a library does not get ten new pages each second, and nobody reads a full shelf in a second.",
    "in_your_world": "Your company has graphs in one place and logs in another one: Grafana, a cloud page, or files on a server. Take one app, and write down its name in both. Then compare the clocks: does the log page show your time, or UTC? Many log pages have a setting for this. If the names are different, find the file where each name stands. Usually, one line must change.",
    "mistake": "The usual mistake is one more label for each question: the user, the order, the address. In a test with three users, it works well. With real users, Loki has thousands of streams with some lines each, and it gets slow or says no. If you want to search for a value, it does not need to be a label. Put it into the line, and read it with `| json`.",
    "compare": {
        "title": "A number or a line?",
        "head": ["", "Prometheus", "Loki"],
        "rows": [["Keeps", "A number each 15 seconds", "Each line of text"], ["Answers", "How many, since when", "Why, and who"], ["Student number", "Never", "In the line, not as a label"],
                 ["Costs grow with", "The number of time series", "The size of the text, and the streams"], ["Alarm", "The usual way", "For a reason that no counter knows"]],
        "note": "The two belong together. The label `service` has the same value in both, so a person or a page can go from one to the other."},
    "worked": {
        "title": "How many lines does Loki read?",
        "steps": [
            {"say": "Alice knows that `homework` failed between 10:00 and 11:00. How much must Loki read, and how much with no label?"},
            {"say": "The campus writes ten lines each second. One of them comes from `homework`.", "code": "one hour, homework\n  1 x 3,600   =   3,600 lines", "lang": "text"},
            {"say": "Without the label, Loki reads the lines of all services in this hour.", "code": "one hour, all services\n  10 x 3,600  =  36,000 lines", "lang": "text"},
            {"say": "Without the hour, it reads the full day.", "code": "one day, all services\n  10 x 86,400 = 864,000 lines", "lang": "text"},
            {"say": "The label makes the work 10 times smaller, and the hour 24 times. Together this is 240 times. Both cost nothing to write."}]},
    "lab": {
        "title": "Show a colleague what a bad label costs", "minutes": 15,
        "files": ["labs/campus-logs/wrong_label.py", "labs/campus-logs/look.py", "labs/campus-logs/README.md"],
        "run": UP2S + "\n" + READY + "\npython3 wrong_label.py 1000\nsleep 2\npython3 look.py 'count(count_over_time({test=\"line\"}[5m]))'\npython3 look.py 'count(count_over_time({test=\"label\"}[5m]))'\npython3 look.py '{test=\"line\"} | json | student = 700'\npython3 wrong_label.py 6000\n" + DOWN,
        "steps": ["Start the campus with Loki, if it does not run.",
                  "Send 1,000 lines in two ways with `wrong_label.py`. Then count the streams of each way. The question counts the rows of the answer, and each stream is one row.",
                  "Find the student 700 in the good stream, with no label for the number.",
                  "Send 6,000. Read the answer of Loki: what must you reduce?",
                  "The last command removes all containers, lines and numbers."],
        "hints": ["`{test=\"line\"}` and `{test=\"label\"}` are the two groups of the script.",
                  "If a count says `no answer`, more than five minutes went by. Send the lines again.",
                  "The answer to 6,000 has the code 429: too many. The limit is 5,000 streams, if you do not change it."],
        "done_when": "You have the two counts, 1 and 1,000, and the text of the error: `maximum active stream limit exceeded`. You can say in one sentence where the number of a student belongs."},
    "drill": {
        "title": "Find the right question", "minutes": 4,
        "prompt": "Close this page. The graph of `library` shows errors since 14:05 on your clock. You live in Paris, and it is July. The page of the log shows UTC. Write down: at which time do you look in this log? And which LogQL question gives you the failed requests?",
        "answer": {"lang": "md", "src": "1. At 12:05. In summer, Paris is two hours ahead of UTC.\n2. `{service=\"library\"} | json | status >= 500`\n3. In Grafana, you do not need the calculation. It shows both sides in the time of your browser."}},
    "recap": ["A graph says that something is wrong, and since when. A log line can say why.",
              "Graph and log need the same label and the same moment. Then nobody has to translate.",
              "UTC is one clock for all places. It never goes back.",
              "Loki has a list only for the labels. It finds the stream by the label, and reads the text.",
              "A label has few values. A student or an order stays in the line.",
              "An empty answer can be good news, or a dead collector. Decide it for each alarm."],
    "quiz": [
        {"q": "The graph shows errors at 09:30 on your clock. You are two hours ahead of UTC. At which time do you look in a log that writes UTC?",
         "options": ["11:30", "09:30", "07:30", "It is not possible to know"], "answer": 2,
         "why": "You are ahead, so the world time is earlier: 09:30 minus two hours is 07:30."},
        {"q": "Which of these is a good label in Loki?",
         "options": ["The number of the order", "The name of the service", "The text of the error", "The time of the request"], "answer": 1,
         "why": "A service has few values, and each question begins with it. The others have a new value again and again, so each one makes a new stream."},
        {"q": "You ask `{service=\"homework\"} |= \"503\"`. One line in the answer has the status 201. Why?",
         "options": ["Loki has a fault", "The text 503 stands at another place in the line", "The line is old", "The label is wrong"], "answer": 1,
         "why": "`|=` compares signs, not fields. With `| json | status = 503` you ask for the field."},
        {"q": "The alarm on `ConnectionError` is silent, and `noDataState` is `OK`. What do you know?",
         "options": ["The store works", "No such line came to Loki. The reason can be a good day, or a stopped collector", "Grafana is broken", "The limit is too high"], "answer": 1,
         "why": "Both give an empty answer. So a second rule counts all lines, and rings when none comes."},
        {"q": "What is the difference between a counter and a log line for a failed payment?", "from": "d50",
         "options": ["There is none", "The counter says how many. The line says who, when and why", "The line is always cheaper", "The counter has the name of the customer"], "answer": 1,
         "why": "A counter is one number that grows. A log line is text about one event. This is why you need both."}],
    "terms": [
        {"term": "Log line", "plain": "One line of text that a program writes about one event."},
        {"term": "UTC (world time)", "plain": "One clock for all places. A time zone is ahead of it or behind it, for example one hour ahead in Berlin in winter."},
        {"term": "Loki", "plain": "A store for log lines. It finds them by a few labels, and reads the text when you ask."},
        {"term": "Stream", "plain": "All log lines in Loki that have exactly the same labels."},
        {"term": "Alloy", "plain": "A collector: it reads the log lines of the containers, puts labels on them, and sends them to Loki."},
        {"term": "LogQL", "plain": "The language for questions to Loki: first the labels in braces, then the text or the fields."},
        {"term": "Explore", "plain": "The page of Grafana for a question that you ask one time."},
        {"term": "Contact point", "plain": "The place where Grafana sends the message of an alarm: an email address, a chat, or a program."}],
    "commands": [
        {"cmd": UP2, "what": "Start the campus together with Loki and Alloy."},
        {"cmd": "curl localhost:3100/ready", "what": "Ask Loki if it can answer."},
        {"cmd": f"python3 look.py '{H} | json | status >= 500'", "what": "Print the newest failed requests. This script belongs to the lab."},
        {"cmd": "docker compose logs --since 10m homework", "what": "Read the lines of one container, with no Loki."},
        {"cmd": FILES + " logs --tail 20 alloy", "what": "Find out why no lines come to Loki."}],
    "explain_back": {
        "prompt": "The head of the university asks: \"You had a graph and a log. Why did nobody find the reason before six?\" Answer in four sentences.",
        "answer": "The graph and the log came from two programs, and each one had another name for the same app. The log also had the world time, one hour behind our clock, so the team searched at the wrong hour. Now both sides have the same label, and one page shows them with the same clock. An alarm counts the lines with this error, and it calls us after about a minute and a half."},
    "interview": [
        {"q": "How does Loki differ from Elasticsearch?",
         "a": "Loki has a list only for the labels of a stream. It packs the text, and reads it when somebody asks. Elasticsearch writes a list of the words when a line comes. So Loki is cheap to fill, and good when I know the app and the time. Elasticsearch costs more memory and disk, and it is better when people search for single words in all lines."},
        {"q": "Which labels do you choose, and which not?",
         "a": "I take labels with few values that each question needs: the service, the system, maybe the cluster. They have the same names as in Prometheus. I never take the user, the order or the request number, because each value makes a new stream. They stay in the line, and I read them with `json`."},
        {"q": "How do you go from an alarm to the reason?",
         "a": "The alarm links to a page with the graph and the failed log lines of the same service. I mark the minute in which the graph goes up, and read the first failed lines. Both sides show my time zone, because Grafana keeps moments and not clock times."},
        {"q": "An alarm on log lines never rings. How do you know that it works?",
         "a": "I let it ring on a test system. And I add a second rule that counts all lines of the service, because a stopped collector also gives an empty answer. For this rule, no data means an alarm."}],
    "deeper": {"minutes": 6, "body": """Which time does Loki keep for a line? There are three moments, and they can be different: when the program made the line, when Docker got it, and when Alloy sent it. Alloy takes the moment of Docker. In the lab, the text and Docker differ by less than a second. If a program writes many old lines at one time, read the time from the line. Alloy has a part for this, `stage.timestamp` in `loki.process`.

What if a value has many values, and you ask for it each day? Loki has a third place, between the label and the text: structured metadata. Such a pair stands beside the line. It makes no new stream, and Loki does not need `json` to read it. A number that follows one request through all services is a good example. The lesson [Follow one request](#d57) needs such a number.

Can Loki find a rare word faster? Large installations can switch on small filters (bloom filters) for such pairs. A filter says "this word is surely not in this pack", so Loki leaves the pack out. The lab does not have them.

And where do the packs stand? In the lab, they are on one disk, in one program. This is right for a laptop and a small server. A large Loki runs as many programs, and keeps the packs in a store such as S3, which is cheap for large files."""},
    "sources": [{"title": x["title"], "url": x["url"]} for x in (LABELS, LOGQL, ALLOY, EXPL, NODATA)],
}
try:
    L["stage"] = json.loads((ROOT / "content/stage/d54.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

ID = said("docker compose ps --format '{{.ID}} {{.Service}}'", keep="homework", raw=1).split()[0]
one = re.search(r"Loki read ([\d,]+) lines in ([\d.]+) seconds", said("python3 look.py --since 30h --until 29h '{day=\"example\", service=\"homework\"} |= \"8841\"'"))
VALUES = {"ID": ID, "SMALL": f"With the service `homework` and one hour, the same search read only {one[1]} lines. This hour has 3,600 lines. Loki always opens full packs, so it also reads some lines before and after the hour. The times are from our test computer, a fast laptop."}
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "campus-logs"
t = json.dumps(L, indent=1, ensure_ascii=False)
for k, v in VALUES.items(): t = t.replace(f"@@{k}@@", json.dumps(v, ensure_ascii=False)[1:-1])
assert "@@" not in t, t[t.index("@@") - 40:t.index("@@") + 40]
target = ROOT / "content/lessons/d54.json"
target.write_text(t + "\n")
print("wrote", target.relative_to(ROOT))
