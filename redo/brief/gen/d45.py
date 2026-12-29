"""Lesson d45, "Helm and Kustomize", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d45.py

Each output comes from a run in a kind cluster (Helm 4.3.3, Kubernetes 1.37.0) or, with no cluster, on the test Mac.
The scripts and the logs: brief/runs/d45/. The film: videos/story/d45. The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, re, sys, textwrap
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d45_fig import F1, SIX, ONE, mid
from d45_values import out, cut, history, part, table, waits
H, K = "https://helm.sh/docs/", "https://kubernetes.io/docs/"
UP, USE, ADV, CH, TIPS, KUS = H + "helm/helm_upgrade/", H + "intro/using_helm/", H + "topics/advanced/", H + "topics/charts/", H + "howto/charts_tips_and_tricks/", K + "tasks/manage-kubernetes-objects/kustomization/"
LAB = ROOT.parent / "labs/bookshop-chart"
FILE = lambda f: (LAB / f).read_text().rstrip()
def LINES(f, a, b): return "\n".join(FILE(f).split("\n")[a - 1:b])
def AT(f, word): return next(i for i, l in enumerate(FILE(f).split("\n"), 1) if word in l)
def few(t, *keep):
    """Some lines of a long output, with ... between them."""
    L = t.split("\n"); r = [L[0]]; gap = False
    for l in L[1:]:
        if any(k in l for k in keep): r += (["..."] if gap else []) + [l]; gap = False
        else: gap = True
    return "\n".join(r + (["..."] if gap else []))

T = "chart/templates/bookshop.yaml"
S1 = f"""Measure the fault first, before you look for its cause. One copy is healthy, and still an order takes a minute.

A short reminder: a cluster is a group of servers that [Kubernetes](#d38) manages. A [Deployment](#d40) is the plan of an app: its image, its settings and the number of copies. An [image](#d17) is a packed copy of the app, and `bookshop:2.0` is its name and its version. A [Service](#d41) is the fixed door in front of all copies.

Calculate the queue:

| | One copy | Six copies |
|---|---|---|
| Orders that come in a second | 4 | 4 |
| Orders that the copies complete in a second | 2 | 12 |
| Orders that stay and wait | 2 in each second | None |
| In the queue after 60 seconds | 120 | It does not grow |
| Wait of the next order | 120 ÷ 2 = 60 seconds | Mostly less than 1 second |

The lab has the same shop. Each copy completes one order after the other, and one order needs half a second. A [Pod](#d38), the thin box around a container, has the name `customers` here. It sends four orders in each second. We ran each test three times, and the figure has the middle value.

With one copy, the last order waited 63 to 71 seconds, because this computer was busy. With six copies, some orders waited up to 4 seconds. The Service chooses a copy by chance, so two orders can meet at one copy.

Look at the output of the command that Sam used (the column AGE is left out here):

```text
@@GET1@@
```

`READY 1/1` means: one copy is ready, and the plan wants one. Both numbers come from the current plan. So this command can never tell you that the plan itself is wrong. You need a second thing to compare with: the file in which your team wrote the number.

The numbers 4 and 2 are examples of this lab. But the rule holds for each app: when more work comes than the copies complete, the queue grows until customers give up.

This is also why the wait in the story is one minute, and not longer, after a full hour. When a customer gives up, the shop removes the order from the queue. The small shop of the lab does not do this. There, the wait grows as long as orders come."""

S2 = f"""Compare the two files of the shop, and count the lines that must be different.

`diff` is a tool that compares two files. A line with `<` stands only in the first file, and a line with `>` only in the second one. `6c6` means: line 6 of the first file and line 6 of the second one are not equal.

```text
@@DIFF@@
```

Three of 25 lines are different. The other 22 stand in both files, so each change must be made two times.

What does a forgotten change cost? Nothing on the same day. That is the danger: both files are correct, and Kubernetes takes both. The two shops only behave differently. Then a test in the test shop does not prove much for production.

There are three ways out:

| Way | Where the equal lines stand | Where the different values stand |
|---|---|---|
| Two full files | In both | In both |
| A text with holes (Helm) | One time, in the template | On one list for each shop |
| A small change on top (Kustomize) | One time, in a normal file | In one small file for each shop |

The next parts build the second way, from one line to the full shop. The third way comes after it."""

S3 = f"""Fill one hole by hand, and then let Helm do the same.

[YAML](#d21) is a form of text for settings: a name, a colon and a value. `replicas: 6` is such a line. `replicas` is the word of Kubernetes for copies.

This is the smallest template. It has one line, and the hole stands in braces:

```yaml hole/templates/one.yaml:1
{FILE("hole/templates/one.yaml")}
```

Read the hole from the left to the right:

| Sign | What it means |
|---|---|
| `{{{{` and `}}}}` | Here a hole begins, and here it ends |
| `.Values` | The list with the values |
| `.copies` | The line `copies` on this list |

And this is the list:

```yaml hole/values.yaml:1
{FILE("hole/values.yaml")}
```

`helm template` puts both together:

```text
@@HOLE@@
```

Three minus signs begin a new file in the output. The line with `# Source` names the template. Kubernetes reads neither of them.

The name on the list and the name in the hole must be equal, also in large and small letters. Helm gives no error when they are not. The hole then stays empty.

The word "template" has a second meaning. In a Deployment, the [Pod template](#d40) is the part that describes one copy. A Helm template is a full file with holes. This file can have a Pod template in it.

A chart is the folder around all of this:

| File | What stands in it |
|---|---|
| `Chart.yaml` | The name and the version of the chart |
| `values.yaml` | The list with the first values |
| `templates/` | The files with holes |

The names of these files are fixed, because Helm looks for exactly these names."""

S4 = f"""Read the chart of the shop, and then look at the finished file before anything goes to a cluster.

These lines have three of the four holes (the spaces at the left are shorter here):

```yaml {T}:{AT(T, "image:") - AT(T, "containers:") + 1},{AT(T, "value:") - AT(T, "containers:") + 1},{AT(T, "limits:") - AT(T, "containers:") + 1}
{textwrap.dedent(LINES(T, AT(T, "containers:"), AT(T, "limits:")))}
```

The fourth one is `replicas: {{{{ .Values.copies }}}}`, higher in the same file. The file `service.yaml` has no hole, because its lines are equal in all shops. Helm gives it out as it is.

Now there are two lists. The defaults stand in `chart/values.yaml`, and your own list is `values-prod.yaml`:

| Line | Defaults | Your list | Result |
|---|---|---|---|
| `copies` | 1 | 6 | 6 |
| `memory` | 128Mi | 256Mi | 256Mi |
| `text` | Welcome | Free delivery for books | Free delivery for books |
| `version` | "2.0" | "2.0" | "2.0" |

Helm begins with the defaults. Then it writes the file from `-f` over them. Last, it writes each value from `--set` over the result. The later one wins.

What happens with an empty hole? We tried it with each line:

| Empty | Result |
|---|---|
| `copies` | Kubernetes takes one copy |
| `memory` | The copies have no memory limit |
| `text` | The page has no text |
| `version` | Helm stops: `YAML parse error` |

Only one of the four gives an error. This is why the maker of a chart writes a default for each hole.

Write the version in quotes. Without them, YAML reads `2.0` as a number, and a number has no last zero. We tried it: the result was `image: bookshop:2`, and there is no such image."""

S5 = f"""Install the shop, and then make the mistake of Sam in your own cluster.

`helm install` needs a name, a chart and your list:

```text
@@INSTALL@@
```

A chart that is installed with a name is a release. In Helm, this word means one installation. The [release of a new version](#d01) for the customers is something else.

Helm has no program that stays in the cluster. After each command it ends. What it knows stands in a [Secret](#d42), a list that opens only with a right of its own:

```text
@@SECRET@@
```

The last part of the name, `v1`, is the revision: the number of the note. In the Secret are the chart, your list and the finished files. We opened one, and it was all there. So a password in your list also stands in this Secret.

Now the short command, and the two questions after it:

```text
@@SHORT@@
```

Compare what Helm does with the last list:

| Command | Values that Helm uses |
|---|---|
| `helm upgrade bookshop ./chart` | The defaults, and your last list |
| `helm upgrade ... --set version=2.1` | The defaults, and only this value |
| `helm upgrade ... -f values-prod.yaml` | The defaults, and only this file |

We ran all three. So the rule has one question: does the command have a value? If yes, the last list does not count.

Why does Helm not add the new value to the last list? A line that is not in your file can have two meanings: "keep the old value" or "take the default again". Helm cannot know which one you want. So it uses only what you give, and the same file always gives the same result.

`STATUS: deployed` does not say that the shop works. It says that the cluster took the files. We gave a version that does not exist, 9.9, and Helm said `deployed` for this one too."""

S6 = f"""Go back with the number of the good revision, and then make the upgrade with the full list.

```text
@@HISTORY@@
```

The history has more columns, with the time and the chart. A rollback does not remove revision 2. It writes a new one with the content of revision 1. So you can always see what happened. Helm keeps the last ten revisions, if you do not change this with `--history-max`.

Two things surprise people:

- A rollback takes back all of the files. The shop has six copies again, and also the old version.
- It does not touch your files. If `values-prod.yaml` has a mistake, the next upgrade brings it back.

Then change the line `version` in the file, and give the full file:

```text
@@RIGHT@@
```

What if nobody has the file? These are your ways, from the best one to the worst one:

| Way | What it takes | Its danger |
|---|---|---|
| Save the list: `helm get values bookshop -o yaml` | The last list, as a file | None, if you read it before you use it |
| `--reset-then-reuse-values` | New defaults, last list, new value | The settings stand in no file |
| `--reuse-values` | Old defaults, last list, new value | A new hole stays empty |

We tested the last row with a new chart. It has a fifth hole, `checkSeconds`, with the default 3:

```text
@@REUSE@@
```

With `--reuse-values`, the hole stayed empty, and Kubernetes took its own value, 10. With `--reset-then-reuse-values`, it got the 3."""

S7 = f"""Put a small change on a normal file, with no hole and no Helm.

`kubectl` cannot read a template:

```text
@@BRACES@@
```

It can read the base of Kustomize, because the base is a normal file with one copy. This is the patch for production:

```yaml overlays/prod/copies.yaml:6
{FILE("overlays/prod/copies.yaml")}
```

`kind` and `name` say which object the patch is for. All other lines are the change. A second file says what belongs together:

```yaml overlays/prod/kustomization.yaml:2,4
{FILE("overlays/prod/kustomization.yaml")}
```

Two dots mean: one folder up. So `../../base` goes two folders up and then into `base`. A folder with such a file, on top of a base, is an overlay.

For all four settings of production, the folder `overlays/prod-full` has a patch with three of them, and a short form for the version:

```yaml overlays/prod-full/kustomization.yaml:5-7
{FILE("overlays/prod-full/kustomization.yaml")}
```

We compared its result with the result of Helm for the version 2.1. The two tools gave the same objects to the cluster.

But they do not do the same after that:

| Question | Helm | Kustomize |
|---|---|---|
| Who fills or changes the files? | `helm` | `kubectl`, it is built in |
| What stays in the cluster? | A note for each revision | Only the objects |
| The way back | `helm rollback` | The older files from Git |
| A file goes out of the folder | Its object is deleted | Its object stays |

We tested the last row with the Service of the shop. After the next `helm upgrade`, it was gone. After the next `kubectl apply -k`, it was still there, and you must delete it by hand."""

S8 = f"""Ask who uses the files, and take the smallest tool that is enough.

| Your case | Take | Reason |
|---|---|---|
| One app in one place | A plain file | Nothing is there two times |
| Your own app in two or three places | Kustomize | Normal files, and small changes |
| Other people install your app | Helm | A package with a version and a list |
| You install a program of other people | Helm, if they give a chart | You write only your list |

You can meet both in one cluster. But give each object to one tool only, or one tool stops at the changes of the other one.

Do this:

- Keep one list for each place in Git, and give the full list with each upgrade.
- Look first: `helm template`, or `helm get values` for a release that is there.
- Write down which version of a chart you install, with `--version`. If not, the newest one comes.

Do not do this:

- Do not use `--set` for production. No file shows the value to the next person.
- Do not put a password into the list. Then it stands in Git, and in the note of each revision.
- Do not trust the word `deployed`. Look at the copies too.

Helm can also refuse a wrong name. A file with the name `values.schema.json` in the chart says which names and which kinds of values are allowed. This is what it said to a list with a large C:

```text
@@SCHEMA@@
```

Kubernetes did not see this list at all. Helm stopped before it sent anything."""


def step(title, minutes, steps, expect, src, name="Terminal"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": name, "src": src}}


ROLL, GET, PAGE, ORD = "kubectl rollout status deployment/bookshop", "kubectl get deployment bookshop", "kubectl exec customers -- python page.py", "kubectl exec customers -- python orders.py 60"
PLAIN = "-f two-files/service.yaml -f two-files/bookshop-prod.yaml"
T1 = step("One copy against six", 12,
    ["Open Docker Desktop, and open the folder `labs/bookshop-chart` in the terminal. If you have a cluster `bookshop` from before, delete it.",
     "Run the first six lines of the box. They make a cluster with one server, make two versions of the shop, and start six copies of the first one.",
     "Run the next line. Orders come for one minute.",
     "Run the line with `scale`, and the line with `sleep`. It waits 20 seconds, so that the old copies are gone.",
     "Run the next two lines. The second one needs about two minutes.",
     "Run the last line. It removes the shop, so that Helm can install it later."],
    "With six copies, most orders wait less than one second, and some wait up to 4 seconds. With one copy, the wait grows with each line, and the last one says between 50 and 75 seconds. `READY` says `1/1`, and nothing shows a fault.",
    "kind create cluster --name bookshop --wait 90s\ndocker build -t bookshop:2.0 .\ndocker build -t bookshop:2.1 --build-arg VERSION=2.1 .\nkind load docker-image bookshop:2.0 bookshop:2.1 --name bookshop\nkubectl apply -f customers.yaml " + PLAIN + "\n" + ROLL + "\n" + ORD + "\nkubectl scale deployment/bookshop --replicas=1\nsleep 20\n" + GET + "\n" + ORD + "\nkubectl delete " + PLAIN)
T2 = step("Find the lines that must be different", 4,
    ["Run the first two lines of the box. How many lines does each file have, and how many are different?",
     "Open `two-files/bookshop-test.yaml` in your editor. Change `periodSeconds: 2` to `periodSeconds: 5`, and save it.",
     "Run the last line. A person who sees this output for the first time cannot know which line is a mistake.",
     "Change the 5 back to 2."],
    "First three differences in 25 lines. After your change, there is a fourth one, `25c25`, and it looks like the others.",
    "wc -l two-files/bookshop-test.yaml two-files/bookshop-prod.yaml\ndiff two-files/bookshop-test.yaml two-files/bookshop-prod.yaml\ndiff two-files/bookshop-test.yaml two-files/bookshop-prod.yaml")
T3 = step("Fill one hole, then two", 6,
    ["Run the first line of the box. If the terminal does not know `helm`, install it with `brew install helm`, or as [the page of Helm](https://helm.sh/docs/intro/install/) says for your system.",
     "Run the next line. Then open `hole/values.yaml`, change 6 to 1, and run the third line.",
     "Open `hole/templates/one.yaml`, and add a second line: `memory: {{ .Values.memory }}`. Do not change the list. Run the fourth line.",
     "Add `memory: 256Mi` to `hole/values.yaml`, and run the last line."],
    "`replicas: 6`, then `replicas: 1`. After the new hole, the line `memory:` is empty, and there is no error. At the end, both holes are full.",
    "helm version --short\nhelm template hole\nhelm template hole\nhelm template hole\nhelm template hole")
T4 = step("Look at the finished file", 6,
    ["Run the first line of the box. It has only the defaults, so the plan says one copy.",
     "Run the second line, with your own list. Compare the four values.",
     "Run the third line. The file says 6, and the command says 3. Which one wins?",
     "Run the last line. It compares the file of Helm with the old file for production. The option `--show-only` gives one template."],
    "One copy, then six, then three. The last line shows only `---`, `# Source` and an empty line, which the old file does not have. All other lines are equal, so the chart does the same as the old file.",
    "helm template bookshop ./chart\nhelm template bookshop ./chart -f values-prod.yaml\nhelm template bookshop ./chart -f values-prod.yaml --set copies=3 | grep replicas\nhelm template bookshop ./chart -f values-prod.yaml --show-only templates/bookshop.yaml | diff - two-files/bookshop-prod.yaml")
T5 = step("Install, and lose five copies", 7,
    ["Run the first three lines of the box. The shop starts with six copies.",
     "Run the next three lines. Read the text on the page, the note in the cluster, and your list.",
     "Run the line with `--set`. This is the command of Sam.",
     "Run the two lines after it. The second one waits 20 seconds, because an old copy can still answer at first.",
     "Run the last three lines, and compare them with the first answers."],
    "First `6/6`, the text about free delivery and four values. After the short command `1/1`, `Bookshop 2.1: Welcome` and one value. Helm said `deployed` both times.",
    "helm install bookshop ./chart -f values-prod.yaml\n" + ROLL + "\n" + GET + "\n" + PAGE + "\nkubectl get secrets\nhelm get values bookshop\nhelm upgrade bookshop ./chart --set version=2.1\n" + ROLL + "\nsleep 20\n" + GET + "\n" + PAGE + "\nhelm get values bookshop")
T6 = step("Go back, and do it right", 7,
    ["Run the first five lines of the box. How many copies are there, and which version?",
     "Open `values-prod.yaml`, change the version from `\"2.0\"` to `\"2.1\"`, and save it.",
     "Run the line with `helm template`. Read the number of copies and the version before you go on.",
     "Run the last five lines. If the page still says 2.0, an old copy answered: run this line again."],
    "After the rollback: six copies, and the page says 2.0. After the upgrade: six copies, 2.1 and the text about free delivery. The history has four lines, and the third one says `Rollback to 1`.",
    "helm history bookshop\nhelm rollback bookshop 1\n" + ROLL + "\n" + GET + "\n" + PAGE + "\nhelm template bookshop ./chart -f values-prod.yaml | grep -E 'replicas|image'\nhelm upgrade bookshop ./chart -f values-prod.yaml\n" + ROLL + "\n" + GET + "\n" + PAGE + "\nhelm history bookshop")
T7 = step("One base, two results", 7,
    ["Run the first two lines of the box. Which number of copies does each folder give?",
     "Run the next four lines. The test shop starts in a [namespace](#d39) of its own, a folder for objects in the cluster. So it does not touch the shop of Helm.",
     "Run the line with `helm list`. Which of the two shops does Helm know?",
     "Open `overlays/test/kustomization.yaml`, and add the lines of `images` from the file above. Run the last three lines."],
    "6 and 1. The namespace `test` has one copy, and `helm list` has only one line, for the shop in `default`. At the end, the last line says `bookshop:2.1`.",
    "kubectl kustomize overlays/prod | grep replicas\nkubectl kustomize overlays/test | grep replicas\nkubectl create namespace test\nkubectl apply -k overlays/test\nkubectl rollout status deployment/bookshop -n test\nkubectl get deployment bookshop -n test\nhelm list --all-namespaces\nkubectl apply -k overlays/test\nkubectl rollout status deployment/bookshop -n test\nkubectl get deployment bookshop -n test -o wide")
T8 = step("Let Helm refuse a wrong name", 5,
    ["Run the first line of the box. The value has the name `Copies`, with a large C. Read the number.",
     "Run the second line. It copies the list of the permitted names into the chart.",
     "Run the third line. It is the same command as the first one.",
     "Run the last two lines. The correct list still works.",
     "Then think of your own team: is there a release with a `--set` in a script? If yes, write this value into a file."],
    "First `replicas: 1` and no error, because `Copies` fills no hole. With the list of names, Helm stops with an error that names `Copies`. With `values-prod.yaml`, it prints 6.",
    "helm template bookshop ./chart --set Copies=6 | grep replicas\ncp check/values.schema.json chart/\nhelm template bookshop ./chart --set Copies=6\nhelm template bookshop ./chart -f values-prod.yaml | grep replicas\nhelm upgrade bookshop ./chart -f values-prod.yaml")

FILMED = "The film and the lesson diagram show this picture already. "
def ref(t, u): return {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Six copies became one", "steps": [1, 3], "still": "3.96", "body": S1, "figure": F1, "try": T1,
     "q": "Kubernetes reports no fault. Why does an order take a minute?", "next": "Why did Sam use Helm at all? What was wrong with plain files?",
     "refs": [ref("Kubernetes: Deployments", K + "concepts/workloads/controllers/deployment/")]},
    {"h": "Two files that are nearly equal", "steps": [4, 7], "still": "7.96", "body": S2, "try": T2, "no_figure": FILMED + "The three ways are a table.",
     "q": "What was wrong with plain files?", "next": "How can one file fit two shops?",
     "refs": [ref("Kubernetes: objects from files", K + "tasks/manage-kubernetes-objects/declarative-config/")]},
    {"h": "A text with a hole", "steps": [8, 11], "still": "9.96", "body": S3, "try": T3, "no_figure": FILMED + "The signs of a hole and the files of a chart are tables.",
     "q": "How can one file fit two shops?", "next": "How does the chart of a full app look, and who fills its holes?",
     "refs": [ref("Helm: charts", CH)]},
    {"h": "Defaults and your own list", "steps": [12, 15], "still": "14.96", "body": S4, "try": T4, "no_figure": FILMED + "The two lists and their result are a table.",
     "q": "Who fills the holes?", "next": "What happens in the cluster, and what does Helm remember?",
     "refs": [ref("Helm: values files", H + "chart_template_guide/values_files/")]},
    {"h": "Install, and the short command", "steps": [16, 20], "still": "20.96", "body": S5, "try": T5, "no_figure": FILMED + "The three commands and their values are a table.",
     "q": "What does Helm remember, and why did it not use it?", "next": "How does Sam get his six copies back, and the new version too?",
     "refs": [ref("Helm: helm upgrade", UP), ref("Helm: where a release is stored", ADV)]},
    {"h": "The way back, and the right upgrade", "steps": [21, 23], "still": "22.96", "body": S6, "try": T6, "no_figure": FILMED + "The ways without a file are a table.",
     "q": "How does Sam get his six copies back, and the new version too?", "next": "Is there a way with no holes?",
     "refs": [ref("Helm: helm rollback", H + "helm/helm_rollback/")]},
    {"h": "Kustomize: a small change on top", "steps": [24, 26], "still": "25.96", "body": S7, "try": T7, "no_figure": FILMED + "The differences between the two tools are a table.",
     "q": "Is there a way with no holes?", "next": "Which of the two tools do you take?",
     "refs": [ref("Kubernetes: Kustomize", KUS)]},
    {"h": "When you need it, dos and don\u2019ts", "steps": [27, 29], "still": "27.96", "body": S8, "try": T8, "no_figure": "The choice is a table, and two lists of rules have no relation to draw.",
     "q": "Which of the two tools do you take?", "next": "The files are right now, and still a Pod can refuse to start. Where do you look first? [Find the fault in Kubernetes](#d46) shows it.",
     "refs": [ref("Helm: a schema for the values", CH + "#schema-files")]},
]

typo = part("a wrong name in the list")
WORKED = [
    {"say": "A teammate writes the list new, and gives the full file with `-f`. Still, the shop has one copy. The rule of this lesson was not broken. So what is it?",
     "code": cut(out("a wrong name in the list", "kubectl get deployment bookshop")), "lang": "text"},
    {"say": "First question: which list does the release have? All four lines are there, and there is a 6. This is why the fault is hard to see.",
     "code": cut(out("a wrong name in the list", "helm get values bookshop")), "lang": "text"},
    {"say": "Second question: which files did Helm send? `helm get manifest` prints them. The file says 1. So the 6 is on the list, but it did not come into the hole.",
     "code": cut(out("a wrong name in the list", "helm get manifest bookshop")), "lang": "text"},
    {"say": "Now compare the name in the hole with the name on the list. The hole asks for `copies`, and the list has `Copies`. For Helm, these are two different names. The first one keeps its default, and the second one fills nothing.",
     "code": "$ grep replicas chart/templates/bookshop.yaml\n  replicas: {{ .Values.copies }}", "lang": "text"},
    {"say": "The repair is one letter in the file, and one more upgrade. And the next time? With `values.schema.json` in the chart, Helm stops at such a name. The last box of this page shows it."}]

L = {
    "id": "d45", "format": 2, "title": "Helm and Kustomize", "minutes": 75, "film": "d45-concept",
    "terminal": {"dir": "bookshop-chart", "branch": ""},
    "lead": "Sam gives the bookshop a new version with one short command, and Helm answers: deployed. An hour later, one copy does the work of six, and an order takes a minute.",
    "goal": "By the end, you can make a chart from two files, upgrade it safely, go back, and use Kustomize.",
    "before": [
        {"id": "d40", "idea": "A Deployment has a plan with the image and the number of copies, and it makes the cluster equal to this plan."},
        {"id": "d42", "idea": "Settings stand outside the image, and a Secret is a list that few people can read."},
        {"id": "d21", "idea": "YAML has a name, a colon and a value, and the spaces show what belongs together."}],
    "warmup": {
        "q": "A shop is installed with Helm and a file with four settings: copies, memory, text and version. You run `helm upgrade` with one new value, `--set version=2.1`, and no file. What happens to the other three settings?",
        "options": ["They stay as they were", "They go back to the defaults of the chart", "Helm stops and asks for the file", "They become empty"],
        "answer": 1,
        "why": "Helm reads the values of the command as the full list. All that is not on it comes from the defaults of the chart. We ran it: six copies became one, and Helm said `deployed`. The part \"Install, and the short command\" shows it."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the chart with a kitchen from a catalog. The standard kitchen is the chart with its defaults, and the form with your wishes is the values file. An empty line on the form means: take the standard. Some years later, you order the kitchen again and fill only one line, blue doors. You get blue doors, one drawer and a small oven.\n\nThis picture stops at one place. A kitchen shop calls you when most lines are empty. Helm does not call.",
    "in_your_world": "Look for this fault in three places. The first is a script of a pipeline with `helm upgrade --set`. The second is a release that a person repaired by hand at night. The third is a chart that two teams use. The first sign is often small: a text on a page that is gone, or a limit that is lower than before. In a review, ask one question for each release: which file has its values, and is it in Git?",
    "mistake": "The usual mistake after such a fault is to repair the number by hand, with `kubectl scale --replicas=6`. The customers can order again. But the note of Helm still has the wrong list, and no file has the right one.\n\n@@SCALE@@\n\nSo do not touch the number by hand. Go back with `helm rollback` first, and then repair the list.",
    "compare": {
        "title": "Three ways to write one app for two places",
        "head": ["", "Plain files", "Helm", "Kustomize"],
        "rows": [["The equal lines", "Two times", "One time, with holes", "One time, normal"],
                 ["The difference", "In the full file", "On a list of values", "In a patch"],
                 ["A setting that nobody planned", "Change the file", "The chart needs a new hole", "A new patch"],
                 ["Memory of old states", "Git", "Revisions in the cluster, and Git", "Git"],
                 ["For other people", "Copy the files", "A package with a version", "Copy the base"]],
        "note": "All three end with the same thing: finished files for the API server. The cluster runs them in the same way."},
    "worked": {"title": "The full list is there, and still one copy", "steps": WORKED},
    "lab": {
        "title": "A chart for the gift shop", "minutes": 25,
        "files": ["labs/bookshop-chart/task/gifts-test.yaml", "labs/bookshop-chart/task/gifts-prod.yaml"],
        "run": "diff task/gifts-test.yaml task/gifts-prod.yaml",
        "steps": ["Use the cluster of the boxes. Run the command above, and write down the values that are different.",
                  "Make a folder `gifts` with `Chart.yaml`, `values.yaml` and `templates/gifts.yaml`. Each different value gets a hole, and the version too. The defaults are the values of the test.",
                  "Write `gifts-prod-values.yaml` for production. Compare the results with the two old files, as in the box \"Look at the finished file\".",
                  "Install the shop with the name `gifts` and the list for production. Then bring version 2.1, and keep all other values.",
                  "Go back to the first revision, and read the history."],
        "hints": ["Four values are different, so with the version you need five holes.",
                  "Is there `value: \"true\"` in your result, and `\"on\"` in the old file? YAML reads `on` with no quotes as yes or no, not as a word.",
                  "Compare with `helm template gifts ./gifts -f gifts-prod-values.yaml | diff - task/gifts-prod.yaml`."],
        "done_when": "Both comparisons show only `---`, `# Source` and perhaps an empty line. After the upgrade, `kubectl get deployment gifts -o wide` shows `4/4` and `bookshop:2.1`. After the rollback, it shows `bookshop:2.0`, and `helm history gifts` has three lines. At the end, remove the cluster: `kind delete cluster --name bookshop`."},
    "drill": {
        "title": "Write the hole, the list and the command", "minutes": 4,
        "prompt": "Close this page. A mail service has the line `image: mail:3.4` in its template and the release `mail`. The chart is in the folder `mail-chart`, and the values of production are in `mail-prod.yaml`.\n\nWrite three things. First, the line of the template with a hole for the version. Second, the line of the list for version 3.5. Third, the command for a safe upgrade. Then compare them with the answer.",
        "answer": {"lang": "yaml", "src": "# in the template\nimage: mail:{{ .Values.version }}\n\n# in mail-prod.yaml, with quotes\nversion: \"3.5\"\n\n# the command, always with the full list\n# helm upgrade mail ./mail-chart -f mail-prod.yaml"}},
    "recap": ["A template is a text with holes, and the values are the list that fills them.",
              "A chart is a folder with templates, defaults, a name and a version. An installed chart with a name is a release.",
              "Helm begins with the defaults, writes your file over them, and then each value of `--set`.",
              "If an upgrade has any value, the last list does not count. So give the full file each time.",
              "`helm rollback` sends the files of an old revision again, as a new revision.",
              "Kustomize puts small changes on a normal file. It writes no note, so the way back is Git."],
    "quiz": [
        {"q": "A release has six copies from `values-prod.yaml`. You run `helm upgrade bookshop ./chart` with no value and no file. The default of the chart is one copy. How many copies are there after it?",
         "options": ["One", "Six", "None", "Helm stops with an error"],
         "answer": 1, "why": "With no value in the command, Helm takes the last list again. Only a command with a value makes it forget this list."},
        {"q": "`helm get values` shows `Copies: 6`, but the shop has one copy. What do you compare first?",
         "options": ["The two versions of Helm", "The memory limit with the use", "The name on the list with the name in the template", "The number of servers"],
         "answer": 2, "why": "A name that no template uses fills no hole, and Helm says nothing. Here the template asks for `copies` with a small c."},
        {"q": "Revision 1 is good, 2 and 3 are bad. You run `helm rollback shop 1`. What does the history show?",
         "options": ["Only revision 1", "Revisions 1, 2, 3 and a new 4", "Revisions 2 and 3 are deleted", "Revision 1 two times"],
         "answer": 1, "why": "A rollback is a new revision with the content of an old one. The bad ones stay in the list as a record."},
        {"q": "Your team has one app of its own, for test and production. The difference is the number of copies and one text. Nobody else installs it. Which is the smallest tool that is enough?",
         "options": ["A chart in a public store", "Two full files", "A new cluster", "Kustomize with one base and two overlays"],
         "answer": 3, "why": "The base stays a normal file, and each overlay has only its difference. Two full files have the equal lines two times, and one of them gets forgotten."},
        {"q": "A Deployment has six Pods, and you delete one of them by hand. What happens?", "from": "d40",
         "options": ["Five Pods stay", "The Deployment starts a rollout", "A new Pod comes, because the plan says six", "Helm writes a new revision"],
         "answer": 2, "why": "The number stands in the plan, and Kubernetes repairs the difference. This is also why the wrong number in the plan was the fault here, and not a lost Pod."}],
    "terms": [
        {"term": "Template", "plain": "A file with holes. Helm fills the holes and gives out a normal file."},
        {"term": "Values", "plain": "The list with names and values that fills the holes of a chart."},
        {"term": "Chart", "plain": "A folder with templates, default values, a name and a version: the package of an app for Kubernetes."},
        {"term": "Default", "plain": "The value that counts when nobody gives a different one."},
        {"term": "Release (Helm)", "plain": "One installation of a chart in a cluster, with a name."},
        {"term": "Revision", "plain": "The number of one state of a release. Each installation, upgrade and rollback makes a new one."},
        {"term": "Base", "plain": "In Kustomize: a folder with normal files that all places share."},
        {"term": "Overlay and patch", "plain": "An overlay is the folder for one place. It names the base and its patches, the small pieces that change it."}],
    "commands": [
        {"cmd": "helm template NAME ./chart -f values-prod.yaml", "what": "Print the finished files. Nothing goes to the cluster."},
        {"cmd": "helm install NAME ./chart -f values-prod.yaml", "what": "Install a chart with a name and your list."},
        {"cmd": "helm upgrade NAME ./chart -f values-prod.yaml", "what": "Change a release. Give the full list each time."},
        {"cmd": "helm get values NAME", "what": "Show the list of the release. With `--all`, also the defaults."},
        {"cmd": "helm get manifest NAME", "what": "Show the finished files that Helm sent."},
        {"cmd": "helm history NAME", "what": "Show the revisions."},
        {"cmd": "helm rollback NAME 1", "what": "Send the files of revision 1 again."},
        {"cmd": "helm uninstall NAME", "what": "Delete all objects of a release, and its notes."},
        {"cmd": "kubectl kustomize overlays/prod", "what": "Print the finished files of an overlay."},
        {"cmd": "kubectl apply -k overlays/prod", "what": "Send them to the cluster."}],
    "explain_back": {
        "prompt": "A teammate says: \"I changed only the version. Helm must have a bug, because it also changed the number of copies.\" What do you answer? Explain it with the bookshop.",
        "answer": "It is no bug. Helm fills the holes of the chart with a list. It begins with the defaults of the chart, and there the number of copies is one. At the installation, you gave a file with a six, and it was written over the one. In your last command, you gave only the version. Helm read this as your full list. So the version was written over its default, and the copies kept the one. Helm still has the old list in the cluster, in revision 1. So go back with `helm rollback`, write the version into the file, and give the full file with the upgrade."},
    "interview": [
        {"q": "How does Helm build the values for an upgrade?",
         "a": "It begins with `values.yaml` of the chart. Then it writes the files from `-f` over it, in their order, and then `--set`. The later one wins.\n\nThe last list of the release counts only if the command has no value at all, or with a switch such as `--reset-then-reuse-values`. So I keep one file for each environment in Git, and I give it with each upgrade."},
        {"q": "Helm or Kustomize: how do you choose?",
         "a": "I ask who uses the files. For a program that other people install, I take Helm: a package with a version and a clear list of settings. For our own service in two or three environments, I prefer Kustomize, because the base is normal YAML and each overlay shows only the difference. Helm also gives revisions and deletes objects that leave the chart. With Kustomize, I leave this to Git and to a tool such as Argo CD."},
        {"q": "`helm upgrade` says `deployed`, but the app is broken. How is this possible?",
         "a": "`deployed` means that the cluster took the files. Without `--wait`, Helm does not look if the new Pods get ready. In our test, an image that does not exist also gave `deployed`. In a pipeline, I use `--rollback-on-failure`, so Helm waits and goes back if the new Pods do not get ready in time. And I look at the finished files before the upgrade, because no switch finds a wrong number of copies."},
        {"q": "Where does Helm keep its state, and why is this important?",
         "a": "In Secrets in the namespace of the release, one for each revision. They have the chart, the values and the finished files. So each person or pipeline with access to the cluster sees the same history. It also means that a password in the values stands there and in the Git file. So I give the chart only the name of a Secret that exists already."}],
    "deeper": {"minutes": 6, "body": f"""[Settings: ConfigMap and Secret](#d42) had an open question. The Deployment does not see a changed list, because only the name of the list stands in its template. Both tools of this lesson can solve this.

Kustomize can make the list itself and give it a name from its content. We changed a price from 4 to 6, and looked at the name:

```text
DELIVERY_PRICE: "4"    name: shop-config-tdf9c84mcm
DELIVERY_PRICE: "6"    name: shop-config-299cbg48th
```

It writes the new name into the Deployment too. So the Pod template changes, and new copies come alone. In the file, this has the name `configMapGenerator`.

A Helm chart does it with a fingerprint: a number that is calculated from the text of the list. The chart writes it as a note into the Pod template. This line is in many charts:

```yaml
checksum/config: {{{{ include (print $.Template.BasePath
  "/config.yaml") . | sha256sum }}}}
```

`include` takes the finished text of another template, and `sha256sum` calculates the number. A new text gives a new number.

A second question: can the chart refuse a missing value, in place of a default? Yes, with `required`. For the number of copies, this is a good protection against the fault of Sam:

```text
$ helm template bookshop ./chart --set version=2.1
Error: execution error at (bookshop/templates/bookshop.yaml:6:15):
write the number of copies
```

Now the short command stops, and nothing changes in the cluster. The price: each person must give the number, also for a test on a laptop.

A third one: what if an [autoscaler](#d43) sets the number of copies? Then the chart must not write `replicas` at all, or each upgrade sets the number back. Many charts have an `if` around this line: a template can leave a line out when a value says so.

And a fourth one: this chart has the fixed name `bookshop` for its objects. So you cannot install it two times in one namespace. We tried it in two namespaces, and it works. Charts for many people use the name of the release in the names of the objects: `{{{{ .Release.Name }}}}`."""},
    "sources": [
        {"title": "Helm: helm upgrade", "url": UP},
        {"title": "Helm: how to use it", "url": USE},
        {"title": "Helm: charts, values and schemas", "url": CH},
        {"title": "Helm: where a release is stored", "url": ADV},
        {"title": "Kubernetes: Kustomize", "url": KUS}],
}
short = "the short command"; sec = out("install", "kubectl get secrets")
V = {
    "GET1": table(out(short, "kubectl get deployment bookshop"), ("AGE",)),
    "DIFF": cut(out("one copy against six", "diff two-files")).replace("two-files/bookshop-test.yaml two", "two-files/bookshop-test.yaml \\\n    two"),
    "HOLE": cut(out("a hole", "helm template hole")),
    "INSTALL": cut(out("install", "helm install bookshop")),
    "SECRET": table(sec, ("AGE",)),
    "SHORT": cut(out(short, "helm upgrade")) + "\n" + cut(out(short, "kubectl get deployment bookshop")) + "\n" + cut(out(short, "helm get values")),
    "HISTORY": cut(out("the way back", "helm rollback")) + "\n" + history(out("the way back", "helm history", 1)),
    "RIGHT": cut(out("the right upgrade", "helm upgrade")) + "\n" + cut(out("the right upgrade", "kubectl get deployment bookshop")),
    "REUSE": "\n".join(l for l in ["$ helm upgrade bookshop ./chart2 --reuse-values --set version=2.0", "$ helm get manifest bookshop | grep periodSeconds"]) + "\n" + next(l for l in part("the switches, a chart").split("\n") if "periodSeconds:" in l and "$" not in l).rstrip(),
    "BRACES": "@@", "SCHEMA": cut(out("a wrong name in the list", "helm upgrade", 1)),
    "SCALE": "@@"}
b = out("Kustomize", "kubectl apply --dry-run=client"); V["BRACES"] = "$ kubectl apply -f chart/templates/bookshop.yaml\n" + textwrap.fill(b.split("\n")[1], 76, break_long_words=False)
assert 'conflict with "kubectl"' in out("copies by hand", "helm upgrade")
V["SCALE"] = "And the repair stays in the way. The number now belongs to `kubectl`. If a later list has a different number, Helm stops: `UPGRADE FAILED: conflict occurred`. In our test, `helm rollback` stopped in the same way. Only with `--force-conflicts` did Helm write its number again."
V["SCHEMA"] = "\n".join(textwrap.fill(l, 78, subsequent_indent="  ", break_long_words=False) if len(l) > 80 else l for l in V["SCHEMA"].split("\n"))
try: L["stage"] = json.loads((ROOT / "content/stage/d45.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
if __name__ == "__main__":
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (1, 4, 5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-chart"
    t = json.dumps(L, indent=1, ensure_ascii=False)
    for k, v in V.items(): t = t.replace(f"@@{k}@@", json.dumps(v, ensure_ascii=False)[1:-1])
    out_ = ROOT / "content/lessons/d45.json"
    out_.write_text(t + "\n")
    print("wrote", out_.relative_to(ROOT), "NUMBERS MISSING" if "@@" in t else "")
