"""Lesson d56, "Collect the logs of a whole cluster", one part for each chapter of the film. Run: python3 redo/brief/gen/d56.py

Each output comes from a run on the second test Mac (18 cores; Docker with 19.5 GiB), kind v0.33.0 with kindest/node:v1.37.0, Elasticsearch 9.5.5, Fluent Bit 5.1.5, chart 0.59.1.
The scripts and the logs: redo/brief/runs/d56/ (film1, film2, film3, lost, newday, extra, norule, label, node, full, boxes). 28 December is 15 May in the text, as in the film. The film: videos/story/d56. The files of the reader: labs/train-tickets/cluster-logs.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d56_fig import LOST
LAB = ROOT.parent / "labs/train-tickets/cluster-logs"
ES, FB, K8 = "https://www.elastic.co/docs/", "https://docs.fluentbit.io/manual/", "https://kubernetes.io/docs/"
val = (LAB / "fluent-bit-values.yaml").read_text()
def cut(a, b=None):      # a piece of the settings, without the deep indent
    t = val[val.index(a):(val.index(b) if b else None)].rstrip().split("\n"); n = len(t[0]) - len(t[0].lstrip())
    return "\n".join(l[6:] if l.startswith("      ") else l for l in t)
pol, tem, old = ((LAB / f).read_text().rstrip() for f in ("seven-days.json", "template.json", "old-indices.json"))

S0 = """A search can work well while the store takes no new line. Ask the store two things: how full is the disk, and does it take a new line? The store is Elasticsearch, from the lesson [All logs in one place](#d55). `curl` sends it a question over HTTP, and the answer begins with a status code.

```text
$ curl -s 'localhost:9200/_cat/allocation?h=node,disk.percent' \\
    | grep store
store      95
$ curl -s -H 'Content-Type: application/json' \\
    localhost:9200/k8s-logs-2026.05.09/_doc \\
    -d '{"event": "test"}' | jq '.status, .error.reason'
429
"index [k8s-logs-2026.05.09] blocked by: [TOO_MANY_REQUESTS/12/
disk usage exceeded flood-stage watermark, index has
read-only-allow-delete block; ..."
```

The first command shows only the line of the store: of 100 parts of the disk, 95 are used. The second one sends a line to the index of 9 May. The option `-d` gives the text, and `-H` says that this text is JSON. Then `jq` takes two values out of the answer.

An index is a drawer for the lines of one day. In the name, `k8s` is a short form of Kubernetes: K, eight letters, s. The outputs on this page have the days of the story, from 5 to 15 May. On your computer, the last index has the date of today.

The number 429 means "too many requests". Here, this name is wrong: one request is already too many. Read the reason behind it.

The number tells you what to do:

| Number | What it means here | Does a second try help? |
|---|---|---|
| 429 | The disk is over the last mark, and the index is closed | Yes, when the disk has space again |
| 503 | A new index finds no place on the full disk | Yes, when the disk has space again |
| 400 | The line has a field with a wrong type | No, never |

The 503 comes on the next day. At midnight in world time, Fluent Bit begins a new index. We tried it with a full disk: the new index was red, and a line to it ended with 503. But a search in the old days still gave an answer. So "the search works" is no proof that the store works.

This page builds a small cluster, and you make its store full. Your computer needs this:

| What | How much |
|---|---|
| Memory for Docker | 4 GB. The full lab used about 2.7 GB in our test, and Elasticsearch alone about 1.4 GB |
| Disk for Docker | About 6 GB, most of it for the three nodes and the image of Elasticsearch |
| Programs | Docker, kind, kubectl, helm, jq, Python 3 |
| Free ports | 8000 and 9200, open only for your own computer |

The disk of the store is a piece of memory with 320 MB. So you can fill it in one minute, and the disk of your computer does not get full."""

S1 = """A program in a container prints a line and does nothing more. The node, one computer of the cluster, writes this line into a file on its disk.

In a real cluster, a node is a server. In the practice cluster of `kind`, each node is a container on your computer, so `docker exec` looks into it:

```text
$ docker exec train-tickets-worker ls /var/log/containers
elasticsearch-..._logging_elasticsearch-....log
kindnet-..._kube-system_kindnet-cni-....log
kube-proxy-..._kube-system_kube-proxy-....log
tickets-7d79b7bf-qjlsq_default_shop-....log
```

The name has a fixed form: `<Pod>_<namespace>_<container>-<ID of the container>.log`. The line in the file has more than the shop wrote. The time, the stream and the letter `F` (a full line) stand in front of it:

```text
...14:32:41.320885919Z stdout F {...}
```

The first part is the Pod, then comes the namespace (a folder for names in the cluster), and then the container.

The node does not keep the files for ever, because its disk has an end. When a file is full, it begins a new one, and it deletes the oldest one. This is log rotation. A small example: a file has room for 3 lines, and the node keeps 2 files. Line 7 begins the third file, so the lines 1, 2 and 3 are deleted.

With normal settings, a node keeps 5 files of 10 MB for each container. Why not more? All containers of the node share its disk: 100 containers with 50 MB each already need 5 GB. In our small cluster, `kind.yaml` says 2 files of 1 MB, so you see the end sooner.

So a collector must run on each node and read the files in time. A Deployment gives a number of Pods, and two of them can stand on the same node. A **DaemonSet** has another rule: one Pod on each node.

One node says no to normal Pods: the control plane, which leads the cluster and must not be busy. The sign at its door is a taint. A toleration is the permit for this door. These are the important lines of the settings for Fluent Bit:

```yaml fluent-bit-values.yaml:1
kind: DaemonSet

tolerations:                       # also run on the control plane
  - key: node-role.kubernetes.io/control-plane
    operator: Exists
    effect: NoSchedule
```

```yaml fluent-bit-values.yaml:3
""" + cut("        inputs:\n", "        filters:\n") + """
```

- `path` is the folder on the node. The Helm chart gives the Pod this folder of its node, and it can only read the lines of its own node.
- `tag` gives each line a name that begins with `kube.`. A filter or an output says with `match` which names it takes.
- `multiline.parser: cri` knows the form of the file: it takes the time, the stream and the letter `F` away from the line. `cri` is the name of this form.
- `mem_buf_limit` is the place for lines that wait in memory. 5 MB is small, because this memory is used on each node. When it is full, Fluent Bit reads no more, and the lines wait in the file.

Three settings say what it reads, and from where:

- `exclude_path` leaves out the namespace `logging`. Without it, Fluent Bit reads its own errors, and each error makes a new one.
- `db` is the bookmark. After a new start, Fluent Bit goes on at its last line.
- `read_from_head: on` also reads what was in the files before Fluent Bit came.

Two tests show what the DaemonSet does:

| What we did | What we saw |
|---|---|
| Took the `tolerations` away | 2 Pods for 3 nodes. The control plane has no collector, and no error comes |
| Removed the node `worker2`, then started it again | 2 Pods, and then 3 again, with no command from us |"""

S2 = """A Pod does not write its own name into a line, and two Pods with the same program write the same lines. But the name of the log file has the name of the Pod. Fluent Bit reads this file, so it can add the name.

A part of Fluent Bit that changes a line on its way is a filter. The filter `kubernetes` takes the names from the name of the file. For the other facts, for example the image, it asks the API server. The line of the shop then has these fields:

```json
{
  "event": "seat sold",
  "order": "4820",
  "seat": "12A",
  "kubernetes": {
    "pod_name": "tickets-7d79b7bf-qjlsq",
    "namespace_name": "default",
    "container_name": "shop",
    "host": "train-tickets-worker"
  }
}
```

These settings make it:

```yaml fluent-bit-values.yaml:3
""" + cut("          - name: kubernetes", "        outputs:\n") + """
```

| Setting | What it does |
|---|---|
| `merge_log: on` | Reads the JSON of the shop and makes a field from each name |
| `keep_log: off` | Removes the text after this, so no line is stored two times |
| `labels: off` | Leaves out the labels of the Pod |

Why are the labels off? Each label becomes a field. Two teams can use `app` and `app.kubernetes.io/name`. For Elasticsearch, the first one is a text and the second one is an object with the same name `app`. It refuses one of them with 400. If you need labels, choose a few of them.

Now a question can use the place of a line:

| You want | The question in Kibana |
|---|---|
| All lines of one namespace | `kubernetes.namespace_name: "default"` |
| Is only one node ill? | `level: "ERROR" and kubernetes.host: "train-tickets-worker2"` |
| Lines of one Pod | `kubernetes.pod_name: "tickets-7d79b7bf-qjlsq"` |

The lesson [All logs in one place](#d55) shows Kibana and its questions. The lab of this page has no Kibana, because Kibana needs one more gigabyte of memory."""

S3 = """A row of seats with the number 99 does not exist, so the shop has an error. Python writes it in eight lines:

```text
Traceback (most recent call last):
  File "/app/seats.py", line 42, in do_POST
    code, text = sell(order, seat)
                 ~~~~^^^^^^^^^^^^^
  File "/app/seats.py", line 22, in sell
    coach = COACH[int(seat[:-1])]
            ~~~~~^^^^^^^^^^^^^^^^
KeyError: 99
```

This text is a traceback: the lines of code that led to the error, and then the name of the error. For you it is one error. For Fluent Bit it is eight lines, and each line is an event of its own. So without a rule, the store has eight documents (a document is one stored event). Only the last one has the word `KeyError`, and the line of code is in another one.

Look at the first letters. A normal line of the shop begins with `{`. A traceback begins with `Traceback`. The other seven lines begin with neither, so they belong to the line above them.

A rule for `multiline` says this in two states. The first one says how an event begins. The second one says which lines belong to it:

```yaml fluent-bit-values.yaml:7
""" + cut("      multiline_parsers:\n", "      pipeline:\n") + """
```

In these patterns, `^` is the start of the line and `|` means "or". `(?!...)` means "does not begin with". So each line that begins with a brace or with `Traceback` is a new event, and each other line goes to the event before it. The number 1000 is in milliseconds: after one second with no new line, the event is complete. One second is enough, because Python writes all eight lines in one moment. A longer time makes each error come later.

Fluent Bit also has ready rules, for example `python`, `java` and `go`. Try them with a real error of your own program. We made our own rule, because the shop writes JSON and errors into the same log.

One other way is better, when you can change the program: write the error as one line of JSON, with the traceback in one field. Then no collector must guess."""

S4 = """A store that uses its disk up to the last place cannot write its own notes any more. We tried this one time. With a full disk, a question about the health of the store ended with an error. Its log said "No space left on device" again and again. So Elasticsearch closes before the end. It looks at its disk again and again, and it has three marks, the watermarks:

| Mark | Normal value | What the store does |
|---|---|---|
| `low` | 85 percent | It puts no second copy of a new index on this node |
| `high` | 90 percent | It tries to move data to other nodes |
| `flood_stage` | 95 percent | It closes each index with a part on this node: no new line |

Why 95, and not 99? A normal store looks at its disk only every 30 seconds. Lines still come between two looks, and they need a place. Why not 80? Then one fifth of the disk stays empty for ever.

The store opens at 90, not at 94, because the next lines close it again at once. You can change the numbers, but keep the order: `low`, `high`, `flood_stage`.

On a large disk, the marks come later. The store closes when less than 100 GB are free, so on a disk of 10 TB this is at 99 percent.

To read and to delete an index still works. That is the way out. When the disk falls under the mark `high`, the store opens by itself. Our test, second by second:

| Time | Disk | The store |
|---|---|---|
| 14:14:47 | 95 percent | Closed. We delete the oldest index |
| 14:14:47 | 86 percent | Still closed, until it looks at its disk again |
| 14:14:50 | 86 percent | Open |
| 14:14:53 | 86 percent | The three orders that waited are there |

This store looks at its disk every 10 seconds, and a normal one every 30 seconds.

What happens to the new lines in the meantime? Fluent Bit keeps them in its memory and tries again, and the wait gets longer after each try. By default, it tries only one more time, and then it drops the lines. With `retry_limit: no_limits`, it does not give up:

```yaml fluent-bit-values.yaml:10
""" + cut("        outputs:\n") + """
```

`logstash_format: on` makes one index for each day, and `logstash_prefix` is the start of its name. The name comes from Logstash, an older collector. `suppress_type_name: on` leaves out an old field that new versions of Elasticsearch refuse. `trace_error: on` writes the answer of the store into the log of Fluent Bit when it refuses a line.

`generate_id: on` gives each line a number of its own. So a second try does not store a line two times.

But "no limits" is not "no loss". The lines wait in the memory of Fluent Bit, here up to 5 MB, and then in the files on the node. We closed the store for about 75 seconds and let two Pods write: a quiet one with 300 lines, and a loud one with 60,000. The figure shows what came later. The node replaced the files with the missing lines before Fluent Bit read them.

The loud Pod is a hard test: it writes 60,000 lines in less than a minute, and our node keeps only 2 small files. So it lost some lines also with an open store. With normal files of 10 MB, the node keeps the lines longer.

Two things that people try, and that do not help:

- Raise the marks. The disk fills up a little more, and then you have the same fault with less space. On a disk with no space at all, the store cannot work any more.
- Delete files in the folder of the store. This breaks an index. Delete a full index through the store."""

S5 = """To delete a day by hand is work for each day, and a person forgets it. The store knows the age of each index, so it can do this alone. It needs three things from you.

First the rule, with an age and an action. Its name is lifecycle policy. In the address, `_ilm` means "index lifecycle management":

```json seven-days.json:4
""" + pol + """
```

The rule alone does nothing, because no index has it. And tomorrow, the store makes a new index. So the second thing is a stencil for new indices, the index template. The star in the pattern `k8s-logs-*` stands for any day:

```json template.json:7
""" + tem + """
```

- `index.lifecycle.name` ties the index to the rule.
- `parse_origination_date` takes the age from the date in the name. Without it, the age begins when the index is made.
- `priority` is for a store with many templates: when two of them fit the same name, the larger number wins. Here only one fits, so 500 is only an example.
- `number_of_replicas: 0` is only for this lab with one node. At work, keep one copy on another node.
- `mappings` sets the types. An order number is a `keyword`, so it stays in one piece. `filler` is only the practice text of `fill.py`, and the store does not search in it.

The third part is for the indices that are there already. A template does not change them. In our test, ten old indices had `"managed": false` after the template came. This file, sent one time to `k8s-logs-*/_settings`, gives them the rule:

```json old-indices.json
""" + old + """
```

The three indices older than seven days went away in less than a minute, and the disk went from 86 to 61 percent. A normal store looks at the age every 10 minutes, and ours looks every 10 seconds.

How many days do you need? Take the size of one day, and calculate:

```text
size of one day x (days + 1) x copies
    < 80 percent of the disk
```

Our store normally has seven indices: today and the six days before it. The "+ 1" is for the time after midnight: the new day begins, and the oldest one is not away yet. In our lab, one day has 27 MB, so eight days have 216 MB. This is 68 percent of 320 MB.

Why under 80 percent? A normal week then never starts the alarm. And from 80 to 95 percent, 48 MB are free in our lab, more than one day of lines. So a person has time.

Why seven days, and not ten? Ten days and today are eleven, and 11 x 27 MB = 297 MB. This is 93 percent of the disk. Also ask the people who need the logs: a fault that a customer reports after ten days needs more than seven days. Some laws also say how long you must keep a log, or when you must delete it."""

S6 = """Take the smallest thing that does your job:

| Your case | Use |
|---|---|
| One server | The journal of the server, with a limit for its size |
| A small cluster | The log service of your cloud, or Loki, with seven days |
| Many teams search for words and numbers | Elasticsearch or OpenSearch, with a person who looks after it |

The way of the logs needs its own alarms, because the shop does not feel a fault there:

| Alarm | Why |
|---|---|
| The disk is over 80 percent | You have time before the first mark at 85 |
| No new line for ten minutes | It finds each fault: a full disk, a wrong password, no collector. Choose a time in which your programs always write a line |
| The health of the store is red | An index has no place. In our test, this came with the first new day |
| Fluent Bit repeats many tries | The store is slow, or it refuses lines |

An end date alone is not enough. A busy week, or one program that writes too much, can fill the disk in less than seven days. The lesson [Alarms with Prometheus and Alertmanager](#d52) shows how to write an alarm.

Two questions tell you in one minute if a store is healthy: the oldest line and the newest line.

```text
$ curl -s 'localhost:9200/k8s-logs-*/_search?size=1&sort=@timestamp:asc' \\
    | jq -r '.hits.hits[0]._source."@timestamp"'
2026-05-09T12:00:00Z
$ curl -s 'localhost:9200/k8s-logs-*/_search?size=1&sort=@timestamp:desc' \\
    | jq -r '.hits.hits[0]._source."@timestamp"'
2026-05-15T14:15:30.192Z
```

The oldest one is six days old, so the end date works. The newest one is less than one minute old, so the store takes lines."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


J = "-H 'Content-Type: application/json'"
T0 = step("Start the small cluster", 10,
    ["Open the folder `labs/train-tickets/cluster-logs`. Give Docker at least 4 GB of memory.",
     "Run the first three commands. They build the shop, make a cluster with three nodes, and load the shop into it.",
     "Run the next two commands. The first time, the node downloads Elasticsearch, about 740 MB. So the terminal says `Waiting for deployment`: 41 seconds in one run, and six minutes on a busy computer.",
     "If the command ends with \"timed out\", run it one more time. Go on only when it says `successfully rolled out`.",
     "Run the next two commands. They show the nodes and the Pods. Then ask the store with the last command how full its disk is."],
    "Three nodes, two Pods of the shop, and one store. The disk of the store is at 0 or 1 percent.",
    "docker build -q -t tickets:2.0 .\nkind create cluster --config kind.yaml \\\n    --image kindest/node:v1.37.0 --wait 90s\nkind load docker-image tickets:2.0 --name train-tickets\nkubectl apply -f store.yaml -f shop.yaml\nkubectl -n logging rollout status deploy/elasticsearch --timeout 1200s\nkubectl get nodes\nkubectl get pods -o wide\ncurl -s 'localhost:9200/_cat/allocation?h=node,disk.percent' \\\n    | grep store")
T1 = step("One collector on each node", 5,
    ["Look into the log folder of one node, and find the file of the shop.",
     "Tell Helm where the chart is, and install Fluent Bit. `--kube-context` names your practice cluster, so Helm never changes a different one.",
     "Run the line with `rollout status`. It waits until the DaemonSet is complete. Then run the last command, and read the column NODE."],
    "Three Pods with the name `fluent-bit-...`, and three different nodes: the control plane, `worker` and `worker2`.",
    "docker exec train-tickets-worker ls /var/log/containers\nhelm repo add fluent https://fluent.github.io/helm-charts\nhelm upgrade --install fluent-bit fluent/fluent-bit \\\n    --kube-context kind-train-tickets --version 0.59.1 -n logging -f fluent-bit-values.yaml\nkubectl -n logging rollout status daemonset/fluent-bit\nkubectl -n logging get pods -o wide")
T2 = step("Sell one seat two times", 4,
    ["Buy the seat 12A eight times. Kubernetes sends each call to one of the two Pods.",
     "The line `sleep 20` waits 20 seconds, because the lines need this time to the store. Then ask the store for the sales of this seat.",
     "Compare the two names at the end of the lines."],
    "Two of the eight answers say `seat 12A is yours`. The store shows two lines `seat sold`, and each one has another Pod. If you see only one, all calls went to the same Pod: buy the seat some times more.",
    "for n in 4820 4821 4822 4823 4824 4825 4826 4827; do \\\n    curl -d seat=12A localhost:8000/orders/$n; done\nsleep 20\ncurl -s 'localhost:9200/k8s-logs-*/_search?q=seat:12A+AND+event:\"seat+sold\"' \\\n    | jq -r '.hits.hits[]._source | [.event, .order, .kubernetes.pod_name] | join(\"  \")'")
T3 = step("Read an error in one piece", 3,
    ["Buy a seat that does not exist.",
     "Wait again with `sleep 20`. Then count the documents with the word `KeyError`.",
     "Read the full text of the document."],
    "The count is 1, and the text has all eight lines, from `Traceback` to `KeyError: 99`. If the count is 0, the line is still on its way: wait ten seconds, and ask again.",
    "curl -d seat=99Z localhost:8000/orders/4830\nsleep 20\ncurl -s 'localhost:9200/k8s-logs-*/_count?q=log:KeyError' | jq .count\ncurl -s 'localhost:9200/k8s-logs-*/_search?q=log:KeyError' \\\n    | jq -r '.hits.hits[0]._source.log'")
T4 = step("Fill the disk, and open the store again", 8,
    ["Run `fill.py`. It writes ten old days and today. This needs about one minute, and more on a busy computer.",
     "The line `sleep 30` waits, because the store must look at its disk first. Then send one line to the index of today: the answer is 429. If it is `null`, the store still took the line, so run `sleep 30` and the command one more time.",
     "Buy the seat 10C, and look for the order. It is not in the store.",
     "Read the name of the oldest index. It must be ten days old. Then run the next command, which deletes it.",
     "The line `sleep 45` waits until the store is open again. Then look at the disk, and look for the order one more time."],
    "First 95 percent and 429, and the count of the order is 0. After the deletion, about 87 percent, and the count is 1: the line waited in Fluent Bit.",
    "python3 fill.py\nsleep 30\ncurl -s " + J + " \\\n    localhost:9200/k8s-logs-$(date -u +%Y.%m.%d)/_doc \\\n    -d '{\"event\": \"test\"}' | jq '.status, .error.reason'\ncurl -d seat=10C localhost:8000/orders/4840\nsleep 10\ncurl -s 'localhost:9200/k8s-logs-*/_count?q=order:4840' | jq .count\ncurl -s 'localhost:9200/_cat/indices/k8s-logs-*?h=index&s=index' \\\n    | head -1\ncurl -s -X DELETE localhost:9200/$(curl -s \\\n    'localhost:9200/_cat/indices/k8s-logs-*?h=index&s=index' | head -1)\nsleep 45\ncurl -s 'localhost:9200/_cat/allocation?h=node,disk.percent' \\\n    | grep store\ncurl -s 'localhost:9200/k8s-logs-*/_count?q=order:4840' | jq .count")
T5 = step("Give each day an end", 5,
    ["Send the rule and the template to the store.",
     "List the indices. The old days are all there, because the template came after them.",
     "Send `old-indices.json` to all indices. The line `sleep 60` waits one minute, because the store needs some steps for a deletion.",
     "List them again, and look at the disk."],
    "First ten indices, then seven: today and the six days before it. The disk falls to about 61 percent. If the list still has ten, wait 30 seconds and list them again.",
    "curl -s -X PUT localhost:9200/_ilm/policy/seven-days \\\n    " + J + " -d @seven-days.json\ncurl -s -X PUT localhost:9200/_index_template/k8s-logs \\\n    " + J + " -d @template.json\ncurl -s 'localhost:9200/_cat/indices/k8s-logs-*?h=index&s=index'\ncurl -s -X PUT 'localhost:9200/k8s-logs-*/_settings' \\\n    " + J + " -d @old-indices.json\nsleep 60\ncurl -s 'localhost:9200/_cat/indices/k8s-logs-*?h=index&s=index'\ncurl -s 'localhost:9200/_cat/allocation?h=node,disk.percent' \\\n    | grep store")
T6 = step("Ask for the oldest and the newest line", 2,
    ["Run the two commands. The first one sorts from old to new, and the second one from new to old.",
     "Run the last command. It shows the time now in world time (UTC), which the store also writes. Compare the two times with it."],
    "The oldest line is six days old. The newest one is less than one minute old.",
    "curl -s 'localhost:9200/k8s-logs-*/_search?size=1&sort=@timestamp:asc' \\\n    | jq -r '.hits.hits[0]._source.\"@timestamp\"'\ncurl -s 'localhost:9200/k8s-logs-*/_search?size=1&sort=@timestamp:desc' \\\n    | jq -r '.hits.hits[0]._source.\"@timestamp\"'\ndate -u")

FILM = "The film and the lesson diagram show this picture already. The part adds the files, the tables and the exceptions."
SECTIONS = [
    {"h": "The search that ends on the ninth", "steps": [1, 5], "still": "3.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "The store finds old lines. How do you see that it takes no new ones?",
     "next": "Where are the lines before they come into the store?",
     "refs": [{"title": "Elastic: fix watermark errors", "url": ES + "troubleshoot/elasticsearch/fix-watermark-errors", "kind": "docs"}]},
    {"h": "A collector on each node", "steps": [6, 13], "still": "12.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "Where are the lines before they come into the store?",
     "next": "Many Pods write the same line. Which one was it?",
     "refs": [{"title": "Kubernetes: logging architecture", "url": K8 + "concepts/cluster-administration/logging/", "kind": "docs"},
              {"title": "Kubernetes: DaemonSet", "url": K8 + "concepts/workloads/controllers/daemonset/", "kind": "docs"}]},
    {"h": "Who wrote this line?", "steps": [14, 15], "still": "15.96", "body": S2, "try": T2, "no_figure": "The fields and the settings are lists of the same kind, so a table says it.",
     "q": "Many Pods write the same line. Which one was it?",
     "next": "An error has many lines. How does it stay in one piece?",
     "refs": [{"title": "Fluent Bit: the Kubernetes filter", "url": FB + "pipeline/filters/kubernetes", "kind": "docs"}]},
    {"h": "One error in one piece", "steps": [16, 17], "still": "17.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "An error has many lines. How does it stay in one piece?",
     "next": "All lines come in now. What happens when the disk is full?",
     "refs": [{"title": "Fluent Bit: the multiline filter", "url": FB + "pipeline/filters/multiline-stacktrace", "kind": "docs"}]},
    {"h": "What a full disk does", "steps": [18, 24], "still": "20.96", "body": S4, "figure": LOST, "try": T4,
     "q": "What happens to the new lines when the disk is full?",
     "next": "You opened the store by hand. Who does it next time?",
     "refs": [{"title": "Elastic: the marks of the disk", "url": ES + "reference/elasticsearch/configuration-reference/cluster-level-shard-allocation-routing-settings", "kind": "docs"},
              {"title": "Fluent Bit: how it tries again", "url": FB + "administration/scheduling-and-retries", "kind": "docs"}]},
    {"h": "An end date for old lines", "steps": [25, 28], "still": "26.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "How do old lines go away with no work by hand?",
     "next": "Do you always need such a store, and how do you see that it is healthy?",
     "refs": [{"title": "Elastic: settings of a lifecycle", "url": ES + "reference/elasticsearch/configuration-reference/index-lifecycle-management-settings", "kind": "docs"},
              {"title": "Elastic: index templates", "url": ES + "manage-data/data-store/templates", "kind": "docs"}]},
    {"h": "When you need it", "steps": [29, 32], "still": "31.96", "body": S6, "try": T6, "no_figure": "Cases and alarms with the same properties are tables.",
     "q": "Do you always need such a store, and how do you see that it is healthy?",
     "next": "A log shows what one program did. When a request goes through four programs, you want its full way: [Follow one request with OpenTelemetry](#d57).",
     "refs": [{"title": "Fluent Bit: lines in memory and on the disk", "url": FB + "administration/buffering-and-storage", "kind": "docs"}]},
]

L = {
    "id": "d56", "format": 2, "title": "Collect the logs of a whole cluster", "minutes": 80, "film": "d56-concept", "terminal": {"dir": "cluster-logs", "branch": ""},
    "lead": "Two passengers have the same seat, and the team needs the log of one day. This day does not exist: the disk of the log store was full, and the store refused each new line for days.",
    "goal": "By the end, you can collect the logs of each node and see which Pod wrote a line. You can also give old lines an end date.",
    "before": [
        {"id": "d55", "idea": "Fluent Bit sends each line to Elasticsearch, and an index is a named group of documents, one for each day."},
        {"id": "d39", "idea": "A Pod is the wrapper around a container, and it runs on one node of the cluster."},
        {"id": "d45", "idea": "Helm installs a package, the chart, and a file of values changes its settings."}],
    "warmup": {
        "q": "The disk of your log store is 95 percent full. A teammate searches for an old line. What does the store do?",
        "options": ["It gives the line, and it takes new lines too", "It gives the line, but it refuses new lines", "It refuses the search and new lines", "It deletes the oldest lines and goes on"],
        "answer": 1,
        "why": "The search still works, and this is the trap: it shows no fault. It never deletes a line by itself when you gave it no rule. The part \"What a full disk does\" shows it."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares the cluster with a town. Each street has a letter box and its own post worker, and all letters go to one sorting center. This picture stops at one place: a post worker comes some times each day and remembers nothing. Fluent Bit reads all the time, and it remembers its last line.",
    "in_your_world": "Run `kubectl get daemonset -A` in a cluster of your team. A name such as fluent-bit, alloy or filebeat is the collector. Compare the numbers DESIRED and the count of your nodes. Then ask who looks at the disk of the store, and after how many days a line goes away. Often nobody knows this, and then the answer is: when the disk is full.",
    "mistake": "The usual mistake is to write the rule and to stop there. A rule with no index does nothing, and a template does not change the old indices. So the store looks finished, and the disk still gets full. Ask the store which indices have a rule: `curl -s 'localhost:9200/k8s-logs-*/_ilm/explain'`, and look for `\"managed\": false`.",
    "compare": {
        "title": "Three places where a line can wait",
        "head": ["Question", "File on the node", "Fluent Bit", "Elasticsearch"],
        "rows": [["How long?", "Until 5 files of 10 MB are full", "Until 5 MB are full, in this lab", "Until its end date"],
                 ["After a new version of the shop?", "The file goes away with the Pod", "The lines are still there", "The lines are there"],
                 ["Who deletes it?", "The node", "Nobody: it goes on to the store", "Your rule"],
                 ["Search in all nodes?", "No", "No", "Yes"]],
        "note": "The first two places are only a wait. Plan them for less than one hour, not for days."},
    "worked": {
        "title": "Be the disk for ten days",
        "steps": [
            {"say": "You are the disk of the lab, with 320 MB. Each day brings 27 MB. Your mark is 95 percent, or 304 MB."},
            {"say": "With no rule, you count: how many days have a place?",
             "code": "304 MB / 27 MB = 11.3 days", "lang": "text"},
            {"say": "So after eleven days you are nearly full, and on day twelve the store closes. Nobody changed a thing on this day."},
            {"say": "Now you get the rule: an index goes away after seven days. You keep today and the six days before it. After midnight, there are eight until the oldest one is deleted, so you calculate with eight.",
             "code": "8 x 27 MB = 216 MB = 68 percent", "lang": "text"},
            {"say": "Then a busy week comes, and each day has 40 MB. You calculate again.",
             "code": "8 x 40 MB = 320 MB = 100 percent", "lang": "text"},
            {"say": "The rule is the same, and you are full again. So you need the alarm at 80 percent too. It gives a person the time to choose: fewer days, fewer lines, or a larger disk."}]},
    "lab": {
        "title": "Change the end date, and prove it", "minutes": 15,
        "files": ["labs/train-tickets/cluster-logs/seven-days.json", "labs/train-tickets/cluster-logs/template.json", "labs/train-tickets/cluster-logs/old-indices.json"],
        "run": "cp seven-days.json three-days.json",
        "steps": ["Open `labs/train-tickets/cluster-logs`, and run the command above. In the new file, change the age to three days.",
                  "Send the rule to the store under the name `three-days`. Then change the name of the rule in `template.json` and in `old-indices.json`. Send both files, as in the part \"An end date for old lines\".",
                  "Wait with `sleep 60`, and list the indices. Before you look, say how many days must be there.",
                  "Ask with `_ilm/explain` if each index has the new rule.",
                  "When you do not need the lab any more, delete the cluster: `kind delete cluster --name train-tickets`. All logs in it go away too."],
        "hints": ["The address of the rule is `localhost:9200/_ilm/policy/three-days`, and the age is `\"3d\"`.",
                  "The age begins at the start of the day in world time. An index of three days ago is more than three days old, except in the first moment of a day."],
        "done_when": "Three indices are there: today and the two days before it. Each one has `\"managed\": true` and the policy `three-days`, and the disk is under 35 percent."},
    "drill": {
        "title": "Write the rule from memory", "minutes": 5,
        "prompt": "Close this page. Write the lifecycle rule that deletes an index after 14 days. Then write the two settings of the template that tie a new index to this rule and take its age from the name. Compare your lines with the answer.",
        "answer": {"lang": "json", "src": '{\n  "policy": {\n    "phases": {\n      "delete": {"min_age": "14d", "actions": {"delete": {}}}\n    }\n  }\n}\n\n{\n  "index.lifecycle.name": "fourteen-days",\n  "index.lifecycle.parse_origination_date": true\n}'}},
    "recap": ["The lines of a container are in a file on its node, and the node keeps only the newest files.",
              "A DaemonSet puts one collector on each node, and the Kubernetes filter adds the Pod and the node to each line.",
              "A multiline rule says how an event begins, so one error is one document.",
              "At 95 percent, the store refuses new lines with 429. Old lines are still there, so nobody sees it.",
              "A lifecycle rule and an index template delete each day at its end date. Old indices need the rule by hand.",
              "An alarm for the disk and an alarm for no new line find what the rule does not."],
    "quiz": [
        {"q": "A cluster has 4 nodes that allow normal Pods, and 1 control plane with a taint. Fluent Bit is a DaemonSet with no toleration. How many collectors run?",
         "options": ["1", "4", "5", "One for each Pod of the shop"],
         "answer": 1, "why": "A DaemonSet puts one Pod on each node that allows it. The control plane refuses the Pod, and no error comes. In our lab with 3 nodes, we saw 2 collectors."},
        {"q": "The store had 96 percent. You deleted one index, and now it has 92 percent. It still answers 429. Why?",
         "options": ["The store opens only after a new start", "The deletion was not successful", "The store opens under the mark `high`, at 90 percent", "Fluent Bit must start again"],
         "answer": 2, "why": "The store closes at 95 percent, and it opens under 90 percent. Delete one more old index. A new start is not necessary."},
        {"q": "You send the policy and the template. Ten old indices are in the store, and one week later they are all still there. What is missing?",
         "options": ["The old indices do not have the rule", "The policy needs a phase `hot`", "The store is over 85 percent", "The template has a wrong priority"],
         "answer": 0, "why": "A template works only when an index is made. Send the two lifecycle settings one time to `k8s-logs-*/_settings`."},
        {"q": "The store was closed for two hours. After it, all lines of the shop are there, but the first hour of a loud Pod is not. What occurred?",
         "options": ["Fluent Bit deletes the lines of loud Pods", "The store sorted the lines wrongly", "The loud Pod wrote no lines in this hour", "The node replaced the files of the loud Pod before Fluent Bit read them"],
         "answer": 3, "why": "The node keeps a fixed size for each container. A quiet Pod needs days to fill it, and a loud one needs minutes. The lines that waited in replaced files are lost."},
        {"q": "Max searches the field `event.keyword` for `seat`, and he gets nothing. The lines have the event `seat sold`. Why?", "from": "d55",
         "options": ["The lines have no such event", "A keyword needs the full value", "The search is too early", "The word is too short"],
         "answer": 1, "why": "A keyword stays in one piece. Search for the full value `seat sold`, or use a text field."}],
    "terms": [
        {"term": "DaemonSet", "plain": "A rule of Kubernetes: one Pod on each node, also on a node that comes later."},
        {"term": "Taint and toleration", "plain": "A taint is a sign at a node: no normal Pods. A toleration is the permit of a Pod for such a node."},
        {"term": "Kubernetes filter", "plain": "The part of Fluent Bit that adds the Pod, the namespace and the node to a line."},
        {"term": "Multiline", "plain": "A rule that puts many lines together into one event, for example a Python error."},
        {"term": "Watermark", "plain": "A mark for the disk of Elasticsearch: 85, 90 and 95 percent. At the last one, the store takes no new line."},
        {"term": "Lifecycle", "plain": "A rule with an age and an action, for example: delete an index after seven days."},
        {"term": "Index template", "plain": "Settings and types that each new index with a certain name gets."},
        {"term": "Retention", "plain": "The number of days that you keep a log."}],
    "commands": [
        {"cmd": "curl -s 'localhost:9200/_cat/allocation?v'", "what": "Show how full the disk of each node of the store is."},
        {"cmd": "helm upgrade --install fluent-bit fluent/fluent-bit -n logging -f fluent-bit-values.yaml", "what": "Install Fluent Bit, or change it, with your settings."},
        {"cmd": "kubectl -n logging get pods -o wide", "what": "Show the collectors and their nodes."},
        {"cmd": "kubectl -n logging logs daemonset/fluent-bit", "what": "Read why the store refuses a line. This shows one of the collectors."},
        {"cmd": "curl -s 'localhost:9200/_cat/indices/k8s-logs-*?h=index,health,store.size&s=index'", "what": "List the days in the store, the oldest first."},
        {"cmd": "curl -s -X DELETE localhost:9200/k8s-logs-2026.05.05", "what": "Delete one day. This is final."},
        {"cmd": "curl -s 'localhost:9200/k8s-logs-*/_ilm/explain'", "what": "Show which index has a rule, and its age."}],
    "explain_back": {
        "prompt": "A teammate says: \"The log store is fine. I searched for a line one minute ago, and it was there.\" Explain why this is no proof, and what you ask the store.",
        "answer": "A full store still answers a search in the old days. It refuses only the new lines, and the shop does not feel it. So I ask for the newest line, and I compare its time with my clock. When it is less than five minutes old, the store takes lines. I also ask for the oldest line, because it shows if we have an end date. And I look at the disk: over 80 percent, we must act before the store closes at 95."},
    "interview": [
        {"q": "Why does a log collector run as a DaemonSet, and not as a Deployment?",
         "a": "The log files are on the disk of each node, so a collector must be on each node. A Deployment has a number of copies, and two of them can stand on one node while another node has none. A DaemonSet gives exactly one for each node, and a new node gets its Pod by itself. I also check the tolerations, or the control plane has no collector."},
        {"q": "Elasticsearch refuses all writes with 429 and says read-only-allow-delete. What do you do?",
         "a": "The disk went over the flood stage, by default 95 percent. I look at the disk with `_cat/allocation` and delete the oldest indices, not files. Under 90 percent, Elasticsearch removes the block itself. Then I repair the cause with a lifecycle rule and an index template. The old indices need the rule by hand. An alarm at 80 percent comes last."},
        {"q": "Can a log line get lost between the container and the store?",
         "a": "Yes. The node replaces old log files, the collector has a limited memory, and it can drop a line after a number of tries. I set the retries, I look at the size of the files on the node, and I make an alarm for \"no new line\". For events that must not get lost, for example payments, I use a database and not a log."},
        {"q": "How do you choose the retention for logs?",
         "a": "I ask how long after a fault people search, and what the law says about personal data and about records. Then I calculate the size of one day, times the days and the copies. It must fit under 80 percent of the disk. Different logs can have different days, so I use an index name for each kind."}],
    "deeper": {"minutes": 8, "body": """In the lab, Fluent Bit keeps the waiting lines in memory. When it starts again, it uses its bookmark and reads the files on the node. It can also write the waiting lines to a disk of the node, with `storage.type: filesystem`. Then a long wait needs less memory. But this disk also needs a limit, or the collector fills the disk of the node.

Without a setting, Fluent Bit can wait up to 2,000 seconds between two tries, or about 33 minutes. So after a long fault, new lines come first, and old ones come later. In the lab, `scheduler.cap: 30` makes this wait short.

At first, our Fluent Bit also read the log of Elasticsearch. Its lines have a field `log` with parts in it, and in our index `log` was a text. The store refused these lines with 400, and Fluent Bit tried again without an end. Two things help: give each kind of log its own index, or set `drop_unrecoverable_records: on`, which drops such a line and says so.

Elasticsearch has a newer form for logs, the data stream. It has one name for all days, and it begins a new index behind this name when the old one is large or old enough. So a very loud day does not make one very large index. The end date then stands in the lifecycle of the data stream. One index for each day is easier to see and to understand, so this lab uses it.

The fault of the shop is not in the log. Each Pod keeps its own list of the sold seats in its memory. The repair is one list for both in a database, with a rule that a seat can be there only one time. The lesson [Why Kubernetes](#d38) shows how a cluster runs more copies of one program."""},
    "sources": [
        {"title": "Elastic: fix watermark errors", "url": ES + "troubleshoot/elasticsearch/fix-watermark-errors"},
        {"title": "Elastic: the marks of the disk", "url": ES + "reference/elasticsearch/configuration-reference/cluster-level-shard-allocation-routing-settings"},
        {"title": "Kubernetes: logging architecture", "url": K8 + "concepts/cluster-administration/logging/"},
        {"title": "Fluent Bit: the Kubernetes filter", "url": FB + "pipeline/filters/kubernetes"},
        {"title": "Fluent Bit: how it tries again", "url": FB + "administration/scheduling-and-retries"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d56.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d56.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (3, 5): L["sections"][n - 1]["try"]["code"]["in"] = "cluster-logs"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
