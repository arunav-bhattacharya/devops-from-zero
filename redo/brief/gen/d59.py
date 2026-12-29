"""Lesson d59, "Istio: who may call whom", one part for each chapter of the film. Run: python3 redo/brief/gen/d59.py

Each output comes from a run on the test Mac (Docker 29.5.3, kind 0.33.0, Kubernetes 1.37.0, Istio 1.32.2).
The scripts and the logs: redo/brief/runs/d59/ (film, more, boxes). The film: videos/story/d59. The files of the reader: labs/wheelhouse-mesh.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d59_fig import CANARY
LAB = ROOT.parent / "labs/wheelhouse-mesh"
IS = "https://istio.io/latest/docs/"
K8 = "https://kubernetes.io/docs/"
FILM = "The film and the lesson diagram show this picture already. The part adds the commands, a table and exceptions."
f = lambda n: (LAB / n).read_text().rstrip()
CALL = lambda who: f"kubectl exec deploy/{who} -- curl -sS \\\n  -w '\\n%{{http_code}}\\n' \\\n  -d 'customer=edith&euros=480' payments/charge"
REPORT = "kubectl exec -n office deploy/report -- curl -sS \\\n  -w '\\n%{http_code}\\n' payments.shop/version"
COUNT = "kubectl exec deploy/checkout -- sh -c \\\n  'for i in $(seq 100); do curl -s payments/version; echo; done' \\\n  | sort | uniq -c"

S0 = """Run a command inside a Pod that has no business with the payments, and call them from there. If the answer is `200`, nobody checks the caller.

A Pod is the small house around a container. A Service is a fixed name for some Pods, here `payments`. Kubernetes lets each Pod call each Service, until you say something else. The payment service of the lab does not stop it either. This is the part that takes the money:

```python payments.py:5
def do_POST(self):           # /charge
    size = int(self.headers.get("Content-Length", 0))
    form = dict(parse_qsl(self.rfile.read(size).decode()))
    euros, customer = form.get("euros"), form.get("customer")
    print(f"paid {euros} euros, card of {customer}", flush=True)
    self.answer(f"paid {euros} euros")
```

The code reads the amount and the customer. It does not read who calls, so the log cannot say it.

The same call has two faults, and people frequently mix them:

| Fault | Who can use it | The cure |
|---|---|---|
| Nobody asks for a name | Each program in the cluster | A proven name and a list |
| The text is open | Somebody who controls the node or a part of the network | Encryption on the way |

A computer sends a text in small pieces, called packets. The script `listen.sh` starts a container in the network of the node, the server under the Pods. It reads each packet to port 8000. A normal Pod cannot do this, because it has a network of its own.

Use such a script only in your own practice cluster.

What can the payments use as the name of a caller? We tested the two things that each Pod has already:

| Thing | Our test | A good name? |
|---|---|---|
| The address of the Pod | A new start of the newsletter changed it from `10.244.0.7` to `10.244.0.8` | No, it changes |
| The label of the Pod | We started a Pod with the label `app=checkout`, and Kubernetes put it into the list beside the real one | No, each person can copy it |

So the payments need a name that stays the same, and that nobody else can show."""

S1 = """Install Istio, label the namespace, and start the Pods again. The third step is the one that people forget.

`istioctl install` takes a profile: a named set of parts. We use `minimal`, because it has only istiod. The profile `default` adds a gateway for calls from outside.

Istiod has three jobs in our lab:

| Job of istiod | When |
|---|---|
| It adds a proxy to a Pod | When a new Pod starts |
| It signs the certificates | At the start of a proxy, and again before the old one ends |
| It sends the rules to the proxies | After each change of a rule |

Why is the restart necessary? A Pod gets its list of containers one time, when Kubernetes makes it. In a namespace with the label, Kubernetes sends the plan of each new Pod to istiod first. Istiod adds the proxy to the plan and sends it back. This question before a thing is made is called an admission webhook.

A Pod that runs already has no such moment any more. So look at the column READY:

```text
$ kubectl get pods
NAME                          READY   STATUS    RESTARTS   AGE
checkout-7cf8c57d84-56sx5     2/2     Running   0          41s
newsletter-5d64856f88-br5l4   2/2     Running   0          40s
payments-5574c9b6c5-qq94n     2/2     Running   0          40s
```

`1/1` means: only the app. `2/2` means: the app and its proxy.

A proxy is not free. In our lab, each one used about 30 MB of memory, and the payment program itself used 14 MB. Istiod also asks Kubernetes to keep 2 GB of memory for it.

Istio also has a newer form with no sidecar: one small proxy for each node, in place of one for each app. Its name is ambient mode. This lesson does not use it."""

S2 = """Give each app its own service account. This account is the name that Istio puts into the certificate.

You need two things in the file: the account, and one line in the Deployment.

```yaml shop.yaml:15
apiVersion: v1
kind: ServiceAccount
metadata: { name: newsletter, namespace: shop }
---
apiVersion: apps/v1
kind: Deployment
metadata: { name: newsletter, namespace: shop }
spec:
  selector: { matchLabels: { app: newsletter } }
  template:
    metadata: { labels: { app: newsletter } }
    spec:
      # the name of the program
      # without this line: the account "default"
      serviceAccountName: newsletter
      containers: [{ name: newsletter, image: "nginx:1.28" }]
```

The name in the certificate is an address with four parts:

| Part | In our lab |
|---|---|
| Kind of the name | `spiffe://` |
| Trust domain: whose names are these? | `cluster.local` |
| Namespace | `ns/shop` |
| Service account | `sa/newsletter` |

SPIFFE is an open standard for the names of programs. The name does not have the Deployment, the Pod or the address in it.

So the account is the name, and not the app. We gave the newsletter the account `checkout` for a test. Then it was the checkout for each service of the mesh.

How does istiod know that a Pod tells the truth? Kubernetes puts a small text into each Pod, the token. It has three parts: a head, the facts and a signature. Among the facts is the name of the service account, `system:serviceaccount:shop:newsletter`.

A signature is a number that is calculated from the text and a secret key. When the text changes, the number does not fit any more. We changed one letter of the name and gave the token to Kubernetes. The true token got the answer `true`, and the changed one did not.

The way to the certificate has three steps:

1. A helper program beside the proxy makes a private key. The key does not leave the Pod.
2. It sends a request to istiod, with the token as proof.
3. Istiod lets Kubernetes check the token. Then it signs a certificate for 24 hours.

The helper asks for the next one after about half of this time.

Can the stranger write a false name into a header? We tried it with the header `X-Forwarded-Client-Cert`, in which proxies write the name of a caller. The name of the checkout in this header did not help. Istio takes the name from the certificate of the connection, not from the text of the call."""

S3 = """Find each caller with no proxy first. Then make mutual TLS strict with one file.

The file has a kind that Kubernetes does not know on its own. We asked for it before and after the installation of Istio:

```text
$ kubectl get peerauthentication
error: the server doesn't have a resource type "peerauthentication"
$ kubectl get peerauthentication
No resources found in shop namespace.
```

The first answer means: I do not know this word. The second one means: I know it, and the list is empty. Istio taught its kinds to the cluster. Such a kind is called a custom resource. Kubernetes only keeps the file, and istiod reads it and tells the proxies what to do.

This is the file. A peer is the program at the other side of a connection:

```yaml peerauthentication.yaml:8
""" + f("peerauthentication.yaml") + """
```

The name `default` and no `selector` mean: this is the rule for the full namespace. The same file in the namespace `istio-system` is the rule for the full mesh.

| Mode | Call with a certificate | Call with no certificate |
|---|---|---|
| `PERMISSIVE`, also when no file is there | Yes | Yes |
| `STRICT` | Yes | No |
| `DISABLE` | Mutual TLS is off, so do not use this | Yes |

A refused caller gets no status. The certificates come at the start of a connection, before the first request. The proxy ends the connection there, so it never reads the request:

```text
$ kubectl exec -n office deploy/report -- curl -sS \\
  -w '\\n%{http_code}\\n' payments.shop/version
curl: (56) Recv failure: Connection reset by peer

000
command terminated with exit code 56
```

Remember this text. When somebody says "connection reset" after a change to strict, look for a caller with no proxy.

Two groups need care before you change the mode:

- Old programs in other namespaces, as our report. Give them a proxy, or remove them.
- Tools that read your apps, for example a Prometheus with no proxy.

The health checks of Kubernetes are not a problem. The kubelet, the program of Kubernetes on each node, has no certificate, but Istio sends these checks to its own helper program in the Pod. In our lab, all Pods stayed ready in strict mode.

After this step, the newsletter still gets `200` for its payment. It has a true certificate, and strict mode asks for no more. Two words help you to keep the questions apart:

| Question | Word | Who answers it |
|---|---|---|
| Who are you? | Authentication | Mutual TLS |
| May you do this? | Authorization | Nobody yet |"""

S4 = """Write one allow list for the service that you protect. Then each other caller gets `403`. A status that begins with 4 says that the fault is in the question. `403` means: I understood you, but you may not do this.

```yaml authorizationpolicy.yaml:15
""" + f("authorizationpolicy.yaml") + """
```

| Lines | Question |
|---|---|
| `selector` | Whom does the list protect? No selector means: all Pods of the namespace |
| `action` | What does it do? `ALLOW` or `DENY` |
| `from` | Which callers? `principals` are the names in the certificates, without `spiffe://` |
| `to` | Which methods and paths? No `to` means: all of them |

How does the proxy decide? It looks at the `DENY` policies first. When one fits, the call is refused. Then it looks for `ALLOW` policies. When a Pod has none, each call goes in. When it has one or more, a call must fit one of them.

So the first `ALLOW` policy of a service changes much: it is also a no for all callers that it does not name. A mistake in the name shuts out the good caller too. We wrote `ns/default` in place of `ns/shop`, and the checkout got `403`.

Can the checkout do less? Our checkout only needs to send payments. Add these lines under `from`, and it cannot read `/version` any more:

```yaml
      to:
        - operation:
            methods: ["POST"]
            paths: ["/charge"]
```

The proxy of the payments does the check, not the proxy of the caller. In a test, the newsletter went around its own proxy. This did not help: with the policy alone it got `403`, and in strict mode its connection ended.

Wait one minute after each change. The proxies keep their connections open, and a connection from before the change can still give the old answer. We applied the list, waited 20 seconds, and sent ten calls: two of them still took money. After 60 seconds, no call did.

Why one minute? After a change, the proxy gives its old connections 45 seconds to end, and then it closes them. One minute is a little more. Test each list with two calls: one that must work, and one that must not.

How do you find refused calls later? The app sees nothing of them. Apply `access-log.yaml`, and the proxy writes one line for each call:

```text
$ kubectl logs deploy/payments -c istio-proxy | tail -1
... "POST /charge HTTP/1.1" 403 - rbac_access_denied_matched_policy[none]...
```

`matched_policy[none]` says: no allow list has this caller."""

S5 = """Apply the route before you start the new version. A Service shares its calls between all Pods with the right label, so a new Pod gets its part from the first second.

A route is a rule that says where a call goes. The file of the lab has two parts, with two kinds of Istio:

| Kind | Its question | In our file |
|---|---|---|
| `VirtualService` | How many calls go to which group? | 100 to `v1`, 0 to `v2` |
| `DestinationRule` | Which Pods are in a group? | `v1`: the Pods with the label `version: v1` |

Such a group is called a subset. The number beside it is its weight: the share of 100 calls.

```yaml canary.yaml:14
""" + f("canary.yaml") + """
```

The proxy of the caller reads the route, here the proxy of the checkout. So a caller with no proxy does not follow it.

Why 10, and not 50? If version 2 has a fault, about 10 of 100 calls feel it, not half of them. And 10 calls are enough to see a large fault.

The weights are chances, not a counter. With weight 10, we saw 9, 13 and 6 calls out of 100. For ten calls, you can also see none.

Three mistakes are easy to make:

| Mistake | What happens |
|---|---|
| The new Pods start before the route is there | They get about half of the calls |
| The weight is 10, but version 2 is not there | 11 of our 100 calls got `503`. `istioctl analyze` names this mistake |
| The new Pods have a different label `app` | The Service does not find them, and the allow list does not protect them |

Watch two numbers of version 2 before you give it more: the part of calls with an error, and the time for an answer. A canary that nobody watches is only a slow way to break all.

Istio also reads the Gateway API of Kubernetes, and the project wants to make it the normal way. The lesson [Do you need a service mesh?](#d60) uses its `HTTPRoute`."""

S6 = """Choose the smallest tool that answers your question. A mesh is right when you need a proven name and encryption between many services.

| Your question | Use |
|---|---|
| Which Pods may connect to this port? | A network policy |
| Which program is this, with a proof? | Mutual TLS in a mesh |
| May this program use this path? | An authorization policy in a mesh |
| Is this order right for this customer? | The code of your app |

A network policy looks at labels and ports. It knows no proven name, it knows no path, and it encrypts nothing.

Kubernetes itself does not enforce it. The network plugin does this: the part of a cluster that connects the Pods. Some plugins cannot do it. Then Kubernetes takes the file, and nothing happens. The lesson [A fixed name with a Service](#d41) shows one, and also how a stranger with a copied label gets in.

Use the two together for an important service. The network policy still works when somebody removes a proxy.

This case is real. We started the payments one time with no proxy. The strict file and the allow list were still there, and Kubernetes showed both of them. But no proxy was at the door, so the newsletter took the money again with `200`.

The last row of the table stays with you in each case. A stranger in the checkout has the name of the checkout. So the payment service must still ask: does this order exist, is the amount right, and is this the customer of the order?"""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Take money as the newsletter", 8,
    ["Open the folder `labs/wheelhouse-mesh` in the terminal. Run the first four commands of the box. They make a cluster with the shop, and they wait until it is ready.",
     "Run the next command. It sends a payment from the Pod of the newsletter. No real money moves.",
     "Run the log command, and look for the name of the caller.",
     "Run the last five commands together. Docker gets the image of the script first. Then the script listens on the node for 15 seconds, and the checkout sends a payment."],
    "The answer is `paid 480 euros` and `200`. The log says `paid 480 euros, card of edith`, and no caller. The file `node.txt` has the line `POST /charge HTTP/1.1 ... customer=edith&euros=480`.",
    "kind create cluster --name wheelhouse --wait 90s\nkubectl apply -f shop.yaml\nkubectl config set-context --current --namespace shop\nkubectl wait --for=condition=Available deployment --all --timeout=300s\n" + CALL("newsletter") + "\nkubectl logs deploy/payments\ndocker pull -q python:3.13-slim\n./listen.sh 15 > node.txt &\nsleep 8\n" + CALL("checkout") + "\nsleep 10; cat node.txt")
T1 = step("Put a proxy beside each app", 5,
    ["You need the tool `istioctl`. On a Mac, `brew install istioctl` gets it. Istiod asks for 2 GB of memory, so give Docker more than that.",
     "Run the first command of the box. It installs Istio with only istiod. `--context` names your practice cluster, so this never changes an Istio in a different one.",
     "Run the next two commands. Look at the column READY.",
     "Run the next two commands. They start all apps again, and they wait for the new Pods.",
     "Run the last command, and compare the column READY."],
    "After the label, each Pod still shows `1/1`. After the restart, each Pod shows `2/2`. For up to 30 seconds, you can also see old Pods that end.",
    "istioctl install --context kind-wheelhouse \\\n  --set profile=minimal -y\nkubectl label namespace shop istio-injection=enabled\nkubectl get pods\nkubectl rollout restart deployment --context kind-wheelhouse\nkubectl rollout status deployment --timeout=180s\nkubectl get pods")
T2 = step("Read a certificate, and listen again", 5,
    ["Run the first command of the box. It lists the certificates in the proxy of the newsletter.",
     "Run the second command. It takes the certificate out of the proxy and shows its name. You need `jq` and `openssl` for it.",
     "Run the last four commands together. This is the same test as before."],
    "The certificate has `true` in the column VALID CERT, and its end is one day after its start. The name is `spiffe://cluster.local/ns/shop/sa/newsletter`. In `node.txt`, you see only dots and random signs, and no `edith`.",
    "istioctl proxy-config secret deploy/newsletter\nistioctl proxy-config secret deploy/newsletter -o json \\\n  | jq -r '[.. | .inlineBytes? // empty][0]' \\\n  | base64 -d | openssl x509 -noout -ext subjectAltName\n./listen.sh 15 > node.txt &\nsleep 8\n" + CALL("checkout") + "\nsleep 10; cat node.txt")
T3 = step("Shut out a caller with no name", 5,
    ["Run the first two commands of the box. They start the report in the namespace `office`.",
     "Run the next command. The report asks the payments for their version.",
     "Run the next two commands. They make the mode strict, and they wait one minute.",
     "Run the last two commands. First the report asks again, and then the newsletter takes money."],
    "The report gets `version 1` and `200` at first. In strict mode, it gets `Connection reset by peer`. The newsletter still gets `paid 480 euros` and `200`.",
    "kubectl apply -f office.yaml\nkubectl rollout status deployment -n office\n" + REPORT + "\nkubectl apply -f peerauthentication.yaml\nsleep 60\n" + REPORT + "\n" + CALL("newsletter"))
T4 = step("Write the list, and test it two times", 5,
    ["Run the first two commands of the box. They apply the list, and they wait one minute.",
     "Run the next command. The newsletter sends its payment again.",
     "Run the next command. The checkout sends the same payment.",
     "Run the last command. It shows all payments that the program saw. Count the lines before and after a call of the newsletter."],
    "The newsletter gets `RBAC: access denied` and `403`. The checkout gets `paid 480 euros` and `200`. The refused call has no line in the log. RBAC is short for role-based access control. The minute is necessary: an open connection can keep the old rule for about 45 seconds.",
    "kubectl apply -f authorizationpolicy.yaml\nsleep 60\n" + CALL("newsletter") + "\n" + CALL("checkout") + "\nkubectl logs deploy/payments")
T5 = step("Send ten percent to version 2", 5,
    ["Run the first three commands of the box. The route comes first, and then version 2.",
     "Run the next command. It counts the versions in 100 answers.",
     "Run the next three commands. They change the weights to 90 and 10. Then count again.",
     "Run the last three commands. They send all calls back to version 1, and they remove version 2."],
    "The first count is `100 version 1`. The second count has about 90 for version 1 and about 10 for version 2. Your numbers change with each run.",
    "kubectl apply -f canary.yaml\nkubectl apply -f payments-v2.yaml\nkubectl rollout status deployment/payments-v2\n" + COUNT + "\nsed 's/weight: 100/weight: 90/; s/weight: 0/weight: 10/' canary.yaml > ten.yaml\nkubectl apply -f ten.yaml\nsleep 10\n" + COUNT + "\nkubectl apply -f canary.yaml\nsleep 10\nkubectl delete -f payments-v2.yaml")
T6 = step("Take the proxy away from the door", 4,
    ["Run the first two commands of the box. They start the payments with no proxy.",
     "Run the next two commands. The list is still there, and the newsletter sends its payment.",
     "Run the last three commands. They bring the proxy back, and the newsletter tries again."],
    "With no proxy, the newsletter gets `paid 480 euros` and `200`, and the list is still in the cluster. With the proxy, it gets `403` again. A rule that nobody enforces gives no error.",
    "kubectl patch deployment payments -p \\\n  '{\"spec\":{\"template\":{\"metadata\":{\"labels\":{\"sidecar.istio.io/inject\":\"false\"}}}}}'\nkubectl rollout status deployment/payments; sleep 10\nkubectl get authorizationpolicy\n" + CALL("newsletter") + "\nkubectl rollout undo deployment/payments\nkubectl rollout status deployment/payments; sleep 10\n" + CALL("newsletter"))

ref = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Nobody asks who calls", "steps": [1, 5], "still": "4.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why does the payment service take money from a newsletter?",
     "next": "How do you check each call and leave the code of the apps as it is?",
     "refs": [ref("Kubernetes: Pods can reach each other", K8 + "concepts/services-networking/")]},
    {"h": "A proxy beside each app", "steps": [6, 10], "still": "10.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "How do you check each call and leave the code of the apps as it is?",
     "next": "How does a proxy know who calls?",
     "refs": [ref("Istio: profiles", IS + "setup/additional-setup/config-profiles/"), ref("Istio: how the sidecar comes into the Pod", IS + "setup/additional-setup/sidecar-injection/"), ref("Istio: sidecar or ambient", IS + "overview/dataplane-modes/")]},
    {"h": "Prove the name", "steps": [11, 14], "still": "14.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How does a proxy know who calls?",
     "next": "What happens to a caller that has no name?",
     "refs": [ref("Istio: identity and certificates", IS + "concepts/security/"), ref("Kubernetes: service accounts", K8 + "concepts/security/service-accounts/"), ref("Istio: the settings of the agent", IS + "reference/commands/pilot-agent/")]},
    {"h": "Refuse a caller with no name", "steps": [15, 18], "still": "17.96", "body": S3, "try": T3, "no_figure": "Three modes with the same two questions are a table.",
     "q": "What happens to a caller that has no name?",
     "next": "The newsletter has a name, and it still takes money. Who stops it?",
     "refs": [ref("Istio: PeerAuthentication", IS + "reference/config/security/peer_authentication/"), ref("Kubernetes: custom resources", K8 + "concepts/extend-kubernetes/api-extension/custom-resources/"), ref("Istio: change to strict", IS + "tasks/security/authentication/mtls-migration/")]},
    {"h": "Say who may call", "steps": [19, 24], "still": "20.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "The newsletter has a name, and it still takes money. Who stops it?",
     "next": "The proxies see each call. What else can they do for you?",
     "refs": [ref("Istio: AuthorizationPolicy", IS + "reference/config/security/authorization-policy/"), ref("Istio: safe patterns for policies", IS + "ops/best-practices/security/")]},
    {"h": "A small share for a new version", "steps": [25, 26], "still": "26.96", "body": S5, "figure": CANARY, "try": T5,
     "q": "The proxies see each call. What else can they do for you?",
     "next": "Do you need all of this for your cluster?",
     "refs": [ref("Istio: move calls to a new version", IS + "tasks/traffic-management/traffic-shifting/")]},
    {"h": "When you need it", "steps": [27, 29], "still": "27.96", "body": S6, "try": T6, "no_figure": "Four questions with one answer each are a table.",
     "q": "Do you need all of this for your cluster?",
     "next": "Istio is one mesh, and it is not the only one. What does a mesh cost, and when is it too much? The lesson [Do you need a service mesh?](#d60) shows it.",
     "refs": [ref("Kubernetes: network policies", K8 + "concepts/services-networking/network-policies/")]},
]

L = {
    "id": "d59", "format": 2, "title": "Istio: who may call whom", "minutes": 95, "film": "d59-concept", "terminal": {"dir": "wheelhouse-mesh", "branch": ""},
    "lead": "Edith did not buy anything, but Wheelhouse took 480 euros from her card. The call came from the newsletter program, and the payment service did not ask who calls.",
    "goal": "By the end, you can give each program a proven name, encrypt the calls, and write a list of the callers of one service. You can also send a small share of the calls to a new version.",
    "before": [
        {"id": "d58", "idea": "A proxy beside each app makes the calls, and one control plane sends the settings to all proxies."},
        {"id": "d41", "idea": "A Service gives some Pods one fixed name. A label is not a proof of who a Pod is."},
        {"id": "d11", "idea": "With TLS, a server shows a certificate, and nobody on the way can read the text."}],
    "warmup": {
        "q": "All programs of a shop are in a mesh with strict mutual TLS. A stranger gets into the newsletter program, and calls the payment service from there. What happens?",
        "options": ["The call is refused, because the stranger has no certificate", "The payment service takes the money", "The call is refused, because its text is encrypted", "The mesh takes the certificate away from the newsletter"],
        "answer": 1,
        "why": "We tried it: `paid 480 euros`, status `200`. The newsletter has a true certificate, and the stranger uses it. Mutual TLS proves the name. It does not say what this name may do."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares Istio with a company that gives each worker a badge. The badge office is istiod, the reader at the door is the proxy, and the list at the door is the authorization policy. A true badge does not open each door. This picture stops at one place: a badge does not hide what people say in the corridor. Mutual TLS also hides the text of the call.",
    "in_your_world": "You meet this in the log of an app: `RBAC: access denied` with `403` is the text of an Istio proxy, not of your app. `Connection reset by peer` after a change of the mesh usually shows a caller with no proxy. You also meet it in a review. When a pull request adds a Deployment with no `serviceAccountName`, ask for one.",
    "mistake": "The usual mistake is to stop after `mode: STRICT`. All calls are encrypted, and the team thinks that the payments are safe. But each program in the mesh may still call them. Write an authorization policy for the most important service, and test it with a caller that must get `403`.",
    "compare": {
        "title": "Three rules that sound the same",
        "head": ["Question", "Network policy", "Peer authentication", "Authorization policy"],
        "rows": [["What does it ask?", "Has this Pod the right label?", "Has this caller a certificate?", "Is this name on the list?"],
                 ["Does it stop the newsletter?", "Yes, if its label is not allowed", "No", "Yes, with `403`"],
                 ["Does it look at a path?", "No", "No", "Yes"],
                 ["Who enforces it?", "The network plugin", "The proxy", "The proxy"],
                 ["What does the caller see?", "No connection", "Connection reset", "`403`"]],
        "note": "The network policy column comes from the documentation and from the lesson on Services. The two others were measured in this lab."},
    "worked": {
        "title": "Be the proxy of the payments for four calls",
        "steps": [
            {"say": "You stand in front of the payments. The mode is strict, and your list has one name: `cluster.local/ns/shop/sa/checkout`."},
            {"say": "Call 1 comes from the report in the namespace `office`. It shows no certificate. Strict mode is your first question, so you end the connection. No status goes back.", "code": "no certificate:  connection reset", "lang": "text"},
            {"say": "Call 2 comes from the newsletter. Its certificate is true, and the name is `ns/shop/sa/newsletter`. The first question is answered with yes."},
            {"say": "Now you read the list. The name is not on it, and a service with an allow list refuses all other names.", "code": "true name, not on the list:  403", "lang": "text"},
            {"say": "Call 3 comes from the checkout. Its certificate is true, and its name is on the list. You give the call to the payment program.", "code": "true name, on the list:  200", "lang": "text"},
            {"say": "Call 4 comes from the newsletter, with a header that says: I am the checkout. You do not read names from headers. You take the name from the certificate, so the answer is `403` again."}]},
    "lab": {
        "title": "Let the report read, and no more", "minutes": 20,
        "files": ["labs/wheelhouse-mesh/authorizationpolicy.yaml", "labs/wheelhouse-mesh/office.yaml"],
        "run": "kubectl apply -f shop.yaml -f office.yaml\nkubectl apply -f peerauthentication.yaml -f authorizationpolicy.yaml",
        "steps": ["Use the cluster of the boxes, and run the two commands above. The office needs its report again: it may read `/version` of the payments, and it may not take money. Write down which of the two files must change, and which name the report has.",
                  "Give the report a proxy: label the namespace `office`, and start its Deployment again. Then run the call of the report, and write down the status.",
                  "Add a second rule to `authorizationpolicy.yaml`. It has the name of the report, the method `GET` and the path `/version`. Apply the file, and wait one minute.",
                  "Test four calls. The report reads `/version`. Then the report, the newsletter and the checkout each send a payment.",
                  "Remove the cluster with `kind delete cluster --name wheelhouse`."],
        "hints": ["The name has the namespace in it: `cluster.local/ns/office/sa/report`.",
                  "Each `- from:` begins a new rule. Put `to:` under the same rule, at the same indent as `from:`.",
                  "For the payment of the report, call `payments.shop/charge`, because the report is in a different namespace."],
        "done_when": "The report gets `200` for `/version` and `403` for a payment. The newsletter gets `403`, and the checkout gets `200`."},
    "drill": {
        "title": "Write a list from memory", "minutes": 5,
        "prompt": "Close this page. Write an authorization policy for the Pods with the label `app: stock` in the namespace `shop`. Only the service account `checkout` of the same namespace may call, and only with `GET`. Then compare your lines with the answer.",
        "answer": {"lang": "yaml", "src": "apiVersion: security.istio.io/v1\nkind: AuthorizationPolicy\nmetadata:\n  name: stock-callers\n  namespace: shop\nspec:\n  selector:\n    matchLabels:\n      app: stock\n  action: ALLOW\n  rules:\n    - from:\n        - source:\n            principals:\n              - cluster.local/ns/shop/sa/checkout\n      to:\n        - operation:\n            methods: [\"GET\"]"}},
    "recap": ["In a cluster with no rules, each program can call the payments, and somebody who controls the node can read the text.",
              "Istio puts a proxy beside each app when a Pod starts, so start old Pods again.",
              "The service account is the name of a program, and istiod signs a certificate with this name for 24 hours.",
              "Strict mutual TLS refuses a caller with no certificate. It does not refuse a caller with the wrong name.",
              "An authorization policy is the list of callers. One allow list refuses each name that is not on it.",
              "A route with weights gives a new version a small share. Apply it before the new version starts."],
    "quiz": [
        {"q": "You label a namespace with `istio-injection=enabled`. One hour later, a policy on its Pods has no effect. What do you look at first?",
         "options": ["The end date of the certificate of istiod", "The column READY: the Pods can still have no proxy", "The number of nodes", "The weight in the route"],
         "answer": 1, "why": "Istio adds the proxy only when a new Pod starts. With `1/1`, no proxy is there, so nobody enforces the policy. Start the Deployments again."},
        {"q": "After the change to `STRICT`, one old program gets `Connection reset by peer`. What is the best repair?",
         "options": ["Set the full mesh to `DISABLE`", "Add the program to the allow list, and change nothing else", "Give the program a proxy, so that it has a certificate", "Give the program the certificate of the checkout"],
         "answer": 2, "why": "The program shows no certificate, so strict mode ends the connection before a list is read. With a proxy, it gets its own name. Then the list can allow it."},
        {"q": "The checkout and the newsletter use the same service account `shop-app`. Your policy allows `sa/shop-app`. Who can call the payments?",
         "options": ["The two programs", "Only the checkout, because Istio knows the Deployment", "Nobody, because two programs share a name", "Only the program that started first"],
         "answer": 0, "why": "The name in the certificate is the service account. Istio cannot see a difference. We gave the newsletter the account of the checkout, and its payment got `200`."},
        {"q": "You add the first `ALLOW` policy to a service, for a new program. At once, an old program gets `403`. Why?",
         "options": ["Two policies cannot work together", "The certificate of the old program ended at this moment", "The old program needs a restart after each policy", "An allow list refuses each caller that it does not name"],
         "answer": 3, "why": "With no `ALLOW` policy, all calls go in. With the first one, a call must fit one of the rules. Put all good callers on the list before you apply it."},
        {"q": "A Pod is new, and a network policy allows only Pods with the label `app=checkout`. How can a stranger who may start Pods get in?", "from": "d41",
         "options": ["The stranger cannot get in, because labels are secret", "With a Pod that has the same label", "Only with the private key of the checkout", "With a second Service of the same name"],
         "answer": 1, "why": "A label is a word that each writer of a file can choose. It proves nothing. A certificate from istiod needs the token of the service account."}],
    "terms": [
        {"term": "istiod", "plain": "The main program of Istio. It adds the proxies, signs the certificates and sends the rules."},
        {"term": "Service account", "plain": "The identity of a program in Kubernetes. For Istio, it is the name of the program."},
        {"term": "Mutual TLS", "plain": "TLS in which the two sides show a certificate: the caller and the service."},
        {"term": "Permissive and strict", "plain": "Permissive takes calls with and without a certificate. Strict takes only calls with a certificate."},
        {"term": "Authorization policy", "plain": "The list that says which names may call a service, and with which methods and paths."},
        {"term": "Token of a Pod", "plain": "A small signed text in each Pod with the name of its service account. Kubernetes can check it."},
        {"term": "Principal", "plain": "The word for the name of a caller in a policy, for example `cluster.local/ns/shop/sa/checkout`."},
        {"term": "Canary", "plain": "A new version that gets only a small share of the calls."}],
    "commands": [
        {"cmd": "istioctl install --set profile=minimal -y", "what": "Install Istio with only istiod."},
        {"cmd": "kubectl label namespace shop istio-injection=enabled", "what": "Each new Pod of this namespace gets a proxy."},
        {"cmd": "kubectl rollout restart deployment", "what": "Start all Deployments of the namespace again, so that the Pods are new."},
        {"cmd": "istioctl proxy-status", "what": "List the proxies that istiod knows."},
        {"cmd": "istioctl proxy-config secret deploy/newsletter", "what": "Show the certificates in one proxy, with their dates."},
        {"cmd": "istioctl x authz check deploy/payments", "what": "Show the authorization policies that one proxy has."},
        {"cmd": "istioctl analyze", "what": "Look for known mistakes in the Istio files of the namespace."},
        {"cmd": "kubectl logs deploy/payments -c istio-proxy", "what": "Read the log of the proxy, not of the app."}],
    "explain_back": {
        "prompt": "A teammate says: \"We have strict mutual TLS now, so nobody can call the payments without permission.\" Explain what is right, what is wrong, and what you add.",
        "answer": "Strict mutual TLS refuses a caller with no certificate, and it hides the text on the way. But each program in the mesh has a certificate, also the newsletter. So a stranger in the newsletter can still call the payments. I add an authorization policy that allows only the service account of the checkout. Then I test it with one call that must work and one that must get 403."},
    "interview": [
        {"q": "What is the difference between authentication and authorization in a mesh?",
         "a": "Authentication answers: who is this? Mutual TLS does it with the certificate of the caller. Authorization answers: may this name do this? An authorization policy does it. The first one alone refuses no program that is in the mesh."},
        {"q": "How does a Pod get its identity in Istio?",
         "a": "The Pod runs with a service account. The Istio agent beside the proxy makes a private key and sends a signing request with the token of this account to istiod. Istiod checks the token and signs a certificate for 24 hours. The name in it has the namespace and the service account."},
        {"q": "How do you move a running system to strict mutual TLS?",
         "a": "I begin in permissive mode and give all callers a proxy. Then I look in the numbers of the proxies for calls with no name. When I find none, I change one namespace to strict, and I watch for connection resets. Then I take the next namespace."},
        {"q": "What does a service mesh not protect?",
         "a": "A stranger in a program that is allowed. The call has the right name, so the policy says yes. The app must still check the order, the amount and the customer. A Pod with no proxy is also not protected."}],
    "deeper": {"minutes": 8, "body": """How do you test a list before it refuses real callers? Add one annotation to the policy:

```yaml authorizationpolicy.yaml:5
metadata:
  name: payments-callers
  namespace: shop
  annotations:
    istio.io/dry-run: "true"
```

Now the proxy counts the calls that the list refuses, but it lets them in. In our test, the newsletter still got `200`, and the counter `shadow_denied` of the proxy went from 0 to 1. The documentation calls this annotation experimental.

**See the counters.** Each proxy counts its calls with the name of the caller. This command shows them for the payments:

```bash
kubectl exec deploy/payments -c istio-proxy -- \\
  pilot-agent request GET stats/prometheus | grep '^istio_requests_total'
```

Look at `source_principal` and `response_code`. A line with `source_principal="unknown"` is a caller with no certificate. When you see no new call with `unknown` for one week, you can change to strict.

**Refuse all callers at first.** A policy with the empty line `spec: {}` allows nobody. We tried it, and the checkout got `403` too. Some teams begin a new namespace in this way, and then add one list for each service.

Whose certificates are these? Istiod makes its own authority at the first install. If you lose it, all names must get new certificates. For a real cluster, you can give istiod a certificate of the authority of your company."""},
    "sources": [
        {"title": "Istio: security, the ideas", "url": IS + "concepts/security/"},
        {"title": "Istio: AuthorizationPolicy", "url": IS + "reference/config/security/authorization-policy/"},
        {"title": "Istio: change to strict mutual TLS", "url": IS + "tasks/security/authentication/mtls-migration/"},
        {"title": "Istio: test a policy with no effect", "url": IS + "tasks/security/authorization/authz-dry-run/"},
        {"title": "Kubernetes: network policies", "url": K8 + "concepts/services-networking/network-policies/"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d59.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d59.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 3, 6): L["sections"][n - 1]["try"]["code"]["in"] = "wheelhouse-mesh"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
