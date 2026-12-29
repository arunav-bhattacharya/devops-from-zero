"""Lesson d73, "The first 30 minutes of an incident", one part for each chapter of the film. Run: python3 redo/brief/gen/d73.py

The payments come from a real run (redo/brief/runs/d73/evenings.py), the outputs of the boxes from redo/brief/runs/d73/boxes.log.
The evening, the people and the chat are invented, and the page says so. The film: videos/story/d73. The text obeys ASD-STE100.
"""
import json, pathlib, re, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d73_fig import make
from d73_values import P
LAB = ROOT.parent / "labs/first-thirty"
SRE, WB, PM, WPM = "https://sre.google/sre-book/managing-incidents/", "https://sre.google/workbook/incident-response/", "https://sre.google/sre-book/postmortem-culture/", "https://sre.google/workbook/postmortem-culture/"
PD = "https://docs.pagerduty.com/ops-guides/incident-response-guide/"
HOW = "https://www.oreilly.com/radar/the-infinite-hows/"
API = "https://kubernetes.io/docs/reference/command-line-tools-reference/kube-apiserver/"
MIN = subprocess.run([sys.executable, "minutes.py", "payments-1.csv", "18:15", "18:21"], cwd=LAB, capture_output=True, text=True, check=True).stdout.rstrip()
MAY = (LAB / "may-ship.sh").read_text()

S0 = """Collect the facts before you look for a cause. A fact has a time, and somebody or something that shows it.

The evening of this lesson is an example. The shop, the people and the chat are invented. The payments are from a real run of a small shop with three copies and ten customers in each minute. In this run, the programs were normal processes on one computer, and not Pods in a cluster. Each change of the version took about five seconds, as in a small cluster.

After the evening, you have four places to look. Each one knows a different thing:

| Place | What it shows | What it does not show |
|---|---|---|
| The chat | What people thought, and when they wrote it | When they acted. Often, a change is not there at all |
| The pipeline | Which version went out, when, and who started it | A change that somebody made by hand |
| The payments, or the log of the app | When customers felt something | Who changed something |
| The people | What they did, and why | The exact time |

No place is enough alone. In the chat, Tom writes before Nina. In truth, Nina made her change first.

Kubernetes has a list too: `kubectl get events`. But the events go away after one hour, if nobody changed this setting. The next morning, they are gone. So save them during the evening.

Write all facts on one page, in the order of their times. If you do not know a time, write a question mark. A hole that you can see is better than a guess."""

S1 = """After each change, look at each minute alone, and not only at the graph.

`payments-1.csv` has one line for each payment:

```csv payments-1.csv
""" + P["CSV"] + """
```

`minutes.py` counts these lines two times: for each minute alone, and for five minutes together.

```text
$ python3 minutes.py payments-1.csv 18:15 18:21
""" + MIN + """
```

Read the line of 18:18. The first number is about this minute. The second one also has the four minutes before it, and they are bad. So it stays high.

Calculate it: """ + P["SUM"] + """

This number is an average over five minutes. It is not wrong. It answers a different question: how were the last five minutes?

| Question | Use |
|---|---|
| Is the shop good in general? Must an alarm ring? | Five minutes together, or more |
| Did my change help? | Each minute alone, or one test payment by hand |

Two changes in two minutes also hide each other. After version 2.5, nobody was able to see that version 2.3 worked. So make one change, look at it, and only then make the next one."""

S2 = """Say the word "incident" when you can answer yes to one of three questions. They come from the SRE book of Google. SRE means site reliability engineering, the work that keeps large services running.

1. Do customers feel the fault?
2. Must a second team help?
3. Is the fault still there after one hour of concentrated work?

The third question has a reason: after an hour, the first ideas are used up, and new people bring new ones.

Then say how bad it is. A level is a short word for one decision: who must come, and when?

| Level | Customers | Who comes, and why |
|---|---|---|
| 1 | They cannot do the thing that they came for | The people on call, also at night, because each minute costs orders |
| 2 | One part is broken, but another way is there | The team of this part, today, because customers feel it |
| 3 | They see nothing | Nobody at once. A ticket is enough |

Always write the level with its "because". Later, somebody can check the reason, and change the level.

If you are not sure between two levels, take the higher one. PagerDuty gives the same rule, and it also says: do not discuss the level during the incident. To send three people home is quick. To call them one hour late is not.

Many companies write SEV-1 or SEV-2. SEV is short for severity: how bad it is. The number of levels is different in each company; PagerDuty has five."""

S3 = """Give each job one name, say it aloud, and wait for a yes. "Can somebody look at the database?" gets no answer, because each person waits for another one.

| Role | Does | Does not |
|---|---|---|
| Lead | Knows the full picture, sets the level, decides the next step | Type commands, or read one log for ten minutes |
| Worker | Makes each change, one at a time | Decide alone, or answer the boss |
| Speaker | Tells customers and the boss what is known, and when more comes | Guess a cause, or promise an end |
| Writer | Writes each fact, change and decision with its time | Wait until later |

These are simple words of this lesson. In the documentation, you find other names:

| Here | Google | PagerDuty |
|---|---|---|
| Lead | Incident commander | Incident commander |
| Worker | Operations lead | Subject matter expert |
| Speaker | Communications lead | Customer liaison, internal liaison |
| Writer | No own role: the commander keeps the page | Scribe |

The page is `incident.md`. It is empty, and it waits in the repository of the team:

```md incident.md
""" + (LAB / "incident.md").read_text().rstrip() + """
```

The message of the speaker has three parts: what the customers feel, what the team does, and when the next news comes.

```md message.md
You cannot pay at the moment.
We put the last version back.
Next news at 18:30.
```

Why a time? A person who does not know it asks again. On Monday, the boss asked four times. Choose a time that you can keep, for example 20 minutes.

After five minutes, there is often nothing new to say. After an hour, people start to ask. When the time comes and nothing is new, write also this."""

S4 = """Bring customers back to a good state first. Look for the cause when nobody waits.

Four ways stop the damage without the cause. Try them from the top to the bottom:

| Way | When | Look out |
|---|---|---|
| Put the old version back | A new version came shortly before the fault | Did it change the database too? See [Change a database with no pause](#d75) |
| Switch the new part off | The part has a switch in the code | The switch must be tested before |
| Take back a setting | Somebody changed a setting | The app often reads it only at its start |
| Add copies | Too many customers, and each copy is busy | It does not help if the database is the slow part |

Save the traces before you change something, because the old containers go away with their logs:

```bash
kubectl logs deployment/bookshop --tail=200 > shop.log
kubectl get events > events.txt
```

With three copies, the first command shows the log of only one Pod. This is enough here, because all copies have the same version.

Then the worker follows three steps for each change:

1. Say it. "I put version 2.3 back now." Wait three seconds. Somebody can still say stop.
2. Do it. One change, not two.
3. Say what you see. "It is back. One test payment is good."

When is the incident over? Not after the first good payment. In this shop, the graph needs five good minutes until no bad minute is in it. Zoe waits five minutes more, because a fault that comes back needs time to show itself. Take two times the window of your own graph. A fault that comes only each half hour needs a longer wait.

`kubectl rollout undo` changes only the cluster. The file in the repository still says 2.4, and the next run of the pipeline brings it back. So the next task of the worker is to repair the file. If Argo CD runs your cluster, go back with a new commit in Git, as in [GitOps with Argo CD](#d47)."""

S5 = """Hold the review less than one week after the incident, when people still remember. Start with the timeline, and not with an opinion.

First measure three lengths:

| Length | Monday | The game |
|---|---|---|
| Until somebody saw it | 18:02 to 18:05: 3 minutes | 3 minutes |
| Until the damage stopped | 18:02 to 20:04: 122 minutes | 18:02 to 18:12: 10 minutes |
| Until the cause was repaired | 3 days | not a part of the game |

The game is no proof that roles make a team quicker: the team knew the fault. The proof is in the payments of Monday. The first rollback worked after 16 minutes, and a second change took it away.

Measure all three, because each length has its own cure. If the first one is long, you need a better alarm. If the second one is long, you need a quick way back, and roles. The third one can be long, because no customer waits for it: use the time for a good repair and a test.

Then look for causes. Test each answer that names a person: put another person in the same place, with the same information. Does the same thing happen? If yes, the cause is in the place, and not in the person.

| With blame | With no blame |
|---|---|
| Tom was careless | At 18:19, the pipeline let version 2.5 out, one minute after another change |
| Nina read the graph in a wrong way | The graph counts five minutes together, and no graph shows each minute alone |
| Why did you not ask? | What did you see at that moment? |

"No blame" does not mean "no tasks". It means that people can tell the truth. Without the honest answer of Tom, the line 18:19 stays empty, and the team repairs the wrong thing."""

S6 = """Ask "why?" until you reach a thing that the team can change. Then write a task.

```md five-whys.md
Two hours of damage.
Why? Nobody saw that 2.3 helped.
Why? After one minute, 2.5 took over.
Why? Tom did not know about 2.3.
Why? It stood nowhere.
Why? Nobody had the job to write.
```

This method is called *five whys*. It has three limits:

- Five is not a rule. Stop when you can change the thing, and not when you come to five.
- One line of questions finds one cause. Most incidents have more. So go back up, and ask for a second answer at each line.
- "Why did you" sounds like blame. John Allspaw, an engineer who wrote about incidents for many years, prefers "how": how did this look to you at that moment?

A task has four parts. If one part is missing, nobody does it, or nobody can see that it is done:

| Not a task | A task |
|---|---|
| We must be more careful | In an incident, only the worker can ship |
| The team does it | Tom |
| Soon | 14 January |
| "It is done" | In a game, Tom tries to ship, and the pipeline says STOP |

The last row is the check. The best check is one that a machine or a game can do again.

This is the work of Tom, the first step of the pipeline. It reads the page of the incident:

```bash may-ship.sh:17
""" + MAY.rstrip() + """
```

`sed -n "s/^Worker: *//p"` prints what stands behind the word `Worker:` on the page. An incident is open when the page has a lead and the line `Over:` is empty. So the empty page in the repository stops nobody.

In a real pipeline, the name comes from the pipeline itself, for example `GITHUB_ACTOR` on GitHub. If a person types the name, the person can type a wrong one.

The script guards only the pipeline. A person with rights in the cluster can still go around it with `kubectl`. So the rule "only the worker changes the system" stays a rule for people too.

Write the date of the second look into the review. On this day, open each task and do its check. A task that is not done gets a new date, for example 28 January, and a reason. Or the team removes it and says why."""

S7 = """Use as many roles as the fault needs. The page with the times is useful each time.

| Case | Roles |
|---|---|
| One person repairs a small fault in ten minutes | None. Write the times |
| Two people | One is the worker. The other one leads, speaks and writes |
| Four people or more | One role for each. All others look, and give ideas to the lead |
| Many teams, more than one hour | The lead gets a helper, and each team has one worker with its own part |

A lead gets tired. Give the role away with two sentences: "You lead now." And the answer: "Yes, I lead." Then tell all others. The SRE book asks for this clear yes, because without it two people lead, or nobody.

Train with a game, because no team learns new words on a bad night. `drill.md` has one for three or four people. It needs 45 minutes, a watch and no computer. Change the roles each time. Then more than one person can lead."""


def step(title, minutes, steps, expect, src, dir=None):
    c = {"lang": "bash", "title": "Terminal", "src": src}
    if dir: c["terminal"] = {"dir": dir, "branch": ""}
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": c}


T0 = step("What does the chat know?", 5,
    ["Open the folder `labs/first-thirty` in the terminal. Run the first line of the box, and read the 43 messages.",
     "Look for three things: who decided, who changed what, and when. Write down what you find.",
     "Run the second line. It shows the question of the boss.",
     "Run the third line. In which order did Nina and Tom make their changes? Say what the chat lets you think."],
    "The boss asks four times. No message has a decision. Tom writes `ok my repair is in` at 18:21, and Nina writes at 18:23 that the old version did not help. So the chat lets you think that Tom was first. The next part shows the opposite.",
    "cat chat.txt\ngrep \"how long\" chat.txt\ngrep -E \"^18:2[0-9] (Nina|Tom)\" chat.txt")
T1 = step("Find the good minute", 5,
    ["Run the first line of the box. Look for the minute that is different from the others.",
     "Run the second line. `cut` keeps the version and the result, and `uniq -c` counts equal lines that follow each other.",
     "Read the result from the top to the bottom: it is the evening in " + P["UNIQN"] + " lines.",
     "Run the last line for the evening with roles. How many times does the version change there?"],
    P["T1"],
    "python3 minutes.py payments-1.csv 18:15 18:21\ntail -n +2 payments-1.csv | cut -d, -f2,3 | uniq -c\ntail -n +2 payments-2.csv | cut -d, -f2,3 | uniq -c")
T2 = step("Six faults, three levels", 5,
    ["Run the first line of the box. It shows six faults.",
     "Write a level and a \"because\" for each one on paper. Use the table above.",
     "Run the second line, and compare. The reason is more important than the number."],
    "Two faults have level 1, two have level 2 and two have level 3. E is the difficult one: nobody feels it yet, but in 40 minutes nobody can pay.",
    "cat faults.txt\ncat faults-answers.txt")
T3 = step("Two jobs with words", 5,
    ["Take a watch. Write your full address on paper, and measure the seconds.",
     "Do it again, and count aloud from 30 down in steps of three at the same time. Measure again, and look at the numbers that you forgot.",
     "Run the box. It shows the page of the team in the game, eleven minutes after the start.",
     "Cover the lines under `## Times`. Which three questions can a new person answer from the top of the page alone?"],
    "The second try is slower for most people, or the counting stops. The page answers who leads, how bad it is, and what happens now.",
    "cat game.md")
T4 = step("Monday in a cluster", 10,
    ["This box needs Docker, kind and kubectl. Without them, read it and go on: the next parts do not need it.",
     "Run the box. It makes three versions of the shop and a cluster, and then it plays the evening in about three minutes. The practice customers pay all the time.",
     "After each change, the box shows the last payments. Say which version answered.",
     "Look at the list of the versions near the end. Then read why the same command works a second time."],
    P["T4"], P["BOX4"])
T5 = step("Four sentences with blame", 6,
    ["Run the first line of the box. It shows four sentences.",
     "Write each one again. Say what happened, and what the work around the person did or did not show. Use no name.",
     "Run the second line, and compare."],
    "Each good answer has a fact that somebody can check, and a thing that the team can change. None of them says that a person must be better.",
    "cat blame.txt\ncat blame-answers.txt")
T6 = step("Do the check of a task", 4,
    ["Run the first line of the box: Tom tries to ship during the incident. `echo $?` prints the exit code.",
     "Run the next line: Nina is the worker.",
     "The next two lines end the incident on a copy of the page. Then Tom tries again.",
     "The last line removes the copy."],
    P["T6"],
    "./may-ship.sh Tom game.md; echo $?\n./may-ship.sh Nina game.md; echo $?\nsed 's/^Over:/Over: 18:22/' game.md > over.md\n./may-ship.sh Tom over.md; echo $?\nrm over.md")
T7 = step("Prepare the game", 4,
    ["Run the box, and read the seven points.",
     "Ask two or three colleagues for 45 minutes this month. Choose who is the reader.",
     "After the game, put the page of the game into the repository. It is your first example."],
    "A page with seven points and a table of five answers. Only the reader sees it before the game.",
    "cat drill.md")

FILM = "The film and the lesson diagram show this picture already. "
doc = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Twelve people in one call", "steps": [1, 4], "still": "4.96", "body": S0, "try": T0, "no_figure": "Four places with the same two questions are a table.",
     "q": "What does a team know the next morning?", "next": "The same command failed one time and worked one time. Why?",
     "refs": [doc("Kubernetes: --event-ttl, one hour", API)]},
    {"h": "The hidden good minute", "steps": [5, 7], "still": "7.96", "body": S1, "try": T1, "figure": make(),
     "q": "The same command failed one time and worked one time. Why?", "next": "When does a team need a fixed way of work?",
     "refs": [doc("SRE workbook: Incident response", WB)]},
    {"h": "Is it an incident, and how bad?", "steps": [8, 11], "still": "11.96", "body": S2, "try": T2, "no_figure": "Three levels with the same two questions are a table.",
     "q": "When does a team need a fixed way of work?", "next": "Who does what, and why not one person for all?",
     "refs": [doc("SRE book: Managing incidents", SRE), doc("PagerDuty: Severity levels", PD + "severity-levels")]},
    {"h": "Four roles", "steps": [12, 17], "still": "17.96", "body": S3, "try": T3, "no_figure": FILM + "The part adds the names of other companies as a table.",
     "q": "Who does what, and why not one person for all?", "next": "What does the lead decide first?",
     "refs": [doc("PagerDuty: Different roles", PD + "different-roles"), doc("SRE book: Managing incidents", SRE)]},
    {"h": "Stop the damage first", "steps": [18, 22], "still": "20.96", "body": S4, "try": T4, "no_figure": "Four ways with the same two questions are a table.",
     "q": "What does the lead decide first?", "next": "The shop works. What does the team learn from the evening?",
     "refs": [doc("SRE workbook: Incident response", WB)]},
    {"h": "A review with no blame", "steps": [23, 25], "still": "23.96", "body": S5, "try": T5, "no_figure": FILM + "The three lengths with their times are a table.",
     "q": "The shop works. What does the team learn from the evening?", "next": "How does a cause become work that somebody does?",
     "refs": [doc("SRE book: Postmortem culture", PM), doc("SRE workbook: Postmortem culture", WPM)]},
    {"h": "From why to a task", "steps": [26, 29], "still": "28.96", "body": S6, "try": T6, "no_figure": "The way of the questions is a list, and the tasks are a table.",
     "q": "How does a cause become work that somebody does?", "next": "Do you need all this for a small fault?",
     "refs": [doc("SRE workbook: Postmortem culture", WPM), doc("John Allspaw: The infinite hows", HOW)]},
    {"h": "When less is enough", "steps": [30, 32], "still": "32.96", "body": S7, "try": T7, "no_figure": "Four cases with one answer each are a table.",
     "q": "Do you need all this for a small fault?",
     "next": "Only the worker changes the system. But how does a system know who may do what? The lesson [Rights in the cloud](#d81) builds this up.",
     "refs": [doc("SRE book: Managing incidents", SRE)]},
]

L = {
    "id": "d73", "format": 2, "title": "The first 30 minutes of an incident", "minutes": 75, "film": "d73-concept", "terminal": {"dir": "first-thirty", "branch": ""},
    "lead": "A new version breaks the payments of a bookshop. Nina repairs it, and one minute later Tom takes her repair away with his own. Nobody sees it. So twelve people look in the wrong place for two hours.",
    "goal": "By the end, you can lead the first thirty minutes of an incident with four roles. You can stop the damage before you look for the cause. You can also write a review with no blame, and tasks that somebody does.",
    "before": [
        {"id": "d40", "idea": "One command, kubectl rollout undo, puts the old version of an app back."},
        {"id": "d46", "idea": "Read the state and the log first, and change one thing at a time."},
        {"id": "d49", "idea": "An alarm wakes a person when customers feel a fault."}],
    "warmup": {
        "q": "The shop is broken. You put the old version back. Two minutes later, a graph of the last five minutes still says that 80 percent of the payments fail. What do you do first?",
        "options": ["Bring in the next repair, because this one did not help", "Restart the database", "Look at the payments of the last minute alone, and ask if somebody else changed something", "Go back one more version"],
        "answer": 2,
        "why": "The graph still counts minutes from before your change. So it cannot say yet if you helped. The last minute alone can say it. A second change now hides the result of the first one."},
    "sections": SECTIONS,
    "analogy_part": 3,
    "analogy": "The film compares the team with a fire brigade. One person leads and holds no hose. One team works at the fire. One person talks to the neighbors, and one writes the times on a board. The picture stops at one place: a brigade trains often, and each jacket shows the role. In your team, somebody must say the roles aloud each time.",
    "in_your_world": "You meet this in the chat channel of your team, when five people write \"I look at it\" and nobody writes what they changed. You meet it on the status page of a cloud provider: \"We found the problem. Next update at 14:30.\" And you meet it in tools such as PagerDuty, where an incident has a priority and people with roles.",
    "mistake": "The usual mistake is that the best engineer leads. This person knows the system best, so after two minutes, this person reads a log and no longer sees the rest. Let the best engineer be the worker. The lead needs calm questions, and not the deepest knowledge.",
    "compare": {
        "title": "The incident and the review",
        "head": ["Question", "In the incident", "In the review"],
        "rows": [["What is the aim?", "Customers can work again", "The same evening does not come again"],
                 ["Which question?", "What changed last?", "Why was this possible, and why so long?"],
                 ["Who decides?", "One person, the lead", "The team together"],
                 ["How quick?", "Minutes", "One hour, in the same week"],
                 ["What stays?", "The page with the times", "Tasks with a name, a date and a check"]],
        "note": "Do not mix the two. \"Why did you do this?\" costs minutes in the incident, and \"quick, next change\" costs the lesson in the review."},
    "worked": {
        "title": "From five lines to a decision",
        "steps": [
            {"say": "A different day. You lead, and the writer has these five lines.",
             "code": "10:00 a new version of the search\n10:04 alarm: the search is slow\n10:06 Max: a larger database\n10:07 Emma puts the search back\n10:09 the search is quick again", "lang": "text"},
            {"say": "First the level. The search is slow, but customers can still buy. So it is level 2, because another way is there."},
            {"say": "Then the lengths. Seen after 4 minutes: 10:00 to 10:04. The damage stopped after 9 minutes: 10:00 to 10:09."},
            {"say": "What helped? Two changes came in two minutes: 10:06 and 10:07. So nobody can say it. \"Emma did\" is only probable."},
            {"say": "You need a test in a quiet moment: take back the size of the database, wait ten minutes, and look at each minute alone."},
            {"say": "The task blames no person, because each of the two had a good idea.",
             "code": "Task: In an incident, one worker makes all changes\nName: Emma\nBy: 20 January\nCheck: a game with two repairs at one time", "lang": "text"}]},
    "lab": {
        "title": "Fill the page of Monday", "minutes": 30,
        "files": ["labs/first-thirty/chat.txt", "labs/first-thirty/payments-1.csv", "labs/first-thirty/incident.md", "labs/first-thirty/review-empty.md"],
        "run": "cp incident.md monday.md",
        "steps": ["Open `labs/first-thirty`, and run the command above. Open `monday.md` in your editor.",
                  "Read `chat.txt`, and write each change and each important fact under `## Times`. For some changes, the chat has no true time. Find their minutes in `payments-1.csv` with the commands of \"Find the good minute\".",
                  "Fill the upper lines: the level with its because, and who had which role. \"Nobody\" is a correct answer.",
                  "Calculate two lengths: until somebody saw the fault, and until the damage stopped. The payments stop at 18:30, so take the end from the chat.",
                  "Copy `review-empty.md` to `my-review.md`, and write two causes and two tasks. Each task has a name, a date and a check."],
        "hints": ["Four people changed something on Monday, and one of the changes is about the office and not about the shop.",
                  "The minute of version 2.3 is in the second column of the payments. Look where the version changes.",
                  "One line of the chat has the cause of the fault, and nobody answered it. It is from 18:50."],
        "done_when": "Your page has a line for 18:18 and one for 18:19, and the two lengths are 3 and 122 minutes. Compare it with `monday-answer.md`, and your review with `review.md`. Your causes can be different. Each one is good if the team can change it. At the end, delete `monday.md` and `my-review.md`."},
    "drill": {
        "title": "One average on paper", "minutes": 5,
        "prompt": "Close this page. In each minute, ten customers pay. From 09:00 to 09:04, all payments fail: these are five minutes. At 09:05, somebody puts the old version back, and all payments are good from this minute on. What does a graph of the last five minutes show at the end of 09:05, of 09:07 and of 09:09? After which minute is it safe to say that the change helped, if you look at each minute alone?",
        "answer": {"lang": "md", "src": "1. End of 09:05: the five minutes are 09:01 to 09:05. Four are bad: 40 of 50, so 80 percent.\n2. End of 09:07: 09:03 to 09:07. Two are bad: 20 of 50, so 40 percent.\n3. End of 09:09: 09:05 to 09:09. None is bad: 0 percent.\n4. Each minute alone: 09:05 shows 0 of 10 already. One minute is a good sign.\n   Wait for more of them, because a fault can come back."}},
    "recap": ["Say the word incident early. One yes is enough: customers feel it, a second team must help, or it is open for an hour.",
              "One person leads, one changes the system, one speaks and one writes. Each role has a name and an answer.",
              "Say each change before you do it. Do one at a time, and then say what you see.",
              "Stop the damage first. For this, you need the last good state, and not the cause.",
              "An average of five minutes hides one good minute. After a change, look at each minute alone.",
              "If another person makes the same mistake, the person is not the cause. A task has a name, a date and a check."],
    "quiz": [
        {"q": "You lead an incident. You know the payment service better than all others, and the worker is slow. What do you do?",
         "options": ["You take over the keyboard for five minutes", "You give the lead to another person by name, and then you work", "You do both, because you are quick", "You ask a second person to make changes too"], "answer": 1,
         "why": "You can change your role, but you cannot have both. When you type, nobody sees the full picture. First another person must say yes to the lead."},
        {"q": "A colleague writes: \"I have a repair for the cause, it needs five minutes. The rollback needs one.\" Customers cannot buy. What comes first?",
         "options": ["The repair, because then the fault is gone", "Both at the same time, because the quicker one wins", "The rollback. The repair waits on the page", "Nothing, until the cause is proved"], "answer": 2,
         "why": "The rollback stops the damage and goes to a state that worked before. A new repair in a hurry can have a fault of its own. And with both at one time, nobody knows which one helped."},
        {"q": "Which sentence belongs in a review with no blame?",
         "options": ["Olivia forgot to test the file", "The pipeline accepts a file with an empty address", "The team must work with more care", "It was a human error"], "answer": 1,
         "why": "It names a thing that somebody can change and check. The three others name a person, or a wish. With them, the next person can make the same mistake."},
        {"q": "The review of last month has the task: \"Better alarms. Platform team. Soon.\" What is missing?",
         "options": ["One name, a date and a check", "Only a higher level", "A longer text", "The name of the guilty person"], "answer": 0,
         "why": "In a team, each one thinks that another one does it. \"Soon\" never ends, and \"better\" cannot be checked. Write one name, one day, and for example: \"An alarm comes two minutes after the payments fail.\""},
        {"q": "Nina runs `kubectl rollout undo`, and the shop works again. The next day, the pipeline applies the file from the repository, with no change in it. What happens?", "from": "d40",
         "options": ["Nothing, because the undo also changed the file", "The bad version comes back, because the file still names it", "The command stops with an error", "Kubernetes asks which version is right"], "answer": 1,
         "why": "The undo changes only the cluster. The file in the repository still has the bad version. So after an undo, the worker also repairs the file."}],
    "terms": [
        {"term": "Incident", "plain": "A fault that customers feel, that needs a second team, or that is still open after an hour. It goes before all other work."},
        {"term": "Lead", "plain": "The person who knows the full picture and decides the next step. The lead repairs nothing."},
        {"term": "Worker", "plain": "The only person who changes the system during an incident."},
        {"term": "Speaker", "plain": "The person who tells customers and the boss what is known, and when the next news comes."},
        {"term": "Writer", "plain": "The person who writes each fact, change and decision with its time."},
        {"term": "Timeline", "plain": "The facts, changes and decisions of an incident in the order of their times."},
        {"term": "Average", "plain": "One number for many values. A graph of five minutes shows such a number, and it can hide one good or bad minute."},
        {"term": "Review with no blame", "plain": "A talk after the incident. It looks for causes that the team can change, and not for a guilty person. Its usual name is blameless postmortem."}],
    "commands": [
        {"cmd": "cp incident.md monday.md", "what": "Start a new page for an incident."},
        {"cmd": "python3 minutes.py payments-1.csv 18:15 18:21", "what": "Count the failed payments of each minute, and of five minutes together."},
        {"cmd": "kubectl rollout undo deployment/bookshop", "what": "Put the version before back."},
        {"cmd": "kubectl rollout history deployment/bookshop", "what": "Show the numbers of the versions that were in use."},
        {"cmd": "kubectl logs deployment/bookshop --tail=200 > shop.log", "what": "Save the end of the log before a change."},
        {"cmd": "./may-ship.sh Tom game.md", "what": "Ask if this person can ship now."}],
    "explain_back": {
        "prompt": "A colleague says: \"On Monday, Tom broke the shop a second time. He must ask the next time, and then the problem is solved.\" Explain in four sentences why this is not enough.",
        "answer": "Tom had a good idea, and nothing around him showed that Nina made a change one minute before. Another person in his place, with the same loud call and the same open pipeline, does the same thing. So the next incident has the same mistake with another name. We change the place and not the person: one worker makes all changes, one writer writes them down, and the pipeline stops all others while an incident is open."},
    "interview": [
        {"q": "You are the first person in a call, and nobody can pay. What do you do in the first five minutes?",
         "a": "I say that this is an incident and that I lead. I give out three roles by name: one person changes the system, one speaks to customers and the boss, and one writes the times. I set the level with a reason. Then I ask what changed last. If a new version came shortly before the fault, we save the log and roll back, before we look for the cause."},
        {"q": "Why must the lead not repair?",
         "a": "To repair, you look deep into one thing. To lead, you look at all things. One person who does both loses the full picture, and then two people make changes that cross, or nobody informs the customers. If I am the only one who can repair, I give the lead away by name and wait for a yes."},
        {"q": "What makes a good task after an incident?",
         "a": "It changes a tool or a way of work, and not a wish such as more care. It has one owner, a date, and a check that shows it is done, for example a test that fails with the old fault. And the team has a date to look at all tasks again, because they are easy to forget when the system works."},
        {"q": "What are the limits of five whys?",
         "a": "It gives one line of causes, and the person who asks chooses this line. Most incidents have more than one cause. So I ask for a second answer at each step, and I also ask why the damage took so long. The word why can also sound like blame. So I ask people what they saw and knew at that moment."}],
    "deeper": {"minutes": 6, "body": P["DEEPER"]},
    "sources": [
        {"title": "SRE book: Managing incidents", "url": SRE},
        {"title": "SRE workbook: Incident response", "url": WB},
        {"title": "SRE workbook: Postmortem culture", "url": WPM},
        {"title": "PagerDuty: Different roles", "url": PD + "different-roles"},
        {"title": "John Allspaw: The infinite hows", "url": HOW}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d73.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d73.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (2, 5, 7): L["sections"][n - 1]["try"]["code"]["in"] = "first-thirty"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
