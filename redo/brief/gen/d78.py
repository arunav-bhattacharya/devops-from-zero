"""Lesson d78, "Update a cluster that is in use", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d78.py

Each number comes from a run on a Mac with 12 cores (Docker Desktop, kind with Kubernetes 1.37.0 and 1.36.4).
The scripts and the logs: brief/runs/d78/. The film: videos/story/d78. The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, sys, textwrap
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d78_fig import F4
from d78_values import V, VOICE, WORKED
K = "https://kubernetes.io/docs/"
DRAIN, PDB, EVICT = K + "tasks/administer-cluster/safely-drain-node/", K + "tasks/run-application/configure-pdb/", K + "concepts/scheduling-eviction/api-eviction/"
SPREAD, GUIDE, SKEW = K + "concepts/scheduling-eviction/topology-spread-constraints/", K + "reference/using-api/deprecation-guide/", "https://kubernetes.io/releases/version-skew-policy/"
POLICY, DISRUPT, NODES = K + "reference/using-api/deprecation-policy/", K + "concepts/workloads/pods/disruptions/", K + "concepts/architecture/nodes/"
GKE, EKS = "https://cloud.google.com/kubernetes-engine/docs/concepts/node-pool-upgrade-strategies", "https://docs.aws.amazon.com/eks/latest/userguide/managed-node-update-behavior.html"
LAB = ROOT.parent / "labs/tabletop"
FILE = lambda f: (LAB / f).read_text().rstrip()
def LINES(f, a, b): return "\n".join(FILE(f).split("\n")[a - 1:b])
def AT(f, word): return next(i for i, l in enumerate(FILE(f).split("\n"), 1) if word in l)

S1 = """Build the practice cluster, and look at the column `NODE` before anything else.

A short reminder: a [cluster](#d38) is a group of computers that Kubernetes manages as one. Each computer is a node, and this page calls it a machine. Each copy of an app lives in a [Pod](#d39). A [Deployment](#d40) says how many copies there must be.

This is what Nina saw after noon. On this page, we leave out some columns, and `...` stands for the rest of a name or a line:

```text
@@AFTERNOON@@
```

`READY` is good in both lines, and this is why nobody saw the danger. No check asks where a copy stands.

Why does a machine need a stop at all?

| What gets a new version | Why the programs on the machine stop |
|---|---|
| Linux | A new kernel, the core of Linux, works only after a new start of the machine |
| The kubelet, a new minor version | Kubernetes supports this only on an empty machine |
| The machine itself, in many clouds | The old one is deleted, and a new one takes its place |

A Pod belongs to one machine until its end. Nothing can carry it to another one. When it stops, the Deployment orders a new Pod with a new name and a new address. Between the two stands the start time of your app:

| Start of a new copy | Time |
|---|---|
| Load the image, when the machine does not have it | Seconds to minutes |
| Start the program | Often less than a second |
| Get ready: read data, open connections | Ten seconds in our order app |

So measure this time for your app. It is the length of the break when all copies go together."""

S2 = """Close the machine, empty it, and open it again. Three commands do this.

| Command | New copies | Copies that are there |
|---|---|---|
| `kubectl cordon NODE` | Not allowed | Stay and work |
| `kubectl drain NODE` | Not allowed | Must leave |
| `kubectl uncordon NODE` | Allowed | Nothing changes |

After `cordon`, the state of the machine has a second word:

```text
@@CORDON@@
```

`drain` with no option stops, because it finds the helpers of the machine:

```text
@@HELPERS@@
```

`DaemonSet-managed` means that a DaemonSet started these Pods. This is a rule that keeps one Pod on each machine, for the network or for the logs. It also starts them on a closed machine. So `--ignore-daemonsets` is right in almost each case.

Two more options have a price. Read the error first, and add an option only when you know what goes away:

| Error of `drain` | Meaning | Option |
|---|---|---|
| `cannot delete Pods with local storage` | A Pod has an `emptyDir`, a folder that goes with the Pod | `--delete-emptydir-data` |
| `... Pods that declare no controller` | Nobody starts this Pod again | `--force` |

With the right option, the command works:

```text
@@DRAIN@@
```

After `uncordon`, the machine is open, and it stays empty. The scheduler chooses a machine only when a Pod starts."""

S3 = """Count the lost orders first. Then you know if your cure works.

`guests.py` sends five orders each second. It prints a dot for each good second, and an `X` for each second with a lost order:

```text
@@NOON@@
```

In this run, @@NOONLOST@@ of 300 orders were lost, all in @@NOONSEC@@ seconds. The first and the last bad second also have some good orders, so it is less than 6 times 5. We ran this test four times, and the number went from @@NOONMIN@@ to @@NOONMAX@@.

Why six seconds, when a copy needs ten to start? The old copies still answered for five seconds after the order to stop. The next part says why.

Both evictions went out at once, because `drain` does not wait between two Pods. It does not know that they belong to one app.

The first cure is a rule for the scheduler:

```yaml orders-spread.yaml:@@SPREADLINES@@
""" + textwrap.dedent(LINES("orders-spread.yaml", AT("orders-spread.yaml", "topologySpread"), AT("orders-spread.yaml", "matchLabelKeys"))) + """
```

In the file, these lines stand under `spec` of the Pod, six spaces more to the right.

| Line | Meaning |
|---|---|
| `topologyKey` | Spread over the machines. Each machine has a label with its host name. With `topology.kubernetes.io/zone`, you spread over the zones of a cloud |
| `maxSkew: 1` | The largest difference between two machines. 1 is the smallest value: three copies on two machines can never be equal |
| `whenUnsatisfiable` | `ScheduleAnyway`: start the copy also at a bad place. `DoNotSchedule`: let it wait |
| `matchLabelKeys` | Count only copies of the same version. The label `pod-template-hash` is different for each version |

Why not the strict `DoNotSchedule`? A closed machine still counts as a machine with zero copies. We tested it: after `drain`, the new copy stayed `Pending`, and only one copy ran.

```text
@@STRICT@@
```

If you need the strict rule, add `nodeTaintsPolicy: Honor`. Then a closed machine does not count.

Does the scheduler not spread the copies by itself? It tries. We started both copies again, five times for each file, while both stood on one machine:

| File | One copy on each machine |
|---|---|
| With the rule | @@SPREADA@@ of 5 |
| The rule with no `matchLabelKeys` | @@SPREADB@@ of 5 |
| No rule | @@SPREADC@@ of 5 |

So in this small, empty cluster, the scheduler needs no help: it has a weak rule of its own. But it is only one wish beside others, such as free memory. Your own rule stands in the file, everybody can read it, and you can make it strict.

The middle row is a trap. During a new start, the old copies are still there. Without `matchLabelKeys`, they count too, so both new copies avoid the old machine and go to the same other one."""

S4 = """Write the second cure as a sentence, and then as a file:

```yaml rule-one.yaml:1,2,6
""" + FILE("rule-one.yaml") + """
```

The cluster turns it into one number:

```text
@@PDB@@
```

`ALLOWED DISRUPTIONS` is the number of ready copies minus the number that must stay. An eviction gets a yes only while it is larger than zero.

Now the same `drain` looks like this. The lines with `error` are cut here:

```text
@@RULE@@
```

`will retry after 5s` is the important part. The answer behind it has the number 429, too many requests: not now, ask again. In our four runs, `drain` needed @@RULEMIN@@ to @@RULEMAX@@ seconds with the rule.

Two things must be true, or the rule helps less:

- **Ready is true.** Without a [readiness check](#d40), a copy counts as ready when its container starts. Then the second one leaves too early.
- **A copy finishes its work.** At the end of a Pod, two things start at the same time. The program gets the signal to stop, and all machines hear that they must send it no more orders. This news can come later than the signal. So our app answers for five more seconds.

The figure shows both effects. The second one is small on a quiet computer: two lost orders in three tests. On a large or busy cluster, the news can need longer. If you cannot change the code, let the container wait before the signal: `lifecycle: { preStop: { sleep: { seconds: 5 } } }`."""

S5 = """Look at one number before each update: `ALLOWED DISRUPTIONS`. Zero means that `drain` will wait.

```text
@@TRAP@@
```

Without `--timeout`, the command goes on with no end. In the help text of kubectl, zero means no limit, and zero is the normal value.

How long must the limit be? Measure a good `drain`, and take some times more. Ours needed 22 seconds, so 60 are enough here. A new machine must often load the image first, so the last part takes 120. For a machine with many apps, begin with ten minutes, and correct it after the first update. A limit that is too short stops a good `drain` too.

After the error, the machine is still closed. No order was lost, but there is less room. Open it again, or correct the rule and start `drain` one more time.

| Copies | The rule | May leave | `drain` |
|---|---|---|---|
| 2 | `minAvailable: 1` | 1 | Works |
| 3 | `minAvailable: 2` | 1 | Works |
| 2 | `minAvailable: 2` | 0 | Waits with no end |
| 1 | `minAvailable: 1` | 0 | Waits with no end |
| 2 or more | `maxUnavailable: 1` | 1 | Works |
| 1 | `maxUnavailable: 1` | 1 | Works, with a break |

`maxUnavailable: 1` says the same from the other side: one copy may be away. It also fits when somebody changes the number of copies later, so the documentation recommends it. We used `minAvailable`, because you can check it with one minus.

The rule answers only evictions. So it does not help each time:

| What happens | Does the rule stop it? |
|---|---|
| `kubectl drain`, the update of many clouds | Yes |
| `kubectl delete pod` | No |
| A new version of the app | No. The [rollout](#d40) has its own numbers |
| `drain --disable-eviction` | No. It deletes the Pods |
| A machine loses its power | No |

We switched one of two machines off, with one copy on each. The other copy worked all the time. But in the first @@DEADSEC@@ seconds, @@DEADLOST@@ of the orders were lost, because the cluster still sent them to the dead machine. The new copy was ready after @@DEADNEW@@ seconds, so after about six minutes.

Kubernetes waits like this on purpose: 50 seconds after the last sign of a machine, it calls the machine lost. The last sign came about nine seconds before we switched it off, so we counted only @@DEADSEC@@. Then it waits five minutes until it orders new copies. A short break in the network must not start hundreds of Pods again."""

S6 = """Compare two versions before you update anything: the one of the control plane, and the one of each machine.

```text
@@NODES@@
```

A version such as `v1.36.4` has three parts:

| Part | Name | What can change |
|---|---|---|
| `1` | Major | Has not changed since 2015 |
| `36` | Minor, about three each year | New things come, old ones can go |
| `4` | Patch | Only repairs |

The rules are short, and the main reason is this: a new server knows the questions of the older versions, but not the other way. `kubectl` is an exception: one version newer is supported too.

| Part of the cluster | Compared with the API server at 1.37 |
|---|---|
| kubelet on a machine | 1.37, 1.36, 1.35 or 1.34. Never newer |
| `kubectl` on your laptop | 1.38, 1.37 or 1.36 |
| The API server itself | One minor version at a time, with no jump |

So this is the order of an update:

1. Read the notes of the new version, and check your files (the next part).
2. Update the control plane, one minor version.
3. Update the machines, one after the other. They can also wait.
4. Go to the next minor version.

A machine can go from 1.35 directly to 1.37, when the control plane is there already. Three minor versions are about one year. So a machine needs this kind of stop only about one time each year. Repairs, the last number, come more often.

In a cloud, step 2 is a button or one line of [Terraform](#d35). While a control plane with only one server gets its update, `kubectl` gets no answer. The apps go on, because the machines run them."""

S7 = """Send all your files to a cluster with the new version, and store nothing.

The first line of a file has two parts. In `policy/v1`, `policy` is the group, a family of kinds. `v1` is the version of the form. The word in the version tells you how long it stays:

| Version of the form | What it means | How long it works |
|---|---|---|
| `v1alpha1` | A first try, normally switched off | Can go at any time |
| `v1beta1` | A test for many people | After the notice of its end: nine months or three minor versions, the longer one |
| `v1` | Finished | Kubernetes has no plan to remove one |

The old project of Tabletop has a rule with an old form:

```text
@@OLDFILE@@
```

`ensure CRDs are installed first` is a hint for new [kinds](#d44). Here, it leads you to the wrong place: the kind is there, but not in this form.

`--dry-run=server` finds such a file without a change:

```text
@@DRYRUN@@
```

This is why you check on a test cluster: it has the new version before the live one. `--dry-run=client` is not enough, because it does not ask the server to check the fields.

There is an earlier notice too. When a form still works but has an end, the server sends a warning with each answer:

```text
@@WARNING@@
```

Do not only change the number. A new form can have other fields: read the [guide of the removed forms](""" + GUIDE + """). In `policy/v1`, for example, an empty `selector: {}` means all Pods of the namespace, and before it meant none."""

S8 = """Replace one machine, and keep the counter in view.

```text
@@JOB@@
```

The counter in our run, with a full line for each minute:

```text
@@JOBCOUNT@@
```

This is the order for each machine:

| Step | Command | Go on when |
|---|---|---|
| 1. Look | `kubectl get pdb -A` | No line has 0 allowed disruptions |
| 2. New machine | `kubectl uncordon NEW` | Its state is `Ready` |
| 3. Empty the old one | `kubectl drain OLD --ignore-daemonsets --timeout=10m` | The last line says `drained` |
| 4. Wait | `kubectl get deployments -A` | All copies are ready |
| 5. Take it out | `kubectl delete node OLD` | The machine is off the list |

Why one at a time? The copies of the empty machine need room on the others. With three machines that are 80 percent full, one can already be too many: the new copies stay `Pending`. So bring the new machine first.

What a cloud does for you, and where it stops:

| Cloud | What it does with your rule |
|---|---|
| Google GKE | Waits for up to one hour. Then it stops the Pods anyway |
| Amazon EKS, managed machines | Waits 15 minutes. Then the update fails with `PodEvictionFailure`, if you do not force it |

Do this:

- Look at `NODE` before and after each update.
- Set a time limit, and write down who gets the alarm when it ends.
- Try a `drain` in the test cluster each month, so a wrong rule shows up on a quiet day.

Do not do this:

- Do not write a rule that needs all copies.
- Do not use `--disable-eviction` or `--force` because you are in a hurry.
- Do not write a rule for an app with one copy. Tell its users the time of the break."""


def step(title, minutes, steps, expect, src, name="Terminal"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": name, "src": src}}


D = "--ignore-daemonsets"
T1 = step("Build the cluster and find the copies", 8,
    ["Open Docker Desktop. If you do not have the tools yet: `brew install kind kubectl`. Docker needs about 3 GB of free memory.",
     "Open the folder `labs/tabletop` in the terminal.",
     "Run the first four lines of the box. They build the cluster and the app, and close the new machine for now. The first time, kind loads two images with about 0.4 GB each.",
     "Run the last three lines. They start the app and show its copies. Look at the column `NODE`."],
    "Two copies with `1/1`, one on `tabletop-worker` and one on `tabletop-worker2`.",
    "kind create cluster --config cluster.yaml --wait 90s\ndocker build -t tabletop-orders:1.0 .\nkind load docker-image tabletop-orders:1.0 --name tabletop\nkubectl cordon tabletop-worker3\nkubectl apply -f orders.yaml\nkubectl rollout status deployment/orders\nkubectl get pods -o wide")
T2 = step("The last update", 5,
    ["Run the first two lines of the box. They close `worker2` and show the list of the machines.",
     "Run the next line. It stops with an error, and names two helpers.",
     "Run the next line. It empties the machine.",
     "Run the last three lines. They open the machine again, wait for the new copy, and show the Pods."],
    "At the end, both copies are on `tabletop-worker`. `worker2` is open and has no copy.",
    f"kubectl cordon tabletop-worker2\nkubectl get nodes\nkubectl drain tabletop-worker2\nkubectl drain tabletop-worker2 {D}\nkubectl uncordon tabletop-worker2\nkubectl rollout status deployment/orders\nkubectl get pods -o wide")
T3 = step("Noon, and the first cure", 6,
    ["Run the first line of the box. The guests order for one minute, in the background.",
     "Run the next two lines. They wait five seconds and empty the machine with both copies.",
     "Run the line with `wait`. It ends together with the guests. Read the last line of the counter.",
     "Run the last four lines. They open the machine, send the spread rule and show the copies."],
    "About 6 to 10 seconds with `X`, and about 25 to 45 lost orders. Both programs write into one window, so their lines mix. After the spread rule, each machine has one copy. An old copy can still say `Terminating` for up to 30 seconds.",
    f"python3 guests.py 60 &\nsleep 5\nkubectl drain tabletop-worker {D}\nwait\nkubectl uncordon tabletop-worker\nkubectl apply -f orders-spread.yaml\nkubectl rollout status deployment/orders\nkubectl get pods -o wide")
T4 = step("Noon with the budget", 6,
    ["Run the first two lines of the box. They send the rule and show its number.",
     "Run the next three lines. They bring both copies onto `worker2`, as before noon.",
     "Run the next three lines: guests, a short wait, and `drain`. Read the lines with `will retry`.",
     "Run the last two lines, and read the counter."],
    "`ALLOWED DISRUPTIONS` is 1. `drain` says `will retry after 5s` some times and then `drained`. The counter says `lost: 0`.",
    f"kubectl apply -f rule-one.yaml\nkubectl get pdb\nkubectl drain tabletop-worker {D}\nkubectl uncordon tabletop-worker\nsleep 15\npython3 guests.py 60 &\nsleep 5\nkubectl drain tabletop-worker2 {D}\nwait\nkubectl uncordon tabletop-worker2")
T5 = step("Build the trap, and leave it", 5,
    ["Run the first two lines of the box. The rule now says that two must stay.",
     "Run the next line. It ends with an error after 20 seconds. This limit is so short only because we know that the rule can never be true.",
     "Run the next two lines. They open the machine and bring the good rule back.",
     "Run the last three lines. The copies start again, one after the other, and spread."],
    "First `ALLOWED DISRUPTIONS` 0, and `global timeout reached: 20s`. At the end, each machine has one copy that is `Running`.",
    f"kubectl apply -f rule-two.yaml\nkubectl get pdb\nkubectl drain tabletop-worker {D} --timeout=20s\nkubectl uncordon tabletop-worker\nkubectl apply -f rule-one.yaml\nkubectl rollout restart deployment/orders\nkubectl rollout status deployment/orders\nkubectl get pods -o wide")
T6 = step("Compare the versions", 3,
    ["Run the first line of the box. The column `VERSION` shows the kubelet of each machine.",
     "Run the second line. It shows your `kubectl` and the API server.",
     "Compare both with the table. Is each distance allowed?"],
    "`v1.37.0` for the control plane and `worker3`, `v1.36.4` for the two old machines. The distance is one, so it is allowed. If `kubectl` prints a warning about the skew, update it with `brew upgrade kubectl`.",
    "kubectl get nodes\nkubectl version")
T7 = step("Find the old form", 4,
    ["Run the first line of the box. It lists the forms of the group `policy` that your cluster knows.",
     "Run the second line. It checks both files of the old project.",
     "Run the last two lines. They write the new form into a new file, and check it."],
    "Only `policy/v1`. Then one good line and one error with `policy/v1beta1`. At the end `created (server dry run)`.",
    "kubectl api-versions | grep policy\nkubectl apply --dry-run=server -f old-project/\nsed 's/v1beta1/v1/' old-project/receipts-rule.yaml > receipts-rule-new.yaml\nkubectl apply --dry-run=server -f receipts-rule-new.yaml")
T8 = step("Replace the old machine", 6,
    ["Run the first three lines of the box. The guests order, and the new machine opens.",
     "Run the next line. It empties the old machine.",
     "Run the next three lines. They wait for the new copy, take the machine off the list, and switch it off.",
     "Run the line with `wait`, and read the counter. The last two lines show the machines and the copies."],
    "`lost: 0`. The list has no `tabletop-worker` any more. One copy is on `worker2`, and one is on `worker3`.",
    f"python3 guests.py 90 &\nsleep 5\nkubectl uncordon tabletop-worker3\nkubectl drain tabletop-worker {D} --timeout=120s\nkubectl rollout status deployment/orders\nkubectl delete node tabletop-worker\ndocker stop tabletop-worker\nwait\nkubectl get nodes\nkubectl get pods -o wide")

FILM = "The film and the lesson diagram show this picture already. "
def ref(t, u): return {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Two copies, one machine", "steps": [1, 6], "still": "4.96", "body": S1, "try": T1, "no_figure": FILM + "The reasons and the times are tables.",
     "q": "The app has two copies, and both are ready. How can one update close the shop?", "next": "How do you empty a machine before its update?",
     "refs": [ref("Kubernetes: what stops a Pod", DISRUPT)]},
    {"h": "Close a machine and empty it", "steps": [7, 12], "still": "11.96", "body": S2, "try": T2, "no_figure": FILM + "The three commands are a table.",
     "q": "How do you empty a machine before its update?", "next": "Both copies stand together now. What does the next update cost?",
     "refs": [ref("Kubernetes: empty a machine safely", DRAIN)]},
    {"h": "Count the lost orders, then spread the copies", "steps": [13, 15], "still": "14.96", "body": S3, "try": T3, "no_figure": "The tests of the rule are a table with three rows, and the counter is a line of text.",
     "q": "Both copies stand together. What does an update cost now?", "next": "The rule counts only at the start. What protects the copies between two starts?",
     "refs": [ref("Kubernetes: spread rules", SPREAD)]},
    {"h": "One copy must always be ready", "steps": [16, 19], "still": "17.96", "body": S4, "figure": F4, "try": T4,
     "q": "What stops the second copy from leaving too early?", "next": "What happens when the rule is too strict?",
     "refs": [ref("Kubernetes: the disruption budget", PDB), ref("Kubernetes: evictions and their answers", EVICT)]},
    {"h": "When drain waits, and what the rule cannot do", "steps": [20, 22], "still": "20.96", "body": S5, "try": T5, "no_figure": FILM + "The cases are tables.",
     "q": "What happens when the rule is too strict?", "next": "The machines can be emptied. In which order do the parts get their new version?",
     "refs": [ref("Kubernetes: how to choose the numbers", PDB), ref("Kubernetes: when a machine is silent", NODES)]},
    {"h": "Which part gets the new version first?", "steps": [23, 24], "still": "24.96", "body": S6, "try": T6, "no_figure": FILM + "The allowed distances are a table.",
     "q": "In which order do the parts get their new version?", "next": "The new version can refuse an old file. How do you find it before?",
     "refs": [ref("Kubernetes: the allowed distance of versions", SKEW)]},
    {"h": "Find the old files before the update", "steps": [25, 27], "still": "27.96", "body": S7, "try": T7, "no_figure": FILM + "The versions of a form are a table.",
     "q": "The new version can refuse an old file. How do you find it before?", "next": "Now all is ready. What does the full job look like?",
     "refs": [ref("Kubernetes: removed forms, version by version", GUIDE), ref("Kubernetes: how long a form stays", POLICY)]},
    {"h": "The full job, dos and don’ts", "steps": [28, 32], "still": "29.96", "body": S8, "try": T8, "no_figure": "The order of the work is a table, and two lists of rules have no relation to draw.",
     "q": "What does the full job look like?", "next": "Nina typed each command by hand. How does a cluster follow a folder in Git by itself? [GitOps with Argo CD](#d47) shows it.",
     "refs": [{"title": "Google GKE: how it replaces machines", "url": GKE, "kind": "docs"}, {"title": "Amazon EKS: how it replaces machines", "url": EKS, "kind": "docs"}]},
]

L = {
    "id": "d78", "format": 2, "title": "Update a cluster that is in use", "minutes": 75, "film": "d78-concept",
    "terminal": {"dir": "tabletop", "branch": ""},
    "lead": "Laura cannot order her lunch for six minutes. The team updated one machine of its cluster, and both copies of the order app stood on it. All checks were green before.",
    "goal": "By the end, you can empty and replace a machine of a cluster while customers use it, and you can explain why drain sometimes waits.",
    "before": [
        {"id": "d40", "idea": "A Deployment keeps the number of copies, and a readiness check says when a copy can work."},
        {"id": "d43", "idea": "The customers of a lost copy go to the copies that are left."},
        {"id": "d46", "idea": "Look at the state and the events first, and then change one thing."}],
    "warmup": {
        "q": "An app has two copies, and both are ready. You restart one machine of the cluster. When does the app stop for all customers?",
        "options": ["Never, because it has two copies", "When both copies stand on this machine", "Always, for 30 seconds", "When the machine is too full"],
        "answer": 1,
        "why": "A restart stops each program on the machine. Two copies help only when they stand on two machines. The first part shows how to see this."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares the update with a hotel that gets new paint, floor by floor. A floor is a machine. The sign at the lift is cordon, and drain sends the guests to a different floor. The two night porters are the two copies, and the house rule is the budget: one is always at the desk. \n\nThis picture stops at one place. A guest stays the same guest. A Pod does not move: it ends, and a new one starts on another machine.",
    "in_your_world": "You see this problem as a short break that comes back each month, always on the night of the updates. Nobody finds a fault in the app, because it has none. In a review, look for three things. The first one is an app with two copies and no budget. The second one is a budget with the same number as the copies. The third one is a file with `beta` in its first line.",
    "mistake": "The usual mistake is to believe that two copies are safe. The second usual mistake comes from the cure: a rule that all copies must stay. It looks strong, and for months nothing happens. Then a security update must go out in one night, and no machine can be emptied. So test each new rule with one `drain` in a test cluster.",
    "compare": {
        "title": "Two rules, two jobs",
        "head": ["", "Spread rule", "Disruption budget"],
        "rows": [["Question", "Where does a new copy start?", "May this copy leave now?"],
                 ["Who reads it", "The scheduler", "The API server, at each eviction"],
                 ["When", "Only at the start of a Pod", "Only at planned work"],
                 ["Place", "In the Deployment", "A file of its own"],
                 ["Helps when a machine dies", "Yes: one copy is left", "No"]],
        "note": "You need both. The first one makes a bad place rare, and the second one protects you when it happens."},
    "worked": {"title": "The update of a colleague does not go on", "steps": WORKED},
    "lab": {
        "title": "The rule of another team stops you", "minutes": 20,
        "files": ["labs/tabletop/task-menus.yaml"],
        "run": "kubectl apply -f task-menus.yaml",
        "steps": ["Use the cluster of the boxes. Start the app `menus` with the command above. One of its two objects is refused.",
                  "Find the reason, correct one line, and send the file again.",
                  "Now `worker2` must be empty: `kubectl drain tabletop-worker2 --ignore-daemonsets --timeout=60s`. It does not work. Find the app that says no, and the reason.",
                  "Correct the rule, send it, and run `drain` again.",
                  "Look where all copies are now, and say which command you need after `worker2` is open again."],
        "hints": ["Compare the line `apiVersion` of the rule with `rule-one.yaml`.",
                  "`kubectl get pdb` shows one line with 0 allowed disruptions.",
                  "Two copies, and two must stay. Which of the two numbers do you change?"],
        "done_when": "`drain` ends with `node/tabletop-worker2 drained`, and `menus` had a ready copy all the time. At the end, remove the cluster with `kind delete cluster --name tabletop` and the file `receipts-rule-new.yaml`."},
    "drill": {
        "title": "Write a budget with no help", "minutes": 5,
        "prompt": "Close this page. The payment app has four copies with the label `app: payments`. Three must always be ready. \n\nWrite the file. Then say how many copies may leave when all four are ready, and how many when one of them is not ready. Compare your text with the answer.",
        "answer": {"lang": "yaml", "src": "# All ready: 4 - 3 = 1 may leave\n# One is not: 3 - 3 = 0, drain waits\napiVersion: policy/v1\nkind: PodDisruptionBudget\nmetadata:\n  name: payments\nspec:\n  minAvailable: 3\n  selector:\n    matchLabels:\n      app: payments"}},
    "recap": ["Cordon stops new copies. Drain also asks the old ones to leave, and new Pods start on other machines.",
              "Two copies on one machine go together. Only the column `NODE` shows this.",
              "A spread rule works when a Pod starts. A budget works when somebody asks a Pod to leave.",
              "Ready copies minus the number that must stay: this many may leave. If it is zero, drain waits.",
              "First the control plane, then the machines. A machine is never newer.",
              "Check all files on the new version with `--dry-run=server` before the update."],
    "quiz": [
        {"q": "You run `kubectl cordon` for a machine with three copies of an app. What happens to these copies?",
         "options": ["They stop", "They go to other machines", "They work as before", "They wait as `Pending`"],
         "answer": 2, "why": "Cordon only closes the door for new Pods. Drain is the command that empties the machine."},
        {"q": "`drain` prints `will retry after 5s` for one Pod. What does this mean?",
         "options": ["The machine is broken", "A budget does not permit it now, and drain asks again", "The Pod has a fault in its code", "The option for the helpers is missing"],
         "answer": 1, "why": "This is the budget at work. If a new copy gets ready, the next try works. If the rule can never be true, it waits with no end."},
        {"q": "An app has three copies and the rule `minAvailable: 3`. What do you change?",
         "options": ["Nothing, this is the safest rule", "Use `--disable-eviction` at the update", "Say that two must stay", "Delete one copy"],
         "answer": 2, "why": "3 minus 3 is 0, so no copy may ever leave. With two that must stay, one of three may leave."},
        {"q": "The control plane has version 1.37. Which kubelet is not allowed?",
         "options": ["1.38", "1.36", "1.35", "1.34"],
         "answer": 0, "why": "A machine may be up to three minor versions older, but never newer than the API server."},
        {"q": "With no readiness check, an app loses orders during `drain`, also with a budget. Why?", "from": "d40",
         "options": ["The budget needs the check to start", "A new copy counts as ready when its container starts", "Drain does not wait for a budget", "The scheduler refuses the copy"],
         "answer": 1, "why": "Started is not ready. The budget counts the new copy too early, and the old one leaves while the new one still loads its data."}],
    "terms": [
        {"term": "Cordon", "plain": "Close a machine for new Pods. The Pods that run there stay."},
        {"term": "Drain", "plain": "Close a machine and ask each of its Pods to leave."},
        {"term": "Eviction", "plain": "The request that one Pod leaves its machine. The cluster can say no."},
        {"term": "Spread rule", "plain": "Lines in a Deployment that put the copies on different machines. The scheduler reads them when a Pod starts."},
        {"term": "Disruption budget", "plain": "A file that says how many copies of an app must stay ready during planned work."},
        {"term": "Version skew", "plain": "The distance between the versions of two parts of a cluster."},
        {"term": "API version", "plain": "The first line of a file: the version of its form. A cluster refuses a form that it does not know."},
        {"term": "DaemonSet", "plain": "A rule that keeps one Pod on each machine, for example for the network."}],
    "commands": [
        {"cmd": "kubectl get pods -A -o wide", "what": "Show all Pods with their machine."},
        {"cmd": "kubectl cordon NODE", "what": "Close a machine for new Pods."},
        {"cmd": "kubectl drain NODE --ignore-daemonsets --timeout=60s", "what": "Empty a machine, and give up after one minute."},
        {"cmd": "kubectl uncordon NODE", "what": "Open the machine again."},
        {"cmd": "kubectl get pdb -A", "what": "Show each budget, and how many copies may leave now."},
        {"cmd": "kubectl rollout restart deployment/NAME", "what": "Start the copies again, one after the other, so that they spread."},
        {"cmd": "kubectl apply --dry-run=server -f FOLDER", "what": "Let the server check all files, and store nothing."},
        {"cmd": "kubectl api-versions", "what": "List the forms that the cluster knows."}],
    "explain_back": {
        "prompt": "A teammate wants to update a machine at noon and says: we have two copies, so nothing can happen. What do you answer? Explain it with the café app.",
        "answer": "The order app had two copies too, but both stood on one machine. The update stopped both, and nobody could order until a new copy was ready. So first we look at the column NODE. Then we write two rules. The spread rule puts the copies on two machines when they start. The budget says that one must always be ready, so drain takes the second copy only when a new one works. Then we drain with a time limit, and a counter shows that no order is lost."},
    "interview": [
        {"q": "How do you update a Kubernetes cluster with no break for the customers?",
         "a": "I check all files against the new version first, for example with a dry run on a test cluster. Then the control plane goes up one minor version. After that, I replace the machines one at a time. A new one comes, I drain the old one, and I wait for all copies.\n\nThe apps must be ready for it too: two copies on different machines, a readiness check, a budget, and a clean stop."},
        {"q": "`kubectl drain` hangs. What do you do?",
         "a": "I read which Pod it names, and I look at `kubectl get pdb` in this namespace. Zero allowed disruptions has two usual reasons. The rule needs all copies, so I talk to its owner and change the number, or I add a copy. Or a copy is not ready, so I look for its fault.\n\nI do not go around the rule with `--disable-eviction`, because this stops the copies that it protects."},
        {"q": "What does a PodDisruptionBudget not do?",
         "a": "It answers only evictions, so it helps with planned work. It does not stop a machine that dies, a `kubectl delete pod`, or a rollout. It also starts no copies: this is the job of the Deployment. And it does not know where the copies stand. For this, I use a spread rule."},
        {"q": "Why does the control plane get the update before the machines?",
         "a": "The kubelets ask the API server, and a new server still understands the questions of older kubelets, up to three minor versions back. The other way is not supported: a newer kubelet can use something that the old server does not know."}],
    "deeper": {"minutes": 6, "body": """How does the cluster say no? `drain` does not delete a Pod. It sends a small object with the name Eviction to the API server. The server reads the budget, and it takes one away from the allowed number in the same moment. So two people who drain two machines at the same time cannot both get the last yes.

What if a copy is broken already? Think of an app with two copies, and one of them never gets ready. One is ready, one must stay, so nobody may leave. The broken copy also blocks the machine, although it helps nobody.

For this case, the budget has a field: `unhealthyPodEvictionPolicy: AlwaysAllow`. Then a copy that is not ready may always leave. The documentation recommends it.

What about an app that must have exactly one copy, for example a small database? No rule can help, because there is no second copy that takes the work. Choose a time, tell the people, and let the rule out. Or change the app so that a second copy can take over.

What happens to a file in the old form when the cluster goes on? The cluster does not store your file. It stores the object, and it can give it out in each form that it knows. So a budget that somebody made years ago still works today, and `kubectl get pdb -o yaml` shows it with `policy/v1`.

The danger is only in the folder with your files, in your charts, and in programs that talk to the API server. For programs, the API server has a counter, `apiserver_requested_deprecated_apis`. It shows which old forms somebody still asks for.

And why do we start the copies again after an update, and not let a program do it? There is one: the descheduler, a project beside Kubernetes. It looks for copies at a bad place and evicts them, so it respects your budget. In a small cluster, `rollout restart` does the same work with less to look after."""},
    "sources": [
        {"title": "Kubernetes: empty a machine safely", "url": DRAIN},
        {"title": "Kubernetes: the disruption budget", "url": PDB},
        {"title": "Kubernetes: spread rules", "url": SPREAD},
        {"title": "Kubernetes: the allowed distance of versions", "url": SKEW},
        {"title": "Kubernetes: removed forms, version by version", "url": GUIDE}],
}
try: L["stage"] = json.loads((ROOT / "content/stage/d78.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
if __name__ == "__main__":
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (3, 4, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "tabletop"
    t = json.dumps(L, indent=1, ensure_ascii=False)
    for k, v in V.items(): t = t.replace(f"@@{k}@@", json.dumps(v, ensure_ascii=False)[1:-1])
    out = ROOT / "content/lessons/d78.json"
    out.write_text(t + "\n")
    print("wrote", out.relative_to(ROOT), "NUMBERS MISSING" if "@@" in t else "")
