"""Lesson d47, "GitOps with Argo CD", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d47.py

Each number comes from a run on a Mac with 18 cores (kind 0.33.0 with one node, Kubernetes 1.37.0, Argo CD 3.6.7). The scripts and the logs: brief/runs/d47/.
The film: videos/story/d47. The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d47_fig import F7
A = "https://argo-cd.readthedocs.io/en/stable/"
LAB = ROOT.parent / "labs/clinic-booking"
FILE = lambda f: (LAB / f).read_text().rstrip()
def LINES(f, a, b): return "\n".join(FILE(f).split("\n")[a - 1:b])
LOG = (ROOT / "brief/runs/d47/boxes.log").read_text().split("## the worked example")[1].split("## the task")[0]
def RUN(c, last=False, keep=None):
    """The output of a command of the worked example, from the log."""
    o = LOG.split("$ " + c + "\n")[-1 if last else 1].split("\n$ ")[0].rstrip()
    o = "\n".join(l for l in o.split("\n") if not l.startswith("["))
    return "$ " + c + "\n" + ("...\n" + "\n".join(l for l in o.split("\n") if l.startswith(keep)) + "\n..." if keep else o)
V = {      # measured: brief/runs/d47/*.log
    "INSTALL": "one to five minutes",
    "MEM": "about 1.7 GB",
    "DEGR": "About one minute",
    "BACK": "1 second",
    "OOS": "2 seconds",
    "HEAL1": "1 second",
    "SCALE": "1 second",
    "DELSVC": "2 seconds",
    "DELAPP": "The page stayed, and nobody looked after it any more.",
    "EXTRA": "Synced",
}

S1 = """Make the page of the clinic on your own Mac first, with the state of Friday evening.

The lab has two programs. The booking page answers a patient. For each visit, it asks the second program, the calendar, for a free time. Both run in a cluster on your laptop: a group of machines that [Kubernetes](#d38) manages. Here, the group has one machine.

The page gets the address of the calendar from a [ConfigMap](#d42), a list of settings in the cluster:

```yaml k8s/configmap.yaml:6
""" + FILE("booking/k8s/configmap.yaml") + """
```

Line 6 is the fault of this lesson. The calendar has the name `calendar-new` since Friday, and the file still says `calendar-old`. On Monday, the log of the page shows it:

```text
$ kubectl logs -n clinic deployment/clinic --tail=2
Found 2 pods, using pod/clinic-95b9c9564-2fhv5
booking page 1.3, calendar: http://calendar-old
no calendar at http://calendar-old: <urlopen error [Errno -2] Name or ...
```

The lab has the files of the clinic in the folder `booking/k8s`:

| File | What it says |
|---|---|
| `configmap.yaml` | The address of the calendar |
| `deployment.yaml` | Two copies of the page, and the version of the image |
| `service.yaml` | The fixed name `clinic` for the two copies |

A person who works with the cluster has two ways to change this address:

| Way | What changes | Who can see it later |
|---|---|---|
| `kubectl patch` | Only the value in the cluster | Nobody, if you do not say it |
| Change the file, then `kubectl apply` | The file and the cluster | Each person who reads the file |

Leo took the first way. It is quick, and this is its danger: the page works, so nobody asks about the files."""

S2 = """Compare the files with the cluster before you send them. The command is `kubectl diff`:

```text
$ kubectl diff -n clinic -f k8s
...
 data:
-  CALENDAR_URL: http://calendar-new
+  CALENDAR_URL: http://calendar-old
...
```

Read the signs from the side of the cluster. The line with `-` goes away, and the line with `+` comes. The real output has more lines around them, and one such block for each object that is different. With no difference, the command prints nothing.

Why does `kubectl apply` not protect the better value? It has only two things to look at: the text in the file, and the value in the cluster. No date and no reason stands beside a value. So the command cannot know which one is newer or right. It has one rule: the file wins.

We tried four cases with the ConfigMap of the clinic:

| Case | After `kubectl apply` |
|---|---|
| The value was changed by hand, and it stands in the file | The value of the file comes back |
| A new name was added by hand, and it is not in the file | It stays |
| Only the ConfigMap is different, and the page runs | The ConfigMap goes back, and the page still works |
| The same, but with a new version of the page | The new copies read the old address, and the page breaks |

The third line is the trap of the weekend. A copy reads its settings one time, at its start. So a lost repair can hide until the next new version, days later. Then you look for the fault in the new version, and it is not there.

A difference between the files and the real system is called drift. You know it from [Terraform](#d33)."""

S3 = """Install Argo CD, and then find its three main parts in the list of Pods.

First, why a program at all? `kubectl diff` finds drift, but only when a person types it. A program can look all day. Kubernetes has such programs already. A [controller](#d38) compares what must be with what is, and it repairs the difference. For GitOps, "what must be" is a folder in Git.

The project OpenGitOps describes the idea with four rules:

1. The files say what must be there, and not which steps to do.
2. The files stand in a store that keeps each old version. Git is such a store.
3. A program gets the files by itself.
4. The program compares and repairs all the time.

There are two ways to bring a change into a cluster:

| Question | Push | Pull |
|---|---|---|
| Who sends the files? | A pipeline outside | A program in the cluster |
| Where is the key for the cluster? | In the pipeline | It does not leave the cluster |
| Who looks after the deploy? | Nobody | The same program, all day |
| Example | `kubectl apply` in a workflow | Argo CD |

Argo CD uses pull. These are the seven Pods of its normal installation:

| Pod (the start of its name) | Its work |
|---|---|
| `argocd-repo-server` | Gets the repository, and makes one list of objects from the folder |
| `argocd-application-controller` | Compares this list with the cluster, and applies it |
| `argocd-server` | Gives you the web page, and takes the messages of a Git server |
| `argocd-redis` | Keeps results in memory, so that the others are quicker |
| `argocd-applicationset-controller` | Makes many Applications from one pattern |
| `argocd-dex-server` | Lets people sign in with an account of the company |
| `argocd-notifications-controller` | Sends messages, for example to a chat |

You need only the first three for this lesson. In our run, the container that plays the cluster used @@MEM@@ of memory with all of them and the page.

The install command has the option `--server-side`. A normal `kubectl apply` writes a copy of the file onto the object, as a note. The next apply reads this note, to find what you took out of the file. Such notes can have 256 KiB in all, and one file of Argo CD is longer. With the option, the cluster itself remembers who set which field, and no copy is necessary."""

S4 = """Give Argo CD one file that says from where and to where:

```yaml application.yaml:9
""" + FILE("booking/application.yaml") + """
```

Read it in four blocks:

- Lines 2 to 5: the kind and the name. The Application itself stands in the namespace of Argo CD.
- Lines 8 to 11, the source: the address of the repository, the branch and the folder.
- Lines 12 to 14, the destination. The address `kubernetes.default.svc` means: the cluster in which Argo CD runs.
- Lines 15 to 19, the sync policy: what Argo CD can do without a person.

`Application` is not a kind of Kubernetes. The installation of Argo CD teaches it to your cluster, with a file that is called a custom resource definition. After that, the API server stores an Application as it stores a Deployment, and `kubectl get` works with it.

What can the sync policy say?

| Line | `false`, or not there | `true` |
|---|---|---|
| `enabled` | A person starts each sync | A new commit starts a sync |
| `selfHeal` | A change by hand stays, and you see it | A change by hand goes away |
| `prune` | Old objects stay, and you see them | An object that is not in Git any more goes away |

All three are off when you write no `automated` block. This is careful: a new tool only looks at first.

The lab needs a Git server that Argo CD can read. At work, this is GitHub or GitLab. A small container stands in for it here, with one empty repository, no account and no password. Argo CD finds it by the name `clinic-git`, because it is in the same Docker network as the cluster. From your terminal, it has the address `localhost:8047`. So one repository has two addresses in this lab."""

S5 = """Ask for the two words, and then test the page yourself:

```text
$ kubectl get -n argocd application clinic
NAME     SYNC STATUS   HEALTH STATUS
clinic   Synced        Healthy
$ kubectl exec -n clinic deployment/clinic -- python book.py
Page error: no calendar
```

Both words are right, and the page is broken. The words answer two exact questions, and neither one is "can a patient book?".

| First word | Is the cluster equal to Git? |
|---|---|
| `Synced` | Yes, for each value that stands in Git |
| `OutOfSync` | No: a value is different, or an object is missing or left over |
| `Unknown` | Argo CD was not able to compare, for example because the folder is not there |

| Second word | Do the objects do their work? |
|---|---|
| `Healthy` | Yes. For a Deployment: all copies are up to date and ready |
| `Progressing` | Not yet, but the time limit is not over |
| `Degraded` | No, something failed |
| `Missing` | The object is in Git, and not in the cluster |

"Ready" comes from the [readiness check](#d40) of the page. This check asks for `/health`, and there the page answers `ok` without a question to the calendar. So Argo CD can know only what your checks tell it.

Must the check ask the calendar too? Then each fault of the calendar takes all copies of the page away, also for patients who only want to read. A test after the deploy is the better place: one real booking, as `book.py` does it.

The web page of Argo CD shows the same two words, and a tree with all objects of the page. Open it in the box: your browser warns you, because Argo CD made its own certificate. This is normal for a test on your laptop, and not for a page on the internet."""

S6 = """Change a value by hand and watch the first word. Then turn self-heal on, and do it again.

Argo CD sees the two sides in different ways. The cluster reports each change at once, because the controller keeps a connection to the API server open. These are our times:

| What we did | Result | Time |
|---|---|---|
| Patch, self-heal off | `OutOfSync`, the new value stays | @@OOS@@ |
| Patch, self-heal on | The value of Git is back | @@HEAL1@@ |
| `kubectl scale` to 4 copies, self-heal on | 2 copies again | @@SCALE@@ |
| `kubectl delete service`, self-heal on | The Service is back | @@DELSVC@@ |

When the same value moves again and again, Argo CD becomes slower on purpose. We patched the address six times, each time directly after the repair. The old value came back after 0.8, 4.7, 16, 54, 160 and 302 seconds. The documentation names the rule: the first wait is 2 seconds, each next one is three times as long, and 300 seconds is the end. The reason: if two programs fight over one value, they do not fill the cluster with work.

With self-heal off, a repair by hand is not safe. We patched the address, and then pushed a commit that changed only a comment in `service.yaml`. The sync applied all three files, and the old address was back. So a sync does the same as `kubectl apply` on the full folder.

What does Argo CD not see? It compares only what stands in Git:

- We added a second name, `EXTRA`, to the ConfigMap by hand. The state was still `@@EXTRA@@`, and the name stayed there.
- `kubectl rollout restart` writes a time into the Pod template. Git does not have this field, so the restart is not drift.

This has a good side: other programs can write fields of their own. An autoscaler sets the number of copies, for example. Then take the line `replicas` out of the file in Git. If it stays there, self-heal and the [autoscaler](#d43) set the number against each other, and this does not end.

In an emergency, you can still work by hand. Turn self-heal off in the Application first, repair, write the repair into Git, and turn it on again. All four steps belong together."""

S7 = """Write the repair into the two files, and push them. Then compare how soon Argo CD sees the commit.

```diff
 # k8s/configmap.yaml
-  name: clinic-config
+  name: clinic-config-2
-  CALENDAR_URL: http://calendar-old
+  CALENDAR_URL: http://calendar-new

 # k8s/deployment.yaml
-                name: clinic-config
+                name: clinic-config-2
```

The new name is important. If only the address changes, the Pod template is the same as before, so no copy starts again. The state is `Synced`, and the page still uses the old address. [Settings: ConfigMap and Secret](#d42) shows this in full.

Argo CD must ask the Git server for new commits. The documentation says how often: each 120 seconds, plus a random time of 0 to 60 seconds. The random part spreads the questions, so that hundreds of Applications do not ask in the same second. The part of Argo CD that reads Git also keeps its last answer for three minutes. So a question can get an old answer, and the commit must wait for the next one.

In the worst case, the two times add up to about six minutes. The figure shows our waits. The shortest one was luck: that commit came directly before a question. Why not ask each second? Each question is work for the Git server, and one Argo CD can look after hundreds of folders.

Three things make it faster:

| Way | What you do | When it is right |
|---|---|---|
| Refresh | `argocd app get clinic --refresh` | You wait for this one commit |
| Webhook | The Git server sends a message to `/api/webhook` | A team that pushes many times a day |
| A shorter interval | `timeout.reconciliation` in the ConfigMap `argocd-cm` | Your Git server cannot reach Argo CD |

A webhook has a condition: the Git server must reach your Argo CD through the network. GitHub cannot reach a cluster on your laptop. In our test it worked, because the practice Git server stands beside the cluster.

The message is no order. It says only "something is new here", and Argo CD then reads Git itself. So a false message cannot bring a false file. But set the shared secret that the documentation describes, or strangers can keep your Argo CD busy.

After the repair, one object is left over. This is a job for prune:

```text
$ kubectl get -n argocd application clinic
NAME     SYNC STATUS   HEALTH STATUS
clinic   OutOfSync     Healthy
```

Prune looks only at objects that came from this Application. The calendar in the same namespace stays, because another team made it. Argo CD writes a mark on each of its objects: `argocd.argoproj.io/tracking-id`."""

S8 = """Go back with a new commit, and not with a command in the cluster:

```text
$ git revert --no-edit HEAD
[main 5fdc148] Revert "Booking page 1.4"
 Date: Mon Dec 28 08:54:35 2026 -0700
 1 file changed, 1 insertion(+), 1 deletion(-)
$ git push
...
```

The word `HEAD` means: the last commit. `--no-edit` takes the message that Git writes. The mistake stays in the history, and this is useful: next month, somebody can read what went wrong and when.

A bad version does not close the page at once. The [Deployment](#d40) starts one new copy first, and it waits. This is our run:

| Moment | Argo CD says | A patient sees |
|---|---|---|
| Directly after the bad commit | `Synced`, `Progressing` | Visit booked |
| @@DEGR@@ later | `Synced`, `Degraded` | Visit booked |
| @@BACK@@ after the push of the revert and a refresh | `Synced`, `Healthy` | Visit booked |

The file says `progressDeadlineSeconds: 60`, so the word changes after one minute. This page starts within seconds, so one minute is enough. A shorter limit calls a slow download of the image a fault, and a longer one hides a real fault from you. Without this line, Kubernetes waits for ten minutes.

`git revert` brings files back, and no data. If the new version changed a database, the old version can have a problem with it.

Do you need Argo CD? It is worth its work when more than one person changes the cluster, or when you have more than one cluster. For one person with one small cluster, do this instead: keep the files in Git, run `kubectl diff`, and then `kubectl apply`.

Do this:

- Write each repair into Git on the same day. The next deploy knows only Git.
- Protect the branch `main`, with a [pull request](#d23) for each change. Who can write to `main` can now change the cluster.
- Read both words, and then test your app.

Do not do this:

- Do not turn on `prune` before you read the list of objects that it can delete.
- Do not put a password into the repository. [Secrets, access and policies](#d64) shows a safe way.
- Do not let two programs own the same field."""


def step(title, minutes, steps, expect, src, dir=None):
    c = {"lang": "bash", "title": "Terminal", "src": src}
    if dir: c["terminal"] = {"dir": dir, "branch": ""}
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": c}


BOOK = "kubectl exec -n clinic deployment/clinic -- python book.py"
ROLL = "kubectl rollout status -n clinic deployment/clinic"
APP = "kubectl get -n argocd application clinic"
PATCH = "kubectl patch -n clinic configmap clinic-config --type merge -p '{\"data\":{\"CALENDAR_URL\":\"http://calendar-new\"}}'"
OLD = "kubectl wait -n clinic configmap/clinic-config --for=jsonpath='{.data.CALENDAR_URL}'=http://calendar-old --timeout=300s"
STATE = lambda w: "kubectl wait -n argocd application/clinic --for=jsonpath='{.status.health.status}'=" + w + " --timeout=180s"
T1 = step("Friday: repair the page by hand", 12,
    ["Open Docker Desktop, and open the folder `labs/clinic-booking` in the terminal. Run the first seven lines of the box. They make a cluster, three images, and a folder `clinic/booking` in your home folder.",
     "Run the next four lines. They start the calendar and version 1.2 of the page, and wait until both are ready.",
     "Run the next two lines. They give the cluster five seconds to pass on the new names, and book a visit. This fails.",
     "Run the next five lines. They write the new address into the cluster, start the copies again, and book a visit again.",
     "Run the last line. All next boxes work in this folder."],
    "First `Page error: no calendar`, and at the end `Visit booked: 13 January, 09:30`.",
    "mkdir ~/clinic && cp -R booking ~/clinic\nkind create cluster --name clinic --wait 90s\ndocker build -t clinic:1.2 --build-arg VERSION=1.2 .\ndocker build -t clinic:1.3 --build-arg VERSION=1.3 .\ndocker build -t clinic-git:1 git-server\nkind load docker-image clinic:1.2 --name clinic\nkind load docker-image clinic:1.3 --name clinic\nkubectl apply -f calendar.yaml\nkubectl apply -n clinic -f booking/k8s/configmap.yaml -f booking/k8s/service.yaml -f booking/steps/friday/deployment.yaml\nkubectl rollout status -n clinic deployment/calendar\n" + ROLL + "\nsleep 5\n" + BOOK + "\n" + PATCH + "\nkubectl rollout restart -n clinic deployment/clinic\n" + ROLL + "\nsleep 5\n" + BOOK + "\ncd ~/clinic/booking", "clinic-booking")
T2 = step("Monday: lose the repair", 5,
    ["Run the first line of the box. Find the two lines with `CALENDAR_URL`. What does the next apply change?",
     "Run the next four lines. They send version 1.3 from the files, wait for the new copies, and book a visit.",
     "Run the last line. It takes the page out of the cluster, so that Argo CD can bring it back later."],
    "The diff shows two changes: the image, and the address from `calendar-new` to `calendar-old`. After the apply, the page says `Page error: no calendar`.",
    "kubectl diff -n clinic -f k8s\nkubectl apply -n clinic -f k8s\n" + ROLL + "\nsleep 5\n" + BOOK + "\nkubectl delete -n clinic -f k8s")
T3 = step("Install Argo CD", 6,
    ["Run the first two lines of the box. They print one line for each object, about 60 in all. `--context` names your practice cluster, so this never changes an Argo CD in a different one.",
     "Run the next two lines. They wait until all parts are ready. This took @@INSTALL@@ in our runs.",
     "Run the last line, and find the three main parts."],
    "Seven Pods, all of them `1/1` and `Running`.",
    "kubectl create namespace argocd\nkubectl apply --context kind-clinic -n argocd --server-side -f https://raw.githubusercontent.com/argoproj/argo-cd/v3.6.7/manifests/install.yaml\nkubectl wait -n argocd deployment --all --for=condition=Available --timeout=600s\nkubectl rollout status -n argocd statefulset/argocd-application-controller\nkubectl get pods -n argocd")
T4 = step("Let Argo CD deploy the page", 6,
    ["Run the first two lines of the box. They start the practice Git server, and give it three seconds.",
     "Run the next five lines. They make a repository from your folder, and push the first commit.",
     "Run the next three lines. The first one gives Argo CD the Application. The other two wait until the page is there.",
     "Run the last line. Who applied these objects?"],
    "The Deployment `clinic` with `2/2`, the Service `clinic` and the ConfigMap `clinic-config`. You did not apply them yourself. The calendar and `kube-root-ca.crt` were there before.",
    "docker run -d --name clinic-git --network kind -p 8047:8000 clinic-git:1\nsleep 3\ngit init -b main\ngit add .\ngit commit -m \"Booking page 1.3\"\ngit remote add origin http://localhost:8047/booking.git\ngit push -u origin main\nkubectl apply -n argocd -f application.yaml\nkubectl wait -n argocd application/clinic --for=jsonpath='{.status.sync.status}'=Synced --timeout=180s\n" + ROLL + "\nkubectl get -n clinic deployment,service,configmap")
T5 = step("Test the page, and open Argo CD", 8,
    ["Run the first two lines of the box. Compare the two words with the answer of the page. If the page says `no answer`, wait five seconds and run the line again.",
     "You need the tool `argocd` for the next lines: `brew install argocd`. Run the next three lines. They connect the tool with your cluster, with no password.",
     "Run the last line. It prints the password for the web page.",
     "Open a second terminal, and run `kubectl port-forward -n argocd service/argocd-server 8443:443` there.",
     "Open `https://localhost:8443`, accept the warning, and sign in as `admin` with the password. Click on `clinic`. Stop the second terminal later with Ctrl and C."],
    "`Synced`, `Healthy` and `Page error: no calendar`, all at the same time. The web page shows a tree: the Application at the left, its three objects, and the Pods at the right.",
    APP + "\n" + BOOK + "\nkubectl config set-context kind-clinic --namespace=argocd\nargocd login --core\nargocd app get clinic\nargocd admin initial-password -n argocd")
T6 = step("Change the address by hand, two times", 7,
    ["Run the first four lines of the box. They write the new address, wait five seconds, and ask Argo CD. Read the state and the one line that is different: `<` is the cluster, and `>` is Git.",
     "Run the next four lines. They start the copies again and book a visit.",
     "Run the next four lines. They turn self-heal on, and wait until the old address is back. The commit keeps your file and the cluster equal here too.",
     "Run the next two lines. The first one is the patch again, and the second one waits again. How long does it take?",
     "Run the last two lines."],
    "First `OutOfSync` and `Visit booked`. With self-heal on, both waits end with `condition met`. At the end, the state is `Synced`.",
    PATCH + "\nsleep 5\n" + APP + "\nargocd app diff clinic\nkubectl rollout restart -n clinic deployment/clinic\n" + ROLL + "\nsleep 5\n" + BOOK + "\ncp steps/heal/application.yaml .\ngit commit -am \"Turn self-heal on\"\nkubectl apply -n argocd -f application.yaml\n" + OLD + "\n" + PATCH + "\n" + OLD + "\nsleep 5\n" + APP)
T7 = step("Repair the page in Git", 8,
    ["Run the first two lines of the box. The first one writes the repair into the two files. Read the diff.",
     "Run the next four lines. The last one waits until the new list is in the cluster.",
     "Run the next four lines. They wait for the new copies, and book a visit.",
     "Run the next two lines. Which list is left over?",
     "Run the next six lines. They turn prune on, and wait until the old list is gone. Then run the last three lines."],
    "`Visit booked: 13 January, 09:30`. Before prune, you see `clinic-config` and `clinic-config-2`, and the state is `OutOfSync`. After it, only the new list is there, and the state is `Synced`. The list `kube-root-ca.crt` comes from Kubernetes.",
    "cp steps/repair/*.yaml k8s/\ngit --no-pager diff\ngit commit -am \"Calendar has a new address\"\ngit push\nargocd app get clinic --refresh\nkubectl wait -n clinic configmap/clinic-config-2 --for=create --timeout=120s\nsleep 5\n" + ROLL + "\nsleep 5\n" + BOOK + "\nkubectl get -n clinic configmap\n" + APP + "\ncp steps/prune/application.yaml .\ngit commit -am \"Turn prune on\"\ngit push\nkubectl apply -n argocd -f application.yaml\nargocd app get clinic --refresh\nkubectl wait -n clinic configmap/clinic-config --for=delete --timeout=400s\nsleep 5\nkubectl get -n clinic configmap\n" + APP)
T8 = step("Send a bad version, and go back", 7,
    ["Run the first six lines of the box. They send version 1.4, with a wrong image name, and wait until Argo CD works on it.",
     "Run the next four lines. They wait ten seconds. Read both words, find the Pod that does not start, and book a visit.",
     "Run the next four lines. They take the last commit back, and wait until the state is good again.",
     "Run the last four lines. Read the words and the history."],
    "First `Synced` and `Progressing`, one Pod with `ErrImagePull` or `ImagePullBackOff`, and still `Visit booked`. After the revert: `Synced`, `Healthy` and two Pods. The bad Pod can still stand there for up to 30 seconds, as `Terminating`. The history has six commits, and the mistake is one of them.",
    "cp steps/wrong-name/deployment.yaml k8s/\ngit --no-pager diff\ngit commit -am \"Booking page 1.4\"\ngit push\nargocd app get clinic --refresh\n" + STATE("Progressing") + "\nsleep 10\n" + APP + "\nkubectl get pods -n clinic -l app=clinic\n" + BOOK + "\ngit revert --no-edit HEAD\ngit push\nargocd app get clinic --refresh\n" + STATE("Healthy") + "\nsleep 5\n" + APP + "\nkubectl get pods -n clinic -l app=clinic\ngit --no-pager log --oneline")

FILM = "The film and the lesson diagram show this picture already. "
SECTIONS = [
    {"h": "A repair that did not stay", "steps": [1, 5], "still": "4.96", "body": S1, "try": T1, "no_figure": FILM + "The part adds the lab and the two ways as a table.",
     "q": "The page worked all weekend. Why is it broken again on Monday, when nobody touched the repair?", "next": "How can you see such a difference before it hurts?",
     "refs": [{"title": "Kubernetes: manage objects with files", "url": "https://kubernetes.io/docs/tasks/manage-kubernetes-objects/declarative-config/", "kind": "docs"}]},
    {"h": "See the difference", "steps": [6, 8], "still": "8.96", "body": S2, "try": T2, "no_figure": "The four cases are a table, and the film shows the two sheets.",
     "q": "How can you see such a difference before it hurts?", "next": "Who looks when no person does?",
     "refs": [{"title": "Kubernetes: kubectl diff", "url": "https://kubernetes.io/docs/reference/kubectl/generated/kubectl_diff/", "kind": "docs"}]},
    {"h": "Git is the plan", "steps": [9, 12], "still": "10.96", "body": S3, "try": T3, "no_figure": FILM + "Push and pull are a table with four questions.",
     "q": "Who looks when no person does?", "next": "How does Argo CD know which files belong in which place?",
     "refs": [{"title": "OpenGitOps: the four principles", "url": "https://opengitops.dev/", "kind": "read"}, {"title": "Argo CD: architecture", "url": A + "operator-manual/architecture/", "kind": "docs"}]},
    {"h": "Connect a repository", "steps": [13, 15], "still": "14.96", "body": S4, "try": T4, "no_figure": "The file and its lines are code and a table, and the film shows the way.",
     "q": "How does Argo CD know which files belong in which place?", "next": "What do its two words tell you, and what do they not tell you?",
     "refs": [{"title": "Argo CD: automated sync", "url": A + "user-guide/auto_sync/", "kind": "docs"}]},
    {"h": "Two words, two questions", "steps": [16, 18], "still": "18.96", "body": S5, "try": T5, "no_figure": "The words and their meaning are two tables.",
     "q": "What do its two words tell you, and what do they not tell you?", "next": "And when somebody changes the cluster by hand?",
     "refs": [{"title": "Argo CD: resource health", "url": A + "operator-manual/health/", "kind": "docs"}]},
    {"h": "A change by hand", "steps": [19, 21], "still": "21.96", "body": S6, "try": T6, "no_figure": FILM + "The part adds the measured times as a table.",
     "q": "And when somebody changes the cluster by hand?", "next": "How does a repair stay, and how soon does it arrive?",
     "refs": [{"title": "Argo CD: automatic self-healing", "url": A + "user-guide/auto_sync/#automatic-self-healing", "kind": "docs"}]},
    {"h": "The repair goes into Git", "steps": [22, 25], "still": "22.96", "body": S7, "figure": F7, "try": T7,
     "q": "How does a repair stay, and how soon does it arrive?", "next": "What do you do when the mistake is in Git itself?",
     "refs": [{"title": "Argo CD: how often it checks Git", "url": A + "faq/#how-often-does-argo-cd-check-for-changes-to-my-git-or-helm-repository", "kind": "docs"}, {"title": "Argo CD: webhooks", "url": A + "operator-manual/webhook/", "kind": "docs"}]},
    {"h": "Go back, and when you need it", "steps": [26, 31], "still": "28.96", "body": S8, "try": T8, "no_figure": FILM + "The three moments of a bad version are a table.",
     "q": "What do you do when the mistake is in Git itself?", "next": "One cluster follows one folder now. But a clinic wants to test a version first. The lesson [From test to production with GitOps](#d48) shows two places with one plan.",
     "refs": [{"title": "Git: git revert", "url": "https://git-scm.com/docs/git-revert", "kind": "docs"}]},
]

TB = {"dir": "booking", "branch": "three-copies"}
L = {
    "id": "d47", "format": 2, "title": "GitOps with Argo CD", "minutes": 85, "film": "d47-concept",
    "terminal": {"dir": "booking", "branch": "main"},
    "lead": "On Friday, an engineer repaired the booking page of a clinic by hand. On Monday, a normal deploy took the repair away. No tool showed an error, because the files never knew about it.",
    "goal": "By the end, you can let Argo CD keep a cluster equal to Git, find a change by hand, and undo a bad version.",
    "before": [
        {"id": "d42", "idea": "A copy of an app reads its settings when it starts. A new name for the list brings new copies."},
        {"id": "d38", "idea": "A controller compares the desired state with the actual state again and again, and it repairs the difference."},
        {"id": "d08", "idea": "Git keeps each old state. A revert makes a new commit that does the opposite of an old one."}],
    "warmup": {
        "q": "Argo CD follows a repository, and a new commit starts a sync. All other options are off. A colleague changes the running app by hand with `kubectl`. What happens?",
        "options": ["Kubernetes refuses the change", "Argo CD takes it back after 1 to 5 seconds", "It stays until the next sync, and the state is `OutOfSync`", "Argo CD writes the change into Git"],
        "answer": 2,
        "why": "Without self-heal, Argo CD only reports the difference. The next commit starts a sync, and this takes the change away. The part \"A change by hand\" shows both."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares Git with the one timetable of a railway. The signs at each station are the cluster. The station manager is Argo CD: he compares the signs with the timetable, and sets a moved sign back. This picture stops at one place: a manager can think, and he asks when the timetable has a wrong time. Argo CD never asks, and it also brings a wrong plan into the cluster.",
    "in_your_world": "You see this fault when a problem comes back that \"we repaired already\". Ask then: in which file does the repair stand? In a review of a repair, look for the commit and not only for the green page. In a team with Argo CD, look at the list of Applications in the morning. Each `OutOfSync` is a change that nobody wrote down, or a commit that did not arrive.",
    "mistake": "The usual mistake is to read `Synced` as \"all is well\". It says only that the cluster is equal to Git. In the lab, `Synced`, `Healthy` and a broken page stand beside each other, because the address in Git is wrong.",
    "compare": {
        "title": "Three ways to change a cluster",
        "head": ["Question", "By hand", "Files and kubectl", "GitOps"],
        "rows": [["Where is the truth?", "In the cluster", "In the files, if all people use them", "In Git"],
                 ["Who sees a change by hand?", "Nobody", "Who runs `kubectl diff`", "Argo CD, after 1 to 5 seconds"],
                 ["How do you go back?", "You must remember the old value", "Old files, then apply", "`git revert`"],
                 ["Good for", "A test on your laptop", "One person, one cluster", "A team, or many clusters"]],
        "note": "The second way needs discipline each day. The third way needs one more system, and somebody must update it."},
    "worked": {
        "title": "The commit that does not arrive",
        "steps": [
            {"say": "Grace wants three copies of the page. She changes the number in `deployment.yaml`, commits and pushes. Then she asks Argo CD to look at Git, and she still sees two copies.",
             "code": RUN("argocd app get clinic --refresh", keep="Sync Status") + "\n" + RUN("kubectl get -n clinic deployment clinic"), "lang": "text", "terminal": TB},
            {"say": "The state is `Synced`. So Argo CD compared, and found no difference. It is not slow, and it is not broken. Then the number in its Git must still be two."},
            {"say": "Which commit does Argo CD know? Compare it with the last commit in the terminal.",
             "code": RUN("kubectl get -n argocd application clinic -o jsonpath='{.status.sync.revision}'") + "\n" + RUN("git rev-parse HEAD"), "lang": "text", "terminal": TB},
            {"say": "The two are different. Her prompt shows why: the commit is on a branch, and the Application follows `main` (line 10 of `application.yaml`).",
             "code": RUN("git branch --show-current"), "lang": "text", "terminal": TB},
            {"say": "A commit on a branch is only a proposal. Grace goes to `main` with `git switch main` and brings the commit in. At work, this is the merge of a pull request. Ten seconds later, the third copy runs.",
             "code": RUN("git merge three-copies") + "\n" + RUN("git push") + "\n" + RUN("argocd app get clinic --refresh", last=True, keep="Sync Status") + "\n" + RUN("kubectl get -n clinic deployment clinic", last=True), "lang": "text"},
            {"say": "The rule: when a commit does not arrive, compare the commit ids first. Then look at the branch and the folder of the Application."}]},
    "lab": {
        "title": "Give the calendar an Application too", "minutes": 20,
        "files": ["labs/clinic-booking/task/calendar-application.yaml"],
        "run": "kubectl apply -n argocd -f calendar-application.yaml",
        "steps": ["Copy `calendar.yaml` from the lab into a new folder `~/clinic/booking/calendar`, and `task/calendar-application.yaml` into `~/clinic/booking`. Commit both, and push.",
                  "Apply the Application with the command above. Its first word is `Unknown`. Find the reason with `argocd app get calendar`.",
                  "Correct one word in `calendar-application.yaml`, and apply it again.",
                  "Ask for two copies of the calendar, through Git. Then try to set five copies with `kubectl scale`. What happens?",
                  "Clean up: `kind delete cluster --name clinic`, then `docker rm -f clinic-git`, then `rm -rf ~/clinic/booking`."],
        "hints": ["The message names a folder. Compare it with the name of your folder, letter by letter.",
                  "The calendar has no line `replicas`. Without it, Kubernetes starts one copy. Add `replicas: 2` below `spec:` of the Deployment, on the level of `selector:`.",
                  "Self-heal is on in this Application. Look at the number again after twenty seconds."],
        "done_when": "`kubectl get -n argocd applications` shows `calendar` and `clinic`, both `Synced` and `Healthy`. The calendar has two copies, also after your `kubectl scale`."},
    "drill": {
        "title": "Write an Application with no help", "minutes": 5,
        "prompt": "Close this page. Write an Application `library` for the repository `https://github.com/example/library`, branch `main`, folder `k8s`. It goes into the namespace `library` of the same cluster. New commits go in alone, and a change by hand goes away. Then compare your text with the answer.",
        "answer": {"lang": "yaml", "src": "apiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata:\n  name: library\n  namespace: argocd\nspec:\n  project: default\n  source:\n    repoURL: https://github.com/example/library\n    targetRevision: main\n    path: k8s\n  destination:\n    server: https://kubernetes.default.svc\n    namespace: library\n  syncPolicy:\n    automated:\n      enabled: true\n      selfHeal: true"}},
    "recap": ["`kubectl apply` writes the values of the files over the values in the cluster. It cannot know which one is better.",
              "GitOps: Git holds what must run, and a program in the cluster gets it from there.",
              "An Application says from where and to where.",
              "`Synced` means equal to Git. `Healthy` means that the copies are ready. Neither one tests your app.",
              "Self-heal takes a change by hand away. Prune deletes what is not in Git any more.",
              "Go back with `git revert`, not with a command in the cluster."],
    "quiz": [
        {"q": "Argo CD shows `Synced` and `Healthy`, but customers see an error. What is a possible cause?",
         "options": ["Argo CD is too slow", "A setting in Git is wrong", "Somebody changed the cluster by hand", "Prune is off"],
         "answer": 1, "why": "The cluster is equal to Git, and the copies answer their check. So the plan itself can be wrong, as the address of the calendar was."},
        {"q": "Self-heal is on. At night, you repair a value with `kubectl patch`, and the page works for five seconds. Then the fault is back. What must you do?",
         "options": ["Write the value into Git and push it", "Patch it again, until it stays", "Delete the Pods", "Install Argo CD again"],
         "answer": 0, "why": "Self-heal sets the value of Git back each time. The only place where a repair stays is Git."},
        {"q": "You delete the file `service.yaml` from the folder in Git and push. Prune is off. What do you see?",
         "options": ["The Service goes away", "Argo CD makes a new Service", "Kubernetes refuses the commit", "The Service stays, and the state is `OutOfSync`"],
         "answer": 3, "why": "Argo CD does not delete without your permission. It only reports that the object is left over."},
        {"q": "Why does a pull deploy need no key for the cluster in the pipeline?",
         "options": ["The repository is public", "The pipeline has the password of `admin`", "The program that applies the files runs in the cluster", "Git encrypts the files"],
         "answer": 2, "why": "Argo CD stands in the cluster and gets the files from Git. The pipeline only writes to Git."},
        {"q": "You change only a value in a ConfigMap, and its name stays. The app gets it as a variable. The state is `Synced`. What does a running copy use?", "from": "d42",
         "options": ["The old value, until it starts again", "The new value, at once", "No value", "The value of the Secret"],
         "answer": 0, "why": "A copy reads its variables at its start. Argo CD changed the list, but the Pod template is the same, so no new copy starts."}],
    "terms": [
        {"term": "GitOps", "plain": "A way of work: the files in Git say what must run, and a program in the cluster keeps it so."},
        {"term": "Push and pull (deploy)", "plain": "Push: a machine outside sends the files into the cluster. Pull: a program in the cluster gets them."},
        {"term": "Application", "plain": "A short file for Argo CD: this folder in Git belongs to this namespace in this cluster."},
        {"term": "Sync", "plain": "The step in which Argo CD applies the files from Git, so that the cluster is equal to them."},
        {"term": "Synced and Healthy", "plain": "Two answers. Synced: the cluster is equal to Git. Healthy: the objects do their work."},
        {"term": "Self-heal", "plain": "An option of Argo CD. It takes back a change that somebody made by hand in the cluster."},
        {"term": "Prune", "plain": "An option of Argo CD. It deletes an object that is not in Git any more."},
        {"term": "Webhook", "plain": "A short message that one system sends to another one when something happens, for example after a push."}],
    "commands": [
        {"cmd": "kubectl diff -n clinic -f k8s", "what": "Show what the next apply changes, and change nothing."},
        {"cmd": "kubectl get -n argocd applications", "what": "Show the two words for each Application."},
        {"cmd": "argocd login --core", "what": "Connect the tool with your cluster, with the rights of `kubectl`. The namespace of your context must be `argocd`."},
        {"cmd": "argocd app get clinic --refresh", "what": "Look at Git now, and show the state of each object."},
        {"cmd": "argocd app diff clinic", "what": "Show each line that is different between the cluster and Git."},
        {"cmd": "argocd app history clinic", "what": "Show which commit was synced, and when."},
        {"cmd": "git revert --no-edit HEAD", "what": "Make a new commit that does the opposite of the last one."},
        {"cmd": "argocd admin initial-password -n argocd", "what": "Show the first password of the user admin for the web page."}],
    "explain_back": {
        "prompt": "A teammate says: \"I repaired the page on Friday, and it worked. Why did your deploy break it?\" What do you answer? Explain it with the clinic.",
        "answer": "Your repair was only in the cluster. The file in Git still had the address `calendar-old`. My deploy took all files of the folder and wrote each value into the cluster, so your new address went away. The new copies started with the old address, and the page broke. No tool showed an error, because the command did what the files say. Next time, write the repair into Git on the same day. And we can let Argo CD compare the two: then we see `OutOfSync` on Friday evening, and not an error on Monday."},
    "interview": [
        {"q": "What is GitOps?",
         "a": "The desired state of a system stands in Git, as files. A program in the cluster gets these files, compares them with the real state all the time, and repairs the difference. So each change is a commit, with a name, a time and a review. A rollback is a revert. I can still use a pipeline, but it only tests and writes to Git."},
        {"q": "What is the difference between Synced and Healthy?",
         "a": "Synced says that the live objects are equal to Git. Healthy says that the objects do their work, for example that all copies of a Deployment are ready. A wrong image name gives Synced and Degraded. A label that somebody changed by hand gives OutOfSync and Healthy. And a wrong setting can give two good words and a broken app, so I also test the app."},
        {"q": "How do you roll back with Argo CD?",
         "a": "With `git revert` and a push. Argo CD then syncs the old state. With automated sync, Argo CD does not permit its own rollback command, and a change with kubectl is taken back by self-heal. A revert of files does not bring data back, so I look at database changes first."},
        {"q": "An Application changes between Synced and OutOfSync all the time. What do you look for?",
         "a": "Two programs that own the same field. Often an autoscaler sets the replicas, and Git has a number too. I remove `replicas` from Git, or I tell Argo CD to ignore this field with `ignoreDifferences`."}],
    "deeper": {"minutes": 6, "body": """How does Argo CD know which objects are its own? In the namespace `clinic` are also the calendar and the list `kube-root-ca.crt`. Prune must not delete them.

Argo CD writes a note onto each object that it applies:

```text
$ kubectl get -n clinic deployment clinic \\
    -o jsonpath='{.metadata.annotations.argocd\\.argoproj\\.io/tracking-id}'
clinic:apps/Deployment:clinic/clinic
```

Read it from the left: the Application `clinic`, the kind, the namespace and the name. An object with no such note does not belong to an Application, and Argo CD leaves it alone.

What happens when you delete the Application itself? We tried it with `kubectl delete`. @@DELAPP@@ This is different when the Application has a finalizer, a line that says "clean up first". Then Argo CD deletes all its objects too. Look for this line before you delete an Application at work.

And who applies `application.yaml`? In this lesson, you did it by hand, so this file can drift too. Teams solve this with one more Application. Its folder in Git has only the files of the other Applications. This pattern is called app of apps. You then apply one file by hand, one time.

One last question: who can change your cluster now? Each person who can write to `main`. So the rules of the repository are now the rules of the cluster. Protect the branch, ask for a review, and give few people the right to merge."""},
    "sources": [
        {"title": "Argo CD: automated sync, self-heal and prune", "url": A + "user-guide/auto_sync/"},
        {"title": "Argo CD: getting started", "url": A + "getting_started/"},
        {"title": "Argo CD: architecture", "url": A + "operator-manual/architecture/"},
        {"title": "OpenGitOps: the principles", "url": "https://opengitops.dev/"},
        {"title": "Argo CD: webhooks", "url": A + "operator-manual/webhook/"}],
}


def fill(o):
    if isinstance(o, str):
        for k, v in V.items(): o = o.replace(f"@@{k}@@", v)
        return o
    if isinstance(o, dict): return {k: fill(v) for k, v in o.items()}
    return [fill(v) for v in o] if isinstance(o, list) else o


for s in L["sections"][:4]: s["terminal"] = {"dir": "booking", "branch": ""}      # git init comes in the box of part 4
L = fill(L)
try: L["stage"] = json.loads((ROOT / "content/stage/d47.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
if __name__ == "__main__":
    import re
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n, d in {1: "clinic-booking", 2: "booking", 4: "booking", 5: "booking", 6: "booking", 7: "booking", 8: "booking"}.items(): L["sections"][n - 1]["try"]["code"]["in"] = d
    t = json.dumps(L, indent=1, ensure_ascii=False)
    out = ROOT / "content/lessons/d47.json"
    out.write_text(t + "\n")
    print("wrote", out.relative_to(ROOT), "NUMBERS MISSING " + " ".join(sorted(set(re.findall(r"@@(\w+)@@", t)))) if "@@" in t else "")
