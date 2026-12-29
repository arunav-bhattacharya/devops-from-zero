"""Lesson d55, "All logs in one place", one part for each chapter of the film. Run: python3 redo/brief/gen/d55.py

Each output comes from a run on the test Mac (Docker with 7.75 GiB, Elasticsearch and Kibana 9.5.5, Fluent Bit 5.1.5). The scripts and the logs:
redo/brief/runs/d55/ (film, lost, lost2, kube, boxes, kibana-*.png). The film: videos/story/d55. The files of the reader: labs/train-tickets.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d55_fig import PLACES
LAB = ROOT.parent / "labs/train-tickets"
DOCK, ES, FB = "https://docs.docker.com/engine/logging/", "https://www.elastic.co/docs/", "https://docs.fluentbit.io/manual/"
bit = (LAB / "fluent-bit.yaml").read_text().rstrip()
comp = (LAB / "compose.yaml").read_text()
app = comp[comp.index("  app:\n"):comp.index("  fluent-bit:\n")].rstrip()

S0 = """A container writes its lines to standard output, and Docker takes them. The logging driver decides where they go. The normal driver writes a file that belongs to the container, so `docker rm` deletes it.

| You do this | `docker logs` after it |
|---|---|
| `docker stop`, or the program crashes | The lines are there |
| `docker restart` | The lines are there, and new ones follow |
| `docker rm` | `No such container` |
| `docker compose up` with a new image | Only the lines of the new container |
| `docker compose down` | No container, no lines |

Kubernetes has the same limit at a different place. We ran the shop in a small cluster. When the program in a Pod stopped, `--previous` showed the log of the container before:

```text
$ kubectl logs deploy/tickets --previous
{"level": "INFO", "event": "app started", ...}
```

Then we gave the Deployment a new image. It made a new Pod, and the old Pod was gone:

```text
$ kubectl logs tickets-b5cd6fc5b-n56l9
error: error from server (NotFound): pods "tickets-b5cd6fc5b-n56l9"
not found in namespace "default"
```

One more trap: the normal driver of Docker, `json-file`, has no limit for the size. A container that runs for a year can fill the disk. The driver `local` deletes its oldest lines, and the documentation of Docker recommends it."""

S1 = """Write one event as one JSON object on one line. The shop does it with this function:

```python app.py:3
def log(event, message, **fields):
    line = {"level": "INFO", "event": event, "message": message, **fields}
    print(json.dumps({**line, "version": VERSION}), flush=True)
```

`json.dumps` makes the text. `flush=True` is important: without it, Python can keep the lines in memory when no terminal is there. When the container stops, these lines are lost before Docker gets them. The lesson [A script that tells the truth](#d15) explains JSON and standard output.

Use the same names in all your programs:

| Field | Example | Its use |
|---|---|---|
| `level` | `INFO`, `ERROR` | Find the failures first |
| `event` | `payment taken` | Count one kind of event |
| `order` | `"4711"` | Find the full story of one order |
| `version` | `1.4` | Compare before and after a new version |
| `message` | a sentence | For the person who reads it |

Write the order number in quotes, as text. It is a name, and nobody adds two order numbers.

These values never go into a line. The list comes from the OWASP Logging Cheat Sheet:

- passwords, keys, access tokens and the ID of a session
- card numbers and bank accounts
- names, addresses and other data of a person
- the address of a database with its password in it

The lesson [Search in log files](#d04) shows how you read a log that is not JSON."""

S2 = """The way has two files. The first one, `compose.yaml`, tells Docker where the lines of the shop go:

```yaml compose.yaml:12
""" + app + """
```

- The driver `fluentd` speaks a protocol that Fluent Bit knows. Docker opens the connection, not the container. So the address is a port of your computer, and not the name `fluent-bit`.
- `fluentd-async: "true"` lets the shop start when Fluent Bit is not there. Without it, the documentation says, the container stops at once.
- `fluentd-request-ack: "true"` lets Docker wait for an answer from Fluent Bit. Without an answer, it sends the line again.
- `docker logs` also works with this driver, because Docker keeps a small copy for it.

The second file has the way through Fluent Bit:

```yaml fluent-bit.yaml:18
""" + bit + """
```

Docker sends each line in a field with the name `log`. The filter `parser` reads the JSON in it and makes fields. With `reserve_data: on`, the fields of Docker stay too: `container_id`, `container_name` and `source`.

In our test, the memory was this:

| Container | Memory |
|---|---|
| Elasticsearch | about 1,000 MB, with a heap of 512 MB |
| Kibana | about 1,000 MB |
| The shop | 15 MB |
| Fluent Bit | 7 MB |

This store has no password, and it is only for practice. The ports are open only for your own computer, because each one begins with `127.0.0.1`."""

S3 = """When a search finds nothing, look at the tokens first. The page `_analyze` shows how Elasticsearch cuts a text:

```text
$ curl -H 'Content-Type: application/json' localhost:9200/_analyze \\
    -d '{"text": "Payment for order 4710 is done"}' \\
    | jq -r '.tokens[].token'
payment
for
order
4710
is
done
```

A text field compares tokens, and a keyword field compares the full value. We searched with one paid order in the store:

| The search | Lines | Why |
|---|---|---|
| `message:payments` | 0 | No token has the s |
| `message:payment` | 1 | This token is there |
| `event:payment` | 1 | `event` is text, with the tokens `payment` and `taken` |
| `event.keyword:payment` | 0 | The keyword is `payment taken` |
| `event.keyword:"payment taken"` | 1 | The full value |

Who decides the type of a field? The first line that has it. From the JSON, Elasticsearch made `amount` a number, and each text got two forms: the text, and a keyword with `.keyword` at the end. This list of fields and types is the mapping.

The type of a field does not change later in the same index. If the first line has `"amount": "48"` in quotes, the amounts of this day are text, and you cannot add them. So write each value in the same form from the first line on. You can also give the types yourself. The lesson [Collect the logs of a whole cluster](#d56) does this."""

S4 = """Ask Kibana with KQL. A question has a field, a colon and a value:

| KQL | It finds |
|---|---|
| `order: "4711"` | All lines of one order |
| `order: "4711" and event: "payment taken"` | Only its payments |
| `amount >= 40` | Payments of 40 euros or more |
| `not event: "order saved"` | All other lines |
| `version: "1.4" or version: "1.5"` | The lines of two versions |

The first question gives the story of the order. These are the five lines of our run, the oldest first:

| Time | Version | Event |
|---|---|---|
| 07:36:26.375 | 1.4 | order received |
| 07:36:26.376 | 1.4 | payment taken |
| 07:36:30.541 | 1.5 | order open |
| 07:36:30.543 | 1.5 | payment taken |
| 07:36:50.549 | 1.5 | order saved |

Version 1.4 has no line `order saved`. A line that is missing is also an answer, but only when you know which lines a good order has. So write one line for the start and one line for the end of each work.

The repair is a key for each payment. It opens nothing and is no secret: it is the number of the order, and the shop sends it with each try. The payment service keeps a list of these numbers:

| Request | Key | In the list? | What the service takes |
|---|---|---|---|
| First, from version 1.4 | 4711 | no | €48.00 |
| Second, from version 1.5 | 4711 | yes | nothing |
| Second, with no key | none | it cannot know | €48.00 again |

The time in the store is world time, UTC. Kibana shows it in the time of your computer, so your hours are different from the hours in the terminal.

Look at these things before you believe an empty page:

- The last seconds. A new line is not there at once. We searched 25 seconds later, and it was there.
- The time at the top right. It begins with "Last 15 minutes".
- The data view at the left. It must be `tickets-logs-*`."""

S5 = """KQL finds lines. When you want to count or group them, use ES|QL. In Discover, the button "Query in ES|QL" opens it:

```text
FROM tickets-logs-*
| WHERE event == "payment taken"
| STATS payments = COUNT(*) BY order
| WHERE payments > 1
| SORT order
```

The time at the top also counts here: with "Last 15 minutes", Kibana counts only these minutes. Set it to "Today" for the full day.

Each line takes the rows of the line before it, as a pipe in the shell does. The sign `==` compares the full value, so it uses the keyword.

The same question also works with curl. The file `double-payments.json` has it in one line:

```text
$ curl -H 'Content-Type: application/json' \\
    'localhost:9200/_query?format=txt' -d @double-payments.json
   payments    |     order
---------------+---------------
2              |4711
2              |4712
2              |4713
```

Now you know which orders to look at. But be careful with the money. Two lines in a log are a strong sign, and the list of the payment service is the proof. In the lab, this list is a file:

```text
$ docker compose exec app cat /data/payments.txt
order 4710: 48.00 euros
order 4711: 48.00 euros
order 4712: 31.50 euros
order 4713: 96.00 euros
order 4711: 48.00 euros
order 4712: 31.50 euros
order 4713: 96.00 euros
```"""

S6 = """Take the smallest thing that keeps your lines when a container goes:

| Your case | Use |
|---|---|
| One server, few new versions | The driver `journald`: the journal of the server keeps the lines |
| Many containers, and you know the service and the time | Loki, as in [Logs beside the graphs with Loki](#d54) |
| Many containers, and you search for words and numbers in all lines | Elasticsearch, or its relative OpenSearch |
| No team that can run a store | The log service of your cloud |

A store does not catch each line. Until a line is on the disk of Elasticsearch, it is only in the memory of a program. We stopped one part at a time and bought one ticket. Each order writes three lines:

| What stopped | Lines in the store |
|---|---|
| Elasticsearch, and it came back | 3, but some came a minute later |
| Fluent Bit, and it came back after 8 seconds | 3 |
| The same, without `fluentd-request-ack` | 2: the first line was lost |
| Fluent Bit, and then we removed the shop | 0 |
| Elasticsearch, and then Fluent Bit started again | 0 |

So the way of the logs also needs a check. Ask the store each day for a line that must be there. And keep the money in a database: a log helps you to find a fault, but it is not your list of payments."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Lose a log", 4,
    ["Open the folder `labs/train-tickets`. Run the first three commands of the box: build, start, buy a ticket.",
     "Read the log. Then stop the container, and read the log again.",
     "Delete the container, and ask one more time."],
    "The first two times, you see three lines: `app started`, `order received` and `payment taken`. The last answer is `No such container: tickets-old`.",
    "docker build -q -t tickets:1.4 .\ndocker run -d --name tickets-old \\\n    -p 8000:8000 tickets:1.4\nsleep 2; curl -d amount=48 localhost:8000/orders/4709\ndocker logs tickets-old\ndocker stop tickets-old\ndocker logs tickets-old\ndocker rm tickets-old\ndocker logs tickets-old")
T1 = step("Ask one line for its fields", 3,
    ["Run the first two commands of the box. They start the shop again and buy a ticket.",
     "Run the command with `jq`. It takes three fields out of each line: the event, the order and the version.",
     "Run the command with `grep`. It finds the same line, but it gives you the full text.",
     "Run the last command. It removes the container."],
    "`jq` prints short lines such as `payment taken - 4709 - 1.4`. `grep` prints the full line, and you must look for the values yourself.",
    "docker run -d --name tickets-old \\\n    -p 8000:8000 tickets:1.4\nsleep 2; curl -d amount=48 localhost:8000/orders/4709\ndocker logs tickets-old | jq -r '[.event, .order, .version] | join(\" - \")'\ndocker logs tickets-old | grep 'payment taken'\ndocker rm -f tickets-old")
T2 = step("Start the store and send one line", 10,
    ["Look at the free memory of Docker. The four containers need about 2 GB, and the images need about 3 GB of disk.",
     "Run the first command. The first time, it downloads the images. Then it waits until Elasticsearch is healthy.",
     "Run the next two commands: the list of the containers, and one ticket.",
     "Wait 25 seconds, because the shop needs 20 seconds to make a ticket. Then run the last two commands. They show the index of today, and the first document."],
    "Four containers are up. The index has the name `tickets-logs-` and the date of today in world time. The document has the event `order received` and a long `container_id`.",
    "docker compose up -d --build\ndocker compose ps --format 'table {{.Service}}\\t{{.Status}}'\nsleep 2; curl -d amount=48 localhost:8000/orders/4710\nsleep 25\ncurl 'localhost:9200/_cat/indices/tickets-logs-*?h=index,docs.count'\ncurl 'localhost:9200/tickets-logs-*/_search?q=order:4710' \\\n    | jq '.hits.hits[0]._source'")
T3 = step("Guess the number, then search", 4,
    ["Before each command, guess its number: 0 or 1.",
     "Run the four searches of the box.",
     "Run the last command. It shows the tokens of `payment taken`."],
    "0, 1, 1 and 0. The tokens are `payment` and `taken`, so the event as text has the word, and the keyword does not.",
    "curl 'localhost:9200/tickets-logs-*/_count?q=message:payments' | jq .count\ncurl 'localhost:9200/tickets-logs-*/_count?q=message:payment' | jq .count\ncurl 'localhost:9200/tickets-logs-*/_count?q=event:payment' | jq .count\ncurl 'localhost:9200/tickets-logs-*/_count?q=event.keyword:payment' | jq .count\ncurl -H 'Content-Type: application/json' localhost:9200/_analyze \\\n    -d '{\"text\": \"payment taken\"}' | jq -r '.tokens[].token'")
T4 = step("Play the double payment", 8,
    ["Run the first four commands of the box together, in less than 20 seconds. They buy three tickets and start version 1.5.",
     "Wait for the `sleep`. Then read the log of Docker: it begins with version 1.5.",
     "Open `http://localhost:5601/app/discover`. Click the name of the data view at the left, then \"Create a data view\". Write `tickets-logs-*` as the index pattern, and save it.",
     "Write `order: \"4711\" and event: \"payment taken\"` into the search field, and press Enter.",
     "At the left, add the fields `event`, `order` and `version` to the table with the plus sign. Then ask only for `order: \"4711\"`."],
    "The first question gives two lines, one from version 1.4 and one from version 1.5. The second question gives five lines, and version 1.4 has no `order saved`.",
    "curl -d amount=48 localhost:8000/orders/4711\ncurl -d amount=31.50 localhost:8000/orders/4712\ncurl -d amount=96 localhost:8000/orders/4713\nVERSION=1.5 docker compose up -d --build app\nsleep 25\ndocker compose logs app")
T5 = step("Find all orders with two payments", 4,
    ["Run the first command of the box. It asks for each order with more than one payment.",
     "Run the second command. It shows the list of the payment service.",
     "In Discover, click \"Query in ES|QL\". Write the five lines of this part, and click \"Search\"."],
    "The three orders 4711, 4712 and 4713 have two payments, and the list of the payment service has each of them two times.",
    "curl -H 'Content-Type: application/json' \\\n    'localhost:9200/_query?format=txt' -d @double-payments.json\ndocker compose exec app cat /data/payments.txt")
T6 = step("Lose a line again, with the store", 4,
    ["Run the first two commands of the box. They stop Fluent Bit and buy a ticket.",
     "Wait until the order is complete. Then remove the container of the shop, and start all parts again.",
     "Wait 20 seconds, and count the lines of this order.",
     "Run the last command when you do not need the lab any more. The option `-v` deletes the stored logs too."],
    "The count is 0. The three lines were in the memory of Docker, and they went away with the container.",
    "docker compose stop fluent-bit\ncurl -d amount=48 localhost:8000/orders/4720\nsleep 24\ndocker compose rm -sf app\ndocker compose up -d\nsleep 20\ncurl 'localhost:9200/tickets-logs-*/_count?q=order:4720' | jq .count\ndocker compose down -v")

FILM = "The film and the lesson diagram show this picture already. The part adds the files, a table and exceptions."
SECTIONS = [
    {"h": "When a log goes away", "steps": [1, 4], "still": "3.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "How long does the log of a container live?",
     "next": "Which form must a line have, so that a program can find it later?",
     "refs": [{"title": "Docker: logging drivers and their settings", "url": DOCK + "configure/", "kind": "docs"},
              {"title": "Kubernetes: logging architecture", "url": "https://kubernetes.io/docs/concepts/cluster-administration/logging/", "kind": "docs"}]},
    {"h": "A line that a program can read", "steps": [5, 8], "still": "7.96", "body": S1, "try": T1, "no_figure": "The fields have the same properties, so a table says it.",
     "q": "Which form must a line have, so that a program can find it later?",
     "next": "How does the line come from the container into the store?",
     "refs": [{"title": "OWASP: Logging Cheat Sheet, data to exclude", "url": "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html", "kind": "docs"}]},
    {"h": "Collect and store", "steps": [9, 13], "still": "13.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How does the line come from the container into the store?",
     "next": "The line is in the store. Why does a search not find it?",
     "refs": [{"title": "Docker: the fluentd logging driver", "url": DOCK + "drivers/fluentd/", "kind": "docs"},
              {"title": "Fluent Bit: the output for Elasticsearch", "url": FB + "pipeline/outputs/elasticsearch", "kind": "docs"}]},
    {"h": "Why a search finds nothing", "steps": [14, 15], "still": "14.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "The line is in the store. Why does a search not find it?",
     "next": "Which lines tell the reason for the double payment?",
     "refs": [{"title": "Elastic: how the types of new fields are chosen", "url": ES + "manage-data/data-store/mapping/dynamic-field-mapping", "kind": "docs"},
              {"title": "Elastic: the keyword type", "url": ES + "reference/elasticsearch/mapping-reference/keyword", "kind": "docs"}]},
    {"h": "Find the double payment", "steps": [16, 20], "still": "18.96", "body": S4, "try": T4, "no_figure": "Five lines with a time, a version and an event are a table.",
     "q": "Which lines tell the reason for the double payment?",
     "next": "Carl wrote to the shop. Which customers did not see it?",
     "refs": [{"title": "Elastic: KQL", "url": ES + "explore-analyze/query-filter/languages/kql", "kind": "docs"}]},
    {"h": "Who else paid two times?", "steps": [21, 22], "still": "21.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "Which customers paid two times and did not see it?",
     "next": "Do you always need such a store, and can you trust it?",
     "refs": [{"title": "Elastic: ES|QL in Kibana", "url": ES + "explore-analyze/query-filter/languages/esql-kibana", "kind": "docs"}]},
    {"h": "When you need it", "steps": [23, 25], "still": "24.96", "body": S6, "figure": PLACES, "try": T6,
     "q": "Do you always need such a store, and can you trust it?",
     "next": "This lab has one computer. A cluster has many, and the disk of the store gets full. The lesson [Collect the logs of a whole cluster](#d56) goes on there.",
     "refs": [{"title": "Docker: the journald logging driver", "url": DOCK + "drivers/journald/", "kind": "docs"},
              {"title": "Fluent Bit: lines in memory and on the disk", "url": FB + "administration/buffering-and-storage", "kind": "docs"}]},
]

L = {
    "id": "d55", "format": 2, "title": "All logs in one place", "minutes": 85, "film": "d55-concept", "terminal": {"dir": "train-tickets", "branch": ""},
    "lead": "Carl bought one train ticket and paid for it two times. The container that took the first payment is deleted, and its log is deleted with it. So nobody knows the reason, and it can happen again.",
    "goal": "By the end, you can send the log of a container to one store. You can also find one order in Kibana, and count the orders with two payments.",
    "before": [
        {"id": "d04", "idea": "A log has one line for each event, and `grep` finds the lines with a word."},
        {"id": "d15", "idea": "JSON is a form of text for data, where each value has a name. `jq` reads it."},
        {"id": "d21", "idea": "One file, `compose.yaml`, starts some containers together, and each one finds the others by name."}],
    "warmup": {
        "q": "A new version of the shop started one minute ago. Now you need a line that the old container wrote. You run `docker compose logs app`. What do you see?",
        "options": ["The lines of the old and of the new container", "Only the lines of the old container", "Only the lines of the new container", "An error, because the old container is away"],
        "answer": 2,
        "why": "`docker compose up` deletes the old container and makes a new one, and the log belongs to the container. There is no error. This is the trap: the log looks complete. The part \"When a log goes away\" shows it."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the container with a ship. Its radio operator, Fluent Bit, sends each new line of the log book to an archive in the harbor. This picture stops at one place: a ship sinks by accident, and you delete a container on purpose, with each new version. So you lose logs on normal days, not only on bad ones.",
    "in_your_world": "Search for the word \"logging\" in the `compose.yaml` of your team. If it is not there, the lines stay in the container. On Kubernetes, look for a DaemonSet with a name such as fluent-bit, alloy or filebeat. In a code review, look at each new log line: does it have the order number, and does it have data of a person?",
    "mistake": "The usual mistake is to test the way of the logs only on the day of the setup. Then a password changes or a disk gets full, and the store gets no line for weeks. No program stops, so nobody sees it. Make an alarm for \"no new line in the last ten minutes\".",
    "compare": {
        "title": "Three places for a log line",
        "head": ["Question", "In the container", "Journal of the server", "Elasticsearch"],
        "rows": [["After a new version?", "The lines are gone", "The lines are there", "The lines are there"],
                 ["When the server is gone?", "Gone", "Gone", "There"],
                 ["Search in all containers?", "One after the other", "All of one server", "All"],
                 ["What does it cost?", "Nothing", "Some disk space", "About 2 GB of memory in our lab, and work"]],
        "note": "The journal is a good first step. Take a store when you have more servers, or when people who have no access to the server need the logs."},
    "worked": {
        "title": "Be the store for one minute",
        "steps": [
            {"say": "A line comes in. It is the payment of order 4711. You give it the number 2, because the line \"order received\" has the number 1.",
             "code": '{"event": "payment taken", "order": "4711", "amount": 48.0}', "lang": "json"},
            {"say": "You cut the event into tokens, `payment` and `taken`. In your list, you write the number 2 behind each of them."},
            {"say": "You also store the event in one piece, as a keyword: `payment taken`. Behind it, you write the number 2 as well."},
            {"say": "The next lines come: 3 is \"order open\", 4 is \"payment taken\", 5 is \"order saved\". Your list grows.",
             "code": "payment        -> 2, 4\ntaken          -> 2, 4\norder          -> 1, 3, 5\npayment taken  -> 2, 4   (keyword)", "lang": "text"},
            {"say": "Max asks for `event: \"payment taken\"`. You do not read five lines. You look at your list and give him the lines 2 and 4."},
            {"say": "Max asks for `payments`. Your list has no such token, so you say zero. You do not say \"did you mean payment?\"."}]},
    "lab": {
        "title": "Stop the second payment, and prove it with the log", "minutes": 20,
        "files": ["labs/train-tickets/app.py", "labs/train-tickets/compose.yaml", "labs/train-tickets/double-payments.json"],
        "run": "PAYMENT_KEY=yes docker compose up -d --build",
        "steps": ["Open `labs/train-tickets`, and run the command above. The shop now sends the order number as a key with each payment.",
                  "Read the function `pay` in `app.py`. Write in one sentence what the payment service does with a key that it knows.",
                  "Wait five seconds until the shop is ready. Then buy the order 4811, and start version 1.6 in less than 20 seconds. Write `PAYMENT_KEY=yes` in front of this command too.",
                  "Wait 25 seconds. Find all lines of the order 4811 in Kibana, and write their events in the order of time.",
                  "Ask for the orders with two payments again. The order 4811 must not be in the answer."],
        "hints": ["The command for the new version is `VERSION=1.6 PAYMENT_KEY=yes docker compose up -d --build app`. Without the key in front, the new container starts with `PAYMENT_KEY=no`.",
                  "In Kibana, click the column with the time to change the order. You look for an event with the word `known`."],
        "done_when": "The order 4811 has five lines: `order received`, `payment taken`, `order open`, `payment known` and `order saved`. Its number is not in the list of the double payments."},
    "drill": {
        "title": "Write the question from memory", "minutes": 5,
        "prompt": "Close this page. Write two questions for Kibana. The first one is in KQL: all payments of order 4712. The second one is in ES|QL: each order with more than one payment. Then compare your lines with the answer.",
        "answer": {"lang": "text", "src": "order: \"4712\" and event: \"payment taken\"\n\nFROM tickets-logs-*\n| WHERE event == \"payment taken\"\n| STATS payments = COUNT(*) BY order\n| WHERE payments > 1"}},
    "recap": ["The log of a container goes away when the container is deleted, and each new version deletes one.",
              "A good line is one event as JSON, with the order number, and with no password and no data of a person.",
              "Docker gives each line to Fluent Bit, and Fluent Bit sends it to Elasticsearch each second.",
              "A search compares full tokens, so `payments` does not find `payment`. A keyword needs the full value.",
              "KQL finds the lines of one order, and ES|QL counts over all orders.",
              "The log finds the fault, and a key for each payment repairs it."],
    "quiz": [
        {"q": "A container crashed in the night. It still stands in `docker ps -a` as `Exited (1)`. Where is its log?",
         "options": ["It is deleted, because the program ended", "It is there, and `docker logs` shows it", "It is in the log of the next container", "It is only on the screen of the server"],
         "answer": 1, "why": "A stopped container keeps its log. `docker rm`, or a new version with Compose, deletes both."},
        {"q": "The line has the event `payment taken`. A teammate searches for `event.keyword: \"payment\"` and gets nothing. Why?",
         "options": ["The line is not in the store yet", "Elasticsearch does not index short words", "The search needs capital letters", "A keyword needs the full value"],
         "answer": 3, "why": "The keyword is stored in one piece, `payment taken`. Search for this full value, or use the field `event`, which is text and has the token `payment`."},
        {"q": "You look for a fault of yesterday evening. Kibana shows no line at all, and the shop works. What do you check first?",
         "options": ["The time at the top right of the page", "The version of Elasticsearch", "The code of the shop", "The memory of Docker"],
         "answer": 0, "why": "Discover begins with the last 15 minutes. The lines of yesterday are in the store, but outside of this time. Then check the data view."},
        {"q": "The first line of the day has `\"amount\": \"48\"` with quotes. All later lines have a number. What follows for this day?",
         "options": ["Elasticsearch changes the type to a number later", "All later lines are deleted", "The amounts are text, and you cannot add them", "Fluent Bit takes the quotes away"],
         "answer": 2, "why": "The first line decides the type of a field, and the type stays for this index. The index of the next day begins again, with its own first line."},
        {"q": "A script reads a JSON report with `jq`, and a teammate adds a normal `print` with a warning. What occurs?", "from": "d15",
         "options": ["`jq` stops, because the text is not JSON", "`jq` skips the warning", "The warning goes to standard error", "Nothing changes for `jq`"],
         "answer": 0, "why": "`print` writes to standard output, so the warning stands in the middle of the JSON. The same is true for a log: one line that is not JSON gets no fields from the filter of Fluent Bit."}],
    "terms": [
        {"term": "Key for a payment", "plain": "A number for one payment, and no secret. The payment service remembers it, so a second request with the same key takes no money."},
        {"term": "Container log", "plain": "The lines that the program in a container writes. Docker keeps them until the container is deleted."},
        {"term": "Structured log", "plain": "A log where each line has names and values, usually as JSON."},
        {"term": "Elasticsearch", "plain": "A store that makes a list of all words, so it finds lines quickly."},
        {"term": "Document and index", "plain": "A document is one line with its fields. An index is a named group of documents, here one for each day."},
        {"term": "Token", "plain": "A word as Elasticsearch stored it, in small letters. A search compares full tokens."},
        {"term": "Keyword", "plain": "A type for values that stay in one piece, such as an order number. You can group and count them."},
        {"term": "Kibana and KQL", "plain": "Kibana is the web page for Elasticsearch. KQL is its short search language: a field, a colon, a value."}],
    "commands": [
        {"cmd": "docker logs tickets-old", "what": "Show the log of one container, also when it is stopped."},
        {"cmd": "docker compose logs app", "what": "Show the log of one service. It has only the current container."},
        {"cmd": "kubectl logs deploy/tickets --previous", "what": "Show the log of the container before the last crash."},
        {"cmd": "docker compose up -d --build", "what": "Build the shop and start all parts."},
        {"cmd": "curl 'localhost:9200/_cat/indices/tickets-logs-*?h=index,docs.count'", "what": "Show the index of each day, and how many documents it has."},
        {"cmd": "curl 'localhost:9200/tickets-logs-*/_search?q=order:4711'", "what": "Search all days for one order."},
        {"cmd": "docker compose logs fluent-bit", "what": "See why the store refuses a line, when no line comes in."},
        {"cmd": "docker compose down -v", "what": "Stop all parts, and delete the stored logs."}],
    "explain_back": {
        "prompt": "A teammate says: \"We do not need a store. When something goes wrong, I use docker logs.\" Explain when this works, and when it does not.",
        "answer": "It works while the container exists, also when it is stopped. It does not work after a new version, because Compose deletes the old container, and its log goes with it. Most faults are reported later than that. So each line must leave the container at once. For one server with few versions, the journal of the server is enough. For many containers, I send the lines to one store and search there for the order number."},
    "interview": [
        {"q": "Why do you collect logs in one central place?",
         "a": "A container is short-lived, and its log is deleted with it. Also, one request goes through some services on some servers. A central store keeps the lines, and one search with the order number or the trace number finds them all."},
        {"q": "What is structured logging, and why do you want it?",
         "a": "Each line is one event with named fields, usually JSON. A program does not have to guess where a value begins. So I can filter by `order`, compare `amount` as a number, and count by `version`. I also agree on the names, so that all services write `order` and not three different words."},
        {"q": "What is the difference between text and keyword in Elasticsearch?",
         "a": "Text is cut into tokens, so I can search for one word of a sentence. A keyword is stored in one piece, so I use it for exact filters, for groups and for counts. IDs, versions and states are keywords. By default, a text value gets both forms."},
        {"q": "A payment was taken two times after a deployment. How do you find the reason, and how do you repair it?",
         "a": "I search the central log for the order and compare the lines of the two versions. If the old one has the payment and no line for the saved order, it stopped between the two steps. I count all orders with two payments, because one customer is rarely alone. The repair is an idempotency key. The shop sends the same key for the same order, so the payment service takes the money only one time."}],
    "deeper": {"minutes": 8, "body": """How does a payment service know the second request? The shop sends a key with it. The name of this idea is **idempotency**: the same request two times has the same result as one time.

In the lab, `PAYMENT_KEY=yes` switches the key on. The key is the order number. We played the same evening with it, and the log of order 4811 had these events:

```text
1.4  order received
1.4  payment taken
1.6  order open
1.6  payment known
1.6  order saved
```

The list of the payment service has the order only one time. Three rules make such a key safe:

- Make the key from the order, not from the time or from a new random number. After a restart, the shop must find the same key again.
- Read how long the service keeps a key. Stripe removes a key when it is at least 24 hours old. After this, the same key is a new payment.
- Also stop in a clean way. When Docker says stop, a good program takes no new order and ends the open ones. Docker waits 10 seconds, and then it kills the program.

What does the store cost in a real system? Each line is on the disk two times: as text, and in the list of words. Take 200 bytes as the size of a line. A shop with 500 lines each second then writes about 8.6 GB in a day, before the list of words. These are example numbers. So choose what you keep, for example 30 days for each payment, and 7 days for the lines that help with a fault."""},
    "sources": [
        {"title": "Docker: logging drivers and their settings", "url": DOCK + "configure/"},
        {"title": "Docker: the fluentd logging driver", "url": DOCK + "drivers/fluentd/"},
        {"title": "Elastic: how the types of new fields are chosen", "url": ES + "manage-data/data-store/mapping/dynamic-field-mapping"},
        {"title": "OWASP: Logging Cheat Sheet", "url": "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"},
        {"title": "Stripe: idempotent requests", "url": "https://docs.stripe.com/api/idempotent_requests"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d55.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d55.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (3, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "train-tickets"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
