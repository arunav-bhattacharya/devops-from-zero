"""Lesson d15, "A script that tells the truth", one part for each chapter of the film. Run: python3 redo/brief/gen/d15.py

Each output comes from a run on the test Mac (macOS 27, uv 0.13.15 with Python 3.13.15, jq 1.7.1). The scripts and the logs:
redo/brief/runs/d15/ (film, step, tty, extra, boxes; github-*.log: the two runs on GitHub, 30 December 2026). The film: videos/story/d15. The files of the reader: labs/log-report.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d15_fig import CHECKS
LAB = ROOT.parent / "labs/log-report"
code = lambda name: (LAB / name).read_text().rstrip()
PY = "https://docs.python.org/3/library/"
GH = "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"

S0 = """A zero in a report has two meanings: the script found nothing, or the script read nothing. The first script of Helen shows the same text for both.

This is the complete file:

```python logsum.py:7
""" + code("steps/1-silent.py") + """
```

A line of the log has fields with spaces between them. `line.split()[8]` is the ninth field, the status. Each status from 500 to 599 is a server error.

The line `except Exception:` catches almost each error that Python knows, and `pass` does nothing with it. So these faults all give the same report:

| What occurs | What the script writes | Exit code |
|---|---|---|
| The log has no server error | `server errors: 0` | 0 |
| The log is in another folder | `server errors: 0` | 0 |
| Nobody can read the log | `server errors: 0` | 0 |

One more case is worse. If line 100 of the log has fewer fields, the loop stops there, and the script writes the errors of the first 99 lines. This number is not zero, so it looks even more correct.

The command `uv run` starts the script. If your computer does not have a correct Python, uv gets one."""

S1 = """Ask for the exit code with `echo $?`, directly after the command. `$?` keeps only the code of the last command, and `echo` is a command too.

```text
$ uv run logsum.py
server errors: 0
$ echo $?
0
$ echo $?
0
```

The second `0` is not the code of the script. It is the code of the first `echo`.

An exit code is a number from 0 to 255. Some numbers have a meaning in each terminal:

| Exit code | Meaning | We saw it with |
|---|---|---|
| 0 | Success | `grep` found a line |
| 1 | A failure, or "no" | `grep` found no line |
| 2 | The program did not do its work | `grep` with a file that is not there |
| 127 | The terminal does not know the command | a wrong name of a command |
| 130 | A person stopped the program with Ctrl+C | a program that got this signal |

A Python script ends with one of these codes:

- 0, when it comes to its last line.
- The number in `sys.exit(2)`, when it comes to this line.
- 1, when an exception stops it.

These programs read the code and nothing else: a pipeline, `&&` in the terminal, and the restart rule `on-failure` of Docker."""

S2 = """Catch the errors that you expect, each by its name. Let each other error stop the script.

This is the next version. Only the `except` block is different:

```python logsum.py:9
""" + code("steps/3-named.py") + """
```

Each error of Python has a name. Four names come frequently in a script that reads files:

| Name | What occurred |
|---|---|
| `FileNotFoundError` | The path does not exist |
| `PermissionError` | The file exists, but you cannot read it |
| `IsADirectoryError` | The path is a folder |
| `IndexError` | A line has fewer fields than you expect |

What happens with an error that you did not name? Python writes a traceback, the list of the lines that led to the error, and ends with 1. On the test Mac, the script without `try` wrote this (we made the path of the file shorter):

```text
$ uv run logsum.py
Traceback (most recent call last):
  File "logsum.py", line 2, in <module>
    with open("logs/access.log") as log:
         ~~~~^^^^^^^^^^^^^^^^^^^
FileNotFoundError: [Errno 2] No such file or directory: 'logs/access.log'
```

Read a traceback from the bottom. The last line has the name of the error, and the lines above it have the place.

The team uses three codes: 0 is good, 1 is a problem in the log, 2 means that the script did no work. This rule has one limit. An exception with no name in your code also ends with 1. The traceback on the screen shows the difference."""

S3 = """Write the result with `print(...)`, and each message with `print(..., file=sys.stderr)`. Then a person or a program can separate the two.

The signs of the terminal send each way to a different place:

| You write | The report goes to | The messages go to |
|---|---|---|
| `uv run logsum.py` | the screen | the screen |
| `uv run logsum.py > report.txt` | the file | the screen |
| `uv run logsum.py 2> messages.txt` | the screen | the file |
| `uv run logsum.py > all.txt 2>&1` | the file | the same file |

The number 2 in `2>` is the number of standard error. It has no relation to the exit code 2.

In the log of a pipeline, the order can surprise you. In a terminal, the report came first and the message second. When the output did not go to a terminal, the message came first:

```text
logsum: 4.6% is above the limit of 1.0%
238 requests, 11 server errors (4.6%)
```

The reason: Python keeps standard output in memory and writes it in one piece when no terminal is there. It writes standard error line by line.

Begin each message with the name of the script. In a log with twenty programs, you then see who speaks."""

S4 = """The complete script has 81 lines, and it uses only parts that come with Python. Read `main` first: each `return` is an exit code.

```python logsum.py:53
""" + code("steps/4-report.py") + """
```

The lines at the top, between `# ///` and `# ///`, are for uv. They say which Python and which packages the script needs. This script needs no package.

`argparse` makes the arguments, the help page and the errors:

- `"file"` has no dash, so it is necessary.
- `"--max-error-rate"` is an option, and its normal value is `1.0`. `type=float` refuses a word that is not a number.
- `"--json"` is a switch: it is there, or it is not there.

A wrong command ends with 2, and you write no code for it:

```text
$ uv run logsum.py shop/access.log --max-error-rate five
usage: logsum [-h] [--max-error-rate PCT] [--json] file
logsum: error: argument --max-error-rate: invalid float value: 'five'
```

This version also repairs the fault with the short line. A line that is not a request does not stop the count. The script skips it, and a message says how many lines it skipped.

With `--json`, the report has the same numbers for a program:

```json
{
  "requests": 238,
  "server_errors": 11,
  "error_rate": 4.62
}
```"""

S5 = """In a pipeline, write the same command as on your laptop. GitHub Actions makes the step red when the exit code is not zero.

This is a complete workflow. It starts at 10:00 UTC on each day, after the hour of this log, and you can also start it by hand:

```yaml .github/workflows/report.yaml:14
""" + code("report.yaml") + """
```

You see this form for the first time, so read only the last lines. A dash begins one step. In a step, each line has a name, a colon and a value: `run` is the name, and the command is the value. The form is called YAML, and the lesson [One file for all containers](#d21) builds it up.

Here the log is a file in the repository, because this is practice. For a real shop, a step before this one gets the log from the server. The lesson [Your first GitHub Actions workflow](#d24) explains each line.

We ran this workflow on GitHub, and changed only its start: a push started it. First we wrote the old path, `logs/access.log`. The step was red:

```text
Run uv run logsum.py logs/access.log
logsum: no such file: logs/access.log
Error: Process completed with exit code 2.
```

Then we wrote the correct path. The step was red again, but for a different reason:

```text
Run uv run logsum.py shop/access.log
logsum: 4.6% is above the limit of 1.0%
238 requests, 11 server errors (4.6%)
  6  500 /api/checkout
  3  502 /api/payments/charge
  2  504 /api/checkout
Error: Process completed with exit code 1.
```

The code 2 says: repair the path. The code 1 says: look at the shop. GitHub writes the last line, and the script writes the lines before it.

Two details come from the documentation of GitHub. A step with no `shell` key runs with `bash -e`. A step with `shell: bash` runs with `bash --noprofile --norc -eo pipefail`. Only the second one sees a failure at the start of a pipe.

We ran three steps on the test Mac with these two commands:

| The step | `bash -e` | With `pipefail` |
|---|---|---|
| Wrong path | 2 | 2 |
| Wrong path, then `| jq .server_errors` | 0 | 2 |
| Correct path, then `| jq .server_errors` | 0 | 1 |

So one pipe hides the two failures. Write this in each step that has a pipe:

```yaml report.yaml:2
- name: Number of errors
  shell: bash
  run: uv run logsum.py shop/access.log --json | jq .server_errors
```

The old script gives 0 in the two columns. No setting of a pipeline repairs a script that says 0 after a failure."""

S6 = """For one question that you ask one time, use one line. For an answer that others trust, write a script.

This line gives the same three groups as the script:

```text
$ awk '$9 >= 500 {print $9, $7}' shop/access.log | sort | uniq -c | sort -rn
   6 500 /api/checkout
   3 502 /api/payments/charge
   2 504 /api/checkout
```

But the line has the fault of the first script. With a wrong path, `awk` writes an error on the screen, `wc -l` writes `0`, and the exit code is 0. You see the error, because you sit there. A pipeline does not.

| Your case | Use |
|---|---|
| One question, one time, and you read the answer | `grep` or `awk` |
| Three commands one after the other, each day | A shell script with `set -euo pipefail` |
| A limit, options, or data with a structure | A Python script |
| An alarm in seconds, day and night | A monitoring system, not a script |

The lesson [Scripts that you can trust](#d07) has the rules for the shell. The lesson [How Prometheus collects numbers](#d50) shows a monitoring system.

Test each failure one time before a pipeline uses your script. Three tests are enough at the start: a wrong path, an empty file, and a wrong option. Each one must give a message and an exit code that is not zero."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Start the script that hides its error", 3,
    ["Open the folder `labs/log-report` in the terminal. Run the first line of the box: it makes your copy of the first script.",
     "Run the second line, and read the report.",
     "Run the last two lines. They look for the two paths of the log."],
    "The report says `server errors: 0`. The path `logs/access.log` does not exist, and `shop/access.log` has 238 lines.",
    "cp steps/1-silent.py logsum.py\nuv run logsum.py\nls logs/access.log\nwc -l shop/access.log")
T1 = step("Read four exit codes", 4,
    ["Run the first line of the box. The sign `;` puts two commands on one line, so `echo` comes directly after the script.",
     "Run the next three lines. Before each one, guess the number.",
     "Run the last line. The part after `&&` runs only when the first command gives 0."],
    "0, 0, 1 and 2. `grep` prints `6` for the status 500 and `0` for the status 599. The last line prints no `all is good`, because `grep` did not find its file.",
    'uv run logsum.py; echo $?\ngrep -c " 500 " shop/access.log; echo $?\ngrep -c " 599 " shop/access.log; echo $?\ngrep -c " 500 " logs/access.log; echo $?\ngrep -c " 500 " logs/access.log && echo "all is good"')
T2 = step("One error with a name, one without", 5,
    ["Run the first two lines of the box. The new script does not find its file.",
     "Run the next three lines. They make the file, but `chmod 000` takes the right to read it away.",
     "Run the script again, and read the last line of the traceback.",
     "Run the last line. It removes the folder."],
    "First `logsum: no such file: logs/access.log` and the code 2. Then a traceback with `PermissionError: [Errno 13] Permission denied: 'logs/access.log'` and the code 1. The script caught only the error that it knows.",
    "cp steps/3-named.py logsum.py\nuv run logsum.py; echo $?\nmkdir logs\ncp shop/access.log logs/\nchmod 000 logs/access.log\nuv run logsum.py; echo $?\nrm -rf logs")
T3 = step("Separate the report and the message", 3,
    ["Run the first line of the box. It uses the complete script and sends the report into a file.",
     "Read what stays on the screen.",
     "Run the second line. It shows the file.",
     "Run the last two lines. They send the message into a file, and the report stays on the screen."],
    "After the first line, the screen shows only `logsum: 4.6% is above the limit of 1.0%`. The file has the four lines of the report. After the third line, it is the other way.",
    "uv run steps/4-report.py shop/access.log > report.txt\ncat report.txt\nuv run steps/4-report.py shop/access.log 2> messages.txt\ncat messages.txt")
T4 = step("Get each of the three codes", 5,
    ["Run the first three lines of the box. They start the complete script with two limits.",
     "Run the next two lines. They give the script an empty log.",
     "Run the sixth line. It gives the script no file.",
     "Run the last line. It asks for one number of the JSON report."],
    "The codes are 1, 0, 2 and 2. The last line prints `11`.",
    "cp steps/4-report.py logsum.py\nuv run logsum.py shop/access.log; echo $?\nuv run logsum.py shop/access.log --max-error-rate 5; echo $?\ntouch empty.log\nuv run logsum.py empty.log; echo $?\nuv run logsum.py; echo $?\nuv run logsum.py shop/access.log --max-error-rate 5 --json | jq .server_errors")
T5 = step("Be the runner of GitHub", 4,
    ["Run the first line of the box. It writes one step of a pipeline, with the wrong path, into the file `step.sh`.",
     "Run the second line. It starts the step as GitHub does with no `shell` key.",
     "Run the last line. It starts the step as GitHub does with `shell: bash`."],
    "The two runs print the same message, `logsum: no such file: logs/access.log`. The first code is 0, a green step. The second code is 2, a red step.",
    "echo 'uv run logsum.py logs/access.log --json | jq .server_errors' > step.sh\nbash -e step.sh; echo $?\nbash --noprofile --norc -eo pipefail step.sh; echo $?")
T6 = step("Find the fault in one line", 3,
    ["Run the first line of the box. It counts the server errors with `awk`.",
     "Run the second line. It has the old path.",
     "Run the last line, and compare the code."],
    "First `11`. Then an error of `awk`, the number `0` and the code 0. With `pipefail`, the code is 2.",
    "awk '$9 >= 500' shop/access.log | wc -l\nawk '$9 >= 500' logs/access.log | wc -l; echo $?\nbash -o pipefail -c \"awk '\\$9 >= 500' logs/access.log | wc -l\"; echo $?")

FILM = "The film and the lesson diagram show this picture already. The part adds the file, a table and exceptions."
SECTIONS = [
    {"h": "Green, and wrong", "steps": [1, 4], "still": "4.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why did a script with no log file report zero errors?",
     "next": "Which number did the script give to the pipeline?",
     "refs": [{"title": "Python: errors and exceptions", "url": "https://docs.python.org/3/tutorial/errors.html", "kind": "docs"},
              {"title": "uv: run scripts", "url": "https://docs.astral.sh/uv/guides/scripts/", "kind": "docs"}]},
    {"h": "What an exit code is", "steps": [5, 7], "still": "7.96", "body": S1, "try": T1, "no_figure": "The codes have the same properties, so a table says it.",
     "q": "Which number did the script give to the pipeline?",
     "next": "How does a script choose the correct number?",
     "refs": [{"title": "Python: sys.exit and its numbers", "url": PY + "sys.html#sys.exit", "kind": "docs"}]},
    {"h": "Errors by name", "steps": [8, 10], "still": "10.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How does a script choose the correct number?",
     "next": "Where does the message go, and where does the report go?",
     "refs": [{"title": "Python: the names of all exceptions", "url": PY + "exceptions.html", "kind": "docs"}]},
    {"h": "Two ways out", "steps": [11, 11], "still": "11.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "Where does the message go, and where does the report go?",
     "next": "How do you tell the script which file it must read, and how much is too much?",
     "refs": [{"title": "Python: sys.stdout and sys.stderr", "url": PY + "sys.html#sys.stdout", "kind": "docs"}]},
    {"h": "The report with a limit", "steps": [12, 16], "still": "14.96", "body": S4, "figure": CHECKS, "try": T4,
     "q": "How do you tell the script which file it must read, and how much is too much?",
     "next": "Who reads the exit code when you are not there?",
     "refs": [{"title": "Python: argparse", "url": PY + "argparse.html", "kind": "docs"},
              {"title": "Python: json", "url": PY + "json.html", "kind": "docs"}]},
    {"h": "In the pipeline", "steps": [17, 19], "still": "18.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "Who reads the exit code when you are not there?",
     "next": "Do you need such a script for each question?",
     "refs": [{"title": "GitHub Actions: the shell of a step, and its exit code", "url": GH, "kind": "docs"},
              {"title": "Bash: pipelines and pipefail", "url": "https://www.gnu.org/software/bash/manual/html_node/Pipelines.html", "kind": "docs"}]},
    {"h": "When, dos and don\u2019ts", "steps": [20, 22], "still": "21.96", "body": S6, "try": T6, "no_figure": "Four cases with one answer each are a table.",
     "q": "Do you need such a script for each question?",
     "next": "This script reads one file on your disk. What changes when the data comes from a service on the internet, page after page? The lesson [Read an API to its last page](#d16) shows it.",
     "refs": [{"title": "Python: subprocess and check=True", "url": PY + "subprocess.html", "kind": "docs"}]},
]

L = {
    "id": "d15", "format": 2, "title": "A script that tells the truth", "minutes": 80, "film": "d15-concept", "terminal": {"dir": "log-report", "branch": ""},
    "lead": "The pipeline of Helen is green for two weeks, and her report says zero server errors. Then a customer cannot pay. The log has eleven errors, but the script never found the log, and it did not say so.",
    "goal": "By the end, you can write a log report with options, clear messages and three exit codes. You can also prove that a pipeline sees each failure.",
    "before": [
        {"id": "d04", "idea": "A web server writes one line for each request into its log, and the line has a status."},
        {"id": "d05", "idea": "A pipe, the sign `|`, gives the output of one program to the next one."},
        {"id": "d07", "idea": "A shell script can also stop at its first failure, with `set -euo pipefail`."}],
    "warmup": {
        "q": "A script opens a log that is not there. A line `except Exception: pass` catches the error, and the last line prints the count. What does a pipeline see?",
        "options": ["Exit code 1, and a red step", "Exit code 0, and a green step", "Exit code 2, and no report at all", "No exit code, because the script had an error"],
        "answer": 1,
        "why": "On the test Mac, the script printed `server errors: 0` and ended with 0. The line `pass` does nothing, so Python goes on to the last line. For the pipeline, this is a success. The part \"Green, and wrong\" has the file."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the script with a clerk at a counter. The form is the arguments, the paper is the report, the words of the clerk are standard error, and the stamp is the exit code. This picture stops at one place: a clerk asks you when something is not clear. A script never asks, so your code must say what counts as a failure.",
    "in_your_world": "You meet exit codes in the log of a pipeline: GitHub writes `Process completed with exit code 2.` under a red step. You also meet them in `docker ps -a`, where a stopped container shows `Exited (1)`. In a code review, look for `except Exception: pass` in Python and for `|| true` in the shell. The two hide a failure in the same way.",
    "mistake": "The usual mistake is a normal value in place of an error: `except FileNotFoundError: errors = 0`. The name of the error is correct, but the script still turns \"I do not know\" into \"zero\". Write a message to standard error, and end with a code that is not 0. If the report can live without this file, write that in the report too.",
    "compare": {
        "title": "What do you learn from a lost file?",
        "head": ["Question", "Hidden", "Not caught", "Caught by name"],
        "rows": [["The screen", "`server errors: 0`", "A traceback", "One line: `no such file`"],
                 ["The exit code", "0", "1", "2"],
                 ["The step", "Green", "Red", "Red"],
                 ["Who can repair it?", "Nobody knows of it", "A person who reads Python", "Each person who knows the folders"]],
        "note": "For a small script of your own, an error that nobody catches is good enough. Catch it by name when other people read the message."},
    "worked": {
        "title": "Be the script for one minute",
        "steps": [
            {"say": "Your file is `shop/access.log`, and the limit is 1 percent. You open the file. It is there, so you do not end with 2."},
            {"say": "You read 238 lines, and each one is a request. This is more than zero, so you go on."},
            {"say": "You count 6, 3 and 2 server errors. The sum is 11."},
            {"say": "You divide: 11 of 238 is 0.0462, so the rate is 4.62 percent. You write the report to standard output.",
             "code": "238 requests, 11 server errors (4.6%)", "lang": "text"},
            {"say": "You compare: 4.62 is more than 1. You write one message to standard error, and you end with 1.",
             "code": "logsum: 4.6% is above the limit of 1.0%", "lang": "text"},
            {"say": "Now the limit is 5. The report is the same, but 4.62 is less than 5. You write no message, and you end with 0."}]},
    "lab": {
        "title": "Teach the script one more error", "minutes": 15,
        "files": ["labs/log-report/steps/4-report.py", "labs/log-report/shop/access.log"],
        "run": "cp steps/4-report.py logsum.py",
        "steps": ["Open `labs/log-report`, and run the command above. Make a log that nobody can read: `cp shop/access.log locked.log`, then `chmod 000 locked.log`.",
                  "Run `uv run logsum.py locked.log; echo $?`. Write the name of the error and the exit code.",
                  "Change the script. It must say `logsum: no permission to read locked.log`, and end with 2.",
                  "Run three tests: the locked log, the lost path `logs/access.log`, and `shop/access.log` with a limit of 5. Write the three codes.",
                  "Remove the test file with `rm -f locked.log`."],
        "hints": ["Before your change, the name is `PermissionError` and the code is 1. A pipeline reads this as \"the shop has a problem\", and that is wrong.",
                  "Put a second block under the first one, with the same indent: `except PermissionError:`, then a line with `say(...)`, then `return 2`."],
        "done_when": "The three tests give 2, 2 and 0, and the first two print one line each, with no traceback."},
    "drill": {
        "title": "Write the three exits from memory", "minutes": 5,
        "prompt": "Close this page. Write the end of a script that has the values `requests`, `rate` and `limit`. It must end with 2, 1 or 0. Write each message to standard error. Then compare your lines with the answer.",
        "answer": {"lang": "python", "src": "if requests == 0:\n    print(\"no requests in the log\", file=sys.stderr)\n    sys.exit(2)\nif rate > limit:\n    print(f\"{rate:.1f}% is above the limit\", file=sys.stderr)\n    sys.exit(1)\nsys.exit(0)"}},
    "recap": ["A script that catches each error and does nothing turns a failure into a success.",
              "The exit code is one number: 0 is success, and a pipeline reads nothing else.",
              "Catch the errors that you expect by name, and let each other error stop the script.",
              "The report goes to standard output, and the messages go to standard error.",
              "The script counts the requests, compares the rate with a limit, and ends with 0, 1 or 2.",
              "A pipe gives you the code of its last program, until you set `pipefail`."],
    "quiz": [
        {"q": "Your backup script ends with 0 each night, but the backup folder is empty. What do you look for first in its code?",
         "options": ["A missing `print` at the end", "A block that catches each error and does nothing", "A number in `sys.exit` that is too small", "An option with no help text"],
         "answer": 1, "why": "Code 0 and no result means that the script went on after a failure. `except Exception: pass` is the usual cause in Python, and `|| true` in the shell."},
        {"q": "A step runs `uv run logsum.py shop/access.log --json | jq .server_errors` with no `shell` key. The rate is above the limit. What color does the step have?",
         "options": ["Red, because the script ends with 1", "Red, because `jq` reads the message as JSON", "Green, because the exit code comes from `jq`", "Green, because the limit is only for people"],
         "answer": 2, "why": "GitHub starts this step with `bash -e`. Then the code of a pipe is the code of its last program. `jq` had no problem, so it gives 0. With `shell: bash`, the step is red."},
        {"q": "A teammate writes the warning \"3 lines skipped\" with a normal `print`. The report goes into `jq`. What occurs?",
         "options": ["`jq` skips the line and prints the number", "The warning goes to the screen as before", "The exit code of the script changes to 2", "`jq` stops, because the text is not JSON"],
         "answer": 3, "why": "A normal `print` writes to standard output, so the warning stands in the middle of the JSON. Send it to standard error with `file=sys.stderr`."},
        {"q": "The report says 0 errors in 0 requests for a shop that is always open. Which exit code is right by the rule of the team?",
         "options": ["2, because the script had nothing to read", "0, because zero is under each limit", "1, because the shop has a problem", "127, because the log is empty"],
         "answer": 0, "why": "2 means that the script did no work. An empty log says nothing about the shop. Somebody must find out where the lines of the log go now."},
        {"q": "In the shell, `sort errors.txt | uniq -c` prints nothing, because `errors.txt` does not exist. What is in `$?` when no option is set?", "from": "d05",
         "options": ["The code of `sort`, because it failed first", "The sum of the two codes", "0, the code of `uniq`", "Nothing, because the pipe did not start"],
         "answer": 2, "why": "A pipe gives the code of its last program. `uniq` got no lines, and that is no failure for it. `set -o pipefail` changes this."}],
    "terms": [
        {"term": "Script", "plain": "A file with commands that the computer runs from top to bottom."},
        {"term": "Exit code", "plain": "The number that a program gives back when it ends. 0 means success."},
        {"term": "Exception", "plain": "An error in Python, with a name. It stops the script when no line catches it."},
        {"term": "Traceback", "plain": "The text that Python writes for an exception: the lines that led to it, and its name."},
        {"term": "Standard output", "plain": "The way out for the result of a program. A pipe and the sign `>` take this one."},
        {"term": "Standard error", "plain": "The way out for messages to people. It does not go through a pipe."},
        {"term": "Argument", "plain": "A word after the name of a script, for example the file that it must read. An option is an argument with a name."},
        {"term": "JSON", "plain": "A form of text for data, where each value has a name. Programs in all languages can read it."}],
    "commands": [
        {"cmd": "uv run logsum.py shop/access.log", "what": "Start a Python script with one argument."},
        {"cmd": "echo $?", "what": "Show the exit code of the last command."},
        {"cmd": "uv run logsum.py --help", "what": "Show the arguments and the options that `argparse` knows."},
        {"cmd": "uv run logsum.py shop/access.log > report.txt", "what": "Send standard output into a file."},
        {"cmd": "uv run logsum.py shop/access.log 2> messages.txt", "what": "Send standard error into a file."},
        {"cmd": "uv run logsum.py shop/access.log --json | jq .server_errors", "what": "Take one number out of a JSON report."},
        {"cmd": "set -o pipefail", "what": "Let a pipe fail when one of its programs fails."},
        {"cmd": "awk '$9 >= 500' shop/access.log | wc -l", "what": "Count the server errors with one line."}],
    "explain_back": {
        "prompt": "A teammate says: \"The nightly job is good, because it was green all week.\" Explain what green means, and what you check before you agree.",
        "answer": "Green means that the exit code of each step was 0. It does not mean that the job did its work, because a script can hide an error and end with 0. I start the script with a wrong path and read its exit code. I also look for a pipe in the step, because a pipe can hide the code of the script."},
    "interview": [
        {"q": "How does a CI pipeline know that a script failed?",
         "a": "It reads the exit code of the process. 0 is success, and each other number is a failure. It does not read the text. So a script must turn each failure into a code that is not zero, and a step with a pipe needs `pipefail`."},
        {"q": "What is wrong with `except Exception: pass`?",
         "a": "It catches almost each error, also the ones that I did not think of, and it does nothing. The script goes on with incomplete data and ends with 0. I catch the errors that I expect by name, write a message to standard error, and end with a code that is not zero. All other errors stop the script with a traceback."},
        {"q": "Why do you separate standard output and standard error?",
         "a": "Standard output has the result, and the next program reads it. Standard error has the messages, and people read them. When a warning goes to standard output, it breaks the JSON or the count of the next program."},
        {"q": "When do you write Python and not a shell script?",
         "a": "The shell is good for a small number of commands one after the other. I use Python when I need options, a limit, data with a structure such as JSON, or tests. The two need the same habits: a clear exit code, and messages on standard error."}],
    "deeper": {"minutes": 6, "body": """What if your script starts another program? Then you must read the exit code of that program yourself.

`subprocess.run` starts a program and waits for it. On the test Mac, we started `ls` with a path that does not exist:

```python
import subprocess
# the script continues, with no error
subprocess.run(["ls", "logs/access.log"])
# CalledProcessError, exit code 1
subprocess.run(["ls", "logs/access.log"], check=True)
```

Without `check=True`, the failure stays in the field `returncode`, and most scripts never look there. This is `except: pass` in a new form. Also give a `timeout`, or a program that never ends stops your script for all time.

Three small facts about `sys.exit`:

- `sys.exit("no such file")` writes the text to standard error and ends with 1.
- `sys.exit()` with no number ends with 0.
- `sys.exit(256)` also ended with 0 on the test Mac, because the system keeps only the numbers from 0 to 255. So do not use the number of errors as an exit code: 256 errors look like a success.

The documentation of Python names an old habit of Unix programs: 2 for a wrong command, and 1 for all other failures. `argparse` follows it, and so does our rule."""},
    "sources": [
        {"title": "Python: sys.exit and its numbers", "url": PY + "sys.html#sys.exit"},
        {"title": "Python: argparse", "url": PY + "argparse.html"},
        {"title": "GitHub Actions: workflow syntax, the shell of a step", "url": GH},
        {"title": "Bash manual: pipelines", "url": "https://www.gnu.org/software/bash/manual/html_node/Pipelines.html"},
        {"title": "uv: use uv in GitHub Actions", "url": "https://docs.astral.sh/uv/guides/integration/github/"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d15.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d15.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "log-report"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
