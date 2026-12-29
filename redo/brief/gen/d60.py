"""Lesson d60, "Do you need a service mesh?", one part for each chapter of the film. Run: python3 redo/brief/gen/d60.py

Each output comes from a run on the test Mac (kind 0.33.0, Kubernetes 1.37.0, Linkerd 2.20 = edge-26.6.3, Istio 1.32.2; the times come from the first Mac, time-mac1.log).
The scripts and the logs: redo/brief/runs/d60/ (film, cost, end, rotate, boxes). The film: videos/story/d60. The files of the reader: labs/rowboat.
The numbers are in runs/d60/numbers.json, each one with its log. The text obeys ASD-STE100. The page has the work at the desk, not the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d60_fig import COST
LAB = ROOT.parent / "labs/rowboat"
LI, IS, CI, K8, GW = "https://linkerd.io/2-edge/", "https://istio.io/latest/docs/", "https://docs.cilium.io/en/stable/", "https://kubernetes.io/docs/", "https://gateway-api.sigs.k8s.io/docs/"
FILM = "The film and the lesson diagram show this picture already. The part adds the commands, a table and exceptions."
f = lambda n: (LAB / n).read_text().rstrip()
CRDS = "https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.6.3/standard-install.yaml"
FILES = lambda d: f"  --identity-trust-anchors-file {d}/ca.crt \\\n  --identity-issuer-certificate-file {d}/issuer.crt \\\n  --identity-issuer-key-file {d}/issuer.key"
RENT100 = "for i in $(seq 100); do curl -s localhost:8600/rent; done \\\n  | sort | uniq -c"
ASK = "kubectl exec deploy/booking -- python -c \\\n  \"from urllib.request import urlopen as ask; print(ask('http://boats/free', timeout=3).read().decode())\""

S0 = """Look at two places when programs run but do not answer: the log of the program that asks, and the check of the mesh. The list of the Pods does not show this fault.

Why does the list stay green? Kubernetes asks each program a small health question. This question comes from the machine itself, and Linkerd lets it in with no certificate. So the program answers "ok", and the Pod is `Running`.

In our lab, each place said one part of the truth:

| Place | What it said after the end |
|---|---|
| `kubectl get pods` | `2/2`, `Running` for all programs |
| Log of the app | `no answer from a service: timed out` |
| Log of the proxy beside the app | `invalid peer certificate: certificate expired` |
| `linkerd check` | `×` and the last day of the trust anchor |

The word *peer* means: the program on the other side of the line.

The log of the proxy names the cause, so learn how to read it. A Pod with a mesh has two logs, and `-c` chooses one of them:

```text
$ kubectl logs deploy/app -c linkerd-proxy | grep -m1 expired
... error=invalid peer certificate: certificate expired: ...
```

To see this fault yourself, you do not wait for one year. The script `certificates.sh` makes a trust anchor that ends after a time that you choose. We take 20 minutes: this is enough time for the first two boxes, and you do not wait long for the end.

Look at your version of `linkerd` before you start. This lab ran with version 2.20:

```text
$ linkerd version --client
Client version: version-2.20
```

Homebrew always gives you the newest version, and a newer one can need other settings. In this case, take exactly the release of this lab. This is the installer from the documentation of Linkerd, with a fixed version:

```bash
$ curl --proto '=https' --tlsv1.2 -sSfL \\
    https://run.linkerd.io/install-edge \\
    | LINKERD2_VERSION=edge-26.6.3 sh
$ export PATH=$HOME/.linkerd2/bin:$PATH
```"""

S1 = """Read a chain of certificates from the bottom to the top: who signed this one, and when does it end?

This is the paper of the proxy beside boats:

```text
$ linkerd identity -l app=boats | grep -oE '(Issuer|Not|Subject:).*'
@IDENT@
```

`Subject` is the name in the paper. It has the service account `boats` and the namespace `rowboat`. A service account is the identity of a program in Kubernetes, and the lesson [Istio: who may call whom](#d59) builds it up. `Issuer` is the name of the paper that signed this one.

| Paper | Made by | Normal life | Who renews it |
|---|---|---|---|
| Name of a proxy | The issuer in the cluster | 24 hours | Linkerd |
| Issuer | The trust anchor | 365 days | Your team |
| Trust anchor | Itself: nobody stands above it | 365 days | Your team |

The two lives of 365 days come from the short install, `linkerd install` with no files of your own. This install makes only one file for the two jobs: it is the anchor and the issuer. So the key of the anchor is in the cluster, and a thief who takes it can sign any name. Give Linkerd your own two files, as the lab does. Then the key of the anchor can stay outside, and you choose how long each file lives.

The paper above comes from a mesh with an anchor for one year, so the name lives for one day. In your lab, the anchor ends after 20 minutes, and `Not After` of the name shows the same second. Linkerd never signs a name that lives longer than the paper above it.

Three more papers have an end after 365 days: those of the small web services with which Kubernetes asks Linkerd about new Pods. `linkerd check` shows them in the part `linkerd-webhooks-and-apisvc-tls`.

Where is the secret key of the anchor? In the lab, the script throws it away. In a company, keep it outside the cluster, for example in the vault for passwords. With it, you can sign a new issuer, and no proxy needs a new anchor. A stolen key of the issuer is good until the issuer ends. So give the issuer a shorter life than the anchor, and change it often."""

S2 = """Do not start Pods again when the certificates of a mesh ended. Make new papers first, and start the Pods after that.

What we saw in the lab, after the last second of the anchor:

| Thing | Goes on? | What we saw |
|---|---|---|
| Programs and their health checks | Yes | `2/2`, `Running` |
| A line between two proxies that is in use | Yes | One call every two seconds, no failure in four minutes |
| A new line between two proxies | No | The app gave up after two seconds |
| A new Pod | No | It stays at `0/2`, `Init:1/2` |
| New names for proxies that run | No | `CA cert validation failure` in the log of Linkerd |
| A caller with no proxy | Yes | The call goes in, with no encryption |

The second row makes this fault hard to find. A busy part of a system works, and a quiet part does not. After a restart, the busy part stops too.

The repair has three moves: make new files, give them to Linkerd, start the programs again. Linkerd refuses the second move at first:

```text
$ linkerd upgrade ... | kubectl apply -f -
...
These pods do not have the current trust bundle and must be
restarted.  Use the --force flag to proceed anyway ...
```

The *trust bundle* is the list of the anchors that a proxy believes. The refusal is right when the old anchor is still good. With `--force`, an old proxy and a new one do not believe each other, so a new line between them can fail. In our small lab, no call failed in this time, but do not count on it. When the old anchor is over, there is nothing to protect.

How do you change an anchor with no pause? Do it before the end. A bundle can have two anchors, the old one and the new one. You try this in the task of this lesson.

Set two dates for each anchor in the calendar: 60 days and 30 days before the end. On the first one, Linkerd begins to warn. The second one is for the case that nobody did the work. And let a machine look too: a job that runs `linkerd check` each day sees the warning, and it can send a message."""

S3 = """Choose a mesh by the place of its proxies, by what it can do, and by the work that it gives you.

| | Where is the proxy? | Encryption and names | Your work |
|---|---|---|---|
| Linkerd | One small proxy in each Pod | On from the start | Two certificates, updates |
| Istio | Envoy in each Pod, or one small proxy on each machine | On when both sides are in the mesh | Many settings, updates |
| Cilium | In the kernel, and one Envoy on each machine | Encryption yes. Names for each program: beta | The network of the cluster |

*Beta* means: a test version, which can still change. Cilium marked its first proof of names as old in version 1.20, and the next one is beta.

**What is free, and for whom?** The code of all three is open source. For Linkerd, look closely, because two kinds of releases exist:

| Release | Who makes it | Free for |
|---|---|---|
| Edge, nearly every week | The open source project | Everybody |
| Stable, with a long care | Companies, for example Buoyant | Buoyant: free for a company with fewer than 50 people, also for real customers. A larger company pays for production |

The build of Buoyant also needs a license key. This lab uses the edge release of version 2.20. Its name is `edge-26.6.3`, and it stands in `linkerd-values.yaml`. Without this file, the program `linkerd` from Homebrew asks for images with the name `version-2.20`. Nobody publishes them for free, so no Pod starts.

**One route for all.** The Gateway API is a family of Kubernetes files that say where calls go. Its first files were for the entrance of a cluster, and the project GAMMA made them good for calls inside too. The long name is *Gateway API for Mesh Management and Administration*. This is the route of Max:

```yaml httproute-canary.yaml:8
""" + f("httproute-canary.yaml") + """
```

`group: ""` looks strange. The oldest group of Kubernetes objects has an empty name, and the Service is in it.

The route counts for all calls that go to `boats` through a proxy. A call that fits no rule of a route is refused. Our rule has no condition, so each call fits.

Three limits:

- The mesh must know your version of the Gateway API. Linkerd 2.20 takes 1.2.1 to 1.6.3. We tried one version, 1.6.3, with Linkerd and with Istio.
- Cilium reads such a route only when it is in the same namespace as its service.
- Settings that are special to one mesh do not move with you."""

S4 = """Measure on your own machine, with your own program. Look at two numbers: the median and the slow end.

```bash
""" + "kubectl exec -i deploy/app -c web -- \\\n  python - http://boats/free 2000 < measure.py" + """
```

The script sends one call after the other. It puts all times in order, and it prints the one in the middle and the one at place 1,980 of 2,000. In dashboards, this second number has the name *p99*: 99 of 100 calls are as fast or faster.

@COSTTEXT@

Why does the slow end grow too? A proxy is a program. Now and then, it must wait for a processor, as each program. With two proxies on the way, this happens more often.

Memory is the second cost. This is what the parts held in our lab, with no calls:

@MEMTABLE@

Multiply before you decide. @MEMCALC@

What about the numbers of others? Istio publishes 0.63 to 0.88 milliseconds more for a call through two sidecars, at the slow end. This comes from the test machines of Istio. Use such numbers to see the size, and your own numbers to decide."""

S5 = """Write down the problem before you look at a tool. If no line of this table is your problem, you need no mesh.

| Your problem | The small tool | When the mesh wins |
|---|---|---|
| A call waits with no end | A time limit in the code | Many languages, and nobody can change all apps |
| A program calls a service that is not its business | A network policy | You need a proven name, not a label |
| Somebody can read the calls | Encryption between the machines, from the network plugin | A rule asks for it from program to program |
| A new version for a few customers | Your entrance can share the calls | The new version is deep inside |
| Nobody sees slow calls | Metrics and traces from the app | Many apps that nobody can change |

Rowboat needs the first two. The time limit was there already, and it is two seconds. A good call needs less than two milliseconds, so the limit stops only calls that hang. A longer limit lets Nora wait longer for the same error. The network policy is this file:

```yaml networkpolicy.yaml:7
""" + f("networkpolicy.yaml") + """
```

`podSelector` says whom the list protects: here `boats` and `booking`. `from` says who may call: only `app`. The network plugin of the cluster enforces it. The one in kind does. Test it in your cluster, because a plugin that does not know such lists gives no error.

How do you take a mesh out? First take the mark from the namespace, and start the programs again. Then remove the control plane. When you ask `linkerd uninstall` too early, @UNINST@

Removing the mesh also removes what it did in silence. Calls between the programs are open text again, and Linkerd no longer shares the calls between copies one by one. For three programs on one machine, this is fine. Ask the question again when your cluster has more teams."""

S6 = """Begin with one namespace, and add one thing at a time. Then each number that changes has one cause.

| Step | Do | Go on when |
|---|---|---|
| 1 | Name an owner and a deputy | Two people can repair a certificate |
| 2 | Write the problem and today's number | You can say what must get better |
| 3 | Make your own anchor, and write down its end | The key is in a safe place |
| 4 | Put one namespace into the mesh | The slow end is still fine for you |
| 5 | Add rules, one after the other | Each rule has a test that must fail |

What if the number does not get better? Then take the mesh out again. This is a good result: you know it now, and it cost you days and not years.

A mesh also cannot do some things. It does not make a slow database fast. It does not see a wrong price in an order. And it does not know if a caller with a good name has a good reason."""


def step(title, minutes, steps, expect, src, lang="bash"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": lang, "title": "Terminal" if lang == "bash" else "Answer", "src": src}}


T0 = step("Build a mesh with a short life", 12,
    ["You need `kind`, `kubectl` and `linkerd`. On a Mac: `brew install kind kubernetes-cli linkerd`. Open the folder `labs/rowboat` in the terminal.",
     "Run the first three commands of the box. They make a cluster, and they teach it the files of the Gateway API and of Linkerd.",
     "Run the next two commands. From now, the certificates live for 20 minutes. Write down the time.",
     "Run the next command. It waits until Linkerd is ready, and it can print some warnings about versions.",
     "Run the last seven commands. They mark a namespace, start Rowboat, and rent a boat. Look at the column READY: each Pod must show `2/2`."],
    "`linkerd check` ends with `Status check results are √`. It also has the line `‼ trust anchors are valid for at least 60 days`: this is the warning that nobody at Rowboat saw. Each Pod shows `2/2`, and the last line is `Boat rented: boat 7, from version 1`. Does a Pod show `1/1`? Then it has no proxy, because Linkerd was not quick enough. Run `kubectl rollout restart deployment`.",
    "kind create cluster --name rowboat --config cluster.yaml --wait 90s\nkubectl apply -f \\\n  " + CRDS + "\nlinkerd install --crds | kubectl apply -f -\n./certificates.sh certs \"20 minutes\"\nlinkerd install --values linkerd-values.yaml \\\n" + FILES("certs") + " \\\n  | kubectl apply -f -\nlinkerd check\nkubectl create namespace rowboat\nkubectl annotate namespace rowboat linkerd.io/inject=enabled\nkubectl config set-context --current --namespace rowboat\nkubectl apply -f rowboat.yaml\nkubectl wait --for=condition=Available deployment --all --timeout=180s\nkubectl get pods\ncurl localhost:8600/rent")
T1 = step("Follow a name up to the anchor", 5,
    ["Run the first command. Read the name in `Subject`, and the paper above it in `Issuer`.",
     "Run the second command. It shows the same three facts of the issuer.",
     "Run the third command. Compare `subject` and `issuer` of the anchor.",
     "Run the last command. It shows the time now, in the same time zone as the certificates (UTC, the time of London in winter)."],
    "The name of boats leads to `identity.linkerd.cluster.local`, and this one leads to `root.linkerd.cluster.local`. The anchor names itself as its issuer. All three end at the same second.",
    "linkerd identity -l app=boats | grep -oE '(Issuer|Not|Subject:).*'\nopenssl x509 -noout -subject -issuer -enddate -in certs/issuer.crt\nopenssl x509 -noout -subject -issuer -enddate -in certs/ca.crt\ndate -u")
T2 = step("Wait for the end, and repair it", 12,
    ["Wait until the time in `Not After` is over, and then one minute more. Do not rent boats in this minute.",
     "Run the first three commands. Compare the green list with the answer, and find the line with `×`.",
     "Run the next two commands. After 20 seconds, look at the new Pod of boats.",
     "Run the next two commands: new files, and the upgrade.",
     "Run the last five commands. They wait for Linkerd, start the programs again, and rent a boat."],
    "Before the repair: `Sorry, no boats now` after two seconds, `× trust anchors are within their validity period`, and a new Pod with `0/2`. After the repair: `Boat rented: boat 7, from version 1`, and an end date one year from now.",
    "kubectl get pods\ncurl localhost:8600/rent\nlinkerd check\nkubectl rollout restart deployment/boats; sleep 20\nkubectl get pods\n./certificates.sh new \"1 year\"\nlinkerd upgrade --context kind-rowboat --force \\\n" + FILES("new") + " \\\n  | kubectl apply --context kind-rowboat -f -\nlinkerd check\nkubectl rollout restart deployment --context kind-rowboat\nkubectl rollout status deployment --timeout=180s; sleep 10\ncurl localhost:8600/rent\nopenssl x509 -noout -enddate -in new/ca.crt")
T3 = step("Send ten of one hundred calls to version 2", 5,
    ["Run the first two commands. They start version 2 of boats, with a service of its own. No call goes to it yet.",
     "Run the next command. It counts the versions in 100 answers.",
     "Run the next two commands. They apply the route, and they count again.",
     "Run the last command. It takes the route and version 2 away."],
    "The first count is `100 Boat rented: boat 7, from version 1`. In the second count, about 10 answers come from version 2. Your number changes with each run.",
    "kubectl apply -f boats-v2.yaml\nkubectl rollout status deployment/boats-v2\n" + RENT100 + "\nkubectl apply -f httproute-canary.yaml; sleep 5\n" + RENT100 + "\nkubectl delete -f httproute-canary.yaml -f boats-v2.yaml")
T4 = step("Measure your own hop", 6,
    ["Run the first four commands. They start the same three programs a second time, in a namespace with no mesh.",
     "Run the next command. It measures 2,000 calls with no proxy.",
     "Run the next command. It measures 2,000 calls with two proxies. Then do the two commands two more times.",
     "Run the last command. It asks the machine of the cluster for the memory of each container: `web` is a program, and `linkerd-proxy` is a proxy."],
    "Each measurement prints one line with the median and the slow end. Mostly, the numbers with the mesh are larger. How much depends on your laptop and on the other programs that run. In the column `MEM`, a proxy has less than the program beside it.",
    "kubectl create namespace bare\nsed 's/type: NodePort/type: ClusterIP/; s/, nodePort: 30600//' rowboat.yaml \\\n  | kubectl apply -n bare -f -\nkubectl wait -n bare --for=condition=Available deployment --all --timeout=180s\nsleep 10\nkubectl exec -i -n bare deploy/app -- \\\n  python - http://boats/free 2000 < measure.py\nkubectl exec -i deploy/app -c web -- \\\n  python - http://boats/free 2000 < measure.py\ndocker exec rowboat-control-plane crictl stats \\\n  | grep -E 'NAME|web|proxy'")
T5 = step("Take the mesh out, and keep two small things", 6,
    ["Run the first three commands. They delete the mark of the namespace, and they start the programs again. The dash at the end of the first command means: delete.",
     "Run the next two commands. They remove Linkerd, and they rent a boat. `--context` names your practice cluster, so nobody loses the Linkerd of a different one.",
     "Run the next command. Booking asks boats, and it must not do this. With no list, it gets an answer.",
     "Run the next three commands. They apply the list, and they test both callers again.",
     "Remove the cluster with the last command. The task makes a new one."],
    "After the restart, each Pod shows `1/1`. The app gets `Boat rented` each time. Booking gets `boat 7, from version 1` before the list, and a long error with the last line `urlopen error timed out` after it. If `linkerd uninstall` still names Pods, wait one minute, and run it again.",
    "kubectl annotate namespace rowboat linkerd.io/inject-\nkubectl rollout restart deployment --context kind-rowboat\nkubectl rollout status deployment --timeout=180s; sleep 30\nlinkerd uninstall --context kind-rowboat \\\n  | kubectl delete --context kind-rowboat -f -\ncurl localhost:8600/rent\n" + ASK + "\nkubectl apply -f networkpolicy.yaml; sleep 5\ncurl localhost:8600/rent\n" + ASK + "\nkind delete cluster --name rowboat")
T6 = step("Answer the four questions for a system that you know", 5,
    ["Take a system from your work, or an app that you use often.",
     "Answer the four questions, each one with a reason. \"Maybe later\" is a no.",
     "Write the last line: the decision, and the date of the next look."],
    "One real yes with an owner is a reason to test a mesh in one namespace. Four times no means: no mesh yet. A yes with no owner also means: no mesh yet.",
    "System: Rowboat, three programs, one team.\n\n1. Must we encrypt each call inside? No, no customer and no law asks for it.\n2. Must programs prove their names? No, one team wrote all three.\n3. Are there many teams and many languages? No, one team, only Python.\n4. Who has time for the mesh? Nobody.\n\nDecision: no mesh yet. Next look: in half a year.", "md")

ref = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Healthy programs, and no answer", "steps": [1, 6], "still": "4.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why does nobody get a boat when all programs run?",
     "next": "One certificate ended. Why does this stop all the others?",
     "refs": [ref("Linkerd: what mutual TLS protects, and what not", LI + "features/automatic-mtls/"), ref("Linkerd: own certificates", LI + "tasks/generate-certificates/")]},
    {"h": "A chain of proofs", "steps": [7, 12], "still": "10.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "One certificate ended. Why does this stop all the others?",
     "next": "What still works on the last day, and how do you repair the rest?",
     "refs": [ref("Linkerd: how it gives names to proxies", LI + "features/automatic-mtls/"), ref("Linkerd: the certificates of its webhooks", LI + "tasks/rotating_webhooks_certificates/")]},
    {"h": "The last day, and the repair", "steps": [13, 16], "still": "16.96", "body": S2, "try": T2, "no_figure": "Six things with the same two questions are a table.",
     "q": "What still works on the last day, and how do you repair the rest?",
     "next": "Is this work smaller with a different mesh?",
     "refs": [ref("Linkerd: replace ended certificates", LI + "tasks/replacing_expired_certificates/"), ref("Linkerd: change the anchor before its end", LI + "tasks/manually-rotating-control-plane-tls-credentials/")]},
    {"h": "Three meshes, one route", "steps": [17, 21], "still": "21.96", "body": S3, "try": T3, "no_figure": "Three meshes with the same questions are a table.",
     "q": "Is this work smaller with a different mesh?",
     "next": "What does a mesh cost while it works well?",
     "refs": [ref("Gateway API: routes inside a mesh", GW + "mesh/mesh-overview/"), ref("Cilium: routes inside a mesh", CI + "network/servicemesh/gateway-api/gamma/"), ref("Buoyant: who may use its build for free", "https://docs.buoyant.io/buoyant-enterprise-linkerd/latest/faq")]},
    {"h": "What a mesh costs", "steps": [22, 26], "still": "24.96", "body": S4, "figure": COST, "try": T4,
     "q": "What does a mesh cost while it works well?",
     "next": "Is the use larger than this cost?",
     "refs": [ref("Istio: sidecar or ambient, with numbers", IS + "overview/dataplane-modes/"), ref("Linkerd: the metrics of a proxy", LI + "reference/proxy-metrics/")]},
    {"h": "The decision", "steps": [27, 29], "still": "27.96", "body": S5, "try": T5, "no_figure": "Five problems with two answers each are a table.",
     "q": "Is the use larger than this cost?",
     "next": "For whom is the answer yes, and how does such a team begin?",
     "refs": [ref("Linkerd: take it out", LI + "tasks/uninstall/"), ref("Kubernetes: network policies", K8 + "concepts/services-networking/network-policies/")]},
    {"h": "When the answer is yes", "steps": [30, 32], "still": "30.96", "body": S6, "try": T6, "no_figure": "Five steps with a condition each are a table.",
     "q": "For whom is the answer yes, and how does such a team begin?",
     "next": "The mesh is one more part that can fail, and one fault can make many alarms. The next lessons show how to find the one cause behind them: [Dynatrace: one problem, one cause](#d61).",
     "refs": [ref("Linkerd: let a tool renew the issuer", LI + "tasks/automatically-rotating-control-plane-tls-credentials/")]},
]

L = {
    "id": "d60", "format": 2, "title": "Do you need a service mesh?", "minutes": 90, "film": "d60-concept", "terminal": {"dir": "rowboat", "branch": ""},
    "lead": "Three healthy programs did not reach each other, because one certificate of their service mesh ended. Learn why it stops all calls, what a mesh costs, and how to decide if you need one.",
    "goal": "By the end, you can read the chain of certificates in a mesh and repair it after its last day. You can write one route that works in more than one mesh, measure the cost of a proxy, and decide with four questions.",
    "before": [
        {"id": "d58", "idea": "A proxy beside each program makes its calls. Many proxies with one control plane are a service mesh."},
        {"id": "d59", "idea": "In mutual TLS, both sides show a certificate. A service account is the name of a program."},
        {"id": "d41", "idea": "A Service is one fixed name for some Pods. A network policy lists who may call them."}],
    "warmup": {
        "q": "The main certificate of a mesh ended five minutes ago. No program was changed or started again. What does `kubectl get pods` show?",
        "options": ["All Pods `Running`, as on each other day", "All Pods `CrashLoopBackOff`", "No Pods, because Kubernetes removed them", "All Pods `Pending`"],
        "answer": 0,
        "why": "We tried it: `2/2` and `Running` for each Pod. The programs are healthy. Only new lines between the proxies fail, and this list does not look at them."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares a mesh with a traffic light. In a village with one street, it needs power, a yearly check and a repair service, and it helps nobody. At a large crossing, it is worth all of this. The light is the mesh, the village is Rowboat, and the crossing is a company with many teams. This picture stops at one place. A light with no power lets careful drivers pass, but a mesh with an ended certificate refuses new lines.",
    "in_your_world": "You meet this in each tool that makes its own certificates at the install: a mesh, a database with TLS, the cluster itself. Many of these certificates are good for one year. Nothing warns you in the daily work, and then they stop on one day. You also meet the question of this lesson in a meeting, when somebody says: \"the large companies all have a mesh\". Ask then: which problem of ours does it solve, and who looks after it?",
    "mistake": "The usual mistake is to install a mesh on one afternoon with the short command, because it is so easy. It works at once, so nobody writes down who owns it and when its anchor ends. One year later, nobody remembers. Before the install, write three lines: the problem, the owner, the end date.",
    "compare": {
        "title": "Three papers with an end date",
        "head": ["Question", "Trust anchor", "Issuer", "Name of a proxy"],
        "rows": [["Who signed it?", "It signed itself", "The trust anchor", "The issuer"],
                 ["Where is its key?", "In a safe, not in the cluster", "In the cluster", "Only in the proxy"],
                 ["How long does it live?", "365 days, or as you choose", "365 days, or as you choose", "24 hours"],
                 ["What if somebody steals its key?", "All proxies need a new anchor", "It is good until the issuer ends. So choose a short life", "It is good for one day at most"]],
        "note": "The lives are the normal values of Linkerd, from its documentation."},
    "worked": {
        "title": "Decide for three companies",
        "steps": [
            {"say": "You get three descriptions. For each one, you look for a problem first, then for an owner, and only then for a tool. The companies are examples."},
            {"say": "Company 1 has five programs in one language, and one team. Sometimes a slow program holds all others. The problem is real, but a time limit in the code solves it.", "code": "5 programs, 1 team, slow calls      time limit in the code", "lang": "text"},
            {"say": "Company 2 has twelve programs. A customer asks: is the text between your machines encrypted? The words are \"between your machines\", not \"from program to program\". The network plugin can encrypt this way, so you look there first.", "code": "12 programs, open text on the way   encryption in the network plugin", "lang": "text"},
            {"say": "Company 3 has eighty programs, nine teams and four languages. A new rule asks for a proven name and encryption in each call. Two people can look after the platform."},
            {"say": "Here, eighty programs in four languages need the same work. One mesh is less work, and it has owners. So the answer is yes, with one namespace first.", "code": "80 programs, 9 teams, a new rule    mesh, one namespace first", "lang": "text"},
            {"say": "Now change one fact: company 3 has nobody with time for the platform. The problem stays, but the mesh has no owner. First find the owner, and only then install the mesh."}]},
    "lab": {
        "title": "Change the anchor with no pause", "minutes": 30,
        "files": ["labs/rowboat/certificates.sh", "labs/rowboat/rowboat.yaml", "labs/rowboat/linkerd-values.yaml"],
        "run": T0["code"]["src"].replace('certs "20 minutes"', 'old "2 days"').replace("certs/", "old/").replace("kubectl get pods\ncurl", "kubectl scale deployment --all --replicas=2\nkubectl rollout status deployment --timeout=180s\ncurl"),
        "steps": ["Run the box. It builds the lab again, with a life of two days and two copies of each program. Then rent a boat each second in a second terminal: `while sleep 1; do curl -s localhost:8600/rent; done`.",
                  "Make new files in the folder `new`. Then put the two anchors into one file: `cat old/ca.crt new/ca.crt > both.crt`.",
                  "Give Linkerd only this bundle: `linkerd upgrade --identity-trust-anchors-file both.crt | kubectl apply -f -`. Start the programs again, and wait until `kubectl get pods` shows only the six new Pods. Now each proxy believes both anchors.",
                  "Give Linkerd the new issuer with its key, and the same bundle. Start the programs again, and wait for the six new Pods.",
                  "Give Linkerd only `new/ca.crt` as its anchor, and start the programs again. Count the errors in the second terminal. Then remove the cluster with `kind delete cluster --name rowboat`, and delete the folders `old`, `new` and `certs`."],
        "hints": ["For step 4, give `linkerd upgrade` three files: `both.crt` with `--identity-trust-anchors-file`, and the two new issuer files with the names of the box.",
                  "You need no `--force`. When Linkerd refuses, some old Pods are still there. They do not end at once after a restart, so wait ten seconds and try again.",
                  "Ctrl+C stops the second terminal. After each upgrade, wait with `linkerd check` before you start the programs again.",
                  "Two copies are necessary, because a program with one copy can have a short gap at each restart."],
        "done_when": "`linkerd check --proxy` has no line about a wrong anchor, and the new end date is in one year. Also, @ROTDONE@"},
    "drill": {
        "title": "Write a route from memory", "minutes": 5,
        "prompt": "Close this page. Write an HTTP route for the service `booking` on port 80. 95 of 100 calls go to `booking`, and 5 go to `booking-v2`. Then compare your lines with the answer.",
        "answer": {"lang": "yaml", "src": "apiVersion: gateway.networking.k8s.io/v1\nkind: HTTPRoute\nmetadata:\n  name: booking-canary\nspec:\n  parentRefs:\n    - group: \"\"\n      kind: Service\n      name: booking\n      port: 80\n  rules:\n    - backendRefs:\n        - name: booking\n          port: 80\n          weight: 95\n        - name: booking-v2\n          port: 80\n          weight: 5"}},
    "recap": ["When the trust anchor of a mesh ends, all names under it end at the same second.",
              "The programs still run, and open lines still work. New lines and new Pods fail.",
              "Linkerd renews the names of the proxies each day. The issuer and the anchor are your work.",
              "One HTTP route with a service as its parent works in Linkerd and in Istio.",
              "A mesh costs time in each call, memory in each Pod, and the time of a person. Measure the first two yourself.",
              "Name the problem and the owner first. With no problem or no owner: no mesh yet."],
    "quiz": [
        {"q": "The anchor of a mesh ended one hour ago. The checkout calls the stock each second, and all is well. The newsletter calls it one time each hour, and it fails. Why?",
         "options": ["The newsletter has a wrong name", "The checkout still uses an open line. The newsletter needs a new line", "The mesh protects only the checkout", "The stock has too many calls"],
         "answer": 1, "why": "The proxies show their papers only at the start of a line. A busy line stays open, so it works after the end. A quiet line is closed, and a new one needs valid papers."},
        {"q": "Your team sees that the anchor ended. A person wants to start all Pods again, at once. What happens?",
         "options": ["All Pods get new names, and all is well", "Nothing changes at all", "The new Pods get no name and do not start, so the fault can grow", "Kubernetes makes a new anchor"],
         "answer": 2, "why": "A new proxy asks the issuer for a name. The issuer ended with the anchor, so it signs nothing. First give Linkerd new files, and start the Pods after that."},
        {"q": "Five calls need 2, 2, 2, 3 and 41 milliseconds. Which sentence is true?",
         "options": ["The median is 2, and the average is 10", "The median is 10, and the average is 2", "The median and the average are 10", "The median is 41, because it is the slow end"],
         "answer": 0, "why": "In order, the third of five calls needed 2 milliseconds: this is the median. The sum is 50, so the average is 10. No call needed 10 milliseconds, so the average describes no real call."},
        {"q": "A team has six programs, one language, and one problem: a slow service holds all the others. Nobody has time for a new tool. What do you recommend?",
         "options": ["Istio, because it has the most rules", "Linkerd, because its proxy is small", "Cilium, because it has no proxy in the Pod", "A time limit in the code of each caller"],
         "answer": 3, "why": "The problem is a call that waits with no end, and a time limit solves it. A mesh solves it too, but it needs an owner, and this team has none."},
        {"q": "The payments are in a mesh with strict mutual TLS, and all certificates are valid. May the newsletter call them?", "from": "d59",
         "options": ["Yes, until an authorization policy says who may call", "No, because the newsletter has no certificate", "No, because mutual TLS allows only the checkout", "Only when the newsletter is in the same Pod"],
         "answer": 0, "why": "Mutual TLS proves who calls. It does not say who may call. This is the work of an authorization policy, with the names of the good callers."}],
    "terms": [
        {"term": "Linkerd", "plain": "A service mesh with a small proxy of its own in each Pod. It encrypts the calls from the start."},
        {"term": "Trust anchor", "plain": "The certificate that each proxy believes with no proof. Its other name is root certificate."},
        {"term": "Issuer", "plain": "A certificate with its key in the cluster. The anchor signed it, and it signs the names of the proxies."},
        {"term": "Trust bundle", "plain": "The list of the anchors that a proxy believes. It can have two during a change."},
        {"term": "Hop", "plain": "One stop of a call at a program on the way, for example at a proxy."},
        {"term": "Median and p99", "plain": "The median is the time in the middle of all calls in order. 99 of 100 calls are not slower than the p99."},
        {"term": "GAMMA route", "plain": "An HTTP route of the Gateway API with a service as its parent. It is good for calls inside the cluster."},
        {"term": "Cilium", "plain": "A network plugin that works with small programs in the kernel. It can also do parts of the work of a mesh."}],
    "commands": [
        {"cmd": "linkerd check", "what": "Test the mesh, with the end dates of its certificates."},
        {"cmd": "linkerd check --proxy", "what": "The same test, and also the proxies in all namespaces."},
        {"cmd": "linkerd identity -l app=boats", "what": "Show the certificate of the proxies with this label."},
        {"cmd": "kubectl logs deploy/app -c linkerd-proxy", "what": "Read the log of the proxy, not of the program."},
        {"cmd": "openssl x509 -noout -enddate -in ca.crt", "what": "Print the last day of a certificate file."},
        {"cmd": "linkerd upgrade --identity-trust-anchors-file both.crt", "what": "Print the files of Linkerd with a new trust bundle. Give them to `kubectl apply -f -`."},
        {"cmd": "linkerd diagnostics proxy-metrics deploy/boats", "what": "Show all numbers of one proxy, for example its memory."},
        {"cmd": "linkerd uninstall", "what": "Print all parts of Linkerd. Give them to `kubectl delete -f -`."}],
    "explain_back": {
        "prompt": "A friend says: \"Our mesh is broken since this morning, but all Pods are green, and half of the calls work. This makes no sense.\" Explain what can be the cause, how to check it, and what your friend must not do.",
        "answer": "Maybe the trust anchor of the mesh ended. The programs are healthy, so the Pods are green. Proxies show their certificates only when they open a line, so lines from before the end still work, and new lines fail. The check of the mesh shows the end date, and the log of a proxy says that a certificate expired. My friend must not start the Pods again now, because new Pods get no name. First come a new anchor and a new issuer, then the restart."},
    "interview": [
        {"q": "Why does a mesh use a trust anchor and an issuer, and not one certificate?",
         "a": "New proxies need signatures all the time, so a key must be in the cluster. If this is the key of the anchor and somebody steals it, all proxies need a new anchor. With an issuer, the key of the anchor can stay outside. I give the issuer a short life and change it often. So a stolen one is soon too old, and the anchor in the proxies stays."},
        {"q": "How do you measure what a mesh costs?",
         "a": "I send the same calls with and without the mesh, on the same machine, some times in turns. I compare the median and the p99, because the average hides both. Then I read the memory of an idle proxy and multiply it by the number of Pods. At last, I count the hours of people for updates, certificates and incidents."},
        {"q": "When do you say no to a service mesh?",
         "a": "When nobody can name a problem that a smaller tool does not solve, or when the mesh has no owner. For a few services of one team, a time limit in the code, network policies and one entrance with TLS are often enough. I write down what can change my answer, and I look at it again later."},
        {"q": "What is good about a GAMMA route?",
         "a": "It is a normal HTTP route of the Gateway API, with a service as its parent. More than one mesh reads it, so I do not write the route again when I change the mesh. The limits are the version of the Gateway API and the special settings of each mesh."}],
    "deeper": {"minutes": 8, "body": """Can a tool renew the certificates for you? Yes, a large part. cert-manager is a program for Kubernetes that makes and renews certificates. It can sign a new issuer before the old one ends, and nobody has to do this by hand.

The anchor is harder. All proxies must believe the new one before anybody uses it, so the change has an order and needs restarts. The documentation of Linkerd says that a person must still start this work.

Can a metric warn you? Yes: each proxy shows when its own name ends:

```bash
linkerd diagnostics proxy-metrics deploy/boats \\
  | grep ^control_identity_cert_expiration
```

The value is a time in seconds since the start of 1970. In a healthy mesh, it is always in the future, by 24 hours at most. When it comes near to the present, Linkerd does not renew the names any more. An alarm on this number rings before the customers feel it.

For a test, we also installed Linkerd with no files of our own. Its one certificate, which is anchor and issuer, and the papers of its three webhooks, had an end 365 days later. So a team that never looks loses all of them on the same day.

@FORTY@"""},
    "sources": [
        {"title": "Linkerd: automatic mutual TLS", "url": LI + "features/automatic-mtls/"},
        {"title": "Linkerd: replace ended certificates", "url": LI + "tasks/replacing_expired_certificates/"},
        {"title": "Linkerd: releases and versions", "url": "https://linkerd.io/releases/"},
        {"title": "Gateway API: routes inside a mesh", "url": GW + "mesh/mesh-overview/"},
        {"title": "Cilium: service mesh", "url": CI + "network/servicemesh/"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d60.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 3): L["sections"][n - 1]["try"]["code"]["in"] = "rowboat"
t = json.dumps(L, indent=1, ensure_ascii=False)
for k, v in json.loads((ROOT / "brief/runs/d60/numbers.json").read_text())["page"].items():
    assert f"@{k}@" in t, k
    t = t.replace(f"@{k}@", json.dumps(v, ensure_ascii=False)[1:-1])
import re
assert not re.search(r"@[A-Z0-9]+@", t), re.findall(r"@[A-Z0-9]+@", t)
out = ROOT / "content/lessons/d60.json"
out.write_text(t + "\n")
print("wrote", out.relative_to(ROOT))
