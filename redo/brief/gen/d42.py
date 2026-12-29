"""Lesson d42, "Settings: ConfigMap and Secret", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d42.py

Each number comes from a run on the test Mac (Apple silicon, macOS 27, Docker 29.5.3, kind 0.33.0 with one node, Kubernetes 1.37.0, kubectl 1.34.1).
The scripts and the logs: brief/runs/d42/. The film: videos/story/d42. The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d42_fig import F3
K = "https://kubernetes.io/docs/"
CM, SEC, ENC = K + "concepts/configuration/configmap/", K + "concepts/configuration/secret/", K + "tasks/administer-cluster/encrypt-data/"
LAB = ROOT.parent / "labs/bookshop-shop"
FILE = lambda f: (LAB / f).read_text().rstrip()
def LINES(f, a, b): return "\n".join(FILE(f).split("\n")[a - 1:b])

S1 = """Make the shop with two prices on your own cluster first. You need one change and one lost copy, and no more.

The lab is the shop of [the lesson about Services](#d41), with some new files. The shop has the version 1.4. Its page `/delivery` shows the price of a delivery, and this price is a setting. One node is enough for this lesson.

These were the answers on the morning of Sam:

```text
$ kubectl exec bookshop-7857677849-fjmjn -- printenv DELIVERY_PRICE
4
$ kubectl exec bookshop-7857677849-fmfc7 -- printenv DELIVERY_PRICE
6
$ kubectl exec bookshop-7857677849-sdfj2 -- printenv DELIVERY_PRICE
4
```

`printenv` is a small Linux program. It prints the environment variables of its container. The code after `bookshop-`, 7857677849, is the same in all three names. So all copies come from the same Pod template, and the difference is not a version.

Then we asked the shop 20 times, with a new connection for each call:

| Run | 4 euros | 6 euros |
|---|---|---|
| 1 | 13 | 7 |
| 2 | 15 | 5 |
| 3 | 14 | 6 |

About one third of the answers has the new price, because one of three copies is new. A browser often keeps its connection, so one customer can see the same price at each click. This makes the fault hard to find."""

S2 = """A ConfigMap file has no `spec`. It has `data`, and each line there is a name and a text:

```yaml shop-config.yaml:6
""" + FILE("shop-config.yaml") + """
```

Line 6 needs its quotes. With no quotes, YAML reads a number, and Kubernetes refuses the file:

| You write | YAML reads | Answer of `kubectl apply` |
|---|---|---|
| `"4"` | A text | `configured` |
| `4` | A number | `The request is invalid` |
| `yes` | True | `The request is invalid` |

A check with `--dry-run=client` did not find this fault, because it does not ask the cluster. Use `--dry-run=server`.

The Deployment gets the full list in three lines, from `envFrom` on:

```yaml bookshop-config.yaml:3
""" + LINES("bookshop-config.yaml", 20, 24) + """
```

This block begins at line 20 of the file. Compare it with `bookshop-prices.yaml`, the file from [A fixed name with a Service](#d41): `BASKET_HOST` and `PRICES_URL` stood there with their values. Now they are in the ConfigMap, and the Deployment file is the same for test and for production.

You can also take one key, and give it another name in the container:

| Way | What the container gets | Use it for |
|---|---|---|
| `envFrom` with `configMapRef` | One variable for each key | An app with a list of its own |
| `env` with `configMapKeyRef` | One key, with a name that you choose | One value from a common list |
| `env` with `value` | A fixed value in the Deployment file | A value that is the same in each cluster |

If a name comes in both `env` and `envFrom`, `env` wins. We tried it with a 9 in `env`, and the page said 9 euros.

A ConfigMap can have 1 MiB at most. It is not a place for pictures or data."""

S3 = """Compare two times: the last change of the ConfigMap, and the start of each container.

`kubectl get configmap` does not help here. Its column `AGE` shows when the object was made, not when it changed. The time of the change stands deeper:

```text
$ kubectl get configmap shop-config \\
    -o jsonpath='{.metadata.managedFields[*].time}'
2026-12-28T08:19:18Z
$ kubectl get pods -l app=bookshop \\
    -o custom-columns=NAME:.metadata.name,START:.status.startTime
NAME                        START
bookshop-7857677849-fjmjn   2026-12-28T08:19:04Z
bookshop-7857677849-fmfc7   2026-12-28T08:20:33Z
bookshop-7857677849-sdfj2   2026-12-28T08:19:04Z
```

Two copies started 14 seconds before the change, and one started 75 seconds after it. In our run, seconds stand for the days of Sam.

There is one trap. The start of the Pod is not always the start of its container. We stopped the app in an old Pod, and the kubelet started its container again:

```text
$ kubectl get pods -l app=bookshop
NAME                        READY   STATUS    RESTARTS      AGE
bookshop-7857677849-pc6ht   1/1     Running   1 (13s ago)   27s
bookshop-7857677849-vzdsp   1/1     Running   0             27s
bookshop-7857677849-z4h7j   1/1     Running   0             27s
```

All three Pods have the same age. But the first one now said 6, and the others said 4. The kubelet reads the ConfigMap each time that it makes a container, as the figure shows. So look at the column `RESTARTS` too.

This has a dangerous side. One crash in the night can bring a changed setting into one copy, weeks after the change. If the new value is wrong, you search for a new version that does not exist."""

S4 = """Send the change, and then start all copies again:

```text
$ kubectl apply -f shop-config.yaml
configmap/shop-config configured
$ kubectl rollout restart deployment/bookshop
deployment.apps/bookshop restarted
$ kubectl rollout status deployment/bookshop
deployment "bookshop" successfully rolled out
$ kubectl exec deployment/bookshop -- python delivery.py 20
 20 times  Delivery: 6 euros
```

We made the last call three times, and all 60 answers said 6 euros. The lines `Waiting for ...` of `rollout status` are left out here.

Wait for five seconds before you ask, with `sleep 5`. Our app finishes its last requests for three seconds after its stop signal. In one run, we asked at once, and an old copy still answered 10 of 20 calls.

The restart command changes one thing in the Pod template: it writes a time into a note.

```text
$ kubectl get deployment bookshop -o jsonpath='{.spec.template.metadata}'
{"annotations":{"kubectl.kubernetes.io/restartedAt":"2026-12-28T01:20:45..."},
"labels":{"app":"bookshop"}}
```

The rest is a normal rollout, with all rules of [New versions with a Deployment](#d40). A new copy must be ready before an old one goes. So a wrong value can stop here: a wrong `BASKET_HOST` gives a copy that is not ready, and the old copies go on.

Do not delete all Pods by hand to get the same result. Then all copies are away at one time, and the customers see it.

If two apps use the same ConfigMap, each one needs its own restart. No command shows you this list, so search your files for the name of the ConfigMap."""

S5 = """Mount the ConfigMap as a folder when a value must change with no new start. The test copy gets it in both ways:

```yaml bookshop-file.yaml:6
""" + LINES("bookshop-file.yaml", 21, 30) + """
```

This block begins at line 21 of the file. `mountPath` is the folder in the container. Each key of the ConfigMap is a file there.

The kubelet brings the change, but not at once:

| Way | After a change of the ConfigMap |
|---|---|
| Variable | Never, until the container starts again |
| File in a mounted folder | After 72, 54 and 48 seconds in three runs, and after 1 second in another one |
| One file with `subPath` | Never. The folder had the new value, and this file still had the old one |

`subPath` puts one file into a folder that has other files already. It is useful, but the documentation says it too: such a file gets no updates.

The documentation gives no fixed time. The delay depends on the settings of the kubelet. So do not build a process on "it takes one minute".

And the app has its part. Our shop opens the file for each page. Many programs open their file one time at the start. Some can read it again after a signal, and nginx is one of them. If yours cannot, a mounted file still needs a restart.

One more point: with a file, no new Pod comes, so no readiness check protects you. A wrong value goes into all copies."""

S6 = """Give the new list a new name, and write this name into the Deployment. Then the settings and the version belong together.

We tried the undo in both ways:

| Step | One name, `shop-config` | A new name, `shop-config-2` |
|---|---|---|
| The change | 4 to 6, then `rollout restart` | 6 to 5, no restart command |
| After it | 6 euros | 5 euros |
| `kubectl rollout undo` | Still 6 euros | 6 euros again |

In the first way, the undo gives you new copies with the old template. But the template has only the name of the list, and the list has the new value. In the second way, the old list is still there.

The order is important: first the list, then the Deployment. If the list is missing, the new copy waits:

```text
$ kubectl get pods -l app=bookshop
NAME                        READY   STATUS                       RESTARTS
bookshop-56f6f7b5b-hgsxm    0/1     CreateContainerConfigError   0
bookshop-6d8f697cdf-25x9g   1/1     Running                      0
bookshop-6d8f697cdf-v9bdx   1/1     Running                      0
bookshop-6d8f697cdf-vk2dd   1/1     Running                      0
```

The column `AGE` is left out here.

This copy has no log, because its container never started. The reason stands in the events:

| Event | Cause |
|---|---|
| `configmap "shop-config-2" not found` | The list is not there, or its name is wrong |
| `couldn't find key DELIVERY_PRISE in ConfigMap default/shop-config` | The list is there, but not this key |

When you send the list, the copy starts with no other command. An app that can work without a list gets `optional: true` beside the name.

Add `immutable: true` to a list with a version in its name. Then nobody can change its values. We tried it, and the answer was `data: Forbidden: field is immutable`. You can only delete it and make it again.

After an undo, correct the file too. If not, the next `kubectl apply` brings `shop-config-2` back. Tools can make the new names for you: [Helm and Kustomize](#d45)."""

S7 = """Make the Secret from a file that is not in Git, and give it to the shop with two more lines:

```yaml bookshop-secret.yaml:4
""" + LINES("bookshop-secret.yaml", 22, 26) + """
```

This block begins at line 22 of the file. A Secret is an object of its own, and this helps you: the right to read it is a right of its own. The role `view` of Kubernetes shows this. We gave it to a user with the name `support`:

```text
$ kubectl auth can-i get configmaps --as=support
yes
$ kubectl auth can-i get secrets --as=support
no
```

`kubectl describe secret` shows only `PAYMENT_PASSWORD: 13 bytes`. But who can read the object gets the text with one command, as the film shows.

Now the disk. To encrypt a text means: mix it with a key, so that nobody can read it without this key. Encryption at rest does this before the text goes to the disk. Kubernetes keeps all objects in a store with the name etcd. We read the Secret there directly, before and after encryption at rest:

| State of the store | What stands on the disk |
|---|---|
| Normal kind cluster | `PAYMENT_PASSWORD` and `blue-teapot-7`, readable |
| Encryption on, old Secret | Still readable |
| Encryption on, Secret written again | `k8s:enc:secretbox:v1:key1:` and noise |

The second line is the trap: encryption works only for a Secret that is written after it. So write all Secrets again one time. For the app and for `kubectl`, nothing changes: the API server makes the value readable again when somebody with the right asks for it.

These doors stay open, also with encryption:

- Who can start a Pod in the namespace can give it each Secret of this namespace. So this right is a right to read Secrets.
- Who can use `kubectl exec` in the shop can run `printenv`, and sees the password.
- An app that writes all its variables into the log writes the password too. Our shop writes only the number of characters.

In a cloud, ask how your cluster locks its Secrets. The documentation of Kubernetes recommends a key that is held outside the cluster. [Secrets, access and policies](#d64) goes on from here."""

S8 = """Choose the way by the value, not by habit:

| Setting | Way | A change needs |
|---|---|---|
| A price, an address, a log level | ConfigMap, `envFrom` | A restart, or a new name |
| A long file, for example for nginx | ConfigMap as a folder | Time, and an app that reads again |
| A password, a token, a key | Secret | The same as above |
| One app on one computer | An `.env` file outside of Git | A new start of the container |

The last line is Docker Compose: [One file for all containers](#d21).

Do this:

- Send the list first, then restart the copies or change the name.
- After a change, ask each copy, and not only one.
- Write numbers and words such as `yes` in quotes.
- Tell the app to write its settings into the log at the start, but no password.

Do not do this:

- Do not change a value with `kubectl edit` in production. The file in Git does not know it.
- Do not put a password into the Deployment file, a ConfigMap or an image.
- Do not put a Secret file into Git, also when its value looks like a code.
- Do not type a password into a command. The history of your terminal keeps it.

Did a password go into Git? Then make a new one first. To delete the file is not enough, because [Git keeps the old state](#d08)."""


def step(title, minutes, steps, expect, src, name="Terminal"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": name, "src": src}}


ASK = "kubectl exec deployment/bookshop -- python delivery.py 20"
EACH = "for p in $(kubectl get pods -l app=bookshop -o name); do kubectl exec $p -- printenv DELIVERY_PRICE; done"
T1 = step("Make a shop with two prices", 12,
    ["Open Docker Desktop, and open the folder `labs/bookshop-shop` in the terminal. If you have a cluster `bookshop` from before, delete it.",
     "Run the first seven lines of the box. They make a cluster with one node, and start the shop with a price of four euros. The cluster gets the image of the basket itself.",
     "Run the next two lines. They send the new price, six euros, and wait ten seconds.",
     "Run the next two lines. They delete one copy and wait for a new one.",
     "Run the last two lines. `sleep 5` waits until the new copy gets its customers. Then the last line asks the shop 20 times."],
    "Two prices. In our four runs, 12 to 15 of the 20 answers said 4 euros, and the others said 6 euros. Your numbers can be different.",
    "kind create cluster --name bookshop --wait 90s\ndocker build -t bookshop:1.4 -f Dockerfile.settings .\nkind load docker-image bookshop:1.4 --name bookshop\nkubectl apply -f shop-config.yaml -f basket.yaml\nkubectl rollout status deployment/basket\nkubectl apply -f bookshop-service.yaml -f bookshop-config.yaml\nkubectl rollout status deployment/bookshop\nkubectl apply -f shop-config-six.yaml\nsleep 10\nkubectl delete $(kubectl get pods -l app=bookshop -o name | head -1)\nkubectl rollout status deployment/bookshop\nsleep 5\n" + ASK)
T2 = step("Follow a value from the list to the app", 4,
    ["Run the first line of the box. Find `DELIVERY_PRICE` below `data`.",
     "Run the second line. It shows the lines in the Deployment that name the list.",
     "Run the third line. It shows the variables of one copy.",
     "Run the last line. It writes a ConfigMap file for you, and sends nothing."],
    "The Deployment has the name `shop-config` and no value. The variables have your three settings; the price is 4 or 6, because the command takes one copy. The names with `SERVICE` or `PORT` come from Kubernetes. In the last output, the 4 stands in quotes.",
    "kubectl get configmap shop-config -o yaml\nkubectl get deployment bookshop -o jsonpath='{.spec.template.spec.containers[0].envFrom}'\nkubectl exec deployment/bookshop -- printenv\nkubectl create configmap my-config --from-literal=DELIVERY_PRICE=4 --dry-run=client -o yaml")
T3 = step("Compare the times", 6,
    ["Run the first line of the box. It asks each copy for its price.",
     "Run the next two lines. Compare the time of the change with the start of each copy.",
     "Run the next two lines. They stop the app in the oldest Pod, and wait 15 seconds: the kubelet starts it again in this time.",
     "Run the last two lines. Which Pod has a restart?"],
    "At first, one copy says 6. After the stop, two copies say 6, and the names of the Pods are the same as before.",
    EACH + "\nkubectl get configmap shop-config -o jsonpath='{.metadata.managedFields[*].time}'\nkubectl get pods -l app=bookshop -o custom-columns=NAME:.metadata.name,START:.status.startTime\nkubectl exec $(kubectl get pods -l app=bookshop --sort-by=.status.startTime -o name | head -1) -- python -c \"import os; os.kill(1, 15)\"\nsleep 15\nkubectl get pods -l app=bookshop\n" + EACH)
T4 = step("Repair the shop", 4,
    ["Run the first two lines of the box. They start all copies again, and wait.",
     "Run the next two lines. `sleep 5` waits until the old copies are gone. Then you ask 20 times.",
     "Run the last line, and find the time in the template."],
    "`20 times  Delivery: 6 euros`. The template has a note with the name `restartedAt`.",
    "kubectl rollout restart deployment/bookshop\nkubectl rollout status deployment/bookshop\nsleep 5\n" + ASK + "\nkubectl get deployment bookshop -o jsonpath='{.spec.template.metadata}'")
LOOK = "kubectl exec -n test deployment/bookshop-file -- python look.py"
T5 = step("Watch a file change", 6,
    ["Run the first four lines of the box. They start one test copy in the namespace `test`, with a price of four euros. The last one shows the price in three places.",
     "Run the next two lines. They change the price to six, and look at once.",
     "Run the last three lines. `sleep 120` waits two minutes, because the kubelet brings a new value into the file only from time to time. Then you look again."],
    "At first, 4 in all three places. After two minutes: `environment: 4`, `file: 6`, `Delivery: 6 euros`. The Pod has 0 restarts.",
    "kubectl create namespace test\nkubectl apply -n test -f shop-config.yaml -f bookshop-file.yaml\nkubectl rollout status -n test deployment/bookshop-file\n" + LOOK + "\nkubectl apply -n test -f shop-config-six.yaml\n" + LOOK + "\nsleep 120\n" + LOOK + "\nkubectl get pods -n test")
T6 = step("Forget the list, and then undo", 7,
    ["Run the first two lines of the box. The Deployment now names a list that is not there, and `sleep 15` gives the new Pod the time to try its start.",
     "Run the next two lines. Read the reason in the column `MESSAGE`.",
     "Run the next four lines. They send the list, wait for the new copies, and ask the shop. `sleep 5` gives the old copies the time to go.",
     "Run the last four lines. They bring the old template back, wait in the same way, and ask again."],
    "First three old copies and one with `CreateContainerConfigError`. Then 20 times 5 euros, and after the undo 20 times 6 euros.",
    "kubectl apply -f bookshop-config-2.yaml\nsleep 15\nkubectl get pods -l app=bookshop\nkubectl get events --field-selector reason=Failed\nkubectl apply -f shop-config-2.yaml\nkubectl rollout status deployment/bookshop\nsleep 5\n" + ASK + "\nkubectl rollout undo deployment/bookshop\nkubectl rollout status deployment/bookshop\nsleep 5\n" + ASK)
T7 = step("Make a Secret, and open it", 7,
    ["Run the first two lines of the box. They copy the example file and make the Secret. The password is invented.",
     "Run the next two lines. The second one turns the value back into text.",
     "Run the next four lines. The shop gets the Secret, and after five seconds you read the log of the new copies.",
     "Run the last three lines. They give the user `support` the role `view` and ask what this user can read."],
    "You see `blue-teapot-7`. The log of each copy says `payment password: 13 characters`. `support` gets `yes` for ConfigMaps and `no` for Secrets.",
    "cp payment.env.example payment.env\nkubectl create secret generic shop-payment --from-env-file=payment.env\nkubectl get secret shop-payment -o yaml\nkubectl get secret shop-payment -o jsonpath='{.data.PAYMENT_PASSWORD}' | base64 --decode\nkubectl apply -f bookshop-secret.yaml\nkubectl rollout status deployment/bookshop\nsleep 5\nkubectl logs -l app=bookshop --tail=3\nkubectl create rolebinding support --clusterrole=view --user=support\nkubectl auth can-i get configmaps --as=support\nkubectl auth can-i get secrets --as=support")
T8 = step("Find the lists of a cluster", 3,
    ["Run the first line of the box, and read the name of the cluster.",
     "Run the second line. Which lists did you make, and which ones came with the cluster?",
     "Run the third line. Read only the names and the number of keys."],
    "In `default`: `shop-config` and `shop-config-2`, and one Secret, `shop-payment`. The namespace `kube-system` has lists of its own.",
    "kubectl config current-context\nkubectl get configmaps -A\nkubectl get secrets -A")

FILM = "The film and the lesson diagram show this picture already. "
SECTIONS = [
    {"h": "One shop, two prices", "steps": [1, 3], "still": "3.96", "body": S1, "try": T1, "no_figure": FILM + "The part adds the lab and the counted answers.",
     "q": "All copies come from the same image. How can they show two prices?", "next": "Where do the settings of an app stand, and how do they get into it?",
     "refs": [{"title": "Kubernetes: configuration", "url": K + "concepts/configuration/", "kind": "docs"}]},
    {"h": "Settings outside the image", "steps": [4, 9], "still": "9.96", "body": S2, "try": T2, "no_figure": FILM + "The ways and their use are a table.",
     "q": "Where do the settings of an app stand, and how do they get into it?", "next": "You change the list. Which copy sees it, and when?",
     "refs": [{"title": "Kubernetes: ConfigMaps", "url": CM, "kind": "docs"}, {"title": "Kubernetes: use a ConfigMap in a Pod", "url": K + "tasks/configure-pod-container/configure-pod-configmap/", "kind": "docs"}]},
    {"h": "When a change arrives", "steps": [10, 13], "still": "10.96", "body": S3, "figure": F3, "try": T3,
     "q": "You change the list. Which copy sees it, and when?", "next": "How do all copies get the new value, with no pause for the customers?",
     "refs": [{"title": "Kubernetes: update settings with a ConfigMap", "url": K + "tutorials/configuration/updating-configuration-via-a-configmap/", "kind": "docs"}]},
    {"h": "The repair", "steps": [14, 14], "still": "14.96", "body": S4, "try": T4, "no_figure": FILM + "The part adds the exact answers.",
     "q": "How do all copies get the new value, with no pause for the customers?", "next": "Must it always be a new start?",
     "refs": [{"title": "Kubernetes: kubectl rollout restart", "url": K + "reference/kubectl/generated/kubectl_rollout/kubectl_rollout_restart/", "kind": "docs"}]},
    {"h": "A file in place of a variable", "steps": [15, 16], "still": "16.96", "body": S5, "try": T5, "no_figure": "The ways and their times are a table.",
     "q": "Must it always be a new start?", "next": "What does an undo do with a changed setting?",
     "refs": [{"title": "Kubernetes: mounted ConfigMaps are updated", "url": CM + "#mounted-configmaps-are-updated-automatically", "kind": "docs"}]},
    {"h": "A new name for each change", "steps": [17, 18], "still": "18.96", "body": S6, "try": T6, "no_figure": "The undo in both ways is a table, and the film shows the picture.",
     "q": "What does an undo do with a changed setting?", "next": "And a password: how secret is a Secret?",
     "refs": [{"title": "Kubernetes: ConfigMaps that cannot change", "url": CM + "#configmap-immutable", "kind": "docs"}]},
    {"h": "What a Secret hides", "steps": [19, 21], "still": "21.96", "body": S7, "try": T7, "no_figure": "What stands on the disk is a table, and the film shows the three places.",
     "q": "And a password: how secret is a Secret?", "next": "Which way fits which setting?",
     "refs": [{"title": "Kubernetes: Secrets", "url": SEC, "kind": "docs"}, {"title": "Kubernetes: encryption of Secrets at rest", "url": ENC, "kind": "docs"}]},
    {"h": "When you need it, dos and don\u2019ts", "steps": [22, 24], "still": "23.96", "body": S8, "try": T8, "no_figure": "The choice is a table, and two lists of rules have no relation to draw.",
     "q": "Which way fits which setting?", "next": "A wrong setting stops one new copy. But what stops a copy that takes too much memory, or that does not answer any more? The lesson [Health, limits and more copies](#d43) shows it.",
     "refs": [{"title": "Kubernetes: good practices for Secrets", "url": K + "concepts/security/secrets-good-practices/", "kind": "docs"}]},
]

L = {
    "id": "d42", "format": 2, "title": "Settings: ConfigMap and Secret", "minutes": 80, "film": "d42-concept",
    "terminal": {"dir": "bookshop-shop", "branch": ""},
    "lead": "The delivery of a book costs four euros, and one look later it costs six. Sam changed the price two days ago, and Kubernetes said `configured`. But two of three copies never saw the change.",
    "goal": "By the end, you can give an app its settings, bring a change into all copies, and say what protects a password.",
    "before": [
        {"id": "d41", "idea": "A Service sends each new connection to one of the ready copies."},
        {"id": "d40", "idea": "A Deployment makes new copies when its Pod template changes, and an undo brings the old template back."},
        {"id": "d39", "idea": "The kubelet starts the containers of a Pod. A setting can stand in the file of the Pod."}],
    "warmup": {
        "q": "The shop gets its price from a ConfigMap as an environment variable. You change the price and send the file. Kubernetes says `configured`. What do the three running copies show?",
        "options": ["The old price, until their containers start again", "The new price, after about a minute", "The new price at once, because Kubernetes starts them again", "An error, because the value changed"],
        "answer": 0,
        "why": "A variable is set one time, when the container starts. We waited for 60 seconds and asked 20 times: each answer had the old price. The part \"When a change arrives\" explains it."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares a setting with the price of a soup. The office has a book of prices: the ConfigMap. The printed menu has the price of the morning: a variable. The chalk board can change at noon: a mounted file. This picture stops at one place. Each guest looks at the board again, but many apps open their file only one time, at the start.",
    "in_your_world": "You see this fault after a change that nobody calls a new version: a price, an address, a switch for a feature. Some requests have the new value and some have the old one. In a review, look for a changed ConfigMap with no change in the Deployment, and ask: who starts the copies again? In a review of a Secret, ask who can read it, and where its file comes from.",
    "mistake": "The usual mistake is to read `configured` as \"done\". Then you ask one copy, it has the new value by chance, and you go home. The proof is the answer of each copy: ask all Pods with `printenv`, or read the first line of each log.",
    "compare": {
        "title": "Which way for a setting?",
        "head": ["Question", "Variable", "Mounted file", "New name for the list"],
        "rows": [["When does a running copy see a change?", "Never", "After some time, if the app reads again", "Never, but new copies come alone"],
                 ["Does a readiness check protect you?", "Yes, at the restart", "No", "Yes"],
                 ["Does an undo bring the old value back?", "No", "No", "Yes"],
                 ["What can you forget?", "The restart", "That the app must read again", "To send the list first"]],
        "note": "The first and the third way work together: the shop uses variables, and an important change gets a list with a new name."},
    "worked": {
        "title": "The undo does not bring the old price back",
        "steps": [
            {"say": "Sam changed the price from 4 to 6 in `shop-config`, and he started the copies again. Now the shop wants 4 euros back, so he uses the undo.",
             "code": "$ kubectl rollout undo deployment/bookshop\ndeployment.apps/bookshop rolled back\n$ kubectl rollout status deployment/bookshop\ndeployment \"bookshop\" successfully rolled out\n$ kubectl exec deployment/bookshop -- python delivery.py 20\n 20 times  Delivery: 6 euros", "lang": "text"},
            {"say": "The undo worked, and the price is still 6. All 20 answers are equal, so all copies started after the change. The copies are not the problem."},
            {"say": "What did the undo bring back? The old Pod template. Read which list it names.",
             "code": "$ kubectl get deployment bookshop -o jsonpath='{..configMapRef.name}'\nshop-config", "lang": "text"},
            {"say": "It is the same name as before. So read the value in this list.",
             "code": "$ kubectl get configmap shop-config -o jsonpath='{.data.DELIVERY_PRICE}'\n6", "lang": "text"},
            {"say": "The list has only its newest value. Kubernetes keeps the old templates of a Deployment, but no old values of a ConfigMap. The old value is in Git, so send the old file and restart. `sleep 5` gives the old copies the time to go.",
             "code": "$ kubectl apply -f shop-config.yaml\nconfigmap/shop-config configured\n$ kubectl rollout restart deployment/bookshop\ndeployment.apps/bookshop restarted\n$ kubectl rollout status deployment/bookshop\ndeployment \"bookshop\" successfully rolled out\n$ sleep 5\n$ kubectl exec deployment/bookshop -- python delivery.py 20\n 20 times  Delivery: 4 euros", "lang": "text"},
            {"say": "For the next change, take a list with a new name. Then the undo alone is enough."}]},
    "lab": {
        "title": "The gift shop does not start", "minutes": 20,
        "files": ["labs/bookshop-shop/task-gifts.yaml"],
        "run": "kubectl apply -f task-gifts.yaml",
        "steps": ["Use the cluster of the boxes. Start the gift shop with the command above. Its copy does not start.",
                  "Find the reason in the events, and correct one word in the file. Send it again, wait with `sleep 10`, and read the log: `kubectl logs deployment/gifts`.",
                  "The password stands in the ConfigMap. Move it into a Secret `gift-payment`, and give it to the gift shop with `secretRef`. Send the file.",
                  "Change the delivery price to 2 euros, so that `kubectl rollout undo` can bring 3 euros back. Try the undo.",
                  "Remove the cluster: `kind delete cluster --name bookshop`."],
        "hints": ["Compare the name of the list with the name in the Deployment, letter by letter.",
                  "Write the password into a file `gift.env` and use `--from-env-file`, as for the bookshop. Then take the line out of the ConfigMap.",
                  "An undo changes only the Pod template. So the new price needs a list with a new name."],
        "done_when": "The log shows `delivery 2 euros` and `payment password: 14 characters`. After the undo it shows `delivery 3 euros`. The output of `kubectl get configmaps -o yaml` has no password."},
    "drill": {
        "title": "Write the list and its connection with no help", "minutes": 5,
        "prompt": "Close this page. Write a ConfigMap `mail-config` with `MAIL_HOST` = `mail` and `RETRIES` = 3. Then write the lines of a container that take the full list as variables. Then compare your text with the answer.",
        "answer": {"lang": "yaml", "src": "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: mail-config\ndata:\n  MAIL_HOST: mail\n  RETRIES: \"3\"\n---\n# in the container of the Deployment:\nenvFrom:\n  - configMapRef:\n      name: mail-config"}},
    "recap": ["A ConfigMap is a list of names and texts, and it stands outside the image.",
              "A variable is set one time, when the container starts.",
              "`configured` means stored. No copy starts again.",
              "`kubectl rollout restart` brings a change into all copies, with no pause.",
              "A mounted file changes by itself, but the app must open it again.",
              "Base64 hides nothing. Few readers, encryption at rest and no Secret in Git protect a password."],
    "quiz": [
        {"q": "You change a ConfigMap that an app gets with `envFrom`, and you send only this file. An hour later, one of its four Pods gets lost and comes again. What do the customers see?",
         "options": ["The new value everywhere", "The old value everywhere", "An error in all four copies", "The new value in about one of four answers"],
         "answer": 3, "why": "Only the new Pod started after the change. The other three keep the value of their start."},
        {"q": "A new copy says `CreateContainerConfigError`. Which command shows the reason?",
         "options": ["`kubectl logs`, because the app writes it", "`kubectl describe pod`, at the end", "`kubectl get configmaps`, in the column AGE", "`kubectl rollout restart`"],
         "answer": 1, "why": "The container never started, so it has no log. The events at the end of `describe` name the missing list or the missing key."},
        {"q": "The settings are mounted as a folder. The file in the container has the new value, but the app still uses the old one. Why?",
         "options": ["The app read the file one time, at its start", "The kubelet needs one more minute", "The ConfigMap is too large", "The Service sends the calls to an old Pod"],
         "answer": 0, "why": "The kubelet did its work: the file is new. The app must open it again, or it needs a new start."},
        {"q": "A teammate puts a Secret file into Git and says: \"The value is in base64, so nobody can read it.\" What is right?",
         "options": ["It is safe in a private repository", "It is safe if the key is not in Git", "Each reader can decode it, so the password must be changed", "It is safe as soon as the file is deleted"],
         "answer": 2, "why": "Base64 has no key. Git keeps the old state, also after a delete. So a new password is the only repair."},
        {"q": "The shop calls `http://prices`. Both Pods of `prices` get new addresses. What must you change in `shop-config`?", "from": "d41",
         "options": ["Both addresses", "Nothing, because the name of the Service stays", "Only the port", "The name of the Pods"],
         "answer": 1, "why": "The setting has the name of the Service. The Service keeps its name, and its list gets the new addresses."}],
    "terms": [
        {"term": "Environment variable", "plain": "A value with a name that a program gets when it starts."},
        {"term": "ConfigMap", "plain": "An object with a list of names and texts, for settings that are not secret."},
        {"term": "envFrom", "plain": "A field of a container. It makes one variable from each entry of a list."},
        {"term": "Mounted file", "plain": "A file in the container that comes from outside, here from a ConfigMap. The kubelet changes it when the list changes."},
        {"term": "Rollout restart", "plain": "A command that makes new copies of an app, one after the other, with the same version."},
        {"term": "Secret", "plain": "An object as a ConfigMap, for passwords and keys. The right to read it is a right of its own."},
        {"term": "Base64", "plain": "A way to write each content with simple signs. It has no key, and each person can turn it back."},
        {"term": "Encryption at rest", "plain": "Kubernetes mixes a Secret with a key before it writes it to the disk of the cluster. Without the key, nobody can read it."}],
    "commands": [
        {"cmd": "kubectl get configmap shop-config -o yaml", "what": "Show the list with its values."},
        {"cmd": "kubectl exec deployment/bookshop -- printenv", "what": "Show the variables of one copy. It shows passwords too."},
        {"cmd": EACH, "what": "Ask each copy for one variable."},
        {"cmd": "kubectl rollout restart deployment/bookshop", "what": "Make new copies, one after the other, so that they fetch the settings again."},
        {"cmd": "kubectl create configmap shop-config --from-literal=DELIVERY_PRICE=4 --dry-run=client -o yaml", "what": "Write a ConfigMap file, and send nothing."},
        {"cmd": "kubectl apply --dry-run=server -f shop-config.yaml", "what": "Let the cluster check the file, and change nothing."},
        {"cmd": "kubectl create secret generic shop-payment --from-env-file=payment.env", "what": "Make a Secret from a file, so that no password stands in the history of the terminal."},
        {"cmd": "kubectl get secret shop-payment -o jsonpath='{.data.PAYMENT_PASSWORD}' | base64 --decode", "what": "Show the password in the Secret."},
        {"cmd": "kubectl auth can-i get secrets --as=support", "what": "Ask if the user support can read Secrets."}],
    "explain_back": {
        "prompt": "A teammate says: \"I changed the price in the ConfigMap, and Kubernetes said configured. Why do some customers still see the old price?\" What do you answer? Explain it with the bookshop.",
        "answer": "`configured` means that the new price is in the list. An app gets its variables one time, when its container starts. In the bookshop, two copies started before the change, so they kept four euros. One copy started after it and had six. The Deployment did nothing, because its template has only the name of the list, and the name did not change. The repair is `kubectl rollout restart`. Next time, give the list a new name. Then new copies come alone, and an undo brings the old price back."},
    "interview": [
        {"q": "What happens to running Pods when you change a ConfigMap?",
         "a": "Variables from `env` and `envFrom` keep their value until the container starts again. Files in a mounted folder change later. In our runs it took up to 72 seconds. A file with `subPath` never changes. The app must also open the file again. So I restart the rollout, or I give the ConfigMap a new name."},
        {"q": "Is a Kubernetes Secret encrypted?",
         "a": "Not by its form. Base64 is only a way to write. Without encryption at rest, the value also lies readable in etcd. I turn encryption on, if possible with a key outside the cluster, and I write the old Secrets again. I give few people the right to read Secrets or to start Pods in this namespace. And I keep Secrets out of Git."},
        {"q": "How do you undo a change of a setting?",
         "a": "With one ConfigMap that I change in place, `rollout undo` does not help, because the template has only the name. I send the old file from Git and restart. It is better to have a ConfigMap with a version in its name. Then the old template points to the old list. Kustomize can make such names."},
        {"q": "Variable or mounted file: how do you decide?",
         "a": "I use a variable for a short value that the app reads at its start. I use a file for a long configuration, or for a value that must change with no restart, if the app can read it again. For a wrong value, the variable has an advantage: the restart is a rollout, so the readiness check can stop it."}],
    "deeper": {"minutes": 6, "body": """How does the kubelet change a file while an app reads it? It does not write into the old file. Look into the folder of the test copy:

```text
$ kubectl exec -n test deployment/bookshop-file -- ls -la /settings
@@LS@@
```

Each file is only a pointer to `..data`, and `..data` points to a folder with a time in its name. For a change, the kubelet makes a new folder with all files. Then it turns the one pointer. So all files change at the same moment, and an app never reads half of a file.

This also explains `subPath`. There, the container gets one file directly and not the pointer. When the pointer turns, this file stays the old one.

A second question: who restarts the copies when a team has 50 apps? There are three usual answers, and we did not run them here:

- A tool gives each list a name with a code from its content. A new content gives a new name. Kustomize does this.
- A Helm chart writes such a code into the Pod template. A new content changes the template.
- A small program in the cluster watches the lists and starts the rollout.

The first two need no program in the cluster. [Helm and Kustomize](#d45) shows both tools.

And a third one: can the password come from outside the cluster? Yes. Some teams keep it in a special store of their cloud, and a program in the cluster fetches it from there. Then the store decides who can read it, and it writes down who did."""},
    "sources": [
        {"title": "Kubernetes: ConfigMaps", "url": CM},
        {"title": "Kubernetes: Secrets", "url": SEC},
        {"title": "Kubernetes: encryption of Secrets at rest", "url": ENC},
        {"title": "Kubernetes: good practices for Secrets", "url": K + "concepts/security/secrets-good-practices/"}],
}
ls = (ROOT / "brief/runs/d42/film.log").read_text().split("-- ls -la /settings\n")[1].split("\n[exit")[0]
L["deeper"]["body"] = L["deeper"]["body"].replace("@@LS@@", ls)

try: L["stage"] = json.loads((ROOT / "content/stage/d42.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
if __name__ == "__main__":
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (1, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-shop"
    t = json.dumps(L, indent=1, ensure_ascii=False)
    out = ROOT / "content/lessons/d42.json"
    out.write_text(t + "\n")
    print("wrote", out.relative_to(ROOT), "NUMBERS MISSING" if "@@" in t else "")
