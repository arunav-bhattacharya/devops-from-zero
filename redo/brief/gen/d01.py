"""Lesson d01, "What DevOps is", one part for each chapter of the film. Run: python3 redo/brief/gen/d01.py

The film: videos/story/d01. The files of the reader: labs/delivery. The numbers of the story are examples. Each calculated number and each
output comes from redo/brief/runs/d01/run.sh (log: run.log, Python 3.15). The five DORA numbers: dora.dev, read for this lesson.
The first lesson of the course: no `before`, and no quiz question from an earlier lesson. The text obeys ASD-STE100.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from fig2 import bars, figure
LAB = ROOT.parent / "labs/delivery"
code = lambda name: (LAB / name).read_text().rstrip()
DORA = "https://dora.dev/"
FILM = "The film and the lesson diagram show this picture already. The part adds a table, exact numbers and exceptions."

# ------------------------------------------------------------------ part 1
S0 = """The price fix needed 3 hours of work, and its full way took 458 hours. So the work was 0.7 percent of the way.

You find this number when you write down two times for each step, its start and its end. The rest is subtraction:

| Step | Start | Wait before it | Work |
|---|---|---|---|
| Write | Monday 9:00 | none | 1 h |
| Review | Monday 10:00 | none | 0.5 h |
| Test by hand | Monday 10:30 | none | 0.5 h |
| Deploy | Saturday 10:00, 19 days later | 455 h | 1 h |

A review means that a colleague reads your change before it goes on. To deploy means to put the new version in the place that the customers use.

The board of the team showed none of these waits. Most boards have the columns "to do", "in work" and "done", and "done" means that the code is complete. The queue begins after the last column. So nobody did a bad job, and nobody saw the problem.

What did the queue cost? In the example, 900 customers paid 5 euros too much. This is 4,500 euros that the shop must pay back.

Two rules help you to measure a way:

1. Count all hours, also nights and Saturdays. The customer waits in these hours too.
2. Count the wait before a step as a line of its own. If you write "test: 2 days", you hide a test of half an hour behind a queue."""

# ------------------------------------------------------------------ part 2
S1 = """DevOps is a way of work in which one team builds the software and also runs it. No tool and no job title can replace this.

The two old teams had goals that work against each other:

| Question | Developers | Operations |
|---|---|---|
| What is good work? | Many changes | No failure |
| What is a danger? | A change that waits | A change |
| Who gets the call at night? | Nobody from this team | This team |

Production is the live system that the customers use. A release is a set of changes that goes to the customers together. When releases are rare, each one gets large, and a large release has a cost that you can calculate.

One bad change is in a pile of 40. You can find it with tests: take half of the pile, test it, and continue with the bad half.

| Changes in the release | Tests until you know the bad one, at most |
|---|---|
| 40 | 6 |
| 8 | 3 |
| 2 | 1 |
| 1 | 0 |

Six tests do not look like much. But each test starts the full shop with a different set of changes, and the customers wait. With one change in the release, you know the cause at once.

One team does not mean that each person can do each job. The team has a person who knows servers well, and a person who knows the pages of the shop well. They have the same goal, and they plan the same work. The people who wrote a change also get the call when it fails.

You see the wall in job adverts and in meetings. A sentence such as "we gave it to operations on Monday" shows it."""

# ------------------------------------------------------------------ part 3
S2 = """In a pipeline, a machine does the same steps for each change, and each step can stop a bad change. A step that finds an error early makes it cheap.

| Step | What the machine does | What it can find |
|---|---|---|
| Build | It makes one program from the code and the finished parts | A part that is missing, or code that does not fit |
| Test | It uses the program and compares the answers | A wrong result, such as a price |
| Package | It puts the program into one file with a number | A file that the program needs, but that nobody added |
| Deploy | It starts the new version in production | A version that does not start |

**Why code needs a build.** People write code as text in files. A customer cannot use this text, and one file alone is not the shop. The build takes all files, adds the finished parts from other people, and makes one program that a computer can start. The program does not change when you change the text later. So each change needs a new build.

The form of the program depends on the language. For Java, the build translates the text into another form for the computer. For Python, a second program reads the text at the start, so the build only puts the files and the finished parts together. The rule is the same: text goes in, and something that can start comes out.

The test step finds only what somebody wrote a test for. These two files are real. The first one is the fix that Olivia sent on Friday:

```python price.py:5
""" + code("price.py") + """
```

The second file has two tests. Each test calls the price of a book for 20 euros and says what the answer must be:

```python test_price.py:10
""" + code("test_price.py") + """
```

We ran the tests on the test Mac. These are the important lines, and the first one is shortened:

```text
$ python3 test_price.py
FAIL: test_book_with_gift_wrap
AssertionError: 20 != 25
Ran 2 tests in 0.001s
FAILED (failures=1)
```

Read `20 != 25` from left to right: the program gave 20, and the test wanted 25. So the fix is wrong for an order with gift wrap. With the old code, `return book + GIFT_WRAP`, the other test fails with `25 != 20`. The old code and the first fix each have one error, and only the two tests together show it.

Continuous integration has a limit of time. DORA (DevOps Research and Assessment), the research program of part 5, gives about ten minutes as the longest time for the tests. With a slower machine, people do not wait for the answer."""

# ------------------------------------------------------------------ part 4
S3 = """The way has nine steps in three fields. This course goes along it, and each group of lessons owns a piece.

| Field | Steps | The question that it answers |
|---|---|---|
| Make | Code, build, test | Is the change correct? |
| Deliver | Package, release, deploy | How does it get to the customers? |
| Run | Run, observe, feedback | Does it work for them, and what is next? |

Two of these steps sound the same. To deploy is work: the machine puts a version into production. To release is a decision: the customers may use it. In the Bookshop, one click does both. They can also have different days:

| Day | What happens to the page for gift cards | Its name |
|---|---|---|
| Friday | The machine puts it into production, with a switch in the code on "off" | Deployment |
| Monday | A person sets the switch to "on", and the customers see the page | Release |

This gives the team a quiet moment. If the new version stops the shop, the team sees it on Friday, and not on the Monday that it promised to the customers.

When you meet a new tool, ask for its step on the way. A tool with a long list of functions still has one main place.

This is the course, in its order. You begin with the ground, then you go along the way from the code to the customer:

| Group of lessons | What you learn | Its place |
|---|---|---|
| Foundations | The command line, Git, networks, the cloud and Python | Under all steps |
| Build and ship | Docker, GitHub Actions and Gradle | Make and Deliver |
| Infrastructure as code | Terraform and Ansible: servers and networks from files | Under Run |
| Run on Kubernetes | Many copies of an app on many computers, and Argo CD | Deliver and Run |
| Observability | Prometheus, Grafana, logs and traces | Observe |
| Operate at scale | Safe calls between services, work on a live system, and the cloud each day | Deliver, Run and observe |
| Security, AI and the last project | Safe code and keys, AI with control, AI that helps to find a fault, and one project with all parts | All steps |

You do not need these names now. Each tool gets its own lesson, and the lesson starts with the problem that the tool solves.

The labs run on your own computer. A cloud account is not necessary for the main way through the course."""

# ------------------------------------------------------------------ part 5
S4 = """The five numbers come from one list with a line for each deployment. This is the complete list of the Bookshop:

```text
number  sent       live       result
1       Mon 09:00  Mon 11:00  good
2       Mon 13:00  Mon 16:00  good
3       Tue 10:00  Tue 14:00  good
4       Tue 12:00  Tue 17:00  failed, good again at 17:25
5       Wed 09:00  Wed 14:00  good
6       Wed 10:00  Wed 16:00  good
7       Wed 15:00  Thu 09:00  good
8       Thu 10:00  Thu 16:00  failed, good again at 17:35
9       Thu 16:30  Thu 17:35  good, not planned: it repairs 8
10      Fri 09:00  Fri 11:00  good, the price fix
```

The way back of number 4 has no line of its own. The pipeline writes it into the line of the deployment that failed.

The film uses short names. DORA uses these full names, and each number has one exact meaning:

| Name on dora.dev | What you calculate | Here |
|---|---|---|
| Deployment frequency | Deployments in a period | 2 each day |
| Change lead time | Time from the saved change to production | 4.5 h |
| Failed deployment recovery time | Time from a bad deployment to a good shop | 60 min |
| Change fail rate | Share of deployments that need a repair at once | 20% |
| Deployment rework rate | Share of unplanned deployments because of a fault in production | 10% |

The first three show the flow, and DORA calls them throughput. The recovery time is one of them, because a repair is also a change that must arrive fast. The last two show the harm, and DORA calls them instability.

A small script does the same calculation:

```python dora.py:18
""" + code("dora.py") + """
```

```text
$ python3 dora.py deployments.csv
deployments           10 in 5 working days
deployment frequency  2 each day
change lead time      4.5 hours (median)
recovery time         60 minutes (average)
change fail rate      20 percent
rework rate           10 percent
```

DORA does not say if you must use the median or the average. We use the median for the lead time, because change 7 waited for a night. The average is 5.2 hours. For the recovery time, two values have the same median and average.

Older texts name four numbers. DORA renamed the recovery time in 2023, and it added the rework rate in 2024."""

# ------------------------------------------------------------------ part 6
S5 = """Change the longest wait first. A faster step before a fixed release day saves nothing.

We calculated the way of the first price fix again, with the same work and other rules for the release. The full way is the time from the first line of code until the customers have the fix:

| What the team changes | Full way | Saved |
|---|---|---|
| Nothing | 19 days 2 h | |
| The test is two times as fast | 19 days 2 h | 0 |
| A release each Saturday | 5 days 2 h | 14 days |
| A release each day at 10:00 | 1 day 2 h | 18 days |
| A release directly after the test | 3 h | 19 days, less 1 h |

The faster test ends at 10:45 and not at 11:00. But the release day is the same, so the fix only waits 15 minutes more.

After you change the release, measure again, because now a different wait is the longest one. This is why DevOps is a habit and not a project with an end.

The five numbers tell you where to look:

- A long lead time and few failures: search for a queue.
- A short lead time and many failures: search for the tests that are missing.
- A long recovery time: practice the way back to the old version.

**Do not make a number the target.** DORA gives the same warning. When a team must reach a number, people find a way to make it look good. Also compare one app with itself. A phone app and a bank system have different work, so their numbers do not compare."""

# ------------------------------------------------------------------ part 7
S6 = """For one person with one small app, a test and one script that deploys are enough. Use more only when a queue or a failure tells you to.

| Your case | What is enough |
|---|---|
| You work alone, and nobody waits for the app | A test and one script |
| Some people change one app that customers use | One team, and one pipeline for all changes |
| Many teams build the same pipeline again | A platform: shared tools that a small team makes for the others |

Some apps cannot go to the customers many times a day. For example, an app store looks at each new version of a phone app before the customers get it. Such a team can still keep each change ready, and that is continuous delivery.

Do this:

- Keep a change small enough for less than one week of work. DORA calls a batch too big when it needs more than a week.
- Keep the last good package, and practice the rollback before you need it.
- Look at the graphs of the shop after each deployment, for example for 10 minutes.

Do not do this:

- Do not make a "DevOps team" that stands between the two old teams. Then the way has two walls.
- Do not start with the purchase of a tool. Draw the way first, on paper.
- Do not call a change done when the code is complete. Add a last column to your board, with the name "live"."""


def step(title, minutes, steps, expect, src=None):
    t = {"title": title, "minutes": minutes, "steps": steps, "expect": expect}
    if src:
        t["code"] = {"lang": "bash", "title": "Terminal", "src": src}
    return t


T0 = step("Find the wait of a second change", 5,
    ["Take a paper. The Bookshop also gets a new page with photos. Olivia writes it on Tuesday from 9:00 to 11:00.",
     "A colleague reviews it on Wednesday from 11:00 to 12:00. The test by hand is on Thursday from 12:00 to 13:00.",
     "The deployment is on Saturday of the week after that, from 10:00 to 11:00. This is 9 days after Thursday.",
     "Write the wait before each step, in hours. Then add the work and the waits.",
     "Divide the work by the full way."],
    "The waits are 24 h, 24 h and 213 h. The work is 5 h, and the full way is 266 h. So the work is 1.9 percent of the way. The longest wait is again the one before the deployment.")
T1 = step("Search for one bad change", 4,
    ["Ask a person to think of a number from 1 to 40. This is the bad change in the pile. If you are alone, pick a number, and answer your own questions on a paper.",
     "Ask only questions with the answer yes or no, for example: is it larger than 20?",
     "Take the middle each time, and count your questions.",
     "Do it again with a number from 1 to 2."],
    "You need 6 questions or fewer for 40 changes, and 1 question for 2 changes. For 1 change, you need no question. In real work, each question is a start of the full shop.")
T2 = step("Be the test machine", 5,
    ["Look at the file `price.py` in this part. The price of the book is 20 euros. Write what `price(20, wrap=False)` gives, and what `price(20, wrap=True)` gives.",
     "Compare your two answers with the numbers in `test_price.py`. Which test fails?",
     "Write a new last line for `price.py`, so that both tests pass.",
     "If your computer has Python 3, save the two files in one folder, and run the line of the box there. If not, do this step after the lesson [Set up your laptop](#d02)."],
    "The first fix gives 20 two times, so the test with gift wrap fails. A correct last line is `return book + (GIFT_WRAP if wrap else 0)`. With this line, the script prints `Ran 2 tests` and `OK`.",
    "python3 test_price.py")
T3 = step("Give each action its field", 4,
    ["Write the three words Make, Deliver and Run on a paper.",
     "Put two actions under the correct word: a machine runs the tests, and a graph shows more errors.",
     "Do the same with two more: the package gets the number 42, and the team puts version 41 back.",
     "Add three actions from your own work.",
     "Look at the table of the course. Mark the group of lessons that helps you most in your work now."],
    "Make: a machine runs the tests. Deliver: the package gets the number 42, and the team puts version 41 back, because a rollback is a deployment of the old version. Run: a graph shows more errors.")
T4 = step("Calculate the five numbers by hand", 8,
    ["This is the list of a different team, from Monday to Friday. The times are sent, then live. Copy it to a paper.\n\n```text\n1  Mon 09:00  Mon 12:00  good\n2  Mon 14:00  Tue 10:00  good\n3  Wed 09:00  Wed 11:00  failed\n4  Wed 11:10  Wed 11:40  good\n5  Fri 08:00  Fri 13:00  good\n```",
     "Write two more facts beside it. Number 3 was good again at 11:40. Nobody planned number 4: it repairs number 3.",
     "Write the time from sent to live behind each line. Sort the five times, and take the one in the middle.",
     "Count the deployments, the ones that failed, and the ones that nobody planned. Divide the first number by 5 days, and the others by 5 deployments. Write the recovery time of number 3.",
     "If your computer has Python 3, check your answers in the folder `labs/delivery` with the line of the box."],
    "The five times are 3 h, 20 h, 2 h, 0.5 h and 5 h, so the median is 3 hours. The team has 1 deployment each day, and a recovery time of 40 minutes. The change fail rate is 20 percent, and the rework rate is 20 percent too. The script prints the same numbers.",
    "python3 dora.py small.csv")
T5 = step("Pick the change that helps", 5,
    ["Take the photo page of the first box again. The review and the test each waited 24 hours, and the deployment waited 213 hours.",
     "Idea A: the review and the test are on the first day, and the release stays on the same Saturday. Calculate the new full way.",
     "Idea B: the review and the test wait as before, but a release goes out each Saturday. The first Saturday is 2 days after Thursday.",
     "Compare the two answers, and write which idea comes first."],
    "Idea A: 266 hours, the same as before. Idea B: 98 hours, which is 4 days and 2 hours. So the release comes first. After that, the two waits of 24 hours are the longest ones that the team can repair.")

ROWS = [("Fourth Saturday", 458, "19 days 2 h", "stone"), ("With a faster test", 458, "19 days 2 h", "stone"), ("Each Saturday", 122, "5 days 2 h", "mint"),
        ("Each day", 26, "1 day 2 h", "mint"), ("After the test", 3, "3 h", "mint")]
ALT = "The full way of the price fix. Release on the fourth Saturday: 19 days 2 hours, also with a faster test. Each Saturday: 5 days 2 hours. Each day: 1 day 2 hours. Directly after the test: 3 hours."
FIG = figure("A faster test saves nothing, a weekly release saves 14 days",
             "Each bar is the full way of the first price fix, from the first line of code to the customers. The work is always the same.",
             bars(ROWS, 458, ALT, 2, True), bars(ROWS, 458, ALT, 2, False),
             "Calculated from the times of the example in part 1. Each deployment takes one hour and starts at 10:00, only the last one starts directly after the test.")

SECTIONS = [
    {"h": "The fix that waits", "steps": [1, 4], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "The work took three hours. Where are the other nineteen days?",
     "next": "Why do two good teams make such a queue?",
     "refs": [{"title": "DORA: draw the way of a change (value stream)", "url": DORA + "guides/value-stream-management/", "kind": "read"}]},
    {"h": "One team, no wall", "steps": [5, 7], "still": "7.96", "body": S1, "try": T1, "no_figure": "The two teams and the four sizes have the same properties, so tables say it.",
     "q": "Why do two good teams make such a queue?",
     "next": "One team brings many small changes. Who checks and carries them all?",
     "refs": [{"title": "DORA: work in small batches", "url": DORA + "capabilities/working-in-small-batches/", "kind": "read"}]},
    {"h": "The pipeline", "steps": [8, 15], "still": "11.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "One team brings many small changes. Who checks and carries them all?",
     "next": "How do all these steps fit together, and where does this course begin?",
     "refs": [{"title": "DORA: continuous integration", "url": DORA + "capabilities/continuous-integration/", "kind": "read"},
              {"title": "DORA: continuous delivery", "url": DORA + "capabilities/continuous-delivery/", "kind": "read"}]},
    {"h": "The full path in one picture", "steps": [16, 16], "still": "16.96", "body": S3, "try": T3, "no_figure": "The film shows the map. The course and its groups are a table.",
     "q": "How do all these steps fit together, and where does this course begin?",
     "next": "How do you know that the new way is better?"},
    {"h": "Five numbers", "steps": [17, 20], "still": "20.96", "body": S4, "try": T4, "no_figure": "Each number has a name, a rule and a value, so a table says it.",
     "q": "How do you know that the new way is better?",
     "next": "You have five numbers. What do you change on Monday?",
     "refs": [{"title": "DORA: the five software delivery metrics", "url": DORA + "guides/dora-metrics/", "kind": "docs"},
              {"title": "DORA: the history of the metrics", "url": DORA + "guides/dora-metrics/history/", "kind": "read"}]},
    {"h": "What to change first", "steps": [21, 22], "still": "22.96", "body": S5, "try": T5, "figure": FIG,
     "q": "You have five numbers. What do you change on Monday?",
     "next": "Does a small app need all this?"},
    {"h": "Dos and don\u2019ts", "steps": [23, 25], "still": "24.96", "body": S6, "no_figure": "Three cases with one answer each are a table.",
     "q": "Does a small app need all this?",
     "next": "You know the way now. To walk on it, you need some tools on your computer: the lesson [Set up your laptop](#d02) installs them and tests each one."},
]

L = {
    "id": "d01", "format": 2, "title": "What DevOps is", "minutes": 75, "film": "d01-concept", "terminal": {"dir": "delivery", "branch": ""},
    "lead": "A price fix is complete on Monday. A different team makes one release a month, so the customers get the fix nineteen days later. Until then, nine hundred of them pay too much. The work took three hours.",
    "goal": "By the end, you can draw the way of one change and find its longest wait. You can also calculate five numbers that show how a team delivers software.",
    "before": [],
    "warmup": {
        "q": "A fix waits for a release on the fourth Saturday of the month. The team makes its test two times as fast. How much earlier do the customers get the fix?",
        "options": ["15 minutes earlier", "Half of the time earlier", "Not one minute earlier", "One day earlier"],
        "answer": 2,
        "why": "The release day does not move, so the fix only waits longer in front of it. In the example, the full way is 19 days and 2 hours with the two tests. The part \"What to change first\" has the calculation."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares the way of a change with a relay race. The change is the baton, a step is a runner, and the time is lost where the baton changes hands. This picture stops at one place: a race has one baton and one end. A team has many changes on the way at the same time, and what it learns from one change starts the next one.",
    "in_your_world": "You see the pipeline of a team on GitHub, under each pull request: some lines with a green tick or a red cross. You see its waits in the calendar, in entries such as \"release weekend\" or \"no changes before the holiday\". You also see them on the board: look for cards that stay in the column \"ready for test\" for days.",
    "mistake": "The usual mistake is a new name on an old wall. A company calls its operations team \"the DevOps team\", buys a tool for pipelines, and keeps the monthly release. The lead time stays the same, because the queue is still there. Ask one question to see the difference: who gets the call when a change fails in production? If it is a different team than the one that wrote the change, the wall stands.",
    "compare": {
        "title": "Three names that begin with \"continuous\"",
        "head": ["Question", "Integration", "Delivery", "Deployment"],
        "rows": [["What does it promise?", "Each change fits and passes the tests", "Each good change is ready for the customers", "Each good change is live"],
                 ["Who deploys?", "Nobody: it ends before that", "A person, with one click", "The machine"],
                 ["Good for", "Each team with more than one person", "Most teams", "Web apps with good tests"],
                 ["Short name", "CI", "CD", "CD too, so ask which one"]],
        "note": "Start with the first column. The second one needs it, and the third one needs the second one. Many teams stop at the second column, and that is a good place."},
    "worked": {
        "title": "Calculate the numbers of the Bookshop by hand",
        "steps": [
            {"say": "Begin with the easy one: count the lines. You have 10 deployments in 5 working days, and 10 divided by 5 is 2 each day."},
            {"say": "Write the time from sent to live for each line. Change 7 goes over a night: from 15:00 to 9:00 are 18 hours.",
             "code": "in order:  2  3  4  5  5  6  18  6  1:05  2\nsorted:    1:05  2  2  3  4  5  5  6  6  18", "lang": "text"},
            {"say": "Ten values have two in the middle, the fifth and the sixth. They are 4 and 5, so the median is 4.5 hours."},
            {"say": "Mark the deployments that failed: 4 and 8. That is 2 of 10, so the change fail rate is 20 percent."},
            {"say": "Number 4 was bad from 17:00 to 17:25, which is 25 minutes. Number 8 was bad from 16:00 to 17:35, which is 95 minutes. The sum is 120, and the average is 60 minutes."},
            {"say": "Mark the deployments that nobody planned: only 9. That is 1 of 10, so the rework rate is 10 percent. Number 9 is not a failure. It repairs one, and it still took time away from planned work."}]},
    "lab": {
        "title": "Draw the way of your own last change", "minutes": 20,
        "files": ["labs/delivery/way.py", "labs/delivery/fix.csv"],
        "run": "python3 way.py fix.csv",
        "steps": ["Pick the last change that you made for other people. It can be code, a page, or a document that somebody had to approve.",
                  "Write each step on a paper, with its start and its end. Write \"person\" or \"machine\" beside it.",
                  "Calculate the wait before each step, the full way and the work, as in the box \"Find the wait of a second change\".",
                  "Mark the longest wait. Write one sentence that says what must change, so that this wait goes away.",
                  "If your computer has Python 3, copy `fix.csv` in `labs/delivery` to `my-way.csv`. Put your own steps into it, and run the command above with the new name."],
        "hints": ["You do not know the exact times? The mail that asked for the change, the pull request and the message \"it is live\" have a date and a time.",
                  "For `fix.csv`, the script prints `full way: 458 h, work: 3 h, that is 0.7 percent`. Below that, it names the longest wait: 455 h, before the step deploy.",
                  "Your longest wait is before a review? This is common. Smaller changes help, because a colleague reads them between two other tasks."],
        "done_when": "Your paper shows each step, each wait and one marked place, and you can say what percent of the way was work."},
    "drill": {
        "title": "Write the way from memory", "minutes": 5,
        "prompt": "Close this page. Write the three fields of the way and the three steps in each field. Then write the five numbers, and mark the ones that show the harm. Compare your paper with the answer.",
        "answer": {"lang": "md", "src": "Make:    code, build, test\nDeliver: package, release, deploy\nRun:     run, observe, feedback\n\nFlow: deployment frequency, change lead time,\n      failed deployment recovery time\nHarm: change fail rate, deployment rework rate"}},
    "recap": ["Most of the time of a change is wait, not work, and a normal board does not show it.",
              "DevOps means that one team builds the software and runs it. A tool or a job title does not do this.",
              "In a pipeline, a machine builds, tests, packs and deploys each change in the same way.",
              "The way has three fields: make, deliver and run. What you learn at the end starts the next change.",
              "Five numbers from one list of deployments show the flow and the harm.",
              "Take away the longest wait first, then measure again."],
    "quiz": [
        {"q": "A team is proud: its code is always complete after one day. But customers wait three months for new functions. What do you look at first?",
         "options": ["The speed of the computers of the developers", "The number of developers in the team", "The time after the code is complete", "The quality of the code"],
         "answer": 2, "why": "One day of work in three months means that the change waits for almost the full time. Write down each step after the code is complete, with its start and its end."},
        {"q": "A company hires one DevOps engineer. The developers still give their changes to an operations team one time a month. What changed for the customers?",
         "options": ["Nothing, because the queue is still there", "The lead time is now less than one day", "Each change is tested by a machine now", "Failures are repaired in minutes"],
         "answer": 0, "why": "One person cannot take away a queue between two teams. The change starts when the same people build the software and run it."},
        {"q": "A team made 40 deployments. Six of them failed and needed a repair at once. What is the change fail rate?",
         "options": ["6 percent", "40 percent", "24 percent", "15 percent"],
         "answer": 3, "why": "Divide the deployments that failed by all deployments: 6 of 40 is 0.15, which is 15 percent."},
        {"q": "Each change that passes the tests waits as a finished package. A person clicks when the customers can have it. What is the name of this?",
         "options": ["Continuous deployment", "Continuous delivery", "A rollback", "A monthly release"],
         "answer": 1, "why": "Continuous delivery keeps each good change ready. If the machine also makes the click, it is continuous deployment."},
        {"q": "A manager wants ten deployments each day from now on. The next month has ten each day, and the customers see no difference. What is the most probable reason?",
         "options": ["The pipeline counts each deployment two times", "The team cut its changes into more pieces", "The customers did not update their browser", "The change fail rate is too low"],
         "answer": 1, "why": "The number became the target, so people work for the number. Read the five numbers together, and ask what the customers got."}],
    "terms": [
        {"term": "DevOps", "plain": "A way of work in which one team builds the software and also runs it."},
        {"term": "Production", "plain": "The live system that the customers use."},
        {"term": "Build", "plain": "The work that makes one program from the text of the code. A computer can start the program."},
        {"term": "Release", "plain": "A set of changes that goes to the customers together. To release is a decision of people."},
        {"term": "Pipeline", "plain": "Fixed steps that a machine does in the same order for each change."},
        {"term": "Continuous integration (CI)", "plain": "Each person adds small changes to the shared code each day, and a machine builds and tests each one."},
        {"term": "Continuous delivery (CD)", "plain": "Each change that passes is ready for the customers at any time."},
        {"term": "Deployment", "plain": "The work of the machine that puts a new version into production."}],
    "commands": [
        {"cmd": "python3 way.py fix.csv", "what": "Show the work and the waits of one change."},
        {"cmd": "python3 test_price.py", "what": "Run the two tests of the price."},
        {"cmd": "python3 dora.py deployments.csv", "what": "Calculate the five numbers from a list of deployments."}],
    "explain_back": {
        "prompt": "A friend asks: \"Is DevOps a tool that my company can buy?\" Answer in three or four sentences. Use the words team, pipeline and lead time.",
        "answer": "No. DevOps means that one team builds the software and also runs it for the customers. A pipeline helps: a machine builds, tests and deploys each change in the same way. To see if it works, the team measures its lead time, which is the time from a saved change until the customers have it. A tool alone does not make this time shorter, if the change still waits for a different team."},
    "interview": [
        {"q": "What is DevOps?",
         "a": "It is a way of work: the team that builds a service also runs it, from the code to production. In practice this means small changes, a pipeline that builds, tests and deploys each one, and a look at the live system after each deployment. A company can buy each tool of this field and still have two teams with a queue between them."},
        {"q": "How do you measure if a team delivers software better than before?",
         "a": "I use the five DORA numbers for one service and look at them over time. Lead time, deployment frequency and recovery time show the flow. Change fail rate and rework rate show the harm. I read them together, I do not make one of them a target, and I ask the team where its changes wait."},
        {"q": "What is the difference between DevOps, SRE and platform engineering?",
         "a": "DevOps is the general idea: the same people build and run. SRE, site reliability engineering, comes from Google: engineers who write software do the work of operations, and they agree on how much failure is acceptable. A platform team builds shared tools, so that each product team does not make its own pipeline. Companies use these titles in different ways, so I ask what the role does each day."}],
    "deeper": {"minutes": 8, "body": """Does a fast team break more things? The research of DORA says no. The good teams are good at all five numbers, and the weak teams are weak at all five. Small changes are one reason: each one is easy to check and easy to take back.

Be careful with the time at the start of the lead time. DORA counts from the moment when the change is saved in version control, a system that keeps each version of the code. The hours before that, such as the plan and the first line of code, are not in the number. In part 1 we counted from the first line, because we wanted the full way. In part 5 we counted from the moment when the change was sent.

Three titles in job adverts come from these ideas:

- A DevOps engineer builds pipelines and the tools for deployments, usually together with product teams.
- A site reliability engineer (SRE) keeps production healthy, and writes software in place of work by hand.
- A platform engineer builds shared tools for many teams.

In the introduction of its free book, Google gives a limit: an SRE team spends 50 percent of its time at most on operations work. The rest is for engineering that makes this work smaller. The book also says that 100 percent is the wrong target for almost each system. The users do not see the difference between 100 and 99.999 percent. The lesson [SLOs, error budgets and alarms](#d49) uses this idea."""},
    "sources": [
        {"title": "DORA: the five software delivery metrics", "url": DORA + "guides/dora-metrics/"},
        {"title": "DORA: the history of the metrics", "url": DORA + "guides/dora-metrics/history/"},
        {"title": "DORA: work in small batches", "url": DORA + "capabilities/working-in-small-batches/"},
        {"title": "DORA: continuous delivery", "url": DORA + "capabilities/continuous-delivery/"},
        {"title": "Site Reliability Engineering, introduction (Google)", "url": "https://sre.google/sre-book/introduction/"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d01.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d01.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
L["sections"][4]["try"]["code"]["in"] = "delivery"      # not part 3: there, the reader saves two files in a folder of any name
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
