"""Lesson d40, "New versions with a Deployment", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d40.py

Each number comes from a run on the test Mac (Apple silicon, macOS 27, Docker 29.5.3, kind 0.33.0, Kubernetes 1.37.0, kubectl 1.34.1).
The scripts and the logs: brief/runs/d40/. The film: videos/story/d40. The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d40_fig import F7
K = "https://kubernetes.io/docs/"
D = K + "concepts/workloads/controllers/deployment/"
LAB = ROOT.parent / "labs/bookshop-shop"
FULL = (LAB / "bookshop.yaml").read_text().rstrip()

S1 = """Make the shop on your own cluster first. Then you can break it and go back as often as you want.

The lab has a small shop in Python and a Redis, which is its basket. Four facts are enough:

- The shop needs 3 seconds before it listens on port 8000. This stands for a slow start.
- The start page needs no basket. A payment needs it.
- The setting `BASKET_HOST` has the name of the basket. In this cluster, the name is `basket`.
- `pay.py` in the image makes one test payment and prints the answer.

In the film, Sam has one file, `bookshop.yaml`, and changes it step by step. In the lab, each state of this file has a name of its own:

| File | Version | Name of the basket | Check |
|---|---|---|---|
| `bookshop-1.1.yaml` | 1.1 | `basket` | no |
| `bookshop-wrong.yaml` | 1.2 | `basket-test` | no |
| `bookshop-check.yaml` | 1.2 | `basket-test` | yes |
| `bookshop.yaml` | 1.2 | `basket` | yes |

All four have the same object name, `bookshop`. So `kubectl apply` with the next file changes the Deployment that is there, and it does not make a second one.

These are the two answers that Sam got at ten past nine:

```text
$ kubectl rollout status deployment/bookshop
deployment "bookshop" successfully rolled out
$ kubectl exec deployment/bookshop -- python pay.py
500 Payment not possible
command terminated with exit code 1
```

The first command asks Kubernetes about Pods. The second one asks the app about its work. You need both after each new version."""

S2 = """A Deployment file is a Pod file with a plan around it. This is the last version of the file of Sam:

```yaml bookshop.yaml:14
""" + FULL + """
```

Read it in three blocks:

- Lines 6 to 10, the plan: how many copies, and how they change.
- Lines 11 to 13, the selector: the label by which the Deployment finds its Pods.
- Lines 14 to 27, the Pod template: the lines of a Pod, without `kind` and without a name. Kubernetes gives each Pod its name.

The label in line 13 must be the same as the label in line 17. If not, the API server refuses the file: `selector` does not match template `labels`. You cannot change the selector later: `field is immutable`. So choose the label one time, and never put a version into it.

Read the name of a Pod from the left, and you see its owners:

| Part of `bookshop-6f66667cd7-7jrr2` | What it is |
|---|---|
| `bookshop` | The Deployment |
| `6f66667cd7` | The code of the template, so also the ReplicaSet |
| `7jrr2` | A random end for this one Pod |

The code comes from the text of the template. The same template always gave the same code in our runs. Two Pods with different codes come from different versions.

Do not change a ReplicaSet by hand. Its Deployment sees a difference and sets it back."""

S3 = """Before you send a file, ask what it changes. `kubectl diff` compares the file with the cluster. If a line below `template` is different, new Pods come.

```text
$ kubectl diff -f bookshop-wrong.yaml
...
       - env:
         - name: BASKET_HOST
-          value: basket
-        image: bookshop:1.1
+          value: basket-test
+        image: bookshop:1.2
...
```

Two lines change, and this is the place where a second person finds the wrong name. The command ends with exit code 1 when there is a difference, so do not read this 1 as an error.

These changes start a rollout, and these do not:

| You change | New Pods? |
|---|---|
| The image, a setting, a check, a label in the template | Yes, all of them |
| `replicas` | No. Only more or fewer of the same |
| `maxSurge` or `maxUnavailable` | No |
| Nothing, and you apply again | No, also when the answer says `configured` |

The last line has a trap. If you build a new image with the same name `bookshop:1.2`, the template is the same text. Kubernetes sees no change, and the old Pods stay."""

S4 = """Choose the two borders of a rollout, and then say what ready means. The borders count only ready copies, so without a check they protect nothing.

If you write nothing, both borders are 25%. Kubernetes rounds `maxSurge` up and `maxUnavailable` down:

| Copies | Extra copies | Missing copies | So you have |
|---|---|---|---|
| 1 | 1 | 0 | 1 or 2 |
| 3 | 1 | 0 | 3 or 4 |
| 4 | 1 | 1 | 3 to 5 |
| 10 | 3 | 2 | 8 to 13 |

For three copies, this is the same as the file of Sam. The two lines in the file only make it visible. Both borders cannot be zero, because then no copy can change.

Now the word ready. The documentation says: if a container has no check, the result is always success. We looked at a good new version of the shop, with the correct basket. A small client paid ten times each second:

| Rollouts of a good version | Payments with no answer |
|---|---|
| Three with no check | 31, 28, 25 |
| Six with the check | 0, 0, 0, 0, 3, 0 |

So the check is not only for bad versions. Each app needs a start time before it can answer, and without a check Kubernetes sends customers to it too early.

One more field helps with an app that starts well and stops soon after: `minReadySeconds`. A new copy must be ready for this time before it counts. The normal value is 0."""

S5 = """When customers have a problem after a new version, go back first and look for the cause later:

```text
$ kubectl rollout undo deployment/bookshop
deployment.apps/bookshop rolled back
$ kubectl rollout history deployment/bookshop
deployment.apps/bookshop
REVISION  CHANGE-CAUSE
2         <none>
3         <none>
```

In our runs, the undo was complete after 1 to 11 seconds. The shop of version 1.1 has no check, so it was quick, and some payments failed at the change. An undo is a normal rollout, so it needs a new Pod for each copy.

What comes back, and what does not?

| It comes back | It does not come back |
|---|---|
| The image | The number of copies |
| The settings that stand in the template | A value in a ConfigMap or a Secret |
| The checks and the labels of the template | The database and its data |

The second column is the reason for a rule: a new version that changes the database needs its own plan for the way back.

Look into an old version before you go there: `kubectl rollout history deployment/bookshop --revision=2`. The output has the image and the settings, and you see `basket-test` in it: this is the bad version. Without a number, `undo` takes the version before. With `--to-revision` and a number, you choose one from the list.

The list is more useful with a reason. Write it after each `apply`: `kubectl annotate deployment/bookshop kubernetes.io/change-cause="1.2, new search"`. The text stands in the column `CHANGE-CAUSE`.

After an undo, your file and the cluster are different. The next `apply` of the file sends the bad version again. So correct the file in Git, or take the change back there too."""

S6 = """Write three lines, and the next bad version stops at its first copy:

```yaml bookshop-check.yaml:2
          readinessProbe:
            httpGet: { path: /readyz, port: 8000 }
            periodSeconds: 3
```

The other half is in the app. The page `/readyz` asks the basket, and an error becomes 503:

```python shop.py:3
        try:
            if self.path == "/readyz":        # can this copy do its work?
                basket("PING")
                self.answer(200, "ready")
```

These fields decide how fast the answer counts:

| Field | Normal value | What it does |
|---|---|---|
| `periodSeconds` | 10 | The time between two questions |
| `timeoutSeconds` | 1 | Longer than this is a no |
| `failureThreshold` | 3 | So many times no, and a ready Pod is not ready any more |

Each code from 200 to 399 is a yes. A page that says "error" with the code 200 is a yes too.

This is the same bad version with the check, after one minute:

```text
$ kubectl rollout status deployment/bookshop --timeout=60s
...
error: timed out waiting for the condition
$ kubectl get pods -l app=bookshop
NAME                        READY   STATUS    RESTARTS   AGE
bookshop-5558f66c4f-fctpk   0/1     Running   0          61s
bookshop-6f66667cd7-5lqmx   1/1     Running   0          78s
bookshop-6f66667cd7-7f6np   1/1     Running   0          83s
bookshop-6f66667cd7-7vjq5   1/1     Running   0          76s
```

During this minute, our client sent 566 payments, and all of them were good. The Pod has 0 restarts, because a readiness check never starts a container again. It only says: no customers for this copy.

The time limit in `rollout status` belongs to this one command. The Deployment has a limit of its own: `progressDeadlineSeconds`, normally 600. After it, the Deployment gets the reason `ProgressDeadlineExceeded`, and `rollout status` ends with an error also without `--timeout`. Kubernetes does nothing more."""

S7 = """Keep the rolling way for a shop. Choose Recreate only when two versions at the same time do damage.

You have two versions side by side in each rollout, and after an undo too. So make each change of the data in small steps:

1. Add the new column, and let the new version write both columns.
2. Roll out, and wait until you are sure that you will not go back.
3. Remove the old column in a later version.

Recreate needs one line in place of three:

```yaml bookshop-recreate.yaml:2
  strategy:
    type: Recreate
```

In five runs, the gap for the customers was 4 to 7 seconds. The figure shows one of them beside the other two ways.

| Question | RollingUpdate | Recreate |
|---|---|---|
| Two versions at one time? | Yes | No |
| A gap for the customers? | Almost none, with a good check | Yes, each time |
| A bad version? | It stops at the first copy | The old copies are gone |
| Free space on a node | For the extra copies | None |

The third line is easy to miss. With Recreate, a check cannot save the old copies, because they stopped before the first question.

A readiness check has a limit too. All copies of the shop ask the same basket. We stopped this basket and looked after 15 seconds. The list showed `0/3`. With no copy ready, customers do not even get the start page.

If a part of your app also works without the basket, think twice before you put the basket into the check. The lesson [Health, limits and more copies](#d43) goes on from here."""

S8 = """For a small tool that can be away for a minute, one copy is enough, with `docker compose up -d` and a new image. For customers, use a Deployment with a check.

Do this:

- Write the check before the first rollout. Let it ask for the things that each customer needs.
- Give each build a new image name, for example the version or the number of the commit.
- Put these commands into the pipeline. The second one ends with an error when the version does not get ready:

```bash deploy.sh:4
#!/bin/bash
set -e
kubectl apply -f bookshop.yaml
kubectl rollout status deployment/bookshop --timeout=120s
kubectl exec deployment/bookshop -- python pay.py
```

Do not do this:

- Do not use the start page as the check. In our shop, it answers 200 also with no basket.
- Do not change the image with `kubectl set image` for longer than a test. The file does not know it, and the next `apply` takes it back.
- Do not make a time limit that is shorter than a normal rollout. Three copies with the check needed up to 32 seconds on the test Mac.
- Do not wait for Kubernetes to go back. It reports the problem, and a person or a pipeline decides."""


def step(title, minutes, steps, expect, src, name="Terminal"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": name, "src": src}}


T1 = step("Start the shop and pay one time", 10,
    ["Open Docker Desktop, and open the folder `labs/bookshop-shop` in the terminal.",
     "Run the first four lines of the box. They make the cluster and two images, and copy the images into the node.",
     "Run the next four lines. They start the basket and version 1.1, and wait for the two. The node gets the image of the basket from Docker Hub.",
     "Run the last two lines. `sleep 5` waits five seconds, because the shop needs three before it listens. Then you pay one time."],
    "The last line prints `200 Travel guide paid, order 1`. If it prints `no answer` or `500`, the basket or the shop is not ready yet. Run the line again.",
    "kind create cluster --name bookshop\ndocker build -t bookshop:1.1 --build-arg VERSION=1.1 .\ndocker build -t bookshop:1.2 --build-arg VERSION=1.2 .\nkind load docker-image bookshop:1.1 bookshop:1.2 --name bookshop\nkubectl apply -f basket.yaml\nkubectl apply -f bookshop-1.1.yaml\nkubectl rollout status deployment/basket\nkubectl rollout status deployment/bookshop\nsleep 5\nkubectl exec deployment/bookshop -- python pay.py")
T2 = step("Follow the names", 5,
    ["Run the first two lines of the box. Find the code of the template in the ReplicaSet and in the Pods.",
     "Run the third line. It asks for four copies.",
     "Run the fourth and the fifth line. Count the ReplicaSets and the versions in the history.",
     "Run the last line. It goes back to three copies."],
    "One ReplicaSet with four wanted copies, and only revision 1 in the history. A new number of copies is not a new version.",
    "kubectl get replicasets -l app=bookshop\nkubectl get pods -l app=bookshop\nkubectl scale deployment/bookshop --replicas=4\nkubectl get replicasets -l app=bookshop\nkubectl rollout history deployment/bookshop\nkubectl scale deployment/bookshop --replicas=3")
T3 = step("Send the bad version", 5,
    ["Run the first line of the box. Find the two lines with a plus sign below `template`.",
     "Run the next two lines. They send the file and wait for the report.",
     "Run the fourth line, and compare the two ReplicaSets.",
     "Run the last two lines. `sleep 5` waits until the new copies listen and the old ones are gone. Then you pay."],
    "The report says `successfully rolled out`. The new ReplicaSet has 3 copies, and the old one has 0. The last line prints `500 Payment not possible`.",
    "kubectl diff -f bookshop-wrong.yaml\nkubectl apply -f bookshop-wrong.yaml\nkubectl rollout status deployment/bookshop\nkubectl get replicasets -l app=bookshop\nsleep 5\nkubectl exec deployment/bookshop -- python pay.py")
T4 = step("Ready, but no answer", 4,
    ["Run the first two lines of the box. All copies stop, and the second line waits until they are gone. This takes from four to about thirty seconds.",
     "Run the next two lines. The sign `&&` pays directly after the report.",
     "Run the last two lines. They wait five seconds, and pay again."],
    "The report says success, and the payment directly after it gets `no answer: ... Connection refused`. Five seconds later you see the other fault: `500 Payment not possible`. Both times, all three Pods were `1/1`.",
    "kubectl scale deployment/bookshop --replicas=0\nkubectl wait --for=delete pod -l app=bookshop --timeout=60s\nkubectl scale deployment/bookshop --replicas=3\nkubectl rollout status deployment/bookshop && kubectl exec deployment/bookshop -- python pay.py\nsleep 5\nkubectl exec deployment/bookshop -- python pay.py")
T5 = step("Go back", 5,
    ["Run the first two lines of the box. They go back to version 1.1 and wait.",
     "Run the next two lines. `sleep 5` waits until the copies of version 1.1 listen and the others are gone. Then you pay.",
     "Run the next line, and look for number 1.",
     "Run the last line, and find the wrong name in the old version."],
    "Some versions of kubectl first print a warning that the undo does not change your file. The payment is good again: `200 Travel guide paid`. The history shows 2 and 3, and no 1. The last line shows `BASKET_HOST: basket-test`.",
    "kubectl rollout undo deployment/bookshop\nkubectl rollout status deployment/bookshop\nsleep 5\nkubectl exec deployment/bookshop -- python pay.py\nkubectl rollout history deployment/bookshop\nkubectl rollout history deployment/bookshop --revision=2")
T6 = step("Send it again, now with the check", 7,
    ["Run the first two lines of the box. The second one waits for one minute and ends with an error.",
     "Run the third line. Count the Pods that are ready.",
     "Run the fourth line, and find the cause in the log of the new Pod.",
     "Run the next two lines. They send the corrected file.",
     "Run the last line."],
    "First four Pods: one `0/1` and three `1/1`. The log says `no basket at basket-test`. After the corrected file, the report says success, and the payment is good.",
    "kubectl apply -f bookshop-check.yaml\nkubectl rollout status deployment/bookshop --timeout=60s\nkubectl get pods -l app=bookshop\nkubectl logs -l app=bookshop --tail=1 --prefix\nkubectl apply -f bookshop.yaml\nkubectl rollout status deployment/bookshop --timeout=120s\nkubectl exec deployment/bookshop -- python pay.py")
T7 = step("See the gap of Recreate", 5,
    ["Open a second terminal, and run `kubectl get pods -l app=bookshop -w` there. This command shows each change, and it does not end by itself.",
     "In the first terminal, run the first two lines of the box. Watch the old Pods in the second terminal.",
     "When the second line ends, stop the command in the second terminal with Ctrl+C.",
     "Run the last two lines. They bring version 1.2 and the rolling way back."],
    "All three old Pods show `Terminating` at the same time, and the first new Pod comes only when they are gone.",
    "kubectl apply -f bookshop-recreate.yaml\nkubectl rollout status deployment/bookshop\nkubectl apply -f bookshop.yaml\nkubectl rollout status deployment/bookshop")
T8 = step("Find the Deployments with no check", 3,
    ["Run the first line of the box, and read the name of the cluster.",
     "Run the second line. It shows each Deployment and the path of its check."],
    "`bookshop` has `/readyz`, and `coredns`, a part of the cluster, has `/ready`. `basket` has `<none>`. The column shows only checks with `httpGet`, so `<none>` can also be a different kind of check.",
    "kubectl config current-context\nkubectl get deployments -A -o custom-columns='NAME:.metadata.name,CHECK:.spec.template.spec.containers[*].readinessProbe.httpGet.path'")

FILM = "The film and the lesson diagram show this picture already. "
DEP = {"title": "Kubernetes: Deployments", "url": D, "kind": "docs"}
SECTIONS = [
    {"h": "Success, and nobody can pay", "steps": [1, 4], "still": "4.96", "body": S1, "try": T1, "no_figure": FILM + "The part adds the lab and its files.",
     "q": "The report says success, and nobody can pay. How can both be true?", "next": "What does a Deployment make from your file?",
     "refs": [{"title": "kubectl rollout status", "url": K + "reference/kubectl/generated/kubectl_rollout/kubectl_rollout_status/", "kind": "docs"}]},
    {"h": "The Deployment and its copies", "steps": [5, 7], "still": "7.96", "body": S2, "try": T2, "no_figure": FILM + "Here is the complete file.",
     "q": "What does a Deployment make from your file?", "next": "Which change makes new Pods, and in which order do they come?",
     "refs": [DEP]},
    {"h": "One copy after the other", "steps": [8, 9], "still": "9.96", "body": S3, "try": T3, "no_figure": "Changes and their effects are a table.",
     "q": "Which change makes new Pods, and in which order do they come?", "next": "When does Kubernetes go on to the next copy?",
     "refs": [{"title": "Kubernetes: update a Deployment", "url": D + "#updating-a-deployment", "kind": "docs"}]},
    {"h": "What ready means", "steps": [10, 11], "still": "11.96", "body": S4, "try": T4, "no_figure": "The borders for different numbers of copies are a table.",
     "q": "When does Kubernetes go on to the next copy?", "next": "How do you go back when a bad version is already there?",
     "refs": [{"title": "Kubernetes: max surge and max unavailable", "url": D + "#rolling-update-deployment", "kind": "docs"}]},
    {"h": "Go back", "steps": [12, 13], "still": "13.96", "body": S5, "try": T5, "no_figure": "What comes back and what does not is a table.",
     "q": "How do you go back when a bad version is already there?", "next": "How does the next bad version stop at the first copy?",
     "refs": [{"title": "Kubernetes: go back to an older version", "url": D + "#rolling-back-a-deployment", "kind": "docs"}]},
    {"h": "The bad version again", "steps": [14, 17], "still": "15.96", "body": S6, "try": T6, "no_figure": FILM + "The part adds the fields and the exact outputs.",
     "q": "How does the next bad version stop at the first copy?", "next": "Is one copy after the other always the right way?",
     "refs": [{"title": "Kubernetes: probes", "url": K + "concepts/workloads/pods/probes/", "kind": "docs"}, {"title": "Kubernetes: a rollout that does not go on", "url": D + "#failed-deployment", "kind": "docs"}]},
    {"h": "Two versions, or a gap", "steps": [18, 19], "still": "19.96", "body": S7, "figure": F7, "try": T7,
     "q": "Is one copy after the other always the right way?", "next": "When do you need all of this?",
     "refs": [{"title": "Kubernetes: strategy of a Deployment", "url": D + "#strategy", "kind": "docs"}]},
    {"h": "When you need it, dos and don\u2019ts", "steps": [20, 22], "still": "21.96", "body": S8, "try": T8, "no_figure": "Two lists of rules have no relation to draw.",
     "q": "When do you need all of this?", "next": "Each rollout gives the Pods new names and new addresses. How do the customers find them? The lesson [A fixed name with a Service](#d41) shows it.",
     "refs": [{"title": "kubectl rollout", "url": K + "reference/kubectl/generated/kubectl_rollout/", "kind": "docs"}]},
]

L = {
    "id": "d40", "format": 2, "title": "New versions with a Deployment", "minutes": 90, "film": "d40-concept",
    "terminal": {"dir": "bookshop-shop", "branch": ""},
    "lead": "Robert wants to buy a travel guide before his train leaves, and he cannot pay. Ten minutes before, Sam sent version 1.2 of the bookshop. Kubernetes changed all three copies, and the report said success.",
    "goal": "By the end, you can roll out a new version, stop a bad one with a readiness check, and go back to the version before.",
    "before": [
        {"id": "d39", "idea": "A Pod has labels, a container, an image and settings. `kubectl logs` shows what its app prints."},
        {"id": "d38", "idea": "A controller compares the plan with the facts, again and again."},
        {"id": "d18", "idea": "An image has a name and a tag, for example `bookshop:1.1`."}],
    "warmup": {
        "q": "Three copies of an app are good. You send a new version that starts, but it cannot find its database. The file has no check. What does Kubernetes do?",
        "options": ["It stops after the first bad copy", "It goes back to the old version", "It changes all three copies and reports success", "It refuses the file"],
        "answer": 2,
        "why": "With no check, a copy is ready as soon as its container starts. We measured it: after 1 to 15 seconds, all three copies were new, and each payment got the error 500. The part \"What ready means\" explains it."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares a rollout with a bridge that gets a new surface, one lane after the other. Before a lane opens, it has a test drive. This picture stops at two places. Workers repair an old lane, but Kubernetes never changes an old copy: it makes a new one. And a bridge has no extra lane, but Kubernetes can start one copy more first.",
    "in_your_world": "You see this in a pipeline with a green sign and a chat full of complaints. The last command of the pipeline was `kubectl apply`, and this command only stores the file. Look for `kubectl rollout status` in the deploy job of your team. In a review of a Deployment file, look for `readinessProbe` first, and then ask what the page behind it does.",
    "mistake": "The usual mistake is a check that asks the start page `/`. It is green as soon as the web server listens, also when the app cannot do its work. The fault shows itself only in the payments of the customers. Give the check a page of its own, and let this page try the thing that each customer needs.",
    "compare": {
        "title": "A Pod, a ReplicaSet or a Deployment?",
        "head": ["Question", "Pod", "ReplicaSet", "Deployment"],
        "rows": [["How many copies?", "One", "The number that it has", "The number that it has"],
                 ["A Pod is deleted", "It is gone", "A new one comes", "A new one comes"],
                 ["A new version", "You replace the Pod", "It keeps one template", "It changes the copies step by step"],
                 ["The way back", "You need the old file", "None", "`kubectl rollout undo`"],
                 ["Do you write it?", "For a test", "No", "Yes, for an app"]],
        "note": "You write only the Deployment. It makes the ReplicaSets, and they make the Pods."},
    "worked": {
        "title": "Read a rollout that waits",
        "steps": [
            {"say": "A teammate says that the deploy hangs. You look at the Deployment first.",
             "code": "$ kubectl get deployment bookshop\nNAME       READY   UP-TO-DATE   AVAILABLE   AGE\nbookshop   3/3     1            3           2m14s", "lang": "text"},
            {"say": "`READY 3/3` and `AVAILABLE 3`: customers have three good copies, so there is no hurry. `UP-TO-DATE 1`: only one copy has the new template. So the rollout waits after its first copy."},
            {"say": "Now ask the ReplicaSets which version waits.",
             "code": "$ kubectl get replicasets -l app=bookshop\nNAME                  DESIRED   CURRENT   READY   AGE\nbookshop-5558f66c4f   1         1         0       63s\nbookshop-65f5b8b4f7   0         0         0       104s\nbookshop-6f66667cd7   3         3         3       2m9s", "lang": "text"},
            {"say": "The youngest one wants 1 copy and has 0 ready. The one with 3 is the old version. The one with 0 is a version from before: it has no Pods, and it waits for an undo."},
            {"say": "The events of the new Pod say what the check gets.",
             "code": "$ kubectl describe pod bookshop-5558f66c4f-fctpk\n...\nWarning  Unhealthy  4s (x19 over 58s)  kubelet\n  Readiness probe failed: HTTP probe failed with statuscode: 503", "lang": "text"},
            {"say": "503 comes from the app, so the app runs and says no. The next place is its log. `connection refused` in this line has a different meaning: nobody listens on the port yet."}]},
    "lab": {
        "title": "A check that is always green", "minutes": 20,
        "files": ["labs/bookshop-shop/task.yaml"],
        "run": "kubectl apply -f task.yaml",
        "steps": ["Use the cluster of the boxes. Start the Deployment `night-shop` with the command above, and wait for its report.",
                  "Make a test payment in it. Write one sentence: why did the check not find the fault?",
                  "Correct only the check, and send the file. Look at the Pods. Write how many are ready, and why the shop is still broken.",
                  "Find the cause in the log, correct the file, and send it. The report must say success, and the payment must be good.",
                  "Remove the cluster: `kind delete cluster --name bookshop`."],
        "hints": ["Compare the `path` of the check with the one in `bookshop.yaml`. Then read in `shop.py` what each page does.",
                  "After the third step, the old copies are not good copies. The check keeps the old version, and the old version has the same fault.",
                  "The name of the basket stands in `basket.yaml`, in the object with `kind: Service`."],
        "done_when": "`kubectl exec deployment/night-shop -- python pay.py` prints `200`, and you can say why a check must come before the first rollout."},
    "drill": {
        "title": "Write a Deployment with no help", "minutes": 6,
        "prompt": "Close this page. Write the file of a Deployment `web` with two copies of `nginx:1.28` and the label `app: web`. Its check asks the path `/` on port 80 every 5 seconds. Then compare your file with the answer.",
        "answer": {"lang": "yaml", "src": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: web\n  template:\n    metadata:\n      labels:\n        app: web\n    spec:\n      containers:\n        - name: web\n          image: nginx:1.28\n          readinessProbe:\n            httpGet: { path: /, port: 80 }\n            periodSeconds: 5"}},
    "recap": [              "A Deployment makes one ReplicaSet for each template, and the ReplicaSet makes the Pods.",
              "With no check, a copy is ready when its container starts.",
              "`kubectl rollout undo` brings the old template back, with a new number.",
              "With a readiness check, a bad version stops at its first copy, and the old copies go on.",
              "A rolling update has two versions at one time. Recreate has a gap.",
              "`rollout status` with a time limit tells the pipeline. Kubernetes does not go back by itself."],
    "quiz": [
        {"q": "You build a new image, give it the old name `shop:2.0`, and run `kubectl apply` with the same file. What occurs?",
         "options": ["All Pods change, one after the other", "Nothing, because the template is the same text", "The API server refuses the image", "Only the first Pod changes"],
         "answer": 1, "why": "Kubernetes compares the text of the template, not the content of the image. So give each build a new name."},
        {"q": "A Deployment has 10 copies and no numbers for the rollout. How many copies are ready at any time, at the least?",
         "options": ["10", "7", "9", "8"],
         "answer": 3, "why": "`maxUnavailable` is 25%, and Kubernetes rounds it down: 2 of 10 can be missing. So 8 stay."},
        {"q": "The history shows the revisions 4, 5 and 6. You run `kubectl rollout undo`. Which numbers do you see after it?",
         "options": ["4 and 5", "4, 5, 6 and 7", "4, 6 and 7", "4, 5 and 6"],
         "answer": 2, "why": "The undo takes the template of revision 5. This template gets the new number 7, and the number 5 is gone from the list."},
        {"q": "A new version waits at `0/1`. The pipeline ended with an error an hour ago, and nobody did anything. What do the customers get?",
         "options": ["The old version, from the old copies", "The new version", "Errors from one of four copies", "Nothing"],
         "answer": 0, "why": "The Deployment waits, and it does not take an old copy away. A copy that is not ready gets no customers."},
        {"q": "The new Pod of a rollout shows `CrashLoopBackOff`. Which command has the reason?", "from": "d39",
         "options": ["`kubectl rollout history`", "`kubectl get replicasets`", "`kubectl logs` with `--previous`", "`kubectl rollout undo`"],
         "answer": 2, "why": "The app stopped more than one time, so the reason is in the log of the run before."}],
    "terms": [
        {"term": "Deployment", "plain": "The plan for one app: which image, which settings, how many copies, and how they change."},
        {"term": "Pod template", "plain": "The part of the file from which each Pod is made. A change in it is a new version."},
        {"term": "ReplicaSet", "plain": "It has one template and one number, and it keeps this number of Pods."},
        {"term": "Rollout", "plain": "The change of the copies from one version to the next, step by step."},
        {"term": "maxSurge", "plain": "How many copies more than the wanted number can exist during a rollout."},
        {"term": "maxUnavailable", "plain": "How many of the wanted copies can be missing during a rollout."},
        {"term": "Readiness check", "plain": "A question that the kubelet asks each copy again and again: can you take customers? In the file, it has the name `readinessProbe`."},
        {"term": "Revision", "plain": "The number of a version of the Pod template in the history of a Deployment."}],
    "commands": [
        {"cmd": "kubectl diff -f bookshop.yaml", "what": "Show what the file changes in the cluster, and change nothing."},
        {"cmd": "kubectl apply -f bookshop.yaml", "what": "Send the file. A changed template starts a rollout."},
        {"cmd": "kubectl rollout status deployment/bookshop --timeout=60s", "what": "Wait for the rollout, and end with an error after the time limit."},
        {"cmd": "kubectl get replicasets -l app=bookshop", "what": "Show one line for each version, with its number of Pods."},
        {"cmd": "kubectl rollout undo deployment/bookshop", "what": "Go back to the template before this one."},
        {"cmd": "kubectl rollout undo deployment/bookshop --to-revision=3", "what": "Go to the template with this number from the history."},
        {"cmd": "kubectl rollout history deployment/bookshop --revision=2", "what": "Show the template of one version."},
        {"cmd": "kubectl scale deployment/bookshop --replicas=4", "what": "Change the number of copies for a short time. The file does not know it."},
        {"cmd": "kubectl exec deployment/bookshop -- python pay.py", "what": "Run a command in one Pod of the Deployment, here: a test payment."},
        {"cmd": "kubectl logs -l app=bookshop --tail=1 --prefix", "what": "Show the last line of each Pod, with the name of the Pod."}],
    "explain_back": {
        "prompt": "A teammate says: \"We have a Deployment, so a bad version can never reach our customers.\" Is this true? Explain it with the bookshop.",
        "answer": "It is true only with a good readiness check. A Deployment waits until a new copy is ready, and with no check a copy is ready when its container starts. In the bookshop, all three copies changed this way, and no payment was possible. With a check that asks the basket, the first new copy stayed at `0/1`, and the three old copies went on. But the check finds only what it asks, and Kubernetes does not go back by itself."},
    "interview": [
        {"q": "What is the difference between a Deployment and a ReplicaSet?",
         "a": "A ReplicaSet keeps a number of Pods from one template. A Deployment stands above it and has the versions. For each new template, it makes a new ReplicaSet. Then it moves the copies from the old one to the new one. The old ReplicaSet stays with zero Pods, so an undo is possible. You write only the Deployment."},
        {"q": "How do you make a rollout with no lost request?",
         "a": "I need three things. A readiness check, so that a new copy gets requests only when it can answer. `maxUnavailable: 0` with one extra copy, so that the number of good copies does not fall. And an app that finishes its last requests after the stop signal, because requests can still come after it."},
        {"q": "A rollout does not end. What do you do?",
         "a": "I look at the Deployment first: if the old copies are available, customers are safe. Then I find the new Pod and read its state, its events and its log. Common causes are a wrong image name, no free space on a node, or a check that says no. If I cannot repair it quickly, I run `kubectl rollout undo` and correct the file in Git."},
        {"q": "When do you use the strategy Recreate?",
         "a": "I use it when two versions must not run at the same time. One example is an app that locks a file. A second one is a disk that only one Pod can have. The price is a gap in each rollout. And a bad version has no old copies beside it, so I test it before."}],
    "deeper": {"minutes": 6, "body": """Why did almost no payment fail while the old copies went away?

When Kubernetes deletes a Pod, two things start at the same time. The kubelet sends the stop signal to the app, and other parts of the cluster take the address of the Pod off their lists. The second one can end later. Until then, a request can still go to a copy that already stops.

So the shop does not stop at once. It goes on for 3 seconds after the signal, and then it ends:

```python shop.py:2
def stop(*_):                                 # finish the last requests first
    threading.Timer(3, os._exit, [0]).start()
```

Many apps do not have such a part. Then you can write a short pause into the Pod template, with `lifecycle` and `preStop`. We did not test this second way here.

A second question: what occurs when you send a new version while a bad one waits? In our run, the Deployment first set the waiting ReplicaSet to 0 and then started the corrected one. The extra place was free again, and the three good copies stayed. So you do not need an undo before a repair.

And a third one: a Deployment can also stop in the middle on purpose. `kubectl rollout pause` holds it, and `kubectl rollout resume` lets it go on. This helps when you want to make some changes and start only one rollout for all of them."""},
    "sources": [
        {"title": "Kubernetes: Deployments", "url": D},
        {"title": "Kubernetes: probes", "url": K + "concepts/workloads/pods/probes/"},
        {"title": "Kubernetes: the life of a Pod", "url": K + "concepts/workloads/pods/pod-lifecycle/"},
        {"title": "kubectl rollout", "url": K + "reference/kubectl/generated/kubectl_rollout/"}],
}

try: L["stage"] = json.loads((ROOT / "content/stage/d40.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
if __name__ == "__main__":
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (1, 3, 4, 5, 6): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-shop"
    t = json.dumps(L, indent=1, ensure_ascii=False)
    assert "@@" not in t, "a number is missing"
    out = ROOT / "content/lessons/d40.json"
    out.write_text(t + "\n")
    print("wrote", out.relative_to(ROOT))
