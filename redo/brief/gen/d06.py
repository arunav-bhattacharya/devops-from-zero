"""Lesson d06, "Users, permissions and services", one part for each chapter of the film. Run: python3 redo/brief/gen/d06_stage.py, then python3 redo/brief/gen/d06.py

Each output comes from a run on the practice server of labs/sales-report (Ubuntu 24.04 with systemd, in a container). The scripts and the logs:
redo/brief/runs/d06/. The film: videos/story/d06. The text obeys ASD-STE100.
The page has the work at the desk, and what the film leaves out: folders, umask, signals, disk and ports.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d06_fig import F4
MAN = "https://man7.org/linux/man-pages/"
FILE = "/srv/reports/sales-2026-12.csv"

S0 = """Read the error as the user who gets it. A program that works with your account can fail with the account of the job.

Three accounts have a part in this story:

| User | What it does | Can it write the file of December? |
|---|---|---|
| `victor` | He signs in and works | No |
| `report` | It runs the job each night | It must, but it cannot |
| `www-data` | It runs the web server, the program that sends the pages. One page shows the file | No, it only reads |

The box below starts the practice server in the state of the tenth of December. On this server, the job wrote its messages into the file `/var/log/sales-report.log`. Since the first of December, each new line ends with the words `Permission denied`.

The file has nine of these lines, one for each night. The website had no error, because the old report was still there. A file with an old date can be the only sign of such a fault.

The command `sudo -u report sales-report` starts the job with its own user, and it gives the same error at once. You run it in the next part. It is a good first test for each job that fails only at night: the user, the program and the error are the same."""

S1 = """Ask two questions before you use `sudo`: which user am I now, and which user does this command need?

Linux keeps its users in the file `/etc/passwd`, with one line for each user. The sign `:` stands between the fields:

```text
$ grep -E '^(root|www-data|victor|report):' /etc/passwd
root:x:0:0:root:/root:/bin/bash
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
victor:x:1001:1001::/home/victor:/bin/bash
report:x:997:997::/home/report:/usr/sbin/nologin
```

Field 3 is the number of the user, and field 4 is the number of its group. The last field is the program that starts when the user signs in. For `victor`, this is a shell. For `report`, it is `nologin`, which only prints a message and stops.

You make a user for a job with one command. Our lab did it so:

```bash
$ sudo useradd -r -s /usr/sbin/nologin report
```

The option `-r` makes a system user: an account for a program and not for a person.

| Command | What it does |
|---|---|
| `sudo ls` | Runs `ls` as root |
| `sudo -u report ls` | Runs `ls` as the user `report` |
| `sudo -l` | Shows what you may do with sudo |

Usually, sudo asks for your own password. Our practice server does not ask, so that you can work faster. Do not copy this setting to a real server.

sudo also writes each command into the log of the system, with the name of the person. So a team can find out later who changed a file."""

S2 = """Repair the owner with `chown`, and change the letters with `chmod` only when a right is missing.

The film shows the nine letters. In commands, people often write them as three numbers. Read is 4, write is 2, run is 1, and you add them for each block:

| Number | Letters | Use it for |
|---|---|---|
| `644` | `rw-r--r--` | A normal file: the owner writes, all read |
| `640` | `rw-r-----` | A file that only the owner and one group read |
| `600` | `rw-------` | A password or a key |
| `755` | `rwxr-xr-x` | A program, or a folder |

We tried `640` on the report. The web server then gave the status 403, because `www-data` is not in the group `report`. With `644`, the status was 200 again.

The first block that fits counts. The kernel, the central part of Linux, does not look for the best one. We made a file with `chmod 044`, so its owner has no right. The owner got `Permission denied`, and a different user read it with no error.

A folder has the same letters, but they have a different meaning:

| Letter | In a folder |
|---|---|
| `r` | You can list the names |
| `w` | You can make, rename and delete files in it (you need `x` too) |
| `x` | You can go in and open the files, if their own letters permit it |

This has a result that surprises many people. The folder `/srv/reports` belongs to `report`. So `report` was able to delete the file of root, but not to write into it.

```text
$ sudo -u report rm -f /srv/reports/sales-2026-12.csv
$ sudo -u report sales-report
/srv/reports/sales-2026-12.csv: 828 books
```

Why does a new file have `644` and not `666`? Each process has a mask, the `umask`. It takes rights away from each new file. On our server it is `0022`: no write for the group and for all others."""

S3 = """Stop a process with `kill` and its number first. Use `kill -9` only when the process does not react.

First, find the process. The command `ps` prints one line for each one:

```text
$ ps -eo pid,user,comm
    PID USER     COMMAND
      1 root     systemd
     92 root     nginx
     93 www-data nginx
    104 victor   bash
    152 victor   ps
```

We left out four lines. Your numbers can be different, but systemd always has the number 1 here. The option `-e` takes all processes, and `-o` says which columns you want.

nginx has two processes, and the reason is security. Only root may open port 80 on a normal server. The first process does this, and the second one answers the visitors with few rights.

To stop a process, you send it a **signal**: a short message from Linux to a process. The name of the command is `kill`, even when the message is polite.

| Signal | You send it with | What happens | Exit code |
|---|---|---|---|
| INT (2) | Ctrl+C | The program can clean up and stop | 130 |
| TERM (15) | `kill 168` | The program can clean up and stop | 143 |
| KILL (9) | `kill -9 168` | Linux ends it, and the program cannot react | 137 |

The exit code is 128 plus the number of the signal. A program that catches the signal can give a different code. Our program `year-report` cleans up and ends with 0.

You see the code 137 also in containers: Docker first sends TERM, and after ten seconds KILL."""

S4 = """Write the user into the service, and give the time to a timer. These are the two complete files:

```ini sales-report.service:6
[Unit]
Description=Sales report of the Bookshop

[Service]
Type=oneshot
User=report
ExecStart=/usr/local/bin/sales-report
```

```ini sales-report.timer:5
[Unit]
Description=Sales report each night

[Timer]
OnCalendar=*-*-* 23:30:00
Persistent=true

[Install]
WantedBy=timers.target
```

If you leave out the line `User=`, the service runs as root. No message tells you this.

| Line | Meaning |
|---|---|
| `Type=oneshot` | The program does its work and stops. `systemctl start` waits for its end |
| `OnCalendar=` | The time. The three stars are the year, the month and the day |
| `Persistent=true` | A start that was lost while the server was off comes later |
| `[Install]`, `WantedBy=timers.target` | For `enable`: systemd starts this timer together with all other timers, each time the server starts |

You enable the timer, not the service. The service has no `[Install]` part, because the timer starts it.

Three more facts help you:

- systemd can start a timer up to one minute late. The setting `AccuracySec=` changes this.
- The command `systemd-analyze calendar '*-*-* 23:30:00'` shows when a time comes next. So you can test a time before you use it.
- A program that runs all day, such as a web server, has no timer. There, `Restart=on-failure` in the part `[Service]` starts it again after a fault.

We let the timer run each ten seconds for a test. In 25 seconds, the job finished three times, and the owner of the file was always `report`."""

S5 = """When a service fails, look at four things in this order: its log, the owner, the disk and the port.

`journalctl` has options for the usual questions:

| Command | What you see |
|---|---|
| `journalctl -u sales-report -n 20` | The last 20 lines of one service |
| `journalctl -u sales-report -f` | New lines when they come |
| `journalctl -u sales-report --since yesterday` | The lines from yesterday on |
| `journalctl -u sales-report -p err` | Only errors that systemd or the program marked as errors |

Victor can read the journal because he is in the group `adm`. Without such a group, you see only your own lines, or you need `sudo`.

Is the disk full? Then no user can write, and the message is `No space left on device`. Two commands find the place:

```text
$ df -h /
Filesystem      Size  Used Avail Use% Mounted on
overlay          59G   49G  6.7G  88% /
$ sudo du -sh /var/* | sort -h | tail -n 3
1.1M	/var/cache
5.7M	/var/lib
17M	/var/log
```

`df` shows how full the disk is, and `du` shows which folder is large.

Is the port used already? A port is a number at which a program waits for connections. Only one program can normally wait at one address and port. A second nginx stops with this error:

```text
$ sudo nginx
nginx: [emerg] bind() to 0.0.0.0:80 failed (98: Address already in use)
```

It prints more lines like this. `ss` shows who has the port, and only root sees the names of processes of other users:

```text
$ sudo ss -ltnp
State  Local Address:Port Process
LISTEN 0.0.0.0:80         users:(("nginx",pid=93,fd=5),("nginx",pid=92,fd=5))
```

We left out three columns and one line."""

S6 = """Choose the smallest thing that always starts the job with the correct user.

| Your case | Use |
|---|---|
| One time, now | `sudo -u report sales-report` |
| Each day, for you alone, on your laptop | A line in cron |
| Each night, on a server, for other people | A service and a timer |
| All day, for example a web server | A service with `Restart=on-failure` |
| A program in a container | The line `USER` in the Dockerfile |

The last line has the same reason as `User=`. If a Dockerfile has no line `USER`, the program usually runs as root in the container. The lesson [An image that is ready for the world](#d22) shows this.

When you read `Permission denied`, go through these questions:

1. Which user runs the program? Look into the service, or use `ps`.
2. Who is the owner of the file, and which block of letters fits? Use `ls -l`.
3. Can this user go into each folder on the path? Use `ls -ld` with each folder.
4. What is the smallest repair: the owner, one letter, or a group?

`systemctl --failed` waits for you, and it does not call you. For a job that people need, connect it to an alarm. The lesson [Alarms with Prometheus and Alertmanager](#d52) shows how."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Start the practice server", 6,
    ["Start Docker. Open the folder `labs/sales-report` in the terminal.",
     "Run the first two lines of the box. They build the server and start it.",
     "Run the third line. It waits two seconds, because the web server does not answer directly after the start. Then it reads the report as a customer of the website does.",
     "Run the last line. Now you are `victor` on the server."],
    "Five books, and `The Winter Harbour,3`. After the last line, the prompt has the names `victor` and `bookshop`.",
    "docker build -t bookshop-server:1 .\ndocker run -d --privileged --name bookshop -h bookshop -p 8080:80 bookshop-server:1\nsleep 2; curl localhost:8080/reports/sales-2026-12.csv\ndocker exec -it -u victor -w /home/victor bookshop bash")
T1 = step("Ask as the job, and see who you are", 4,
    ["Stay on the server: the boxes from here on work only there. Run the first line of the box. You see the error of the nine nights.",
     "Run the next two lines. They show your user and your groups.",
     "Run the next two lines. The same command runs as root and as `report`.",
     "Run the last two lines. A file with secrets is closed for you, and open for root."],
    "`Permission denied`, then `victor`, then `uid=1001(victor)` with the groups `adm` and `sudo`. Then `root` and `report`. The sixth line gives `Permission denied` too, and the last line prints one line of the file.",
    "sudo -u report sales-report\nwhoami\nid\nsudo whoami\nsudo -u report whoami\ngrep victor /etc/shadow\nsudo grep victor /etc/shadow")
T2 = step("Repair the owner", 5,
    ["Run the first line of the box. Find the owner of the two files.",
     "Run the second and the third line. They give the file back, and start the job with its user.",
     "Run the next two lines. A normal `sudo` now changes nothing at the owner.",
     "Run the last two lines. You see why `chmod` alone needs the correct user too."],
    "`root   root` in the line of December, then `828 books` two times. The owner stays `report`. The sixth line gives `Operation not permitted`, because `victor` is not the owner. The last line prints `0022`.",
    f"ls -l /srv/reports\nsudo chown report:report {FILE}\nsudo -u report sales-report\nsudo sales-report\nls -l {FILE}\nchmod 600 {FILE}\numask")
T3 = step("Stop a process, politely and not politely", 5,
    ["Run the first three lines of the box. A slow program starts in the background, and you see its half file.",
     "Run the fourth and the fifth line. They send TERM, and look for the file.",
     "Run the next two lines. The program starts again, and KILL ends it.",
     "Run the last two lines. They look for the file and delete it."],
    "`I clean up` and `exit code 0`, and then no file. After `kill -9`, you see `exit code 137`, and the file is still there. Your shell can print more lines, such as `Killed`.",
    "year-report & p=$!\nps -o pid,user,args -p $p\ncat /tmp/year.part\nkill $p; wait $p; echo \"exit code $?\"\nls /tmp/year.part\nyear-report & p=$!\nsleep 1; kill -9 $p; wait $p; echo \"exit code $?\"\nls /tmp/year.part\nrm /tmp/year.part")
T4 = step("Give the job to systemd", 6,
    ["The two files are in your home folder. Run the first two lines of the box. They copy the files, and systemd reads them.",
     "Run the third and the fourth line. The timer is on, and the old line of cron is gone.",
     "Run the fifth line. Look at the time of the next start.",
     "Run the last two lines. They start the job by hand and show the owner."],
    "`Created symlink ...`, then a table with `23:30:00` in the column `NEXT`. The start prints nothing. The two files belong to `report`.",
    "sudo cp sales-report.* /etc/systemd/system/\nsudo systemctl daemon-reload\nsudo systemctl enable --now sales-report.timer\nsudo rm /etc/cron.d/sales-report\nsystemctl list-timers sales-report.timer\nsudo systemctl start sales-report\nls -l /srv/reports")
T5 = step("Make a bad night, and find it", 5,
    ["Run the first two lines of the box. The file gets the wrong owner, and the start fails.",
     "Run the next two lines. Find the reason in the log, and the service in the list.",
     "Run the last three lines. They repair the owner, start the job, and show the list again."],
    "`Job for sales-report.service failed`. The log has `Permission denied` and `Failed to start`. The list has one line, and at the end `0 loaded units listed`.",
    f"sudo chown root:root {FILE}\nsudo systemctl start sales-report\njournalctl -u sales-report -n 4\nsystemctl --failed\nsudo chown report:report {FILE}\nsudo systemctl start sales-report\nsystemctl --failed")

FILM = "The film and the lesson diagram show this picture already. The part adds tables, exceptions and measured results."
ref = lambda title, url: {"title": title, "url": url, "kind": "docs"}
HOST = {"dir": "sales-report", "branch": "", "shell": "zsh"}
SECTIONS = [
    {"h": "Nine days old", "steps": [1, 2], "still": "1.96", "body": S0, "try": T0, "no_figure": "Three users with the same questions are a table.",
     "q": "Why does a job fail each night when it works for you?",
     "next": "What is a user, and what does sudo change?",
     "refs": [ref("sudo: run a command as a different user", MAN + "man8/sudo.8.html")]},
    {"h": "Users and root", "steps": [3, 7], "still": "7.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "What is a user, and what does sudo change?",
     "next": "How does Linux decide who may write into a file?",
     "refs": [ref("The file /etc/passwd", MAN + "man5/passwd.5.html")]},
    {"h": "Rights of a file", "steps": [8, 14], "still": "13.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How does Linux decide who may write into a file?",
     "next": "From where does a program get its user, and how do you stop it?",
     "refs": [ref("How Linux checks a path and its permissions", MAN + "man7/path_resolution.7.html"), ref("chmod", MAN + "man1/chmod.1.html")]},
    {"h": "Processes and signals", "steps": [15, 15], "still": "15.96", "body": S3, "figure": F4, "try": T3,
     "q": "From where does a program get its user, and how do you stop it?",
     "next": "Who starts the job each night, always with the same user?",
     "refs": [ref("Signals", MAN + "man7/signal.7.html")]},
    {"h": "A service with its own user", "steps": [16, 19], "still": "19.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "Who starts the job each night, always with the same user?",
     "next": "Where do you see that a night went wrong?",
     "refs": [ref("systemd: User and other settings of a process", MAN + "man5/systemd.exec.5.html"), ref("systemd: timers", MAN + "man5/systemd.timer.5.html")]},
    {"h": "Log, disk and ports", "steps": [20, 21], "still": "21.96", "body": S5, "try": T5, "no_figure": "Options of one command are a table, and the outputs are real terminal lines.",
     "q": "Where do you see that a night went wrong?",
     "next": "Do you need a service for each small program?",
     "refs": [ref("journalctl", MAN + "man1/journalctl.1.html"), ref("ss: who waits at which port", MAN + "man8/ss.8.html")]},
    {"h": "When, dos and don\u2019ts", "steps": [22, 24], "still": "23.96", "body": S6, "no_figure": "Five cases with one answer each are a table.",
     "q": "Do you need a service for each small program?",
     "next": "How does a job run on a different server, and what does cron do with its errors? The lesson [Scripts that you can trust](#d07) shows it.",
     "refs": []},
]

L = {
    "id": "d06", "format": 2, "title": "Users, permissions and services", "minutes": 80, "film": "d06-concept", "terminal": {"dir": "~", "branch": "", "shell": "bash"},
    "lead": "Victor starts a sales report one time with sudo. The new file belongs to root, so the nightly job cannot write into it. For nine days, the shop buys books by old numbers, and nobody sees an error.",
    "goal": "By the end, you can read the owner and the permissions of a file, and repair them. You can also stop a process correctly, run a job as a service with its own user, and find a failed night in the log.",
    "before": [
        {"id": "d03", "idea": "A path names a file or a folder, and a command has options and arguments."},
        {"id": "d05", "idea": "A program has two ways out: the output and the error output. `>` and `2>` send them into files."}],
    "warmup": {
        "q": "The file `list.txt` belongs to you. You run `sudo bash -c 'date > list.txt'`. Who is the owner after that?",
        "options": ["root, because root wrote last", "You, because an old file keeps its owner", "Nobody, until you run `chown`", "The group `sudo`"],
        "answer": 1,
        "why": "The user who makes a file is its owner. A later write into the same file does not change this. If the file was not there, root made it, and then root is the owner. This is why the fault of Victor came only on the first of the month."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares Linux with a theater. The permissions of a file are the list at one door, with a line for the owner, for one group and for all others. The user root is the house master with all keys. systemd is the stage manager, who starts each evening and writes it into a book. The picture stops at one place: a guard can make an exception for a friend, but Linux cannot.",
    "in_your_world": "You meet this on a server, when a deploy ran one time as root and the app cannot write its log after that. You meet it also with containers. A program in a container writes into a folder of your server, and the new files belong to root. In a code review, look for a service file with no line `User=`, and for a script with `chmod 777`.",
    "mistake": "The usual mistake is `sudo` in front of each command that fails. The command works then, but each new file belongs to root. The next normal start fails, often hours later and in a different program. When you see `Permission denied`, first ask who you are with `whoami`, and who the owner is with `ls -l`.",
    "compare": {
        "title": "Three ways to start the same job",
        "head": ["Question", "sudo", "sudo -u report", "systemctl start"],
        "rows": [["Which user runs the job?", "root", "`report`", "The user in the service file"],
                 ["Who owns a new file?", "root", "`report`", "`report`"],
                 ["Where are the messages?", "On your screen", "On your screen", "In the journal"],
                 ["Can you forget the user?", "Yes", "Yes", "No, it is in the file"]],
        "note": "A line in cron is one more way. It has a user too, but its messages go where the line sends them."},
    "worked": {
        "title": "Be Linux for one minute",
        "steps": [
            {"say": "A process of the user `olga` wants to write into this file. She is in the groups `olga` and `team`.",
             "code": "-rw-r--rw- 1 max team 120 Dec  3 09:00 plan.txt", "lang": "text"},
            {"say": "First question: is `olga` the owner? The owner is `max`, so the first block does not count.",
             "code": "rw-   max     no", "lang": "text"},
            {"say": "Second question: is `olga` in the group `team`? Yes. So the second block counts, and you stop here.",
             "code": "r--   team    yes", "lang": "text"},
            {"say": "The block permits read, and not write. Your answer is `Permission denied`.",
             "code": "write: Permission denied", "lang": "text"},
            {"say": "The last block permits write to all others. But `olga` is not one of the others, because the second block fits. A person outside the team can write, and she cannot."}]},
    "lab": {
        "title": "A second job with its own user", "minutes": 20,
        "files": ["labs/sales-report/README.md", "labs/sales-report/year-report", "labs/sales-report/sales-report.service"],
        "run": "docker exec -it -u victor -w /home/victor bookshop bash",
        "steps": ["If you are not on the practice server now, run the command above. After the prompt `victor@bookshop`, type `sudo useradd -r -s /usr/sbin/nologin yearly`. It makes a user for the program `year-report`.",
                  "Copy `sales-report.service` to `year-report.service`, and change it with `nano`. Use `Type=simple` and the new user.",
                  "Copy the file into `/etc/systemd/system/`, let systemd read its files, and start the service.",
                  "Find the process with `ps`. Which user does it have? Then wait for its end, about one minute.",
                  "Look at the owner of `/tmp/year.csv`. Then start the service again, stop it after three seconds, and read its log."],
        "hints": ["Only three lines are different: `Type`, `User` and `ExecStart`. Change the description too.",
                  "To find the process: `ps -eo pid,user,args | grep year`.",
                  "You stop a service with `sudo systemctl stop year-report`. systemd sends the signal TERM."],
        "done_when": "The process and the file `/tmp/year.csv` belong to `yearly`. After the stop, the log has the line `I clean up`. To remove the server at the end, leave it with `exit` and run `docker rm -f bookshop`."},
    "drill": {
        "title": "Write the service from memory", "minutes": 5,
        "prompt": "Close this page. Write the part `[Service]` for the program `/usr/local/bin/backup`. It does its work one time, and it runs as the user `backup`. Then compare your lines with the answer.",
        "answer": {"lang": "ini", "src": "[Service]\nType=oneshot\nUser=backup\nExecStart=/usr/local/bin/backup"}},
    "recap": ["Each file and each process has a user. Root can do almost all things.",
              "The owner, the group and all others have three letters each, and the first block that fits counts.",
              "The user who makes a file is its owner. `chown` changes the owner, and `chmod` changes the letters.",
              "`kill` asks a process to stop. `kill -9` ends it with no time to clean up.",
              "A service says what runs and with which user. A timer says when.",
              "`journalctl -u` and `systemctl --failed` show a bad night. `df` and `ss` answer the questions about disk and port."],
    "quiz": [
        {"q": "A nightly job writes `Permission denied` for a file. With `sudo`, the same program works. What do you do first?",
         "options": ["Run the job with `sudo` each night", "Look at the owner of the file, and at the user of the job", "Set the file to `777`", "Delete the file and wait for the night"],
         "answer": 1, "why": "Root can write almost each file, so a start with `sudo` tells you nothing about the fault. The owner and the user of the job show which right is missing."},
        {"q": "A file has the line `-rw-r----- 1 anna web`. The web server runs as `www-data`, which is in the group `web`. What can it do?",
         "options": ["Read the file, and not change it", "Read and change the file", "Nothing, because it is not the owner", "Only run the file"],
         "answer": 0, "why": "`www-data` is not the owner `anna`, but it is in the group `web`. So the second block counts, and `r--` permits only read."},
        {"q": "A teammate writes a service file with `ExecStart=` and no line `User=`. It works at once. What is the risk?",
         "options": ["The service stops after one minute", "The service cannot write a log", "The service runs as root, so a fault in it has no limit", "systemd starts the service two times"],
         "answer": 2, "why": "For a service of the system, the default user is root. No warning comes. Each file that the service makes belongs to root, and an attacker who gets into the program has all rights."},
        {"q": "A process has a half file, and you want to stop it. Which order is correct?",
         "options": ["`kill -9`, and then `kill`", "Only `kill -9`, because it always works", "Restart the server", "`kill`, wait, and then `kill -9` only if it still runs"],
         "answer": 3, "why": "`kill` sends TERM, and a program can catch it and clean up. No program can catch KILL. On our server, the half file stayed after `kill -9`."},
        {"q": "A line in cron ends with `> /dev/null 2>&1`, and the job fails each night. What do you see?", "from": "d05",
         "options": ["The message on the screen of root", "Nothing: the output and the error output go away", "Only the error output", "A mail with the exit code"],
         "answer": 1, "why": "`>` sends the output to `/dev/null`, and `2>&1` sends the error output to the same place. Nobody can read it after that. A service writes both into the journal."}],
    "terms": [
        {"term": "User", "plain": "An account with a name and a number. A person or a program can have one."},
        {"term": "root", "plain": "The user with the number 0. Linux checks almost no permission for it."},
        {"term": "sudo", "plain": "A command that runs one other command as root, or as a different user."},
        {"term": "Owner and group", "plain": "The user to whom a file belongs, and one set of users with rights of their own."},
        {"term": "Permission", "plain": "The right to read, to write or to run a file."},
        {"term": "Process", "plain": "A program that runs. It has a number and a user."},
        {"term": "Service", "plain": "A program that the server starts. A file says what runs, and with which user."},
        {"term": "systemd", "plain": "The first process on most Linux servers. It starts the services and keeps their log."}],
    "commands": [
        {"cmd": "ls -l /srv/reports", "what": "Show the permissions, the owner and the group of each file."},
        {"cmd": "sudo -u report sales-report", "what": "Run a program as a different user."},
        {"cmd": f"sudo chown report:report {FILE}", "what": "Change the owner and the group of a file."},
        {"cmd": "ps -eo pid,user,args", "what": "Show each process with its number and its user."},
        {"cmd": "sudo systemctl enable --now sales-report.timer", "what": "Switch a timer on, now and for each start of the server."},
        {"cmd": "sudo systemctl start sales-report", "what": "Start a service by hand, with the user from its file."},
        {"cmd": "journalctl -u sales-report -n 20", "what": "Read the last 20 lines of the log of a service."},
        {"cmd": "sudo ss -ltnp", "what": "Show which process waits at which port."}],
    "explain_back": {
        "prompt": "A teammate says: \"I ran the job with sudo on the first of the month, and it worked. The error must come from a different place.\" Explain what happened.",
        "answer": "On the first of the month, the file for the new month was not there. The user who makes a file is its owner. With sudo, the job ran as root, so the new file belongs to root. The nightly job has a different user, and for this user the last block of letters counts. It permits only read. So the start with sudo worked, and it also made the fault. Give the file back with `chown`, and start the job through systemd from now on."},
    "interview": [
        {"q": "A program gets `Permission denied`. How do you find the reason?",
         "a": "First I find the user of the process, with `ps` or in the service file. Then I look at the owner, the group and the letters with `ls -l`. I check which block fits the user, because only this one counts. I also look at each folder on the path, because the user needs `x` there. Then I make the smallest change."},
        {"q": "What is the difference between `chown` and `chmod`?",
         "a": "`chown` changes to whom a file belongs, and normally only root can do it. `chmod` changes what the owner, the group and the others may do. The owner of the file can do this too. For a wrong owner, `chmod 777` hides the fault and opens the file for all users."},
        {"q": "What is the difference between SIGTERM and SIGKILL?",
         "a": "SIGTERM asks a process to stop. The process can catch it, finish its work and clean up. Nothing can catch SIGKILL, so half files can stay. Docker and systemd send SIGTERM first, and SIGKILL after a time limit."},
        {"q": "Why do you use a systemd service for a job, and not a script that somebody starts?",
         "a": "The service file has the user, the program and its settings, so each start is the same. A timer starts it each night, also after a restart of the server. The messages go into the journal, and `systemctl --failed` shows a bad run. The file can also go into Git and through a review."}],
    "deeper": {"minutes": 5, "body": """Can the job repair itself? In one way, yes. A program can write a new file first, and then move it over the old one:

```bash
$ sales > new.csv && mv new.csv sales-2026-12.csv
```

`mv` does not write into the old file. It changes a name in the folder, so the rights of the folder count. In our lab, the folder belongs to `report`, and so this move works even when the old file belongs to root. We tried it with `sort`, and the new file belonged to `report`.

This way has a second good point: a reader never sees a half file. Many programs save their files so.

But it also hides that somebody worked as root. So use it for safe writes, and not as the cure for a wrong owner. The cure is still the service with a fixed user.

systemd can also take more rights away from a service. With `ProtectSystem=strict`, the service sees almost the full system as read-only, and `ReadWritePaths=/srv/reports` opens one folder again. We did not run these two settings. You find them in the documentation of `systemd.exec`."""},
    "sources": [
        {"title": "How Linux checks a path and its permissions", "url": MAN + "man7/path_resolution.7.html"},
        {"title": "systemd: User and other settings of a process", "url": MAN + "man5/systemd.exec.5.html"},
        {"title": "systemd: timers", "url": MAN + "man5/systemd.timer.5.html"},
        {"title": "Signals in Linux", "url": MAN + "man7/signal.7.html"},
        {"title": "journalctl", "url": MAN + "man1/journalctl.1.html"}],
}
SECTIONS[0]["terminal"] = HOST      # part 1 is on the laptop, all others are on the server

try:
    L["stage"] = json.loads((ROOT / "content/stage/d06.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d06.json"
# the copy button gives a form that runs only on the practice server
for n in (2, 3, 4, 5, 6): L["sections"][n - 1]["try"]["code"]["on"] = "bookshop"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
