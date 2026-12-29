"""Lesson d39, "Your first Pod", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d39.py

Each number comes from a run on the test Mac (Apple silicon, macOS 27, Docker 29.5.3, kind 0.33.0, Kubernetes 1.37.0, kubectl 1.34.1).
The scripts and the logs: brief/runs/d39/. The film: videos/story/d39. The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d39_fig import F5, F7
K = "https://kubernetes.io/docs/"
LAB = ROOT.parent / "labs/bookshop-reader"
WRONG, HELP = (LAB / "reader-wrong.yaml").read_text().rstrip(), (LAB / "reader-helpers.yaml").read_text().rstrip()

S1 = """Make a small cluster on your laptop first, and put the reader app into it. Then you can break the Pod as often as you want.

The film uses the test cluster of the bookshop. You use kind, the tool that makes a cluster in Docker. The lesson [Why Kubernetes](#d38) explains the cluster, the node and the kubelet.

The app is one small file in Python, and three facts about it are enough:

- It waits 5 seconds, as an app with a slow start does.
- Then it reads the setting `LIBRARY_HOST`. When this setting is not there, it stops with exit code 1.
- When the setting is there, it shows one page on port 8000. It does not call a real library.

An image that you build is in Docker, but not in the cluster. `kind load` copies it into the node. Without this step, the Pod shows `ErrImagePull`, because the node looks for the image on Docker Hub.

A Pod is the smallest thing that Kubernetes starts. It holds one container, or some that belong together. They share this:

| The containers of one Pod | What it means for you |
|---|---|
| Have one IP address | They find each other at `localhost`. Two of them cannot use the same port |
| Can share a volume | A file that one container writes there, the other one can read |
| Stand on one node | You cannot put them on two nodes |
| Have files of their own | Without a volume, no container sees the files of a different one |"""

S2 = """Let kubectl write the first version of the file, and then change it. `--dry-run=client -o yaml` prints the object and does not make it:

```text
$ kubectl run reader \\
    --image=reader:1.0 --labels=app=reader \\
    --dry-run=client -o yaml
apiVersion: v1
kind: Pod
metadata:
  labels:
    app: reader
  name: reader
spec:
  containers:
  - image: reader:1.0
    name: reader
    resources: {}
  dnsPolicy: ClusterFirst
  restartPolicy: Always
status: {}
```

You can delete the last three lines and `resources`, because Kubernetes sets the same values. This is the file of the story, with the setting that Sam added:

```yaml reader-wrong.yaml:12
""" + WRONG + """
```

Four things about YAML stop most beginners:

- Use spaces to indent, never tabs.
- A line with `- ` begins an item of a list. `containers` is a list, also with one container.
- The value of a setting must be text. `value: 8000` is refused, and `value: "8000"` is correct.
- The order of the lines in one block is free. `name` can stand before or after `image`.

The file has 13 lines. The stored Pod had more than 140 lines in our run, because Kubernetes adds its own values and the `status`. So do not copy a stored Pod into Git. Keep your short file.

You do not have to know the fields. `kubectl explain` prints the text for each one, from your own cluster."""

S3 = """Give each Pod the label `app`. Then you find it with a question, not with its name.

A label is a pair of a key and a value. These questions work with `kubectl get pods`:

| You write | You get |
|---|---|
| `-l app=reader` | The Pods with this label |
| `-l 'app=reader,stage!=test'` | The reader, but not the Pods for a test |
| `-l 'app in (reader,shop)'` | The Pods of the two apps |
| `--show-labels` | All Pods, with their labels in the last column |

You can add a label to a Pod that runs: `kubectl label pod reader stage=test`. An annotation looks like a label, but it is only a note for people and tools. You cannot ask for it with `-l`.

A namespace is a folder for names. A new cluster has four of them:

- `default`: your objects go there when you name no other one.
- `kube-system`: the parts of Kubernetes itself.
- `kube-public` and `kube-node-lease`: Kubernetes uses them. Do not put your objects there.

kind adds one more for its storage, `local-path-storage`. Two rules prevent bad surprises:

1. A namespace separates names, not the network. A Pod in `test` can reach a Pod in `default`, if no network policy stops it.
2. When you delete a namespace, all objects in it go too. Kubernetes does not ask.

The cluster has a name too. A file on your laptop, `~/.kube/config`, has the address of each cluster that you use. One pair of a cluster and a user is a context. Each command of `kubectl` goes to the current context, so look at it before you delete something: `kubectl config current-context`."""

S4 = """`created` means that the form of the file is correct. It does not mean that the content is correct.

The first error of Sam was one wrong word, `imgae`:

```text
$ kubectl apply -f typo.yaml
Error from server (BadRequest): error when creating "typo.yaml": Pod in
version "v1" cannot be handled as a Pod: strict decoding error: unknown
field "spec.containers[0].imgae"
```

Read such a message from the end. It names the wrong field and its place. Nothing was stored.

The second error, `LIBRARY_HOTS`, got the answer `created`. We also tried `kubectl apply --dry-run=server`, which lets the API server check the file and stores nothing. It found no fault. Each kind of error has a different place where you see it first:

| The error | Who finds it | What you see |
|---|---|---|
| A wrong field, or `value: 8000` | The API server | An error. Nothing is stored |
| More CPU than a node has | The scheduler | `created`, then `Pending` |
| An image that is not there | The kubelet | `created`, then `ErrImagePull` |
| A wrong name of a setting | Only the app | `created`, `Running`, then `Error` |

The lower the line, the later you see the error. So the app must help you: it must check its settings at the start, and it must name the one that is not there. The reader does this with these lines:

```python reader.py:3
host = os.environ.get("LIBRARY_HOST")
if not host:
    sys.exit("reader stops: LIBRARY_HOST is not set")
```

An app that takes an empty address and continues is worse. It stays `Running`, and each customer gets an error."""

S5 = """Look two times: directly after the start, and again after one minute. This is what `kubectl get pods -w` printed in our run, without the lines that came two times:

```text
$ kubectl get pods -w
NAME     READY   STATUS              RESTARTS      AGE
reader   0/1     Pending             0             0s
reader   0/1     ContainerCreating   0             1s
reader   1/1     Running             0             3s
reader   0/1     Error               0             10s
reader   1/1     Running             1 (1s ago)    10s
reader   0/1     Error               1 (8s ago)    17s
reader   0/1     CrashLoopBackOff    1 (15s ago)   31s
reader   1/1     Running             2 (16s ago)   32s
```

In a pause, the list shows `Error` first and `CrashLoopBackOff` later. The two words mean the same here: the app stopped, and the kubelet waits.

`STATUS` is a word that kubectl makes for you. The stored value is the phase, and it has only five values: `Pending`, `Running`, `Succeeded`, `Failed` and `Unknown`. In the pause, the phase of our Pod was still `Running`.

| STATUS | Phase | Where to look |
|---|---|---|
| `Pending` | `Pending` | Events: no node has enough space |
| `ImagePullBackOff` | `Pending` | Events: the name of the image, or the access to it |
| `Error`, `CrashLoopBackOff` | `Running` | The log of the run before |
| `Completed` | `Succeeded` | Nothing. The job is complete |

The field `restartPolicy` says when the kubelet starts a container again. `Always` is the normal value, for an app that must always run. `OnFailure` and `Never` are for jobs that end.

The first new start comes at once. Then the pause starts at 10 seconds and doubles, up to 300. When a container runs for 10 minutes with no fault, the pause starts at 10 seconds again. An administrator can set a lower maximum for a node."""

S6 = """Ask three questions in this order, and do not change anything before the third answer:

1. What is the state? `kubectl get pods`
2. What did Kubernetes do? `kubectl describe pod reader`
3. What did the app say? `kubectl logs reader --previous`

The end of `describe` has the events. After eight minutes, our Pod had these (the other lines and the last column are cut):

```text
$ kubectl describe pod reader
Type     Reason     Age                  From
Normal   Scheduled  8m2s                 default-scheduler
Normal   Pulled     108s (x7 over 8m)    kubelet
Normal   Created    108s (x7 over 8m)    kubelet
Normal   Started    108s (x7 over 7m59s) kubelet
Warning  BackOff    16s (x9 over 7m45s)  kubelet
```

`x7` means seven times: the first start and six new ones. The part `Last State` in the same output has the exit code of the last run, here 1.

Each start has a new log. We asked with both commands every two seconds, and the reason was here:

| The state now | `kubectl logs reader` | With `--previous` |
|---|---|---|
| `Running` | Only the new run | The reason |
| `CrashLoopBackOff` | The reason | The reason |
| `Error` | The reason | Most times: `unable to retrieve container logs` |

So begin with `--previous`, and leave it out when you see this message.

After the repair of the file, `kubectl apply` said no:

```text
$ kubectl apply -f reader.yaml
The Pod "reader" is invalid: spec: Forbidden: pod updates may not change
fields other than `spec.containers[*].image`, ...
```

You can change the image of a Pod, its labels and a small number of other fields. `kubectl explain` tells you more: under `env` you read "Cannot be updated." So replace the Pod: `kubectl replace --force -f reader.yaml`. The command deletes the Pod first, so the app is away until the new Pod runs. The new Pod had the count of restarts at 0.

`kubectl port-forward pod/reader 8000:8000` opens a way to the page. It connects your laptop to this one Pod, and it ends with the Pod or with Ctrl+C."""

S7 = """Put a second container into a Pod only when it must share files, the address or the node with the app. This file has two such helpers:

```yaml reader-helpers.yaml:23
""" + HELP + """
```

Both helpers stand under `initContainers`. One line makes the difference: `restartPolicy: Always` makes a sidecar from an init container.

| | Init container | Sidecar |
|---|---|---|
| Its job | Prepare something | Help during the full life of the app |
| The next container starts | When this one ended with code 0 | When this one started |
| It counts in `READY` | No | Yes, so you see `2/2` |
| When you delete the Pod | It ended long ago | It stops after the app |

When an init container fails, the app does not start. In our test, the list showed `Init:Error` with 2 restarts after 26 seconds, and `0/2`.

With more than one container, name the one that you mean: `-c visits`. Without it, `kubectl logs` takes the first normal container and says so.

The two volumes have the type `emptyDir`: an empty folder that comes with the Pod and goes with it. Do not store orders there. The lesson [Where the data of a container lives](#d20) explains volumes that stay."""

S8 = """For customers, write a Deployment. For a test, a Pod is enough. For one container on your laptop, `docker run` is enough.

We deleted the reader and looked again after 10 seconds: `No resources found in default namespace.` The kubelet starts a container again only in a Pod that exists. No controller knew this Pod, so nobody made a new one.

Your work with Pods is not lost when you change to a Deployment. Its file has a part with the name `template`, and this part has the same `metadata` and `spec` as your Pod. The lesson [New versions with a Deployment](#d40) begins there.

Do this:

- Look at a new Pod again after one minute. The reader looked good for 5 seconds.
- Read the events and then the log of the run before.
- Give the image a fixed version, such as `reader:1.0`.
- Use `kubectl apply` with a file from Git, not `kubectl run`. Then a teammate can review it.

Do not do this:

- Do not delete a Pod before you save its log. The log goes with the Pod: `kubectl logs reader --previous > crash.txt`.
- Do not use the tag `latest`. Then the kubelet asks the registry at each start, and it can get a different image each time.
- Do not put a password into `value`. Each person who can read the Pod sees it. The lesson [Settings: ConfigMap and Secret](#d42) shows a better place.
- Do not delete anything before `kubectl config current-context` shows the correct cluster."""


def step(title, minutes, steps, expect, src, name="Terminal"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": name, "src": src}}


T1 = step("Make the cluster and start the reader", 8,
    ["Open Docker Desktop, and open the folder `labs/bookshop-reader` in the terminal.",
     "Run the first three lines of the box. They make the cluster `bookshop`, wait until its node is ready, build the image, and copy it into the node.",
     "Run the next two lines. The first one starts the Pod with the correct file. The second one waits until the Pod is ready, for 60 seconds at most.",
     "Run the last line. It shows the Pod with its address and its node."],
    "One line: `reader`, `1/1`, `Running`, `0`. The column `IP` has the address of the Pod, for example `10.244.0.2`, and `NODE` shows `bookshop-control-plane`. If the line with `kubectl wait` ends with `timed out`, run it one more time. The first line needs more time when Docker must get the image of the node.",
    "kind create cluster --name bookshop --wait 90s\ndocker build -t reader:1.0 .\nkind load docker-image reader:1.0 --name bookshop\nkubectl apply -f reader.yaml\nkubectl wait --for=condition=Ready pod/reader --timeout=60s\nkubectl get pods -o wide")
T2 = step("Write a file with kubectl", 5,
    ["Run the first line of the box. It writes a draft into `draft.yaml`. Open this file, and find the four parts.",
     "Run the second line. It prints the text for the field `env`.",
     "Run the third line. It counts the lines of the stored Pod.",
     "Run the last line. It prints two values from the status."],
    "The draft begins with `apiVersion: v1`. The stored Pod has more than 100 lines. The last line prints `Running` and an address.",
    "kubectl run reader --image=reader:1.0 --labels=app=reader --dry-run=client -o yaml > draft.yaml\nkubectl explain pod.spec.containers.env\nkubectl get pod reader -o yaml | wc -l\nkubectl get pod reader -o jsonpath='{.status.phase} {.status.podIP}'")
T3 = step("The same name two times", 5,
    ["Run the first two lines of the box. They make the namespace `test` and a second Pod `reader` in it.",
     "Run the third line, and count the Pods in the list.",
     "Run the fourth line, and count again.",
     "Run the last line. It removes the namespace with its Pod. `--context` names your practice cluster, so this line can never delete a namespace `test` in a different one."],
    "The third line shows one Pod. The fourth line shows two Pods with the name `reader`: one in `default`, one in `test`.",
    "kubectl create namespace test\nkubectl apply -n test -f reader.yaml\nkubectl get pods\nkubectl get pods -A -l app=reader\nkubectl delete namespace test --context kind-bookshop")
T4 = step("One error that is refused, one that is not", 5,
    ["Run the first line of the box. It removes the good Pod.",
     "Run the second line. It writes a file with the wrong field `imgae`.",
     "Run the third line, and find the wrong field in the message.",
     "Run the last line. It lets the API server check the file with the wrong setting."],
    "The third line prints `unknown field \"spec.containers[0].imgae\"`. The last line prints `pod/reader created (server dry run)`, so the API server finds no fault.",
    "kubectl delete pod reader\nsed 's/image:/imgae:/' reader.yaml > typo.yaml\nkubectl apply -f typo.yaml\nkubectl apply --dry-run=server -f reader-wrong.yaml")
T5 = step("Watch the pauses grow", 4,
    ["Run the first two lines of the box. The second one shows each change. The option `--request-timeout=80s` ends it after 80 seconds.",
     "In this time, look for `CrashLoopBackOff`. It comes two times in about one minute.",
     "Run the last line, when the prompt is back."],
    "`Running` and `Error` change places, and the number of restarts grows. The last line prints the phase: `Running`.",
    "kubectl apply -f reader-wrong.yaml\nkubectl get pods -w --request-timeout=80s\nkubectl get pod reader -o jsonpath='{.status.phase}'")
T6 = step("Find the cause and replace the Pod", 8,
    ["Run the first three lines of the box. Read the events, and then the two logs: the run before, and the newest run.",
     "Which log has the reason? The table above shows that this changes with the state of the Pod.",
     "Run the next line. It sends the correct file, and Kubernetes refuses the change.",
     "Run the line with `kubectl replace`. It replaces the Pod.",
     "Run the next two lines. `sleep 10` waits ten seconds, because an app with a wrong setting stops only after five. The state must still be good now.",
     "Run the last line, and open `localhost:8000` in the browser. Stop the command with Ctrl+C."],
    "One of the two logs ends with `reader stops: LIBRARY_HOST is not set`. The line with `kubectl apply` prints `Forbidden`. After the replacement you see `Running` and `0` restarts, and the browser shows \"Chapter one\".",
    "kubectl describe pod reader\nkubectl logs reader --previous\nkubectl logs reader\nkubectl apply -f reader.yaml\nkubectl replace --force -f reader.yaml\nsleep 10\nkubectl get pods\nkubectl port-forward pod/reader 8000:8000")
T7 = step("Two helpers in one Pod", 7,
    ["Run the first two lines of the box. The second one shows each change for 20 seconds. At the end you see `2/2`.",
     "Run the next two lines. The sign `&` starts the way to the Pod behind the other commands, and `sleep 2` gives it two seconds.",
     "Run the line with `curl`. It asks for the page.",
     "Run the next two lines. After two seconds, they show what the sidecar prints.",
     "Run the last two lines. `kill %%` ends the command behind the others, and then the Pod goes away."],
    "The state goes from `Init:0/2` to `Init:1/2`, `PodInitializing` and `Running`. The page is `Chapter one, second print`, the text from the init container. The log of the sidecar has one line for each visit: `visit /`.",
    "kubectl apply -f reader-helpers.yaml\nkubectl get pods -w --request-timeout=20s\nkubectl port-forward pod/reader-helpers 8001:8000 > /dev/null &\nsleep 2\ncurl localhost:8001\nsleep 2\nkubectl logs reader-helpers -c visits\nkill %%\nkubectl delete pod reader-helpers")
T8 = step("Delete a Pod that stands alone", 2,
    ["Run the first line of the box. Read the name of the cluster before you continue.",
     "Run the next two lines.",
     "Run the last two lines. `sleep 60` waits one minute, and then you see the list again."],
    "First `kind-bookshop`. After the delete, the list stays empty: `No resources found in default namespace.`",
    "kubectl config current-context\nkubectl delete pod reader\nkubectl get pods\nsleep 60\nkubectl get pods")

FILM = "The film and the lesson diagram show this picture already. "
SECTIONS = [
    {"h": "A Pod on your own cluster", "steps": [1, 4], "still": "4.96", "body": S1, "try": T1, "no_figure": FILM + "The part adds the commands and a table.",
     "q": "The app starts again and again. Where can you try this without customers?", "next": "How does a Pod look in a file?",
     "refs": [{"title": "Kubernetes: Pods", "url": K + "concepts/workloads/pods/", "kind": "docs"}, {"title": "kind: load an image into the cluster", "url": "https://kind.sigs.k8s.io/docs/user/quick-start/", "kind": "docs"}]},
    {"h": "The file of a Pod", "steps": [5, 7], "still": "6.96", "body": S2, "try": T2, "no_figure": FILM + "Here is the complete file.",
     "q": "How does a Pod look in a file?", "next": "How do you find this Pod among many others?",
     "refs": [{"title": "Kubernetes: objects, spec and status", "url": K + "concepts/overview/working-with-objects/", "kind": "docs"}]},
    {"h": "Labels and namespaces", "steps": [8, 9], "still": "9.96", "body": S3, "try": T3, "no_figure": "Questions and their answers are a table.",
     "q": "How do you find this Pod among many others?", "next": "Which errors in the file does Kubernetes find for you?",
     "refs": [{"title": "Kubernetes: labels and selectors", "url": K + "concepts/overview/working-with-objects/labels/", "kind": "docs"}, {"title": "Kubernetes: namespaces", "url": K + "concepts/overview/working-with-objects/namespaces/", "kind": "docs"}]},
    {"h": "What Kubernetes checks", "steps": [10, 11], "still": "11.96", "body": S4, "try": T4, "no_figure": "Four errors with the same properties are a table.",
     "q": "Which errors in the file does Kubernetes find for you?", "next": "What do you see when the app stops by itself?",
     "refs": [{"title": "Kubernetes: the check of the fields", "url": K + "concepts/overview/working-with-objects/#server-side-field-validation", "kind": "docs"}]},
    {"h": "The life of a Pod", "steps": [12, 14], "still": "14.96", "body": S5, "figure": F5, "try": T5,
     "q": "What do you see when the app stops by itself?", "next": "Where is the reason for the stop?",
     "refs": [{"title": "Kubernetes: the life of a Pod", "url": K + "concepts/workloads/pods/pod-lifecycle/", "kind": "docs"}]},
    {"h": "Find the cause, replace the Pod", "steps": [15, 18], "still": "16.96", "body": S6, "try": T6, "no_figure": FILM + "The part adds the exact outputs.",
     "q": "Where is the reason for the stop?", "next": "When does a Pod have more than one container?",
     "refs": [{"title": "Kubernetes: what you can change in a Pod", "url": K + "concepts/workloads/pods/#pod-update-and-replacement", "kind": "docs"}, {"title": "Kubernetes: port forwarding", "url": K + "tasks/access-application-cluster/port-forward-access-application-cluster/", "kind": "docs"}]},
    {"h": "Helpers in a Pod", "steps": [19, 20], "still": "20.96", "body": S7, "figure": F7, "try": T7,
     "q": "When does a Pod have more than one container?", "next": "When is a Pod alone enough?",
     "refs": [{"title": "Kubernetes: init containers", "url": K + "concepts/workloads/pods/init-containers/", "kind": "docs"}, {"title": "Kubernetes: sidecar containers", "url": K + "concepts/workloads/pods/sidecar-containers/", "kind": "docs"}]},
    {"h": "When you need it, dos and don\u2019ts", "steps": [21, 24], "still": "23.96", "body": S8, "try": T8, "no_figure": "Two lists of rules have no relation to draw.",
     "q": "When is a Pod alone enough?", "next": "A Pod that stands alone is lost when somebody deletes it. Who makes a new one, and how does version 2 get to the customers? The lesson [New versions with a Deployment](#d40) shows it.",
     "refs": [{"title": "Kubernetes: images and the pull policy", "url": K + "concepts/containers/images/", "kind": "docs"}]},
]

L = {
    "id": "d39", "format": 2, "title": "Your first Pod", "minutes": 90, "film": "d39-concept",
    "terminal": {"dir": "bookshop-reader", "branch": ""},
    "lead": "Felix opens his e-book, and the page does not load. The new reader app of the bookshop starts, runs for five seconds and stops, again and again. Sam, the engineer, looked at it one time, and the list said `Running`.",
    "goal": "By the end, you can write a Pod as a file, read its state, find the cause of a crash, and replace the Pod.",
    "before": [
        {"id": "d38", "idea": "A cluster has nodes. On each node, a kubelet starts the containers of its Pods."},
        {"id": "d18", "idea": "An image has a name and a tag, for example `reader:1.0`."},
        {"id": "d15", "idea": "A program ends with an exit code: 0 for success, and a different number for a fault."}],
    "warmup": {
        "q": "`kubectl get pods` shows the state `CrashLoopBackOff` for a Pod. What does Kubernetes do at this moment?",
        "options": ["It moves the Pod to a different node", "It waits before it starts the container again", "It deletes the Pod and makes a new one", "It gets the image again"],
        "answer": 1,
        "why": "The app stopped more than one time, so the kubelet waits before the next start. The pause grows from 10 seconds to 5 minutes. The part \"The life of a Pod\" shows the measured pauses."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares a Pod with a tent on a camping site: one place number and one lamp for all people in it. This picture stops at one place. People see all things in their tent, but a container sees the files of a different container only in a shared volume.",
    "in_your_world": "You meet `CrashLoopBackOff` most often directly after a deploy. The pipeline is green, because `kubectl apply` was correct, and the app stops because a setting is not there. So a good pipeline waits until the app is ready, and only then is it green. The lesson [New versions with a Deployment](#d40) shows the command for it.",
    "mistake": "The usual mistake is to delete the Pod at once, in the hope that a new start helps. The log with the reason goes with the Pod. First read `kubectl logs reader --previous`, and then change the file.",
    "compare": {
        "title": "docker run, a Pod or a Deployment?",
        "head": ["Question", "docker run", "A Pod", "A Deployment"],
        "rows": [["Where does it run?", "On this computer", "On one node of the cluster", "On the nodes of the cluster"],
                 ["The app stops", "Docker starts it again only with a restart rule", "The kubelet starts it again", "The kubelet starts it again"],
                 ["The Pod or the container is deleted", "It is gone", "It is gone", "A controller makes a new Pod"],
                 ["Good for", "A try on the laptop", "A test, and to learn", "An app for customers"]],
        "note": "In the three cases, the image is the same. Only the thing that looks after it is different."},
    "worked": {
        "title": "Read one line of kubectl",
        "steps": [
            {"say": "A teammate sends you this line and asks what is wrong. Read it column by column.",
             "code": "$ kubectl get pods\nNAME     READY   STATUS             RESTARTS       AGE\nreader   0/1     CrashLoopBackOff   6 (101s ago)   8m1s", "lang": "text"},
            {"say": "`READY 0/1`: the Pod has one container, and it does not run now. `RESTARTS 6`: the first start and six new ones, so the app stopped seven times."},
            {"say": "`(101s ago)`: the last stop was 101 seconds ago. The pause after the sixth restart is 300 seconds, so the next start comes in about 200 seconds. You do not have to wait for it."},
            {"say": "`STATUS`: the app ran and stopped. So the node, the image and the file are good enough to start it. You do not look for a fault there."},
            {"say": "One command is left: the log of the last run. Its last line names the setting.",
             "code": "$ kubectl logs reader --previous\nreader 1.0 starts\nreader stops: LIBRARY_HOST is not set", "lang": "text"}]},
    "lab": {
        "title": "A Pod with two faults", "minutes": 15,
        "files": ["labs/bookshop-reader/task.yaml"],
        "run": "kubectl apply -f task.yaml",
        "steps": ["Use the cluster of the boxes. Start the Pod with the command above, and do not read the file yet.",
                  "Look at the state. Find the first fault with `kubectl logs` and `kubectl describe`, and write it in one sentence.",
                  "Correct the file, and replace the Pod. A second fault shows itself now. Find it in the events.",
                  "Correct the second fault, and send the file with `kubectl apply`. A warning about an annotation is normal here. Write why no replacement is necessary this time.",
                  "Open the page with `kubectl port-forward`. Then remove the cluster: `kind delete cluster --name bookshop`."],
        "hints": ["The state begins with `Init:`, so the fault is in the init container. Name it: `kubectl logs night-reader -c get-book`.",
                  "Compare the folder in the command with the folder in `mountPath`.",
                  "Look at the last character of the image. A tag is only text, so nobody refuses a wrong one."],
        "done_when": "The browser shows \"Chapter one, for the night\", and you can say why `kubectl apply` was enough for the image but not for the command."},
    "drill": {
        "title": "Write a Pod with no help", "minutes": 5,
        "prompt": "Close this page. Write the file of a Pod with the name `shop`, the label `app: shop` and the image `nginx:1.28`. Its setting `STAGE` has the value `test`. Then compare your file with the answer.",
        "answer": {"lang": "yaml", "src": "apiVersion: v1\nkind: Pod\nmetadata:\n  name: shop\n  labels:\n    app: shop\nspec:\n  containers:\n    - name: shop\n      image: nginx:1.28\n      env:\n        - name: STAGE\n          value: test"}},
    "recap": ["A Pod holds one container, or some that share one address, one node and their volumes.",
              "A manifest has four parts: `apiVersion`, `kind`, `metadata` and `spec`. Kubernetes writes the `status`.",
              "Kubernetes refuses a wrong field, but it stores a wrong name of a setting.",
              "`CrashLoopBackOff` is a pause between two starts. The cause is in the log of the run before.",
              "Most fields of a Pod cannot change, so you replace the Pod.",
              "Nobody makes a new Pod for a Pod that stands alone. Use a Deployment for customers."],
    "quiz": [
        {"q": "A Pod shows `ImagePullBackOff`. A teammate wants to read `kubectl logs`. Why does this not help?",
         "options": ["The log is only on the control plane", "The log needs the option `-f`", "The container never started, so the app printed nothing", "The log was deleted by the kubelet"],
         "answer": 2, "why": "The node did not get the image, so no container started. The reason is in the events: `kubectl describe pod`."},
        {"q": "`kubectl logs reader` shows only `reader 1.0 starts`, and the Pod has 4 restarts. What do you do?",
         "options": ["Run `kubectl logs reader --previous`", "Delete the Pod", "Start a second Pod", "Make the pause shorter"],
         "answer": 0, "why": "You see the log of the run of now, and this run has not failed yet. The reason is in the run before it."},
        {"q": "You change `value` under `env` in the file of a Pod that runs, and you run `kubectl apply`. What occurs?",
         "options": ["The container starts again with the new value", "The new value is stored, and the app gets it at the next start", "Kubernetes makes a second Pod", "Kubernetes refuses the change"],
         "answer": 3, "why": "Only a small number of fields can change, for example the image. For all others, you replace the Pod."},
        {"q": "A Pod has an init container, a sidecar and one app container. All is well. What does the column `READY` show?",
         "options": ["`1/1`", "`2/2`", "`3/3`", "`1/3`"],
         "answer": 1, "why": "The sidecar and the app count. The init container ended before the app started, so it does not count."},
        {"q": "The last run of a container ended with exit code 0, and `restartPolicy` is `Always`. What does the kubelet do?", "from": "d15",
         "options": ["Nothing, because 0 means success", "It starts the container again", "It deletes the Pod", "It asks the scheduler for a new node"],
         "answer": 1, "why": "0 means success, but `Always` does not look at the code. For a job that ends, use `OnFailure` or `Never`."}],
    "terms": [
        {"term": "Manifest", "plain": "A file that describes one object of Kubernetes: what it is, its name, and what you want."},
        {"term": "Label", "plain": "A pair of a key and a value on an object, for example `app: reader`. Other objects and people find it by this pair."},
        {"term": "Namespace", "plain": "A folder for names in a cluster. A name can come only one time for each kind of object in it."},
        {"term": "Phase", "plain": "The short state of a full Pod: `Pending`, `Running`, `Succeeded`, `Failed` or `Unknown`."},
        {"term": "CrashLoopBackOff", "plain": "The app stopped more than one time, and the kubelet waits before the next start."},
        {"term": "Event", "plain": "A short note of Kubernetes about an object: what occurred, when, and who says it."},
        {"term": "Init container", "plain": "A container that must end with success before the app starts."},
        {"term": "Sidecar", "plain": "A helper container that starts before the app and stays beside it."}],
    "commands": [
        {"cmd": "kubectl run reader --image=reader:1.0 --dry-run=client -o yaml", "what": "Print the file of a Pod, and make nothing."},
        {"cmd": "kubectl explain pod.spec.containers", "what": "Print the text for a field, from your cluster."},
        {"cmd": "kubectl apply -f reader.yaml", "what": "Send a file to the cluster."},
        {"cmd": "kubectl get pods -w", "what": "Show the Pods, and then each change."},
        {"cmd": "kubectl get pods -A", "what": "Show the Pods of all namespaces."},
        {"cmd": "kubectl get pods -l app=reader", "what": "Show the Pods with this label."},
        {"cmd": "kubectl describe pod reader", "what": "Show the details of a Pod, with its events at the end."},
        {"cmd": "kubectl logs reader --previous", "what": "Show the log of the run before this one."},
        {"cmd": "kubectl exec reader -- printenv LIBRARY_HOST", "what": "Run a command in the container, here: print one setting."},
        {"cmd": "kubectl replace --force -f reader.yaml", "what": "Delete the Pod, and make it new from the file."},
        {"cmd": "kubectl port-forward pod/reader 8000:8000", "what": "Open a way from your laptop to a port of the Pod."},
        {"cmd": "kind delete cluster --name bookshop", "what": "Remove the cluster of this lesson."}],
    "explain_back": {
        "prompt": "A teammate says: \"Kubernetes has a fault, my Pod shows CrashLoopBackOff.\" Explain what the word means, and which two commands you run.",
        "answer": "`CrashLoopBackOff` is not a fault of Kubernetes. The app in the container stopped more than one time, and the kubelet waits before it starts it again. The pause grows to five minutes. First I run `kubectl describe pod`, because the events show if the node and the image are good, and `Last State` has the exit code. Then I run `kubectl logs` with `--previous`, because the reason is in the run that stopped."},
    "interview": [
        {"q": "What is a Pod, and why does Kubernetes not start containers directly?",
         "a": "A Pod is one or more containers that run together on one node. They share an IP address, and they can share volumes. The Pod gives a group of containers one place and one life. So a helper, for example a program that sends the logs, can stand directly beside the app. Most Pods have one container."},
        {"q": "A Pod is in CrashLoopBackOff. How do you find the cause?",
         "a": "I read the state and the number of restarts with `kubectl get pods`. Then I read the events and the exit code with `kubectl describe pod`. The log of the stopped run comes with `kubectl logs --previous`. A common cause is a setting or a file that is not there. Others are a wrong command, too little memory, or a liveness check that is too strict."},
        {"q": "What is the difference between an init container and a sidecar?",
         "a": "An init container prepares something and must end with success before the next container starts. A sidecar starts before the app and stays for the full life of the Pod. In the file, a sidecar is an init container with `restartPolicy: Always`. This form is stable since Kubernetes 1.33."},
        {"q": "What occurs when a node dies on which a single Pod runs?",
         "a": "The Pod is lost, because a Pod never goes to a different node. If a Deployment made it, a controller makes a new Pod on a good node. If a person made it by hand, nobody makes a new one."}],
    "deeper": {"minutes": 6, "body": """Why does the kubelet not start the app again at once each time?

An app that stops at once needs a full start each time: a new container, new memory, new connections to the database. Fifty such Pods can keep a node busy with starts only. The growing pause stops this.

The price is that a repaired app can also wait. Think of an app that stops because its database is away. When the database comes back, the app can still wait up to five minutes for its next start. A replacement of the Pod sets the count to zero.

One more part is in each Pod, and you do not see it with `kubectl`: a very small container, the pause container. It holds the IP address. So the app can stop and start, and the address of the Pod stays. After six restarts, our reader had the same address, `10.244.0.6`.

A container without a shell is good for safety, but `kubectl exec` with `sh` does not work there. For this case, `kubectl debug` adds a container with tools to a Pod that runs.

The kubelet gives a container 30 seconds to end after a stop signal. Then it stops it by force. The first version of our sidecar did not react to the signal, so `kubectl delete pod` needed 31 seconds. The line `terminationGracePeriodSeconds: 5` makes this time shorter."""},
    "sources": [
        {"title": "Kubernetes: Pods", "url": K + "concepts/workloads/pods/"},
        {"title": "Kubernetes: the life of a Pod", "url": K + "concepts/workloads/pods/pod-lifecycle/"},
        {"title": "Kubernetes: sidecar containers", "url": K + "concepts/workloads/pods/sidecar-containers/"},
        {"title": "Kubernetes: kubectl quick reference", "url": K + "reference/kubectl/quick-reference/"}],
}

try: L["stage"] = json.loads((ROOT / "content/stage/d39.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
out = ROOT / "content/lessons/d39.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (2, 4): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-reader"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
