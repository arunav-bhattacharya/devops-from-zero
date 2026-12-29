"""Lesson d67, "Golden paths and the cost of each team": one part for each chapter of the film. Run: python3 redo/brief/gen/d67.py

Each output comes from a run of labs/cargobird: brief/runs/d67/ (template.log, boxes.log and cluster-quiet.log on the first Mac; the sum of the node in cluster.log on a Mac with 18 cores, where Docker has 10 processors).
The film: videos/story/d67. The text obeys ASD-STE100. The page has the work at the desk and does not tell the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d67_fig import F7
LAB = ROOT.parent / "labs/cargobird"
code = lambda name: (LAB / name).read_text().rstrip()
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."
LOG = (ROOT / "brief/runs/d67/cluster-quiet.log").read_text()
LOG10 = (ROOT / "brief/runs/d67/cluster.log").read_text()      # the Mac whose Docker has 10 processors: the row `cpu` of the node


def out(cmd, nth=0, end=None, LOG=LOG):
    """The output of a command in the log, as it stands there."""
    a = [i for i in range(len(LOG)) if LOG.startswith(f"$ {cmd}\n", i)][nth]
    body = LOG[LOG.index("\n", a) + 1:].split("\n[")[0]
    return "\n".join(l.rstrip() for l in body.split("\n")[:end])


def short(t):
    """The table of the reports: the app, PASS and FAIL. The values at the end of a row must stay in sight on a phone."""
    return "\n".join(f"{l.split()[2]:<16}{l.split()[3]:<7}{l.split()[4]}" for l in t.split("\n"))


def pods(t):
    """The table of the Pods: the name (with ... for its last letters) and the team, so the team stays in sight on a phone."""
    rows = [l for l in t.split("\n")][1:]; at = t.split("\n")[0].index("TEAM")
    return "\n".join(["NAME                 ...  TEAM"] + [f"{'-'.join(l.split()[0].split('-')[:-2]) + '-...':<21}...  {l[at:].strip()}".rstrip() for l in rows])


PODS = "kubectl get pods -n cargo -L team"
REPORT = "kubectl get policyreports -n cargo"
COST = "kubectl get pods -n cargo -o json | jq -r -f cost.jq"
COST2 = "kubectl get pods -n cargo -o json \\\n    | jq -r -f cost.jq"

S1 = f"""You need some ground first. A cloud company rents computers, and it counts the hours that they are on. It does not count the work that they do. So the price of a forgotten computer grows quietly:

| Time | A computer for 0.10 dollars an hour (example) |
|---|---|
| 1 hour | 0.10 dollars |
| 1 day, 24 hours | 2.40 dollars |
| 30 days | 72 dollars |
| 1 year, 365 days | 876 dollars |

The bill lists what you rented. It cannot list why, because you never told the company. So the reason must come from you, as a name on each thing.

The apps of Cargobird run in a cluster, a group of servers that Kubernetes manages as one. One copy of an app is a Pod. The lesson [Your first Pod](#d39) explains both words. This command shows the Pods with the name of their team:

```text
$ {PODS}
{pods(out(PODS))}
```

Here, `...` stands for the last letters of each name and for four more columns. The app `parcel-track` runs two copies, so six apps give seven Pods.

The parts of the command:

| Part | Meaning |
|---|---|
| `-n cargo` | Look only at the namespace `cargo`, a folder for objects in the cluster |
| `-L team` | Add a column with the value of the label `team` |

Your Pod names have other letters at the end. An empty field gives no error, because Kubernetes does not need a team. Only people need it.

One more command shows only the Pods with no team. The sign `!` means "not":

```text
$ kubectl get pods -n cargo -l '!team'
```

The six apps of the lab are stand-ins. Each one only waits. This is enough here, because the cost comes from what a Pod reserves."""

S2 = """What must a new service have before its first customer? Look at what goes wrong when one thing is missing:

| Missing thing | What happens later |
|---|---|
| Image | The cluster cannot start the program |
| Checks | A fault goes to the customers, and nobody saw it before |
| Files for the cluster | Each start is work by hand, and each time a bit different |
| Name of the team | Nobody gets the alarm, and nobody feels the cost |

The first gap stops you at once, so nobody forgets it. The last gap is silent. This is the reason to build the name in, and not to ask for it later.

Three words that people mix:

| Word | What it is |
|---|---|
| Platform team | People. They build tools for the other teams |
| Platform | All these tools together |
| Golden path | One way through the tools, for one common job |

How does a platform team know that a path is good? It asks two questions each month. How long does a new service need until it runs? How many new services took the path, and why did the others not take it? A path that people must take tells you nothing: you do not see if it helps.

The check script of this lab prints one line for each check. `PASS` means good, `FAIL` means a fault, and `SKIP` means that a tool is not on your computer. A skipped check found nothing, because it did not look. So read `SKIP` as an open question."""

S3 = f"""These are the files of the template:

| File | What it is |
|---|---|
| `app.py` | The service: a small web server |
| `test_app.py` | Its test |
| `Dockerfile` | The steps for the image |
| `check.sh` | All checks |
| `check.yml` in `.github/workflows` | The pipeline. It runs `check.sh` |
| `chart/` | The files for the cluster |
| `catalog-info.yaml` | The row for the catalog |
| `README.md` | The instructions |

The chart is a Helm chart: files for the cluster with open fields. The values for the fields stand in one file. The lesson [Helm and Kustomize](#d45) explains it.

```yaml chart/parcel-track/values.yaml:2
{code('service-template/chart/parcel-track/values.yaml')}
```

`cpu: 100m` means one hundred thousandths of a processor, so one tenth. The word `my-team` is a placeholder: a word that somebody must replace. `check.sh` searches for it:

```bash check.sh
#!/usr/bin/env bash
team_is_set() {{
  if grep -rn "my-[t]eam" chart catalog-info.yaml; then
    return 1
  fi
}}
```

The brackets in `my-[t]eam` are a trick. The pattern finds the word `my-team`, but the line itself does not have this word. So the command that replaces `my-team` in all files does not change the check.

On GitHub, each repository can be a template: open its settings, and switch on "Template repository". Then this command makes a new repository from it and gets it onto your laptop:

```bash
gh repo create cargobird/parcel-print \\
    --template cargobird/service-template \\
    --private --clone
```

This needs an account on GitHub, so we did not run it. The words come from the help text of `gh`. In the lab, `cp -R` copies the folder and does the same job for the files. A copy from a template and a fork are different:

| | From a template | Fork |
|---|---|---|
| History | Starts with one commit | Has all old commits |
| Good for | A new project | A change for the old project |

This command replaces both words:

```bash
perl -pi -e 's/parcel-track/parcel-print/g;' \\
    -e 's/my-team/print/g' \\
    $(grep -rl --exclude-dir=.git parcel-track .)
```

Read it from the inside. `grep -rl` lists all files that have the old name. `s/old/new/g` puts the new word in place of each old one. `perl -pi` writes the result back into the same file. It works in the same way on macOS and Linux, and `sed -i` does not. The command also changes the README, so write a new one for your service.

After the repair, the script `start.sh` does all this, and it also renames the folder. It refuses a name that Kubernetes does not take, for example one with a capital letter."""

S4 = f"""The team stands in two files of a service, because two readers need it:

| File | Reader | Question |
|---|---|---|
| `catalog-info.yaml` | People, on the page of the catalog | Whom do I call? |
| The chart, as a label | Programs in the cluster | Who pays, who gets the alarm? |

This is the catalog file of the new service:

```yaml catalog-info.yaml:8
apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  name: parcel-print
spec:
  type: service
  lifecycle: production
  owner: print
```

Backstage needs the fields `type`, `lifecycle` and `owner`. We did not install Backstage. The file is small, so it is useful before you have such a page: `grep -r owner:` over all your repositories gives a first list.

A file of a Deployment has two places for labels, and they do different work. This is the old app `route-plan`:

```yaml route-plan:6,7
apiVersion: apps/v1
kind: Deployment
metadata:
  name: route-plan
  namespace: cargo
  labels:
    team: routes
spec:
  replicas: 1
  selector:
    matchLabels:
      app: route-plan
  template:
    metadata:
      labels:
        app: route-plan
```

| Place | Who gets the label |
|---|---|
| `metadata.labels`, at the top | Only the Deployment |
| `spec.template.metadata.labels`, lower | Each Pod |

The part `template:` in this file is the Pod template of Kubernetes, the form for each new Pod. It is not the template of Olivia. Two things have the same name here.

A change in the lower part gives new Pods, because a Pod is a finished copy and Kubernetes replaces it. A change at the top gives no new Pods. The lesson [New versions with a Deployment](#d40) shows this exchange.

Never put the label `team` into `selector`. The selector of a Deployment cannot change after the first start, but a team can get a new name."""

S5 = f"""A check at the entrance of the cluster looks at each object before the cluster stores it. The lesson [Secrets, access and policies](#d64) explains it, also the two words Audit and Deny. The tool is Kyverno. This policy looks for the team:

```yaml team-label.yaml:6,23
{code('team-label.yaml')}
```

The parts that are new here:

| Part | Meaning |
|---|---|
| `validationActions: [Audit]` | Let the object in, and write a report |
| `failurePolicy: Ignore` | If Kyverno does not answer, let the object in |
| `background` | Look also at objects that are in the cluster already |
| `resources` | Check the objects that make Pods, not each Pod |
| `.?team.orValue('')` | Take the team. If it is not there, take an empty text |

So the last line says: the team is not an empty text. The report has one line for each app:

```text
$ {REPORT}
{short(out(REPORT, 0))}
```

We show only three columns here. In your terminal, there are more, and the first one is a long id. `PASS` counts the rules that are good, and `FAIL` counts the broken rules. This command shows only the names of the apps that fail:

```bash
kubectl get policyreports -n cargo -o json \\
    | jq -r '.items[] | select(.summary.fail > 0) | .scope.name'
```

What changes when `Audit` becomes `Deny`? We tested each line with an old app that still had no team:

| Case | Result with Deny |
|---|---|
| A new app with no team | Refused |
| The old app runs already | It goes on |
| Its Pod is deleted | A new Pod comes |
| Its team sends a new image | Refused |
| Somebody changes only the number of copies | It works |
| A single Pod with no Deployment | It starts. The policy does not look at Pods |

The fourth line is the reason to report first. The old app runs well for weeks, and the refusal comes on the day when its team needs a repair.

One more case is easy to miss. Kyverno is a program, so it can stop. What does the cluster do then with an app at its entrance? The field `failurePolicy` decides it:

| `failurePolicy` | Kyverno does not answer |
|---|---|
| `Fail`, the normal value | The cluster refuses the app, also with `Audit`, and also an app with a good label |
| `Ignore` | The app comes in, and a later report finds it |

We tested both. For a missing name, `Ignore` is right, because no label is worth a stopped repair. The price is a gap: while Kyverno is down, an app with no team comes in, also with `Deny`. So read the report each week, also after the change to `Deny`. For a check of signatures, `Fail` is right, because there a gap is a danger.

A real policy also has exceptions, for example for the namespaces of Kubernetes itself. This one looks only at `cargo`."""

S6 = f"""How do you get from the price of a server to the price of a Pod? Three small steps, with our example prices:

1. A server costs 400 dollars a month and has 10 processors. So one processor costs 400 / 10 = 40 dollars.
2. A Pod reserves a part of a processor. This is its request. The lesson [Health, limits and more copies](#d43) explains it, and also the limit.
3. The request times the price is the cost. A Pod with 0.5 processors costs 0.5 x 40 = 20 dollars.

Why the request, and not the real use? Because no other Pod can reserve this part. When all processors of a server are reserved, a new Pod needs one more server, also when the old Pods sleep.

This command shows the sum for each team:

```text
$ {COST2}
{out(COST, 1)}
```

`kubectl` prints all Pods as JSON, a text form for data with names and values. `jq` reads JSON. The file `cost.jq` tells it what to do. These are its three main steps, in short:

1. Take the team and the request of each Pod. A Pod with no team gets the word `NO NAME`.
2. `group_by(.team)` puts all Pods of one team together.
3. `add` adds up the requests. Then the sum is multiplied by 40.

A processor can stand in the file as `1` or as `1000m`. Both mean the same, and `cost.jq` can read both.

The sum is too high while Kubernetes replaces a Pod. It starts the new Pod first, and the old one goes only when the new one is ready. Until then both reserve their part, so both stand in the list, maybe one of them under `NO NAME`. On a busy computer this can take minutes. So wait for `kubectl rollout status` before you make the list.

Know what this small list leaves out:

- Memory. A server also ends when its memory is full. A cost tool gives a part of the price to it.
- A Pod that uses more than its request. OpenCost, a free tool for this work, takes the larger one of the two numbers.
- A Pod with no request. It stands in the list with 0 dollars, but it uses the server too.
- Disks and network traffic.
- The time. The list shows this moment. A tool adds up each hour of the month.

So use the list to start the talk, and a tool such as OpenCost when money depends on it.

There are two ways to show a cost. In a showback, each team gets a report, and the money stays in one budget. In a chargeback, the money moves out of the budget of the team. The FinOps Foundation says that each company needs the first one. The second one depends on how a company keeps its books. FinOps is the name for this work: people from finance and from the teams look at the cost of the cloud together."""

S7 = f"""Kubernetes adds up all requests on a server for you:

```text
$ kubectl describe node | grep -A 6 'Allocated resources'
{out("kubectl describe node | grep -A 6 'Allocated resources'", LOG=LOG10)}
```

Read the line `cpu`: the Pods reserve 3950m, so 3.95 of 10 processors. The teams have 2.8 of them. The other 1.15 belong to Kubernetes itself and to Kyverno. In dollars of our example:

| Part | Processors | Dollars |
|---|---|---|
| The seven teams | 2.80 | 112 |
| Kubernetes and Kyverno | 1.15 | 46 |
| Nobody (idle cost) | 6.05 | 242 |
| The server | 10.00 | 400 |

More than half of the price is empty space. How much is good? The free part has two uses. A new copy finds a place at once. And if a server fails, its Pods need a place on the others. So plan this space, and do not take what is left by accident.

All other things in the cloud, for example a database, get a tag. A tag is a key and a value on a rented thing, as a label is for a Pod. The steps on AWS:

1. Put the tag `team` on the thing. With Terraform, one block `default_tags` puts it on all things of a project.
2. Switch the tag on for the bill. AWS calls it a cost allocation tag. It can take up to 24 hours until it appears.
3. Look at the costs, grouped by the tag. Things with no tag stand in a row of their own.

We have no AWS account, so these steps come from the documentation. Only the main account of a company can do step 2.

What do you do with a machine that nobody knows? Go from the step with a way back to the step with no way back:

| Step | Way back | Still costs |
|---|---|---|
| Ask all teams, with a date | Yes | All |
| Switch it off, keep its disk | Yes, switch it on | The disk |
| Save a copy of the data, delete the machine and the disk | Only from the copy | The copy |

Wait long enough between the steps. A job for the end of a month needs at least one full month."""

S8 = """Choose the smallest line that fits:

| Your case | Do this |
|---|---|
| One team, one cluster | One template, one label |
| Some teams share a cluster | Also a policy that reports, and the list of each team |
| Many teams | Also a platform team, a catalog and a cost tool |

If each team has its own namespace, the namespace can also carry the name. Then a label on each Pod is not needed for the cost. It stops to be enough when two teams share one namespace, or when an app moves.

A template gets old. Its base image, its checks and its actions have new versions each month. Two habits help:

- Start a test service from the template in a pipeline each night, and run its checks. Then the platform team sees a fault before a new team does.
- Tell the old services about a repair. They are copies, so they do not get it alone. Things that must change everywhere stand better in one shared place, for example a shared workflow, as in [When does a step run?](#d26).

And keep the way off the path open. A team with a special job, for example with a different language, has a good reason. It still needs the four things, and above all the name."""
S8 = S8.replace("It stops to be enough when", "It is not enough when")


def step(title, minutes, steps, expect, src, **t):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src, **t}}


T1 = step("Find the Pods with no name", 7,
    ["Install Docker, kind and kubectl, if they are not on your computer. Open a terminal in the folder `labs/cargobird`.",
     "Run the first command. It makes a small cluster on your laptop.",
     "Run the next two. They start the six apps and wait until they run.",
     "Show the Pods with their team.",
     "Then show only the Pods with no team, and count them."],
    "The first list has seven Pods, and three of them have a team. The last list has four Pods.",
    f"kind create cluster --name cargobird --wait 90s\nkubectl apply -f apps.yaml\nkubectl wait -n cargo --for=condition=Available \\\n    deployment --all --timeout=120s\n{PODS}\nkubectl get pods -n cargo -l '!team'")
T2 = step("Look at the start of the path", 5,
    ["Install Python 3 and helm, for example with `brew install helm`.",
     "For all five checks, also install `kubeconform`, `actionlint` and `shellcheck`. Without them, a check says `SKIP`.",
     "Show the files of the template. The option `-A` also shows the hidden folder `.github`.",
     "Run the checks in the template itself."],
    "`FAIL  team name` with two lines that have `my-team`. In the template this is right, because nobody has put a team there yet. No other line says `FAIL`.",
    "ls -A service-template\nservice-template/check.sh")
T3 = step("Start a service, and repair the path", 10,
    ["Copy the template, and go into the new folder.",
     "Replace the two words, and run the checks. The check `chart` fails.",
     "Rename the folder of the chart, and run the checks again.",
     "Go back. Bring the repair into the template: a script and new instructions.",
     "Show that the script is in the template now. You use it in the task below."],
    "First `FAIL  chart` with `no such file or directory`. After `mv`, no line says `FAIL`.",
    "cp -R service-template parcel-print\ncd parcel-print\nperl -pi -e 's/parcel-track/parcel-print/g;' \\\n    -e 's/my-team/print/g' \\\n    $(grep -rl --exclude-dir=.git parcel-track .)\n./check.sh\nmv chart/parcel-track chart/parcel-print\n./check.sh\n\ncd ..\ncp repaired/* service-template/\nls service-template")
T4 = step("Bring the name into the cluster", 8,
    ["Build the image of the new service, and copy it into the cluster.",
     "Install the chart. `kubectl rollout status` waits until its two Pods are ready.",
     "Show the Pods with their team. Look at `parcel-print`, and look at `route-plan`.",
     "Now show the Deployments with their team. Look at `route-plan` again."],
    "The two Pods of `parcel-print` have the team `print`. The Deployment `route-plan` has the team `routes`, but its Pod has none.",
    f"docker build -q -t parcel-print:1.0 parcel-print\nkind load docker-image parcel-print:1.0 --name cargobird\nhelm install parcel-print parcel-print/chart/parcel-print \\\n    -n cargo\nkubectl rollout status deployment/parcel-print -n cargo\n{PODS}\nkubectl get deployments -n cargo -L team")
T5 = step("Report first, then refuse", 12,
    ["Install Kyverno. `--kube-context` names your practice cluster, so Helm never changes a different one. The line `sleep 20` waits 20 seconds, because Kyverno does not take a policy at once.",
     "Send the policy, wait, and read the report.",
     "Give the four apps their names. `kubectl rollout status` waits until all old Pods are replaced. Then read the report again.",
     "Change `Audit` to `Deny`, and send the policy again. If you see `connection refused`, Kyverno is not ready: wait one minute, and repeat the command.",
     "Try to start an app with no team."],
    "The first report has four rows with `FAIL` 1. The second one has none. The last command says `denied the request`, with the message of the policy. If a report is not complete yet, wait one minute, and show it again.",
    f"helm install kyverno kyverno --version 3.10.0 \\\n    --kube-context kind-cargobird \\\n    -f kyverno.yaml --repo https://kyverno.github.io/kyverno \\\n    -n kyverno --create-namespace --wait\nsleep 20\nkubectl apply -f team-label.yaml\nsleep 30\n{REPORT}\nkubectl apply -f apps-named.yaml\nkubectl rollout status deployment -n cargo\nsleep 30\n{REPORT}\nsed -i.bak 's/Audit/Deny/' team-label.yaml\nkubectl apply -f team-label.yaml\nsleep 20\nkubectl create deployment new-app -n cargo \\\n    --image=registry.k8s.io/pause:3.10")
T6 = step("Make the list, then lower one row", 6,
    ["`jq` is on a new Mac already. On Linux, install it with your package tool.",
     "Show the list of the teams.",
     "The team `routes` needs only half a processor. Change its request.",
     "Run `kubectl rollout status`. It waits until the new Pod is ready and the old one is on its way out. Then show the list again: `cost.jq` does not count a Pod that is on its way out."],
    "`routes` goes from `1.00` and `40.00` to `0.50` and `20.00`. The row `all` goes from `112.00` to `92.00`.",
    f"{COST2}\nkubectl set resources deployment route-plan -n cargo \\\n    --requests=cpu=500m\nkubectl rollout status deployment/route-plan -n cargo\n{COST2}")
T7 = step("Find your own idle cost", 4,
    ["Show how many processors your cluster has.",
     "Show how much of them the Pods reserve. Read the line `cpu`.",
     "Calculate: 100% minus the percent of the line `cpu`. This is the empty part.",
     "Multiply the empty processors by 40."],
    "The number of processors is the number that Docker has on your computer, so your percent is different from ours.",
    "kubectl get nodes -o jsonpath='{.items[0].status.allocatable.cpu}'\nkubectl describe node | grep -A 6 'Allocated resources'")
T8 = step("Clean up", 3,
    ["Do the task below now, if you want to do it. It needs the cluster.",
     "Remove the cluster and the images.",
     "Remove the two new services, and put the template and the policy back."],
    "`kind get clusters` does not show `cargobird` any more.",
    "kind delete cluster --name cargobird\ndocker rmi -f parcel-print:1.0 parcel-photo:1.0\nrm -rf parcel-print parcel-photo team-label.yaml.bak \\\n    service-template/start.sh\ngit restore service-template team-label.yaml\nkind get clusters")

docs = lambda t, u: {"title": t, "url": u, "kind": "docs"}
A = [docs("CNCF: what a platform is", "https://tag-app-delivery.cncf.io/whitepapers/platforms/"),
     docs("GitHub: a repository from a template", "https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template"),
     docs("Kyverno: policies that check fields", "https://kyverno.io/docs/policy-types/validating-policy/"),
     docs("FinOps Foundation: showback and chargeback", "https://www.finops.org/framework/capabilities/invoicing-chargeback/"),
     docs("AWS: tags for the bill", "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html")]
BACK = docs("Backstage: the file of a service", "https://backstage.io/docs/features/software-catalog/descriptor-format/")
OPEN = docs("OpenCost: how a cost is calculated", "https://opencost.io/docs/specification")
SECTIONS = [
    {"h": "A bill with no names", "steps": [1, 4], "still": "3.96", "body": S1, "try": T1, "no_figure": "Four times and their cost are a small table. The film shows the growing number.",
     "q": "Why can a system that nobody uses cost money for months?",
     "next": "Four apps have no name. How do you make it hard to forget the name?"},
    {"h": "The golden path", "steps": [5, 8], "still": "8.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "Four apps have no name. How do you make it hard to forget the name?",
     "next": "A path needs a beginning. What is in the first files of a new service?", "refs": [A[0]]},
    {"h": "A template for a new service", "steps": [9, 13], "still": "12.96", "body": S3, "try": T3, "no_figure": "The part is a list of files and one command, taken apart in words.",
     "q": "A path needs a beginning. What is in the first files of a new service?",
     "next": "The new service has a team in its files. Who reads this name?", "refs": [A[1]]},
    {"h": "A name on each app", "steps": [14, 16], "still": "16.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "The new service has a team in its files. Who reads this name?",
     "next": "New services have a name. How do you find the old apps with none, and who watches tomorrow?", "refs": [BACK]},
    {"h": "Report first, then refuse", "steps": [17, 19], "still": "18.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "New services have a name. How do you find the old apps with none, and who watches tomorrow?",
     "next": "Each Pod has a team now. How much money is each team?", "refs": [A[2]]},
    {"h": "The cost of each team", "steps": [20, 22], "still": "21.96", "body": S6, "try": T6, "no_figure": FILM,
     "q": "Each Pod has a team now. How much money is each team?",
     "next": "The teams have 112 dollars, and the server costs 400. Who has the rest?", "refs": [A[3], OPEN]},
    {"h": "The rest of the bill", "steps": [23, 25], "still": "23.96", "body": S7, "figure": F7, "try": T7,
     "q": "The teams have 112 dollars, and the server costs 400. Who has the rest?",
     "next": "This was a lot of parts. How many of them does your company need?", "refs": [A[4]]},
    {"h": "How much do you need?", "steps": [26, 28], "still": "26.96", "body": S8, "try": T8, "no_figure": "Three cases with the same properties are a table.",
     "q": "This was a lot of parts. How many of them does your company need?",
     "next": "How do you bring such parts together for one app of your own? The lesson [Your own final project](#d68) shows it."},
]

L = {
    "id": "d67", "format": 2, "title": "Golden paths and the cost of each team", "minutes": 75, "film": "d67-concept", "terminal": {"dir": "cargobird", "branch": ""},
    "lead": "The cloud bill of the parcel company Cargobird has no names. A part of it belongs to a forgotten test system. Olivia gives each service a ready start with a team name, so each cost has an owner.",
    "goal": "By the end, you can make a template for new services, find apps with no team, and calculate the cost of each team.",
    "before": [
        {"id": "d43", "idea": "A request is the part of a server that Kubernetes keeps free for one Pod. A limit is the most that a container can use."},
        {"id": "d45", "idea": "A Helm chart is a folder with files for the cluster. It has open fields, and a file gives them their values."},
        {"id": "d63", "idea": "An admission check stands at the entrance of a cluster. A policy tells it what to look for."}],
    "warmup": {
        "q": "A Pod reserves one processor of a server. The app in it sleeps all night. Can Kubernetes give this processor to a second Pod that also wants to reserve one?",
        "options": ["Yes, because nobody uses it", "Only after one hour of sleep", "No, because the first Pod still reserves it", "Yes, if both Pods have the same team"],
        "answer": 2,
        "why": "Kubernetes counts what the Pods reserve, not what they use. So the reserved processor is gone for all others. This is the reason why the part \"The cost of each team\" counts requests."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the bill with a shared fridge at work. A box with a name has an owner, and a box with no name stays for months. The picture stops at one place: an old box costs nothing more, but a computer costs money each hour. It has one more limit. In a fridge, you see the old box each day. In a bill, you see only a sum.",
    "in_your_world": "You meet the same thing in other places. A shared drive has old folders. A company pays for an account that one person used two years ago. A card has a payment each month that nobody can explain. The cure is the same each time. The thing gets an owner at its start, because later nobody knows.",
    "mistake": "The usual mistake is to begin with the report of the costs. The first list then has one large row: NO NAME. In our cluster it was 1.95 of 2.60 processors, so three quarters. The teams look at the list one time, find nothing about themselves, and do not come back. Bring the names first, and then the list.",
    "compare": {
        "title": "Which step helps against which problem?",
        "head": ["Step", "It helps against", "It does not help against"],
        "rows": [["Template", "A new service with no checks and no name", "Old services"],
                 ["Catalog", "\"Whom do I call?\"", "A cost with no owner"],
                 ["Policy that reports", "Old and new apps with no name", "A wrong name"],
                 ["Showback", "A request that is too high", "Things with no name"],
                 ["Tags in the cloud", "Machines outside of the cluster", "Pods in the cluster"]],
        "note": "Look at the row of the policy: it sees an empty name, and it does not see a wrong one. Only the team that reads its own row finds that."},
    "worked": {
        "title": "A row with no name comes back",
        "steps": [
            {"say": "Go back to the days when the policy only reports. Olivia makes the list for the teams, and a new row stands there: 24 dollars with no name. She compares it with the last list. This row is new, so an app came since then.",
             "code": f"$ {COST2}\n{out(COST, 3 - 1)}", "lang": "text"},
            {"say": "Which Pods are in this row? She asks for all Pods that do not have the label `team`.",
             "code": "$ kubectl get pods -n cargo -l '!team'\n" + out("kubectl get pods -n cargo -l '!team'"), "lang": "text"},
            {"say": "She asks the teams about `stamp-test`, and nobody answers. She does not delete it, because she does not know what it does. She sets the number of copies to zero. This has a way back.",
             "code": "$ kubectl scale deployment stamp-test -n cargo --replicas=0\n" + out("kubectl scale deployment stamp-test -n cargo --replicas=0"), "lang": "text"},
            {"say": "The Pod is gone, so the row is gone too. But the Deployment is still there, with all its settings.",
             "code": "$ kubectl get deployment stamp-test -n cargo\n" + out("kubectl get deployment stamp-test -n cargo", 1), "lang": "text"},
            {"say": "If somebody misses the app, one command brings it back, and then it gets a team. If nobody calls after a full month, she deletes the Deployment. She waits a month, because some jobs run only at its end.",
             "code": "$ kubectl scale deployment stamp-test -n cargo --replicas=1\n" + out("kubectl scale deployment stamp-test -n cargo --replicas=1"), "lang": "text"}]},
    "lab": {
        "title": "One more team takes the path", "minutes": 15,
        "files": ["labs/cargobird/repaired/start.sh", "labs/cargobird/service-template/check.sh", "labs/cargobird/team-label.yaml", "labs/cargobird/cost.jq"],
        "run": "cp -R service-template parcel-photo && cd parcel-photo && ./start.sh parcel-photo delivery",
        "steps": ["Keep the cluster of the boxes. The policy says `Deny`, and the template has the script `start.sh`.",
                  "Start the service `parcel-photo` of the team `delivery` from the template, and run its checks.",
                  "Each of its two Pods needs only 50m. Change this in the right file.",
                  "Go back to the folder `labs/cargobird` with `cd ..`. Build the image `parcel-photo:1.0`, copy it into the cluster, and install the chart.",
                  "Calculate the row of the team `delivery` on paper. Then make the list, and compare."],
        "hints": ["The request stands in `chart/parcel-photo/values.yaml`.",
                  "The commands are the same as in the box \"Bring the name into the cluster\", with the other name.",
                  "50m is 0.05 of a processor, and the service has two Pods."],
        "done_when": "The list has the row `delivery` with `0.10` and `4.00`, and Kyverno refused nothing."},
    "drill": {
        "title": "From the Pods to the owner", "minutes": 4,
        "prompt": "Close this page. Write the command that shows all Pods of all namespaces with a column for the team. Then write the one that shows only the Pods of `cargo` with no team. Then calculate: a server costs 300 dollars and has 6 processors. What does a Pod with 200m cost? Compare with the page.",
        "answer": {"lang": "bash", "src": "kubectl get pods -A -L team\nkubectl get pods -n cargo -l '!team'\n# One processor costs 300 / 6 = 50 dollars.\n# 200m is 0.2 processors, so the Pod costs 0.2 x 50 = 10 dollars."}},
    "recap": ["The cloud counts the hours of a computer and not its work, so a forgotten system costs money until somebody switches it off.",
              "A golden path is a ready and tested way for a common job. The quick way is then also the good way.",
              "A template is a copy at the start. Repair the template, and tell the old copies.",
              "The team label must stand in the part of the file that makes the Pods.",
              "Report first, and refuse only when the report is empty.",
              "A Pod costs what it reserves. The empty part of the server is the idle cost, and it needs an owner too."],
    "quiz": [
        {"q": "The Deployment `billing` has the label `team: money` at the top of its file. In the cost list, its Pods stand under NO NAME. Why?",
         "options": ["The list reads only the namespace", "The label is not in the part that makes the Pods", "A label needs one day to appear", "The word money is not a permitted value"],
         "answer": 1, "why": "The list counts Pods. A label at the top belongs to the Deployment only. Write it also into `spec.template.metadata.labels`, and new Pods with the label come."},
        {"q": "Olivia repairs a fault in the template. Twenty services came from it before. What do they get?",
         "options": ["The repair, at their next build", "The repair, when they start the checks", "Nothing. Each one is a copy, so somebody must tell the teams", "An error, because the template changed"],
         "answer": 2, "why": "A repository from a template is a copy with its own history. It has no connection to the template. So a repair helps only the services that start later."},
        {"q": "A team lowers the request of its Pod from 1 processor to 500m. The app uses 200m all the time. What occurs with the bill of the server?",
         "options": ["The row of the team gets smaller and the idle part grows. The server costs the same", "The bill of the server is one half", "Nothing changes in any row", "The app gets slower at once"],
         "answer": 0, "why": "The price of the server stays the same. The free place helps when a new Pod uses it, or when the company takes a smaller server. The lower request makes this possible."},
        {"q": "On its first day, a policy for the team label says Deny. All old apps with no label run on. When does the first team get a problem?",
         "options": ["At once, because their Pods stop", "At midnight", "Never, because old apps are free", "When it sends its next change"],
         "answer": 3, "why": "The check stands at the entrance, so it sees only what comes in. The next change of an old app is refused, maybe in the middle of an urgent repair. So report first."},
        {"q": "You set the number of copies of an unknown app to zero. Which command brings it back with the same image and the same settings?", "from": "d40",
         "options": ["`kubectl run`, with the name of the app", "`kubectl scale`, with the old number of copies", "`docker start`, with the name of the container", "No command. The app is deleted"],
         "answer": 1, "why": "The Deployment is still in the cluster with its Pod template. Only the number of copies was zero. So one command makes the Pods again."}],
    "terms": [
        {"term": "Platform team", "plain": "A team that builds tools for the other teams, so they can do common jobs alone and at once."},
        {"term": "Golden path", "plain": "A ready and tested way to do a common job, for example to start a new service."},
        {"term": "Service template", "plain": "A project with all first files. Each new service starts as a copy of it."},
        {"term": "Service catalog", "plain": "One page with all services and their owners."},
        {"term": "Team label", "plain": "A key and a value on a Pod that name its team, for example `team: print`."},
        {"term": "Audit mode", "plain": "A policy lets each object in and writes a report. The other mode, Deny, refuses."},
        {"term": "Showback", "plain": "Each team sees its own cost. The money stays in one budget."},
        {"term": "Idle cost", "plain": "The price of the part of a server that nobody reserved."}],
    "commands": [
        {"cmd": "kubectl get pods -A -L team", "what": "Show all Pods with a column for their team."},
        {"cmd": "kubectl get pods -n cargo -l '!team'", "what": "Show only the Pods with no team."},
        {"cmd": "gh repo create cargobird/parcel-print --template cargobird/service-template --private --clone", "what": "Make a repository from a template."},
        {"cmd": "./check.sh", "what": "Run all checks of a service."},
        {"cmd": "./start.sh parcel-photo delivery", "what": "Turn a copy of the template into a service with a team."},
        {"cmd": "kubectl get policyreports -n cargo", "what": "Show which apps break a policy."},
        {"cmd": "kubectl get pods -n cargo -o json | jq -r -f cost.jq", "what": "Add up the reserved processors of each team."},
        {"cmd": "kubectl describe node | grep -A 6 'Allocated resources'", "what": "Show how much of a server is reserved."}],
    "explain_back": {
        "prompt": "A colleague says: \"We send a mail to all teams. Everybody must write a team label on the apps, starting on the first of the month.\" Explain why this mail does not solve the problem, and what you do in its place.",
        "answer": "The mail is a rule, and a rule is more work. Some people forget it, and the old apps have no label at all. I put the label into the template, so each new service has it from the start and a check finds a missing name. For the old apps, a policy in the cluster writes a report. I send the report to the teams, and they add one line to their files. When the report is empty, I let the policy refuse. Then nobody must remember the mail."},
    "interview": [
        {"q": "What is a golden path, and how is it different from a rule?",
         "a": "It is a ready and tested way to do a common job, for example to start a new service. The image, the checks, the files for the cluster and the owner are there from the start. A rule asks for more work, and the path takes work away. Teams can leave the path with a good reason. If many of them leave it, I look at the path and not at the teams."},
        {"q": "How do you divide the cost of a shared cluster between teams?",
         "a": "Each Pod gets a team label from the template, and a policy reports the Pods without one. Then I add up the requests for each team, because a reserved processor is gone for all others. Good tools take the larger number of request and use. The empty part and the system of Kubernetes get a row with an owner too. I start with a report for each team, and I do not move money."},
        {"q": "You find a server in the cloud that nobody knows. What do you do?",
         "a": "I ask all teams and give a date. Then I switch it off and keep its disk, because this has a way back. I wait at least one full month, since some jobs run only at the end of a month. If nobody calls, I save the data and delete the server. After that, I ask why it had no owner, and I repair this place, for example with a tag in the Terraform files."}],
    "deeper": {"minutes": 6, "body": """Is a lower total cost always the right goal?

A sum grows when a company grows, so the sum alone does not tell you if you do well. Say that Cargobird has these two months. The numbers are examples:

| | First month | Second month |
|---|---|---|
| Cost of the cloud | 22,000 dollars | 26,400 dollars |
| Parcels | 1,100,000 | 1,760,000 |
| Cost of one parcel | 2.0 cents | 1.5 cents |

The bill is higher by 4,400 dollars. But each parcel costs less, so the system got better. The cost of one unit, for example one parcel, one order or one customer, is called the **unit cost**. Show it beside the sum.

You have both numbers already. The label gives the cost of a team, and a counter in Prometheus gives the number of requests of its service. The lesson [Questions to Prometheus with PromQL](#d51) shows how to get this number. Divide one by the other.

What can a team do when its row is too high? From easy to hard:

1. Switch off what nobody uses, for example test systems at night.
2. Lower a request that is far above the real use. Measure in the busiest hour first, or the app gets slow when the customers come.
3. Let the number of copies follow the crowd, with an autoscaler.
4. Promise the cloud company to use a machine for one year. The price is lower, but you pay also if you stop earlier.

The first step changes nothing for the customers, so begin there. The forgotten test system of Cargobird was such a case."""},
    "sources": A,
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d67.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

o = ROOT / "content/lessons/d67.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (3, 5, 8): L["sections"][n - 1]["try"]["code"]["in"] = "cargobird"
o.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", o.relative_to(ROOT))
