"""Lesson d44, "One door for all apps", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d44.py

Each number comes from a run on a Mac with 18 cores (Docker in Colima, kind with Kubernetes 1.37.0, Envoy Gateway 1.10.1).
The scripts and the logs: brief/runs/d44/. The film: videos/story/d44. The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d44_fig import F5
from d44_values import V, WORKED
K = "https://kubernetes.io/docs/"
PV, SC, VOL, SVC = K + "concepts/storage/persistent-volumes/", K + "concepts/storage/storage-classes/", K + "concepts/storage/volumes/", K + "concepts/services-networking/service/"
GW, ING = K + "concepts/services-networking/gateway/", K + "concepts/services-networking/ingress/"
ROUTE, EG, CM = "https://gateway-api.sigs.k8s.io/reference/api-types/httproute/", "https://gateway.envoyproxy.io/docs/tasks/quickstart/", "https://cert-manager.io/docs/usage/gateway/"
ELB = "https://aws.amazon.com/elasticloadbalancing/pricing/"
LAB = ROOT.parent / "labs/bookshop-shop"
FILE = lambda f: (LAB / f).read_text().rstrip()
def LINES(f, a, b): return "\n".join(FILE(f).split("\n")[a - 1:b])
def AT(f, word): return next(i for i, l in enumerate(FILE(f).split("\n"), 1) if word in l)

S1 = """Call the invoice app from inside the cluster and from your laptop, and compare the two answers.

A short reminder: a [cluster](#d38) is a group of servers that Kubernetes manages. Each copy of an app lives in a [Pod](#d39). A [Service](#d41) gives an app one fixed name and one fixed address in the cluster.

This address is private. Such a number works only in its own network, as [the lesson about networks](#d12) shows. The type of the Service decides who can call it:

| Type | Who can call it | Where you use it |
|---|---|---|
| `ClusterIP`, the normal one | Only Pods in the cluster | Apps behind the door |
| `NodePort` | Each machine that can reach a server, on a port from 30000 on | Short tests |
| `LoadBalancer` | The internet | The public door |

`LoadBalancer` is an order to a cloud. The cloud starts a load balancer with a public address and writes the address into the Service. In kind, there is no cloud, so the column `EXTERNAL-IP` says `<pending>`, and it stays so.

For one app, this is good. Now count for fourteen. In AWS, in the region US East, one load balancer costs 0.0225 dollars for each hour, with no traffic:

| Doors | One hour | One month (730 hours) |
|---|---|---|
| 1 | 0.0225 | 16 dollars |
| 14 | 0.315 | 230 dollars |

The traffic and the public addresses cost extra. But the price is not the only cost. Each public door needs a [certificate](#d11): a small signed file that proves its name. It has a last day, and curl shows an old one like this:

```text
@@EXPIRED@@
```

The app behind this door was healthy. No check of the app sees such a fault, because the check does not come through the door."""

S2 = """Read one request as text, and you see why one address is enough.

A browser sends each request as lines of text. With `-v`, curl shows what it sends, with `>` before each line:

```text
@@REQUEST@@
```

| Line | Name | What the door can do with it |
|---|---|---|
| `GET /1042` | Path | Send `/help` to one app and all others to a second app |
| `Host: ...` | Host | Send each name to its own app |

`GET` means: give me this page. This is why web servers had many sites on one address long before Kubernetes: the [reverse proxy](#d11) nginx does the same with its `server_name`.

With HTTPS, the text is encrypted. How does the door choose a certificate, before it can read the host? The browser also sends the name at the start of the connection, in clear text. This field is the SNI, Server Name Indication. So a person on the way can see which site you open, but not which page.

Be careful with one thing: the host is only a text that the caller writes. Everybody can write another one. So a door that sends requests by the host does not protect an app. An app that must stay private gets no route."""

S3 = """Bring the kinds and the controller first, and then the door.

Without the kinds, the cluster does not know the word:

```text
@@NOKIND@@
```

`ensure CRDs are installed first` names the cure. A CRD, custom resource definition, is the description of a new kind: its name and its fields. The command `helm install` brings these descriptions and the controller. [Helm and Kustomize](#d45) explains helm.

Three objects belong to the door:

| Object | What it says | Who writes it |
|---|---|---|
| GatewayClass | Which controller builds the doors | The team of the cluster |
| Gateway | Port, names and certificate of one door | The team of the cluster |
| HTTPRoute | Which host goes to which Service | The team of each app |

This is the full door:

```yaml gateway.yaml:6,11,14
""" + FILE("gateway.yaml") + """
```

`certificateRefs` names a [Secret](#d42) of the type `kubernetes.io/tls`. It has the certificate and its private key.

The star in the name has a limit. In a certificate, `*.bookshop.example` is good for `shop.bookshop.example`, but not for `bookshop.example` and not for `old.shop.bookshop.example`. For the first one, put a second name into the certificate.

Read the answer of the cluster:

```text
@@GATEWAY@@
```

`PROGRAMMED` is `True` when the proxy has its settings. In a cloud, `ADDRESS` is the public address. In our file `gateway-class.yaml`, one line asks for a Service of the type `ClusterIP`, because kind has no load balancer. In a cloud, leave this line out.

A request now ends in 404, and it comes from the proxy, not from an app:

```text
@@EMPTY@@
```"""

S4 = """Write one route for each app, and read its status before you trust it.

```yaml route-invoices.yaml:7,8,11
""" + FILE("route-invoices.yaml") + """
```

A rule can also look at the path. This part sends `/help` to a second Service, and all others to the first one:

```yaml
rules:
  - matches:
      - path:
          type: PathPrefix
          value: /help
    backendRefs:
      - { name: help, port: 80 }
  - backendRefs:
      - { name: bookshop, port: 80 }
```

If two rules fit, the longer path wins. The order of the lines does not decide.

A wrong word in a route gives no error at `kubectl apply`. The route tells you later, in its status:

```text
@@DESCRIBE@@
```

The number of the answer helps you to find the place of the fault:

| Answer | Who says it | Usual reason |
|---|---|---|
| 404, empty text | The door | No route has this host, or the route names another Gateway |
| 404 with a text | The app | The route works, but the page is not there |
| 500 at once | The door | `ResolvedRefs` is `False`: wrong name or port of the Service |
| 503 | The door | The Service exists, but no Pod is ready |
| Certificate error | curl | The name or the last day |

So read `Accepted` and `ResolvedRefs` first. When both are `True`, go on to the [list of the Service](#d41)."""

S5 = """Send a small share to the new version, and count.

```yaml route-invoices-weight.yaml:13,16
""" + FILE("route-invoices-weight.yaml") + """
```

A weight is a part of the sum. Here, the sum is 10, so 1 means one tenth. With 90 and 10, the result is the same. A weight of 0 sends nobody, but the Service stays in the file. So the way back is one changed number.

We sent 100 requests, five times. The figure shows the result.

The door chooses for each request alone. This has two effects:

- One customer can see the old version and then the new one. For a page that shows only text, this is no problem. For an order with three pages, it can be one.
- Few requests prove little. If the new version fails in one of 100 requests, then 10 requests to it look good most of the time.

This way to release has the name canary release. How you compare the two groups, and when you stop, is a lesson of its own: [Release to a few customers first](#d76).

Then we asked for the page `/1042`, also 100 times:

```text
@@COUNT1042@@
```

The version 1.1 has no fault in its code. It cannot find the file. This is a good reason for the small share: it shows what the tests did not."""

S6 = """Delete one Pod in your test cluster, and look which files are gone.

A [container](#d20) starts from its image. All that the app writes later stands in a thin writable layer. It belongs to this one container.

| What happens | A file in the container | A file on a persistent volume |
|---|---|---|
| The app stops, and the kubelet starts the container again | @@RESTARTFILE@@ | Stays |
| The Pod is deleted | Gone | Stays |
| A new version comes | Gone | Stays |
| The claim is deleted | Gone | Gone, with the normal rule |

The first row surprises many people. The Pod keeps its name and only `RESTARTS` goes up, but the container is a new one.

Find such apps before the first update of a server does it for you. This command shows what the app wrote:

```text
$ kubectl exec deployment/invoices -- ls /invoices
1042.txt
```

Then copy the files out, while the Pod still lives. `kubectl cp` uses the tool `tar` in the container, so the image needs it."""

S7 = """Order the disk with a claim, and mount it at the folder of the app.

```yaml invoices-claim.yaml:6,9
""" + FILE("invoices-claim.yaml") + """
```

The Deployment gets a few new lines. They say: the claim `invoice-files` stands at the folder `/invoices`.

```yaml invoices-stay.yaml:""" + str(AT("invoices-stay.yaml", "claimName") - AT("invoices-stay.yaml", "volumeMounts") + 1) + """
""" + LINES("invoices-stay.yaml", AT("invoices-stay.yaml", "volumeMounts"), AT("invoices-stay.yaml", "claimName")) + """
```

Three objects stand behind it:

| Object | Short name | What it is |
|---|---|---|
| PersistentVolumeClaim | `pvc` | The order of the app team |
| StorageClass | `sc` | Who makes the disk, and which kind |
| PersistentVolume | `pv` | The disk itself, as an object in the cluster |

You write only the claim. The program behind the class makes the other end:

```text
@@PVC@@
```

`accessModes` says who can use the disk at one time:

| Mode | Who can write |
|---|---|
| `ReadWriteOnce` | All Pods on **one server** |
| `ReadWriteOncePod` | One Pod |
| `ReadWriteMany` | Pods on many servers. The disk must be a file server, for example NFS |

So with `ReadWriteOnce` and two servers, a second Pod on the other server waits. Our cluster has one server, so both versions work.

The most important word of the class stands in the column `RECLAIMPOLICY` of `kubectl get storageclass`. `Delete` is the normal rule: when the claim goes, the disk goes. While a Pod uses the claim, it waits as `Terminating`. We deleted the claim and then the Pods:

```text
@@DELETE@@
```

For files that nobody can make again, change the rule of the volume to `Retain`. The box shows the command."""

S8 = """Look at your app, and take the first row that fits:

| Your case | What you take |
|---|---|
| One app with one name | A Service of the type `LoadBalancer` |
| Some apps or some teams | One Gateway, and a route for each app |
| A cluster with `Ingress` objects | Leave them. For new doors, use a Gateway |
| Data in a database | No volume for the app. A database of the cloud |
| Files that customers send | A bucket of the cloud, or a claim |

`Ingress` is the older kind for host and path. The Kubernetes project says that it stays, but that it gets no more changes. It recommends the Gateway.

One door is also one place that can fail. We tested both dangers:

| Test | Result |
|---|---|
| One of two proxies deleted, while calls run | @@HA2@@ |
| The only proxy killed, while calls run | @@HA1@@ |
| An old certificate in the Secret | The door closes for all names: `Connection refused` |
| A new certificate in the Secret | At the door after @@CERTP@@ |
| The controller stopped | The door goes on. Only new files are not read |

The third row has a trap. Envoy Gateway refuses an old certificate, and `kubectl get gateway` still said `True`. Only `kubectl describe gateway bookshop` had the reason: `InvalidCertificateRef`, with the last day.

Do this:

- Let a program renew the certificate. cert-manager can write it into the Secret that the Gateway names. It renews after two thirds of the time.
- Check the last day at the open door, not in the file.
- Say who may add routes. Normally, only routes in the namespace of the Gateway count. The field `allowedRoutes` opens the door for others.

Do not do this:

- Do not give a private app a route, and do not trust the host as a protection.
- Do not write files into a container when somebody needs them tomorrow.
- Do not think that a volume is a backup. A wrong `rm` deletes the file on the volume too."""


def step(title, minutes, steps, expect, src, name="Terminal"):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": name, "src": src}}


U = "https://invoices.bookshop.example"
NAME = "$(kubectl get pods -l app=invoices -o jsonpath='{.items[0].metadata.name}')"
def MANY(p): return f"for i in $(seq 100); do curl -K door.txt {U}{p}; done | sort | uniq -c"
T1 = step("Inside and outside", 10,
    ["Open Docker Desktop, and open the folder `labs/bookshop-shop` in the terminal. You also need `kind`, `kubectl` and `helm`: `brew install kind kubectl helm`. If you have a cluster `bookshop` from before, delete it.",
     "Run the first eight lines of the box. They make a cluster and three images, and start the shop and the invoice app.",
     "Run the next three commands. They write an invoice, ask for it from a Pod of the shop, and show the address of the Service.",
     "Run the next line. It asks the same address from your laptop.",
     "Run the last two lines. They order a public door, and show what kind can give you."],
    "From inside: `Invoice 1042: 40 euros`. From your laptop: no answer after five seconds. The new Service says `<pending>` at `EXTERNAL-IP`, and it stays so.",
    "kind create cluster --name bookshop --wait 90s\ndocker build -t bookshop:1.5 -f Dockerfile.health .\ndocker build -t invoices:1.0 -f Dockerfile.invoices .\ndocker build -t invoices:1.1 --build-arg VERSION=1.1 -f Dockerfile.invoices .\nkind load docker-image bookshop:1.5 invoices:1.0 invoices:1.1 --name bookshop\nkubectl apply -f shop-config.yaml -f basket.yaml -f bookshop-service.yaml\nkubectl apply -f bookshop-health.yaml -f invoices.yaml\nkubectl wait deployment --all --for=condition=Available --timeout=180s\nkubectl exec deployment/invoices -- python save.py 1042 40\nkubectl exec deployment/bookshop -- python -c \\\n  \"import urllib.request as u; print(u.urlopen('http://invoices/1042').read())\"\nkubectl get service invoices\ncurl --max-time 5 http://$(kubectl get service invoices -o jsonpath='{.spec.clusterIP}')/1042\nkubectl create service loadbalancer test --tcp=80:8000\nkubectl get service test")
T2 = step("Read a request", 5,
    ["Run the first two lines of the box. They make a tunnel to the invoice app. The sign `&` starts it in the background, so your window stays free.",
     "Run the next line. The lines with `>` are the request. Find the path and the host.",
     "Run the next line. It writes another host into the request.",
     "Run the last two lines. The app wrote down which host each request had. `kill %%` stops the tunnel."],
    "The last two lines of the log: `localhost:8080 /1042 200` and `shop.bookshop.example /1042 200`. Both calls went to the same address. The app does not care about the host, but a door can read it.",
    "kubectl port-forward service/invoices 8080:80 > /dev/null &\nsleep 4\ncurl -v http://localhost:8080/1042\ncurl --header 'Host: shop.bookshop.example' http://localhost:8080/1042\nkubectl logs deployment/invoices\nkill %%")
TUNNEL = "kubectl port-forward -n envoy-gateway-system \\\n  service/bookshop-door 8443:443 > /dev/null &"
T3 = step("Open the door", 10,
    ["Run the first line of the box. The cluster refuses the file, because it does not know the kind.",
     "Run the next two commands. They install Envoy Gateway and wait for it.",
     "Run the next two lines. They make a practice certificate, and put it into a Secret.",
     "Run the next three lines. They open the door, wait for it, and show it.",
     "Run the next two commands. They make a tunnel to the door, in the background, and wait four seconds. Keep this window open for the next boxes.",
     "Run the last line. If a later call does not connect, the tunnel stopped. Then type `kill %%`, and start it again with the command `kubectl port-forward`."],
    "First `no matches for kind \"Gateway\"`. At the end `PROGRAMMED` is `True`, and the call gets `HTTP/2 404`. The door is open, but it has no route.",
    "kubectl apply -f gateway.yaml\nhelm install envoy-gateway oci://docker.io/envoyproxy/gateway-helm \\\n  --version v1.10.1 -n envoy-gateway-system --create-namespace\nkubectl wait -n envoy-gateway-system deployment/envoy-gateway \\\n  --for=condition=Available --timeout=5m\n./make-cert.sh\nkubectl create secret tls bookshop-cert --cert=cert/door.crt --key=cert/door.key\nkubectl apply -f gateway-class.yaml -f gateway.yaml\nkubectl wait gateway/bookshop --for=condition=Programmed --timeout=180s\nkubectl get gateway\n" + TUNNEL + "\nsleep 4\ncurl -K door.txt -i " + U + "/1042")
T4 = step("Two routes and one wrong letter", 6,
    ["Run the first two lines of the box. They send both routes, and wait until the door has them.",
     "Run the next two lines. Two names come through one door.",
     "Run the next four lines. In this file, the last letter of the Service is missing.",
     "Run the last three lines. They bring the good route back."],
    "`Bookshop 1.5` and `Invoice 1042: 40 euros`. Then `HTTP/2 500`, and in the status `Reason: BackendNotFound`. At the end, the invoice is back.",
    "kubectl apply -f route-shop.yaml -f route-invoices.yaml\nsleep 5\ncurl -K door.txt https://shop.bookshop.example/\ncurl -K door.txt " + U + "/1042\nkubectl apply -f route-invoices-wrong.yaml\nsleep 5\ncurl -K door.txt -i " + U + "/1042\nkubectl describe httproute invoices\nkubectl apply -f route-invoices.yaml\nsleep 5\ncurl -K door.txt " + U + "/1042")
T5 = step("One in ten", 6,
    ["Run the first four lines of the box. The new version starts, and the route gets its weights.",
     "Run the next two lines. Each one sends 100 requests, and counts the answers.",
     "Run the last line. It asks for the invoice of Nora 100 times."],
    "About 90 times `Invoices 1.0` and about 10 times `Invoices 1.1`. The second run gives other numbers. In the last count, about 10 answers say `No such invoice`.",
    "kubectl apply -f invoices-new.yaml\nkubectl rollout status deployment/invoices-new\nkubectl apply -f route-invoices-weight.yaml\nsleep 5\n" + MANY("/") + "\n" + MANY("/") + "\n" + MANY("/1042"))
T6 = step("Save the files, then lose them", 5,
    ["Run the first line of the box. All customers go to the old version again.",
     "Run the next two lines. They copy the invoices to your laptop, and show the copy.",
     "Run the next three lines. They delete the Pod, and wait for the new one.",
     "Run the last line."],
    "First the text of the invoice in your copy. After the delete: `No such invoice`. Only the copy on your laptop is left.",
    "kubectl apply -f route-invoices.yaml\nkubectl cp " + NAME + ":/invoices saved-invoices\ncat saved-invoices/1042.txt\nkubectl delete pod -l app=invoices\nkubectl wait pod -l app=invoices --for=condition=Ready --timeout=60s\nsleep 5\ncurl -K door.txt " + U + "/1042")
T7 = step("A disk for the invoices", 8,
    ["Run the first two lines of the box. The claim waits.",
     "Run the next five lines. Both versions use the claim now, and the claim has its disk. The line `sleep 10` waits until the old Pods are gone, or the copy can go into an old one.",
     "Run the next line. It copies the saved invoice onto the disk.",
     "Run the next four lines. They delete the Pod again, and ask for the invoice.",
     "Run the last three lines. They give the new version its share, and ask 100 times."],
    "First `Pending`, then `Bound`. After the delete, the invoice is there. At the end, one line: `100 Invoice 1042: 40 euros`.",
    "kubectl apply -f invoices-claim.yaml\nkubectl get pvc\nkubectl apply -f invoices-stay.yaml\nkubectl rollout status deployment/invoices\nkubectl rollout status deployment/invoices-new\nsleep 10\nkubectl get pvc\nkubectl cp saved-invoices/1042.txt " + NAME + ":/invoices/1042.txt\nkubectl delete pod -l app=invoices\nkubectl wait pod -l app=invoices --for=condition=Ready --timeout=60s\nsleep 5\ncurl -K door.txt " + U + "/1042\nkubectl apply -f route-invoices-weight.yaml\nsleep 5\n" + MANY("/1042"))
VOLUME = "$(kubectl get pvc invoice-files -o jsonpath='{.spec.volumeName}')"
T8 = step("Check the last day and the rule", 5,
    ["Run the first command of the box. It reads the certificate at the open door, not in the file.",
     "Run the next two commands. They show the rule of the disk, and change it to `Retain`.",
     "Run the next line. It stops your tunnel, because a tunnel goes to only one of the two proxies.",
     "Run the next two commands. They delete one of the two proxies, and wait five seconds.",
     "Run the last three commands. They make a new tunnel, and call the shop."],
    "A line `notAfter=` with a day in 90 days. `Delete`, then `patched`. The door still answers with `Bookshop 1.5`.",
    "openssl s_client -connect localhost:8443 -servername shop.bookshop.example \\\n  </dev/null 2>/dev/null | openssl x509 -noout -enddate\nkubectl get pv -o custom-columns=CLAIM:.spec.claimRef.name,RULE:.spec.persistentVolumeReclaimPolicy\nkubectl patch pv " + VOLUME + " \\\n  -p '{\"spec\":{\"persistentVolumeReclaimPolicy\":\"Retain\"}}'\nkill %%\nkubectl delete -n envoy-gateway-system \\\n  $(kubectl get pods -n envoy-gateway-system -o name | grep door | head -1)\nsleep 5\n" + TUNNEL + "\nsleep 4\ncurl -K door.txt https://shop.bookshop.example/")

FILM = "The film and the lesson diagram show this picture already. "
def ref(t, u): return {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Fourteen public doors", "steps": [1, 5], "still": "4.96", "body": S1, "try": T1, "no_figure": FILM + "The types and the prices are tables.",
     "q": "The app is healthy. Why can a customer not open its page?", "next": "How can one door know which app a request wants?",
     "refs": [ref("Kubernetes: the types of a Service", SVC), {"title": "AWS: the prices of a load balancer", "url": ELB, "kind": "docs"}]},
    {"h": "What a request says", "steps": [6, 10], "still": "9.96", "body": S2, "try": T2, "no_figure": FILM + "The two lines of a request are a table.",
     "q": "How can one door know which app a request wants?", "next": "Who builds this door in a cluster?",
     "refs": [ref("Gateway API: how a route reads the host", ROUTE)]},
    {"h": "The Gateway and its certificate", "steps": [11, 15], "still": "14.96", "body": S3, "try": T3, "no_figure": FILM + "The three objects are a table, and the part has the complete file.",
     "q": "Who builds this door in a cluster?", "next": "The door is open, but it answers 404. How does it learn the apps?",
     "refs": [ref("Kubernetes: the Gateway API", GW), ref("Envoy Gateway: the first door", EG)]},
    {"h": "One route for each app", "steps": [16, 18], "still": "17.96", "body": S4, "try": T4, "no_figure": "The answers and their reasons are a table.",
     "q": "The door is open, but it answers 404. How does it learn the apps?", "next": "Can the door send only a few customers to a new version?",
     "refs": [ref("Gateway API: HTTPRoute", ROUTE)]},
    {"h": "A small share for a new version", "steps": [19, 20], "still": "20.96", "body": S5, "figure": F5, "try": T5,
     "q": "Can the door send only a few customers to a new version?", "next": "Why does the new version not find the invoice?",
     "refs": [ref("Gateway API: weights", ROUTE)]},
    {"h": "Files that go with the Pod", "steps": [21, 22], "still": "22.96", "body": S6, "try": T6, "no_figure": FILM + "What stays and what goes is a table.",
     "q": "Why does the new version not find the invoice?", "next": "Where can a file stand, so that it stays?",
     "refs": [ref("Kubernetes: why files in a container go", VOL)]},
    {"h": "A disk that stays", "steps": [23, 27], "still": "26.96", "body": S7, "try": T7, "no_figure": FILM + "The three objects and the modes are tables.",
     "q": "Where can a file stand, so that it stays?", "next": "Does each app need a Gateway and a disk?",
     "refs": [ref("Kubernetes: claims and volumes", PV), ref("Kubernetes: storage classes", SC)]},
    {"h": "When you need it, dos and don’ts", "steps": [28, 32], "still": "28.96", "body": S8, "try": T8, "no_figure": "The choice and the tests are tables, and two lists of rules have no relation to draw.",
     "q": "Does each app need a Gateway and a disk?", "next": "The shop now has more than twenty files, and each cluster needs a few other values. Who keeps them together? [Helm and Kustomize](#d45) shows it.",
     "refs": [ref("Kubernetes: Ingress gets no more changes", ING), {"title": "cert-manager: certificates for a Gateway", "url": CM, "kind": "docs"}]},
]

L = {
    "id": "d44", "format": 2, "title": "One door for all apps", "minutes": 85, "film": "d44-concept",
    "terminal": {"dir": "bookshop-shop", "branch": ""},
    "lead": "Nora must pay an invoice of forty euros, but her phone does not trust the page. The shop has fourteen public doors with fourteen certificates, and the team forgot one of them.",
    "goal": "By the end, you can open one door for all apps, send a small share to a new version, and keep files on a disk.",
    "before": [
        {"id": "d41", "idea": "A Service gives an app a fixed name and a private address in the cluster."},
        {"id": "d11", "idea": "A certificate proves the name of a server, and it has a last day."},
        {"id": "d40", "idea": "A Deployment makes a new Pod when one goes."}],
    "warmup": {
        "q": "Fourteen apps are behind one public address. A request comes for the invoice app. How does the door know this?",
        "options": ["From the address of the caller", "From the host that stands in the request", "It asks each app, one after the other", "Each app has a port of its own"],
        "answer": 1,
        "why": "The browser writes the host into each request, for example `invoices.bookshop.example`. The door compares it with its list. The part \"What a request says\" shows the text."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the shop with a museum. The one entrance is the Gateway, and the identity card of the guard is the certificate. A sign on the wall is a route: paintings to the left. The store in the cellar is the volume, which stays when a room is rebuilt. \n\nThis picture stops at one place. A guard can answer a question that no sign answers. The proxy knows only its list, and says 404.",
    "in_your_world": "You see the many doors on the bill of the cloud: a long row of load balancers, some of them with almost no traffic. You see the lost files after an update of a server: \"yesterday, my upload was there\". In a review, look for three things. The first one is a second Service of the type `LoadBalancer`. The second one is an app that writes into a folder with no volume. The third one is a claim whose class has the rule `Delete`.",
    "mistake": "The usual mistake is to trust `kubectl apply`. It says `created`, and the route looks good. But the cluster does not check if the Service exists, or if the Gateway accepts the route. Both stand only in the status. So read `Accepted` and `ResolvedRefs` after each new route, and then call the page through the door.",
    "compare": {
        "title": "Three ways into the cluster",
        "head": ["", "LoadBalancer", "Ingress", "Gateway"],
        "rows": [["Public addresses", "One for each app", "One for many apps", "One for many apps"],
                 ["Reads host and path", "No", "Yes", "Yes"],
                 ["Weights", "No", "Not in the standard", "Yes"],
                 ["Teams have own files", "Yes", "In part", "Yes: door and routes are apart"],
                 ["Future", "Stays", "Stays, but no changes", "New work goes here"]],
        "note": "A Gateway in a cloud still uses one load balancer. It is the machine with the public address."},
    "worked": {"title": "The Pod does not start, and it has no error", "steps": WORKED},
    "lab": {
        "title": "The help pages get a door and a disk", "minutes": 25,
        "files": ["labs/bookshop-shop/task-help.yaml"],
        "run": "kubectl apply -f task-help.yaml",
        "steps": ["Use the cluster and the tunnel of the boxes. Start the help pages with the command above.",
                  "Call `curl -K door.txt -i https://help.bookshop.example/`. Find the two faults in the route, one after the other, and correct them.",
                  "Write a page: `kubectl exec deployment/help -- sh -c 'echo \"Call us: 555 0100\" > /usr/share/nginx/html/index.html'`. Call it through the door.",
                  "Delete the Pod with `kubectl delete pod -l app=help`, and call the page again. Your text is gone.",
                  "Write a claim `help-files` and mount it at `/usr/share/nginx/html`. Write the page again, delete the Pod, and call the page."],
        "hints": ["The first answer is 404. Which Gateway does the route name, and which one exists?",
                  "The second answer is 500. Look at `ResolvedRefs` in `kubectl describe httproute help`, and compare the port with the Service.",
                  "`invoices-stay.yaml` has the lines for the mount. A new disk is empty, so nginx says 403 until you write the page."],
        "done_when": "`curl -K door.txt https://help.bookshop.example/` shows your text, also after you deleted the Pod. At the end, remove the cluster: `kind delete cluster --name bookshop`, and the two folders `cert` and `saved-invoices`."},
    "drill": {
        "title": "Write a route and a claim with no help", "minutes": 5,
        "prompt": "Close this page. The review app has the Service `reviews` with the version of now, and `reviews-new` with the next one, both on port 80. The Gateway has the name `bookshop`. \n\nWrite a route for `reviews.bookshop.example` that sends one request of twenty to the new version. Then write a claim `review-photos` for five gigabytes. Compare your text with the answer.",
        "answer": {"lang": "yaml", "src": "apiVersion: gateway.networking.k8s.io/v1\nkind: HTTPRoute\nmetadata:\n  name: reviews\nspec:\n  parentRefs:\n    - name: bookshop\n  hostnames: [\"reviews.bookshop.example\"]\n  rules:\n    - backendRefs:\n        - name: reviews\n          port: 80\n          weight: 19\n        - name: reviews-new\n          port: 80\n          weight: 1\n---\napiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: review-photos\nspec:\n  accessModes: [ReadWriteOnce]\n  resources:\n    requests:\n      storage: 5Gi"}},
    "recap": ["A Service has a private address. The internet needs a public door.",
              "Each request says its host and its path, so one door is enough for many apps.",
              "A Gateway is the door with its certificate. An HTTPRoute is one line of the list.",
              "Without a controller, these files do nothing.",
              "Weights are shares, and the door chooses for each request by chance.",
              "A file in a container goes with it. A claim orders a disk that stays, and the disk normally goes with its claim."],
    "quiz": [
        {"q": "A call to `help.bookshop.example` gets an empty 404. The help app works. What is the first thing to look at?",
         "options": ["The memory limit of the app", "If a route with this host belongs to the Gateway", "The certificate", "The storage class"],
         "answer": 1, "why": "The door answers 404 when no line of its list fits. The app never got the request."},
        {"q": "`kubectl apply` says that the route is created, but the page answers with 500. What does the status say most of the time?",
         "options": ["`ResolvedRefs: False`", "`Bound`", "`PROGRAMMED: True`", "`CrashLoopBackOff`"],
         "answer": 0, "why": "The door knows the route, but not the Service or its port. The cluster does not check this at `apply`."},
        {"q": "Two Services have the weights 4 and 1. How many of 100 requests go to the second one?",
         "options": ["1", "4", "About 20", "About 25"],
         "answer": 2, "why": "A weight is a part of the sum. 1 of 5 is one fifth, so about 20 of 100."},
        {"q": "A claim is `Pending`, and no Pod uses it yet. The class is the one of kind. What do you do?",
         "options": ["Delete the claim", "Ask for a smaller disk", "Start the Pod that uses it", "Write the volume by hand"],
         "answer": 2, "why": "This class waits until a Pod needs the disk, because it must know the server."},
        {"q": "The Service `invoices` exists, but the door answers with 503. The selector is right. What is a good next look?", "from": "d40",
         "options": ["Is a Pod ready?", "Is the last day over?", "Is the weight 9?", "Is the claim one gigabyte?"],
         "answer": 0, "why": "A Pod that fails its readiness check gets no calls. If no Pod is ready, the door has nobody behind the Service."}],
    "terms": [
        {"term": "Gateway", "plain": "The public door of a cluster as an object: its port, its names and its certificate."},
        {"term": "HTTPRoute", "plain": "One line of the list at the door: which host or path goes to which Service."},
        {"term": "Gateway API", "plain": "The set of kinds for doors and routes. A cluster gets them with an installation."},
        {"term": "Proxy", "plain": "A program that takes a request, asks the right app and brings the answer back. Here it is Envoy."},
        {"term": "Weight", "plain": "The share of the requests that goes to one Service of a route."},
        {"term": "Persistent volume", "plain": "A disk of the cluster that stays when the Pod goes."},
        {"term": "PersistentVolumeClaim", "plain": "The order of an app for a disk: a size, and who can write at one time."},
        {"term": "StorageClass", "plain": "It names the program that makes the disk, the kind of the disk, and what happens at its end."}],
    "commands": [
        {"cmd": "kubectl get gateway", "what": "Show each door, its address, and if it is ready."},
        {"cmd": "kubectl get httproutes", "what": "Show each route and its hosts."},
        {"cmd": "kubectl describe httproute NAME", "what": "Read `Accepted` and `ResolvedRefs` of a route."},
        {"cmd": "kubectl create secret tls NAME --cert=FILE --key=FILE", "what": "Put a certificate and its private key into a Secret."},
        {"cmd": "curl -K door.txt -i https://HOST/", "what": "Call a page through the test door, and show the status code."},
        {"cmd": "kubectl get storageclass", "what": "Show which kinds of disks the cluster has, and their rule at the end."},
        {"cmd": "kubectl get pvc", "what": "Show the claims, and if each one has its disk."},
        {"cmd": "kubectl cp POD:/FOLDER FOLDER", "what": "Copy files out of a container."}],
    "explain_back": {
        "prompt": "A teammate wants a public load balancer for the new review app. What do you answer? Explain it with the bookshop.",
        "answer": "The bookshop had fourteen public doors. Each one cost money and had its own certificate, and one certificate was forgotten. But one door is enough, because each request says its host. So the review app gets an HTTPRoute: the host reviews.bookshop.example goes to the Service reviews. The Gateway is there already, and its certificate with the star is good for the new name. We must only be sure that the door has two copies, because all apps are behind it."},
    "interview": [
        {"q": "How does traffic from the internet get to a Pod with the Gateway API?",
         "a": "DNS gives the public address of a load balancer. It passes the connection to the proxy, for example Envoy. The proxy shows the certificate, decrypts the message and reads the host and the path. It finds the HTTPRoute that fits, and takes a Service by the weights. Then it sends the request to a ready Pod of this Service.\n\nThe Gateway and the routes are only objects. A controller reads them and gives the proxy its settings."},
        {"q": "What is the difference between Ingress and the Gateway API?",
         "a": "Both send requests by host and path. Ingress is one object for the door and the rules, and each controller adds its own annotations for all other things, for example weights. The Gateway API divides the work: the platform team owns the Gateway, and each app team owns its routes. Weights are part of the standard. Ingress stays, but it gets no more changes."},
        {"q": "A Pod with a volume does not start. How do you find the reason?",
         "a": "I read the events with `kubectl describe pod`. If the claim is not bound, I look at `kubectl describe pvc`: a wrong class name, or no program that makes the disk. If the claim is bound, I look at the server. A disk with ReadWriteOnce can still belong to another one. Then the new Pod waits until the old one is gone."},
        {"q": "Where do you store files that customers upload?",
         "a": "Not in the container, because it loses them at each new version. For many copies on many servers, I take object storage, such as S3. A claim with ReadWriteOnce fits one server, for example a small app with one copy. In both cases, I also need a backup, and I ask what happens when somebody deletes the claim or the bucket."}],
    "deeper": {"minutes": 6, "body": """Where does the encrypted part end? In our file, it ends at the proxy. The way from the proxy to the Pod is plain HTTP in the network of the cluster. For most shops, this is enough.

When a rule asks for more, there are two ways. You can give each app behind the door its own certificate. Or you take [a service mesh](#d58), which encrypts the calls between the Pods.

What happens with a customer who types `http`, with no `s`? Our door has no listener for port 80, so the connection is refused. A public shop adds a second listener for port 80, and a route that answers only: come back with HTTPS.

How does the controller talk to the proxy? It does not write a file and restart it. It sends the new list over an open connection, and Envoy changes its rules while it works. This is why the old connections stay open when a route changes, and why the new certificate needed no restart. It is also why the door goes on when the controller stops: we stopped it, and the invoice still came.

And why does kind need no disk of a cloud? Its class `standard` uses a small program, the local path provisioner. For each claim, it makes a folder on the server of the Pod. The size is only a word there: nothing stops the app after one gigabyte. And the disk cannot move to another server. So never use this class for data that you need."""},
    "sources": [
        {"title": "Kubernetes: the Gateway API", "url": GW},
        {"title": "Gateway API: HTTPRoute", "url": ROUTE},
        {"title": "Envoy Gateway: the first door", "url": EG},
        {"title": "Kubernetes: persistent volumes", "url": PV},
        {"title": "Kubernetes: storage classes", "url": SC}],
}
try: L["stage"] = json.loads((ROOT / "content/stage/d44.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
if __name__ == "__main__":
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (1, 3, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-shop"
    t = json.dumps(L, indent=1, ensure_ascii=False)
    for k, v in V.items(): t = t.replace(f"@@{k}@@", json.dumps(v, ensure_ascii=False)[1:-1])
    out = ROOT / "content/lessons/d44.json"
    out.write_text(t + "\n")
    print("wrote", out.relative_to(ROOT), "NUMBERS MISSING" if "@@" in t else "")
