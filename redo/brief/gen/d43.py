"""Lesson d43, "Health, limits and more copies", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d43.py

Each number comes from a run on the test Mac (Apple silicon, macOS 27, Docker 29.5.3, kind 0.33.0, Kubernetes 1.37.0, kubectl 1.34.1, metrics-server 0.9.2).
The scripts and the logs: brief/runs/d43/. The film: videos/story/d43. The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d43_fig import F6
K = "https://kubernetes.io/docs/"
PRO, RES, HPA, PDB, QOS = K + "concepts/workloads/pods/probes/", K + "concepts/configuration/manage-resources-containers/", K + "concepts/workloads/autoscaling/horizontal-pod-autoscale/", K + "concepts/workloads/pods/disruptions/", K + "concepts/workloads/pods/pod-qos/"
MS = "https://github.com/kubernetes-sigs/metrics-server"
LAB = ROOT.parent / "labs/bookshop-shop"
FILE = lambda f: (LAB / f).read_text().rstrip()
def LINES(f, a, b): return "\n".join(FILE(f).split("\n")[a - 1:b])
def AT(f, word): return next(i for i, l in enumerate(FILE(f).split("\n"), 1) if word in l)

from d43_values import V, WORKED

S1 = """Bring the crowd to your own cluster, and look at the three marks of a memory kill.

A short reminder: a cluster is a group of servers that [Kubernetes](#d38) manages. Each copy of an app lives in a [Pod](#d39), and the kubelet, a helper on each server, starts its container. A [Service](#d41) is the fixed door in front of all copies.

The lab is the shop of [the lesson about settings](#d42) with version 1.5. Its new page `/signed-book` holds a picture of 4 MB in memory for one second. A Pod with the name `crowd` plays the customers: each one loads this page again and again. Every five seconds it prints one line: the good pages (`books`), the pages that did not come (`white pages`), and the usual time for one page.

These are the three marks:

| Where | What stands there | What it tells you |
|---|---|---|
| `kubectl get pods` | `RESTARTS` goes up | The container ended, but not why |
| `kubectl describe pod`, at `Last State` | `Reason: OOMKilled`, `Exit Code: 137` | Linux killed it for its memory |
| `kubectl logs --previous` | Only normal lines | The app had no time for a last line |

137 is an [exit code](#d07), the number that a program leaves at its end. Linux makes it from 128 + 9. A signal is a short message to a process, and 9 is the one that no process can refuse. So 137 alone does not prove a memory kill: each hard stop has this code. The word `OOMKilled` is the proof.

Look at `Last State`, not only at `State`. `State` shows the current container. In one run it said `CrashLoopBackOff`: the kubelet waits longer after each stop, as in [the lesson about the first Pod](#d39).

`--previous` is important too. Without it, you read the log of the new container, and it knows nothing about the kill. After some kills, the answer can be `unable to retrieve container logs`. Then the old container is deleted already, and only `Last State` is left."""

S2 = """Prove that the lost copy is the cause. Use a crowd that three copies can carry, and then take one copy away.

First the size of things. One open page needs 4 MB for its picture. That is small. The program itself needs 16.

| Customers | For each of three copies | Memory of one copy |
|---|---|---|
| 45 | 15 | 15 × 4 + 16 = 76 MB |
| 150 | 50 | 50 × 4 + 16 = 216 MB |

Kubernetes writes memory in mebibytes. 1 `Mi` is 1,024 × 1,024 bytes, so it is 5 % more than a megabyte. The limit stands in the container of the Deployment:

```yaml bookshop-limit.yaml:3
""" + LINES("bookshop-limit.yaml", AT("bookshop-limit.yaml", "resources:"), AT("bookshop-limit.yaml", "limits:")) + """
```

We ran each test three times, with new copies each time:

| Test | Result in all three runs |
|---|---|
| 120 customers, three copies, 60 seconds | No kill. The highest value of a copy was 240 MiB |
| 120 customers, then one copy taken away | Both other copies killed, less than 6 seconds later |
| 150 customers, three copies | All three copies killed |

In the second test, nothing changed but the number of copies. So the chain is real: the lost copy kills the next one.

Now look at the third test. A copy has 50 customers on average. But the average hides the fullest one: with 65 customers, it needs 276 MB, and it goes over the limit.

We looked at the exact times in one run. The kills came at 14.9, 16.0 and 16.3 seconds after 13:26:00. The full chain needed 1.3 seconds. No person and no alarm is so fast.

Two things make it worse:

- A Service sends each new connection to one copy by chance. It does not know how full a copy is. So the first copy goes over the limit while the average is still under it.
- The copies do not come back at the same moment. The first one that is ready gets all customers alone, and Linux kills it again.

A memory limit is still right. Without it, one copy can take all the memory of the server, and then other apps on this server are in danger too."""

S3 = """Give each number its own job. The request is for the scheduler, the part of the cluster that chooses a server. The limit is for Linux, the system on this server.

The unit for the processor needs a picture. Take one second. If a program calculates for a quarter of this second, it uses 0.25 processors. Kubernetes writes `250m`, 250 thousandths. A server with 12 processors has `12000m` in each second, for all its programs together.

| | Memory | Processor |
|---|---|---|
| Unit | `256Mi` is 256 mebibytes, about 268 million bytes | `250m` is 250 thousandths, a quarter of one processor |
| Request | Kept free on the server | Kept free, and a larger share when the server is full |
| Over the limit | Killed | Slowed down |

We sent the crowd of 150 to copies with a processor limit of `100m`, enough memory and no check that can stop them:

| Processor limit | One page | Pages in 5 seconds | Restarts |
|---|---|---|---|
| None | 1.0 s | About 745 | 0 |
| `100m` | 2 to 3 s | About 280 | 0 |

Linux counts in short periods. In the test, it stopped one copy in 449 of 652 periods. The server had free processors all this time. So many teams set no processor limit for a web app, and only a request. For a memory limit, there is no such choice.

If you write a limit and no request, Kubernetes takes the limit as the request.

A request that is too large has a different fault. We asked for 64 GiB:

```text
@@PENDING@@
```

The names and the last line are shorter here. The 2 at `Insufficient memory` is the number of servers with too little free memory.

The new copy waits, and the old copies go on. The scheduler adds the requests, not the real use. So a cluster can be full of requests while its servers do almost nothing.

The two numbers have one more job. A limit protects one copy from another. But what if all copies stay under their limits, and the server still has no memory left? Then the kubelet must stop some Pods to save the others. Kubernetes gives each Pod a class for this moment:

| Class | When a Pod gets it | It goes |
|---|---|---|
| BestEffort | No request and no limit | First |
| Burstable | Some, but not all equal | Second |
| Guaranteed | Processor and memory: request equal to limit | Last |

Kubernetes writes this class into each Pod, in `status.qosClass`. The shop is Burstable."""

S4 = """Ask one question with each check, and know what a "no" does:

| Check | The question | After a "no" | Path in the shop |
|---|---|---|---|
| Startup | Is the start complete? | The other two wait. After the last try, a new start | `/healthz` |
| Readiness | Can you take customers now? | No customers, no new start | `/readyz` |
| Liveness | Are you stuck? | A new start of the container | `/healthz` |

The two paths are different on purpose. `/readyz` asks the basket too. `/healthz` asks nobody else.

```yaml bookshop-health.yaml:4,8
""" + LINES("bookshop-health.yaml", AT("bookshop-health.yaml", "readinessProbe:"), 99) + """
```

Three numbers belong to each check. The table has their names, and the value when the file says nothing:

| Name in the file | The question | Normal value |
|---|---|---|
| `periodSeconds` | How often does the kubelet ask? | 10 |
| `timeoutSeconds` | How long does it wait for an answer? | 1 |
| `failureThreshold` | How many failures in a row? | 3 |

An answer is good when its [status code](#d11) is between 200 and 399. The shop says 503, "not available", when it is closed.

Now calculate how long each fault can last:

| Fault | Calculation | Measured |
|---|---|---|
| A closed copy gets no customers | 3 failures, one every 3 s | 8 to 10 s for a stuck copy |
| A stuck copy starts again | 3 failures, one every 10 s, and the stop | 30 to 36 s |
| A slow start is allowed | 30 tries, one every 2 s | 60 s at most, by calculation |

For the closed copy, we sent 20 calls to the Service. The other two copies got 10 each. The closed one got none, and it had zero restarts.

The slow copy needs 40 seconds. Without a startup check, the kubelet stopped it four times in 75 seconds, and it never opened. It has no readiness check, so `kubectl get pods` sometimes showed `1/1` for it. This is one more reason for a readiness check. With the check, it was ready after 42 seconds. Do not use a long first pause (`initialDelaySeconds`) for this: it is a guess, and it also holds for a fast start."""

S5 = """Give the liveness check time, and let it ask only the app itself. This file does it wrongly:

```yaml bookshop-tight.yaml:3,10,11
""" + LINES("bookshop-tight.yaml", AT("bookshop-tight.yaml", "resources:"), 99) + """
```

One second for an answer is the normal value, and it looks harmless. But the processor limit makes the copies slow, and the crowd stands before the check in the queue.

We sent the crowd of 150 for 90 seconds, three times:

@@TIGHT@@

The events name the reason (some columns are left out):

```text
@@EVENT@@
```

Compare it with the memory kill:

| | Memory limit | Liveness check |
|---|---|---|
| Who stops the container | Linux | The kubelet |
| `Last State` | `OOMKilled`, 137 | @@LASTSTATE@@ |
| Where you see the reason | `Last State` | Events: `failed liveness probe` |

The exit code depends on the app. The kubelet sends the stop signal first, and our shop ends by itself with 0. An app that does not stop in time is killed, and shows 137. Then only the events tell you that it was a check.

A second wrong check is worse: a liveness check that asks a database. When the database has a short fault, all copies fail at the same time, and the kubelet starts all of them again. The database gets no better from it.

A strict readiness check has a danger too. When many copies say "not ready" under load, the others get more. But a copy that is only not ready keeps its open pages, and it comes back in seconds."""

S6 = """Send two crowds, and write down the highest value, not the one of a quiet minute.

A test with a crowd that you make yourself is a load test. Do it in a test cluster, never with real customers.

`kubectl top` shows the use of each copy. It gets the numbers from the metrics server, a small program that asks each kubelet. kind does not have it, so you add it. In kind it needs one more setting, `--kubelet-insecure-tls`: it does not check the [certificate](#d11) of the kubelet. This setting is only for tests.

The names are shorter here:

```text
@@TOP@@
```

`kubectl top` shows one moment, about every 15 seconds. A short peak hides between two moments. So you need the peak, the highest value since the start. Linux counts it for each container and shows it as a file:

```text
$ kubectl exec @@PODM@@ -- cat /sys/fs/cgroup/memory.peak
@@PEAKBYTES@@
```

This is in bytes: about @@PEAKMI@@ MiB. The figure has the highest value of a copy in each test.

From these values, we got the numbers of the file:

| Number | Value | Reason |
|---|---|---|
| Memory request | `256Mi` | A little more than a copy uses at the sale: 184 to 234 MiB |
| Memory limit | `512Mi` | With one lost copy, the other two went up to 376 MiB |
| Processor request | `250m` | A little more than the 199m to 223m above |
| Processor limit | None | Slow pages lose customers too |

The first row of the figure is a quiet evening. The fourth one gives the limit: the same crowd on two copies. We measured it three times, with no kill. The limit must be high in such a test, because a copy that dies at 256 cannot show that it needs 376.

On a very busy second computer, one copy went up to 469 MiB. There the pages were slow, so more of them were open at one time. This is why the limit needs room.

The processor use depends on the computer. On a busy laptop, the same crowd used two times as much. So measure on servers like the ones in production.

Do not take these values for your app. Take the way to them: a real crowd, the highest value, and one lost copy."""

S7 = """Let the autoscaler follow the crowd, but set the copies yourself when you know the time.

```yaml bookshop-hpa.yaml:10,11,16
""" + FILE("bookshop-hpa.yaml") + """
```

`averageUtilization` is the target: how busy a copy is, as a part of its request. The request is `250m`. A copy that uses `125m` is at 50 %, and a copy that uses `500m` is at 200 %.

The rule is one line: copies now × use ÷ target, rounded up. Calculate three cases:

| Copies now | Use | Calculation | New number |
|---|---|---|---|
| 3 | 100 % | 3 × 100 ÷ 50 | 6 |
| 3 | 73 % | 3 × 73 ÷ 50 = 4.4 | 5 |
| 3 | 54 % | Less than 10 % from the target | 3, no change |

The two borders have a reason too. With three copies, one can be lost, and the other two carry the crowd. Six is a border for the cost: each copy reserves a place on a server, also when it does little.

This is our run, with 150 customers:

```text
@@HPA@@
```

@@HPATEXT@@

| Step | Time |
|---|---|
| The metrics server measures | About every 15 s |
| The autoscaler compares | Every 15 s |
| A new copy starts | 3 to 5 s here, minutes for a large app |
| Six copies are ready | @@SECS@@ after the crowd came |
| Back to three copies | @@DOWN@@ after the crowd went |

With the old limit of 256 MiB, the autoscaler did not save the shop: @@OLDHPA@@

It has two more limits:

- It needs a request. Without it, `TARGETS` shows `<unknown>`, and nothing changes.
- It can use memory as its measure. But many apps do not give memory back, and then the copies never go down again.

After you add an autoscaler, take the line `replicas` out of the Deployment file. If not, each `kubectl apply` sets the number back. Do it with care: at the first `apply`, a missing line means one copy. The documentation shows a safe way with `kubectl apply edit-last-applied`.

The disruption budget is for a different moment. A server needs an update, so somebody takes all Pods away from it, with `kubectl drain`. The Deployment makes new ones on another server. But between the two moments, copies are missing. The budget says how many must stay:

```yaml bookshop-pdb.yaml:6
""" + FILE("bookshop-pdb.yaml") + """
```

@@PDBTEXT@@

The budget holds for `kubectl drain` and for tools that ask in the same way. It does not stop `kubectl delete pod`, and it does not stop a broken server. A budget with as many copies as the Deployment has is a trap: then nobody can empty the server."""

S8 = """Take the first row for each app, and the others only when you need them:

| Your app | What it needs |
|---|---|
| Each app | Request, memory limit, readiness check, two copies |
| It can get stuck | A liveness check that asks only the app |
| It starts slowly | A startup check |
| The crowd changes during the day | An autoscaler |
| The crowd comes at a known time | A higher lower border before it |
| Other people update the servers | A disruption budget |

Do this:

- Measure with a crowd, and take the highest value.
- Test the loss of one copy with the same crowd.
- Look at the limits each time when a page or a library changes.

Do not do this:

- Do not raise a limit again and again. If the memory grows with no crowd, the app keeps things that it does not need any more. This fault is called a memory leak.
- Do not use the same path for liveness and readiness when this path asks another service.
- Do not set a budget that allows no lost copy.
- Do not send a test crowd to production, or to a system that is not yours."""


def step(title, minutes, steps, expect, src, name="Terminal"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": name, "src": src}}


PODS, ROLL, SEE = "kubectl get pods -l app=bookshop", "kubectl rollout status deployment/bookshop", "kubectl exec crowd -- cat crowd.txt"
def CROWD(n, s, shop=""): return f'kubectl exec crowd -- sh -c "python crowd.py {n} {s}{shop} > crowd.txt 2>&1 &"'
FIRST = "$(kubectl get pods -l app=bookshop -o name | head -1)"
METRICS = "kubectl apply --context kind-bookshop -f \\\n  https://github.com/kubernetes-sigs/metrics-server/releases/download/v0.9.2/components.yaml"
PATCH = "kubectl patch deployment metrics-server -n kube-system \\\n  --context kind-bookshop --type=json \\\n  -p '[{\"op\":\"add\",\"path\":\"/spec/template/spec/containers/0/args/-\",\"value\":\"--kubelet-insecure-tls\"}]'"
W = lambda s: f"sleep {s}\n"      # the box waits by itself, so it also works when the reader pastes it at once
T1 = step("Bring the crowd", 12,
    ["Open Docker Desktop, and open the folder `labs/bookshop-shop` in the terminal. If you have a cluster `bookshop` from before, delete it.",
     "Run the box. Its first seven lines make a cluster with one node, and start the shop and the Pod `crowd`. The cluster gets the image of the basket by itself.",
     "The line `sleep 10` waits, so that the Service knows all three copies. Then 150 customers come for 45 seconds.",
     "Find `Last State` in the output of `describe`, and compare the log with it."],
    "First about 750 books every 5 seconds (fewer on a busy laptop), then white pages. All three copies have restarts. `Last State` says `OOMKilled` and `137`, and the log has only two normal lines.",
    "kind create cluster --name bookshop --wait 90s\ndocker build -t bookshop:1.5 -f Dockerfile.health .\nkind load docker-image bookshop:1.5 --name bookshop\nkubectl apply -f shop-config.yaml -f basket.yaml -f bookshop-service.yaml -f crowd.yaml\nkubectl rollout status deployment/basket\nkubectl apply -f bookshop-limit.yaml\n" + ROLL + "\n" + W(10) + "kubectl exec crowd -- python crowd.py 150 45\n" + PODS + "\nkubectl describe " + FIRST + "\nkubectl logs " + FIRST + " --previous")
T2 = step("Take one copy away", 7,
    ["Run the box. First it deletes the shop and starts three new copies. The lines with `sleep` wait.",
     "120 customers come, and this command goes into the background. After 30 seconds, look at the first list: all copies must have zero restarts.",
     "The line with `scale` takes one copy away. Compare the last list and the last lines of the crowd with the first ones."],
    "With three copies: no white pages, and zero restarts. After the change to two copies: white pages after less than 10 seconds, and both copies have restarts. Did copies fall before the change? Then your laptop was busy: close other programs, and start this box again.",
    "kubectl delete deployment bookshop\nkubectl apply -f bookshop-limit.yaml\n" + ROLL + "\n" + W(10) + CROWD(120, 60) + "\n" + W(30) + PODS + "\n" + SEE + "\nkubectl scale deployment/bookshop --replicas=2\n" + W(20) + PODS + "\n" + SEE)
T3 = step("Slow, and waiting", 8,
    ["Run the box. The copies get much memory, but only a tenth of a processor.",
     "150 customers come for 30 seconds. Read the time for a page.",
     "The second line with `set resources` asks for a memory that no laptop gives. Look at the list after it, and find the reason in the line below.",
     "The last line removes the shop with these numbers."],
    "More than 2 seconds for a page, and zero restarts. On a busy laptop, some white pages can come too. Then one copy is `Pending`, and the last event says `Insufficient memory`.",
    "kubectl apply -f bookshop-health.yaml\nkubectl set resources deployment bookshop --limits=cpu=100m,memory=1Gi --requests=cpu=100m,memory=256Mi\n" + ROLL + "\nkubectl exec crowd -- python crowd.py 150 30\n" + PODS + "\nkubectl set resources deployment bookshop --limits=memory=64Gi --requests=memory=64Gi\n" + W(5) + PODS + "\nkubectl describe pods -l app=bookshop --show-events | grep FailedScheduling\nkubectl delete deployment bookshop")
T4 = step("Close a copy, and make one stuck", 9,
    ["Run the box. The shop gets its three checks. The lines with `sleep` wait, because each check needs its time.",
     "`close.py` closes one copy for 25 seconds, in the background. Find this copy in the first list.",
     "`stuck.py` makes one copy stuck. Find its restart in the second list.",
     "The slow copy needs 40 seconds for its start, but its check does not wait. Look at its restarts.",
     "The next file has a startup check. Compare: this copy gets ready."],
    "First one copy with `0/1` and zero restarts. Then one copy with `1/1` and one restart. The slow copy starts again and again. It has no readiness check, so it can show `1/1`, but it answers nobody. With the startup check it is ready after about 42 seconds.",
    "kubectl apply -f bookshop-health.yaml\n" + ROLL + "\nkubectl exec " + FIRST + " -- sh -c \"python close.py 25 > close.txt 2>&1 &\"\n" + W(15) + PODS + "\n" + W(20) + "kubectl exec " + FIRST + " -- python stuck.py\n" + W(45) + PODS + "\nkubectl apply -f bookshop-slow-wrong.yaml\n" + W(60) + "kubectl get pods -l app=bookshop-slow\nkubectl apply -f bookshop-slow.yaml\nkubectl rollout status deployment/bookshop-slow\nkubectl delete deployment bookshop-slow")
T5 = step("Let the check kill", 6,
    ["Run the box. The shop gets the strict check and the small processor limit.",
     "150 customers come for 90 seconds. Look at the time for a page.",
     "Read the last lines. Compare the reason with the first box."],
    "Slow pages and white pages. At least one copy has restarts, but nothing says `OOMKilled`. The events say `failed liveness probe, will be restarted`. The number of restarts changes from run to run.",
    "kubectl delete deployment bookshop\nkubectl apply -f bookshop-tight.yaml\n" + ROLL + "\nkubectl exec crowd -- python crowd.py 150 90\n" + PODS + "\nkubectl get events --field-selector reason=Killing | grep liveness")
T6 = step("Measure, and set the numbers", 11,
    ["Run the box. Its first three commands bring the metrics server and its setting for kind, and wait for it. `--context` names your practice cluster, so they never change a different one.",
     "The shop gets the new file. Then the normal evening comes for one minute. Read the first table.",
     "The crowd of the sale comes, also for one minute. Compare the second table with the first one.",
     "Read the last number, and divide it by 1,048,576. This is the highest value in MiB."],
    "About 50 to 100 MiB for each copy on a normal evening, and about 200 MiB at the sale. The last number is the highest value of one copy in bytes. Zero restarts.",
    METRICS + "\n" + PATCH + "\nkubectl rollout status deployment/metrics-server -n kube-system\nkubectl delete deployment bookshop\nkubectl apply -f bookshop-health.yaml\n" + ROLL + "\n" + CROWD(45, 60) + "\n" + W(50) + "kubectl top pods\n" + W(20) + CROWD(150, 60) + "\n" + W(50) + "kubectl top pods\n" + SEE + "\n" + PODS + "\nkubectl exec " + FIRST + " -- cat /sys/fs/cgroup/memory.peak")
T7 = step("Three, six, and an empty server", 10,
    ["Run the box. The first `sleep` waits until the crowd of the last box is gone. The second one gives the autoscaler time for its first number.",
     "The crowd comes for two minutes. Compare `REPLICAS` in the two tables.",
     "The line with `patch` sets the lower border to six, as for a sale at a known time.",
     "`drain` tries to empty your only server. It ends with an error after 20 seconds. Read why.",
     "The last line opens the server for new copies again."],
    "`REPLICAS` goes from 3 to 6, and there are no white pages. The command that empties the server says `Cannot evict pod as it would violate the pod's disruption budget`. Two copies stay, because no other server can take them.",
    W(60) + "kubectl apply -f bookshop-hpa.yaml\n" + W(30) + "kubectl get hpa\n" + CROWD(150, 120) + "\n" + W(90) + "kubectl get hpa\n" + SEE + "\nkubectl patch hpa bookshop -p '{\"spec\":{\"minReplicas\":6}}'\nkubectl apply -f bookshop-pdb.yaml\nkubectl drain bookshop-control-plane --ignore-daemonsets --pod-selector=app=bookshop --timeout=20s\n" + PODS + "\nkubectl uncordon bookshop-control-plane")
COLS = "NAME:.metadata.name,REQUEST:.spec.containers[0].resources.requests.memory,LIMIT:.spec.containers[0].resources.limits.memory,CLASS:.status.qosClass"
T8 = step("Find the apps with no numbers", 3,
    ["Run the first line of the box, and read the name of the cluster.",
     "Run the second line. Which Pods have `<none>` in both columns?",
     "Run the last line. It shows how much of the server is reserved."],
    "`basket` and `crowd` have no numbers, and their class is `BestEffort`. They go first when the server has no memory left. In the last output, find the row `memory`.",
    "kubectl config current-context\nkubectl get pods -A -o custom-columns=" + COLS + "\nkubectl describe nodes | grep -A 6 'Allocated resources'")

FILM = "The film and the lesson diagram show this picture already. "
def ref(t, u): return {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Three copies fall", "steps": [1, 2], "still": "2.96", "body": S1, "try": T1, "no_figure": FILM + "The three marks are a table.",
     "q": "The page is white, and the log has no error. What stopped the copies?", "next": "Why did all three copies die, and not only one?",
     "refs": [ref("Kubernetes: find the reason of an ended Pod", K + "tasks/debug/debug-application/determine-reason-pod-failure/")]},
    {"h": "One copy stops the next one", "steps": [3, 8], "still": "8.96", "body": S2, "try": T2, "no_figure": FILM + "The part adds the counted tests.",
     "q": "Why did all three copies die, and not only one?", "next": "Is it the same with the processor? And what is the second number in the file?",
     "refs": [ref("Kubernetes: memory for containers", K + "tasks/configure-pod-container/assign-memory-resource/")]},
    {"h": "Memory, processor and the request", "steps": [9, 11], "still": "11.96", "body": S3, "try": T3, "no_figure": "The two resources and the classes are tables.",
     "q": "Is it the same with the processor? And what is the second number in the file?", "next": "How does Kubernetes see that a copy works?",
     "refs": [ref("Kubernetes: resources for containers", RES), ref("Kubernetes: classes of Pods", QOS)]},
    {"h": "Three questions to a copy", "steps": [12, 15], "still": "13.96", "body": S4, "try": T4, "no_figure": FILM + "The questions and the times are tables.",
     "q": "How does Kubernetes see that a copy works?", "next": "Can a check do harm?",
     "refs": [ref("Kubernetes: checks for containers", PRO)]},
    {"h": "The check that kills", "steps": [16, 16], "still": "16.96", "body": S5, "try": T5, "no_figure": FILM + "The part compares the two kinds of kill in a table.",
     "q": "Can a check do harm?", "next": "Which numbers does the shop need?",
     "refs": [ref("Kubernetes: set the checks", K + "tasks/configure-pod-container/configure-liveness-readiness-startup-probes/")]},
    {"h": "Measure, then set the limit", "steps": [17, 19], "still": "18.96", "body": S6, "figure": F6, "try": T6,
     "q": "Which numbers does the shop need?", "next": "What if more customers come than in the test?",
     "refs": [{"title": "metrics-server: what it is for", "url": MS, "kind": "docs"}]},
    {"h": "More copies", "steps": [20, 24], "still": "22.96", "body": S7, "try": T7, "no_figure": FILM + "The steps and their times are a table.",
     "q": "What if more customers come than in the test?", "next": "Does each app need all of this?",
     "refs": [ref("Kubernetes: the autoscaler", HPA), ref("Kubernetes: disruptions", PDB)]},
    {"h": "When you need it, dos and don\u2019ts", "steps": [25, 27], "still": "26.96", "body": S8, "try": T8, "no_figure": "The choice is a table, and two lists of rules have no relation to draw.",
     "q": "Does each app need all of this?", "next": "The shop is strong now, but only inside the cluster. Which door do the customers use from outside? [One door for all apps](#d44) shows it.",
     "refs": [{"title": "Kubernetes blog: good practices for the files", "url": "https://kubernetes.io/blog/2025/11/25/configuration-good-practices/", "kind": "read"}]},
]

L = {
    "id": "d43", "format": 2, "title": "Health, limits and more copies", "minutes": 85, "film": "d43-concept",
    "terminal": {"dir": "bookshop-shop", "branch": ""},
    "lead": "Five hundred signed novels go on sale at ten in the evening, and the page is white. One copy of the shop went over its memory limit. Seconds later, all three were dead.",
    "goal": "By the end, you can read a memory kill, set requests, limits and three checks from measured numbers, and let the number of copies grow.",
    "before": [
        {"id": "d42", "idea": "The shop gets its settings from the ConfigMap `shop-config` when a container starts."},
        {"id": "d41", "idea": "A Service sends each new connection to one of the ready copies, by chance."},
        {"id": "d40", "idea": "A readiness check holds a new version back until it can do its work."}],
    "warmup": {
        "q": "Three copies carry 120 customers with no fault. Each copy has a memory limit, and the crowd fills about two thirds of it. Now one copy goes away. What happens to the other two?",
        "options": ["Nothing, because each one has a limit of its own", "They become slower, and all customers wait", "They go over their limit too, and Linux kills them", "Kubernetes refuses the customers that are too many"],
        "answer": 2,
        "why": "The Service sends all customers to the two copies, so each one gets half more. We ran this test three times, and each time both copies were killed seconds later. The part \"One copy stops the next one\" shows it."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the shop with a supermarket. An open checkout is a copy, and the length of its belt is the memory limit. When one checkout closes, its queue goes to the others. The sign over the checkout is the readiness check, and the manager who opens one more checkout is the autoscaler. \n\nThis picture stops at one place. A cashier with a full belt works slowly, but goes on. A container over its memory limit is killed at once.",
    "in_your_world": "You see this fault at the hour with the most customers: a sale, a morning with many logins, the last day of a month. The first sign is a number in the column `RESTARTS` that nobody looked at for weeks. In a review, look for three things: a container with no request, a limit with no measured reason, a liveness check that asks a database. Then ask: what happens to the others when one copy is lost?",
    "mistake": "The usual mistake is to raise the limit after an `OOMKilled` and go home. Sometimes this is right. But first find out why the memory grew: with the number of customers, or with time. If it grows with time and never goes down, the app keeps things that it does not need. This is a memory leak, and each new limit only moves the hour of the kill.",
    "compare": {
        "title": "Four ways to stop or to grow",
        "head": ["What", "Who acts", "What it does", "Its danger"],
        "rows": [["Memory limit", "Linux", "Kills the container", "One kill moves the load to the others"],
                 ["Readiness check", "The kubelet and the Service", "Sends no customers", "If all copies say no, nobody answers"],
                 ["Liveness check", "The kubelet", "Starts the container again", "Kills healthy copies that are only slow"],
                 ["Autoscaler", "A controller", "Changes the number of copies", "Comes later than a sudden crowd"]],
        "note": "The first three look at one copy. Only the autoscaler looks at all of them."},
    "worked": {
        "title": "The restarts come, but nobody is out of memory",
        "steps": WORKED},
    "lab": {
        "title": "The gift shop and its crowd", "minutes": 25,
        "files": ["labs/bookshop-shop/task-crowd.yaml"],
        "run": "kubectl apply -f task-crowd.yaml",
        "steps": ["Use the cluster of the boxes. Free the server first: `kubectl delete hpa,pdb,deployment bookshop`. Then start the gift shop with the command above.",
                  "Send a crowd: `kubectl exec crowd -- python crowd.py 45 60 gifts`. The one copy is killed. Find the reason, measure, and correct the number.",
                  "Look at `kubectl get hpa gifts`: it shows `<unknown>`. Find what is missing, and correct it. Then send the crowd for 120 seconds.",
                  "Stop the basket: `kubectl scale deployment/basket --replicas=0`. Count to forty. The gift shop starts again and again.",
                  "Bring the basket back with `--replicas=1`, and correct the wrong check. Then stop the basket one more time, and count to sixty."],
        "hints": ["One copy with 45 customers holds about 45 pictures at one time. Read `Last State` first, and then `memory.peak`.",
                  "The autoscaler compares the use with a number that the file does not have.",
                  "Two checks ask the same path. Which one may ask another service?"],
        "done_when": "The crowd of 45 gives no white page. `kubectl get hpa gifts` shows a percentage and more than one copy. With no basket, all gift copies show `0/1`, and `RESTARTS` does not go up. At the end, remove the cluster: `kind delete cluster --name bookshop`."},
    "drill": {
        "title": "Write the numbers and the checks with no help", "minutes": 5,
        "prompt": "Close this page. A mail service listens on port 8080. In the test, one copy used at most 180 MiB and 200m of a processor. It needs up to 50 seconds for its start. It has the paths `/live` and `/ready`. \n\nWrite its `resources` and its three checks. Then compare your text with the answer.",
        "answer": {"lang": "yaml", "src": "resources:\n  requests: { cpu: 200m, memory: 180Mi }\n  limits: { memory: 288Mi }      # room for a lost copy\nreadinessProbe:\n  httpGet: { path: /ready, port: 8080 }\nlivenessProbe:\n  httpGet: { path: /live, port: 8080 }\n  timeoutSeconds: 3\nstartupProbe:\n  httpGet: { path: /live, port: 8080 }\n  periodSeconds: 5\n  failureThreshold: 15           # 5 x 15 = 75 seconds"}},
    "recap": ["`OOMKilled` in `Last State` is the proof of a memory kill. The log has no line about it.",
              "One lost copy moves its customers to the others, and they can fall too.",
              "Too much memory means killed. Too much processor time means slow.",
              "The request is for the scheduler and the autoscaler. The limit is for Linux.",
              "Readiness stops the customers. Liveness stops the container. Startup makes both wait.",
              "The autoscaler comes later than a sudden crowd, so set more copies before a known time."],
    "quiz": [
        {"q": "A container has the exit code 137, and `Last State` does not say `OOMKilled`. What do you do next?",
         "options": ["Raise the memory limit", "Read the events of the Pod", "Delete the Pod", "Add an autoscaler"],
         "answer": 1, "why": "137 means only a hard stop. The events tell you who did it, for example a failed liveness check."},
        {"q": "The basket of the shop is away for one minute. Which file keeps the copies alive?",
         "options": ["Readiness asks the basket, liveness asks only the app", "Liveness asks the basket, readiness asks only the app", "Both ask the basket", "It makes no difference"],
         "answer": 0, "why": "The copies become not ready, and then they come back. If liveness asks the basket, the kubelet starts all copies again, and this does not repair the basket."},
        {"q": "`kubectl get hpa` shows `cpu: <unknown>/50%`, and `kubectl top pods` works. What is missing?",
         "options": ["A processor limit", "A disruption budget", "A liveness check", "A processor request"],
         "answer": 3, "why": "The target is a percentage of the request. With no request, the autoscaler has nothing to compare with."},
        {"q": "A sale begins at 20:00, and the crowd is there in five seconds. What helps most?",
         "options": ["An autoscaler with a lower target", "A shorter liveness check", "More copies before 20:00", "A processor limit"],
         "answer": 2, "why": "The autoscaler must measure first, and then the copies must start. When you know the time, set the lower border before it."},
        {"q": "You take the price from a ConfigMap as a variable and change it. In the night, one container is killed for its memory and starts again in the same Pod. Which price does it have?", "from": "d42",
         "options": ["The old one, because the Pod is the same", "The new one, because the container started after the change", "None, until a rollout", "The price of the other copies"],
         "answer": 1, "why": "The last start of the container decides. The kubelet reads the ConfigMap each time that it makes a container."}],
    "terms": [
        {"term": "Memory limit", "plain": "The most memory that a container may use. Over it, Linux kills the container."},
        {"term": "OOMKilled", "plain": "The word of Kubernetes for a container that Linux killed for its memory. OOM means out of memory."},
        {"term": "Request", "plain": "The part of a server that is kept free for one copy. The scheduler and the autoscaler read it."},
        {"term": "Readiness check", "plain": "A question of the kubelet: can you take customers now? After a no, the Service sends nobody."},
        {"term": "Liveness check", "plain": "A question of the kubelet: are you stuck? After some failures, the container starts again."},
        {"term": "Startup check", "plain": "A check for a slow start. The other two checks wait for its first yes."},
        {"term": "Autoscaler (HPA)", "plain": "An object that changes the number of copies, from their measured use and their request."},
        {"term": "Disruption budget", "plain": "A rule for planned work on servers: so many copies must stay ready."}],
    "commands": [
        {"cmd": "kubectl describe pod POD", "what": "Show `Last State` with the reason of the last stop, and the events."},
        {"cmd": "kubectl logs POD --previous", "what": "Read the log of the container before this one."},
        {"cmd": "kubectl top pods", "what": "Show the processor time and the memory of each copy now. It needs the metrics server."},
        {"cmd": "kubectl exec POD -- cat /sys/fs/cgroup/memory.peak", "what": "Show the highest memory of a container since its start, in bytes."},
        {"cmd": "kubectl get events --field-selector reason=Killing", "what": "Show which containers the kubelet stopped, and why."},
        {"cmd": "kubectl get hpa -w", "what": "Watch the use and the number of copies."},
        {"cmd": "kubectl patch hpa bookshop -p '{\"spec\":{\"minReplicas\":6}}'", "what": "Set the lower border of the autoscaler before a known crowd."},
        {"cmd": "kubectl get pdb", "what": "Show how many copies can go now."},
        {"cmd": "kubectl drain NODE --ignore-daemonsets", "what": "Empty a server before planned work. It respects the budget."}],
    "explain_back": {
        "prompt": "A teammate says: \"We have three copies, so one dead copy is no problem.\" What do you answer? Explain it with the bookshop.",
        "answer": "Three copies help only if two of them can carry all customers. In the bookshop, each copy had fifty customers and was near its memory limit. The first copy went over it, and Linux killed it. Its customers went to the other two, so each one had seventy-five. That was over the limit too, and about one second later they were dead. The repair has three parts: a limit with room for a lost copy, measured with a crowd, checks that do not kill a slow copy, and more copies before the sale begins."},
    "interview": [
        {"q": "What is the difference between a request and a limit?",
         "a": "The scheduler uses the request to choose a server, and it keeps this part free. The autoscaler also compares the use with it. The limit is a border while the container runs. Over the memory limit, Linux kills the container. At the processor limit, it only slows the container down.\n\nI always set requests and a memory limit. For a web app, I often leave the processor limit out."},
        {"q": "Readiness and liveness: when do you use which one?",
         "a": "Readiness says if a copy can take customers now, so it may ask what the app needs, for example its cache. A failure only takes the copy out of the Service. Liveness says if the process is stuck, so it asks only the app itself. A failure starts the container again. I give liveness more time than readiness, or it kills healthy copies under load. For a slow start, I add a startup check."},
        {"q": "All copies of a service die one after the other under load. What do you look at?",
         "a": "First `Last State`. If it says OOMKilled, one copy went over its memory limit, and its load killed the others. Then I look at the events for failed liveness checks, because a strict check makes the same chain. For the moment, I add copies, and I cut the load if I can. Later I repeat the load in a test, measure the highest memory, and test the loss of one copy."},
        {"q": "How does the Horizontal Pod Autoscaler decide, and when is it not enough?",
         "a": "Every 15 seconds it takes the average use as a percentage of the request, and divides it by the target. The number of copies times this value, rounded up, is the new number. In our test, it took @@SECS@@ until six copies were ready. So it follows a crowd that grows slowly. For a sudden one, I set a higher minimum before it."}],
    "deeper": {"minutes": 6, "body": """Why does Linux kill the container at once, and not only refuse the memory? When a program asks for memory, Linux first says yes. It gives the real memory only when the program writes to it. At this moment, the program cannot get a "no" any more: it is in the middle of a write.

So Linux has only two ways. It can find memory that nobody needs, for example old file pages. If it finds none, it must kill.

You can see the counter of these kills in the container:

```text
$ kubectl exec @@PODM@@ -- cat /sys/fs/cgroup/memory.events
@@MEMEVENTS@@
```

`max` counts how often the container touched its limit, and `oom_kill` counts the kills. After a kill, the new container has a new counter, so look at it while the container lives. A `max` that grows with no kill is an early warning.

This is also the reason why some apps read their own limit. Java, Node and Go can choose the size of their memory from it. [Java in a container](#d30) shows this for Java. Then the app itself can say "too much", with an error in its log, before Linux does.

A second question: can the app protect itself from the crowd? Yes, and this is the best cure. An app can count its open pages. Over a fixed number, it answers new customers at once with the code 503. Then some customers wait, but the copy lives, and no chain begins.

Our shop does not do this, and we did not measure it. In a real shop, it stands beside the limits, not in place of them.

A third one: Kubernetes also has an autoscaler for the size of one copy, the Vertical Pod Autoscaler. It is an add-on. It suggests a request from the measured use, and it can set it. Do not let both autoscalers follow the processor of the same app: each one changes the number that the other one reads."""},
    "sources": [
        {"title": "Kubernetes: resources for containers", "url": RES},
        {"title": "Kubernetes: checks for containers", "url": PRO},
        {"title": "Kubernetes: the autoscaler", "url": HPA},
        {"title": "Kubernetes: disruptions", "url": PDB},
        {"title": "metrics-server", "url": MS}],
}
try: L["stage"] = json.loads((ROOT / "content/stage/d43.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
if __name__ == "__main__":
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (1, 2, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-shop"
    t = json.dumps(L, indent=1, ensure_ascii=False)
    for k, v in V.items(): t = t.replace(f"@@{k}@@", json.dumps(v, ensure_ascii=False)[1:-1])
    out = ROOT / "content/lessons/d43.json"
    out.write_text(t + "\n")
    print("wrote", out.relative_to(ROOT), "NUMBERS MISSING" if "@@" in t else "")
