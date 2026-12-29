"""Lesson d82, "Machines that come and go", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d82.py

Each number comes from a run on a Mac with 12 cores (Docker Desktop, kind with Kubernetes 1.37.0). The script cloud.py is a stand-in for the autoscaler and the cloud.
The scripts and the logs: brief/runs/d82/. The film: videos/story/d82. The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d82_fig import F6
from d82_values import V
K = "https://kubernetes.io/docs/"
AUTO, OVER, PRIO = K + "concepts/cluster-administration/node-autoscaling/", K + "tasks/administer-cluster/node-overprovisioning/", K + "concepts/scheduling-eviction/pod-priority-preemption/"
RES, PDB = K + "concepts/configuration/manage-resources-containers/", K + "tasks/run-application/configure-pdb/"
FAQ, KARP, PRICE = "https://github.com/kubernetes/autoscaler/blob/master/cluster-autoscaler/FAQ.md", "https://karpenter.sh/docs/concepts/disruption/", "https://aws.amazon.com/ec2/pricing/on-demand/"
LAB = ROOT.parent / "labs/bookshop-recipes"
FILE = lambda f: (LAB / f).read_text().rstrip()

S1 = """Build the practice cluster, and fill it.

A short reminder: a [cluster](#d38) is a group of machines that Kubernetes manages as one. Each copy of an app lives in a [Pod](#d39). The [request](#d43) of a copy is the part of a machine that is kept for it.

This is the calculation for one machine of the lab:

| | Thousandths of a processor |
|---|---|
| The machine has for all Pods | 1100m |
| Its network helper asks for | 100m |
| Left for the copies | 1000m |
| One copy asks for | 250m |
| Places | 1000 / 250 = 4 |

`m` means one thousandth of a processor. The value that is there for Pods has the name `Allocatable`. It is always smaller than the full machine, because Linux and the [kubelet](#d38) need a part too.

This is a machine with four copies. On this page, `...` stands for the lines and columns that we left out:

```text
@@ALLOC@@
```

100 percent of the processor is reserved. And this is what the same machine uses at this moment:

```text
@@STATS@@
```

`CPU %` counts in percent of one processor. We looked three times and saw @@IDLE3@@ percent. The number jumps, because the helpers of the machine work now and then. So the machine is full, and it has almost nothing to do.

Why does the scheduler not look at the real use? The use changes every second, but a Pod stays for days. If a crowd comes, all copies need their part at the same moment.

A machine has memory too, and a copy can ask for it in the same way. The machine is full when one of the two is gone:

| Free on the machine | A copy asks for | Result |
|---|---|---|
| 500m, 2 Gi | 250m, 1 Gi | It fits |
| 0m, 2 Gi | 250m, 1 Gi | `Insufficient cpu` |
| 500m, 0.5 Gi | 250m, 1 Gi | `Insufficient memory` |

A copy with no request asks for zero. We tried it: it also started on a full machine. There it takes time from the others."""

S2 = """Look for the word `Pending`, and read the reason before you do anything.

```text
@@PENDING@@
```

The event of such a Pod gives the reason, shortened here:

```text
@@EVENT@@
```

| Part of the text | Meaning |
|---|---|
| `0/3 nodes are available` | None of the three machines can take this Pod |
| `untolerated taint` | A machine has a sign that keeps Pods away. Here it is the control plane |
| `Insufficient cpu` | Too little of the processor is free. This is about requests, not about the real use |

A taint is a mark on a machine: only Pods that accept this mark may start there. The control plane has one, so that apps do not take its place.

Two programs change numbers here, and it is easy to mix them up:

| | Autoscaler for Pods ([HPA](#d43)) | Node autoscaler |
|---|---|---|
| Changes | The number of copies | The number of machines |
| Looks at | The use of the copies | Pods that wait for a place |
| Time until it helps | About one minute, if there is a place | 3 to 4 minutes more on Google Cloud |
| Without the other one | Copies wait as `Pending` | Nobody asks for more copies |

A node autoscaler adds a machine only when this helps. It calculates first: does the waiting Pod fit on a new, empty machine? A Pod that is larger than every machine waits with no end.

The number of new machines is a division, rounded up. Twenty copies with four places on each machine need five. Twenty-one copies need six."""

S3 = """Start the stand-in, and play the crowd.

`cloud.py` is not a real autoscaler. It has the same rules, and it plays the cloud too:

| Step | Real cloud | `cloud.py` |
|---|---|---|
| See a Pod that waits | Every 10 seconds | Every 10 seconds |
| Order a machine | A request to the cloud | It waits 60 seconds on purpose |
| The machine starts | A new computer | `docker restart` for a container |
| The machine joins the cluster | The same | The same |

This is the crowd, four copies more than there are places:

```text
@@CROWD1@@
```

And this is what the stand-in wrote:

```text
@@LOG1@@
```

We played this crowd seven times. All twelve copies were ready after @@NORANGE@@ seconds. Most of this time is the minute of the stand-in.

For a real cluster, you choose one of these two programs:

| | Cluster Autoscaler | Karpenter |
|---|---|---|
| What you give it | Groups of equal machines, each with a smallest and a largest number | Rules, for example which sizes are allowed |
| What it orders | One more machine of a group | A machine that fits the Pods that wait |
| Highest number | The largest number of each group | A limit for processor and memory |

Many clouds have one of them ready, as an option of the cluster. Set the highest number in each case. A wrong number in one file can order a hundred machines, and each one costs money.

The highest number has a price too: over it, copies wait. We asked for sixteen copies and set `MOST=3`. The stand-in wrote:

```text
@@MOST@@
```

So set an alarm for this state."""

S4 = """Cut the wait into pieces, and measure each piece in your own cloud.

| Piece | Time | Source |
|---|---|---|
| The autoscaler for Pods sees the crowd | Usually about 1 minute | Documentation |
| The node autoscaler sees the Pod and orders | Less than 30 seconds in most cases | Documentation |
| The machine starts and joins | 3 to 4 minutes on Google Cloud | Documentation |
| The machine loads the image | Size divided by speed | Calculate it |
| The app starts and is ready | 2 seconds in the lab | Our app |

The first three values are from the documentation of the Cluster Autoscaler. It says that the full way is usually about five minutes. Other clouds and other machines have other times.

A calculation for the image, with a network that brings 100 MB every second:

| Image | Calculation | Time |
|---|---|---|
| 2,000 MB | 2000 / 100 | 20 seconds |
| 150 MB | 150 / 100 | 1.5 seconds |

A new machine has no image yet, so it pays this time for each app. A [small image](#d22) is good work, but it does not touch the largest piece.

How do you measure the real wait? Compare two times of the same Pod: when somebody made it, and when it got its machine.

```bash
$ kubectl get events --sort-by=.lastTimestamp
```

Look for `FailedScheduling` and then `Scheduled` with the same name. In the test, you see at once which piece counts: with `MACHINE=20`, the stand-in waits 20 seconds and not 60. The box shows what this changes."""

S5 = """Give your reserve a number and a size.

The first file gives a name to a priority:

```yaml priority.yaml:5
""" + FILE("priority.yaml") + """
```

The second file uses this name. Four Pods sleep, and each one keeps one place:

```yaml reserve.yaml:15,16,21
""" + FILE("reserve.yaml") + """
```

| Line | Why |
|---|---|
| 15, the priority | The Pods get minus ten. A Pod with no name has zero, so it is stronger |
| 16, the grace period | The longest time that the Pod can keep its place after the order to stop. The normal value is 30 seconds |
| 19, the image | A very small program that sleeps. Each machine of the lab has it already |
| 22, the request | The same request as the shop. The hole must be large enough for one copy |

Why not zero for the grace period? @@GRACETEXT@@

Why does an empty machine not do the same? The autoscaler takes it away, because nobody needs it. It sees only Pods.

The Pods of the reserve first wait too, and so they order their own machine:

```text
@@LOGRES@@
```

When the scheduler stops a weaker Pod for a stronger one, this is preemption. Three things to know:

- It works for all Pods, not only for a reserve. If your cluster is full, the numbers say which app loses.
- Between equal numbers, nobody leaves.
- A [disruption budget](#d78) does not stop it for sure. The scheduler tries to respect it, but it goes on without it."""

S6 = """Play the same crowd again, and compare the seconds.

```text
@@CROWD2@@
```

In seven runs, all twelve copies were ready after @@WITHRANGE@@ seconds. The figure compares this with the runs before.

The placeholders come again, and now they wait. This orders the next machine, while the customers read already:

```text
@@LOG2@@
```

**The number must not be too low.** An example in the Kubernetes documentation uses the priority `-1000`. The Cluster Autoscaler ignores each Pod below `-10`: it orders no machine for it. Then your reserve works only while there is a free place by chance. We tried `-1000` with the stand-in, which has the same border. The four Pods stayed `Pending`, and no machine came.

**The size is a multiplication:** new copies in each minute, times the minutes until a machine works.

| Shop | Calculation | Machines with 4 places |
|---|---|---|
| Our example | 2 copies x 4 minutes = 8 places | 2 |
| A quick cloud | 2 copies x 1 minute = 2 places | 1 |
| A steep crowd | 10 copies x 4 minutes = 40 places | 10 |

The last row is too expensive for a reserve. If you know the hour, order the copies before it. This is one command for the autoscaler of the Pods, as before the sale in [Health, limits and more copies](#d43):

```bash
$ kubectl patch hpa bookshop -p '{"spec":{"minReplicas":40}}'
```

Do it half an hour early. After the crowd, set the old number back, or you pay for all the machines every night."""

S7 = """Find out why a machine stays, before you complain about the bill.

One machine with two processors costs 0.12075 dollars an hour (Amazon `m7i.large` in Frankfurt, list price of 28 December 2026). Calculate with 0.12:

| | Calculation | Dollars |
|---|---|---|
| One day | 0.12 x 24 | 2.88 |
| One month | 2.88 x 30 | 86 |
| 4 machines, 8 hours every night, one month | 4 x 8 x 0.12 x 30 | 115 |

The disk, the traffic and the control plane cost extra. A machine of the lab has one processor for its copies, and this one has two. So a copy of the live shop asks for more than 250m, and we count four copies on a machine in both.

The Cluster Autoscaler takes a machine away when all of this is true for ten minutes:

1. The Pods on it reserve less than half of the machine.
2. Each of them fits on another machine.
3. No rule keeps a Pod there.

Karpenter does not have the rule with the half. It compares prices, and it can also replace a machine with a cheaper one. The stand-in has only the rules 2 and 3, and it waits one minute.

In the evening, twelve copies become eight. Kubernetes removes the newest copies first, and they stood on one machine. One minute later, it goes:

```text
@@EVENING@@
```

At night, Sam sets the reserve to zero, and the shop has four copies. One machine is enough. But two stay on:

```text
@@NIGHT@@
```

The reason is the budget of the shop. It says that eight must stay, and only four run:

```text
@@PDB8@@
```

A better rule does not name the number of copies:

```yaml budget-one-away.yaml:6
""" + FILE("budget-one-away.yaml") + """
```

`maxUnavailable: 1` means that one copy may be away. This is right for four, eight and forty copies. After this change, the stand-in empties the machine, with the same [drain](#d78) as before an update:

```text
@@GOES@@
```

Other things that keep a machine:

| What stands on the machine | Why it stays |
|---|---|
| A Pod with no Deployment behind it | Nobody starts it again |
| A Pod with an `emptyDir`, a folder on the machine | The folder goes with the machine |
| The mark `cluster-autoscaler.kubernetes.io/safe-to-evict: "false"` | Somebody asked for it |
| A Pod that fits on no other machine | It has no place to go |"""

S8 = """Look at the load of one week, and then decide.

| Your load | What to do |
|---|---|
| Almost the same every day | A fixed number: what you need, plus two |
| High at a known hour | Machines that come and go, and an order before the hour |
| Jumps with no warning | The same, and a reserve |
| Your own computers in a cellar | A fixed number. A machine that is off saves only its power |

Why plus two? One machine can break, and one is for slow growth. Then you have time to order the next one by hand.

Compare the saved money with the work. In our example, it is 115 dollars a month. Somebody must also look after the numbers, the budgets and the alarms.

Do this:

- Write a request for each app, near to what it uses with a crowd.
- Set a highest number of machines.
- Set an [alarm](#d52) for a Pod that waits for more than five minutes. Then the machine is late, or it never comes.
- Play the crowd one time in a test cluster.

Do not do this:

- Do not let an app run with no request. The scheduler counts it as zero.
- Do not give a reserve a priority below the border of your autoscaler.
- Do not write a fixed number into a budget when the number of copies changes."""


def step(title, minutes, steps, expect, src, name="Terminal"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": name, "src": src}}


ON = "python3 cloud.py > cloud.log 2>&1 &\necho $! > cloud.pid"
OFF = 'kill "$(cat cloud.pid)"'
T1 = step("Fill two machines", 8,
    ["Open Docker Desktop. If you do not have the tools yet: `brew install kind kubectl`. Docker needs about 3 GB of free memory.",
     "Open the folder `labs/bookshop-recipes` in the terminal.",
     "Run the first line of the box. It needs one to three minutes. The first time, it also loads an image with about 0.4 GB.",
     "Run the next two lines. They start eight copies of the shop.",
     "Run the last two lines. Compare the reserved part with the used part."],
    "`cpu 1100m (100%)` in the column `Requests`, and a few percent under `CPU %`.",
    "bash start.sh\nkubectl apply -f bookshop.yaml\nkubectl rollout status deployment/bookshop\nkubectl describe node recipes-worker | grep -A 5 'Allocated resources'\ndocker stats --no-stream recipes-worker recipes-worker2")
T2 = step("Four copies with no place", 4,
    ["Run the first two lines of the box. They ask for twelve copies and wait five seconds.",
     "Run the next line. It shows only the Pods that wait.",
     "Run the next line, and find the two reasons in the text.",
     "Run the last line. It takes the four copies back."],
    "Four lines with `Pending`, and four events with `2 Insufficient cpu`. Nothing changes, even when you wait longer.",
    "kubectl scale deployment/bookshop --replicas=12\nsleep 5\nkubectl get pods --field-selector status.phase=Pending\nkubectl get events --field-selector reason=FailedScheduling\nkubectl scale deployment/bookshop --replicas=8")
T3 = step("Let a machine come", 6,
    ["Run the first two lines of the box. The stand-in starts in the background. It writes into `cloud.log`, and its number stands in `cloud.pid`, so that you can stop it later.",
     "Run the next line. It orders twelve copies and shows the time. It needs more than one minute.",
     "Run the last two lines. Read what the stand-in did, and look at the machines."],
    "First `without a place: 4`, then twelve ready copies after about 65 to 90 seconds. `recipes-worker3` is in the list.",
    f"{ON}\npython3 crowd.py 12\ncat cloud.log\nkubectl get nodes")
T4 = step("Make one piece shorter", 7,
    ["Run the first line of the box. The crowd goes.",
     "Run the next line. The script `until.py` waits until only two machines are on. This needs about one minute.",
     "Run the next three lines. They stop the stand-in and start it again, now with 20 seconds for a machine.",
     "Run the crowd again, and compare the seconds with the box before.",
     "Run the last four lines. The crowd goes, and the stand-in gets its normal time back."],
    "Twelve copies are ready about 40 seconds earlier than before. So the machine is the largest piece.",
    f"kubectl scale deployment/bookshop --replicas=8\npython3 until.py 2\n{OFF}\nMACHINE=20 python3 cloud.py > cloud.log 2>&1 &\necho $! > cloud.pid\npython3 crowd.py 12\nkubectl scale deployment/bookshop --replicas=8\n{OFF}\n{ON}")
T5 = step("Build the reserve", 5,
    ["Run the first line of the box. It waits until only two machines are on again.",
     "Run the next two lines. They send the two files.",
     "Run the next line. The Pods of the reserve wait at first, like copies of the shop.",
     "Run the next line. It ends when the reserve has its machine.",
     "Run the last line. Look where the four Pods stand."],
    "At the end, four Pods `reserve-...` are `Running` on `recipes-worker3`.",
    "python3 until.py 2\nkubectl apply -f priority.yaml\nkubectl apply -f reserve.yaml\nkubectl get pods -l app=reserve\nkubectl rollout status deployment/reserve --timeout=180s\nkubectl get pods -l app=reserve -o wide")
T6 = step("The same crowd, with a reserve", 5,
    ["Run the first line of the box, and look at the seconds.",
     "Run the next line. The Pods of the reserve are new, and they wait.",
     "Run the next line. It ends when the next machine is there.",
     "Run the last two lines. Read what the stand-in did, and count the machines."],
    "Twelve ready copies after about 5 to 15 seconds. One minute later, four Pods of the reserve run on `recipes-worker4`.",
    "python3 crowd.py 12\nkubectl get pods -l app=reserve\nkubectl rollout status deployment/reserve --timeout=180s\ncat cloud.log\nkubectl get nodes")
T7 = step("Let the machines go", 10,
    ["Run the first three lines of the box. The crowd goes, and the reserve goes to zero. After one or two minutes, two machines are left.",
     "Run the next three lines. The rule for eight comes, and then the night. The line with `sleep` waits for the stand-in.",
     "Run the next two lines. Find the line about the budget, and the number of allowed disruptions.",
     "Run the next two lines. The better rule comes, and one more machine goes.",
     "Run the last two lines. Count the machines."],
    "With the rule for eight, the stand-in says that the budget lets nobody leave. With the better rule, one machine for copies is left. Sometimes, all four copies stand on one machine by chance (one of our five runs). Then the other one is empty, and it goes after one minute with each rule.",
    "kubectl scale deployment/bookshop --replicas=8\nkubectl scale deployment/reserve --replicas=0\npython3 until.py 2\nkubectl apply -f budget-eight.yaml\nkubectl scale deployment/bookshop --replicas=4\nsleep 30\ntail -n 1 cloud.log\nkubectl get pdb\nkubectl apply -f budget-one-away.yaml\npython3 until.py 1\ncat cloud.log\nkubectl get nodes")
T8 = step("Find apps with no request", 3,
    ["Run the first line of the box. It shows each Pod of the cluster that waits.",
     "Run the second line. It shows the processor part that each Pod asks for.",
     "Look for `<none>`. These Pods count as zero."],
    "No Pod waits. Some helpers of the cluster have `<none>`, for example `kube-proxy`. Your app has `250m`.",
    "kubectl get pods -A --field-selector status.phase=Pending\nkubectl get pods -A -o custom-columns='NAME:.metadata.name,CPU:.spec.containers[*].resources.requests.cpu'")

FILM = "The film and the lesson diagram show this picture already. "
def ref(t, u): return {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Full, and almost asleep", "steps": [1, 7], "still": "6.96", "body": S1, "try": T1, "no_figure": FILM + "The calculation is a table.",
     "q": "The shop had machines that did almost nothing. Why did twenty copies find no place?", "next": "How do you see that a copy waits for a machine?",
     "refs": [ref("Kubernetes: requests and limits", RES)]},
    {"h": "More copies or more machines?", "steps": [8, 10], "still": "8.96", "body": S2, "try": T2, "no_figure": FILM + "The two programs have the same properties, so they are a table.",
     "q": "How do you see that a copy waits for a machine?", "next": "Who orders the machine, and what happens until it is there?",
     "refs": [ref("Kubernetes: machines that come and go", AUTO)]},
    {"h": "A machine comes", "steps": [11, 13], "still": "13.96", "body": S3, "try": T3, "no_figure": FILM + "The stand-in and the real cloud are a table.",
     "q": "Who orders the machine, and what happens until it is there?", "next": "The crowd waited more than a minute. Where did the time go?",
     "refs": [ref("Cluster Autoscaler: questions and answers", FAQ), ref("Kubernetes: the two autoscalers", AUTO)]},
    {"h": "Where the minutes go", "steps": [14, 15], "still": "14.96", "body": S4, "try": T4, "no_figure": FILM + "The pieces are a table with their sources.",
     "q": "Where does the time go, from the crowd to the new copy?", "next": "The machine is the longest piece, and you cannot make it shorter. How can it be there before the crowd?",
     "refs": [ref("Cluster Autoscaler: how fast it is", FAQ + "#how-fast-is-hpa-when-combined-with-ca")]},
    {"h": "Keep a reserve", "steps": [16, 20], "still": "18.96", "body": S5, "try": T5, "no_figure": FILM + "The two files are code with a table.",
     "q": "How can a machine be there before the crowd, when the autoscaler takes empty machines away?", "next": "Does it help, and how large must it be?",
     "refs": [ref("Kubernetes: a reserve with placeholder Pods", OVER), ref("Kubernetes: priority and preemption", PRIO)]},
    {"h": "The same crowd again", "steps": [21, 25], "still": "21.96", "body": S6, "figure": F6, "try": T6,
     "q": "Does the reserve help, and how large must it be?", "next": "Now more machines run. How do they go away again?",
     "refs": [ref("Cluster Autoscaler: priority and the border at -10", FAQ + "#how-does-cluster-autoscaler-work-with-pod-priority-and-preemption")]},
    {"h": "Empty machines go, or not", "steps": [26, 29], "still": "29.96", "body": S7, "try": T7, "no_figure": FILM + "The costs and the reasons are tables.",
     "q": "Why does a machine stay on when nobody needs it?", "next": "Do you need all this?",
     "refs": [ref("Cluster Autoscaler: which Pods keep a machine", FAQ + "#what-types-of-pods-can-prevent-ca-from-removing-a-node"), ref("Karpenter: when a machine goes", KARP), {"title": "Amazon EC2: prices", "url": PRICE, "kind": "docs"}]},
    {"h": "When, dos and don’ts", "steps": [30, 32], "still": "32.96", "body": S8, "try": T8, "no_figure": "The choice is a table, and two lists of rules have no relation to draw.",
     "q": "Do you need machines that come and go?", "next": "The machines come and go by themselves now. Who may order them, in which account? [Many accounts, one set of rules](#d83) shows it.",
     "refs": [ref("Kubernetes: the disruption budget", PDB)]},
]

L = {
    "id": "d82", "format": 2, "title": "Machines that come and go", "minutes": 75, "film": "d82-concept",
    "terminal": {"dir": "bookshop-recipes", "branch": ""},
    "lead": "Sarah cannot open a recipe for four minutes. The shop ordered twenty more copies of its app at once, but all machines were full, and a new machine needs minutes.",
    "goal": "By the end, you can explain why a Pod waits for a machine, keep a reserve for a crowd, and let empty machines go.",
    "before": [
        {"id": "d43", "idea": "The request of a copy is its reserved place, and an autoscaler changes the number of copies."},
        {"id": "d78", "idea": "To empty a machine, drain asks each Pod to leave, and a budget can say no."},
        {"id": "d14", "idea": "In a cloud, you rent a machine and pay for the time that it runs."}],
    "warmup": {
        "q": "A machine has one processor for its Pods. Four copies run there, each one asks for 250m, and all four sleep. Can a fifth copy with 250m start there?",
        "options": ["Yes, because the processor is almost idle", "No, because all four places are reserved", "Yes, but it is slow", "Only when one copy uses more than 250m"],
        "answer": 1,
        "why": "The scheduler adds the requests, not the real use. Four times 250m is 1000m, so nothing is free. The first part shows both numbers on a real machine."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares the cluster with a bus company. A passenger is a copy, and a bus is a machine. The office that sends a bus when people wait is the node autoscaler. The empty bus near the stop is the reserve, and at night the buses go back to the depot. \n\nThis picture stops at one place. A person can stand in a full bus for a short way. A Pod never gets a place on a machine that has too few free parts.",
    "in_your_world": "You meet this as five slow minutes: at the start of a sale, or when a large job starts at night. The graphs of the app look good again later, so nobody looks. In a review, look for three things. The first one is an app with no request. The second one is a cluster with no highest number of machines. The third one is a budget with a fixed number beside an autoscaler that changes the number of copies.",
    "mistake": "The usual mistake is to believe that the autoscaler for Pods is enough. It asks for more copies, and the number on the screen goes up. But a copy with no place helps nobody. The second usual mistake is a reserve that nobody tested. With a wrong priority, it looks right in the file and orders no machine.",
    "compare": {
        "title": "Two ways to be ready for a crowd",
        "head": ["", "Reserve", "Order before the hour"],
        "rows": [["Helps with", "A crowd that nobody knows", "A crowd at a known hour"],
                 ["Size", "Copies each minute times the minutes of a machine", "The full crowd"],
                 ["Costs", "All day and all night", "Only around the hour"],
                 ["Can go wrong", "The crowd is larger than the reserve", "Somebody forgets the date"]],
        "note": "Many shops use both: a small reserve every day, and an order before a sale."},
    "worked": {"title": "How large is the reserve of a ticket shop?", "steps": [
        {"say": "A ticket shop gets three more copies in each minute when a crowd comes. A new machine needs five minutes. Six copies fit on one machine."},
        {"say": "First the places. The reserve must last until the first new machine works.", "code": "3 copies x 5 minutes = 15 places", "lang": "text"},
        {"say": "Then the machines. You cannot rent half a machine, so round up.", "code": "15 places / 6 places = 2.5, so 3 machines", "lang": "text"},
        {"say": "Three machines have 18 places, so take 18 placeholders. With 15, the last machine has three places that nobody keeps.", "code": "replicas: 18", "lang": "text"},
        {"say": "What does it cost? Take 0.12 dollars an hour for one machine, as an example.", "code": "3 x 0.12 x 24 x 30 = 259 dollars a month", "lang": "text"},
        {"say": "Now the decision. If the crowd comes only on Fridays at ten, order the copies at half past nine. If it can come on any day, compare 259 dollars with the money that the shop loses on one bad evening."}]},
    "lab": {
        "title": "The newsletter never starts", "minutes": 20,
        "files": ["labs/bookshop-recipes/newsletter.yaml"],
        "run": "kubectl apply -f newsletter.yaml",
        "steps": ["Use the cluster of the boxes. The stand-in must run. `ps -p \"$(cat cloud.pid)\"` shows it, or start it again as in the third box.",
                  "Start the app `newsletter` with the command above. Wait half a minute, and look at its Pods and at `cloud.log`.",
                  "Find out why the stand-in orders no machine.",
                  "Correct the file: one copy of the newsletter needs one place. Before you send it, calculate: how many places are taken then, and how many machines are on?",
                  "Send the file, wait, and compare the machines with your number."],
        "hints": ["Read the last lines of `cloud.log`. It names the Pod and two numbers.",
                  "What is the largest part of a processor that a new machine of this lab has for copies?",
                  "Count the copies of the shop and of the newsletter. Then divide by four, and round up."],
        "done_when": "Both copies of the newsletter are `Running`. Your number of machines was right: 4 + 2 = 6 places, so two machines. At the end, stop the stand-in with `kill \"$(cat cloud.pid)\"`, and remove the cluster with `kind delete cluster --name recipes` and the files `cloud.log` and `cloud.pid`."},
    "drill": {
        "title": "Write a priority with no help", "minutes": 5,
        "prompt": "Close this page. Write a file for a priority with the name `spare`. A Pod with this priority must leave when a normal Pod needs the place. The Cluster Autoscaler must still order a machine for it. \n\nThen say which line in a Pod uses it, and what happens with the value `-500`. Compare your text with the answer.",
        "answer": {"lang": "yaml", "src": "# In the Pod: priorityClassName: spare\n# With -500, no new machine comes for it.\napiVersion: scheduling.k8s.io/v1\nkind: PriorityClass\nmetadata:\n  name: spare\nvalue: -10\nglobalDefault: false\ndescription: \"Gives its place away.\""}},
    "recap": ["A machine is full when all its parts are reserved, even when it has nothing to do.",
              "A new copy starts in seconds, and a new machine needs minutes. `Insufficient cpu` means: a machine is missing.",
              "A node autoscaler sees Pods that wait. It does not see the crowd.",
              "A placeholder keeps a place and gives it to a stronger Pod. Its priority is minus ten, not less.",
              "Reserve = new copies in each minute, times the minutes of a new machine.",
              "A machine goes when its Pods fit on the others. A budget with a fixed number can keep it."],
    "quiz": [
        {"q": "Twelve copies are ordered, eight are ready, and four are `Pending` with `Insufficient cpu`. What helps?",
         "options": ["Order sixteen copies", "One more machine", "Restart the four copies", "A smaller image"],
         "answer": 1, "why": "The four copies have no place. More copies make the queue longer, and a restart changes nothing."},
        {"q": "Why does a team use placeholders and not one empty machine?",
         "options": ["Placeholders cost nothing", "The autoscaler takes an empty machine away", "An empty machine cannot take new Pods", "Placeholders make the app start faster"],
         "answer": 1, "why": "The autoscaler sees only Pods. The placeholders reserve the machine, so it stays. It costs the same as every other machine."},
        {"q": "The reserve has the priority `-1000`, and it stays `Pending`. The cluster uses the Cluster Autoscaler. What is the reason?",
         "options": ["The number must be positive", "The autoscaler orders nothing for a Pod below -10", "The Pods are too small", "The scheduler does not know the class"],
         "answer": 1, "why": "Below the border, a Pod is not important enough for a new machine. With -10, it gets one."},
        {"q": "A crowd brings 4 more copies each minute. A machine needs 3 minutes and has 4 places. How many machines has the reserve?",
         "options": ["1", "3", "4", "12"],
         "answer": 1, "why": "4 copies times 3 minutes are 12 places. 12 divided by 4 is 3 machines."},
        {"q": "An app runs with 8 copies in the day and 4 at night. Its budget says `minAvailable: 8`. How many copies may leave at night?", "from": "d78",
         "options": ["4", "1", "0", "8"],
         "answer": 2, "why": "Only 4 are ready, and 8 must stay. So each eviction gets a no, and each machine with a copy stays on."}],
    "terms": [
        {"term": "Place", "plain": "The word of this lesson for the part of a machine that one copy reserves, here 250m of processor time."},
        {"term": "Request", "plain": "The part of a machine that is kept for a copy, even when the copy does not use it."},
        {"term": "Node autoscaler", "plain": "A program that orders a machine when Pods wait, and takes one away when its Pods fit on the others."},
        {"term": "Placeholder", "plain": "A Pod that sleeps and only keeps a place for a more important one."},
        {"term": "Priority", "plain": "A number for each Pod. When a place is missing, the larger number wins."},
        {"term": "Preemption", "plain": "The scheduler stops a weaker Pod, so that a stronger one gets its place."},
        {"term": "Taint", "plain": "A mark on a machine. Only Pods that accept it may start there."},
        {"term": "Allocatable", "plain": "What a machine has for all its Pods, without the part for Linux and the kubelet."}],
    "commands": [
        {"cmd": "kubectl get pods -A --field-selector status.phase=Pending", "what": "Show each Pod that waits."},
        {"cmd": "kubectl get events --field-selector reason=FailedScheduling", "what": "Show why the scheduler found no machine."},
        {"cmd": "kubectl describe node NODE", "what": "Show what is reserved on a machine, in the part `Allocated resources`."},
        {"cmd": "kubectl get priorityclass", "what": "Show each priority with its number."},
        {"cmd": "kubectl get nodes -w", "what": "Show each change of the machines, until you press Ctrl+C."},
        {"cmd": "kubectl get pdb -A", "what": "Show each budget. Zero allowed disruptions can keep a machine on."}],
    "explain_back": {
        "prompt": "A teammate says: our machines use only ten percent of their processors, so we never need more of them. What do you answer? Explain it with the recipe app.",
        "answer": "The machines of the bookshop were almost idle too. But each copy had reserved its place, and all places were taken. When the cook spoke on the radio, twenty new copies found no place and waited four minutes for new machines. The scheduler counts the requests, not the use. So we look at two numbers: what is reserved, and what is used. If the requests are much too large, we make them smaller. And for a crowd, we keep some places free with placeholders, because a new machine needs minutes."},
    "interview": [
        {"q": "What is the difference between the autoscaler for Pods and a node autoscaler?",
         "a": "The first one changes the number of copies, from their use. The second one changes the number of machines, from the Pods that wait. They work together: a crowd makes more copies, some find no place, and this orders a machine.\n\nThe important difference is the time. A new copy starts in seconds, and a new machine needs minutes."},
        {"q": "How do you keep a cluster ready for a sudden crowd?",
         "a": "I run placeholder Pods with a low priority, as large as a copy of the app. When the crowd comes, the scheduler stops them and gives their places to the app. Then the placeholders wait, and this orders the next machine.\n\nThe size is the number of new copies in each minute, times the minutes of a new machine. For a known hour, I raise the lowest number of copies before it."},
        {"q": "The bill is high, and the machines are half empty. Why does the autoscaler not take them away?",
         "a": "I look for a Pod that keeps each machine. Often it is a budget that lets nobody leave, a Pod with no Deployment, or a Pod with a local folder. Then I compare requests with the real use, because the autoscaler calculates with requests. A machine can be full on paper and empty in reality."},
        {"q": "When do you not use a node autoscaler?",
         "a": "When the load is almost the same every day, or when we own the machines. A fixed number with some spare machines is simpler, and no copy waits for a new machine. I calculate the saved money first, and compare it with the work."}],
    "deeper": {"minutes": 6, "body": """How does an autoscaler know that a machine helps? It does not try it. It has a picture of an empty machine in its memory, and it asks the rules of the scheduler: does this Pod fit there? Size, marks on the machine and wishes of the Pod all count. If the answer is no, it orders nothing, and the Pod waits with no end. So `Pending` with a node autoscaler has two reasons: the machine is on its way, or no machine of your list ever fits.

A third reason is the cloud itself. It can have no free computer of this size in this [zone](#d12). The documentation of Kubernetes names this limit too. So give the autoscaler more than one size or more than one zone.

Why does the scheduler not stop the four placeholders before the crowd comes? Because it acts only when a stronger Pod waits. And it looks for the machine where it does the least harm: weak Pods first, and as few as possible.

What happens with the request when it is wrong? If it is too small, too many copies go on one machine, and they are slow with a crowd. If it is too large, you pay for places that sleep. So measure the use with a crowd, as in [Health, limits and more copies](#d43), and take a little more.

How do you write the alarm for a Pod that waits? Prometheus can read a number for it from a helper with the name kube-state-metrics: `kube_pod_status_unschedulable`. Leave the reserve out of this alarm, because it waits after each crowd.

And why do real machines need so long? The cloud must find a free computer, copy a disk with the system, start Linux, start the kubelet and get the helpers for the network. In the lab, all this is there already, so the machine is ready 3 to 10 seconds after `docker restart`. This is why the stand-in waits one minute on purpose."""},
    "sources": [
        {"title": "Kubernetes: machines that come and go", "url": AUTO},
        {"title": "Kubernetes: a reserve with placeholder Pods", "url": OVER},
        {"title": "Kubernetes: priority and preemption", "url": PRIO},
        {"title": "Cluster Autoscaler: questions and answers", "url": FAQ},
        {"title": "Karpenter: when a machine goes", "url": KARP}],
}
try: L["stage"] = json.loads((ROOT / "content/stage/d82.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
if __name__ == "__main__":
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (1, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-recipes"
    t = json.dumps(L, indent=1, ensure_ascii=False)
    for k, v in V.items(): t = t.replace(f"@@{k}@@", json.dumps(v, ensure_ascii=False)[1:-1])
    out = ROOT / "content/lessons/d82.json"
    out.write_text(t + "\n")
    print("wrote", out.relative_to(ROOT), "NUMBERS MISSING" if "@@" in t or "(open)" in t else "")
