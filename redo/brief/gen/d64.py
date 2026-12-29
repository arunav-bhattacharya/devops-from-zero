"""Lesson d64, "Secrets, access and policies": one part for each chapter of the film. Run: python3 redo/brief/gen/d64.py

Each output comes from a run (a Mac with 18 cores, kind 0.33.0, Kubernetes 1.37.0, Kyverno 1.20.0, PostgreSQL 18) with labs/greenleaf/access.
The commands and the logs: brief/runs/d64/. The film: videos/story/d64. The text obeys ASD-STE100. The page has the work at the desk and does not tell the story again.
"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d64_fig import F2
LAB = ROOT.parent / "labs/greenleaf/access"
code = lambda name: (LAB / name).read_text().rstrip()
LOG = (ROOT / "brief/runs/d64/film1.log").read_text()
HOLE = (ROOT / "brief/runs/d64/hole2.log").read_text()
OLD = re.search(r"olive-pot-\d{4}", LOG)[0]
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."

S1 = f"""Git keeps each saved version of each file, because you can need an old version again. All versions together are the history. So "is a password in this project?" is two questions: is it in the files of today, and was it there at any time?

```text
$ git -C shop-code grep -n DB_PASSWORD settings.py
settings.py:5:DB_PASSWORD = os.environ["DB_PASSWORD"]
$ git -C shop-code log -p --oneline -S'DB_PASSWORD' settings.py
... Remove the password from the code
...
-DB_PASSWORD = "{OLD}"
+DB_PASSWORD = os.environ["DB_PASSWORD"]
... First version of the shop
...
+DB_PASSWORD = "{OLD}"
```

`-C shop-code` means: work in this folder. `git grep` reads the files of today. `git log -S'WORD'` finds each commit that changes how many times the word is there. `-p` shows the change. Leave out the file name to search all files, and add `--all` to search all branches.

This works when you know a word. Often you do not know it. A scanner is a program that reads all versions and looks for texts with the form of a key. We tested gitleaks 8.30.1 with two repositories:

| Repository | Files of today | Full history |
|---|---|---|
| A random token of 40 characters, deleted | No leak | 1 leak |
| The shop, with `{OLD}`, deleted | No leak | No leak |

The scanner looks for the known form of a key, or for a long random text. A password from normal words has no such form. So a clean scan does not prove that the history is clean.

Can you write the history again? Yes, with a tool such as `git filter-repo`. We did it: the new repository did not have the password any more, but an older copy still had it. GitHub says the same: end the password first. After that, a clean history is usually not necessary."""

S2 = f"""The prices of the shop are in a database, a program that keeps lists and answers questions about them. It opens only with a name and a password, and it has its own list of them. So only a change there ends a password. Work in this order after a leak. The first two steps are for the next ten minutes, and the others are for today:

1. Make a new password, and give it to the database.
2. End the open sessions of this user.
3. Prove that the old password fails.
4. Give the new password to each program that needs it.
5. Look at what the stranger did, and repair it.

```text
$ echo "DB_PASSWORD=$(openssl rand -hex 12)" > ~/keys/shop-db.env
$ ./set-password.sh ~/keys/shop-db.env
0 open sessions ended
The user shop has a new password.
$ ./sign-in.sh ~/keys/shop-db-old.env
psql: error: connection to server at "db.greenleaf.example" ...
FATAL:  password authentication failed for user "shop"
```

Why step 2? The time from a sign-in to its end is a session. The database asks for the password only at the start of it, and not again for each order. We changed the password while a session was open. That session went on and got an answer, and at the same time a new sign-in with the old password failed. So the script also calls `pg_terminate_backend`, an order of PostgreSQL that ends a session.

The script gives the password to the database through a pipe, with the command `\\password` of psql. So the password does not stand in the history of your terminal or in the log of the database.

Two more changes make the next leak smaller:

| Change | What it does |
|---|---|
| `revoke update on prices from shop` | It takes away the right to change this list. The shop only reads it. The same stranger gets `permission denied for table prices` |
| One user for each program | The log shows which program it was |

With two users, you can also rotate with no pause. Give the program a second user with its own password, and start it again. Then end the first user."""

S3 = """A Secret is an object in the cluster for a value that few people can see: a name, and a text behind it. The shop gets its password from there, so it stands in no file of the project. The lesson [Settings: ConfigMap and Secret](#d42) shows how a Pod gets it, and why base64 is not a lock.

Kubernetes has no command "change this value from a file". The usual way is to make the object on the laptop and send it:

```bash
kubectl create secret generic shop-db -n shop \\
    --from-env-file="$HOME/keys/shop-db.env" \\
    --dry-run=client -o yaml | kubectl apply -f -
```

`--dry-run=client -o yaml` only prints the object. `kubectl apply` then changes the one in the cluster. Do not save the printed text in a file of your project: each person can turn base64 back.

The Pods do not see the change. They read the variable at their start, so start them again:

```text
$ curl localhost:8000/price/olive-tree
No price now. Please come back later.
$ kubectl rollout restart deployment/shop -n shop
deployment.apps/shop restarted
$ curl localhost:8000/price/olive-tree
olive tree: 89 euros
```

Somebody must also keep the value outside of the cluster, because a cluster can break. One person can use a file. But with ten passwords on five laptops, nobody knows who has which one. A secret store is one program that keeps all of them, gives each one only to the right people, and writes down who read it. Three common ways:

| Way | What stands in Git | Good for |
|---|---|---|
| A file outside of Git, and a password manager | Nothing | One person or a small team |
| A secret store, and a program that copies the value (External Secrets Operator) | The name of the password | Many passwords, a cloud |
| An encrypted Secret (Sealed Secrets, SOPS) | A locked text | A team that wants all in Git, with no store |

We did not run the last two ways. The links below show them. In each way, the cluster still has a normal Secret at the end. So the next three parts are necessary with a store too."""

S4 = """The cluster permits nothing to a new person. So you write down what is permitted. A role is this list: `resources` are the kinds of things, and `verbs` are the actions on them. A role binding says who gets the list. The two together are RBAC, role-based access control. The role of the helper:

```yaml helper.yaml:8,9
""" + "\n".join(code("helper.yaml").split("---")[0].rstrip().split("\n")) + """
```

Then ask the cluster. `kubectl auth can-i` gives the answer of the real rules, and `--as` asks for a different name:

```text
$ kubectl auth can-i create pods -n shop --as=helper
yes
$ kubectl auth can-i get secrets -n shop --as=helper
no
$ kubectl get secret shop-db -n shop --as=helper
Error from server (Forbidden): secrets "shop-db" is forbidden: User "helper"
cannot get resource "secrets" in API group "" in the namespace "shop"
```

To act with a different name is also a right, with the name `impersonate`. An administrator has it, and the helper does not.

These rights give more than their name says. We tested the first three lines. The second sentence of the star comes from the documentation:

| Right | What it also gives |
|---|---|
| `list` on Secrets | All values. `get secret shop-db` was forbidden, but `get secrets -o yaml` printed the password |
| `*` on `*`, the star for "all" | Also Secrets. Also each kind of thing that comes later |
| `create` on Pods | Each Secret of the namespace, and the rights of each service account there (the next part) |
| `create` on `pods/exec` | A command in each Pod, so also `printenv` |

A program can send orders to the cluster too, so it needs a name for its role. This name is a service account. The full name is `system:serviceaccount:NAMESPACE:NAME`. Kubernetes puts a token for it into each Pod, as a file. A token is a long text that proves the name. The shop does not need it, so its service account has `automountServiceAccountToken: false`, and the folder with the token is not there.

The words are the same as in a cloud: a role there also is a list of rights that somebody takes. The lesson [Sign in with no stored key](#d13) shows it for AWS."""

S5 = """This Pod reads the Secret for a person who cannot read it:

```yaml look.yaml:11,13,14
""" + code("look.yaml") + """
```

```text
$ kubectl create -f look.yaml --as=helper
pod/look created
$ kubectl logs look -n shop --as=helper
PASSWORD_LINE
```

The command `printenv` prints one environment variable, and all that a Pod prints goes into its log. The cluster checks only the right of the helper to create a Pod. Then the kubelet, the program that starts the Pods on each server, brings the Secret into the Pod with its own rights. Nobody asks again if the helper can read it. The documentation of Kubernetes says it clearly: a person who can create a Pod that uses a Secret can also see its value.

Each hole has its own cure, and each cure has a limit:

| Hole | Cure | What stays open |
|---|---|---|
| The old password in Git | Rotate it | What a stranger read before, stays known |
| `get` or `list` on Secrets | A small role | Administrators |
| A Pod that uses the Secret | A second namespace with no Secret, or the policy of the next part | People who can make a Deployment |
| A Pod that reads the disk of the server | Pod Security (the next part) | Administrators of the server |
| A Pod with the service account of a different program | A second namespace | The rights of the accounts in the same namespace |
| The password in a log | Rotate it after you close the way | Nothing for this password |

The second namespace is the best cure for the third line. We made the namespace `practice` and gave the helper the same role there. The Pod `look` did not start: `secret "shop-db" not found`. It does not help against a Pod that reads the disk. So it needs the rule of the next part too."""

S6 = """RBAC sees only the kind of a thing and the action: create, Pod. It does not see what is in the Pod. So the cluster has a second check after RBAC, admission control. It gets the full object before the cluster stores it, and it can refuse it. What is good and what is bad, you write into a policy. The important lines of this one:

```yaml policy/no-secret-in-own-pod.yaml:2,6
POLICY
```

The lines after `expression` are questions with the answer yes or no, in a small language with the name CEL. `request.userInfo.username` is the name of the sender. A Pod from a Deployment comes from a program of Kubernetes, and its name begins with `system:serviceaccount:kube-system:`. So the policy looks only at Pods that somebody sends directly.

With `Audit`, the Pod starts, and a report comes. With `Deny`, the cluster refuses it:

```text
REPORT
$ kubectl create -f look.yaml --as=helper
DENY
```

Test a policy with good and bad objects. These are our results with `Deny`:

| Object | Result |
|---|---|
| `look.yaml`, the Secret as a variable | Refused |
| `look-file.yaml`, the Secret as a file | Refused |
| A Pod with no Secret | Starts |
| The shop, after `rollout restart` | Starts |
| `look-deployment.yaml`, a Deployment that prints the Secret, from the administrator | Starts, and prints the password |
| `look-node.yaml`, a Pod with no Secret that reads the disk of the server | Starts, and finds the password |
| A Pod with the service account `backup`, which has the right to read `shop-db` | Starts, and prints the password |

The last three lines are the ways that stay open. For the Deployment, RBAC helps: the helper has no right to make one. For a service account, a second namespace helps, because a Pod can use only the accounts of its own namespace.

The disk of the server needs a second rule. The cluster keeps all its Secrets in one store, etcd, and here this store lies on the disk of the only server. A Pod can ask for a folder of this disk, with `hostPath`:

```yaml look-node.yaml:3
volumes:
  - name: disk
    hostPath: {path: /var/lib/etcd}
```

```text
$ kubectl create -f look-node.yaml --as=helper
pod/look-node created
$ kubectl logs look-node -n shop --as=helper
NODELOG
```

The Pod prints only six signs of each value. The first line is the new password. The second one is the old password, because this file keeps old values too, until Kubernetes cleans it.

The policy saw no Secret in this Pod, so it said yes. To the disk, the word "namespace" means nothing: the store has the Secrets of all namespaces. In a large cluster, etcd is on servers of its own. But each server keeps the settings of its own containers in a folder, with their passwords. A Pod with `hostPath` found the password there too.

Kubernetes has a ready rule against such Pods: Pod Security. Its level `baseline` refuses Pods that reach out to their server. One label on the namespace switches it on:

```bash
kubectl label namespace shop \\
    pod-security.kubernetes.io/enforce=baseline
```

After that, the cluster refused `look-node.yaml`, and the shop still started. Each namespace in which people can start Pods needs its own label, also `practice`.

A policy looks only at orders that make or change something. It cannot see `kubectl get secret`. For readers, only RBAC helps."""

lines = code("policy/no-secret-in-own-pod.yaml").split("\n")
cut = lambda a, b: "\n".join(lines[next(i for i, l in enumerate(lines) if a in l):next(i for i, l in enumerate(lines) if b in l)])
POLICY = cut("spec:", "matchConstraints") + "\n  ...\n" + cut("matchConditions", "variables:") + "\n  ...\n" + cut("validations:", "variables.all.all") + "\n        ..."
NEWPW = re.search(r"logs look -n shop --as=helper\n([0-9a-f]{6}\.\.\.)", LOG)[1]
REPORT = "$ kubectl get policyreports -n shop\nNAME      KIND  NAME  PASS  FAIL\n" + re.search(r"^([0-9a-f]{4})\S+\s+Pod\s+look\s+0\s+1\s", LOG, re.M)[1] + "...   Pod   look  0     1"
DENY = "Error from server: ... denied the request: Policy no-secret-in-own-pod\nfailed: A Pod that you start yourself cannot use a Secret."
S5 = S5.replace("PASSWORD_LINE", NEWPW); NODELOG = re.search(r"logs look-node -n shop --as=helper\n((?:DB_PASSWORD: .*\n)+)", HOLE)[1].rstrip(); NODELOG = re.sub(r"(?<=: )[0-9a-f]{6}", NEWPW[:6], NODELOG); S6 = S6.replace("NODELOG", NODELOG).replace("POLICY", POLICY).replace("REPORT", REPORT).replace("DENY", DENY)

S7 = """Take the first line that fits, and add the lines above it:

| Your case | Do this |
|---|---|
| One person, one server | A password manager, and a file outside of Git |
| A small team | A scan before each push, and one database user for each program |
| Many people in one cluster | Small roles, one namespace for each team, Pod Security, and a policy |
| Many passwords | A secret store |

GitHub can also look for keys at the moment when you push, and stop the push. This is push protection. For public repositories it is there for free. As we saw, a password from normal words has no known form.

Look at these lists two times in a year, and each time when a person leaves:

- Who can start Pods or Deployments in the namespace?
- Who can read or list Secrets?
- Which password did this person know? Rotate it on the last day.

Write down where each password is used. The worked example below shows why."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


NEW = 'echo "DB_PASSWORD=$(openssl rand -hex 12)" > ~/keys/shop-db.env\n./set-password.sh ~/keys/shop-db.env'
PUT = 'kubectl create secret generic shop-db -n shop \\\n    --from-env-file="$HOME/keys/shop-db.env" \\\n    --dry-run=client -o yaml | kubectl apply -f -\nkubectl rollout restart deployment/shop -n shop\nkubectl rollout status deployment/shop -n shop'
T1 = step("Find the deleted password", 5,
    ["Open a terminal in the folder `labs/greenleaf/access`.",
     "Run the first line. It makes a small repository, `shop-code`, with four commits.",
     "Search the files of today. Then search the history.",
     "Look at the option `--no-pager`: it prints a long text directly. Without it, Git can open a window for the text, and the key `q` closes this window.",
     "Make a copy of the repository, and search the copy."],
    "The files of today have no password. The history has a line such as `-DB_PASSWORD = \"" + OLD + "\"`, and the copy has the same one. Your number is a different one, because the script invents it.",
    "./make-history.sh\ngit --no-pager -C shop-code grep -n DB_PASSWORD settings.py\ngit --no-pager -C shop-code log -p --oneline -S'DB_PASSWORD' settings.py\ngit clone -q shop-code shop-copy\ngit -C shop-copy log -p --oneline -S'DB_PASSWORD' settings.py | grep olive")
T2 = step("End the old password", 10,
    ["Install kind and kubectl. Docker must run.",
     "Do you have a container of your own with the name `db`? Give it a different name first, for example `docker rename db my-db`, because this lesson deletes it later.",
     "Run `./start.sh`. It makes a cluster, a database, and the shop with the old password, and the first time takes longest, because Docker gets the images. Then ask for a price.",
     "Play the stranger: change all prices to one euro with the old password. Ask for the price again.",
     "Rotate the password. Then try the old one and the new one.",
     "Load the correct prices again."],
    "The old password gives `password authentication failed for user \"shop\"`. The new one shows four plants, first with `1`, and then with the prices 89, 64, 6 and 4.",
    "./start.sh\ncurl localhost:8000/price/olive-tree\n./sign-in.sh ~/keys/shop-db-old.env \"update prices set euros = 1\"\ncurl localhost:8000/price/olive-tree\n" + NEW + "\n./sign-in.sh ~/keys/shop-db-old.env\n./sign-in.sh ~/keys/shop-db.env\n./admin.sh < prices.sql\n./sign-in.sh ~/keys/shop-db.env")
T3 = step("Give the shop the new password", 5,
    ["Ask the shop for a price. It has none.",
     "Look into its log for the reason.",
     "Put the new password into the Secret, and start the shop again.",
     "Wait five seconds, and ask again."],
    "First `No price now. Please come back later.`, and in the end `olive tree: 89 euros`.",
    "curl localhost:8000/price/olive-tree\nkubectl logs deployment/shop -n shop | grep FATAL | tail -1\n" + PUT + "\nsleep 5\ncurl localhost:8000/price/olive-tree")
T4 = step("Give the helper a small role", 5,
    ["Ask what the helper can do now.",
     "Send the role and its binding, and ask again.",
     "Try to read the Secret as the helper.",
     "Ask the same for the service account of the shop."],
    "Create Pods: first `no`, then `yes`. Get Secrets: `no` for the helper and for the shop. The try ends with `Forbidden`.",
    "kubectl auth can-i create pods -n shop --as=helper\nkubectl apply -f helper.yaml\nkubectl auth can-i create pods -n shop --as=helper\nkubectl auth can-i get secrets -n shop --as=helper\nkubectl get secret shop-db -n shop --as=helper\nkubectl auth can-i get secrets -n shop \\\n    --as=system:serviceaccount:shop:shop")
T5 = step("Go around the role", 6,
    ["Start the Pod `look` as the helper, wait ten seconds, and read its log. If the log is empty, wait again and repeat the line.",
     "Remove the Pod.",
     "Make a second namespace, and give the helper the same role there.",
     "Start the same Pod there, wait again, and look at it."],
    "The log of the first Pod has the new password. The second Pod shows `CreateContainerConfigError`, because the namespace `practice` has no Secret.",
    "kubectl create -f look.yaml --as=helper\nsleep 10\nkubectl logs look -n shop --as=helper\nkubectl delete pod look -n shop --as=helper\nkubectl create namespace practice\nsed 's/namespace: shop/namespace: practice/' helper.yaml \\\n    | kubectl apply -f -\nsed 's/namespace: shop/namespace: practice/' look.yaml \\\n    | kubectl create --as=helper -f -\nsleep 10\nkubectl get pod look -n practice --as=helper")
T6 = step("Report first, then refuse", 15,
    ["Install helm, and then install Kyverno. `--kube-context` names your practice cluster, so Helm never changes a different one. Each line `sleep` waits 20 or 30 seconds for the cluster.",
     "Does an answer say `timeout` or `failed calling webhook`? Then the cluster has too much work at this moment. Wait one minute, and repeat the commands from this one on.",
     "Send the policy with `Audit`. Start the Pod, read the report, and remove the Pod.",
     "Change `Audit` to `Deny`, and send the policy again.",
     "Try the bad Pod again, and then a good one.",
     "Now read the disk of the server, as the helper. This Pod uses no Secret, so the policy lets it in. Switch on Pod Security for both namespaces, and try it again.",
     "Both ways are closed. So rotate the password one last time. The script `rotate.sh` has the commands of the parts 2 and 3 in one file."],
    "The report has the line `look` with `1` in the column `FAIL`. After the change, the answer is `denied the request`, and `pod/hello created` for the good Pod. The log of `look-node` has the first six signs of the passwords, `DB_PASSWORD: ...`. After the label, the answer is `violates PodSecurity`. The shop shows its price at the end.",
    "helm install kyverno kyverno --version 3.10.0 -f kyverno.yaml \\\n    --kube-context kind-greenleaf \\\n    --repo https://kyverno.github.io/kyverno \\\n    -n kyverno --create-namespace --wait\nsleep 20\nkubectl apply -f policy/no-secret-in-own-pod.yaml\nsleep 20\nkubectl create -f look.yaml --as=helper\nsleep 30\nkubectl get policyreports -n shop\nkubectl delete pod look -n shop --as=helper\n\n"
    "sed -i.bak 's/\\[Audit\\]/[Deny]/' policy/no-secret-in-own-pod.yaml\nkubectl apply -f policy/no-secret-in-own-pod.yaml\nsleep 20\nkubectl create -f look.yaml --as=helper\nkubectl run hello -n shop --image=greenleaf:1.5.0 \\\n    --restart=Never --as=helper -- echo hello\n\nkubectl create -f look-node.yaml --as=helper\nsleep 10\nkubectl logs look-node -n shop --as=helper\nkubectl delete pod look-node -n shop --as=helper\nkubectl label namespace shop practice \\\n    pod-security.kubernetes.io/enforce=baseline\nkubectl create -f look-node.yaml --as=helper\n\n./rotate.sh\nsleep 5\ncurl localhost:8000/price/olive-tree")
T7 = step("Clean up", 3,
    ["Do the task below now, if you want to do it. It needs the cluster.",
     "Remove the cluster, the database and the image.",
     "Remove the passwords and the two repositories of this lab, and put the policy back."],
    "`kind get clusters` does not show `greenleaf` any more.",
    "kind delete cluster --name greenleaf\ndocker rm -f -v db\ndocker image rm greenleaf:1.5.0\nrm ~/keys/shop-db.env ~/keys/shop-db-old.env\nrm -rf shop-code shop-copy\nmv policy/no-secret-in-own-pod.yaml.bak policy/no-secret-in-own-pod.yaml\nkind get clusters")

docs = lambda t, u: {"title": t, "url": u, "kind": "docs"}
D_GH = docs("GitHub: remove sensitive data from a repository", "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository")
D_RBAC = docs("Kubernetes: good practices for RBAC", "https://kubernetes.io/docs/concepts/security/rbac-good-practices/")
D_SEC = docs("Kubernetes: good practices for Secrets", "https://kubernetes.io/docs/concepts/security/secrets-good-practices/")
D_KYV = docs("Kyverno: ValidatingPolicy", "https://kyverno.io/docs/policy-types/validating-policy/")
D_PSS = docs("Kubernetes: Pod Security Standards", "https://kubernetes.io/docs/concepts/security/pod-security-standards/")
Q = ["The password is not in the code any more. Why can a stranger still use it?", "The password is in each copy. How do you end it?", "The old password is dead. How does the shop get the new one?",
     "The password is in a Secret now. Who can open it?", "The helper cannot read Secrets. Is the password safe?", "The role has a hole. Who reads what is inside an order?", "Do you need all of this for each app?"]
SECTIONS = [
    {"h": "Deleted is not ended", "steps": [1, 6], "still": "5.96", "body": S1, "try": T1, "no_figure": FILM, "refs": [D_GH, docs("Git: search the history with -S", "https://git-scm.com/docs/git-log")]},
    {"h": "Change the password first", "steps": [7, 11], "still": "9.96", "body": S2, "try": T2, "figure": F2, "refs": [docs("PostgreSQL: psql and its command for a password", "https://www.postgresql.org/docs/18/app-psql.html")]},
    {"h": "Where a password lives", "steps": [12, 14], "still": "13.96", "body": S3, "try": T3, "no_figure": FILM, "refs": [docs("External Secrets Operator", "https://external-secrets.io/latest/"), D_SEC]},
    {"h": "Who can do what", "steps": [15, 18], "still": "18.96", "body": S4, "try": T4, "no_figure": FILM, "refs": [D_RBAC, docs("Kubernetes: service accounts for Pods", "https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/")]},
    {"h": "The way around the rule", "steps": [19, 20], "still": "19.96", "body": S5, "try": T5, "no_figure": "Six holes with the same properties are a table.", "refs": [D_SEC]},
    {"h": "The last look at an object", "steps": [21, 26], "still": "25.96", "body": S6, "try": T6, "no_figure": FILM, "refs": [D_KYV, docs("Kubernetes: admission control", "https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/"), D_PSS]},
    {"h": "Dos and don’ts", "steps": [27, 30], "still": "27.96", "body": S7, "try": T7, "no_figure": "Four cases with the same properties are a table.", "refs": [docs("GitHub: push protection", "https://docs.github.com/en/code-security/concepts/secret-security/push-protection")]},
]
for i, s in enumerate(SECTIONS):
    s["q"] = Q[i]; s["next"] = Q[i + 1] if i < 6 else "Who looks at the work when an AI assistant writes the code and the policy? The lesson [Check what an AI assistant writes](#d65) shows it."

REG = "db.greenleaf.example"
w = re.findall(r"^\S+ (\d\d:\d\d:\d\d)\S* UTC \[(\d+)\] (LOG|FATAL): +(.*)$", LOG.split("## the worked example")[1].split("grep -B1 FATAL | tail -2\n")[1].split("$ ")[0], re.M)
assert len(w) == 2 and w[0][1] == w[1][1], w      # both lines belong to one sign-in
WLOG = "\n".join(f"{t} UTC [{p}] {k}:  {x}" for t, p, k, x in w).replace("received: ", "received:\n  ").replace("password authentication", "password\n  authentication"); WIP = re.search(r"host=([\d.]+)", WLOG)[1]
WSEC = "\n".join(f"{a:<14}{b:<25}Opaque       1      {c}" for a, b, c in re.findall(r"^(labels|shop) +(shop-db) +Opaque +1 +(\d+s)$", LOG, re.M)); assert WSEC.count("shop-db") == 2, WSEC
WORKED = [
    {"say": "Daniel rotated the password, and the shop runs well. But the log of the database has a new fault again and again.",
     "code": "$ docker logs db 2>&1 | grep -B1 FATAL | tail -2\n" + WLOG, "lang": "text"},
    {"say": "Somebody still uses the old password. A stranger, or a forgotten program? The address belongs to the server of the cluster, so it is a program of Greenleaf.",
     "code": "$ kubectl get nodes -o wide\nNAME            ...  INTERNAL-IP  ...\ngreenleaf-...   ...  " + WIP + "   ...", "lang": "text"},
    {"say": "A Secret belongs to one namespace. So a second program needs its own copy. Daniel looks for a Secret with this name in all namespaces.",
     "code": "$ kubectl get secrets -A | grep shop-db\n" + WSEC, "lang": "text"},
    {"say": "The app for the plant labels has a copy with the old password. He puts the new one there, and starts the app again. After that, the log has no new fault. Then he writes both places into the list, because the next rotation must find them.",
     "code": "$ kubectl create secret generic shop-db -n labels \\\n    --from-env-file=\"$HOME/keys/shop-db.env\" \\\n    --dry-run=client -o yaml | kubectl apply -f -\n$ kubectl rollout restart deployment/labels -n labels\ndeployment.apps/labels restarted\n$ kubectl logs deployment/labels -n labels --tail=1\nlavender: 6 euros", "lang": "text"}]
DEEPER = """Does the rule need an extra tool?

No. Kubernetes can check such a rule itself, with a `ValidatingAdmissionPolicy`. It uses the same small language for its questions, CEL. The rule and the place where it applies are two objects:

```yaml policy/built-in.yaml
kind: ValidatingAdmissionPolicyBinding
metadata:
  name: no-secret-in-own-pod-shop
spec:
  policyName: no-secret-in-own-pod
  validationActions: [Deny]
```

We removed the policy of Kyverno and sent this file. The cluster refused the same two Pods, and the shop still started:

```text
$ kubectl create -f look.yaml --as=helper
The pods "look" is invalid: : ValidatingAdmissionPolicy 'no-secret-in-own-pod'
... denied request: A Pod that you start yourself cannot use a Secret.
```

| | Built into Kubernetes | Kyverno |
|---|---|---|
| Extra program that must run | No | Yes |
| Report of bad objects | No, only a line in the audit log | Yes |
| Check of signatures of images | No | Yes |

The first line is important. We scaled Kyverno to zero copies, and then the Pod `look` started again with no fault. The built-in check is a part of the API server, so nobody can scale it to zero. But an administrator can delete each of the two.

Can the policy of this lesson ask who can start a Deployment? No. This is a question for RBAC. A policy can name the good images or the good Secrets for a Deployment, but somebody must keep this list. For most teams, a separate namespace is less work."""

L = {
    "id": "d64", "format": 2, "title": "Secrets, access and policies", "minutes": 70, "film": "d64-concept", "terminal": {"dir": "access", "branch": ""},
    "lead": "Somebody changes all prices of the plant shop Greenleaf. The password for it was deleted from the code one year ago. Daniel must end it, find out who can read the new one, and close each way to it.",
    "goal": "By the end, you can end a leaked password, show who can read a Secret, and let a policy refuse a Pod.",
    "before": [
        {"id": "d42", "idea": "A Secret is an object in the cluster for a private value. Its text is in base64, and this is not a lock."},
        {"id": "d13", "idea": "A role is a list of rights that a person or a program gets."},
        {"id": "d63", "idea": "Kyverno looks at each new object at the entrance of the cluster, and it can refuse it."}],
    "warmup": {
        "q": "A password was in Git for one day. Then a colleague deleted the line. What do you do first?",
        "options": ["Nothing, because the line is gone", "Write the history of Git again", "Change the password at the database", "Make the repository private"],
        "answer": 2,
        "why": "The history and each copy still have the password, and you cannot reach all copies. Only a change at the database ends it. The part \"Change the password first\" shows it."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the password with a lost house key. To take the key off your list does not help, because the lock is the same. Only a new lock helps. The picture stops at one place. A lost key is one key, but a password can have a thousand copies, and you see none of them.",
    "in_your_world": "Look at one normal day. A test needs the password of the database, so somebody writes it into a file, a chat or a ticket. A pipeline prints its environment to find a fault, and each reader of the log sees it. A colleague leaves, and the laptop still has all repositories. None of these people did a bad thing. So plan for the leak: know which programs use each password, and practice the change one time before you need it.",
    "mistake": "The usual mistake is to answer the question \"who can read this Secret?\" with the list of the right `get secrets`. In our run, the helper had `no` for this right, and one minute later the password stood on the screen of the helper. Also count the people who can start Pods, make Deployments, or run a command in a Pod.",
    "compare": {
        "title": "Which step answers which question?",
        "head": ["Step", "Its question", "What it does not stop"],
        "rows": [["Rotate", "Does the old password still work?", "The next leak"],
                 ["Role and binding (RBAC)", "Can this person do this action?", "A Pod with a bad content"],
                 ["Separate namespace", "Is there a Secret near this person?", "A person with rights in both"],
                 ["Policy (admission control)", "Is this object good?", "Reading, and all that the rule does not name"],
                 ["Pod Security", "Does this Pod reach out to its server?", "A Pod that uses a Secret"],
                 ["Scan for secrets", "Is there a known form of a key?", "A password from normal words"]],
        "note": "No step replaces another one. The helper of the lab passed the role, and only the namespace or the policy stopped the Pod."},
    "worked": {
        "title": "The old password still knocks at the door",
        "steps": WORKED},
    "lab": {
        "title": "One right for the backup", "minutes": 15,
        "files": ["labs/greenleaf/access/helper.yaml", "labs/greenleaf/access/policy/no-secret-in-own-pod.yaml", "labs/greenleaf/access/policy/no-latest.yaml", "labs/greenleaf/access/set-password.sh"],
        "run": "kubectl create serviceaccount backup -n shop",
        "steps": ["Keep the cluster of the boxes. A backup program must read the Secret `shop-db`, and nothing else. Make a service account `backup` for it.",
                  "Make a role `read-shop-db` with the verb `get`, only for the Secret with this name. Bind it to `backup`.",
                  "Ask the cluster: can `backup` get `secret/shop-db`? Can it list Secrets? Can it create Pods?",
                  "Send the second policy, `policy/no-latest.yaml`, and wait 20 seconds. Then try to start `python:latest` and `python`, and read both answers.",
                  "Think: who can start a Pod with the account `backup`? The helper can, and this Pod can read the Secret. So in real work, the backup gets a namespace of its own."],
        "hints": ["`kubectl create role` has the option `--resource-name`.",
                  "`kubectl create rolebinding` takes `--serviceaccount=shop:backup`.",
                  "Ask for one object with a slash: `kubectl auth can-i get secret/shop-db -n shop --as=system:serviceaccount:shop:backup`."],
        "done_when": "The answers are `yes`, `no`, `no`, and the cluster refuses both images with `Give the image an exact version, not latest.`"},
    "drill": {
        "title": "From the history to the rights", "minutes": 4,
        "prompt": "Close this page. Write the command that finds each commit with a change of the word `API_KEY`, with its text. Then write the two commands that ask if the user `emma` can read Secrets and start Pods in the namespace `web`. Compare with the page.",
        "answer": {"lang": "bash", "src": "git --no-pager log -p -S'API_KEY'\nkubectl auth can-i get secrets -n web --as=emma\nkubectl auth can-i create pods -n web --as=emma"}},
    "recap": ["Git keeps each old version, and each copy has them all. So a deleted password is still a leaked password.",
              "Rotate first: a new password at the database, the open sessions ended, and a proof that the old one fails.",
              "A running program keeps the old value of a Secret until it starts again.",
              "Who can start a Pod in a namespace can read the Secrets of this namespace.",
              "RBAC asks who can do an action. Admission control reads what is in the object.",
              "Start a policy with `Audit`, read the report, and then change it to `Deny`. Pod Security stops Pods that read the disk of the server."],
    "quiz": [
        {"q": "You changed the password of the database. A stranger was signed in at this moment. What occurs with this session?",
         "options": ["It ends at once, because the password is wrong now", "It goes on until somebody ends it", "It asks for the new password", "It ends after five minutes"],
         "answer": 1, "why": "The database asks for the password only at the start of a session. In our test, the open session got its next answer. So the script also ends all open sessions of the user."},
        {"q": "`kubectl auth can-i get secrets --as=tom` says `no`. What else must you ask before you say that Tom cannot read the password?",
         "options": ["If Tom can list ConfigMaps", "If Tom knows base64", "If Tom can create Pods or Deployments, list Secrets, or run commands in a Pod", "If the Secret is older than Tom's account"],
         "answer": 2, "why": "Each of these rights leads to the value. A Pod gets the Secret from the cluster, a list has the full objects, and a command in a Pod can print the environment."},
        {"q": "A policy refuses Pods that a person starts and that use a Secret. Emma can only read objects, with `get` and `list` on all things of the namespace. Can she see the password?",
         "options": ["No, the policy refuses her order", "No, `get` shows only the name of a Secret", "Only if she also has the right `create`", "Yes, because a policy looks only at orders that make or change something"],
         "answer": 3, "why": "Admission control does not see an order that reads. Her role has all things, so it also has Secrets. The cure is a role that names only what she needs."},
        {"q": "A new policy starts with `Deny` in the complete cluster, on a Friday evening. What is the risk?",
         "options": ["It can refuse good Pods, for example when a server stops and the shop needs new copies", "It deletes all Pods that break the rule", "It reads all Secrets", "Nothing, because old Pods go on"],
         "answer": 0, "why": "Pods that run go on. But each new copy is a new order, and a rule that is too strict refuses it at the worst moment. With `Audit`, you see this in the report first."},
        {"q": "You put a new value into a Secret, and `kubectl get secret` shows it. The app still uses the old one. Why?", "from": "d42",
         "options": ["The Secret needs ten minutes", "The app read its variable when its container started", "Kubernetes keeps both values", "The value must be in base64 two times"],
         "answer": 1, "why": "An environment variable is set one time, at the start of the container. `kubectl rollout restart` makes new Pods, and they read the new value."}],
    "terms": [
        {"term": "History of Git", "plain": "All old versions of all files. Each copy of the repository has it."},
        {"term": "Rotate", "plain": "End the old password and start a new one."},
        {"term": "Secret store", "plain": "One safe place for all passwords, with a list of who read which one."},
        {"term": "RBAC", "plain": "Role-based access control: a role lists what is permitted, and a role binding gives it to somebody."},
        {"term": "Service account", "plain": "The name of a program in the cluster."},
        {"term": "Admission control", "plain": "The last look at an object, before the cluster stores it."},
        {"term": "Policy as code", "plain": "A rule as a file in Git, which a tool applies to each new object."},
        {"term": "Pod Security", "plain": "A check of Kubernetes with three ready levels. The level `baseline` stops known ways from a Pod to its server."}],
    "commands": [
        {"cmd": "git log -p --oneline -S'DB_PASSWORD'", "what": "Find each commit that adds or removes a word, with its text."},
        {"cmd": "kubectl auth can-i get secrets -n shop --as=helper", "what": "Ask what a different person can do."},
        {"cmd": "kubectl auth can-i --list -n shop --as=helper", "what": "Show all rights of a person in a namespace."},
        {"cmd": "kubectl create secret generic shop-db -n shop --from-env-file=\"$HOME/keys/shop-db.env\" --dry-run=client -o yaml | kubectl apply -f -", "what": "Put a new value into a Secret."},
        {"cmd": "kubectl rollout restart deployment/shop -n shop", "what": "Start the app again, so that it reads the new value."},
        {"cmd": "kubectl get policyreports -n shop", "what": "Read what the policies found."},
        {"cmd": "kubectl get validatingpolicies", "what": "Show the policies of Kyverno."},
        {"cmd": "kubectl label namespace shop pod-security.kubernetes.io/enforce=baseline", "what": "Switch on the ready rules of Kubernetes for a namespace."}],
    "explain_back": {
        "prompt": "A colleague says: \"I deleted the password from Git, and only two people can read the Secret. So we are safe.\" Explain what is wrong with both sentences, and what you do.",
        "answer": "The history of Git still has the password, and so does each copy on a laptop. It works until we change it at the database, so we rotate it now and test that the old one fails. The two people are only those with the right to read Secrets. Each person who can start a Pod in the namespace can print the Secret too. So we ask the cluster who can create Pods, give these people a namespace with no Secret, and add a policy and Pod Security for those who must stay."},
    "interview": [
        {"q": "Somebody pushed a password to Git. What do you do?",
         "a": "I rotate it at once at the place where it opens something, end the open sessions, and prove that the old one fails. Then I give the new value to each program that needs it. I look into the logs for its use. A clean history is optional after that, because the copies keep the old one. At last, I add a scan before each push."},
        {"q": "Who can read a Secret in Kubernetes?",
         "a": "All who have get, list or watch on Secrets. Also all who can create Pods or Deployments in this namespace, because a Pod can use the Secret and print it. And all who can run a command in a Pod that has it. Administrators and people with access to the servers or to the store of the cluster can read it too. So I keep Secrets and people in separate namespaces."},
        {"q": "What is the difference between RBAC and admission control?",
         "a": "RBAC decides if an identity can do a verb on a kind of object, for example create Pods. It does not read the object. Admission control comes after it, reads the full object, and can refuse it, for example a Pod that uses a Secret. It does not see orders that only read. I need both."}],
    "deeper": {"minutes": 6, "body": DEEPER},
    "sources": [D_GH, D_SEC, D_RBAC, D_KYV, D_PSS],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d64.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d64.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "access"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
