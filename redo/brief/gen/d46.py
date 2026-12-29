"""Lesson d46, "Find the fault in Kubernetes", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d46.py

Each output comes from a run in a kind cluster (Kubernetes 1.37.0). The scripts and the logs: brief/runs/d46/. The film: videos/story/d46.
The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d46_fig import F7, READY_GONE, TERMINATING
from d46_values import out, table, event, wrap, part
K = "https://kubernetes.io/docs/"
IMG, DBG, EPH, NODES, SVC, AUTH, LIFE = K + "concepts/containers/images/#imagepullbackoff", K + "tasks/debug/debug-application/debug-running-pod/", K + "concepts/workloads/pods/ephemeral-containers/", K + "concepts/architecture/nodes/", K + "tasks/debug/debug-application/debug-service/", K + "reference/access-authn-authz/authorization/", K + "concepts/workloads/pods/pod-lifecycle/"
LAB = ROOT.parent / "labs/bookshop-broken"
FILE = lambda f: (LAB / f).read_text().rstrip()
AT = lambda f, word: next(i for i, l in enumerate(FILE(f).split("\n"), 1) if word in l)
T = lambda *x: "```text\n" + "\n".join(x) + "\n```"
NOAGE = lambda t, only=None: re.sub(r" \(\w+ ago\)", "", table(t, "AGE", only=only))

# ---- the outputs
tr, gi, fo, ca, ch, re_, se = "the traces", "the first broken copy", "four broken apps", "catalog", "checkout", "reports", "search"
PREV = out(tr, "kubectl logs letters", 1); LOST = out(tr, "kubectl logs letters", 2)
GIFT = table(re.sub(r"gift-\S+", "gift-...", out("gift", "kubectl get pods")), "AGE"); FAILED = event(out("gift", "kubectl describe pod"), "FailedScheduling")      # one server, as in the box
PULL = event(out(ca, "kubectl describe pod"), "Failed", "to pull"); WAITS = out(ch, "kubectl logs checkout"); NOLIST = event(out(ch, "kubectl describe pod"), "Failed")
LISTS = table(out(ch, "kubectl get configmaps"), "AGE")
RLOG = out("four", "kubectl logs reports"); REP = out(re_, "kubectl describe pod"); a = REP.find("    Last State:"); LAST = "\n".join(l[4:] for l in REP[a:].split("\n")[:3])
PEAKS = [out(re_, "kubectl exec deployment/reports", n).split("\n")[0] for n in range(4)]; PEAK = max(PEAKS); MI = [p.split(": ")[-1].split(" ")[0] for p in PEAKS]; ASK = out(se, "kubectl exec deployment/catalog"); ASK2 = out(se, "kubectl exec deployment/catalog", 1)
ES, ES2 = (table(out(se, "kubectl get endpointslices", n), "AGE", "ADDRESSTYPE", "PORTS", only="search") for n in (0, 1))
NOSH = out("a copy with no tools", "kubectl exec covers"); HELP = "covers: 3 pictures"
FORB = out("a closed door", "kubectl get secrets")

S1 = f"""Look at what a restart costs, before you use one.

A short reminder: a [cluster](#d38) is a group of servers that Kubernetes manages. A [Pod](#d39) is one copy of an app in it. The [log](#d04) is the text that a program writes about its own work.

The word "restart" has two meanings in Kubernetes, and they do not cost the same:

| What happens | What stays | What is lost |
|---|---|---|
| The program stops, and Kubernetes starts the container again in the same Pod | The log of the last run, the last state (a record of the stop), the events | Older runs |
| You delete the Pod, or you use `kubectl rollout restart` | The events of the old Pod, for about one hour | Its logs and its last state |

The first one keeps the traces. The second one, the one that people type, takes them away.

We tested it with `letters`, a small app that prints labels. One order had no address, and the program stopped. Kubernetes started the container again, and the reason was still there:

{T("$ kubectl logs LETTERS-POD --previous", PREV)}

Then we deleted the Pod, and asked the new one the same question:

{T("$ kubectl logs NEW-LETTERS-POD --previous", wrap(LOST))}

`LETTERS-POD` stands for the name of the Pod in your cluster. The names of Pods are different in each cluster, so this page writes them in this form.

The new Pod says `Running` and zero restarts. It looks better than the old one, but the order with no address is still there. So the program stops again one day."""

S2 = f"""Learn the way of a Pod, and you do not have to learn a list of status words.

Each copy goes through six stations, one after the other:

| Station | What must be true | Who knows it |
|---|---|---|
| 1. Server | A [node](#d38) has enough space | The cluster: events |
| 2. Image | The node has the [image](#d17), or can get it | The cluster: events |
| 3. Settings | Each [ConfigMap](#d42) and Secret is there | The cluster: events |
| 4. Start | The program starts, and it goes on | The program: log, last state |
| 5. Ready | The [readiness check](#d40) gets a yes | Both: events and log |
| 6. Call | The [Service](#d41) sends calls to it | Nobody writes it: look at the list |

From this table come the five questions:

1. State: at which station does the Pod stand? `kubectl get pods`
2. Events: what did the cluster try? `kubectl describe pod NAME`, and there the end
3. Log: what did the program say? `kubectl logs NAME`, with `--previous` for the run that stopped
4. Way: does a call reach the Pod? `kubectl get endpointslices`
5. Change: one thing, and then back to question one

Why this order? The first four only read, so they cannot make the fault worse. And each answer tells you which question is useful next. At station 2, for example, no program runs yet, so a look into the log is lost time.

You do not always need all five. When the events name the cause, go directly to the change.

The stations are a simple picture. Between them are smaller steps, for example the network of the Pod. One exception is important: a ConfigMap that you mount as a folder comes before the image. If it is missing, the word is `ContainerCreating`, and the events say `FailedMount`."""

S3 = f"""Start with the smallest case: one app, one wrong number. Then sort four apps in one look.

{T("$ kubectl get pods", GIFT)}

The end of the name and the column AGE are left out here. Read the other columns like this:

| Column | What it says |
|---|---|
| READY | How many containers of the Pod are ready, and how many belong to it |
| STATUS | How far the Pod came, or why it waits |
| RESTARTS | How many times a container of this Pod was started again |

`Pending` in this list means that no server has the Pod yet. So the events must know more. Read the end of `kubectl describe pod`:

```text
{wrap(FAILED)}
```

`0/1 nodes are available` means: the cluster has one server, and none fits. The important words are `Insufficient memory`: the server does not have the 500 gibibytes that the Pod asks for. This small app needs less than 50 mebibytes. The last part speaks about preemption: can Kubernetes take away less important Pods to make room? Here, this does not help.

In a cluster with more servers, you find one reason for each group of them. A reason with the word `taint` belongs to a server that is kept free for a purpose, for example the control plane.

Now four apps with four faults, after two minutes. The first three say `0/1`. Look for the station in the word of the column STATUS:

| App | STATUS | Station | Next question |
|---|---|---|---|
| catalog | `ImagePullBackOff` | 2: Image | Events |
| checkout | `CreateContainerConfigError` | 3: Config | Events |
| reports | `CrashLoopBackOff` | 4: Crash | Log |
| search | `Running`, and `1/1` | 6: Call | Way |

At a different moment, `reports` can show `OOMKilled`, the reason of its last stop. This is station 4 too, because a program must start before it can stop.

This took one command. You have no cause yet, but for each app you know where to look."""

S4 = f"""Read the events when no program runs yet. They are the only witness.

First, the image. The catalog asks for the version 3.1, and nobody built it. The event is long, and its important parts are the name and the reason:

```text
{wrap(PULL)}
```

The image has no server name in front, so the node asks Docker Hub, the public store. `docker.io/library/` is the full address that it uses. The answer has two reasons, because the store does not tell strangers which images exist:

| Cause | What you check |
|---|---|
| The name or the version is wrong | Compare the line `image:` letter by letter with the list of your store |
| The store is private | Does the Pod have a key for it (`imagePullSecrets`)? |

`ErrImagePull` is the moment of a failed try. `ImagePullBackOff` is the pause after it. [The pauses grow up to five minutes](https://kubernetes.io/docs/concepts/containers/images/#imagepullbackoff).

Second, the settings. Ask the checkout for its log first, and see why the order is useful:

{T("$ kubectl logs CHECKOUT-POD", wrap(WAITS))}

No container, no log. The event has the line of the story:

```text
{wrap(NOLIST)}
```

The next command shows which lists are there:

{T("$ kubectl get configmaps", LISTS)}

`kube-root-ca.crt` is a list that Kubernetes makes itself in each namespace. The other one is the renamed list. So change the name in `broken/checkout.yaml`:

```yaml broken/checkout.yaml:4
{chr(10).join(l[10:] if l.startswith("          ") else l for l in FILE("broken/checkout.yaml").split(chr(10))[AT("broken/checkout.yaml", "envFrom") - 1:AT("broken/checkout.yaml", "envFrom") + 2]).replace("checkout-config", "checkout-settings")}
```

Why did this fault wait for four days? We tested it with three copies. After the change of the name, all three went on, because a program reads such settings [only at its start](#d42). Then we emptied the servers one after the other, as in an update. All three copies started new, and all three stopped with `CreateContainerConfigError`. A `kubectl rollout restart` made one more copy with the same word."""

S5 = f"""Ask the program when it did start. And when it says nothing, ask how it ended.

The reports app has `CrashLoopBackOff`. This word is [a pause and not a cause](#d39). At other moments, the same line says `OOMKilled`, the reason of the last stop. So look two times. The events say `Pulled`, `Created` and `Started`, so stations 1 to 3 are good. Now the log of the run that stopped:

{T("$ kubectl logs REPORTS-POD --previous", RLOG)}

Leave `--previous` out if the answer is `unable to retrieve container logs`. Then the container is stopped at this moment, and its log is the last one.

A healthy run has one more line, `ready on port 8000`. Here, it does not come, and no error comes either. So read the part `Last State` in `kubectl describe pod`:

```text
{LAST}
```

The exit code tells you who ended the program:

| Exit code | Who ended it | Where you look next |
|---|---|---|
| 0 | The program itself, with no error | Why does it end? Or a check stopped it: read the events |
| 1 | The program itself, with an error | The last lines of the old log |
| 137 with `OOMKilled` | Linux, because of the [memory limit](#d43) | The limit and the highest use |
| 137 with `Error` | A stop at once from outside | The events: often a check, and a program that did not end in time |

One more case: the old log is empty. Then perhaps the program never started, because its name is not in the image. The events say `executable file not found`.

137 is 128 + 9, and 9 is the [signal](#d30) that ends a program at once. So it has no time for a last line.

Now the repair. The limit is 40 MiB, and you need a better number. Give the app far too much in the test cluster, and measure:

{T("$ kubectl exec deployment/reports -- python peak.py", PEAK)}

`peak.py` reads the file `memory.peak`, in which Linux keeps the highest use of a container since its start. We started the app five times. The number was 115 or {MI[0]} MiB.

We set the limit to 256 MiB, a little more than two times the measured value. With exactly the measured value, the next larger month stops the app again. With ten times the value, a fault in the program can use the memory of all other apps on the server. Two times is a first number, not a law. Measure again with real work."""

S6 = f"""Follow the call when each Pod looks healthy.

Both copies of the search app say `Running` and `1/1`. A call from the catalog fails:

{T("$ kubectl exec deployment/catalog -- python ask.py http://search", ASK)}

`kubectl exec` starts a command in a container that runs. `ask.py` is a small script of the lab that makes one call. Read the answer, because it tells you how far the call came:

| Answer | How far the call came |
|---|---|
| The name is not known | No Service has this name in this namespace |
| `Connection refused` | The name is good. No Pod is on the list, or no program listens on this port |
| `timed out` | Something swallows the call: an address that nobody has, or a [NetworkPolicy](#d41) |
| 500 or 503 | The program got the call. Read its log |

Then read the list of the Service:

{T("$ kubectl get endpointslices", ES)}

`<unset>` means that the list is empty. The list comes from one question, the selector of the Service. So compare two words:

| Where | Word |
|---|---|
| `broken/search-service.yaml`, `selector` | `app: search-api` |
| `broken/search.yaml`, `labels` of the Pod | `app: search` |

After the repair of the first one, the list has two addresses, and the call gets its answer:

{T("$ kubectl get endpointslices", ES2, "$ kubectl exec deployment/catalog -- python ask.py http://search", ASK2)}

Why did nothing report this fault? An empty list is allowed. A Service can be there before its first Pod.

After each repair, go back to question one, because a Pod shows only the first fault on its way. The next one waits behind it. The worked example below has such a Pod."""

S7 = f"""Three cases need one more tool: no shell in the container, a closed door, and a dead server.

The first case is a container with no shell. An image can have only the program in it, so that an attacker finds no tools. Then `kubectl exec` has nothing to start:

{T("$ kubectl exec covers -- sh", wrap(NOSH))}

`kubectl debug` puts a second container into the same Pod. All containers of a Pod share one network, so `localhost` leads to the app:

{T("$ kubectl debug covers -c helper --image=busybox:1.37 " + chr(92), "    --target=covers -- wget -qO- http://localhost:8000", "...", "$ kubectl logs covers -c helper", HELP)}

`-c` gives the helper a name, and its answer stands in its own log. With `-i`, the answer comes directly into your terminal. But when the command is very short, it can end before your terminal joins, and then you see nothing.

`--target` also shows the helper the processes of this container. The app does not restart. But you [cannot remove such a helper]({EPH}). It stays in the list of the Pod until the Pod goes.

The second case is a closed door. `Forbidden` is an answer about you and not about the app:

{T("$ kubectl get secrets", wrap(FORB))}

Read it as a sentence: the user `daniel`, the action `list`, the thing `secrets`, the namespace `default`. `kubectl auth can-i get secrets` answers yes or no before you try. The role `view` of our test also does not permit `kubectl get nodes`. A person on call needs this question, so ask for this right before the night of the alarm. When the same word stands in the log of an app, the app itself has no right to ask the cluster.

The third case is a dead server. When Pods of many apps fail in the same minute, look for the thing that they share. We stopped one of two servers and looked every ten seconds. The server had the word `NotReady` after {READY_GONE} seconds. The computer was busy: in [a calmer test](#d38), it took less than one minute. But its Pods still said `Running`, and only after {TERMINATING} seconds did they say `Terminating`, when Kubernetes made new ones on the other server.

The reason: the [kubelet](#d38) on each server reports the state of its Pods. A dead server sends no report, so you read the last one."""

S8 = f"""Decide first if you may act before you know the cause.

| Situation | First step | Reason |
|---|---|---|
| Customers wait, and a new version came just before | Save the traces, then `kubectl rollout undo` | The old version worked, so it is no guess |
| Customers wait, and nothing new came | The five questions | You have nothing to go back to |
| The program is stuck: it runs and does not answer | Save the log, then a restart | A new start frees it, and the log helps to repair it |
| The settings changed, and the copies still have the old ones | `kubectl rollout restart` | A program reads them at its start |
| A wrong name, image or limit is in the file | Correct the file | A restart reads the same file again |

Two commands save the traces:

```bash
kubectl get events --sort-by=.lastTimestamp > events.txt
kubectl logs POD-NAME --previous > log.txt
```

The cluster keeps events for [one hour]({K}reference/command-line-tools-reference/kube-apiserver/), if nobody changed this number. After two hours of restarts, the first events are gone. This is one more reason to look first.

Do this:

- Ask in the order state, events, log, way. Each answer tells you the next question.
- Change one thing, and look again.
- Write the time beside each step, for the next person.

Do not do this:

- Do not delete a Pod before you read its log and its last state.
- Do not change three things at one time. You cannot tell which one helped.
- Do not raise a limit without a measurement."""


def step(title, minutes, steps, expect, src, name="Terminal"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": name, "src": src}}


T1 = step("Lose a trace on purpose", 9,
    ["Open Docker Desktop, and open the folder `labs/bookshop-broken` in the terminal. If you have a cluster `bookshop` from before, delete it.",
     "Run the first three lines of the box. They make a cluster with one server, and an image for all apps of this lesson.",
     "Run the next three lines. The last one sends the bad order 1042, and the program stops.",
     "Run the next three lines. The first one waits ten seconds, because the container must start again first. Find the reason.",
     "Run the last three lines. They delete the Pod, wait for the new one, and ask again."],
    "The command with the order ends with an error, because its container stops. Then `RESTARTS` is 1, and the old log ends with `letters stops: order 1042 has no address`. After the delete, the answer is `previous terminated container ... not found`.",
    "kind create cluster --name bookshop --wait 90s\ndocker build -t bookshop:3.0 .\nkind load docker-image bookshop:3.0 --name bookshop\nkubectl apply -f letters.yaml\nkubectl rollout status deployment/letters\nkubectl exec deployment/letters -- python ask.py http://localhost:8000/print/1042\nsleep 10\nkubectl get pods\nkubectl logs deployment/letters --previous\nkubectl delete pod -l app=letters\nkubectl rollout status deployment/letters\nkubectl logs deployment/letters --previous")
T2 = step("Walk the way with a healthy app", 5,
    ["Run the first four lines of the box. They start the app new, and show what the cluster knows about it.",
     "Read only the end, below `Events`. Put each event at its station: `Scheduled`, `Pulled`, `Created`, `Started`.",
     "Run the line with `logs`. This is station 4, in the words of the program.",
     "Run the last line. It removes the app."],
    "Four events in this order. A `Warning` with `Readiness probe failed` is normal here: the first check came before the app was ready. For station 3, no event comes when all is good: `Created` says that the settings were there. The log has `letters 3.0 starts` and `ready on port 8000`.",
    "kubectl delete -f letters.yaml\nkubectl apply -f letters.yaml\nkubectl rollout status deployment/letters\nkubectl describe pod -l app=letters\nkubectl logs deployment/letters\nkubectl delete -f letters.yaml")
T3 = step("Find the first cause alone", 8,
    ["Run the box. Its second line waits five seconds, until the event is there.",
     "Which station is it? Which words in the event name the cause?",
     "Open `gift.yaml` in your editor, and change `500Gi` to `50Mi`. Save it. Run `kubectl apply -f gift.yaml`, and then `kubectl get pods` until you see `1/1`.",
     "Run `kubectl delete -f gift.yaml`."],
    "First `Pending` with `0/1`, and an event `FailedScheduling` with `Insufficient memory`. After your change, `Running` with `1/1`.",
    "kubectl apply -f gift.yaml\nsleep 5\nkubectl get pods\nkubectl describe pod -l app=gift")
T4 = step("Repair the image and the settings", 10,
    ["Run the first three lines of the box. The second one waits two minutes, because some faults show only after some tries. Write the station beside each app.",
     "Run the line about the catalog. Read its events. Then change the version in `broken/catalog.yaml` to `3.0`, and send this file with `kubectl apply -f broken/catalog.yaml`.",
     "Run the last three lines about the checkout. Compare the name in the event with the list of names.",
     "Correct the name in `broken/checkout.yaml`, send this file, and run `kubectl get pods` until both apps say `1/1`."],
    "At first, no app but `search` is ready. `reports` says `CrashLoopBackOff` or `OOMKilled`, because the word changes with the moment. After your two changes, `catalog` and `checkout` say `1/1` and `Running`. The reports app still fails.",
    "kubectl apply -f broken/\nsleep 120\nkubectl get pods\nkubectl describe pod -l app=catalog\nkubectl logs -l app=checkout\nkubectl describe pod -l app=checkout\nkubectl get configmaps")
T5 = step("Find a stop from outside, and measure", 9,
    ["Run the first two lines of the box. The log has no error, so read the reason and the exit code below `Last State`.",
     "Open `broken/reports.yaml`, and change both numbers from `40Mi` to `512Mi`. Send the file with `kubectl apply -f broken/reports.yaml`.",
     "Wait with `kubectl rollout status deployment/reports`, and measure: `kubectl exec deployment/reports -- python peak.py`.",
     "Set both numbers to `256Mi`, and send the file again."],
    f"`OOMKilled` and `137`. The highest use is about {max(MI)} MiB. At the end, the app is `1/1`, and its restarts stay at 0.",
    "kubectl logs deployment/reports\nkubectl describe pod -l app=reports")
T6 = step("Fill the empty list", 7,
    ["Run the first line of the box. The answer is an error, and all Pods are healthy.",
     "Run the next two lines. Which app has no address? Which label do its Pods have?",
     "Correct the label in `broken/search-service.yaml`, and send it with `kubectl apply -f broken/search-service.yaml`.",
     "Run the first two lines again."],
    "First `Connection refused` and `<unset>` at `search`. After your change, two addresses, and the answer `200 search: 2 books found`.",
    "kubectl exec deployment/catalog -- python ask.py http://search\nkubectl get endpointslices\nkubectl get pods --show-labels")
T7 = step("Look into a container with no shell", 8,
    ["Run the first four lines of the box. They make the small image and start it.",
     "Run the line with `exec`. It must fail.",
     "Run the next three lines. The cluster gets the tools from Docker Hub, so the box waits twenty seconds before it asks for the answer. If you see no answer, run the line with `logs` again.",
     "Run the last four lines. `--as=daniel` asks the question for a different user, and the file `daniel.yaml` gives this user only the right to look."],
    "`executable file not found`, then `covers: 3 pictures`. For Daniel, first `yes` and then `no`.",
    "docker build -t covers:1.0 -f Dockerfile.covers .\nkind load docker-image covers:1.0 --name bookshop\nkubectl apply -f covers.yaml\nkubectl wait --for=condition=Ready pod/covers --timeout=60s\nkubectl exec covers -- sh\nkubectl debug covers -c helper --image=busybox:1.37 --target=covers -- wget -qO- http://localhost:8000\nsleep 20\nkubectl logs covers -c helper\nkubectl delete pod covers\nkubectl apply -f daniel.yaml\nkubectl auth can-i get pods --as=daniel\nkubectl auth can-i get secrets --as=daniel")
T8 = step("Save the traces, then go back", 6,
    ["Run the first line of the box. It gives the catalog a version that does not exist, like a new version with a fault.",
     "Run the next two lines. After fifteen seconds, the new copy shows its fault. The old copy still works, because the new one is not ready.",
     "Run the next line. It saves the events in a file.",
     "Run the last four lines. They go back, wait, show the Pods and search the saved file for the cause.",
     "Then think of your own team: who types a restart first? Give this person your card with the five words."],
    "One new Pod with `ErrImagePull` or `ImagePullBackOff`, and the old one with `1/1`. After the `undo`, only the good one stays. The other one can still say `Terminating` for up to 30 seconds. The file still names `bookshop:9.9`.",
    "kubectl set image deployment/catalog catalog=bookshop:9.9\nsleep 15\nkubectl get pods -l app=catalog\nkubectl get events --sort-by=.lastTimestamp > events.txt\nkubectl rollout undo deployment/catalog\nkubectl rollout status deployment/catalog\nkubectl get pods -l app=catalog\ngrep 'bookshop:9.9' events.txt")

FILMED = "The film and the lesson diagram show this picture already. "
def ref(t, u): return {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Two hours with no plan", "steps": [1, 3], "still": "3.96", "body": S1, "try": T1, "no_figure": FILMED + "The two kinds of a restart are a table.",
     "q": "Why is a restart a bad first step?", "next": "What do you ask first, and why in this order?",
     "refs": [ref("Kubernetes: the life of a Pod", LIFE)]},
    {"h": "The way of a Pod, and five questions", "steps": [4, 8], "still": "7.96", "body": S2, "try": T2, "no_figure": FILMED + "The six stations are a table, because each one has the same properties.",
     "q": "What do you ask first, and why in this order?", "next": "How do you read the station from one line?",
     "refs": [ref("Kubernetes: debug Pods", K + "tasks/debug/debug-application/debug-pods/")]},
    {"h": "The state names the station", "steps": [9, 12], "still": "12.96", "body": S3, "try": T3, "no_figure": FILMED + "The words and their stations are a table.",
     "q": "How do you read the station from one line?", "next": "The program never started. Who can tell you why?",
     "refs": [ref("Kubernetes: the phases of a Pod", LIFE + "#pod-phase")]},
    {"h": "Events: the image and the settings", "steps": [13, 17], "still": "16.96", "body": S4, "try": T4, "no_figure": FILMED + "The two causes of a failed pull are a table.",
     "q": "The program never started. Who can tell you why?", "next": "And when it did start, and then stopped?",
     "refs": [ref("Kubernetes: ImagePullBackOff", IMG)]},
    {"h": "The log and the last state", "steps": [18, 20], "still": "19.96", "body": S5, "try": T5, "no_figure": FILMED + "The exit codes are a table.",
     "q": "The program started, and then it stopped. Who ended it?", "next": "What if all Pods are healthy, and still nobody gets an answer?",
     "refs": [ref("Kubernetes: memory for containers", K + "tasks/configure-pod-container/assign-memory-resource/")]},
    {"h": "The way to the app", "steps": [21, 24], "still": "22.96", "body": S6, "try": T6, "no_figure": FILMED + "The answers of a call are a table.",
     "q": "All Pods are healthy. Why does nobody get an answer?", "next": "And when you cannot look, or when the server is gone?",
     "refs": [ref("Kubernetes: debug Services", SVC)]},
    {"h": "No shell, a closed door, a dead server", "steps": [25, 27], "still": "27.96", "body": S7, "figure": F7, "try": T7,
     "q": "What do you do when the usual questions do not work?", "next": "When may you act before you know the cause?",
     "refs": [ref("Kubernetes: a debug container", DBG), ref("Kubernetes: check your rights", AUTH + "#checking-api-access"), ref("Kubernetes: nodes that do not answer", NODES)]},
    {"h": "When to go back first, dos and don\u2019ts", "steps": [28, 31], "still": "28.96", "body": S8, "try": T8, "no_figure": "The choice is a table, and two lists of rules have no relation to draw.",
     "q": "When may you act before you know the cause?", "next": "The update of the servers brought the fault of Saturday to light. How do you update a cluster while customers use it? [Update a cluster that is in use](#d78) shows it.",
     "refs": [ref("Kubernetes: roll back a Deployment", K + "concepts/workloads/controllers/deployment/#rolling-back-a-deployment")]},
]

ot = "both faults"
WORKED = [
    {"say": "A teammate sends a checkout with two faults: a wrong version of the image, and the old name of the list. Question one shows only one word. The other columns are left out here.",
     "code": "$ kubectl get pods\n" + table(out(ot, "kubectl get pods"), "AGE", "READY", "RESTARTS"), "lang": "text"},
    {"say": "Image: station 2. The events agree, and they say nothing about the list. The Pod did not come that far.",
     "code": wrap(event(out(ot, "kubectl describe pod"), "Failed", "to pull"), 64), "lang": "text"},
    {"say": "Correct only the version, and send the file. Then ask question one again. A new Pod comes, with a new word. The old one stays beside it until the new one is ready.",
     "code": "$ kubectl get pods\n" + table(out(ot, "kubectl get pods", 1), "AGE", "READY", "RESTARTS"), "lang": "text"},
    {"say": "Was the first repair wrong? No. The Pod came one station further, from the image to the settings. A person who does not know the way now takes the repair back, and then has the first fault again."},
    {"say": "Now the events name the list, as in the story. Correct the name, and the Pod goes through the last stations. Two faults, two changes, and after each change one look."}]

L = {
    "id": "d46", "format": 2, "title": "Find the fault in Kubernetes", "minutes": 80, "film": "d46-concept",
    "terminal": {"dir": "bookshop-broken", "branch": ""},
    "lead": "Nobody can pay in the bookshop. For two hours, Daniel starts things again, and nothing works better. The cause stands in one line that he never read.",
    "goal": "By the end, you can find the place of a fault with four questions, and repair it with one change.",
    "before": [
        {"id": "d41", "idea": "A Service finds its Pods by a label, and it keeps a list of their addresses."},
        {"id": "d42", "idea": "A ConfigMap is a list of settings, and a program reads it at its start."},
        {"id": "d43", "idea": "Linux stops a container that needs more than its memory limit."}],
    "warmup": {
        "q": "A Pod has the status `CreateContainerConfigError`. You want to know why. Which command can have the answer?",
        "options": ["`kubectl logs`, because the program writes its errors there", "`kubectl describe pod`, because the cluster writes its events there", "`kubectl logs --previous`, because the program stopped", "`kubectl rollout restart`, because a new Pod is clean"],
        "answer": 1,
        "why": "The container was never built, so no program ran and no log is there. Only the cluster knows what is missing, and it writes this into the events. The part \"Events: the image and the settings\" shows it."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the search with an emergency room. The doctor asks the same questions in the same order. Does the patient breathe? What happened? Where does it hurt? Is there a pulse in the foot?\n\nOnly then does the patient get one medicine, and a new look. A person who does not breathe cannot say where it hurts, and a container that never started has no log.\n\nThis picture stops at one place. A doctor cannot replace the patient. Kubernetes replaces a Pod in seconds, and the old Pod takes its log and its last state with it.",
    "in_your_world": "Read the last three fault reports of your team. What did the first person type: a question, or a change? In many teams it is a restart, because it helped one time. Then look at your tools. Can the person on call read events and logs in the live cluster? \n\nDo the logs go to [a store outside the Pod](#d54)? With such a store, a deleted Pod does not take its words with it.",
    "mistake": "The usual mistake is to open the log first, for each fault. It feels right, because the log is the place for errors. But at the stations 1 to 3, no program runs, so the log is empty. And after a stop for memory, the log ends in the middle with no error. People then say \"the log is clean\", and they start the app again.\n\nAsk for the state first. It costs one command, and it tells you if a log can have the answer.",
    "compare": {
        "title": "The same questions in other places",
        "head": ["Question", "Kubernetes", "Docker", "A Linux server"],
        "rows": [["State", "`kubectl get pods`", "`docker ps -a`", "`systemctl status`"],
                 ["Events", "`kubectl describe pod`", "`docker inspect`", "`journalctl -u`"],
                 ["Log", "`kubectl logs`", "`docker logs`", "`journalctl -u`"],
                 ["Way", "`kubectl get endpointslices`", "`docker port`", "`ss -ltn`"]],
        "note": "For one container on one server, the Docker column is enough. The order stays the same."},
    "worked": {"title": "Two faults, one behind the other", "steps": WORKED},
    "lab": {
        "title": "The fifth app, profile", "minutes": 20,
        "files": ["labs/bookshop-broken/task/profile.yaml"],
        "run": "kubectl apply -f task/profile.yaml",
        "steps": ["Use the cluster of the boxes. Run the command above, and look at the state for one minute. What is good, and what is not?",
                  "Ask the questions in their order, and write down each answer, also when it is \"nothing here\".",
                  "Which program ends the container: the app itself, Linux, or a different one? Prove it with one line.",
                  "Change one thing in the file, send it, and look for one more minute."],
        "hints": ["The app is ready, and `RESTARTS` still goes up. So station 5 was good, and the container was stopped later.",
                  "The old log has no error. The exit code is not 137 with `OOMKilled`. So ask who else can stop a container: read the events again, the lines with `Warning`.",
                  "Two checks stand in the file, `readinessProbe` and `livenessProbe`. Compare their ports with the last line of the log."],
        "done_when": "`kubectl get pods -l app=profile` shows `1/1`, and `RESTARTS` stays at 0 for one minute. You can name the line that proves the cause. At the end, remove the cluster: `kind delete cluster --name bookshop`."},
    "drill": {
        "title": "Write the card from memory", "minutes": 4,
        "prompt": "Close this page. Write the five words of the card, and beside the first four the command.\n\nThen write the next question for each of these states: `Pending`; `CrashLoopBackOff`; `Running` with `1/1`, but no answer. Compare with the answer.",
        "answer": {"lang": "md", "src": "1. State: `kubectl get pods`\n2. Events: `kubectl describe pod NAME`, the end\n3. Log: `kubectl logs NAME --previous`\n4. Way: `kubectl get endpointslices`\n5. Change: one, and then question 1 again\n\n- `Pending`: the events. No server has the Pod.\n- `CrashLoopBackOff`: the log of the last run, and then the last state.\n- `Running`, `1/1`, no answer: the way. Read the list of the Service."}},
    "recap": ["A new copy goes through six stations: server, image, settings, start, ready, call.",
              "The word in the state names the station, so ask the state first.",
              "Before the program starts, only the events know the reason. After it, the log and the last state.",
              "When all Pods are ready and nobody answers, read the list of the Service.",
              "Change one thing, and look again. A second fault can wait at a later station.",
              "A deleted Pod takes its log with it. Save the traces before you go back or restart."],
    "quiz": [
        {"q": "A Pod says `Running`, `0/1`, with no restarts. Which sentence is true?",
         "options": ["The program runs, but it does not pass its readiness check", "The image is missing", "The Pod has no server", "The Service has the wrong label"],
         "answer": 0, "why": "The program started, so stations 1 to 4 are good. Zero of one ready is station 5. The events name the check that fails, and the log often says why."},
        {"q": "You repair a wrong image. The status changes from `ImagePullBackOff` to `CreateContainerConfigError`. What do you do?",
         "options": ["Take the change back, because it made a new fault", "Restart the Deployment", "Read the events, because the Pod is one station further", "Raise the memory limit"],
         "answer": 2, "why": "A Pod shows only the first fault on its way. The image is good now, and the settings are the next station."},
        {"q": "The old log of an app ends in the middle of its work, with no error. `Last State` says `OOMKilled`, exit code 137. Why is there no error?",
         "options": ["The app writes no errors", "Linux stopped it at once, so it had no time to write", "The log was deleted", "The log stands in the Service"],
         "answer": 1, "why": "137 is 128 + 9. Signal 9 ends a program at once. So the last state has the reason, and the log cannot have it."},
        {"q": "At 14:00, a new version goes live. At 14:03, customers cannot pay. What is the best first step?",
         "options": ["Read the code of the new version", "Delete all Pods", "Ask all questions until you know the cause", "Save the events and the log, and then undo the rollout"],
         "answer": 3, "why": "The old version worked at 13:59, so the way back is no guess, and customers wait. The saved traces let you find the cause later."},
        {"q": "The readiness check of one of three copies fails. What happens to the calls of the customers?", "from": "d43",
         "options": ["They go to the other two copies", "One of three calls fails", "The copy starts again", "The Service stops all calls"],
         "answer": 0, "why": "A copy that is not ready gets no calls. Its container does not restart: only the liveness check does this."}],
    "terms": [
        {"term": "Status of a Pod", "plain": "The word in the column STATUS. It says how far the Pod came, or why it waits."},
        {"term": "ImagePullBackOff", "plain": "The node did not get the image, and it waits before the next try."},
        {"term": "CreateContainerConfigError", "plain": "The node cannot build the container, because a ConfigMap, a Secret or a key is missing."},
        {"term": "Last state", "plain": "The record of the last stop of a container: the reason, the exit code and the times."},
        {"term": "Debug container", "plain": "A helper container with tools that you put into a Pod while its app goes on."},
        {"term": "Forbidden", "plain": "The answer of the cluster when the user has no right for an action. The app is not the cause."},
        {"term": "NotReady (node)", "plain": "The state of a server that sends no reports, or that says that it cannot run Pods."}],
    "commands": [
        {"cmd": "kubectl get pods", "what": "Question 1: the state. With `-o wide`, also the server of each Pod."},
        {"cmd": "kubectl describe pod NAME", "what": "Question 2: the events, at the end. It also has the last state."},
        {"cmd": "kubectl get events --sort-by=.lastTimestamp", "what": "All events of the namespace, the newest ones last."},
        {"cmd": "kubectl logs NAME --previous", "what": "Question 3: the log of the run that stopped."},
        {"cmd": "kubectl get endpointslices", "what": "Question 4: the lists of the Services."},
        {"cmd": "kubectl get pods --show-labels", "what": "The labels of the Pods, to compare with the selector."},
        {"cmd": "kubectl debug NAME -c helper --image=busybox:1.37 --target=CONTAINER -- COMMAND", "what": "Start a command beside a container that has no tools. Its answer is in `kubectl logs NAME -c helper`."},
        {"cmd": "kubectl auth can-i get secrets", "what": "Ask if you have a right, before you try."},
        {"cmd": "kubectl get nodes", "what": "The state of the servers. Begin here when many Pods fail together."},
        {"cmd": "kubectl rollout undo deployment/NAME", "what": "Go back to the version before."}],
    "explain_back": {
        "prompt": "A teammate says: \"The Pod had an error, so I deleted it. Now it is `Running`, and the problem is solved.\" What do you answer? Explain it with the app that prints labels.",
        "answer": "The Pod runs, but you do not know why the old one stopped. The app that prints labels stopped because one order had no address. This stood in the last line of its old log. When you delete the Pod, this log and its last state go away. The new Pod is healthy, but the bad order is still there, and the app stops again when it comes to it. So next time, first read the state, the events and the log with `--previous`. It takes a minute. Then repair the cause. If you must restart, save the log first."},
    "interview": [
        {"q": "A service does not answer in Kubernetes. How do you find the cause?",
         "a": "I follow the way of a Pod. First the state with `kubectl get pods`, because the status shows how far the Pod came. If no container started, I read the events: the scheduler, the image, a missing ConfigMap. If the container started and stopped, I read the log with `--previous` and the last state with its exit code. If all Pods are ready, I check the EndpointSlice of the Service and compare the selector with the labels, then `targetPort` and network policies.\n\nI change one thing and look again. If a new version came just before, and customers wait, I save the events and the log and roll back first."},
        {"q": "What does exit code 137 tell you?",
         "a": "It is 128 + 9, so signal 9 ended the process. With the reason `OOMKilled`, the container went over its memory limit. Then I measure the real peak and look at how the memory grows. If it grows for ever, it is a leak, and a larger limit only gives time.\n\nWithout `OOMKilled`, somebody else sent the signal. Often a liveness check failed, and the process did not end in its grace period. The events show this."},
        {"q": "`kubectl get pods` shows all Pods as `Running`, but a third of the requests fail. What do you think of?",
         "a": f"First the READY column, because `Running` only says that the process started. Then `kubectl get nodes`: when a node dies, its Pods can keep the status `Running` for about five minutes, because its kubelet no longer reports. Then I look at the EndpointSlice: is a wrong Pod on the list, for example one with the same label from a different app? After that, the log of each copy, to see if only one of them gives errors."},
        {"q": "How do you debug a container that has no shell?",
         "a": "With an ephemeral container: `kubectl debug`, an image with tools, and `--target` for the process namespace. It shares the network of the Pod, so I can call the app on localhost. The app does not restart. If the container stops at its start, I make a copy of the Pod with `--copy-to` and change its command or image there."}],
    "deeper": {"minutes": 6, "body": "@@DEEPER@@"},
    "sources": [
        {"title": "Kubernetes: debug running Pods", "url": DBG},
        {"title": "Kubernetes: debug Services", "url": SVC},
        {"title": "Kubernetes: images and ImagePullBackOff", "url": IMG},
        {"title": "Kubernetes: nodes and their reports", "url": NODES},
        {"title": "Kubernetes: check your rights", "url": AUTH}],
}
from d46_values import MISSING
DEEPER = """Can a cluster find the fault of Saturday before the customers do? We tested it. The list got its new name, and three copies still ran. Then we emptied the two servers one after the other, two times.

| | With no budget | With a budget of two |
|---|---|---|
| First server | Its copies go, and the new ones wait at station 3 | One copy goes. The second one must stay |
| Second server | The last good copy goes | One waiting copy goes. The good one must stay |
| The update | Goes through with no error | Stops with an error after 40 seconds |
| A payment after it | Refused | Paid |

A [disruption budget](#d43) says how many copies must stay ready. In the test, it said two. The first new copy did not get ready, because it did not find its list. So the budget did not permit the next step:

```text
error when evicting pods/"checkout-..." (will retry after 5s):
  Cannot evict pod as it would violate the pod's disruption budget.
```

The fault was still there. But it was loud, it came on the desk of the person who made the update, and two copies still took money. `kubectl drain` had a limit of 40 seconds in our test (`--timeout=40s`). Without this limit, it tries again and again.

There is a second way: make the fault loud on Tuesday. With `kubectl rollout restart` directly after the change of the name, one new copy waits at station 3, and the three old ones go on. A new copy proves that all its settings are there. The old copies cannot prove this."""
L["deeper"]["body"] = DEEPER
try: L["stage"] = json.loads((ROOT / "content/stage/d46.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
if __name__ == "__main__":
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (1, 6, 8): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-broken"
    t = json.dumps(L, indent=1, ensure_ascii=False)
    out_ = ROOT / "content/lessons/d46.json"
    out_.write_text(t + "\n")
    print("wrote", out_.relative_to(ROOT), f"NUMBERS MISSING {t.count(chr(64) * 2)} {MISSING}" if "@@" in t else "")
