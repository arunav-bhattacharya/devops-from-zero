"""Lesson d71, "Unusual or normal?", one part for each chapter of the film. Run: python3 redo/brief/gen/d71.py

Each output comes from a run of labs/normal-or-not (Python 3.15.3, no package). The commands and the logs: redo/brief/runs/d71/
(film, boxes, extra, seeds, sql, prom). The film: videos/story/d71. The orders are invented by make_orders.py, and the page says so.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d71_fig import DAY
LAB = ROOT.parent / "labs/normal-or-not"
PY = (LAB / "normal.py").read_text()
fn = lambda name: re.search(rf"^def {name}\(.*?(?=\n\n\n)", PY, re.S | re.M)[0]
MAD = "https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm"
OUT = "https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm"
DD, CW = "https://docs.datadoghq.com/monitors/types/anomaly/", "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html"
DT = "https://docs.dynatrace.com/docs/dynatrace-intelligence/reference/ai-models/seasonal-baseline"
GR = "https://grafana.com/docs/grafana-cloud/ai-tools/dynamic-alerting/forecasting/holidays-and-seasonality/"
PROM, SRE = "https://prometheus.io/docs/prometheus/latest/querying/basics/", "https://sre.google/sre-book/monitoring-distributed-systems/"
SERIES = "https://www.postgresql.org/docs/18/functions-srf.html"

S0 = """Look at the number of a good hour before you set a limit. Then look at the number of a bad hour. If the two can be equal, one limit is not enough.

These are hours from the example shop of this lesson:

| Hour, and how the shop was | Orders | Rings below 1? | Rings below 5? |
|---|---|---|---|
| Monday 28 September, 10:00, broken | 3 | no | yes |
| Monday 21 September, 10:00, healthy | 24 | no | no |
| Monday 21 September, 03:00, healthy | 2 | no | yes |
| Sunday 4 October, 03:00, healthy | 0 | yes | yes |

The limit 1 is silent in the bad hour, and it rings in a good night. The limit 5 finds the bad hour, but it rings in each night. A number between them has the two problems at the same time.

A rule with one number for all hours has a *fixed limit*. It is a good rule when the number means the same at each hour. Orders are different, because people sleep, work and eat at certain hours.

Why did no other alarm ring? The shop answered each request, and each page had the code 200. For the server, a page with the words "sold out" is a success. Only a number of the business shows this fault. So watch at least one such number: orders, sign-ins, bookings or payments."""

S1 = """Take the middle value when you want to know what is usual. Put the numbers in order, and take the one in the middle.

| Five Mondays at ten | Average | Middle |
|---|---|---|
| 24, 26, 20, 27 and a holiday with 3 | 20 | 24 |
| The same, but the holiday has 0 | 19.4 | 24 |
| The same, but the holiday is a normal 22 | 23.8 | 24 |

The average uses the size of each number. So one strange number moves it. The middle uses only the order: how many numbers are smaller, and how many are larger. The name of the middle value is **median**.

With an even count, two numbers stand in the middle. Then take the value halfway between them. For 3, 20, 24 and 26, this is 22.

The median has a limit too. It holds as long as fewer than half of the numbers are strange:

These are eight example Mondays, and more and more of them have only 3 orders:

| Bad Mondays of eight | Usual number (median) | Limit of the band |
|---|---|---|
| 0 | 24 | 16.5 |
| 1 | 23 | 14 |
| 3 | 21.5 | 3.5 |
| 5 | 3 | below zero |

With three bad Mondays, the median is still good, but the limit is almost at the bad number. With five, the script thinks that 3 is usual. So keep the bad weeks out of the old numbers.

Why eight weeks, and not three or fifty? With few old Mondays, one or two strange ones move the middle far. With very many, the oldest ones come from a time in which the shop was different: other prices, other customers, another season. Eight is a choice between these two."""

S2 = """Make one file with one line for each hour. Then each later step is only counting.

```csv orders.csv
2026-10-04 Sun 21:00,6
2026-10-04 Sun 22:00,0
2026-10-04 Sun 23:00,2
```

`21:00` is the hour from 21:00 to 22:00. So its number is complete only at 22:00. The file has 12 weeks x 7 days x 24 hours = 2,016 lines.

These orders are not from a real shop. The script `make_orders.py` invents them: 1,000 customers, and each one orders with a small chance, which depends on the hour. We wrote the bad hours and two holidays by hand. So we know the truth, and you can count mistakes.

For your own app, the numbers come from the database. There is one trap. A normal count with `GROUP BY` gives no line for an hour with no order. But the hour with zero orders is the one that you need most:

```text
hour              orders
2026-10-04 02:00  2
2026-10-04 04:00  1
```

The hour 03:00 is missing. So first make a list of all hours, and then count the orders for each one. In PostgreSQL, `generate_series` makes this list:

```sql hours.sql:2
SELECT to_char(h, 'YYYY-MM-DD Dy HH24:MI') || ',' || count(o.id)
FROM generate_series(timestamp '2026-10-04 02:00',
                     timestamp '2026-10-04 04:00',
                     interval '1 hour') AS h
LEFT JOIN orders o ON date_trunc('hour', o.created) = h
GROUP BY h ORDER BY h;
```

`LEFT JOIN` keeps each hour of the list, also when no order fits. We ran it with three orders in PostgreSQL 18:

```text
2026-10-04 Sun 02:00,2
2026-10-04 Sun 03:00,0
2026-10-04 Sun 04:00,1
```

Use the local time of your customers, and not UTC. When the clocks change, people still eat lunch at twelve."""

S3 = """Calculate the band in four steps. This is the hour of the film, Monday at ten:

| Step | Calculation | Result |
|---|---|---|
| Usual number | middle of 3, 20, 21, 24, 24, 26, 27, 28 | 24 |
| Distances from 24 | 0, 0, 2, 3, 3, 4, 4, 21 | |
| Spread | middle of the distances | 3 |
| Band | 24 - 3 x 3 to 24 + 3 x 3 | 15 to 33 |

In the script, this is one function. It gives back the usual number, the spread and the lower edge:

```python normal.py:4
""" + fn("normal") + """
```

`abs` gives the distance with no minus sign. `a.smallest` is the smallest spread, 2, and `a.spreads` is the number of spreads, 3.

What happens with averages? For the same eight Mondays, the average is 21.6, and the average distance is 5.2. So the limit is 6, not 15. One holiday in the old numbers makes the alarm almost deaf: a Monday with 7 orders is then normal.

*Spread* is a name of this lesson. The usual name is *median absolute deviation*, or MAD. The handbook of NIST, the standards office of the USA, says why people use it: extreme values change it much less than an average.

Why a smallest spread? Look at Monday at seven. The old numbers are 13, 13, 13, 14, 3, 11, 14 and 12. The middle distance is only 1, so the limit is 10. With the smallest spread of 2, it is 7. Eight numbers can be almost equal only by chance, and then the band is too narrow.

Why 2, and not 1 or 3? From 08:00 to 22:00, 270 of the 392 hours of our file have a spread of 2 or more. So a smaller one is usually chance. A larger one makes the script blind in more hours."""

S4 = """Count the mistakes of a rule on old weeks before a phone rings with it. For this, you need a list of the bad hours. `orders-faults.csv` has eight lines, and only the count reads it.

Each hour gets one of four results:

| | The rule rings | The rule is silent |
|---|---|---|
| The shop was broken | found | missed fault |
| The shop was healthy | false alarm | correct |

This is the result for the last four weeks, 672 hours:

| Rule | Alarms | False | Found, of 8 |
|---|---|---|---|
| Below 1 order | 56 | 53 | 3 |
| Below 5 orders | 236 | 228 | 8 |
| Below the band | 30 | 25 | 5 |

Read the two last columns together. The limit 5 finds each bad hour, and nobody can live with it. A rule that never rings has no false alarm, and it is of no use.

For each hour, the script takes only the eight weeks before this hour. It never uses a later number. In real life, the future is not in the file either.

The usual words for this in books are *false positive* for a false alarm and *false negative* for a missed fault."""

S5 = """Look at one false alarm before you change the rule. Its reason tells you what to change.

| False alarms | Reason | Change |
|---|---|---|
| 14 on one Thursday | a public holiday | a list of holidays |
| 11 in single hours | chance | wait for a second low hour |

`--twice` waits for the second low hour in a row. It costs one hour. The fault begins at 07:00, and the first alarm comes at 09:00. A third hour gives still fewer false alarms, but the phone rings at 10:00, and each hour costs orders.

With the two changes, 4 alarms are left, and none is false. Is the number 3 for the spreads right? The film counts it before the two changes: 48 false alarms with 2 spreads, 25 with 3, and 12 with 4. Now try the same with the two changes on:

| Spreads | False, this file | False, 200 files | Found, 200 files |
|---|---|---|---|
| 1 | 21 | 25 | 4.2 |
| 2 | 3 | 3.9 | 4.0 |
| 3 | 0 | 0.4 | 3.5 |
| 4 | 0 | 0.1 | 2.7 |

The last two columns are averages from 200 other files. They have the same faults, but other chance numbers. Found means: of 8 bad hours.

A wider band has fewer false alarms, and it finds less. With 4 spreads, the limit of Monday at ten is 24 - 4 x 3 = 12. So half of the 24 orders can go, and no alarm rings. No number is free of this. Choose with two questions: what does one false alarm cost, and what does one missed hour cost?

The zero in our file is a little lucky. We chose this file because its Mondays at ten are easy to calculate, and because the rule finds the Monday from its first hour. In the 200 other files, the rule gave 0 to 2 false alarms in four weeks. In one of them, it did not find the Monday at all. A real shop also has offers, seasons and a newsletter, so it gets more false alarms than this."""

S6 = """Ask of each alarm: in which hours can it never ring? Then you know what its silence means.

The lower edge of the band is zero or below when the usual number is 6 or less. No hour has fewer than zero orders, so the alarm is blind. In the last four weeks, these are 274 of 672 hours. But only 836 of the 6,638 orders came in them, about 13 percent.

The script also wants at least five old numbers for an hour. With five, two strange ones are never in the middle. With fewer, it does not check the hour.

Four cases need something else:

| Case | What the script does | What helps |
|---|---|---|
| Night | It can never ring | A check that buys one test product |
| New shop | It checks no hour | A fixed limit for the day |
| Holiday | It rings all day | A list of dates |
| Slow loss | It learns the loss | Compare full weeks |

The slow loss is the difficult one, because each single hour looks normal. In `slow.csv`, each week has about 4 percent fewer orders. After twelve weeks, a third is gone: 1,698 orders in the first week, 1,126 in the last one. The band moves down with them.

This is not a fault of the script. It compares with the last eight weeks, so it finds only what is sudden for these eight weeks. A slow change needs a longer look back, for example the same week of the last year."""

S7 = """Choose the smallest thing that finds your fault.

| Your number | Use |
|---|---|
| It means the same at each hour, for example a full disk | A fixed limit |
| You know the question: can a customer buy? | A check that asks it, every few minutes |
| It follows the hours and the days | A band for each hour of the week |
| Hundreds of such numbers | A product that makes the bands |

With Prometheus, a first version needs no script. `offset 1w` reads the value of one week ago:

```yaml one-week.yml:6
""" + (LAB / "one-week.yml").read_text().rstrip() + """
```

The rule rings when the last hour has less than half of the orders of the same hour one week ago, for one hour. It is simple, and it has a weak place: it compares with only one old value. When the last Monday was a holiday, its few orders are the comparison, and the rule can miss a fault all day. The median of eight weeks does not have this problem.

The products make the band for you. This is from their documentation, not from a test:

| Product | What it learns | Old data |
|---|---|---|
| Datadog | Hour, day or week, and a trend | At least 3 weeks for a weekly pattern |
| Amazon CloudWatch | Hour, day, week, and a trend | Up to 2 weeks |
| Dynatrace | Patterns such as working hours and weekends | The last 14 days |

Holidays stay your work. CloudWatch lets you leave out certain times when it learns. Grafana Cloud reads a calendar with your holidays.

Datadog says the same about chance as this lesson: when the time window of the alarm is too short, noise can make false alarms. It also has the choice of the slow loss. Its method `agile` follows a new level quickly. Its method `robust` keeps its band for longer, so a loss stays visible for longer."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("One number, two meanings", 4,
    ["Open the folder `labs/normal-or-not` in the terminal. Run the first line of the box. It shows the morning of the fault.",
     "Run the second line. It shows the same hours one week before.",
     "Run the last line for a healthy night. Look for a limit that is good for the night and for the morning."],
    "The fault: `3, 3, 2, 3, 3`, so 14 orders. One week before: `12, 21, 26, 24, 30`, so 113. The healthy night has `2, 2, 2, 2, 1`. A limit of 3 is silent for four of the five bad hours, and it rings in the full night.",
    "grep -E \"2026-09-28 Mon (07|08|09|10|11)\" orders.csv\ngrep -E \"2026-09-21 Mon (07|08|09|10|11)\" orders.csv\ngrep -E \"2026-09-21 Mon 0[0-4]\" orders.csv")
T1 = step("Average and middle", 4,
    ["Calculate the average and the middle of 24, 26, 20, 27 and 3 on paper.",
     "Run the first line of the box. `sort -n` puts numbers in order, and `sed -n 3p` prints the third line.",
     "Run the second line. `awk` adds the numbers and divides by their count.",
     "Run the last two lines. Here, the 3 is a 0."],
    "The middle is 24 in both cases. The average is 20 and then 19.4.",
    "printf \"%s\\n\" 24 26 20 27 3 | sort -n | sed -n 3p\nprintf \"%s\\n\" 24 26 20 27 3 | awk '{s += $1} END {print s / NR}'\nprintf \"%s\\n\" 24 26 20 27 0 | sort -n | sed -n 3p\nprintf \"%s\\n\" 24 26 20 27 0 | awk '{s += $1} END {print s / NR}'")
T2 = step("Look at the file", 4,
    ["Run the first line of the box. It counts all hours.",
     "Run the second line. It takes the day and the hour out of each line, and counts how many different ones there are.",
     "Run the third line. It shows all twelve Mondays at ten. Find the holiday and the fault.",
     "Run the last line for a Sunday night. Say what is usual there."],
    "2016 lines, and 168 different hours of the week. The Mondays at ten have 3 orders on `2026-08-31` (the holiday) and on `2026-09-28` (the fault). On Sundays at three, there are 0 to 2 orders.",
    "wc -l orders.csv\ncut -c12-20 orders.csv | sort -u | wc -l\ngrep \"Mon 10:00\" orders.csv\ngrep \"Sun 03:00\" orders.csv")
T3 = step("Check the script with your paper", 6,
    ["The eight Mondays at eleven are 26, 15, 23, 21, 6, 18, 23 and 30. Calculate the usual number, the spread and the limit on paper.",
     "Run the first line of the box, and compare.",
     "Run the second line for Monday at seven, and the third line with no smallest spread."],
    "Monday at eleven: usual 22, spread 4, limit 10. Monday at seven: spread 2 and limit 7. With `--smallest 0`: spread 1 and limit 10.",
    "python3 normal.py --show \"2026-09-28 Mon 11:00\"\npython3 normal.py --show \"2026-09-28 Mon 07:00\"\npython3 normal.py --show \"2026-09-28 Mon 07:00\" --smallest 0")
T4 = step("Count three rules", 5,
    ["Run the first line of the box. These are the bad hours that a person wrote down.",
     "Run the two fixed limits. Read only the last line of each output.",
     "Run the last line. Write the three pairs on paper: false alarms and found hours."],
    "Below 1: 53 false, 3 found. Below 5: 228 false, 8 found. The band: 25 false, 5 found.",
    "cat orders-faults.csv\npython3 normal.py --limit 1\npython3 normal.py --limit 5\npython3 normal.py")
T5 = step("Two changes, and the number of spreads", 6,
    ["Run the first line of the box. The false alarm of the Friday is only one order below its limit.",
     "Run the second line, and then the third one with the holidays.",
     "Run the last two lines with 1 and 4 spreads. Compare the false alarms and the found hours."],
    "16 alarms with 12 false, then 4 alarms with 0 false. With 1 spread: 25 alarms, 21 false. With 4 spreads: 4 alarms, 0 false. All of them find 4 of the 8 bad hours in this file.",
    "python3 normal.py --show \"2026-10-02 Fri 13:00\"\npython3 normal.py --twice\npython3 normal.py --twice --holidays holidays.txt\npython3 normal.py --twice --holidays holidays.txt --spreads 1\npython3 normal.py --twice --holidays holidays.txt --spreads 4")
T6 = step("Three times silent", 6,
    ["Run the first line of the box. In this hour, the payment service was down. Look at the limit.",
     "Run the next two lines. They make a new shop with only three weeks. How many hours does the script check?",
     "Run the fourth line for the shop that slowly loses orders.",
     "Run the last line. It adds the orders of each week, 168 lines at a time."],
    "First `limit -5.5` and `now: 0 normal`. Then `hours checked: 0` and `alarms: 0`. The slow shop has 2 alarms in four weeks, but its weeks go from 1698 down to 1126.",
    "python3 normal.py --show \"2026-09-23 Wed 03:00\"\nhead -n 504 orders.csv > new.csv\npython3 normal.py new.csv\npython3 normal.py slow.csv --twice\nawk -F, '{s += $2} NR % 168 == 0 {print NR / 168, s; s = 0}' slow.csv")
T7 = step("Test the rule for Prometheus", 5,
    ["Docker must run for this box. Open `one-week-test.yml`. Its numbers are invented: 24 orders in each hour for eight days, and then 3 in each hour.",
     "Run the first command of the box. It checks the form of the rule.",
     "Run the second command. The test wants no alarm one hour before the fault, and one alarm three hours after its start.",
     "Run the last line. It removes the file that you made in the box before."],
    "`SUCCESS: 1 rules found` and then `SUCCESS`. The test needs no running Prometheus.",
    "docker run --rm -v \"$PWD\":/w -w /w --entrypoint promtool \\\n  prom/prometheus:v3.16.0 check rules one-week.yml\ndocker run --rm -v \"$PWD\":/w -w /w --entrypoint promtool \\\n  prom/prometheus:v3.16.0 test rules one-week-test.yml\nrm -f new.csv")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact numbers and the code."
doc = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Fourteen orders", "steps": [1, 4], "still": "4.96", "body": S0, "try": T0, "no_figure": "Four hours with the same properties are a table.",
     "q": "Why did the alarm say nothing?",
     "next": "How do you find the usual number of one hour?",
     "refs": [doc("SRE book: Monitoring distributed systems", SRE)]},
    {"h": "The usual number", "steps": [5, 8], "still": "8.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "How do you find the usual number of one hour?",
     "next": "Where do the old numbers come from?",
     "refs": [doc("NIST: Measures of scale", MAD)]},
    {"h": "Twelve weeks in one file", "steps": [9, 10], "still": "10.96", "body": S2, "try": T2, "no_figure": "A file with equal lines is a block of text.",
     "q": "Where do the old numbers come from?",
     "next": "How far away from the usual number is still normal?",
     "refs": [doc("PostgreSQL: generate_series", SERIES)]},
    {"h": "The spread and the band", "steps": [11, 16], "still": "14.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "How far away from the usual number is still normal?",
     "next": "Is this rule better than the old one?",
     "refs": [doc("NIST: Measures of scale", MAD), doc("NIST: Detection of outliers", OUT)]},
    {"h": "Count the mistakes", "steps": [17, 21], "still": "21.96", "body": S4, "try": T4, "no_figure": "Three rules with the same three numbers are a table.",
     "q": "Is this rule better than the old one?",
     "next": "Why do 25 false alarms come, and what helps?",
     "refs": [doc("SRE book: Monitoring distributed systems", SRE)]},
    {"h": "Chance and holidays", "steps": [22, 24], "still": "23.96", "body": S5, "try": T5, "no_figure": "Four widths of the band with the same numbers are a table.",
     "q": "Why do 25 false alarms come, and what helps?",
     "next": "When does this alarm stay silent, although something is wrong?",
     "refs": [doc("Datadog: Anomaly monitor", DD)]},
    {"h": "Where it is blind", "steps": [25, 28], "still": "25.96", "body": S6, "figure": DAY, "try": T6,
     "q": "When does this alarm stay silent, although something is wrong?",
     "next": "Do you need this script, a product, or something simpler?",
     "refs": [doc("Grafana Cloud: Holidays and seasonality", GR)]},
    {"h": "When you need it", "steps": [29, 32], "still": "30.96", "body": S7, "try": T7, "no_figure": "Four cases with one answer each are a table.",
     "q": "Do you need this script, a product, or something simpler?",
     "next": "Now the phone rings at the right time. But who reads the logs at three in the morning? The lesson [An AI assistant for the night alarm](#d70) builds a helper for this, and a person still decides.",
     "refs": [doc("Prometheus: the offset modifier", PROM), doc("Datadog: Anomaly monitor", DD), doc("CloudWatch: Anomaly detection", CW), doc("Dynatrace: Seasonal baseline", DT)]},
]

L = {
    "id": "d71", "format": 2, "title": "Unusual or normal?", "minutes": 80, "film": "d71-concept", "terminal": {"dir": "normal-or-not", "branch": ""},
    "lead": "At noon, Adam has 14 online orders in place of a hundred. His shop says \"sold out\" for most tools, and no alarm rings. The alarm waits for an hour with zero orders, and two or three still come.",
    "goal": "By the end, you can calculate what is normal for each hour of the week, and count the false alarms of your rule. You can also say when this method is wrong.",
    "before": [
        {"id": "d49", "idea": "An alarm must show what customers feel, and a person must act on it."},
        {"id": "d51", "idea": "A query asks Prometheus for a number, for example the orders of the last hour."},
        {"id": "d69", "idea": "Write down the true causes first. Then count the mistakes of a rule."}],
    "warmup": {
        "q": "A bakery sold 40 rolls by ten in the morning. Is this a problem?",
        "options": ["Yes, 40 is a small number", "No, 40 is more than zero", "You cannot say it before you know the day and the usual number", "Only if the bakery is closed"],
        "answer": 2,
        "why": "On a normal Tuesday, 40 can be usual. On a Saturday with 80 as usual, it is strange. A number alone has no meaning. You need the usual number of the same moment."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the alarm with a baker. By ten on a Saturday, 80 rolls are usually gone, and by ten on a Tuesday only 40. So the baker compares a Saturday only with other Saturdays. The picture stops at one place: the baker looks out of the door and reads the calendar. The script knows only old numbers, so a holiday looks like a fault until you give it a list.",
    "in_your_world": "You meet this on each page with a wavy line: requests, sign-ins, sold tickets. You meet it when a team turns an alarm off, because it rings each night. And you meet it as a gray band around a line in Datadog, CloudWatch or Grafana. Ask then: from which weeks does this band come, and was one of them bad?",
    "mistake": "The usual mistake is to test a rule only with the day of the fault: \"It finds our Monday, so it is good.\" A limit of 5 finds this Monday too, and it gives 228 false alarms in four weeks. So always give two numbers together: how many bad hours it found, and how many false alarms came.",
    "compare": {
        "title": "Which check finds what?",
        "head": ["Question", "Fixed limit", "Band for each hour", "A test purchase"],
        "rows": [["What does it need?", "One number", "At least five old weeks", "A program that acts as a customer"],
                 ["When is it good?", "The number means the same at each hour", "The number follows people", "You know what must work"],
                 ["When is it wrong?", "Day and night are different", "Night, holiday, new shop, slow loss", "The fault is in a product that it does not buy"],
                 ["Does it say what is broken?", "Sometimes", "No, only that something is unusual", "Yes"]],
        "note": "They do not replace each other. Many teams use the test purchase first and the band as a second net."},
    "worked": {
        "title": "Is a Monday with 9 orders at eleven unusual?",
        "steps": [
            {"say": "Put the eight old Mondays at eleven in order. The two in the middle are 21 and 23, so the usual number is 22.",
             "code": "old:    26 15 23 21 6 18 23 30\nsorted: 6 15 18 21 23 23 26 30", "lang": "text"},
            {"say": "Now the distances from 22, in order. The two in the middle are 4 and 4, so the spread is 4.",
             "code": "1 1 1 4 4 7 8 16", "lang": "text"},
            {"say": "The limit is 22 minus three times 4. This is 10. With 9 orders, the hour is too low."},
            {"say": "Compare with ten o'clock. There, the spread is 3 and the limit is 15. An hour that jumps more gets more room."},
            {"say": "Is the shop broken? You do not know yet. 9 is one below the limit, so wait for the next hour."}]},
    "lab": {
        "title": "Too many orders", "minutes": 25,
        "files": ["labs/normal-or-not/normal.py", "labs/normal-or-not/orders.csv", "labs/normal-or-not/holidays.txt"],
        "run": "sed -E 's/^(2026-10-01 Thu 1[56]:00),.*/\\1,80/' orders.csv > cheap.csv",
        "steps": ["Open `labs/normal-or-not`, and run the command above. In the new file, a drill costs one cent on a Thursday, and 80 orders come at 15:00 and at 16:00.",
                  "Run `python3 normal.py cheap.csv --twice --holidays holidays.txt`. Does an alarm come for this Thursday?",
                  "Copy the script: `cp normal.py both.py`. Change the copy so that it also rings above the upper edge of the band.",
                  "Run your copy with `cheap.csv`, with `--twice` and the holidays. Look at the false alarms with your own eyes, because this file has no list of bad hours.",
                  "Run your copy with `orders.csv`, and count the false alarms. Say if the upper edge is worth it for Adam."],
        "hints": ["`normal(old)` gives three numbers. The upper edge is the usual number plus the distance from it to the lower edge.",
                  "Before the line `low = n < limit`, calculate `usual, spread, edge = normal(old)`.",
                  "Then write `low = n < limit or n > 2 * usual - edge`."],
        "done_when": "The first run says `alarms: 4`, and none is on the Thursday. Your copy says `alarms: 10` for `cheap.csv`, and two of them are Thursday at 15:00 and 16:00 with 80 orders. For `orders.csv`, it has 7 alarms and 3 false ones. One false alarm is the Monday at 12:00: after the repair, many orders came. At the end, delete `cheap.csv` and `both.py`."},
    "drill": {
        "title": "Five Tuesdays on paper", "minutes": 5,
        "prompt": "Close this page. Five old Tuesdays at noon had 30, 34, 31, 8 and 33 orders. Calculate the usual number, the spread, and the limit with three spreads. The smallest spread is 2. Today, 20 orders came. Is it unusual?",
        "answer": {"lang": "md", "src": "1. In order: 8, 30, 31, 33, 34. The middle is 31.\n2. The distances from 31: 1, 3, 0, 23, 2. In order: 0, 1, 2, 3, 23. The middle is 2.\n3. The spread is 2, so it is not below the smallest spread.\n4. The limit is 31 - 3 x 2 = 25.\n5. 20 is below 25, so the hour is unusual. Look at it, and wait for the next hour before you wake somebody."}},
    "recap": ["The same number can be good in the night and bad in the morning. So one fixed limit does not fit all hours.",
              "Compare an hour with the same hour of the last weeks.",
              "The middle value (median) says what is usual, and one strange day does not move it much.",
              "The spread says how much an hour usually moves. The band is the usual number, plus and minus three spreads.",
              "Count false alarms and missed faults on old weeks before a phone rings with your rule.",
              "The method is blind at night, in a new shop and in a slow loss. A holiday looks like a fault."],
    "quiz": [
        {"q": "The old numbers of an hour are 10, 12, 11, 90 and 13. A newsletter made the 90. What is the usual number?",
         "options": ["27.2", "12", "90", "11"], "answer": 1,
         "why": "In order: 10, 11, 12, 13, 90. The middle is 12. The average is 27.2, and no hour ever had about 27."},
        {"q": "The usual number of an hour is 40, and the spread is 5. The limit uses three spreads. Which number rings first when the orders fall?",
         "options": ["34", "30", "25", "24"], "answer": 3,
         "why": "The limit is 40 - 3 x 5 = 25. The script rings below the limit. 25 is still in the band, and 24 is not."},
        {"q": "An alarm with a band is silent for a week of nights. What do you know about these nights?",
         "options": ["The shop was healthy", "Nothing, until you know if it can ring at night at all", "The band is too narrow", "No customer came"], "answer": 1,
         "why": "With a small usual number, the lower edge is below zero. Then even zero orders are in the band. The script prints how many hours can never ring."},
        {"q": "Since eight weeks, a search engine shows the shop a little lower each week. The orders fall by 3 percent each week. What does the band do?",
         "options": ["It moves down too, so usually no alarm comes", "It rings in each hour", "It rings in the first week", "It stays where it was eight weeks ago"], "answer": 0,
         "why": "The band comes from the last eight weeks, so it learns the loss as normal. Compare full weeks, and look far back."},
        {"q": "The query `rate(shop_orders_total[5m])` gives one row for each copy of the shop. What do you add to get one number for the full shop?", "from": "d51",
         "options": ["`offset 1w`", "`by (instance)`", "`sum(...)` around it", "a second `rate`"], "answer": 2,
         "why": "`sum` adds the rows. A band for one copy makes little sense, because a copy can go away at each new version."}],
    "terms": [
        {"term": "Fixed limit", "plain": "One number for all hours. The alarm rings when the value is below it, or above it."},
        {"term": "Median", "plain": "The middle value: put the numbers in order, and take the one in the middle."},
        {"term": "Spread", "plain": "In this lesson: how far a value usually is from the usual number. The usual name is median absolute deviation (MAD)."},
        {"term": "Band", "plain": "The values that are normal for one hour, from a lower edge to an upper edge."},
        {"term": "Anomaly", "plain": "A value outside of the band. It is unusual, but it is not always a fault."},
        {"term": "False alarm", "plain": "The alarm rings, and nothing is broken."},
        {"term": "Missed fault", "plain": "Something is broken, and the alarm is silent."},
        {"term": "Hour of the week", "plain": "One of 168 hours, for example Monday at ten. Each one has its own usual number."}],
    "commands": [
        {"cmd": "python3 normal.py --show \"2026-09-28 Mon 10:00\"", "what": "Show the calculation for one hour."},
        {"cmd": "python3 normal.py --limit 5", "what": "Use one fixed limit, and count its mistakes."},
        {"cmd": "python3 normal.py --twice --holidays holidays.txt", "what": "Use the band, wait for two low hours, and leave out the holidays."},
        {"cmd": "python3 normal.py --spreads 4 --smallest 1", "what": "Change the width of the band and its smallest spread."},
        {"cmd": "grep \"Mon 10:00\" orders.csv", "what": "Show the same hour of all weeks."},
        {"cmd": "sort -n numbers.txt | sed -n 3p", "what": "Print the middle of five numbers, with one number in each line."}],
    "explain_back": {
        "prompt": "A colleague says: \"Set the alarm to fewer than 5 orders in an hour, and we are safe.\" Explain in four sentences why this is not enough.",
        "answer": "At ten on a Monday, 24 orders are usual, so five orders are already a large fault, and a loss of half gives no alarm. At three in the morning, zero to two orders are usual, so the same limit rings each night. In our example, it gave 228 false alarms in four weeks, and after some nights nobody looks at the phone. So we compare each hour with the same hour of the last weeks."},
    "interview": [
        {"q": "How do you set an alarm for a number that follows the day and the week?",
         "a": "I compare the value with the same hour of the last weeks. The median of these values is the usual number, and the median of the distances says how much it moves. I ring when the value is some of these distances below the usual number for two hours. Before that, I run the rule over old weeks and count false alarms and missed faults."},
        {"q": "Why the median and not the average?",
         "a": "One holiday or one old fault in the history moves the average, and it makes the band much wider. The median uses only the order of the values, so one strange value moves it very little. It fails when about half of the old values are bad."},
        {"q": "Your anomaly alarm was silent, but the customers lost orders. What can be the reason?",
         "a": "It can be an hour in which the usual number is so small that even zero is normal. It can be a slow loss, which the band learned as normal. Or the old weeks had the same fault. So for the important path I also use a test purchase every few minutes."},
        {"q": "When do you not use anomaly detection?",
         "a": "When a fixed limit has a clear meaning, for example a disk that is 90 percent full, or an error budget. And when I can ask the question directly, for example if a customer can sign in. A band shows only that something is unusual. It does not show what is broken."}],
    "deeper": {"minutes": 6, "body": """How does the script find the same hour of another week? One week has 168 hours, and the file has one line for each hour. So the same hour of the week before is exactly 168 lines higher:

```python normal.py:3
""" + fn("earlier") + """
```

`range(8, 0, -1)` counts from 8 down to 1, so the oldest week comes first. The last line leaves out the holidays.

This is quick, but it needs a file with no hole. If one hour is missing, all later hours look at a wrong line, and no error comes. For your own data, check that the number of lines is a multiple of 24, or look the hours up by their names.

The change of the clocks makes such a hole each year. One night in spring has no hour from 02:00 to 03:00, and one night in autumn has it two times. The example file has no such night. For your own data, write a zero for the missing hour, and add the two equal hours. In these hours the alarm is blind anyway.

There is a second way to look at the night. The single hours are too small for a band, but the full night is not. Add the hours from 22:00 to 06:00 to one number for each night, and compare these sums. The price is the time: the alarm can ring only in the morning.

One more word about the number 3. In statistics, many people use a similar rule. The handbook of NIST marks a value as a possible outlier when 0.6745 x distance / MAD is more than 3.5. This is a distance of about 5.2 of our spreads. That rule wants to mark only values that are almost never chance. We ring earlier, and in place of a wide band we wait for a second hour."""},
    "sources": [
        {"title": "NIST handbook: Measures of scale (MAD)", "url": MAD},
        {"title": "Datadog: Anomaly monitor", "url": DD},
        {"title": "CloudWatch: Anomaly detection", "url": CW},
        {"title": "Dynatrace: Seasonal baseline", "url": DT},
        {"title": "Grafana Cloud: Holidays and seasonality", "url": GR}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d71.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d71.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (4, 5, 6, 7, 8): L["sections"][n - 1]["try"]["code"]["in"] = "normal-or-not"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
