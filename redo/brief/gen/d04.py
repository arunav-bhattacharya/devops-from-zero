"""Lesson d04, "Search in log files", one part for each chapter of the film. Run: python3 redo/brief/gen/d04.py

Each output comes from two runs, on the test Mac (macOS 27, BSD grep 2.6.0, less 668) and in a Debian 13 container (GNU grep 3.11, tail 9.7).
The scripts and the logs: redo/brief/runs/d04/ (film, more, extra, less, tail, boxes). The film: videos/story/d04. The files of the reader: labs/payment-log.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d04_fig import WINDOW
MAN = "https://man7.org/linux/man-pages/man1/"
LOGGING = "https://docs.python.org/3/howto/logging.html"

S0 = """You can calculate how long it takes to read a log. Do this before you start to scroll.

| Your window shows | Screens for 48,000 lines | At 7.5 seconds for each screen |
|---|---|---|
| 24 lines | 2,000 | 4 hours 10 minutes |
| 50 lines | 960 | 2 hours |
| 100 lines | 480 | 1 hour |

Max was on call. This means: for one night, his phone gets the messages about a problem of the shop, and he must act at once. So each minute of reading is a minute in which nobody can pay.

A larger window helps, but not enough. The log comes from the payment service. This is one program of the shop, and its only job is to ask the bank for the money. It writes 48,000 lines in one day, and a busy service writes many more.

On the test Mac, one search through the same file took less than 0.2 seconds. In a Linux container, it took 0.01 seconds or less.

You make this log on your computer. A script writes it, and the lines are the same each time. It makes the folder `bookshop`, which has the same files as `/var/log/bookshop` on the server of Max:

| File | What is in it | Its age |
|---|---|---|
| `payments.log` | 48,000 lines of the payment service | new |
| `shop.log` | 3 lines of the shop pages | 6 minutes |
| `mail.log` | 1 line | 9 hours |
| `stock.log` | 1 line | 26 hours |
| `old/payments-1126.log` | 1 line of the day before | 27 hours |

No service and no bank is behind these files. They are for practice."""

S1 = """Before you search, learn three facts about a log: which file, how large, and the form of one line.

Which file? Most programs on a Linux server write below `/var/log`. `find` looks through a folder and all folders in it. In the folder `bookshop`, the period means "start here":

```text
$ find . -name '*.log' -mmin -180
./payments.log
./shop.log
```

You can put more than one test in the command. A file must pass all of them:

| Test | Files that fit |
|---|---|
| `-name '*.log'` | the name ends with `.log` |
| `-mmin -180` | changed less than 180 minutes ago |
| `-mmin +180` | changed more than 180 minutes ago |
| `-mtime +0` | changed one full day ago, or more |
| `-size +1M` | larger than 1 MB |

Keep the quotes around `'*.log'`. Without them, the shell writes the names in place of the star before `find` starts. In a folder with more than one log, `find` then stops with an error.

How large is it? `wc -l payments.log` gives the number of lines.

Which form do the lines have? Look at a small part of the file:

| Command | What it shows |
|---|---|
| `head -n 3 payments.log` | the first 3 lines |
| `tail -n 2 payments.log` | the last 2 lines |
| `less payments.log` | one screen at a time |
| `cat payments.log` | all lines. Good for a short file |

These keys work in `less`:

| Key | What it does |
|---|---|
| space, `b` | one screen down, one screen up |
| `G`, `g` | the end, the start |
| `/refused`, then Enter | the next line with this text |
| `n` | the same search again |
| `q` | leave |

`less` does not read the full file before it starts, so it also opens a very large log at once.

Many programs use the same names for the levels. The documentation of Python gives this meaning:

| Level | Meaning |
|---|---|
| DEBUG | details for the developer |
| INFO | the program works as expected |
| WARNING | something unexpected occurred, but the program still works |
| ERROR | the program was not able to do one of its functions |
| CRITICAL | perhaps the program cannot continue |

Our payment service writes WARN for WARNING. Read some lines of a log first, then you know its words.

Many lines of this log say `health check ok`. A health check is a small question that another program asks again and again: do you still run? Here it comes every 4 seconds. The answer "ok" says only that the program runs. It does not say that a customer can pay: in the night of Max, the answer was "ok" for the full two hours."""

S2 = """Start with a value that you know, for example the number of an order. A word such as "error" is a guess about the text of the developer.

The form of the command is `grep`, options, the pattern in single quotes, the file:

```text
$ grep 'order=5521' payments.log
2026-11-27 22:08:07 INFO payments order=5521 received: 24.90 EUR
2026-11-27 22:08:07 INFO payments order=5521 not started: payments stopped
2026-11-27 22:09:42 INFO payments order=5521 not started: payments stopped
```

Make the pattern as exact as you can. `grep 5521 payments.log` finds one line more, from 21:00:50: `queue: 0 waiting, 5521 done`. This line has nothing to do with the order.

These options change the answer. We ran each of them on this log:

| Option | What it does | Example | Result |
|---|---|---|---|
| `-c` | counts the lines | `grep -c WARN payments.log` | 44 |
| `-i` | capital and small letters are the same | `grep -c -i error payments.log` | 0 |
| `-v` | takes the lines without the text | `grep -v -c 'health check' payments.log` | 31619 |
| `-n` | writes the number of the line | `grep -n 'all payments stopped' payments.log` | line 44613 |
| `-l` | writes only the names of the files | `grep -l 'order=5521' *.log` | 2 files |
| `-r` | looks in all folders below | `grep -r -l 'health check' .` | 3 files |

A search for WARN gives 44 lines. This is short enough to read, and the reason is in it. But 41 of them say only `bank is slow`. The order leads you to the reason with fewer lines.

When a search gives too many lines, take the noise out with `-v`. When it gives none, check the pattern before you believe it."""

S3 = """Use a regular expression when you know the shape of the text, but not the exact text. Write `-E` each time, then the signs have the meaning of this table.

| Sign | Meaning | Example |
|---|---|---|
| `[0-9]` | one digit | `552[0-9]` fits 5520 to 5529 |
| `+` | one or more | `[0-9]+` fits 7, 24 and 5521 |
| `{3}` | this many times | `2[0-9]{3} ms` fits `2140 ms` |
| `.` | one letter, digit or sign of any kind | `24.90` fits `24.90`, and also `24x90` |
| `.*` | any text, also no text | `22:0.*WARN` fits all between the two |
| `^` | the start of the line | `^2026-11-27` fits the lines of this day |
| `$` | the end of the line | `EUR$` fits the lines that end with EUR |
| `|` | or | `refused|expired` fits one of the two words |

A period is a sign too. For a real period, write `\\.`, or search with `-F`: then no sign has a special meaning.

With `-E`, the three words of Max give three lines:

```text
$ grep -n -E 'refused|expired|timeout' payments.log
14583:2026-11-27 11:17:42 WARN payments bank timeout: 3000 ms, second try
28184:2026-11-27 16:05:09 WARN payments bank timeout: 3000 ms, second try
44612:2026-11-27 22:00:03 WARN payments bank login refused: key expired
```

A Mac has the BSD version of `grep`, and most Linux servers have the GNU version. All commands of this page gave the same results with the two. One sign is different:

| Pattern | macOS | Debian |
|---|---|---|
| `grep -c -E '[0-9]+ EUR' payments.log` | 9141 | 9141 |
| `grep -c -E '\\d+ EUR' payments.log` | 9141 | 0 |

`\\d` means "one digit" in many programming languages. GNU `grep -E` does not know it, and it gives no error. Write `[0-9]`.

When you know the time, put it into the pattern. The next figure shows a pattern for ten minutes and one level:

```text
$ grep -E '^2026-11-27 22:0.*WARN' payments.log
2026-11-27 22:00:03 WARN payments bank login refused: key expired
```"""

S4 = """Read some lines before and after the line that you found. A log is in the order of time, so the lines before it can show the cause.

| Option | What it prints |
|---|---|
| `-B 2` | the line, and 2 lines before it |
| `-A 2` | the line, and 2 lines after it |
| `-C 2` | the line, and 2 lines on each side |

```text
$ grep -C 2 'key expired' payments.log
2026-11-27 22:00:01 INFO payments order=5508 paid: 19.95 EUR
2026-11-27 22:00:02 INFO payments order=5509 received: 18.50 EUR
2026-11-27 22:00:03 WARN payments bank login refused: key expired
2026-11-27 22:00:03 INFO payments all payments stopped
2026-11-27 22:00:03 INFO payments order=5509 not started: payments stopped
```

This has one limit. A service with many requests at the same time mixes their lines. Then the line before can belong to a different order. In this case, take the order number and search one more time.

After a repair, let the log prove it. `tail -n 1 -f payments.log` shows the last line and then waits for new ones. Ctrl+C stops it.

On a server, a log gets a new name when it is old or large, and an empty file starts with the old name. This is log rotation. It has two effects on your search:

| Case | What occurs | Use |
|---|---|---|
| `tail -f` runs while the file gets a new name | it stays with the old file and shows nothing new | `tail -F payments.log` |
| An old log is packed: `payments.log.2.gz` | `grep` reads the packed data and finds nothing | `zgrep 'key expired' payments.log.2.gz` |

We tested the two cases. `tail -F` showed the lines of the new file, and `tail -f` did not. In a packed copy of our log, `grep -c` gave 0 and `zgrep -c` gave 1.

A new key repairs this night. For the next one, write the end date of the key into a calendar or an alarm. The lesson [SLOs, error budgets and alarms](#d49) shows which alarm wakes you."""

S5 = """Choose the tool by the number of lines and the number of servers.

| Your case | Use |
|---|---|
| One or two pages | `less`, and your eyes |
| One large file on one server | `grep` |
| The ten most frequent addresses in a log | `grep` with other small tools: [Pipes and small tools](#d05) |
| Many servers, or containers that go away | One place for all logs: [Logs beside the graphs with Loki](#d54) |
| You want to know it before your customers do | An alarm on a number, not a search |

`grep` has three answers, and two of them look the same on the screen. The exit code shows the difference. `echo $?` prints it, directly after the search:

| Exit code | Meaning |
|---|---|
| 0 | One line or more has the text |
| 1 | No line has the text |
| 2 | `grep` did not do its work, for example because the file is not there |

Quotes are a rule, not a habit of style. For the shell, the line `|` is a pipe: it gives the output of the program on the left to the program on the right. In quotes, the shell leaves it alone, and `grep` gets it as a part of the pattern. Without quotes, the shell looks for programs with the names `expired` and `timeout`:

```text
$ grep -E refused|expired|timeout payments.log
zsh: command not found: expired
zsh: command not found: timeout
```

On the test Mac, the command then waited. The first part, `grep -E refused`, had no file, so it read from the keyboard. If this occurs, press Ctrl+C.

And look at what your own app writes. A good line has the time, the level, the number of the order and the reason. It never has a password, a key or a full card number."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Make the log, and scroll for one minute", 4,
    ["Open the folder `labs/payment-log` in the terminal. Run the first line of the box: it makes the logs.",
     "Run the second line. `less` opens the log.",
     "Press the space key for one minute, and look for the reason. Then read the time in the last line of your screen.",
     "Press `q` to leave."],
    "The script prints `made bookshop/payments.log: 48000 lines`. After one minute you are still in the day, far from ten in the evening.",
    "python3 make_log.py\nless bookshop/payments.log")
T1 = step("Learn three facts about the log", 4,
    ["Go into the new folder with `cd bookshop`. All commands from here on run in it.",
     "Run the first line of the box. It shows the logs that changed in the last three hours.",
     "Run the next line, and read the number.",
     "Run the last two lines. They show the start and the end of the log. How many hours are in this file?"],
    "`./payments.log` and `./shop.log`, then `48000`. The log goes from 06:00:00 to 00:12:00 of the next day, so it has a little more than 18 hours. If `find` shows no file, run `python3 ../make_log.py`, and try again.",
    "find . -name '*.log' -mmin -180\nwc -l payments.log\nhead -n 3 payments.log\ntail -n 2 payments.log")
T2 = step("Ask about one order", 4,
    ["Run the first two lines of the box. They look for the word that Max tried first.",
     "Run the next two lines. Find the line that does not belong to the order.",
     "Run the fifth line. It counts the starts that the service refused.",
     "Run the last line. It shows which logs know this order."],
    "`0` and `0`. Then three lines, and four lines. The line with `queue` is about finished jobs. The count is `204`, and the last line gives `payments.log` and `shop.log`.",
    "grep -c ERROR payments.log\ngrep -c -i error payments.log\ngrep 'order=5521' payments.log\ngrep 5521 payments.log\ngrep -c 'not started' payments.log\ngrep -l 'order=5521' *.log")
T3 = step("Describe a shape", 5,
    ["Run the first line of the box. It counts the good payments of the day.",
     "Run the second line. It has three words, but no `-E`.",
     "Run the third line, with `-E` and `-n`.",
     "Run the last line. It looks only at the time from 22:00 to 22:09."],
    "`4497`, then no line, then three lines with the numbers 14583, 28184 and 44612. The last search gives one line: `bank login refused: key expired`.",
    "grep -c -E 'order=[0-9]+ paid' payments.log\ngrep 'refused|expired|timeout' payments.log\ngrep -n -E 'refused|expired|timeout' payments.log\ngrep -E '^2026-11-27 22:0.*WARN' payments.log")
T4 = step("See the first good payment", 5,
    ["Run the first line of the box, and read what happened in the same second as the warning.",
     "Run the second line. It shows one line and waits.",
     "Open a second terminal window in the same folder. Run the third line there. This is the service with its new key.",
     "Look at the first window. When order 5521 is paid, press Ctrl+C there.",
     "Run the last line in the second window. It makes the log new for the next part."],
    "Five new lines come in three seconds. The last one is `2026-11-28 00:13:04 INFO payments order=5521 paid: 24.90 EUR`.",
    "grep -C 2 'key expired' payments.log\ntail -n 1 -f payments.log\npython3 ../make_log.py --new-key\npython3 ../make_log.py")
T5 = step("Get the three answers of grep", 3,
    ["Run the first line of the box. The sign `;` puts two commands on one line.",
     "Run the second line. The pattern has a capital R.",
     "Run the last line. The name of the file is wrong."],
    "First the line with the reason, and `0`. Then only `1`. Then a message that the file does not exist, and `2`.",
    "grep 'refused' payments.log; echo $?\ngrep 'Refused' payments.log; echo $?\ngrep 'refused' payment.log; echo $?")

FILM = "The film and the lesson diagram show this picture already. The part adds tables and exceptions."
SECTIONS = [
    {"h": "One line of 48,000", "steps": [1, 4], "still": "2.96", "body": S0, "try": T0, "no_figure": "Three windows with the same properties are a table.", "terminal": {"dir": "payment-log", "branch": ""},
     "q": "Why do two hours of reading not find the line?",
     "next": "What is in a log, and which log is the correct one?",
     "refs": [{"title": "less: the manual page", "url": MAN + "less.1.html", "kind": "docs"}]},
    {"h": "What is in a log", "steps": [5, 9], "still": "5.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "What is in a log, and which log is the correct one?",
     "next": "How do you get only the lines that you need?",
     "refs": [{"title": "Python: when to use which level", "url": LOGGING, "kind": "docs"},
              {"title": "find: the manual page", "url": MAN + "find.1.html", "kind": "docs"}]},
    {"h": "Ask with grep", "steps": [10, 13], "still": "12.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How do you get only the lines that you need?",
     "next": "How do you search for a text that you do not know exactly?",
     "refs": [{"title": "grep: the manual page", "url": MAN + "grep.1.html", "kind": "docs"}]},
    {"h": "Describe a shape", "steps": [14, 16], "still": "16.96", "body": S3, "figure": WINDOW, "try": T3,
     "q": "How do you search for a text that you do not know exactly?",
     "next": "What happened around this line, and does the repair work?",
     "refs": [{"title": "grep: the manual page, basic and extended patterns", "url": MAN + "grep.1.html", "kind": "docs"}]},
    {"h": "The line and its neighbors", "steps": [17, 20], "still": "18.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "What happened around this line, and does the repair work?",
     "next": "When is a search in a file the wrong tool?",
     "refs": [{"title": "tail: the manual page, -f and -F", "url": MAN + "tail.1.html", "kind": "docs"}]},
    {"h": "When, dos and don\u2019ts", "steps": [21, 23], "still": "22.96", "body": S5, "try": T5, "no_figure": "Five cases with one answer each are a table.",
     "q": "When is a search in a file the wrong tool?",
     "next": "You found one line. But which address sends the most errors, and how many? For this, you connect small tools with a pipe. The lesson [Pipes and small tools](#d05) shows it.",
     "refs": [{"title": "grep: the exit status", "url": MAN + "grep.1.html", "kind": "docs"}]},
]

L = {
    "id": "d04", "format": 2, "title": "Search in log files", "minutes": 60, "film": "d04-concept", "terminal": {"dir": "bookshop", "branch": ""},
    "lead": "Since ten in the evening, nobody can pay in the shop. One line of 48,000 has the reason. A search for \"error\" finds nothing, because this line is only a warning. The right questions find it in one minute.",
    "goal": "By the end, you can find the correct log and get one line out of 48,000 with grep. You can also describe a text by its shape, and prove a repair with new lines of the log.",
    "before": [
        {"id": "d03", "idea": "A path is the address of a file, and `cd` changes the working directory."},
        {"id": "d03", "idea": "The shell writes the names in place of a star before the program starts."},
        {"id": "d03", "idea": "An option begins with a dash and changes how a program works."}],
    "warmup": {
        "q": "You want each line with `refused` or with `expired`. You type `grep 'refused|expired' payments.log`. The log has one line with these words. What does grep print?",
        "options": ["The line with the two words", "An error, because `|` is a pipe", "Nothing, and no error", "All lines of the log"],
        "answer": 2,
        "why": "Without `-E`, grep looks for the text `refused|expired`, with the vertical line in it. No line has this text, so the answer is empty. The part \"Describe a shape\" has the correct command."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares grep with a metal detector on a beach. The log is the beach, and the pattern is the setting of the detector. No sound can mean that no ring is there, or that the setting is wrong. This picture stops at one place: the detector only says where to dig, but grep shows the line itself.",
    "in_your_world": "You read a log in the page of a failed pipeline, with `docker logs web`, and with `kubectl logs web`. Each of them gives you text, so you can send it to grep: `docker logs web 2>&1 | grep -i refused`. In a code review, look at the log lines of your team. Can a person find one order in them, and does the line with the problem say the reason?",
    "mistake": "The usual mistake is to stop after an empty search for \"error\" and to say: the log is clean. Test your pattern first. Search for a text that is surely in the log, for example `INFO`. Then search for a value that you know: an order, a user, a time. Read the levels of the lines that you find, because the developer chose them.",
    "compare": {
        "title": "Three ways to look at the same log",
        "head": ["Question", "`less`", "`grep`", "`tail -f`"],
        "rows": [["What do you see?", "One screen", "The lines with your text", "The end, and each new line"],
                 ["48,000 lines?", "960 screens of 50 lines", "3 lines for our three words", "Only what comes now"],
                 ["Good for", "The form of a log you do not know", "A question", "A test after a repair"],
                 ["How does it end?", "With `q`", "By itself", "With Ctrl+C"]],
        "note": "Frequently you use them in this order: `less` to learn the form, `grep` to ask, `tail -f` to see that the repair works."},
    "worked": {
        "title": "Be grep for one minute",
        "steps": [
            {"say": "Your pattern is `order=[0-9]+ paid`, with `-E`. You take the first of these three lines.",
             "code": "2026-11-27 22:00:01 INFO payments order=5508 paid: 19.95 EUR\n2026-11-27 22:00:02 INFO payments order=5509 received: 18.50 EUR\n2026-11-27 22:00:03 WARN payments bank login refused: key expired", "lang": "text"},
            {"say": "You look for `order=` in line 1. It is there."},
            {"say": "Now you need one digit or more. You take 5, 5, 0 and 8. Then you need a space and `paid`. They come, so you print the line."},
            {"say": "Line 2 has `order=` and four digits too. But after the space comes `received`, not `paid`. You do not print it."},
            {"say": "Line 3 has no `order=`. You do not print it, and you do not say that you skipped it."},
            {"say": "Your answer has one line. With `-c`, you print only the number.", "code": "1", "lang": "text"}]},
    "lab": {
        "title": "Find the slow answers of the bank", "minutes": 12,
        "files": ["labs/payment-log/make_log.py"],
        "run": "python3 ../make_log.py",
        "steps": ["Go into the folder `labs/payment-log/bookshop`, and run the command above. It makes the log new.",
                  "Count the lines with the text `bank is slow`.",
                  "Find the orders where the bank needed 2000 milliseconds or more. Their lines end with a text such as `bank says yes in 2140 ms`. Write one pattern for this shape, and count the lines.",
                  "One order had the number 1500. Find its five lines, and write the price.",
                  "Find the two lines before the first `bank timeout`. Use its line number to check that you have the correct place."],
        "hints": ["2000 to 2999 has this shape: a 2, then three digits. The end of the line is `$`.",
                  "`grep -c -E 'yes in 2[0-9]{3} ms$' payments.log` counts them. For the last step, use `-B 2`, and `-m 1` to stop after the first result."],
        "done_when": "You have 41 lines in step 2, and 27 lines in step 3. Order 1500 has five lines and the price 32.00 EUR. The first timeout is line 14583, and the line before it is order 2464."},
    "drill": {
        "title": "Write the search from memory", "minutes": 4,
        "prompt": "Close this page. Write one command for the file `payments.log`: all lines with `refused`, `expired` or `timeout`, with the number of each line. Then write a second command: the line with `key expired`, and two lines on each side. Compare your commands with the answer.",
        "answer": {"lang": "bash", "src": "grep -n -E 'refused|expired|timeout' payments.log\ngrep -C 2 'key expired' payments.log"}},
    "recap": ["A log is a text file with one line for each event, and the newest line is at the end.",
              "The developer chooses the level of a line, so a large problem can be only a warning.",
              "`find` shows which logs changed, `wc -l` shows how large they are, and `less` shows the form of a line.",
              "`grep` prints the lines with your text. Start with a value that you know, such as an order number.",
              "A regular expression describes a shape. Without `-E`, signs such as `+` and `|` are normal text, and an empty answer is no proof.",
              "`-C 2` shows the lines around a result, and `tail -f` shows new lines after a repair."],
    "quiz": [
        {"q": "A colleague searches a log for `ERROR` and gets 0 lines. The users still have a problem. What do you do first?",
         "options": ["Search for a value of one user, such as the order number", "Say that the log is clean and look at the network", "Read the log from its first line", "Start the service again to get new lines"],
         "answer": 0, "why": "The level is a choice of the developer, so the reason can have the level WARN or INFO. A value of one user is in the log if the service saw this user, and its lines lead to the next question."},
        {"q": "You type `grep -c -E '\\d+ EUR' payments.log` on your Mac and get 9141. On a Debian server, the same file gives 0. Why?",
         "options": ["The server has no permission to read the file", "GNU grep counts only lines with ERROR", "GNU grep with `-E` does not know `\\d` as a digit", "The server shows the count only with `-n`"],
         "answer": 2, "why": "We measured this. `\\d` is not a part of the extended patterns, and GNU grep gives no error for it. `[0-9]` gave 9141 on the two systems."},
        {"q": "You found the line `bank login refused`. You want to know if the payments were good directly before it. Which option helps?",
         "options": ["`-v`", "`-l`", "`-A 3`", "`-B 3`"],
         "answer": 3, "why": "`-B 3` prints three lines before the result. `-A 3` prints the lines after it. In our log, the lines before show that order 5508 was paid two seconds before the warning."},
        {"q": "You run `tail -f payments.log` in the evening. At midnight the server gives the file a new name and starts an empty `payments.log`. What do you see after midnight?",
         "options": ["All lines, because `-f` follows the name", "No new lines, because `-f` stays with the old file", "An error, and `tail` stops", "The lines of the two files"],
         "answer": 1, "why": "`-f` keeps the file that it opened. `-F` follows the name, so it goes to the new file. On a server, use `-F`."},
        {"q": "The folder has four log files. You type `find . -name *.log`, with no quotes. What gets `find` from the shell?", "from": "d03",
         "options": ["The four names, because the shell replaces the star first", "The text `*.log`, because `find` has its own star", "Nothing, because the star is an error", "Only the first name"],
         "answer": 0, "why": "The shell writes the names in place of the star before the program starts. `find` expects one name after `-name`, gets four, and stops with an error. The quotes keep the star for `find`."}],
    "terms": [
        {"term": "Log", "plain": "A text file where a program writes one line for each event."},
        {"term": "Log level", "plain": "A word in the line that says how serious the event is for the program, for example INFO or WARN."},
        {"term": "grep", "plain": "A tool that prints each line with your text."},
        {"term": "Pattern", "plain": "The text or the shape that you search for."},
        {"term": "Regular expression", "plain": "A pattern that describes a shape, for example one or more digits."},
        {"term": "Context", "plain": "The lines before and after a result."},
        {"term": "find", "plain": "A tool that looks through folders and shows the files that fit, by name, age or size."},
        {"term": "Log rotation", "plain": "The log gets a new name when it is old or large, and an empty file starts."}],
    "commands": [
        {"cmd": "find /var/log -name '*.log' -mmin -180", "what": "Show the logs that changed in the last three hours."},
        {"cmd": "wc -l payments.log", "what": "Count the lines."},
        {"cmd": "less payments.log", "what": "Show the file one screen at a time. Leave with `q`."},
        {"cmd": "grep 'order=5521' payments.log", "what": "Print the lines with this text."},
        {"cmd": "grep -c -i error payments.log", "what": "Count the lines, with capital or small letters."},
        {"cmd": "grep -n -E 'refused|expired|timeout' payments.log", "what": "Search for one of three words, with line numbers."},
        {"cmd": "grep -C 2 'key expired' payments.log", "what": "Print the line and two lines on each side."},
        {"cmd": "tail -n 1 -f payments.log", "what": "Show the last line, then each new line. Stop with Ctrl+C."},
        {"cmd": "zgrep 'key expired' payments.log.2.gz", "what": "Search in a packed log."}],
    "explain_back": {
        "prompt": "A teammate says: \"I searched the log for error and got nothing, so the service is fine.\" Explain why this is not a proof, and what you do in place of it.",
        "answer": "An empty answer says only that no line has this text. The developer chooses the level and the words, so the reason can be in a line with WARN or INFO. I start with a value that I know, for example an order number, and read its lines. They give me the words for the next search. I also test my pattern with a text that is surely in the log."},
    "interview": [
        {"q": "A customer says that a payment failed at ten in the evening. How do you find the cause in the logs?",
         "a": "I ask for a value: the order number and the time. I find the log that changed in this time, and I search for the order number. Its lines tell me how far the order came. Then I search for the reason, with the time and words such as refused or timeout, and I read the lines around the result. After the repair, I follow the log and look for a good payment."},
        {"q": "What is the difference between `grep` and `grep -E`?",
         "a": "The two search line by line. With `-E`, the signs `+`, `?`, `|`, `{` and `(` have their special meaning directly. Without it, they are normal text, so a search with `|` can give an empty answer and no error. I use `-E` and single quotes for each pattern with such signs."},
        {"q": "What makes a log line useful?",
         "a": "It has a time, a level and the name of the service. It has a value to search for, such as an order number, and it says the reason in clear words. It has the same form each time, so that a program can read it. It has no secrets."},
        {"q": "When is grep on a server not enough?",
         "a": "When there are many servers, or when containers go away with their logs. Then a central system collects the logs, and I search there. And grep answers only when a person asks, so for a fast reaction I need an alarm on a metric."}],
    "deeper": {"minutes": 5, "body": """What if you do not know one order? Then ask the log for the first line of the problem. `-m 1` stops grep after one result:

```text
$ grep -m 1 'not started' payments.log
2026-11-27 22:00:03 INFO payments order=5509 not started: payments stopped
```

A log is in the order of time, so the first line of a problem stands near its cause. In our log, the cause is two lines above it.

You can also search in more than one log at the same time. Then grep writes the name of the file in front of each line:

```text
$ grep 'order=5521' *.log
payments.log:2026-11-27 22:08:07 INFO payments order=5521 received: 24.90 EUR
payments.log:2026-11-27 22:08:07 ... order=5521 not started: payments stopped
payments.log:2026-11-27 22:09:42 ... order=5521 not started: payments stopped
shop.log:2026-11-27 22:08:07 INFO shop order=5521 goes to payments
shop.log:2026-11-27 22:08:08 INFO shop order=5521 page: please try again later
```

We cut two long lines at the three dots. Now one number shows the way of an order through two services. This works only because the two services write `order=5521` in the same form. With many services, a request gets one number of its own at the start, and each service writes it. The lesson [Follow one request with OpenTelemetry](#d57) goes on from here.

Be careful with times when you compare two servers. One server can write the local time, and the other one UTC. Our log has no time zone in its lines, and this is a weak point. A better form is `2026-11-27T22:00:03Z`, where the Z means UTC."""},
    "sources": [
        {"title": "grep: the manual page", "url": MAN + "grep.1.html"},
        {"title": "find: the manual page", "url": MAN + "find.1.html"},
        {"title": "less: the manual page", "url": MAN + "less.1.html"},
        {"title": "tail: the manual page", "url": MAN + "tail.1.html"},
        {"title": "Python: Logging HOWTO, the levels", "url": LOGGING}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d04.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d04.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n, d in {1: "payment-log", 5: "bookshop"}.items(): L["sections"][n - 1]["try"]["code"]["in"] = d
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
