"""Lesson d68, "Your own final project", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d68.py

The lab is labs/bookshop-final. Each output comes from a run on a Mac with 12 processors for Docker and 7.75 GB of memory (brief/runs/d68/film.log, boxes.log, worked.log).
The film: videos/story/d68. The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d68_fig import F6
from d68_values import V, T
SHORT = lambda t: "\n".join(l if len(l) <= 74 else l[:70].rsplit(" ", 1)[0] + " ..." for l in t.split("\n"))
import textwrap
T["REFUSED"] = "$ ./why.sh\n" + textwrap.fill(re.sub(r'"/dev/shm/\d+"', '"/dev/shm/..."', T["REFUSED"].split("\n")[1]), 76, break_on_hyphens=False)
T = {k: SHORT(v) for k, v in T.items()}
W = [l for l in (ROOT / "brief/runs/d68/worked.log").read_text().split("## step 8")[0].split("\n\n") if l.strip()]
T["W1"], T["W3"] = W[0].strip(), W[-1].strip()
T["W2"] = "$ kubectl auth can-i delete pods -n shop \\\n    --as system:serviceaccount:shop:reader\n...\nThe connection to the server localhost:8080 was refused - did you ..."
LAB = ROOT.parent / "labs/bookshop-final"
FILE = lambda f: (LAB / f).read_text().rstrip()
A = "https://argo-cd.readthedocs.io/en/stable/"

S1 = """Look at your own practice folders first. Which two of them ever worked together?

A small test proves one part. It says nothing about the place where this part meets the next one. The film calls this place a joint. In books, a test of such a place is an integration test: a run of two or more real parts together.

These joints are in the project of this lesson. In each one, both sides are right alone:

| Left side | Right side | What must be equal |
|---|---|---|
| The image in the registry | The file for the cluster | The name of the image |
| The app | Prometheus | The port, and the names of the numbers |
| The app | Redis | The address of the store |
| The rule "name your team" | Each part of the shop | The label `team` |
| The pipeline | The cluster | The key of the signature |

The box makes the smallest broken joint: an image and a command that asks for a different name."""

S2 = """Write down your stages, and one question for each. Then make a check out of each question.

How do you find the stages? Follow one small thing, here the greeting, from your laptop to a visitor. At each place where one part gives a result to the next part, make a cut. Ask: what can I look at here?

A check is a command that ends with an [exit code](#d07): 0 for pass, each other number for fail. Four rules make it honest:

| Rule | Because |
|---|---|
| It asks the running system, not a file of notes | A note says what was true when you wrote it |
| It says only pass or fail | "Almost" is different for each person |
| It said fail at least one time | If not, you do not know that it can |
| No answer is a fail | If a check cannot ask, it knows nothing |

This is the check of stage five. Its last line is for people, and its exit code is for the script:

```bash checks/05-run-cluster.sh
""" + FILE("project/checks/05-run-cluster.sh") + """
```

`ask` is a short name for `curl` with two options. It ends with an error when the answer is an error, and it waits for ten seconds at most. `stop` prints a line and ends with 1. Both are in `checks/lib.sh`.

The script `check.sh` runs all files in `checks/` in the order of their names. It prints the last line of each one, and counts."""

S3 = """Start with the group build. The code, the image and the pipeline are the ground for all later stages.

| Stage | Its check asks | Lessons |
|---|---|---|
| 1 Code | Does a clean copy from the Git server pass its tests? | [Git](#d08), [branches](#d09), [first workflow](#d24) |
| 2 Image | Is the image of the last deploy in the registry, and does it run without root? | [Images](#d18), [Dockerfile](#d19), [ready for the world](#d22) |
| 3 Pipeline | Is the run for the last change green? | [CI pipeline](#d25), [publish safely](#d27) |

This project needs no account. Small programs on your laptop stand in for GitHub:

| At GitHub | Here | What is different |
|---|---|---|
| The repository | A Git server in a container | It has no users, and no [pull request](#d23) |
| The runner | `pipeline/runner.py` | It works on your laptop and not on a new machine |
| The store `ghcr.io` | A registry in a container | It has no users |
| The signature with the identity of the workflow | A key pair in `~/final-keys` | You must keep the private key secret yourself |

The steps of the pipeline are in one script, `pipeline/run.sh`. So a [workflow of GitHub](#d24) can start the same script later, with other addresses. In our practice on the real GitHub, two things were different from a laptop. A job waited for a person when we asked for a review before the deploy. And a push to the store failed until the workflow had the right `packages: write`. [Publish an image safely](#d27) shows both.

After a green run, the pipeline writes the number of the new image into `deploy/shop/kustomization.yaml`, and pushes this as a commit of its own. So do a `git pull` before your next commit. `wait.sh` does this for you."""

S4 = """Now bring the shop into a cluster, and then look at it from outside.

The group run:

| Stage | Its check asks | Lessons |
|---|---|---|
| 4 Servers | Does Terraform find a difference? | [First Terraform](#d31), [the state](#d33) |
| 5 Cluster | Does the front page answer through the door? | [Pod](#d39), [Deployment](#d40), [Service](#d41), [health and limits](#d43) |
| 6 Argo CD | Is each folder in the cluster equal to the last commit? | [GitOps](#d47), [test to production](#d48) |

The group watch:

| Stage | Its check asks | Lessons |
|---|---|---|
| 7 Numbers | Do all copies give numbers to Prometheus? | [Prometheus](#d50), [PromQL](#d51) |
| 8 Alarm | Is the rule loaded, and is it calm? | [SLOs](#d49), [Alertmanager](#d52) |
| 9 Dashboard | Does each graph get values? | [Dashboard](#d53) |
| 10 Logs | Is there a line from the last five minutes? | [Loki](#d54), [Fluent Bit](#d56) |
| 11 Traces | Does one new order come back as a trace? | [OpenTelemetry](#d57) |

This is the alarm of the shop:

```yaml deploy/watch/prometheus.yaml
- alert: OrdersFail
  expr: >-
    sum(rate(bookshop_orders_total{result="failed"}[1m]))
    / sum(rate(bookshop_orders_total[1m])) > 0.05
  for: 1m
```

Both limits have two costs. With 5 percent, a single lost order in a minute stays silent, because this shop gets 60 orders a minute. A lower limit wakes you for chance, and a higher one lets more customers lose their order first. With one minute, a new start of a copy stays silent. A shorter time rings for it, and a longer time loses more orders.

To save memory, we chose small kinds. All together needed """ + V["MEM"] + """ of memory in Docker, at the end of our run:

| Part | The small kind | What stays out |
|---|---|---|
| Argo CD | The installation with no web page | The page, and the sign-in for a team |
| Cluster | One server | Work on a server [with no pause](#d78) |
| Grafana | One container beside the cluster | A disk of its own |
| Loki, Jaeger, Prometheus | One copy, no disk of its own | Old data after a new start |"""

S5 = """Protect the system now, and then see how a new rule stops an old part.

| Stage | Its check asks | Lessons |
|---|---|---|
| 12 Backup | Is the newest copy from today, and does it come back? | [Backup](#d74), [data of a container](#d20) |
| 13 Signature | Does each running image have our signature? | [Supply chain](#d63) |
| 14 Rules | Is a part with no team refused? Can the helper only look? | [Policies](#d64), [team label](#d67), [AI agents](#d66), [rights](#d81) |

Two tools do the work here. `cosign` makes the signature of an image. Kyverno is a guard at the entrance of the cluster: it reads each new part, and refuses the ones that break a rule.

`backup.sh` brings one file out of the cluster. A [timetable](#d07) can start it each night. The check then takes the newest file, starts an empty Redis with it, and reads the number of orders. So it finds two faults: no copy, and a copy that does not come back.

Then comes the small change that turned a green system red. A limit for the memory of Redis is good, and the rule for the team is good too. Argo CD showed this message:

```text
""" + T["REFUSED"] + """
```

Read it from the back. The last part is the text of our own rule. `team-label` is its name. The word `denied` comes from the cluster: it asked Kyverno before it stored the change, and Kyverno said no.

Two things did not break. The old Redis goes on, because the rule looks only at a change or at a new part. And the visitors can still buy. But the system now has a hidden fault: Redis cannot get any change. Without the check, Felix finds this on the day when he needs one.

After this day, the rule for the work is: run the full list after each change. """ + V["ALLTIME"] + """"""

S6 = """Change one line, push it, and measure the time until a visitor can read it.

This is one of our runs, from the moment of `git push`:

```text
""" + T["WAY"] + """
```

The longest piece is the wait for Argo CD. It asks Git each 120 seconds, plus a random time of 0 to 60 seconds. It also keeps the answer for up to three minutes, so the answer can be old. [GitOps with Argo CD](#d47) explains this. In """ + V["RUNS"] + """ runs, the full way needed """ + V["WAYS"] + """.

Is the wait a fault? No, it is a price. The pipeline has no key for the cluster, so a stolen pipeline cannot change it directly. If you wait for one change, `./now.sh` asks Argo CD to read Git at once.

How do you find this change later? The pipeline puts the first seven signs of the commit into the image, and the app writes them into each line and each number:

```text
$ curl -sG localhost:3168/loki/api/v1/query_range \\
    --data-urlencode 'query={app="bookshop"}' \\
    --data-urlencode limit=1 | jq -r '.data.result[].values[][1]'
""" + T["LINE"] + """
```

The dashboard has one line for each version. When a graph becomes bad at ten o'clock, you see which version came at ten o'clock. `git show` with these seven signs then shows the change, the person and the reason.

And a bad change? A test stops it before all other parts. We wrote the greeting `Hello.`, and the test wants the name of the shop:

```text
""" + T["RED"] + """
```

The cluster heard nothing about it, and the visitors saw the old greeting."""

S7 = """Break your system today, while you sit in front of it. Write down first what you expect.

A game day has five steps:

1. Choose one part, and write one sentence: "I stop this, so that happens, and I see it here."
2. Check that all is green, and that you know the way back.
3. Break the part, and write down the times.
4. Bring it back, and wait until all is green.
5. Compare with your sentence. Each difference is a task.

These were our two tries. In both, Redis stops:

| What we asked | By hand | Through Git |
|---|---|---|
| Orders | failed for """ + V["HAND_D"] + """ | failed until the repair |
| Argo CD | repaired it | `Synced`, `Healthy` |
| Phone | silent | rang after """ + V["RING_D"] + """ |
| Who repaired it | Argo CD | a person, with `git revert` |

The second try is the important one. For Argo CD, a wrong plan is as good as a right one. So a tool that keeps the plan needs a second tool that looks at the customers.

This is the list while nobody can buy a book:

```text
""" + T["FAULT"] + """
```

Thirteen of fourteen stages pass, and only the alarm says fail. Stage five asks only for the front page, and the front page does not need Redis. The better check buys a book. It has one price: it writes a real order for the customer `check` each time. In a real shop, you take a test customer, and leave this customer out of the sales.

The alarm, the log and the trace each answer another question:

| Tool | Question | Our answer |
|---|---|---|
| Phone | Is it bad for customers? | `""" + T["RING"] + """` |
| Dashboard | Since when? | The line of failed orders goes up at the minute of the fault |
| Log | Why? | `no answer from Redis` |
| Trace | Where? | The step `INCRBY` in Redis has the error, and the order gets 503 |

After the push of the repair, the first order was good after """ + V["BACK_D"] + """. All stages were green after """ + V["GREEN_D"] + """. The alarm is the last one, because its rule looks back over a full minute."""

S8 = """Write three short texts, so that a stranger can use your project without you.

The first page, `README.md`. What is it, how do you start it, how do you know that it is well, and what is it not?

One runbook for each fault that you saw. This is the one from the game day:

```md runbooks/orders-fail.md
""" + FILE("project/runbooks/orders-fail.md") + """
```

A runbook is for a known fault. If it does not help, stop, and look at the system as in [the first 30 minutes of an incident](#d73).

One decision record for each choice that somebody will ask about:

```md decisions/1-argo-asks-git.md
""" + FILE("project/decisions/1-argo-asks-git.md") + """
```

The line with the price is the important one. It shows that you saw the other way too.

What did we leave out of this project, and when do you add it?

| Part of the course | Add it when |
|---|---|
| [A real cloud](#d35), [accounts](#d83) | You want to show it to people outside, and you have a [limit for the bill](#d13) |
| [Java and Gradle](#d28) | Your app is in Java |
| [Ansible](#d36) | You have servers with no cluster |
| [Release to a few](#d76), [load test](#d77) | You have visitors who can lose something |
| [Change a database](#d75) | Your app has tables |
| [Service mesh](#d60) | Many services call each other |
| [AI app](#d72), [help at night](#d70) | You have the numbers to test its answers |

What can you do after this course? You can bring a change to users, prove each stage, find a fault and take it back, on a small system. What can you not do yet? You did not work with many users, with a large bill, with old systems, or with a team on call. No project on a laptop shows this, so do not say it in an interview. Say what you built, what broke, and what you changed after it.

One good next step: give the folder to one person, and say nothing. Each question of this person is a line that is missing in your `README.md`."""


def step(title, minutes, steps, expect, src, dir=None, branch=""):
    c = {"lang": "bash", "title": "Terminal", "src": src}
    if dir: c["terminal"] = {"dir": dir, "branch": branch}
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": c}


T1 = step("Break the smallest joint", 3,
    ["Open Docker Desktop. Run the first two lines of the box. They get a small image, and give it a second name.",
     "Run the next line. The image starts, and its container prints two words.",
     "Run the next line. It asks for the same image with a `v` in the name. Read the error.",
     "Run the last line. It takes the second name away."],
    "First `it starts`, then `No such image: joint:v1.0`. Both sides are right alone, and only the name is different.",
    "docker pull -q nginx:1.28\ndocker tag nginx:1.28 joint:1.0\ndocker run --rm --pull never joint:1.0 echo it starts\ndocker run --rm --pull never joint:v1.0 echo it starts\ndocker rmi joint:1.0", "~")
T2 = step("Run fourteen checks on nothing", 6,
    ["You need Docker Desktop with 8 GB of memory and about 8 GB of free disk, and these tools: `brew install kind kubectl helm cosign uv jq`. Terraform is the one from [your first Terraform](#d31).",
     "Go to the folder `~/code/devops-from-zero/labs/bookshop-final` in the terminal, and run the box. It copies the project into your home folder and starts all checks. This takes less than a minute.",
     "Read the reason in each line. Which one do you understand already, and which one is new?"],
    "`0 pass, 14 fail`. No line says pass, so each check can say fail.",
    "cp -R project ~/bookshop-final\ncd ~/bookshop-final\n./check.sh", "bookshop-final")
T3 = step("Make the group build green", 8,
    ["Run the first two lines of the box in the folder of the lab. They start the Git server and the registry.",
     "Run the next six lines. They go into your project, and make the first commit and the first push.",
     "Run the next two lines. The first one starts the runner. The second one waits until the pipeline is ready, and gets its commit.",
     "Run the last two lines. Read what the runner did, and check the group."],
    "`3 pass, 0 fail`. The log of the runner has a line with `GREEN`.",
    "cd ~/code/devops-from-zero/labs/bookshop-final\n./start.sh\ncd ~/bookshop-final\ngit init -b main\ngit add .\ngit commit -qm \"The Bookshop and 14 checks\"\ngit remote add origin http://localhost:8069/bookshop.git\ngit push -qu origin main\n./pipeline/start.sh\n./wait.sh\ncat .runner/log\n./check.sh build", "bookshop-final")
T4 = step("Run it, then watch it", 15,
    ["Run the first two lines of the box in the folder of the lab. They make the cluster with Argo CD, in two minutes or more. Two lines with `WARNING` are normal here.",
     "Run the next six lines. Terraform makes the two servers beside the cluster, and its lock file goes into Git.",
     "Run the next three lines. Argo CD brings the shop, and the script checks the group run.",
     "Run the next three lines. Argo CD brings the tools for the group watch. The minute of `sleep` gives them time to collect some numbers.",
     "Run the last line. Then open `http://localhost:8068` and `http://localhost:3068/d/bookshop` in your browser."],
    "First `3 pass, 0 fail` for the group run, and at the end `5 pass, 0 fail` for the group watch. If a line of watch still says fail, wait one minute and run the last line again.",
    "cd ~/code/devops-from-zero/labs/bookshop-final\n./groups/run.sh\ncd ~/bookshop-final\nterraform -chdir=infra init\nterraform -chdir=infra apply -auto-approve\ngit add infra\ngit commit -qm \"The lock file of Terraform\"\ngit push -q\nkubectl apply -f apps/shop.yaml\n./wait.sh\n./check.sh run\nkubectl apply -f apps/watch.yaml\n./wait.sh\nsleep 60\n./check.sh watch")
T5 = step("Protect it, and break a joint", 12,
    ["Run the first four lines of the box. They make a key pair, install Kyverno, and make the first backup.",
     "Run the next six lines. The pipeline signs the image now. Then Argo CD brings the rules.",
     "Run the next line. All fourteen stages are green.",
     "Run the next seven lines. They give Redis a limit for its memory. Read the message at the end.",
     "Run the last five lines. They add the label, and check again."],
    "First `14 pass, 0 fail`. Then stage 06 says fail, and the message ends with `Write the label \"team\" into the part that makes the Pods.` At the end, the group run is green again.",
    "cd ~/code/devops-from-zero/labs/bookshop-final\n./groups/protect.sh\ncd ~/bookshop-final\n./backup.sh\ngit add .\ngit commit -qm \"Sign each image, and two rules\"\ngit push -q\n./wait.sh\nkubectl apply -f apps/rules.yaml\n./wait.sh\n./check.sh\ncp steps/redis-limit.yaml deploy/shop/redis.yaml\ngit commit -qam \"A memory limit for Redis\"\ngit push -q\n./now.sh\nsleep 30\n./check.sh run\n./why.sh\ncp steps/redis-team.yaml deploy/shop/redis.yaml\ngit commit -qam \"Redis belongs to a team\"\ngit push -q\n./wait.sh\n./check.sh run")
T6 = step("Bring one change to a visitor", 8,
    ["Open `shop/app.py` in your editor. Write a new greeting into the line that begins with `GREETING`, and save the file. The name `Bookshop` must stay in it, because the test asks for it.",
     "Guess the time until a visitor can read it. Write it down.",
     "Run the first four lines of the box. The last one asks the front page again and again, and stops at the new text.",
     "Run the next two lines. The second one shows two commits: yours, and the one of the pipeline.",
     "Open `http://localhost:3068/d/bookshop`. The first graph has a line for each version."],
    "A line such as `after " + str(V["WAYEX"]) + " s:` with your greeting, and `0 with no answer`. Your time is different, because you push at another moment.",
    "git --no-pager diff\ngit commit -qam \"A new greeting\"\ngit push -q\npython3 way.py\ngit pull -q\ngit --no-pager log --oneline -2")
T7 = step("Hold your own game day", 15,
    ["Write one sentence: what do you expect when Redis stops? Then run the first four lines of the box. They stop Redis by hand and check the store again.",
     "Run the next six lines. They bring the same fault through Git, and wait for two minutes. Read the messages of the phone.",
     "Run the next line, and find the check that is green and blind.",
     "Run the next two lines. They bring the better check of stage five, and it says fail.",
     "Run the next six lines. They take the fault back, and wait for two minutes.",
     "Run the last five lines. They keep the better check in Git, and run all checks."],
    "By hand, Redis is back in less than 20 seconds (in our runs, 2 and 11), and the phone is silent. Through Git, the phone says `RINGS OrdersFail`. After the repair it says `OVER`, and the last line is `14 pass, 0 fail`.",
    "kubectl -n shop scale deployment/redis --replicas=0\nsleep 20\nkubectl -n shop get deployment redis\nkubectl -n watch logs deployment/phone\ncp steps/redis-zero.yaml deploy/shop/redis.yaml\ngit commit -qam \"Save memory\"\ngit push -q\n./wait.sh\nsleep 120\nkubectl -n watch logs deployment/phone\n./check.sh\ncp steps/05-run-cluster.sh checks/\n./check.sh run\ngit checkout checks\ngit revert --no-edit HEAD\ngit push -q\n./wait.sh\nsleep 120\nkubectl -n watch logs deployment/phone\ncp steps/05-run-cluster.sh checks/\ngit commit -qam \"The check buys a book\"\ngit push -q\n./wait.sh\n./check.sh")
T8 = step("Be the stranger", 6,
    ["Run the box. It gets your project from the Git server into an empty folder, as another person does.",
     "Read only what you see there. Do you know how to start it, and how to see that it is well?",
     "Write down each question that you had. Then write its answer into `README.md` of your project."],
    "The list of folders and the first page. You do not see your key, the backup or the state of Terraform, because `.gitignore` keeps them out.",
    "git clone -q http://localhost:8069/bookshop.git ~/bookshop-stranger\nls ~/bookshop-stranger\ncat ~/bookshop-stranger/README.md\nrm -rf ~/bookshop-stranger")

FILM = "The film and the lesson diagram show this picture already. "
SECTIONS = [
    {"h": "Small tests are not a system", "steps": [1, 5], "still": "3.96", "body": S1, "try": T1, "no_figure": FILM + "The joints are a table.",
     "q": "Felix did each practice, and all were green. Why does he have nothing to show?", "next": "How do you cut the full way into pieces that you can prove?",
     "refs": [{"title": "Martin Fowler: integration test", "url": "https://martinfowler.com/bliki/IntegrationTest.html", "kind": "read"}]},
    {"h": "Stages and their checks", "steps": [6, 9], "still": "9.96", "body": S2, "try": T2, "no_figure": "The rules of a check are a table, and the film shows the way with its cuts.",
     "q": "How do you cut the full way into pieces that you can prove?", "next": "Which stages turn a change into a package?",
     "refs": [{"title": "curl: the option --fail and the exit codes", "url": "https://curl.se/docs/manpage.html", "kind": "docs"}]},
    {"h": "Build: the change becomes a package", "steps": [10, 11], "still": "11.96", "body": S3, "try": T3, "no_figure": "The stages and the stand-ins are two tables.",
     "q": "Which stages turn a change into a package?", "next": "Where does the package run, and how do you see it from outside?",
     "refs": [{"title": "GitHub: an example workflow", "url": "https://docs.github.com/en/actions/tutorials/create-an-example-workflow", "kind": "docs"}]},
    {"h": "Run it and watch it", "steps": [12, 14], "still": "12.96", "body": S4, "try": T4, "no_figure": FILM + "The stages are two tables.",
     "q": "Where does the package run, and how do you see it from outside?", "next": "What if something is lost, or somebody makes a mistake?",
     "refs": [{"title": "Argo CD: the small installation (core)", "url": A + "operator-manual/core/", "kind": "docs"}]},
    {"h": "Protect it, and find a joint", "steps": [15, 17], "still": "17.96", "body": S5, "try": T5, "no_figure": FILM + "The message of the rule is text to read.",
     "q": "What if something is lost, or somebody makes a mistake?", "next": "Does one small change go the full way now?",
     "refs": [{"title": "Kyverno: validating policy", "url": "https://kyverno.io/docs/policy-types/validating-policy/", "kind": "docs"}]},
    {"h": "One change, the full way", "steps": [18, 20], "still": "19.96", "body": S6, "figure": F6, "try": T6,
     "q": "Does one small change go the full way now?", "next": "All is green and calm. Does the bell ring when it must?",
     "refs": [{"title": "Argo CD: how often it checks Git", "url": A + "faq/#how-often-does-argo-cd-check-for-changes-to-my-git-or-helm-repository", "kind": "docs"}]},
    {"h": "Break it on purpose", "steps": [21, 26], "still": "24.96", "body": S7, "try": T7, "no_figure": FILM + "The two tries are a table with four questions.",
     "q": "All is green and calm. Does the bell ring when it must?", "next": "How does another person understand all this without you?",
     "refs": [{"title": "Google SRE workbook: practice for incidents", "url": "https://sre.google/workbook/incident-response/", "kind": "read"}]},
    {"h": "Show it, and what comes after", "steps": [27, 32], "still": "28.96", "body": S8, "try": T8, "no_figure": "The texts are files to read, and what stays out is a table.",
     "q": "How does another person understand all this without you?", "next": "This is the end of the course, and the first day of your own project. Which app do you choose?",
     "refs": [{"title": "Architecture decision records", "url": "https://adr.github.io/", "kind": "read"}]},
]

L = {
    "id": "d68", "format": 2, "title": "Your own final project", "minutes": 90, "film": "d68-concept",
    "terminal": {"dir": "bookshop-final", "branch": "main"},
    "lead": "Felix knows the tools of this course, but he has only small tests to show. Now he builds one system, and one new greeting goes from his laptop to a visitor.",
    "goal": "By the end, you can cut a system into stages, prove each one with a check, and break it on purpose.",
    "before": [
        {"id": "d47", "idea": "Argo CD keeps the cluster equal to Git. A change by hand goes away, and a repair goes into Git."},
        {"id": "d52", "idea": "Prometheus checks a rule, and Alertmanager sends the alarm to a person."},
        {"id": "d07", "idea": "A command ends with a number. Zero is good, and each other number is an error."}],
    "warmup": {
        "q": "Your new check says pass. Nothing of your system runs yet. What do you know?",
        "options": ["The system is ready", "The check looks at the wrong thing", "The check is quick", "The system needs no check"],
        "answer": 1,
        "why": "A check must be able to say fail. If it is green when nothing runs, it does not look at the system. The part \"Stages and their checks\" shows how to test a check."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares the project with the first chair of a young carpenter. No tool in it is new. The chair shows that all joints hold, and a heavy person can sit on it. This picture stops at one place: a chair is ready one time. A system changes each week, so its checks must run again and again.",
    "in_your_world": "At work, a new service often begins with a list like this one: which stages must be green before the first customer comes? Ask for this list in your first week. If there is no list, write the first three checks yourself. And when a team says \"it works\", ask which command says so.",
    "mistake": "The usual mistake is to build many half stages, and to test the full way only at the end. Then ten things are wrong at the same time, and nobody can say which one. Bring one very small change the full way first, with five stages. Then add one stage, and run all checks again.",
    "compare": {
        "title": "Three things that you can show",
        "head": ["Question", "A list of tools", "Many small tests", "One final project"],
        "rows": [["What does it prove?", "You heard the names", "Each part works alone", "The parts work together"],
                 ["Can somebody test it?", "No", "Each one alone", "Yes, with one command"],
                 ["What can you tell about it?", "Little", "How a tool begins", "What broke, and what you changed"],
                 ["Its price", "Nothing", "Some hours", "Some weeks in the evening"]],
        "note": "The small tests are not lost. They are the practice for the project."},
    "worked": {
        "title": "The check that is green when nothing answers",
        "steps": [
            {"say": "Felix wants to know that his helper `reader` cannot delete a Pod. His first check asks the cluster, and says pass when the answer is not yes.",
             "code": "#!/bin/bash\nif kubectl auth can-i delete pods -n shop \\\n    --as system:serviceaccount:shop:reader 2> /dev/null; then\n  echo FAIL\nelse\n  echo PASS\nfi", "lang": "bash"},
            {"say": "He starts it before he makes the cluster. This is his rule for each new check.", "code": T["W1"], "lang": "text"},
            {"say": "Pass, and no cluster is there. So the check does not know what it says. He looks at the real answer, without the part `2> /dev/null` that throws the error away.", "code": T["W2"], "lang": "text"},
            {"say": "So the command got no answer, and his script takes each failure as a no. The better check asks two questions. Can the reader look? This must be yes, so the cluster must answer. Can the reader delete? This must be the word no.",
             "code": "#!/bin/bash\nme=system:serviceaccount:shop:reader\nlook=$(kubectl auth can-i list pods -n shop --as $me 2> /dev/null)\ndel=$(kubectl auth can-i delete pods -n shop --as $me 2> /dev/null)\nif [ \"$look\" = yes ] && [ \"$del\" = no ]; then\n  echo PASS\nelse\n  echo FAIL\nfi", "lang": "bash"},
            {"say": "Without a cluster, it now says fail. The rule: a check for \"this is not possible\" needs a second question whose answer is yes. Without it, a dead system looks safe.", "code": T["W3"], "lang": "text"}]},
    "lab": {
        "title": "Write stage fifteen", "minutes": 20,
        "files": ["labs/bookshop-final/task/15-protect-limits.sh"],
        "run": "./check.sh protect",
        "steps": ["Write a new check, `checks/15-protect-limits.sh`. It asks: does each part of the shop have a limit for its memory?",
                  "Begin the file with `. checks/lib.sh`, and use `k` for `kubectl`. Make it a program with `chmod +x`, and run it. It must say fail one time, with the name of a part.",
                  "Give this part a limit of `50Mi`, through Git. Then run the check again.",
                  "Compare your check with the file `task/15-protect-limits.sh` of the lab.",
                  "Clean up: `~/code/devops-from-zero/labs/bookshop-final/stop.sh`, then `rm -rf ~/bookshop-final ~/final-keys`."],
        "hints": ["`k -n shop get deployments -o json` gives all parts. The limit is in `.spec.template.spec.containers[].resources.limits.memory`.",
                  "The part with no limit is in `deploy/shop/visitors.yaml`. `bookshop.yaml` shows how a limit is written.",
                  "What does your check say when the cluster does not answer? Test it with a wrong name for the cluster in `checks/lib.sh`, and then set the name back."],
        "done_when": "`./check.sh protect` says `4 pass, 0 fail`, and your check said fail before that."},
    "drill": {
        "title": "Write one honest check with no help", "minutes": 4,
        "prompt": "Close this page. Write a check for this sentence: \"The shop has at least one paid order.\" The address `http://localhost:8068/orders` gives a number. No answer is a fail, and zero is a fail. Then compare your text with the answer.",
        "answer": {"lang": "bash", "src": "#!/bin/bash\nn=$(curl -fs --max-time 10 http://localhost:8068/orders)\nif [ \"${n:-0}\" -gt 0 ]; then\n  echo \"PASS: $n orders\"\nelse\n  echo \"FAIL: no paid order, or no answer\"\n  exit 1\nfi"}},
    "recap": ["A small test proves one part. Only a run of all parts proves the joints.",
              "Cut the way where one part gives a result to the next one. Each piece is a stage.",
              "An acceptance check is a command that says pass or fail. It must say fail one time before you believe its pass.",
              "Run the full list after each change. The fault is often in an old stage.",
              "On a game day, you break one part on purpose, and compare with what you wrote down before.",
              "A runbook keeps the way out of a known fault. A decision record keeps the reason and its price."],
    "quiz": [
        {"q": "A new rule for the cluster is active. All parts run. The next change of an old part is refused. Where is the fault?",
         "options": ["In the rule", "At the joint between the old part and the rule", "In the pipeline", "In Git"],
         "answer": 1, "why": "Both are right alone. The old part does not have what the new rule asks for, and this shows only when the part changes."},
        {"q": "Redis stops, and no visitor can buy. Your check of the front page says pass. What do you do?",
         "options": ["Change the check, so that it buys a book", "Take the check away", "Make the front page need Redis", "Nothing, because the check is green"],
         "answer": 0, "why": "The check is true, but it looks at a part that nobody misses now. A good check does what the visitor wants to do. If the front page also needs Redis, one fault closes more pages than before."},
        {"q": "On your game day, you stop a part by hand. It comes back after eleven seconds, and no alarm rings. You expected an alarm. What is the result?",
         "options": ["The game day failed", "The alarm is broken", "You must turn off Argo CD", "You learned something, and the bell is still not tested"],
         "answer": 3, "why": "The difference to your expectation is the result. The fault was too short for the alarm, so you still do not know if the bell works. Choose a second fault that stays."},
        {"q": "Why does a decision record have a line for the price?",
         "options": ["For the bill of the cloud", "It shows what you gave up, so you can see when to decide again", "To compare tools of two companies", "Because a table needs it"],
         "answer": 1, "why": "Each choice has a bad side. If you know it, you see the day when it becomes too large."},
        {"q": "Argo CD says `Synced` and `Healthy`, and all orders fail. How can this be?", "from": "d47",
         "options": ["Argo CD is too slow", "Somebody changed the cluster by hand", "The plan in Git is wrong", "The web page of Argo CD is off"],
         "answer": 2, "why": "Synced says only that the cluster is equal to Git. If Git says zero copies of Redis, zero copies are right for Argo CD."}],
    "terms": [
        {"term": "Final project", "plain": "One system that uses many parts together, so that one change goes from you to the users."},
        {"term": "Joint", "plain": "The place where one part gives something to the next one. A word of this lesson. In books you find integration."},
        {"term": "Stage", "plain": "One piece of the way, with a result that you can look at."},
        {"term": "Acceptance check", "plain": "A command that says pass or fail for one stage. With a pass, you accept the stage as ready."},
        {"term": "Game day", "plain": "A planned time in which you break one part of your own system on purpose, and compare with what you expected."},
        {"term": "Runbook", "plain": "A short page for one known fault: how you see it, what you check, what helps, and how you know that it is over."},
        {"term": "Decision record", "plain": "A short page for one choice: what, why, its price, and when to look at it again. Also called ADR, architecture decision record."}],
    "commands": [
        {"cmd": "./check.sh", "what": "Run all checks of the project, and count pass and fail."},
        {"cmd": "./check.sh run", "what": "Run the checks of one group: `build`, `run`, `watch` or `protect`."},
        {"cmd": "./wait.sh", "what": "Wait until the pipeline and Argo CD have your last push."},
        {"cmd": "./now.sh", "what": "Ask Argo CD to read Git now."},
        {"cmd": "python3 way.py", "what": "Directly after a push: show when the front page has a new text."},
        {"cmd": "./why.sh", "what": "Show why Argo CD cannot bring a change into the cluster."},
        {"cmd": "./backup.sh", "what": "Bring a copy of the orders out of the cluster."}],
    "explain_back": {
        "prompt": "A friend says: \"I did 40 tutorials, and nobody gives me a job. I will do 40 more.\" What do you say? Explain it with Felix and his joints.",
        "answer": "Each tutorial shows that one tool works alone. A company wants to know if you can bring the parts together, because there are the faults. In the project of Felix, a limit for the memory was right and a rule was right, and together they stopped a change. No tutorial shows this. So stop after the next tutorial, and choose one small app. Write a check for each stage, and bring one change the full way. Then break it one time, and write down what happened. I cannot promise you a job with it. But you have an answer when they ask what you made."},
    "interview": [
        {"q": "What did you make?",
         "a": "A small bookshop with the full way from a commit to a visitor. A push starts the tests, the build and the signature, and Argo CD brings the image into the cluster. I have fourteen checks, one for each stage, and one command runs them all. I can change a line now, and we can watch it arrive. It has one server and invented visitors, so it says nothing about a large load."},
        {"q": "How do you know that your alarm works?",
         "a": "I broke a part on purpose. I set the store to zero copies with a commit, so that Argo CD did not repair it. The alarm came after about a minute of failed orders, as the rule says. On the same day I found that one of my checks was green while no visitor was able to buy. Now this check buys a book."},
        {"q": "Why does Argo CD get the changes from Git? Your pipeline can use kubectl.",
         "a": "Then the pipeline needs a key for the cluster, and a stolen pipeline can change all. With Argo CD, the key does not leave the cluster, and each state is a commit that I can take back. The price is a wait for each change. I measured it: about one to six minutes. For a small shop, this is fine. A team with many changes a day can add a webhook."},
        {"q": "What is missing in your project?",
         "a": "It has no second server, no test environment, no real users and no team on call. The orders of the last minute can be lost when the server stops hard, because Redis writes to its disk only each minute. I wrote this into a decision record, with the point at which I want a database."}],
    "deeper": {"minutes": 6, "body": """How do you make this project your own? Do not start from an empty folder, and do not only rename the Bookshop. Take the list of checks, and change it from the left to the right.

1. Choose an app with one thing that people want to do. For the shop, this is one order. For your app, it can be a booking, a vote or a short note. Stage five must do exactly this thing.
2. Take five stages first: code, pipeline, cluster, numbers and one alarm. Delete the other files in `checks/`. A check that is always red teaches you to ignore red.
3. Bring one change the full way. Only then add the next stage.
4. Choose the next stage from a question that you cannot answer. One example: "Can I get the data back?" It brings the backup.

Do you want to show it on GitHub? Then three stand-ins become the real thing: the repository, the runner and the registry. The steps in `pipeline/run.sh` stay, and only the addresses and the signature change. [Your first GitHub Actions workflow](#d24) and [Publish an image safely](#d27) show the files. Your cluster can stay on your laptop, because Argo CD asks GitHub, and GitHub never has to reach you.

Before you make a repository public, look for passwords in its full history, and not only in the files of today. [Secrets, access and policies](#d64) and [Find the hole before the release](#d84) show how.

What do you put on the first page for a person with little time? Four things: one sentence, one picture of the way, the output of `./check.sh`, and a short film of one change that arrives. The film is also your plan B, when the live change does not work in the interview.

Two words help you to search for more. Teams that break parts of a live system in a regular way call it chaos engineering. And the first thin line through all parts, with almost nothing in each one, is often called a walking skeleton."""},
    "sources": [
        {"title": "Google SRE workbook: incident response, with training for emergencies", "url": "https://sre.google/workbook/incident-response/"},
        {"title": "Architecture decision records", "url": "https://adr.github.io/"},
        {"title": "Argo CD: core installation", "url": A + "operator-manual/core/"},
        {"title": "Principles of chaos engineering", "url": "https://principlesofchaos.org/"},
        {"title": "Martin Fowler: integration test", "url": "https://martinfowler.com/bliki/IntegrationTest.html"}],
}
SECTIONS[0]["terminal"] = {"dir": "~", "branch": ""}
SECTIONS[1]["terminal"] = {"dir": "bookshop-final", "branch": ""}
try: L["stage"] = json.loads((ROOT / "content/stage/d68.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
if __name__ == "__main__":
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n in (2, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "bookshop-final"
    (ROOT / "content/lessons/d68.json").write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
    print("wrote content/lessons/d68.json")
