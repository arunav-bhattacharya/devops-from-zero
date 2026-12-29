"""Lesson d41, "A fixed name with a Service", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d41.py

Each number comes from a run on the test Mac (Apple silicon, macOS 27, Docker 29.5.3, kind 0.33.0 with three nodes, Kubernetes 1.37.0, kubectl 1.34.1).
The scripts and the logs: brief/runs/d41/. The film: videos/story/d41. The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d41_fig import F3
K = "https://kubernetes.io/docs/"
N = K + "concepts/services-networking/"
LAB = ROOT.parent / "labs/bookshop-shop"
FILE = lambda f: (LAB / f).read_text().rstrip()

S1 = """Make the night on your own cluster first. You write the address of a Pod into a setting, and then you take its server away.

The lab is the shop of [the lesson about Deployments](#d40), with some new files. The price service is a small program with two copies. The shop has the version 1.3, and it has one more setting: `PRICES_URL`. `book.py` in the image opens the page of the cookbook and prints it.

This cluster has three nodes, so that you can take one away. The two nodes for your apps have the names `bookshop-worker` and `bookshop-worker2`.

On this morning, three answers of Sam did not fit together:

```text
$ kubectl get pods -l app=prices
NAME                      READY   STATUS
prices-7b58554d9f-4wgmk   1/1     Running
prices-7b58554d9f-55t25   1/1     Running
$ kubectl exec deployment/bookshop -- python book.py
Cookbook: no price
$ kubectl logs deployment/bookshop --tail=2
no price from http://10.244.1.3:8000: <urlopen error timed out>
/cookbook 200
```

The columns `RESTARTS` and `AGE` are left out here. The last line has the status 200. The shop shows the page also without a price, so no check and no alarm saw the fault. The option `-o wide` shows the addresses of today:

| Pod | Address | Node |
|---|---|---|
| The lost one | 10.244.1.3 | `bookshop-worker` |
| `prices-7b58554d9f-4wgmk` | 10.244.3.6 | `bookshop-worker2` |
| `prices-7b58554d9f-55t25` | 10.244.3.2 | `bookshop-worker2` |

Each node has a range of its own. Here, `bookshop-worker` has all addresses that begin with `10.244.1.`, so a Pod on another node always gets a different address. A new Pod on the same node got the next free number in our run.

The words address, port and DNS come from [Names, addresses and ports](#d10)."""

S2 = """Be careful with this word. On a Linux server, a service is a program that runs all the time: [Users, permissions and services](#d06). In Kubernetes, a Service is an object: a fixed name and a fixed address for a group of Pods. No program runs for it. In this lesson, the large S means the object, and "price service" is the name of our app.

A Service file is short, because it has only a question and two ports:

```yaml prices-service.yaml:7
""" + FILE("prices-service.yaml") + """
```

Lines 6 and 7 are the selector. It must be the same as a label in the Pod template, not as the name of the Deployment. If the selector has two labels, a Pod needs both.

From this question, a controller makes the EndpointSlice. Kubernetes puts the name of the Service on it as a label, so you can ask for the list of one Service:

```text
$ kubectl get endpointslices -l kubernetes.io/service-name=prices
NAME           ADDRESSTYPE   PORTS   ENDPOINTS               AGE
prices-55xcf   IPv4          8000    10.244.3.6,10.244.3.2   1s
```

This table has a trap. The column `ENDPOINTS` shows each Pod that fits, also a Pod that is not ready. We told one copy to say no to its readiness check:

| Command | What it showed with one copy not ready |
|---|---|
| `kubectl get endpointslices` | Two addresses |
| `kubectl describe service prices` | One address: only the ready copy |
| 20 calls from the shop | All 20 went to the ready copy |

So use the first command for the question "does the label fit?", and the second one for "who gets calls now?".

The label also works in the other direction. We changed the label of one running Pod to `app=old`. The Pod went on, but its address left the list, and the Deployment made a new copy. This is a way to look at a bad copy in peace, without customers."""

S3 = """Follow one call with your own commands. Each part of the way has one that shows it.

First, the name. The kubelet writes a file into each Pod, and this file says where names are looked up:

```text
$ kubectl exec deployment/bookshop -- cat /etc/resolv.conf
search default.svc.cluster.local svc.cluster.local cluster.local
nameserver 10.96.0.10
options ndots:5
```

The address 10.96.0.10 is a Service too: `kube-dns` in the namespace `kube-system`. The line `search` has the endings that the lookup tries after a short name. So `prices` becomes `prices.default.svc.cluster.local`.

A Pod in the namespace `test` has other endings, so there the short name leads to nothing:

| A Pod in `test` calls | Answer |
|---|---|
| `prices` | `Name or service not known` |
| `prices.default` | 22 euros |
| `prices.default.svc.cluster.local` | 22 euros |

Be careful when `test` has a Service `prices` too. Then the short name finds that one, with no error.

Then the choice. kube-proxy writes the rules on each node. In a kind cluster, you can read them. This is another run with other addresses, and the lines are shorter here:

```text
$ docker exec bookshop-worker iptables-save | grep 'default/prices ->'
... "default/prices -> 10.244.1.3:8000" --mode random --probability 0.5...
... "default/prices -> 10.244.2.2:8000" ...
```

A connection is an open line between two programs. It can carry one call, or many calls one after the other. The first rule takes half of the new connections, and the second one takes the rest. Linux remembers the choice until the connection ends. So a program that keeps one connection open stays at one Pod, as the figure shows. Database pools and gRPC do this.

At last, the answer. The Service has the port 80, and the Pod has the port 8000:

| Field | Where it is | Here |
|---|---|---|
| `port` | At the Service. The callers use it | 80 |
| `targetPort` | At the Pod. The app listens there | 8000 |
| `nodePort` | On each node, only for NodePort and LoadBalancer | none |

If you leave `targetPort` out, it is the same number as `port`."""

S4 = """Write the name into the setting, and then prove it with a delete.

```yaml bookshop-prices.yaml:5
          env:
            - name: BASKET_HOST
              value: basket
            - name: PRICES_URL
              value: http://prices
```

The basket always had a Service, and you see it in line 3: there is a name, and no number. In the lab, this state of the file has the name `bookshop-prices.yaml`. In the film, Sam has only one file, `bookshop.yaml`.

Now the test. We deleted both Pods and watched the list. The seconds begin at the delete:

| Seconds | Old addresses | New addresses |
|---|---|---|
| 0 | both not ready | none |
| 1 | both not ready | two, not ready |
| 1.5 | both not ready | one ready |
| 2 | both not ready | two ready |
| 3.4 | gone | two ready |

In another run, a small client asked for the price ten times each second. We deleted both Pods three times, and made three rollouts. All 897 calls got a price.

Why is there no gap? When no Pod of the list is ready, the rules use the old Pods that still answer. Our app helps: it goes on for three seconds after the stop signal. An app that stops at once can have a gap here.

The ClusterIP stayed the same: 10.96.192.174 before and after. It belongs to the Service, not to the Pods. But when we deleted the Service itself and made it new, it had another address. So write the name into your settings, and never the ClusterIP."""

S5 = """The error text of the caller shows you the place of the fault, before you look at any object:

| The caller says | Look here |
|---|---|
| `Name or service not known` | The name of the Service, or its namespace |
| `Connection refused` | The list is empty, or `targetPort` is wrong |
| `timed out` | The address is gone, or a NetworkPolicy stops the call |

We made each of these faults on purpose, and these were the answers in our cluster. One case is mixed: with a NetworkPolicy in front of the Pods, a wrong `targetPort` also gives `timed out`, because the policy stops the call first.

With the wrong letter, the Service looks normal, and the list does not:

```text
$ kubectl get service prices
NAME     TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)   AGE
prices   ClusterIP   10.96.192.174   <none>        80/TCP    37s
$ kubectl get endpointslices
NAME           ADDRESSTYPE   PORTS     ENDPOINTS    AGE
basket-hjrqh   IPv4          6379      10.244.3.7   2m9s
kubernetes     IPv4          6443      172.23.0.4   6m14s
prices-55xcf   IPv4          <unset>   <unset>      37s
```

`<unset>` means: no address. Now you compare two texts, the selector and the labels:

```text
$ kubectl get service prices -o jsonpath='{.spec.selector}'
{"app":"price"}
$ kubectl get pods --show-labels -l app=prices
NAME                      READY   STATUS    RESTARTS   AGE   LABELS
prices-7b58554d9f-jnc4s   1/1     Running   0          14s   app=prices,...
```

An empty list has one more normal cause: a Deployment with zero copies. We tried this too, and the caller got the same `Connection refused`.

There is a third case, and it is harder to see. The list has addresses, but all Pods say no to their readiness check. Then `kubectl get endpointslices` looks full, and `kubectl describe service` shows no address. The next step is the Pods, not the Service.

Ask always from the place of the caller, so from a Pod in the same namespace. A call from your laptop cannot reach a ClusterIP, and its error tells you nothing about the Service."""

S6 = """Close the door of the price service with one file. It has three questions: whose door, who can come in, and on which port.

```yaml prices-callers.yaml:14
""" + FILE("prices-callers.yaml") + """
```

- Lines 6 to 8: the policy is for the Pods with `app: prices`.
- Line 9: it is about incoming calls. Outgoing calls stay as they are.
- Lines 10 to 16: the allowed callers and the port.

The port is the port of the Pod, 8000. We tried it with 80, the port of the Service, and then the shop too got `timed out`.

These rules decide who can come in:

- A Pod with no policy is open for all.
- As soon as one policy names a Pod, only the allowed callers can reach it.
- Policies only add callers. No policy can say "never this one".
- Calls from the node of the Pod are always allowed. So the readiness checks of the kubelet go on.

Two limits are important. First, Kubernetes only stores the policy. The network of the cluster must apply it. If it does not, the policy does nothing, and you get no error. kind supports them, and the box proves it. Second, the policy believes a label. We started the stranger again with the label `app=bookshop`, and it got the price:

```text
$ kubectl run stranger --image=bookshop:1.3 --labels=app=bookshop \\
    --rm -i --restart=Never --quiet -- python calls.py
22 euros
```

So a policy is only as good as the rule who can start Pods in your cluster. [Istio: who may call whom](#d59) goes on from here, with an identity that a label cannot copy."""

S7 = """Choose the smallest type that does the job. You write it as `type` below `spec`, and with no line it is ClusterIP.

| Type | Who can call | Our cluster on a laptop |
|---|---|---|
| ClusterIP | Pods in the cluster | 22 euros from the shop |
| NodePort | Each one who reaches a node, on a port from 30000 to 32767 | 22 euros on all three nodes |
| LoadBalancer | The internet, through your cloud | `EXTERNAL-IP` stays `<pending>` |

The third line is not a fault: kind has no cloud that can give an address. In a cloud, each LoadBalancer costs money. So most teams put one door in front of many ClusterIP Services: [One door for all apps](#d44).

For one short look from your laptop, you need none of these types: `kubectl port-forward service/prices 8080:80`. But this command takes one Pod and stays there. Our six calls all got their answer from the same copy, so it is no test of the choice.

Do this:

- Write the name of the Service into the settings. Add the namespace when the caller is in another one.
- Read the list of a new Service one time, before the first caller uses it.
- Give each app a label of its own.
- Delete a Pod in the test cluster, and look at the caller.

Do not do this:

- Do not copy an address from `kubectl get pods -o wide` into a file.
- Do not write a ClusterIP into a file. A new Service gets a new one.
- Do not think that a namespace closes a door. With no policy, a Pod in `test` can call `prices.default`.

Two containers on one computer do not need Kubernetes for this. The network of Docker Compose gives them names too: [One file starts the app](#d21)."""


def step(title, minutes, steps, expect, src, name="Terminal"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": name, "src": src}}


STR = "kubectl run stranger --image=bookshop:1.3 --rm -i --restart=Never --quiet -- python calls.py"
T1 = step("Make the night", 15,
    ["Open Docker Desktop, and open the folder `labs/bookshop-shop` in the terminal. If you have a cluster `bookshop` from before, delete it.",
     "Run the first eight lines of the box. They make a cluster with three nodes, wait until all three are ready, make two images and the price service, and show its addresses. The cluster gets the image of the basket itself.",
     "Run the next two lines. The first one keeps the address of the copy on `bookshop-worker` as `$ip`. The second one writes it into a new file, `my-address.yaml`.",
     "Open this file: the address stands in the last setting. In our run it was 10.244.1.3.",
     "Run the next four lines. They start the basket and the shop, wait for them, and open the page of the cookbook.",
     "Run the last four lines. They take the server away, bring it back empty, wait for the shop, and open the page again."],
    "Before the night: `Cookbook: 22 euros`. After it: `Cookbook: no price`, and `kubectl get pods` shows only healthy Pods.",
    "kind create cluster --name bookshop --config cluster.yaml --wait 90s\nkubectl wait --for=condition=Ready node --all --timeout=90s\ndocker build -t prices:1.0 -f Dockerfile.prices --target prices .\ndocker build -t bookshop:1.3 -f Dockerfile.prices --target shop .\nkind load docker-image prices:1.0 bookshop:1.3 --name bookshop\nkubectl apply -f basket.yaml -f prices.yaml\nkubectl rollout status deployment/prices\nkubectl get pods -l app=prices -o wide\nip=$(kubectl get pods -l app=prices --field-selector spec.nodeName=bookshop-worker -o jsonpath='{.items[0].status.podIP}')\nsed \"s/10.244.1.3/$ip/\" bookshop-address.yaml > my-address.yaml\nkubectl apply -f my-address.yaml\nkubectl rollout status deployment/basket\nkubectl rollout status deployment/bookshop\nkubectl exec deployment/bookshop -- python book.py\nkubectl drain bookshop-worker --ignore-daemonsets\nkubectl uncordon bookshop-worker\nkubectl rollout status deployment/bookshop\nkubectl exec deployment/bookshop -- python book.py")
T2 = step("Give the Pods a Service", 6,
    ["Run the first three lines of the box. Compare the addresses in the list with those of the Pods.",
     "Run the fourth line. One copy takes a break: its readiness check now says no.",
     "Run the next three lines. `sleep 10` waits ten seconds, because the check must fail three times first. Find the difference between the two answers.",
     "Run the last line. It waits until both copies are ready. The break ends alone, after about one minute."],
    "With the break, the EndpointSlice still shows two addresses. `Endpoints:` in the output of `describe` shows only one.",
    "kubectl apply -f prices-service.yaml\nkubectl get endpointslices -l kubernetes.io/service-name=prices\nkubectl get pods -l app=prices -o wide\nkubectl exec deployment/prices -- touch /tmp/pause\nsleep 10\nkubectl get endpointslices -l kubernetes.io/service-name=prices\nkubectl describe service prices\nkubectl wait --for=condition=Ready pod -l app=prices --timeout=90s")
T3 = step("Follow the name and the choice", 6,
    ["Run the first line of the box, and compare the address with the second line.",
     "Run the third line. It calls the name from the namespace `default` 20 times, with a new connection each time.",
     "Run the fourth line. It makes the same 20 calls through one connection.",
     "Run the last three lines. They make the namespace `test`, and call the short name and the longer name from there."],
    "The two addresses are the same. The first 20 calls go to both copies, and the second 20 go to one copy. From `test`, only `prices.default` gets the price.",
    "kubectl exec deployment/bookshop -- python -c \"import socket; print(socket.gethostbyname('prices'))\"\nkubectl get service prices\nkubectl exec deployment/bookshop -- python calls.py 20\nkubectl exec deployment/bookshop -- python calls.py 20 one\nkubectl create namespace test\nkubectl run caller -n test --image=bookshop:1.3 --rm -i --restart=Never --quiet -- python calls.py\nkubectl run caller -n test --image=bookshop:1.3 --rm -i --restart=Never --quiet -- python calls.py 1 prices.default")
T4 = step("Repair the shop, and delete the Pods", 6,
    ["Run the first line of the box. The address goes out, and the name comes in.",
     "Run the next four lines. They send the file, wait for the new copies, and open the page. `sleep 5` gives the old copies the time to go.",
     "Run the next three lines. They delete both copies, wait until the new ones are ready, and show them.",
     "Run the last line."],
    "Both times `Cookbook: 22 euros`. The two new Pods have new names and new addresses, and you changed no setting between the two answers.",
    "kubectl diff -f bookshop-prices.yaml\nkubectl apply -f bookshop-prices.yaml\nkubectl rollout status deployment/bookshop\nsleep 5\nkubectl exec deployment/bookshop -- python book.py\nkubectl delete pod -l app=prices\nkubectl rollout status deployment/prices\nkubectl get pods -l app=prices -o wide\nkubectl exec deployment/bookshop -- python book.py")
T5 = step("Take one letter away", 5,
    ["Run the first three lines of the box. `sleep 2` waits until each node knows the change. The page has no price again.",
     "Run the next line, and read the reason in the log.",
     "Run the next two lines. Compare the empty list with the labels of the Pods.",
     "Run the last three lines. They send the correct file, wait two seconds, and show the list."],
    "The log says `Connection refused`. The list of `prices` shows `<unset>`, and after the correct file, it has two addresses.",
    "kubectl apply -f prices-service-wrong.yaml\nsleep 2\nkubectl exec deployment/bookshop -- python book.py\nkubectl logs -l app=bookshop --tail=2\nkubectl get endpointslices\nkubectl get pods -l app=prices --show-labels\nkubectl apply -f prices-service.yaml\nsleep 2\nkubectl get endpointslices -l kubernetes.io/service-name=prices")
T6 = step("Close the door", 6,
    ["Run the first line of the box. A stranger asks for the price.",
     "Run the next two lines. They send the policy, and `sleep 5` waits until each node works with it.",
     "Run the next line. The stranger asks again, and it waits for three seconds.",
     "Run the last line. The shop asks."],
    "The stranger first gets `22 euros`, and then `no answer from prices: timed out`. The shop still gets `Cookbook: 22 euros`.",
    STR + "\nkubectl apply -f prices-callers.yaml\nsleep 5\n" + STR + "\nkubectl exec deployment/bookshop -- python book.py")
T7 = step("Read the Services of a cluster", 3,
    ["Run the first line of the box, and read the name of the cluster.",
     "Run the second line. Look for types that are open to the outside.",
     "Run the third line. Which namespaces have a policy?"],
    "Four Services, all with the type ClusterIP: `basket`, `kubernetes`, `prices` and `kube-dns`. One policy: `prices-callers`. In a cluster at work, each NodePort and each LoadBalancer in the list needs a reason.",
    "kubectl config current-context\nkubectl get services -A\nkubectl get networkpolicies -A")

FILM = "The film and the lesson diagram show this picture already. "
SVC = {"title": "Kubernetes: Service", "url": N + "service/", "kind": "docs"}
SECTIONS = [
    {"h": "An address that is gone", "steps": [1, 4], "still": "3.96", "body": S1, "try": T1, "no_figure": FILM + "The part adds the lab and the exact answers.",
     "q": "All Pods are healthy, and the shop has no price. How is this possible?", "next": "How do many Pods with new addresses get one name?",
     "refs": [{"title": "Kubernetes: networking, Services and load balancing", "url": N, "kind": "docs"}]},
    {"h": "One name for many Pods", "steps": [5, 9], "still": "9.96", "body": S2, "try": T2, "no_figure": FILM + "What each command shows is a table.",
     "q": "How do many Pods with new addresses get one name?", "next": "How does a call get from the name to one of the Pods?",
     "refs": [SVC, {"title": "Kubernetes: EndpointSlices", "url": N + "endpoint-slices/", "kind": "docs"}]},
    {"h": "The way of a call", "steps": [10, 14], "still": "14.96", "body": S3, "figure": F3, "try": T3,
     "q": "How does a call get from the name to one of the Pods?", "next": "Does the shop see it when the Pods change?",
     "refs": [{"title": "Kubernetes: virtual IPs and kube-proxy", "url": K + "reference/networking/virtual-ips/", "kind": "docs"}, {"title": "Kubernetes: DNS for Services and Pods", "url": N + "dns-pod-service/", "kind": "docs"}]},
    {"h": "The repair", "steps": [15, 17], "still": "17.96", "body": S4, "try": T4, "no_figure": "The list, second by second, is a table.",
     "q": "Does the shop see it when the Pods change?", "next": "The Service is there, but nobody answers. Where do you look?",
     "refs": [{"title": "Kubernetes: conditions in an EndpointSlice", "url": N + "endpoint-slices/#conditions", "kind": "docs"}]},
    {"h": "When the list is empty", "steps": [18, 18], "still": "18.96", "body": S5, "try": T5, "no_figure": "Errors and their places are a table.",
     "q": "The Service is there, but nobody answers. Where do you look?", "next": "The name helps each app in the cluster. Who may use it?",
     "refs": [{"title": "Kubernetes: find the fault in a Service", "url": K + "tasks/debug/debug-application/debug-service/", "kind": "docs"}]},
    {"h": "Who may call", "steps": [19, 20], "still": "20.96", "body": S6, "try": T6, "no_figure": FILM + "Here is the complete file.",
     "q": "The name helps each app in the cluster. Who may use it?", "next": "When do you need which type of Service?",
     "refs": [{"title": "Kubernetes: network policies", "url": N + "network-policies/", "kind": "docs"}]},
    {"h": "When you need it, dos and don\u2019ts", "steps": [21, 23], "still": "22.96", "body": S7, "try": T7, "no_figure": "The types are a table, and two lists of rules have no relation to draw.",
     "q": "When do you need which type of Service?", "next": "The name `prices` now stands in the Deployment file, and so do all other settings. How do you change a setting without a change of this file? The lesson [Settings: ConfigMap and Secret](#d42) shows it.",
     "refs": [{"title": "Kubernetes: types of a Service", "url": N + "service/#publishing-services-service-types", "kind": "docs"}]},
]

L = {
    "id": "d41", "format": 2, "title": "A fixed name with a Service", "minutes": 80, "film": "d41-concept",
    "terminal": {"dir": "bookshop-shop", "branch": ""},
    "lead": "Sarah scans a cookbook in the supermarket, and the app of the bookshop shows no price. All Pods of the price service are healthy. But in the night, one address went away, and the shop still calls it.",
    "goal": "By the end, you can put a Service in front of your Pods, call it by name, and choose its callers.",
    "before": [
        {"id": "d40", "idea": "A Deployment keeps a number of equal Pods. A readiness check says if a Pod can work."},
        {"id": "d39", "idea": "A Pod has labels, and it stands in a namespace."},
        {"id": "d10", "idea": "DNS makes an address from a name. A port is the number of one program at an address."}],
    "warmup": {
        "q": "A Service has the selector `app: price`, and the Pods have the label `app: prices`. What does Kubernetes do when you send the Service?",
        "options": ["It refuses the file", "It makes the Service, and the Service finds no Pod", "It finds the Pods, because the names are almost the same", "It changes the label of the Pods"],
        "answer": 1,
        "why": "A label can be any word, so Kubernetes cannot know that this one is wrong. We tried it: the Service was there with its address, and each call was refused. The part \"When the list is empty\" explains it."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares a Service with the one number of a taxi company. The drivers change each shift, but the number in your phone stays the same. This picture stops at one place. At the company, a person answers and chooses a driver. A Service has nobody in the middle: rules on each node send the connection to a Pod.",
    "in_your_world": "You see this fault after an update of the cluster. A call worked for weeks, and now it ends with `timed out`, without a new version. Search the settings of your team for `10.`, `172.` and `192.168.`. In a review of a Service, put the selector and the labels of the Pod template side by side, and compare them letter by letter.",
    "mistake": "The usual mistake is to read `kubectl get service`, to see a name and an address, and to think that all is well. This output looks the same when no Pod is behind the Service. The proof is one step further: `kubectl get endpointslices`. No address means a wrong label or no Pods.",
    "compare": {
        "title": "Which address or name do you write into a setting?",
        "head": ["Question", "Address of a Pod", "ClusterIP", "Name of the Service"],
        "rows": [["A new Pod comes", "Wrong at once", "Still right", "Still right"],
                 ["The Service is made new", "No change", "Wrong", "Still right"],
                 ["Another cluster", "Wrong", "Wrong", "Still right"],
                 ["More than one copy", "One copy does all the work", "All copies", "All copies"],
                 ["Use it for", "A short test of one Pod", "A test without DNS", "Each setting"]],
        "note": "The basket of the shop had the third way from the start. So only the price was gone on this morning."},
    "worked": {
        "title": "The list is full, but nobody answers",
        "steps": [
            {"say": "After a change in the Service, the shop has no price. The cluster has no NetworkPolicy yet. You ask from the place of the caller.",
             "code": "$ kubectl exec deployment/bookshop -- python calls.py\nno answer from prices: [Errno 111] Connection refused", "lang": "text"},
            {"say": "The name was found, so DNS is good. `refused` means: an empty list, or a wrong port. Look at the list.",
             "code": "$ kubectl get endpointslices -l kubernetes.io/service-name=prices\nNAME           ADDRESSTYPE   PORTS   ENDPOINTS               AGE\nprices-xnqpl   IPv4          8080    10.244.2.9,10.244.1.9   2m14s", "lang": "text"},
            {"say": "Two addresses are there, so the label is right. But read the column `PORTS`: 8080. Now ask one Pod directly, at its address and at the port of the app.",
             "code": "$ kubectl exec deployment/bookshop -- python calls.py 1 10.244.1.9:8000\n22 euros", "lang": "text"},
            {"say": "The Pod answers on 8000, so the app is good. The fault is between the Service and the Pod: `targetPort` says 8080."},
            {"say": "Write 8000 into the file, send it, and ask by name again.",
             "code": "$ kubectl apply -f prices-service.yaml\nservice/prices configured\n$ kubectl exec deployment/bookshop -- python calls.py\n22 euros", "lang": "text"},
            {"say": "You went from the caller to the Pod: name, list, port, app. This order works for each Service."}]},
    "lab": {
        "title": "Three faults on one way", "minutes": 20,
        "files": ["labs/bookshop-shop/task-search.yaml"],
        "run": "kubectl apply -f task-search.yaml",
        "steps": ["Use the cluster of the boxes. Start the search service with the command above. Both copies run.",
                  "Ask from the shop: `kubectl exec deployment/bookshop -- python calls.py 1 search`. Write the error text into your notes.",
                  "Find the first fault and correct it in the file. Send the file, wait with `sleep 5`, and ask again.",
                  "Go on until the shop gets `22 euros`. Write one line for each fault: the error text, the command that showed the cause, the change.",
                  "Remove the cluster: `kind delete cluster --name bookshop`."],
        "hints": ["Read the list of `search` first. Which two texts must be the same?",
                  "The app listens on port 8000. Which two ports in the file belong to the Pod?",
                  "`timed out` after you corrected the Service means that a closed door is in the way. Read the last object of the file."],
        "done_when": "The command with `calls.py 1 search` prints `22 euros`, and your notes have three faults with their error texts."},
    "drill": {
        "title": "Write a Service with no help", "minutes": 5,
        "prompt": "Close this page. Write the file of a Service `reviews`. Its Pods have the label `app: reviews` and listen on port 3000. The callers use port 80, and only apps in the cluster call it. Then compare your file with the answer.",
        "answer": {"lang": "yaml", "src": "apiVersion: v1\nkind: Service\nmetadata:\n  name: reviews\nspec:\n  selector:\n    app: reviews\n  ports:\n    - port: 80\n      targetPort: 3000"}},
    "recap": ["A Pod address belongs to one Pod. The next Pod gets a new one.",
              "A Service gives a group of Pods one name and one ClusterIP.",
              "The selector is a question about labels, and the EndpointSlice is the answer.",
              "kube-proxy writes the rules, and a rule takes one Pod for each new connection.",
              "Another namespace needs the longer name: `prices.default`.",
              "With no NetworkPolicy, each Pod in the cluster can call all other Pods."],
    "quiz": [
        {"q": "`kubectl get service orders` shows a name and a ClusterIP, but each call is refused. What do you look at next?",
         "options": ["The log of CoreDNS", "The rules on the nodes", "The EndpointSlice of `orders`", "The number of nodes"],
         "answer": 2, "why": "The Service looks normal also with no Pod behind it. The list shows if an address is there, and on which port."},
        {"q": "The shop is in the namespace `web`. The Service `orders` is in the namespace `sales`, with port 80. What does the shop write?",
         "options": ["`http://orders.sales`", "`http://orders`", "`http://sales.orders`", "`http://web.orders`"],
         "answer": 0, "why": "First the name of the Service, then its namespace. The short name works only in the same namespace."},
        {"q": "A Service has `port: 80` and `targetPort: 8000`. A NetworkPolicy closes its Pods. Which port must the policy allow?",
         "options": ["80", "Both", "None, because the Service is open", "8000"],
         "answer": 3, "why": "The policy stands at the Pod, and the Pod listens on 8000. We tried 80, and the shop got no answer."},
        {"q": "A program opens one connection to a Service at its start and keeps it for hours. The Service has four Pods. Who gets the calls?",
         "options": ["All four Pods in turn", "One Pod", "The Pod with the least work", "Two Pods"],
         "answer": 1, "why": "The rule chooses when a connection begins. All calls on this connection go to the same Pod."},
        {"q": "One of three copies says `0/1`, and its container runs. What occurs with the calls to the Service?", "from": "d40",
         "options": ["The two ready copies get them", "One of three calls fails", "Kubernetes starts the container again", "All calls wait"],
         "answer": 0, "why": "A copy that is not ready stays in the list with a mark, and it gets no calls. The readiness check never starts a container again."}],
    "terms": [
        {"term": "Service", "plain": "An object that gives a group of Pods one fixed name and one fixed address. It is not a program that runs, as a service of Linux is."},
        {"term": "Selector", "plain": "The question of a Service: which Pods have this label?"},
        {"term": "EndpointSlice", "plain": "The list of the addresses of all Pods that fit, each one with the mark ready or not ready. An endpoint is the address of one Pod with its port."},
        {"term": "ClusterIP", "plain": "The fixed address of a Service. It works only in the cluster, and no program listens there. It is also the name of the normal type."},
        {"term": "kube-proxy", "plain": "A helper on each node. It writes the rules that send a call from the ClusterIP to a Pod."},
        {"term": "Cluster DNS", "plain": "The DNS server in the cluster, normally CoreDNS. It makes the ClusterIP from the name of a Service."},
        {"term": "targetPort", "plain": "The port on which the app in the Pod listens. The port of the Service itself is `port`."},
        {"term": "NetworkPolicy", "plain": "A list of the allowed callers for a group of Pods."}],
    "commands": [
        {"cmd": "kubectl get pods -l app=prices -o wide", "what": "Show the Pods with their addresses and nodes."},
        {"cmd": "kubectl get service prices", "what": "Show the type, the ClusterIP and the port. It does not show if a Pod is behind it."},
        {"cmd": "kubectl get endpointslices -l kubernetes.io/service-name=prices", "what": "Show the addresses of all Pods that fit, also of those that are not ready."},
        {"cmd": "kubectl describe service prices", "what": "Show the selector, and only the ready addresses."},
        {"cmd": "kubectl get pods --show-labels", "what": "Show the labels, to compare them with the selector."},
        {"cmd": STR, "what": "Start a Pod for one call, and delete it after that."},
        {"cmd": "kubectl port-forward service/prices 8080:80", "what": "Open the Service on your laptop for a short look. It takes one Pod."},
        {"cmd": "kubectl describe networkpolicy prices-callers", "what": "Show in words who can call, and on which port."},
        {"cmd": "kubectl drain bookshop-worker --ignore-daemonsets", "what": "Take all apps away from a node, as before an update."},
        {"cmd": "kubectl uncordon bookshop-worker", "what": "Allow new Pods on this node again."}],
    "explain_back": {
        "prompt": "A teammate says: \"Our price service runs on two Pods with fixed addresses, so we do not need a Service.\" What do you answer? Explain it with the bookshop.",
        "answer": "A Pod address is not fixed. It belongs to one Pod, and the next Pod gets a new one. In the bookshop, the address was right for three weeks. Then a server got an update, a new Pod came, and the shop had no price, although all Pods were healthy. A Service gives the Pods one name that stays. It finds them by their label, keeps a list of their addresses, and sends each connection to a ready one. The shop writes only the name `prices`."},
    "interview": [
        {"q": "What happens when a Pod calls a Service by its name?",
         "a": "The Pod asks the cluster DNS for the name and gets the ClusterIP. It opens a connection to this address. No program listens there. On the node, rules from kube-proxy take one address from the EndpointSlice and send the connection to this Pod, at the targetPort. The answer comes back the same way. The choice is for the connection, not for each call."},
        {"q": "A Service does not answer. How do you find the cause?",
         "a": "I start at the caller and read the error. If the name is not found, I look at the name and the namespace. If the connection is refused, I read the EndpointSlice. No address means a wrong label or no Pods. A wrong port there means a wrong targetPort. If it times out, I look for a NetworkPolicy or an old address."},
        {"q": "What is the difference between ClusterIP, NodePort and LoadBalancer?",
         "a": "ClusterIP is for calls in the cluster. NodePort also opens one port on each node, from 30000 to 32767. LoadBalancer also asks the cloud for an address outside. Each one has all of the type before it. For many web apps, I use ClusterIP and one common door in front of them."},
        {"q": "Are Pods in different namespaces separated from each other?",
         "a": "Not in the network. A namespace separates names and rights, but each Pod can call all other Pods. I need a NetworkPolicy for a border. And the network of the cluster must support it, so I test it with a Pod that must get no answer."}],
    "deeper": {"minutes": 6, "body": """Why does Kubernetes need an address that nobody has? Why does the name not give the addresses of the Pods directly?

It can do this. That is called a Service with no ClusterIP, or a headless Service: `clusterIP: None`. We made one with the name `prices-list` for the same Pods:

```text
$ kubectl exec deployment/bookshop -- python -c \\
    "import socket; print(socket.gethostbyname_ex('prices-list'))"
('prices-list.default...', [], ['10.244.2.2', '10.244.1.5'])
```

The DNS gives both addresses, and the caller must choose. A database with some copies needs this, because its client must know which copy it calls.

For normal apps, it has a problem that you know from [Names, addresses and ports](#d10): programs keep an old answer. Some ask only one time, at their start. Then they call an address that is gone, and you are back at the morning of Sam. The ClusterIP does not change, so an old answer is still right.

A second question: what do you do when one caller must always come back to the same Pod? Write `sessionAffinity: ClientIP` into the Service. We did not test this here. It is better when the app keeps its data in a database, because then each copy can answer.

And a third one: where do the rules stand? In our cluster, kube-proxy uses iptables, a part of Linux. nftables is the newer way. The documentation says that a later version of Kubernetes will take it as the normal way. For your files, nothing changes."""},
    "sources": [
        {"title": "Kubernetes: Service", "url": N + "service/"},
        {"title": "Kubernetes: EndpointSlices", "url": N + "endpoint-slices/"},
        {"title": "Kubernetes: DNS for Services and Pods", "url": N + "dns-pod-service/"},
        {"title": "Kubernetes: virtual IPs and kube-proxy", "url": K + "reference/networking/virtual-ips/"},
        {"title": "Kubernetes: network policies", "url": N + "network-policies/"}],
}

try: L["stage"] = json.loads((ROOT / "content/stage/d41.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
if __name__ == "__main__":
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (1, 3, 4, 5, 6): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-shop"
    t = json.dumps(L, indent=1, ensure_ascii=False)
    out = ROOT / "content/lessons/d41.json"
    out.write_text(t + "\n")
    print("wrote", out.relative_to(ROOT), "NUMBERS MISSING" if "@@" in t else "")
