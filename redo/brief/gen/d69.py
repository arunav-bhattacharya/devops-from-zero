"""Lesson d69, "300 alarms, one incident", one part for each chapter of the film. Run: python3 redo/brief/gen/d69.py

Each output comes from a run of labs/alarm-storm (Python 3.15.3, no package). The commands and the logs: redo/brief/runs/d69/
(film, boxes, extra, three, alertmanager). The film: videos/story/d69. The alarms are invented by make_alarms.py, and the page says so.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d69_fig import WAY
LAB = ROOT.parent / "labs/alarm-storm"
GROUP = (LAB / "group.py").read_text()
fn = lambda name: re.search(rf"^def {name}\(.*?(?=\n\n\n)", GROUP, re.S | re.M)[0]
part = lambda a, b: GROUP[GROUP.index(a):GROUP.index(b)].rstrip()
AM, SRE = "https://prometheus.io/docs/alerting/latest/alertmanager/", "https://sre.google/sre-book/monitoring-distributed-systems/"
PD = "https://docs.pagerduty.com/ai-automation/aiops/noise-reduction/alert-grouping/"
DD, DT = "https://docs.datadoghq.com/events/correlation/patterns/", "https://docs.dynatrace.com/docs/dynatrace-intelligence/root-cause-analysis/event-analysis-and-correlation"
CISCO = "https://www.cisco.com/c/en/us/solutions/artificial-intelligence/what-is-aiops.html"

S0 = """Save the alarms of the night in a file before you do anything else. One line is one alarm: the time, a comma, the text.

The night of this lesson is the file `alarms.csv`. CSV means comma-separated values: a text file in which a comma stands between the parts of a line. These are its first three lines:

```csv alarms.csv
01:40:02,web-17 does not answer
01:40:03,web-31 does not answer
01:40:05,web-21 does not answer
```

These alarms are not from a real shop. The script `make_alarms.py` invents them. So we know the true cause of each line, and you can count mistakes later.

Four things in the shop can send an alarm in this night:

| Check | It asks | An alarm comes |
|---|---|---|
| Server | Are you there? Every 15 seconds | after the first missed answer |
| Reports and programs | How full is the disk? Does the program answer? | after the first missed answer |
| Page | Does this page of the shop open? | after the first missed answer |
| Network box | Are you there? One time in a minute | after 3 missed answers |

A rack is a tall cupboard for servers. The network box at its top connects these servers with all others. Its usual name is *switch*.

Each check has its own number of answers that it can miss. For the network box, somebody chose three, because one lost answer can be chance.

Look at the last line of the table. The most patient check belongs to the most important thing. So the alarm that names the cause comes after most of the others."""

S1 = """Write down the cause of an alarm only when you know it. The repair gives you the proof: repair one thing, and look which alarms go away.

| After this repair | These alarms went away | Cause |
|---|---|---|
| A new network box in rack-7 | 293 | `box` |
| A new certificate on the mail servers | 6 | `certificate` |
| The bank answers again | 1 | `bank` |

In this lesson, an incident is one cause together with all its alarms. Many companies use the word in a wider sense: each event that disturbs the customers, and the work until all is good again. Ask your team which meaning it uses.

A cause and an alarm are different things. The lesson [SLOs, error budgets and alarms](#d49) calls the thing that the customer feels a symptom. Most alarms of a storm are not even symptoms. They only say: I got no answer."""

S2 = """Do the work by hand one time, with a list that fits on the screen. Without your own answers, you cannot say if a script is right.

`ten.csv` has ten of the 300 alarms, with their true times. For each line, ask one question: which repair makes this alarm go away?

The answers stand in a second file, `ten-causes.csv`. It has one word for each line, in the same order. Keep the two files apart. If the rules can read the answers, a good result proves nothing.

How does Max know the answers? He looks at what the repair changed. The two page checks are the difficult ones: their text says `/cart` and `/search`, and no server. But these pages come from servers in rack-7, and the two alarms went away with the new box. So their cause is `box`.

Which ten lines do you take? Not the first ten, because they all look the same. Take some lines from the start, the middle and the end, and at least one line of each kind of text. Then a rule can show each of its mistakes on a small list.

With the two files, a script can count. It looks at each group and takes the cause that most of its alarms have. Then each alarm gets one of three marks:

- Hidden: it stands in a group where most alarms have a different cause.
- Split: it has the same cause as a group, but it stands outside of it. When a cause has more than one group, the largest one counts as its group.
- Right: all others.

These words are names of this lesson. The documentation of PagerDuty says *overgrouping* when an alarm lands in a group where it does not belong."""

S3 = """The first rule needs only the time. An alarm joins a group when the last alarm of this group is less than 60 seconds old:

```python group.py:3
""" + part("def find(", "    if \"place\" in a.by and").replace("    \"\"\"Gives the group that fits to this alarm, or None.\"\"\"\n", '    """Gives the group that fits to this alarm, or None."""\n') + """
```

`g[-1]` is the last alarm of a group, and `["at"]` is its time in seconds. `a.gap` is the limit, 60. Change it with `--gap`. Why 60? In one minute, each check of the shop asks at least one time, so each one can see the fault.

What does a different limit do with the ten alarms?

| Limit | Groups | Hidden | Split |
|---|---|---|---|
| 10 seconds | 8 | 1 | 5 |
| 20 seconds | 5 | 3 | 5 |
| 60 seconds | 1 | 3 | 0 |

A short limit cuts one incident into pieces. A long limit puts different incidents together. No limit repairs both, because the time does not contain the cause.

The full night shows this too. In it, the longest pause between two alarms is 5 seconds. So with a limit of 60 seconds, the 300 alarms are always one group, and 7 alarms are hidden."""

S4 = """The second rule needs a list that is not in the alarms. `places.csv` has 60 lines, one for each machine:

```csv places.csv
mail-1,rack-2
...
web-17,rack-7
web-18,rack-7
```

The script takes each word of the text and looks for it in the list. A word can also be the name of a place itself, such as `rack-7`:

```python group.py:5
""" + fn("place") + """
```

Then an alarm joins only a group with the same place. The result for the 300 alarms: 24 groups, 0 hidden, 21 split.

The list is the weak point. In the box, you use an old list. In it, three mail servers still stand in rack-7, because nobody changed the lines. Three alarms about the certificate go into the group of the network box, and they are hidden. No error comes.

So do not write such a list by hand for a real system. Make it each night from a source that is always new. This can be the files of Terraform or Ansible, or the labels of Kubernetes.

SRE means site reliability engineering: the work that keeps large services running. The SRE book of Google gives the same warning. Its teams have few rules that depend on such a map of parts, because their systems change all the time."""

S5 = """The third rule helps an alarm that names no place. It compares words:

```python group.py:3
""" + fn("like") + """
```

`one` and `two` are the words of two texts, each word one time. `&` gives the words that are in both, and `|` gives all words. The usual name of this number is the Jaccard index. A group has many alarms, so the script compares the new alarm with each one, and the best number counts.

| Compared with `page check: /cart does not answer` | In both | All | Likeness |
|---|---|---|---|
| `page check: /search does not answer` | 5 | 7 | 0.71 |
| `payment check: bank does not answer` | 4 | 8 | 0.5 |
| `web-17 does not answer` | 3 | 7 | 0.43 |

Which limit is right? Count, with the alarms of the night:

| Limit | Groups | Hidden | Split | Right |
|---|---|---|---|---|
| 0.4 | 3 | 1 | 1 | 298 |
| 0.5 | 4 | 1 | 21 | 278 |
| 0.6 | 5 | 0 | 21 | 279 |
| 0.8 | 24 | 0 | 21 | 279 |

Look at the first line. It has the most alarms in the right place, and it is not the best one. It hides the alarm of the bank. One hidden fault is worse than twenty more lines, so Max takes 0.6.

Why are 21 alarms split with 0.6? Their cause is the box, but they do not stand in its group. 20 are the page checks. The last one is `too few orders in the last minute`: customers cannot buy, because the pages do not open.

Words are a weak proof. Two texts can be almost equal because the same person wrote them. So the script asks for the place first."""

S6 = """Test the rules with a night that you did not use to make them. Do not change them before you write the result down.

In the second night, `night2.csv`, the name server `dns-1` is dead. The programs on 31 machines in six racks need it, and one machine has a broken disk in the same minutes. For each night, the table has three numbers:

| Rules | First night (300) | Second night (96) |
|---|---|---|
| Time | 1 group, 7 hidden, 0 split | 1 group, 2 hidden, 0 split |
| Time, place, words | 5 groups, 0 hidden, 21 split | 6 groups, 2 hidden, 76 split |
| Time and words, no place | 11 groups, 0 hidden, 157 split | 7 groups, 0 hidden, 28 split |

How does the script count the second line for the second night? The cause `name server` has six groups. The largest one is rack-4 with 20 alarms: 18 are right, and the 2 of the broken disk are hidden. The other five groups have 76 alarms, and all of them are split.

The rule of the place is good for a fault that stays in one place. It is bad for a service that all places use.

The last line hides nothing in the two nights. Is it the best one? It joins alarms from the same check, not from the same cause. So in the first night, the storm is in many groups. The alarm of the network box stands alone, almost at the end. The script does not even print it, because it shows only the six largest groups.

We also made the two nights 60 times with other times for the alarms. In the first two lines, the hidden and split alarms did not change. In the last line, the split alarms went from 152 to 162 in the first night, and from 9 to 42 in the second one. This proves only that the exact times do not matter here. The faults and the texts are still our invention, and your alarms are different.

**AIOps** means artificial intelligence for IT operations. Operations is the work that keeps a live system healthy. The word came from the company Gartner. It names three tasks: find events that belong together, find values that are not normal, and look for the cause.

| AIOps is | AIOps is not |
|---|---|
| A program that looks for a pattern in many signals | A program that knows why something is broken |
| Sometimes a model that learned, sometimes only counting | Always a chat with a language model |
| A first guess, with the lines behind it | A reason to close an alarm that nobody read |

The SRE book is careful here. Its authors avoid systems that try to find a cause by themselves, and they prefer simple rules that a person understands. Use the guess of a tool as a place to look first."""

S7 = """Look at your alarms first, and then choose the smallest thing that is enough.

| Your nights | Use |
|---|---|
| About ten alarms | Read all of them |
| Storms, and each alarm has a label for its place | The groups of Alertmanager |
| Storms, and the place stands only in the text | Add the label. Until then, a script like this one |
| Many tools, teams and storms | A product, and your own count of hidden and split alarms |

Alertmanager is the program from the lesson [Alarms with Prometheus and Alertmanager](#d52). Two pieces of its file do the work of the second rule:

```yaml alertmanager.yml:3
""" + (LAB / "alertmanager.yml").read_text().split("\n", 1)[1].split("\n\nreceivers:")[0].rstrip() + """
```

`group_by` makes one message for each rack. `inhibit_rules` mutes: when the alarm `NetworkBoxDown` is there, all other alarms with the same rack send no message. We gave Alertmanager 24 alarms of rack-7, one of rack-2, and then the alarm of the box. It muted the 24, and the alarm of rack-2 stayed.

The rule begins only when the alarm of the box is there. In the night of Max, this is after two and a half minutes, so the first messages about the servers are out already.

A muted alarm is not deleted, but nobody gets a message. So a second fault in the same rack is hidden until the box works again.

The products use the same three ideas. This is from their documentation, not from a test:

| Product | What it compares |
|---|---|
| PagerDuty, content-based | The fields that you choose must be equal, in a time window |
| PagerDuty, intelligent | The words of the alarms must be similar, in a time window. It also learns when a person joins incidents |
| Datadog, patterns | The labels that you choose must be equal, in a time window |
| Dynatrace | A map of the parts, which the tool makes itself: who needs whom |

The two kinds of PagerDuty need an extra paid product, PagerDuty AIOps. Its documentation has the same warning as this lesson: a longer time window makes a wrong group more probable."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Look at the storm", 4,
    ["Open the folder `labs/alarm-storm` in the terminal. Run the first line of the box. It counts the alarms.",
     "Run the second line. It shows the first 20 alarms. Look for a server that comes two times.",
     "Run the third line. `cut -c1-5` keeps the first five characters of each line: the hour and the minute. Then `uniq -c` counts the alarms of each minute.",
     "Run the last line. The option `-n` of `grep` shows the number of the line."],
    "300 alarms, and 20 different servers in the first 20 lines. Each of the four minutes has 63 to 84 alarms. The alarm of the box is line 187, at `01:42:32`.",
    "wc -l alarms.csv\nhead -n 20 alarms.csv\ncut -c1-5 alarms.csv | sort | uniq -c\ngrep -n \"network box\" alarms.csv")
T1 = step("Find the seven others", 4,
    ["Run the first line of the box. It counts the causes that Max wrote.",
     "Run the second line. `paste` puts the lines of the two files side by side, and `grep -v` leaves out the lines of the box.",
     "Compare the times with the storm. Say for each of the seven: does the time prove a cause?"],
    "293 `box`, 6 `certificate` and 1 `bank`. Seven lines stay, from `01:41:20` to `01:43:06`. They are in the middle of the storm, so the time proves nothing.",
    "sort alarms-causes.csv | uniq -c\npaste -d ' ' alarms-causes.csv alarms.csv | grep -v '^box '")
T2 = step("Ten alarms by hand", 6,
    ["Run the first line of the box. Write the numbers 1 to 10 on paper.",
     "Write a cause beside each number: box, certificate or bank. Do not look at the second line yet.",
     "Run the second line, and compare."],
    "7 lines with `box`, 2 with `certificate` and 1 with `bank`. The two page checks are difficult: their text names no server, but these pages need the servers of rack-7.",
    "cat ten.csv\npaste -d ' ' ten-causes.csv ten.csv")
T3 = step("One rule, three limits", 4,
    ["Run the first line of the box. The three hidden alarms are the ones that you know from your paper.",
     "Before the second line, look at the times and guess: with a limit of 20 seconds, how many groups come?",
     "Run the second line and the third line.",
     "Run the last line for the full night."],
    "First 1 group with 3 hidden alarms, then 5 groups, then 8. The full night is 1 group with 7 hidden alarms.",
    "python3 group.py ten.csv --by time\npython3 group.py ten.csv --by time --gap 20\npython3 group.py ten.csv --by time --gap 10\npython3 group.py --by time")
T4 = step("A good list and an old list", 5,
    ["Run the first line of the box, and look for the two split alarms.",
     "Run the second line for the full night.",
     "Run the third line. `sed` copies the list and changes some words: in the old list, `mail-1` to `mail-3` stand in rack-7.",
     "Run the last line with the old list. Compare the numbers of hidden alarms."],
    "`hidden: 0, split: 2`, then `hidden: 0, split: 21`. With the old list: `hidden: 3, split: 21`. The first group grows from 272 to 275, and no error comes.",
    "python3 group.py ten.csv --by time,place\npython3 group.py --by time,place\nsed -E 's/^(mail-[123]),rack-2/\\1,rack-7/' places.csv > old-places.csv\npython3 group.py --by time,place --places old-places.csv")
T5 = step("Find the limit", 5,
    ["Run the first line of the box. Look for the group in which the bank is hidden.",
     "Run the second line. Now the bank has its own line.",
     "Run the last two lines. For each one, read the hidden alarms first, and then the number of groups."],
    "With 0.5: 4 groups, 1 hidden. With 0.6: 5 groups, 0 hidden. With 0.4: 3 groups, 1 hidden, and 298 right. With 0.8: 24 groups, 0 hidden.",
    "python3 group.py --by time,place,words --like 0.5\npython3 group.py --by time,place,words --like 0.6\npython3 group.py --by time,place,words --like 0.4\npython3 group.py --by time,place,words --like 0.8")
T6 = step("The night that the rules do not know", 5,
    ["Run the first line of the box. Read only the groups. What do you think: how many faults are there?",
     "Run the second line. It shows the true causes.",
     "Run the last two lines. They use no list of places, for the second and then for the first night."],
    "6 groups that all say `cannot find the name`, and 76 split alarms. The truth is 94 `name server` and 2 `broken disk`. With no list: 0 hidden and 28 split in the second night, but 157 split in the first one.",
    "python3 group.py night2.csv --by time,place,words\nsort night2-causes.csv | uniq -c\npython3 group.py night2.csv --by time,words\npython3 group.py --by time,words")
T7 = step("The storm while it comes", 4,
    ["Run the first two lines of the box. They take only the first 24 alarms, so the first 17 seconds.",
     "Read the one line of the result. All 24 alarms have the same place, and the box is not in the list yet.",
     "Run the next two lines. They stop at the alarm of the box.",
     "Run the last line. It removes the files that you made."],
    "First 1 group with 24 alarms, and its name is only `web-17`. After 187 alarms, the first of 4 groups has the name `network box rack-7`.",
    "head -n 24 alarms.csv > early.csv\npython3 group.py early.csv --by time,place\nhead -n 187 alarms.csv > early.csv\npython3 group.py early.csv --by time,place,words\nrm -f early.csv old-places.csv")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact numbers and the code."
doc = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Three hundred alarms", "steps": [1, 4], "still": "4.96", "body": S0, "try": T0, "no_figure": "Four checks with the same properties are a table.",
     "q": "Why does the alarm that names the cause come so late?",
     "next": "How do you know which alarms belong to one cause?",
     "refs": [doc("Google: Monitoring distributed systems", SRE)]},
    {"h": "One cause, many alarms", "steps": [5, 8], "still": "8.96", "body": S1, "try": T1, "no_figure": "Three repairs with the same two numbers are a table.",
     "q": "How do you know which alarms belong to one cause?",
     "next": "How do you check a script that makes groups?",
     "refs": [doc("Google: Monitoring distributed systems", SRE)]},
    {"h": "The true causes by hand", "steps": [9, 10], "still": "10.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How do you check a script that makes groups?",
     "next": "What can a script see in the time of an alarm?",
     "refs": [doc("Python: the module csv", "https://docs.python.org/3/library/csv.html")]},
    {"h": "Group by time", "steps": [11, 14], "still": "13.96", "body": S3, "try": T3, "no_figure": "Three limits with the same three numbers are a table.",
     "q": "What can a script see in the time of an alarm?",
     "next": "If the time does not contain the cause, what does?",
     "refs": [doc("PagerDuty: Intelligent alert grouping", PD + "intelligent-alert-grouping")]},
    {"h": "Group by place", "steps": [15, 18], "still": "16.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "If the time does not contain the cause, what does?",
     "next": "What can you do with an alarm that names no place?",
     "refs": [doc("SRE book: Monitoring distributed systems", SRE)]},
    {"h": "Group by equal words", "steps": [19, 22], "still": "21.96", "body": S5, "figure": WAY, "try": T5,
     "q": "What can you do with an alarm that names no place?",
     "next": "Are these rules good for each night?",
     "refs": [doc("Python: sets and their operations", "https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset")]},
    {"h": "A second night, and AIOps", "steps": [23, 25], "still": "24.96", "body": S6, "try": T6, "no_figure": "Three rules and two nights are a table.",
     "q": "Are these rules good for each night?",
     "next": "Do you need a script, a product, or nothing of this?",
     "refs": [doc("Cisco: What is AIOps?", CISCO), doc("SRE book: Monitoring distributed systems", SRE)]},
    {"h": "When you need it", "steps": [26, 28], "still": "26.96", "body": S7, "try": T7, "no_figure": "Four cases with one answer each are a table.",
     "q": "Do you need a script, a product, or nothing of this?",
     "next": "This script reads alarms that somebody already sent. But what if the shop sells less and less, and no alarm comes? The lesson [Unusual or normal?](#d71) finds this in the numbers.",
     "refs": [doc("Alertmanager: grouping and inhibition", AM), doc("PagerDuty: Content-based alert grouping", PD + "content-based-alert-grouping"), doc("Datadog: Pattern-based correlation", DD), doc("Dynatrace: Event analysis and correlation", DT)]},
]

L = {
    "id": "d69", "format": 2, "title": "300 alarms, one incident", "minutes": 75, "film": "d69-concept", "terminal": {"dir": "alarm-storm", "branch": ""},
    "lead": "Max is on call for a bookshop. In four minutes, he gets 300 alarms with the names of healthy servers. For forty minutes, he does not see the one dead network box that makes most of them.",
    "goal": "By the end, you can put a storm of alarms into groups with a short script. You can also count how many alarms it puts in a wrong place, and say what AIOps is and what it is not.",
    "before": [
        {"id": "d49", "idea": "An alarm shows a symptom or a cause, and a person on call must act on it."},
        {"id": "d52", "idea": "Alertmanager makes one message from many alarms with an equal label."},
        {"id": "d15", "idea": "A Python script reads a file line by line and counts what it finds."}],
    "warmup": {
        "q": "In the same minute, 24 servers and one bank no longer answer. All 24 servers stand in one cupboard. How many faults do you look for first?",
        "options": ["25, one for each alarm", "One, because all alarms came at the same time", "Two: one for the cupboard, and one for the bank", "None, because so many alarms are a mistake of the watch program"],
        "answer": 2,
        "why": "The 24 servers have one thing in common: their place. So look at what stands in front of all of them. The bank does not stand in this cupboard. Only the time is the same, and the time alone is no proof."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the storm with a house. A water pipe breaks in the cellar, and many flats call the caretaker. The caretaker asks which pipe goes to all of them. In the same minute, one flat calls about a dark lamp, and this call belongs to a different fault. The picture stops at one place: the caretaker knows the pipes of the house, but a script knows only the list that you give it.",
    "in_your_world": "You meet this in a chat channel for alarms, when fifty red messages come in one minute. You meet it on the page of a cloud provider: one zone has a problem, and each of your services sends its own alarm. And you meet it in tools such as PagerDuty, Datadog or Dynatrace, where one card says \"34 alerts\". Open the card, and look for the alarm that does not belong.",
    "mistake": "The usual mistake is to be happy about the small number: \"We made one incident from 300 alarms.\" One group is easy to make, and it hides each second fault. So always give two numbers together: how many groups, and how many hidden alarms.",
    "compare": {
        "title": "Which rule sees what?",
        "head": ["Question", "Time", "Place", "Words"],
        "rows": [["What does it need?", "Only the clock", "A list: who stands where", "Only the text"],
                 ["When is it good?", "To begin a new group after a pause", "A fault of one rack, zone or server", "Many alarms from the same check"],
                 ["When is it wrong?", "Two faults come together", "The list is old, or all places need the same service", "Two different faults have similar texts"],
                 ["Its usual mistake", "Hidden alarms", "Split alarms", "Both, with a wrong limit"]],
        "note": "A place can also be a zone, a cluster or a customer. Use the thing that can break as a whole."},
    "worked": {
        "title": "Is the group of the page checks right?",
        "steps": [
            {"say": "With the limit 0.5, the ten alarms make 3 groups. The second one has three alarms.",
             "code": "$ python3 group.py ten.csv --by time,place,words --like 0.5\n   5  network box rack-7 does not answer\n   3  page check: /cart does not answer\n   2  mail-1: certificate is too old\n3 groups\nhidden: 1, split: 2, right: 7", "lang": "text"},
            {"say": "First, name the alarms of this group and their true causes.",
             "code": "box   page check: /cart\nbox   page check: /search\nbank  payment check: bank", "lang": "text"},
            {"say": "Most alarms of the group have the cause `box`. So the bank is hidden: 1."},
            {"say": "The cause `box` has a larger group already, with five alarms. So the two page checks are split: 2."},
            {"say": "All others are right: 10 minus 1 minus 2 is 7. The last line of the script says the same."},
            {"say": "Now the decision. The two split alarms cost one more line. The hidden one costs the fault of the bank. So change the limit."}]},
    "lab": {
        "title": "A list for the second night", "minutes": 20,
        "files": ["labs/alarm-storm/group.py", "labs/alarm-storm/places.csv", "labs/alarm-storm/night2.csv"],
        "run": "python3 group.py night2.csv --by time,place,words",
        "steps": ["Open `labs/alarm-storm`, and run the command above. Write down the hidden and the split alarms.",
                  "Ask a new question for this night: which service do all these machines need?",
                  "Make a new file, `needs.csv`, with the same form as `places.csv`. Each machine gets the name of the service that it needs, `dns-1`.",
                  "Run the script for the second night with `--by time,place --places needs.csv`. Which alarm stands in the first line now?",
                  "Run the first night with the same list and all three rules, and compare the hidden alarms. Then say when each list is right."],
        "hints": ["You need no editor for 60 lines. `cut -d, -f1 places.csv` prints all names of the machines.",
                  "Add the second part to each line: `cut -d, -f1 places.csv | sed 's/$/,dns-1/' > needs.csv`.",
                  "In the first night, the new list gives the mail servers and the web servers the same place."],
        "done_when": "The second night is one group with the first line `dns-1 does not answer`, 2 hidden and 0 split. The first night has 6 hidden alarms with this list. You can say why no list is right for each fault. At the end, delete `needs.csv`."},
    "drill": {
        "title": "Four alarms on paper", "minutes": 5,
        "prompt": "Close this page. Four alarms: `02:00:00 web-5 does not answer`, `02:00:30 db-1: disk is full`, `02:01:10 web-5: shop program does not answer`, `02:02:20 web-4 does not answer`. The disk is one fault, and the three others have the same cause. The limit is less than 60 seconds. Write the groups for the rule of the time, and count the hidden and the split alarms.",
        "answer": {"lang": "md", "src": "1. The pauses are 30, 40 and 70 seconds.\n2. 70 is more than the limit, so the last alarm starts a new group: 2 groups.\n3. The first group has web-5, db-1 and web-5. Most of it is the fault of the web servers, so the disk is hidden: 1.\n4. The last alarm has the same cause as the first group, but it stands alone: 1 split.\n5. Right: 4 - 1 - 1 = 2."}},
    "recap": ["One dead part can make hundreds of true alarms in less than five minutes. This is an alarm storm.",
              "The alarm that names the cause often comes late, because its check waits longer.",
              "First write the true causes of some alarms by hand. Without them, you cannot count a mistake.",
              "The same time is no proof of the same cause. Ask what stands in front of all these machines.",
              "A hidden alarm is worse than a split one: nobody looks for the second fault.",
              "Test the rules with a night that they do not know. AIOps shows a pattern, and a person decides."],
    "quiz": [
        {"q": "A tool makes one group from 500 alarms. Its page says: \"noise reduced by 99.8 percent\". What do you ask first?",
         "options": ["How many seconds did the tool need?", "How many alarms in the group have a different cause?", "How many servers sent an alarm?", "Can the tool also delete the 500 alarms?"], "answer": 1,
         "why": "One group is easy to make: take a time window of one hour. The number of groups says nothing about the hidden alarms, and a hidden alarm can be a second fault."},
        {"q": "Two texts: `file-1: disk is full` and `file-2: disk is full`. What is their likeness?",
         "options": ["1", "0.75", "0.6", "0.5"], "answer": 2,
         "why": "In both: disk, is, full. This is 3. All words: file-1, file-2, disk, is, full. This is 5. 3 divided by 5 is 0.6."},
        {"q": "A server moves from rack-2 to rack-7. Nobody changes `places.csv`. Then the network box of rack-7 dies. What does the script do with the alarms of this server?",
         "options": ["It puts them into a group for rack-2, and gives no error", "It stops with an error", "It puts them into the group of rack-7", "It leaves them out of the result"], "answer": 0,
         "why": "The script believes the list. The alarms are split from the group of rack-7, and nothing shows that the list is old."},
        {"q": "All apps of a company use one sign-in service. It dies. Each alarm has a label with the team of the app, and you group by this label. What do you get?",
         "options": ["One group, because the cause is one service", "No group, because a team is not a place", "One group for each team, and none of them shows the common cause", "One group for each alarm"], "answer": 2,
         "why": "This is the second night again. The label fits the people, but not the fault. A list of who needs whom, or an alarm of the sign-in service itself, shows the common cause."},
        {"q": "Alertmanager groups by the label `alertname`. 24 alarms `ServerDown` and 6 alarms `CertificateOld` come together. How many messages go out first?", "from": "d52",
         "options": ["1", "2", "24", "30"], "answer": 1,
         "why": "Each different value of the label makes one group, and each group is one message. Here, the label has two values."}],
    "terms": [
        {"term": "Alarm storm", "plain": "Hundreds of alarms close together, for example 300 in four minutes, usually from one or a few faults."},
        {"term": "Incident", "plain": "In this lesson: one cause together with all the alarms that it makes."},
        {"term": "Rack", "plain": "A tall cupboard for servers in a data center. One network box connects its servers with all others."},
        {"term": "Hidden alarm", "plain": "An alarm in a group where most alarms have a different cause, so nobody looks at it."},
        {"term": "Split alarm", "plain": "An alarm with the same cause as a group, but outside of it."},
        {"term": "Likeness", "plain": "How equal two texts are, from 0 to 1: the words in both, divided by all words. The usual name is Jaccard index."},
        {"term": "Inhibition", "plain": "A rule of Alertmanager: while one alarm is there, certain other alarms send no message."},
        {"term": "AIOps", "plain": "Artificial intelligence for IT operations: programs look for a pattern in many signals, and a person decides."}],
    "commands": [
        {"cmd": "python3 group.py ten.csv --by time", "what": "Group the ten alarms by time, and count the mistakes."},
        {"cmd": "python3 group.py --by time,place,words --like 0.6", "what": "Group the 300 alarms with all three rules."},
        {"cmd": "python3 group.py --by time --gap 20", "what": "Use a shorter pause: 20 seconds."},
        {"cmd": "python3 group.py night2.csv --by time,place --places needs.csv", "what": "Use a different list."},
        {"cmd": "paste -d ' ' ten-causes.csv ten.csv", "what": "Put the lines of two files side by side."},
        {"cmd": "cut -c1-5 alarms.csv | sort | uniq -c", "what": "Count the alarms of each minute."}],
    "explain_back": {
        "prompt": "A colleague says: \"All 300 alarms came in the same four minutes, so it was one fault.\" Explain in four sentences why this is not safe.",
        "answer": "The same time only shows that things occurred together, and in each four minutes some other thing can break too. In this night, seven alarms had two other causes: an old certificate and a bank that did not answer. If we put them into the same group, we repair the network box and nobody looks at them. So we ask what all these alarms have in common, such as the rack, and we count how many alarms do not fit."},
    "interview": [
        {"q": "How do you reduce alarm noise after a large fault?",
         "a": "I group the alarms by the thing that can break as a whole, for example the rack, the zone or the cluster. For this, each alarm needs a label with its place. Then I mute the alarms behind a dead part with an inhibition rule. After each storm, I check which alarms had a different cause, because a group can hide a second fault."},
        {"q": "What is AIOps, and where do you not trust it?",
         "a": "AIOps means that programs look for a pattern in alarms, numbers and logs, sometimes with a model that learned from old data. It is good for a first guess: these alarms belong together, look here first. I do not trust it as a proof of the cause, and I do not let it close alarms alone. I test it with old nights whose causes I know."},
        {"q": "Your grouping rule was perfect for the last incident. Is it good?",
         "a": "I do not know yet, because I made the rule with this incident. I test it with other incidents that it does not know, and I count hidden and split alarms for each one. A rule for racks can fail completely when a shared service such as DNS is down."},
        {"q": "Why does the alarm of the real cause often come late?",
         "a": "Each check has its own interval and its own number of retries. A check of a network device often waits for some missed answers, so that one lost packet wakes nobody. The checks behind the device can ring after the first miss. So the order of the alarms is not the order of the faults."}],
    "deeper": {"minutes": 6, "body": """How does the script choose the alarm that you read first? The first alarm in time is a bad choice, because the quick checks ring first. So the script looks for an alarm that names the place itself:

```python group.py:2
""" + part("    # Read first", "if groups[6:]") + """
```

For the group of rack-7, `top` has one alarm: `network box rack-7 does not answer`. For the certificates, no alarm names `rack-2`, so `top` is empty and the oldest alarm stands there.

This is a guess with a reason: a fault of the whole place explains the faults of all machines in it. A fault of one machine does not explain the other 23.

The guess can be wrong. If the alarm of the box is itself a false alarm, it still goes to the top. And before this alarm comes, the name of the group is only its first server. The box "The storm while it comes" shows it: after 17 seconds, the line has 24 alarms and the name `web-17`. But one group with 24 servers from one rack already says enough.

A better script prints the place in each line. The change is small: add `g[0]["place"]` to the `print`.

One more limit. The script reads a file after the night. A live tool must decide when each alarm comes, and it cannot take an alarm back out of a message that went out. So live tools wait before the first message. In Alertmanager, this is `group_wait`, normally 30 seconds."""},
    "sources": [
        {"title": "Alertmanager: grouping and inhibition", "url": AM},
        {"title": "SRE book: Monitoring distributed systems", "url": SRE},
        {"title": "Cisco: What is AIOps?", "url": CISCO},
        {"title": "PagerDuty: Intelligent alert grouping", "url": PD + "intelligent-alert-grouping"},
        {"title": "Dynatrace: Event analysis and correlation", "url": DT}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d69.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d69.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (4, 5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "alarm-storm"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
