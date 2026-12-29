"""Lesson d05, "Pipes and small tools", one part for each chapter of the film. Run: python3 redo/brief/gen/d05_stage.py, then python3 redo/brief/gen/d05.py

Each output comes from a run on the test Mac (macOS 27.0.1, jq 1.7.1) and, without jq, in Debian (python:3.13-slim). The scripts and the logs:
redo/brief/runs/d05/. The film: videos/story/d05. The files of the reader: labs/error-count.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d05_fig import F4
POSIX = "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/"
NGINX = "https://nginx.org/en/docs/http/"

S0 = """To count something in a log, first look at one line and find the two fields that you need. Alice needs the address and the status.

Four words stand behind each line of this log:

| Word | What it means here |
|---|---|
| Address | The number of a computer that sends data. Many computers behind one box can share it |
| Request | One question to the shop. `GET /cart` means: give me the page of my cart |
| Web server | The program that takes each request first, and gives the page back. Here it is nginx |
| Attacker | A person or a program that tries many passwords. Each wrong one is a line with 401 |

The lesson [Names, addresses and ports](#d10) shows how an address works.

This is the first line of her log. We cut its end, which has the name of the browser:

```text
$ head -n 1 access.log
192.0.2.214 - - [30/Oct/2026:00:00:50 +0000] "GET /cart HTTP/1.1" 200 2026
```

nginx writes this form with the name `combined`. The spaces cut it into fields:

| Field | Value | Meaning |
|---|---|---|
| 1 | `192.0.2.214` | The address of the sender |
| 4 | `[30/Oct/2026:00:00:50` | The day and the time |
| 7 | `/cart` | The page |
| 9 | `200` | The status: the answer in one number |

The log has 12,400 lines and five different statuses:

| Status | Lines | Meaning |
|---|---|---|
| 200 | 9,019 | Good |
| 303 | 1,100 | Good: the reader signed in and goes to the next page |
| 201 | 381 | Good: a new order |
| 401 | 1,290 | Error: wrong name or password |
| 404 | 610 | Error: the page is not there |

So 1,900 lines have an error. If you go through them from the top to the bottom, the address changes 1,383 times. This is why a count by hand goes wrong."""

S1 = """Build a pipe from the left to the right. Add one tool, run the line, look at the output, and then add the next tool.

An awk program has two parts, and you can leave one of them out:

| You write | awk prints |
|---|---|
| `awk '{print $1}'` | Field 1 of each line |
| `awk '$9 >= 400'` | The full line, if the condition is true |
| `awk '$9 >= 400 {print $1}'` | Field 1, if the condition is true |

The sign `>=` means "this number or more". You type it with two keys, `>` and `=`.

Write the program between single quotes. With double quotes, the shell puts its own values in place of `$9` and `$1`, and awk stops with a syntax error.

Put `| head -n 5` at the end while you build. Then a long output does not fill your screen.

These filters are on each Mac and on each Linux computer:

| Tool | What it does | Example |
|---|---|---|
| `head`, `tail` | Keep the first or the last lines | `head -n 3 access.log` |
| `wc -l` | Counts lines | `wc -l access.log` |
| `cut` | Keeps one field | `cut -d ' ' -f 1 access.log` |
| `sed` | Replaces text | `sed 's/old/new/'` |
| `tr` | Changes or deletes characters | `tr -d '"'` |
| `tee` | Writes a file, and also gives the lines to the next tool | `tee copy.txt` |

One limit: awk knows only places. A broken request can have fewer spaces, and then the status is not field 9. We tried a line with the request `"-"` and the status 400, and `$9 >= 400` did not find it. So compare your count with the full log one time."""

S2 = """Write `sort | uniq -c | sort -rn` when you want to know how many times each line comes. The two sorts have two different jobs.

This is the same question with one tool more or less:

| After awk | Lines | At the top |
|---|---|---|
| `uniq -c` | 1,384 | A reader with 1 |
| `uniq -c` and `sort -rn` | 1,384 | The attacker with 206, two times |
| `sort` and `uniq -c` | 159 | The address `192.0.2.102` with 3 |
| `sort`, `uniq -c` and `sort -rn` | 159 | The attacker with 412 |

The second row is the dangerous one. It looks finished, because the largest number is at the top. But the school is not there with 238. It comes in many small pieces, and the largest one is 5.

The standard for `uniq` says it in one sentence: it does not find equal lines that do not stand together.

The option `-n` is as important as `sort`. Without it, sort compares text from the left, letter by letter:

```text
$ printf '1\\n10\\n9\\n' | sort
1
10
9
$ printf '1\\n10\\n9\\n' | sort -n
1
9
10
```

Your numbers can stand at a different place in the line. On the Mac, `uniq -c` wrote ` 412 203.0.113.66`. In Debian, it wrote three more spaces in front. The values are the same."""

S3 = """Send the result into a file with `>`, and the messages into a different file with `2>`. The signs belong to one tool, not to the full pipe.

| You write | What happens |
|---|---|
| `> top10.txt` | The output goes into the file. Old lines in it are gone |
| `>> top10.txt` | The output goes to the end of the file |
| `2> problems.txt` | The error output goes into the file |
| `2> /dev/null` | The error output goes away, and nobody can read it |
| `> all.txt 2>&1` | Output and error output go into the same file |

What does a mixed output do to a count? We sent the error output of `cat` into the pipe too, with `2>&1`. Then `wc -l` counted 12,401 lines, because the message is a line now.

A pipe does not stop when a file is missing. The number then looks like an answer:

```text
$ cat lost.log | wc -l
cat: lost.log: No such file or directory
       0
```

The exit code of this line is 0, the sign for success. The lesson [Scripts that you can trust](#d07) shows how a script sees this fault.

The film uses `cat` for the two logs, and this has a reason. We gave the two logs directly to awk, with the locked one in front. awk stopped there, and the count was 0. `cat` went on with the next file.

Never write into the file that you read. For `sort`, there is a safe form: `sort -o names.txt names.txt`."""

S4 = """Use jq when each value has a name. For JSON, a count of spaces or a search for text gives wrong results.

This is one event, in the form that people read more easily:

```text
$ head -n 1 events.jsonl | jq .
{
  "time": "05:00:50",
  "event": "login",
  "address": "203.0.113.217",
  "customer": 4295
}
```

The file has one event in each line. This form has the name JSON Lines, and jq reads one event after the other.

| Filter | Output |
|---|---|
| `jq .` | The full event, with one value in each line |
| `jq .address` | `"203.0.113.217"`, with quotes |
| `jq -r .address` | `203.0.113.217`, for the next tool |
| `jq 'select(.event == "order")'` | Only the events that fit |

In a filter, the sign `|` stands between the single quotes. There, it is a pipe in jq and not a pipe of the shell.

Why not `grep`? We counted the lines with the address of the school:

```text
$ grep -c '198.51.100.20' events.jsonl
242
$ grep -c '"198.51.100.20"' events.jsonl
231
```

The first number has 11 lines too many. They belong to longer addresses, such as `198.51.100.206`. With `==`, jq compares the full value.

Newer Macs have jq already. On Ubuntu or Debian, install it one time with `sudo apt install jq`.

One trap is silent. If you write a name that does not exist, jq gives `null` and no error. So look at one event before you count."""

S5 = """Before you block an address, collect two facts: what it did, and who is behind it. Then write one rule, test it, and load it.

What did the two addresses do? This line shows the status and the page:

```text
$ awk '$1 == "203.0.113.66" {print $9, $7}' access.log | sort | uniq -c
 412 401 /login
```

All 412 requests are wrong passwords. The school has 141 of these, but also 200 good logins and 31 orders. An attacker and a school both have many errors. Only the good requests show the difference.

In nginx, the block is one line in a file that nginx reads:

```nginx blocked.conf:1
deny 203.0.113.66;
```

```bash
$ sudo nginx -t
$ sudo nginx -s reload
```

The first command tests the files, and the second one loads them. We tried it with nginx 1.28 in a container. The address that asked was our own:

| State | Answer |
|---|---|
| A different address is in the file | 200 |
| Our address is in the file, before the reload | 200 |
| After the reload | 403 |
| Our address is out of the file, after a reload | 200 |

This block is a first help, and it has two limits:

- An attacker can come back with a different address. A limit of tries for each account helps longer.
- If a proxy stands in front of nginx, each request has the address of the proxy. Then the log and the rule need the real address first. nginx has the module `realip` for this.

Save the line that found the address:

```bash top-errors.sh
#!/bin/bash
awk '$9 >= 400 {print $1}' access.log |
  sort | uniq -c | sort -rn | head
```

The first line says which program reads the file. A line that ends with `|` continues on the next line."""

S6 = """Use the smallest thing that gives you a correct answer.

| Your case | Use |
|---|---|
| 20 lines, one time | Your eyes, or a table |
| A large file, a question that you have now | A line with pipes |
| The same question each day | A script that stops at a fault |
| Limits, options and tests | A program, for example in Python |
| Many servers, or a question each hour | A log system with a dashboard |

The lesson [A script that tells the truth](#d15) builds the program. The lesson [All logs in one place](#d55) shows a log system.

With one pattern, you can ask many questions. Only the awk program changes:

| How many ... | The awk program |
|---|---|
| errors for each address? | `$9 >= 400 {print $1}` |
| lines for each status? | `{print $9}` |
| lost pages? | `$9 == 404 {print $7}` |
| errors in each hour? | `$9 >= 400 {print substr($4, 14, 2)}` |

The last one cuts two characters out of field 4: the hour. In the log of Alice, the hours `02` and `03` have the most errors, 207 each. In each of the two, 206 are from the attacker."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


ERR = "awk '$9 >= 400 {print $1}' access.log"
T0 = step("Make the log and look at it", 4,
    ["Open the folder `labs/error-count` in the terminal. Run the first line of the box. It makes the files.",
     "Run the next two lines. They count the lines and show the first one.",
     "Run the last two lines. They count the lines with the status 401 and the status 404."],
    "`12400`, one long line, then `1290` and `610`. Together, the last two are 1,900. The script makes the same files on each computer.",
    "python3 make_logs.py\nwc -l access.log\nhead -n 1 access.log\ngrep -c '\" 401 ' access.log\ngrep -c '\" 404 ' access.log")
T1 = step("Build a pipe tool by tool", 4,
    ["Run the first line of the box. It shows only the addresses.",
     "Run the second line. Now the status stands beside each address.",
     "Run the third line. It has a condition, and awk prints the full line.",
     "Run the last line. It has the two parts, and `wc` counts."],
    "Two addresses, then the same two with `200`, then a line with the status 404. The last output is `1900`.",
    "awk '{print $1}' access.log | head -n 2\nawk '{print $1, $9}' access.log | head -n 2\nawk '$9 >= 400' access.log | head -n 1\n" + ERR + " | wc -l")
T2 = step("See the wrong count and the right one", 4,
    ["Run the first two lines of the box. Compare the two numbers: how many lines come out without `sort`, and with it?",
     "Run the third line, and look for the address of the attacker.",
     "Run the last line. It has the two sorts."],
    "`1384` and `159`. The third line shows `203.0.113.66` two times with 206. The last line shows it one time with 412, and then the school with 238.",
    ERR + " | uniq -c | wc -l\n" + ERR + " | sort | uniq -c | wc -l\n" + ERR + " | uniq -c | sort -rn | head -n 3\n" + ERR + " | sort | uniq -c | sort -rn | head -n 3")
T3 = step("Keep the result and the message", 4,
    ["Run the first two lines of the box. They write the ten lines into a file and count them.",
     "Run the third line. You cannot read the second log, and a message comes.",
     "Run the last two lines. The message goes into a file."],
    "`10 top10.txt`. Then the message `cat: access.log.1: Permission denied` and the count `12400`. After the fourth line, only the count comes, and `problems.txt` has the message.",
    ERR + " | sort | uniq -c | sort -rn | head > top10.txt\nwc -l top10.txt\ncat access.log access.log.1 | wc -l\ncat access.log access.log.1 2> problems.txt | wc -l\ncat problems.txt")
T4 = step("Ask who is behind an address", 5,
    ["Run the first two lines of the box. The option `-r` takes the quotes away.",
     "Run the third line. It counts the customers behind the address of the school.",
     "Run the fourth line. It has the address of the attacker.",
     "Run the last line. The name `client` does not exist in the events."],
    "`\"203.0.113.217\"`, then the same with no quotes. Then `200` and `0`. The last line gives `null`, and no error.",
    "head -n 1 events.jsonl | jq .address\nhead -n 1 events.jsonl | jq -r .address\njq 'select(.address == \"198.51.100.20\") | .customer' events.jsonl | sort | uniq | wc -l\njq 'select(.address == \"203.0.113.66\") | .customer' events.jsonl | sort | uniq | wc -l\nhead -n 1 events.jsonl | jq .client")
T5 = step("Save the line as a script", 4,
    ["Make the file `top-errors.sh` in your editor, with the three lines from the text above.",
     "Run the first line of the box. It starts the script.",
     "Run the last two lines. They show what the attacker and the school did."],
    "The script gives the same ten lines, with 412 at the top. The attacker has one line, `412 401 /login`. The school has six lines, and `200 303 /login` is the first one.",
    "bash top-errors.sh\nawk '$1 == \"203.0.113.66\" {print $9, $7}' access.log | sort | uniq -c | sort -rn\nawk '$1 == \"198.51.100.20\" {print $9, $7}' access.log | sort | uniq -c | sort -rn")

FILM = "The film and the lesson diagram show this picture already. The part adds tables, exceptions and measured numbers."
ref = lambda title, url: {"title": title, "url": url, "kind": "docs"}
SECTIONS = [
    {"h": "Count by hand", "steps": [1, 2], "still": "1.96", "body": S0, "try": T0, "no_figure": "The fields of a line and the statuses have the same properties, so two tables say it.",
     "q": "Why did a careful count give the wrong address?",
     "next": "How do you give the output of one tool to the next one?",
     "refs": [ref("nginx: the log format combined", NGINX + "ngx_http_log_module.html")]},
    {"h": "The pipe", "steps": [3, 9], "still": "9.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "How do you give the output of one tool to the next one?",
     "next": "How do you count equal lines, and why is the first count wrong?",
     "refs": [ref("The standard for the shell: pipelines", POSIX + "V3_chap02.html"), ref("The standard for awk", POSIX + "awk.html")]},
    {"h": "Count correctly", "steps": [10, 14], "still": "13.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How do you count equal lines, and why is the first count wrong?",
     "next": "How do you keep the result, and where do the messages go?",
     "refs": [ref("The standard for uniq", POSIX + "uniq.html"), ref("The standard for sort", POSIX + "sort.html")]},
    {"h": "Results and errors in files", "steps": [15, 17], "still": "17.96", "body": S3, "figure": F4, "try": T3,
     "q": "How do you keep the result, and where do the messages go?",
     "next": "Who is behind the two addresses?",
     "refs": [ref("The standard for the shell: redirection", POSIX + "V3_chap02.html")]},
    {"h": "Read JSON", "steps": [18, 20], "still": "20.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "Who is behind the two addresses?",
     "next": "How do you block the correct address, and keep your work?",
     "refs": [ref("jq: the manual", "https://jqlang.org/manual/")]},
    {"h": "The block and the script", "steps": [21, 21], "still": "21.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "How do you block the correct address, and keep your work?",
     "next": "Do you need a pipe for each question?",
     "refs": [ref("nginx: deny and allow", NGINX + "ngx_http_access_module.html"), ref("nginx: the real address behind a proxy", NGINX + "ngx_http_realip_module.html")]},
    {"h": "When, dos and don\u2019ts", "steps": [22, 24], "still": "23.96", "body": S6, "no_figure": "Five cases with one answer each are a table.",
     "q": "Do you need a pipe for each question?",
     "next": "Alice had no right to read the old log. Who decides which user can read a file? The lesson [Users, permissions and services](#d06) shows it.",
     "refs": []},
]

L = {
    "id": "d05", "format": 2, "title": "Pipes and small tools", "minutes": 70, "film": "d05-concept", "terminal": {"dir": "error-count", "branch": ""},
    "lead": "Alice counts 1,900 errors by hand, to find the address that attacks her shop. The attacker stands in two places in her list, so she blocks a school. A line of small tools gives the correct answer.",
    "goal": "By the end, you can join small tools with a pipe and count equal lines correctly. You can also keep results and messages in files, and take values out of JSON.",
    "before": [
        {"id": "d03", "idea": "A command has a name, options and arguments, and the shell reads them from left to right."},
        {"id": "d04", "idea": "A log has one line for each event, and `grep` prints the lines that fit a pattern."}],
    "warmup": {
        "q": "A list has the lines `A`, `A`, `B`, `A`. You give it to `uniq -c`. What comes out?",
        "options": ["`3 A` and `1 B`", "`2 A`, `1 B` and `1 A`", "`A` and `B`, with no numbers", "An error, because the list is not in order"],
        "answer": 1,
        "why": "`uniq` compares each line only with the line before it. The third `A` comes after a `B`, so a new count begins. No error comes. The part \"Count correctly\" has the measured numbers."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the line of tools with a juice factory. Each machine does one job, the belt is the pipe, and bad fruit leaves on a second belt: the error output. This picture stops at one place. A machine can take one apple after the other. The tool `sort` must wait for the last line, because it can be the first one in the order.",
    "in_your_world": "You meet this pattern on a server at night, when a disk is full or an address sends too many requests. You meet it also in a CI pipeline, where one line counts the warnings in a build log. Cloud tools such as `kubectl` and `aws` can write JSON, and people send it to `jq`. In a code review, look for `uniq` with no `sort` in front of it.",
    "mistake": "The usual mistake is `uniq -c | sort -rn`, with no first `sort`. The largest number stands at the top, so the output looks finished. In the log of Alice, the attacker then has 206 and not 412, and the school does not come with 238 at all. To find the mistake, look for one address that comes two times.",
    "compare": {
        "title": "Three tools for one question about a file",
        "head": ["Question", "grep", "awk", "jq"],
        "rows": [["What does it know?", "Text", "Fields by their place", "Values by their name"],
                 ["Good for", "Find lines", "Logs with columns", "JSON"],
                 ["It goes wrong when", "The text is a part of a longer text", "A line has fewer fields", "You write a wrong name: `null`"]],
        "note": "Take the simplest one that knows enough. To find one line, `grep` is enough."},
    "worked": {
        "title": "Be the tools for one minute",
        "steps": [
            {"say": "Your log has six errors, from these addresses. You are `uniq -c`, and you see only two lines at one time.",
             "code": "A\nA\nB\nA\nC\nA", "lang": "text"},
            {"say": "You write a line each time the address changes. `A` stands in three places, and the largest count is 2.",
             "code": "2 A\n1 B\n1 A\n1 C\n1 A", "lang": "text"},
            {"say": "Now you are `sort`. You wait for the sixth line, and then you write all six in order.",
             "code": "A\nA\nA\nA\nB\nC", "lang": "text"},
            {"say": "You are `uniq -c` again. The address changes only two times now.",
             "code": "4 A\n1 B\n1 C", "lang": "text"},
            {"say": "The sum of the counts is 6, the same as the number of lines that came in. Do this check with your own log too."}]},
    "lab": {
        "title": "Did the attacker come on the day before?", "minutes": 15,
        "files": ["labs/error-count/make_logs.py", "labs/error-count/README.md"],
        "run": "python3 make_logs.py",
        "steps": ["Open `labs/error-count`, and run the command above. Give yourself the right to read the old log: `chmod u+r access.log.1`.",
                  "Count the lines of the two logs together. Send the error output into `problems.txt`, and look into this file.",
                  "Make the list of ten addresses again, but for the two logs together. Write it into `top10.txt`.",
                  "Count the lines of `access.log.1` that begin with the address of the attacker.",
                  "Write the errors of each hour for `access.log`. Which two hours are at the top?"],
        "hints": ["`cat access.log access.log.1 2> problems.txt` stands at the start of the line. awk then needs no file name, because it reads from the pipe.",
                  "For step 4, use the condition `$1 == \"203.0.113.66\"` and count with `wc -l`.",
                  "For step 5, the part \"When, dos and don\u2019ts\" has the awk program for the hour."],
        "done_when": "You have 12,900 lines and an empty `problems.txt`. The attacker still has 412 errors, and 0 lines in the old log. The two hours are `02` and `03`, with 207 errors each."},
    "drill": {
        "title": "Write the line from memory", "minutes": 4,
        "prompt": "Close this page. Write one line that shows the ten pages with the status 404 that people asked for most. The page is field 7, and the status is field 9. Then compare your line with the answer.",
        "answer": {"lang": "bash", "src": "awk '$9 == 404 {print $7}' access.log | sort | uniq -c | sort -rn | head"}},
    "recap": ["Look at one line first and find the fields. Then add one tool at a time with a pipe.",
              "`uniq` sees only the line before, so `sort` stands in front of it.",
              "`>` keeps the result, and `2>` keeps the messages, which do not go through the pipe.",
              "jq finds a value by its name, and `select` keeps the events that fit.",
              "Find out who is behind an address before you block it, and save the line that found it.",
              "A table is enough for 20 lines, and a line with pipes answers a question about a large file."],
    "quiz": [
        {"q": "A teammate counts the pages of a log with `awk '{print $7}' access.log | uniq -c | sort -rn | head`. The page `/cart` stands in the list three times. What do you change?",
         "options": ["Write `sort -n` in place of `sort -rn`", "Put `sort` in front of `uniq -c`", "Use `head -n 20` to see more lines", "Put a second `uniq -c` at the end"],
         "answer": 1, "why": "`uniq` joins only equal lines that stand together. After a first `sort`, each page is one block, and then it comes one time with its full count."},
        {"q": "You run `sort names.txt > names.txt`. What is in the file after that?",
         "options": ["The names in the correct order", "The names two times, old and new", "Nothing, because the shell empties the file first", "The old names, because an error stops the shell"],
         "answer": 2, "why": "The shell opens the file for the output before it starts `sort`, and this empties the file. On the test Mac, it had 0 bytes, and no error came. Use a new file name, or `sort -o names.txt names.txt`."},
        {"q": "A line with `cat day1.log day2.log 2> /dev/null | wc -l` gives 5000. A teammate removed `day2.log` yesterday. What do you know?",
         "options": ["Nothing is wrong, because a number came", "The number has only one day in it, and the message is lost", "The number is 0 for each day", "`wc` counted the message as one line"],
         "answer": 1, "why": "`cat` went on with the file that it has, and its message went to `/dev/null`. Send the error output into a file that you read, not away."},
        {"q": "You run `jq .user events.jsonl | head -n 3`, and `null` comes three times. What is the most probable reason?",
         "options": ["The name `user` is not in these events", "The file is empty", "jq needs the option `-r` for text", "The file is a log with columns"],
         "answer": 0, "why": "For a name that does not exist, jq gives `null` and no error. Look at one full event with `head -n 1 events.jsonl | jq .`, and copy the correct name."},
        {"q": "You want to count the errors with `grep -c 401 access.log`. It gives 1311, but awk finds 1,290 lines with the status 401. Why?", "from": "d04",
         "options": ["`grep` counts the error output too", "`grep` counts each line two times", "awk skips the first lines of a file", "`401` also stands in other parts of some lines"],
         "answer": 3, "why": "`grep` looks for the text in the full line. Some lines have `401` in the number of bytes, for example. A longer pattern such as `'\" 401 '` gives 1290."}],
    "terms": [
        {"term": "Address", "plain": "The number of a computer that sends or gets data. Many computers can share one."},
        {"term": "Request", "plain": "One question to a web server, for example: give me this page."},
        {"term": "Output", "plain": "The result that a program writes. It goes to the screen, if you give it no other place."},
        {"term": "Pipe", "plain": "The sign `|`. It gives the output of one tool to the next one."},
        {"term": "Filter", "plain": "A tool that reads lines and writes lines, for example `sort`."},
        {"term": "Redirection", "plain": "The signs `>`, `>>` and `2>`. They send an output into a file."},
        {"term": "Error output", "plain": "The second way out of a program, for messages. It has the number 2, and it does not go through a pipe."},
        {"term": "JSON", "plain": "A form of text for data, where each value has a name. The tool jq reads it."}],
    "commands": [
        {"cmd": "awk '$9 >= 400 {print $1}' access.log", "what": "Print field 1 of each line with a status of 400 or more."},
        {"cmd": "sort | uniq -c | sort -rn | head", "what": "Count equal lines, and show the ten largest counts. It stands after a pipe."},
        {"cmd": "sort -o names.txt names.txt", "what": "Sort a file and write the result into the same file."},
        {"cmd": "bash top-errors.sh > top10.txt", "what": "Write the output into a file, and remove its old lines."},
        {"cmd": "cat access.log access.log.1 2> problems.txt", "what": "Write the messages into a file."},
        {"cmd": "jq -r .address events.jsonl", "what": "Take one value out of each event, with no quotes."},
        {"cmd": "jq 'select(.event == \"order\")' events.jsonl", "what": "Keep only the events that fit a condition."},
        {"cmd": "head -n 3 access.log | tee first.txt | wc -l", "what": "Write a copy of the lines into a file, and continue the pipe."}],
    "explain_back": {
        "prompt": "A teammate says: \"I need no `sort`. `uniq -c` counts equal lines, and `sort -rn` puts the largest one at the top.\" Explain what is wrong.",
        "answer": "`uniq` does not look at the full file. It compares each line with the line before it. If the same address comes back later, a new count begins. Then one address has two or more lines, and each one has only a part of the total. The last `sort` cannot join them. So a first `sort` must put equal lines together."},
    "interview": [
        {"q": "How do you find the ten addresses with the most errors in an access log?",
         "a": "I look at one line and find the fields. Then I build the line tool by tool. awk prints the address of each line with an error. `sort` and `uniq -c` count. `sort -rn` puts the largest count first, and `head` keeps ten. I check that the sum of the counts is the number of errors."},
        {"q": "What is the difference between `>`, `2>` and a pipe?",
         "a": "`>` sends the output into a file and empties the file first. `2>` does the same with the error output. A pipe sends the output to the next program. The error output does not go through a normal pipe, so messages do not come into the data."},
        {"q": "Which tool of a pipe needs the full input before it writes something?",
         "a": "`sort`, because the last line can be the first one in the order. awk, `uniq` and `grep` can write while they read. So a line with `sort` gives no result for a log that never ends, for example with `tail -f`."},
        {"q": "One address sends most of the errors. Do you block it?",
         "a": "First I look at what it does and who is behind it. A school or an office can have hundreds of people behind one address. If I see only wrong logins and no customer, I block it. I also know that the attacker can change the address, so I want a limit of tries for each account."}],
    "deeper": {"minutes": 5, "body": """Can one tool do all of this? Yes: awk can count with a table in its memory, and then the first `sort` is not necessary.

```text
$ awk '$9 >= 400 {n[$1]++} END {for (a in n) print n[a], a}' access.log |
    sort -rn | head -n 3
412 203.0.113.66
238 198.51.100.20
96 192.0.2.38
```

`n[$1]++` adds one to the count of this address. The part after `END` runs one time, after the last line, and prints all counts. The three numbers are the same as with `sort` and `uniq`.

When is this better? `sort` must put all lines in order, but awk keeps only one number for each address. This helps with a very large log that has few different addresses. For a daily question, the longer line with small tools is easier to read and to check. On the test Mac, it took less than one second for 12,400 lines."""},
    "sources": [
        {"title": "The standard for uniq (POSIX)", "url": POSIX + "uniq.html"},
        {"title": "The standard for awk (POSIX)", "url": POSIX + "awk.html"},
        {"title": "The standard for the shell: pipes and redirection (POSIX)", "url": POSIX + "V3_chap02.html"},
        {"title": "jq: the manual", "url": "https://jqlang.org/manual/"},
        {"title": "nginx: the module for deny and allow", "url": NGINX + "ngx_http_access_module.html"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d05.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d05.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 4, 6): L["sections"][n - 1]["try"]["code"]["in"] = "error-count"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
