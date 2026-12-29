"""Lesson d07, "Scripts that you can trust", one part for each chapter of the film. Run: python3 redo/brief/gen/d07_stage.py, then python3 redo/brief/gen/d07.py

Each output comes from a run on the two practice servers of labs/shop-backup (Ubuntu 24.04 with cron and SSH, in containers). The scripts and the logs:
redo/brief/runs/d07/. The film: videos/story/d07 (its script: d07_story.py). The text obeys ASD-STE100.
The page has the work at the desk, and what the film leaves out: export, the exceptions of strict mode, ShellCheck, known_hosts, several days.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d07_fig import F6
MAN = "https://man7.org/linux/man-pages/"
NIGHT = "env -i PATH=/usr/bin:/bin ./backup.sh"

S0 = """Know what a backup protects: the lists that a database keeps. First, see why a plain file is not enough. These are the two programs of the film, by hand:

```text
$ cat orders.csv
Ann,The Last Tram,paid
$ cp orders.csv web.csv
$ cp orders.csv app.csv
$ echo 'Ben,Small Boats,not paid' >> web.csv
$ echo 'Cem,A Map of Rain,paid' >> app.csv
$ mv web.csv orders.csv
$ mv app.csv orders.csv
$ cat orders.csv
Ann,The Last Tram,paid
Cem,A Map of Rain,paid
```

The last `mv` replaced the full file, so the order of Ben is gone, with no error. A database takes one change after the other. Here are the same three orders, and one question:

```text
$ sqlite3 -box small.db "SELECT * FROM orders"
┌──────┬───────────────┬──────┐
│ name │     book      │ paid │
├──────┼───────────────┼──────┤
│ Ann  │ The Last Tram │ yes  │
│ Ben  │ Small Boats   │ no   │
│ Cem  │ A Map of Rain │ yes  │
└──────┴───────────────┴──────┘
$ sqlite3 small.db "SELECT name, book FROM orders WHERE paid = 'no'"
Ben|Small Boats
```

| Word | What it means |
|---|---|
| Database | A program that keeps lists, and answers questions about them |
| Table | One list, for example `orders` |
| Row | One line of the table: one order |
| Column | One fact of each row, for example `paid` |
| SQL | Structured Query Language: the language of the questions |

`SELECT` names the columns that you want, and the star means all of them. `FROM` names the table, and `WHERE` keeps only the rows that fit.

Now look at the result of the job, and not at its last message. The result is a file in `/srv/backup`.

This is the full script that Zoe finds:

```bash backup.sh:4
#!/bin/bash
cd /srv/backup
rm -f shop.dump
shop-export shop.dump
echo "backup done"
```

Two things make a text file into a script that you can start by its name:

| What | Why | If it is missing |
|---|---|---|
| The first line, `#!/bin/bash` | Linux reads it and starts this program with the file | A different shell can read the file, with different rules |
| The permission `x` | It permits you to run the file | `Permission denied` |

You start it with `./backup.sh`. The dot and the slash say: take the file from this folder. The shell does not look there alone, because your folder is not in the PATH.

The size of a file is a number of bytes. The export has 212434 bytes:

| Unit | How much | As text |
|---|---|---|
| 1 byte | The space for one letter | `Z`. A letter such as `é` needs two |
| 1 megabyte (MB) | One million bytes | About five of our exports |
| 1 gigabyte (GB) | One thousand megabytes | About five thousand of them |

SQLite is a small database that keeps all its tables in one file. Our file is `shop.db`, and `shop-export` is a small stand-in for an export tool. For PostgreSQL, the tool is `pg_dump`. The faults and the cures of this lesson are the same.

The log has 11 lines, and each one looks good. A start by hand works too, so the first test found nothing."""

S1 = """Read a line of the crontab from the left: five places for the time, and then one command.

| Line begins with | When the job starts |
|---|---|
| `0 2 * * *` | Each day at 02:00 |
| `*/15 * * * *` | Each 15 minutes |
| `30 6 * * 1-5` | At 06:30, from Monday to Friday |
| `0 4 1 * *` | At 04:00 on the first day of the month |

`crontab -e` opens your timetable in an editor, and `crontab -l` prints it. Be careful with `crontab -r`: it deletes the full timetable, and it does not ask.

cron starts your command in a different world:

- It uses the shell `/bin/sh`, not bash. The line `#!/bin/bash` brings bash back for your script.
- It begins in your home folder. So write a full path, or use `cd` in the script.
- It does not read your files `.bashrc` and `.profile`.
- If the server is off at 02:00, this start is lost.

One sign has a special meaning in a crontab: `%`. cron makes a new line of it. We put `date +%F >> /home/zoe/day.log` into the crontab, and no file came. Put such a command into a script, or write `\\%`.

Did cron start the job at all? Its own log tells you. For one start, you see a line such as this:

```text
$ journalctl -u cron | grep CMD
Feb 04 02:00:01 bookshop CRON[132]: (zoe) CMD (/home/zoe/backup.sh >> ...)
```

This line says only that cron started the command. It does not say that the command worked."""

S2 = """Before you trust a script, start it with an empty list of settings:

```bash
$ env -i PATH=/usr/bin:/bin ./backup.sh
```

We asked different programs for the PATH that they give to a job:

| Who starts the job | Folders in the PATH | Has `/opt/bookshop/bin`? |
|---|---|---|
| The login of Zoe | 10 | Yes |
| cron on Ubuntu 24.04 | 9, from `/etc/environment` | No |
| cron on Debian 13 | 2: `/usr/bin` and `/bin` | No |
| systemd, in a service | 4 | No |

So a different way to start the job does not repair it. The test above gives only two folders. A script that works there also works with the other three.

A shell variable is not an environment variable at once. The word `export` decides if other programs get it:

```text
$ SHELF=A1
$ bash -c 'echo "child sees: [$SHELF]"'
child sees: []
$ export SHELF
$ bash -c 'echo "child sees: [$SHELF]"'
child sees: [A1]
```

The way goes only down. A program gets a copy, so it cannot change the settings of the program that started it. If a script has `export SHELF=B7`, your shell still has `A1` after it.

Three details cost beginners much time:

- Write no space around the `=`. `SHELF = A1` starts a program with the name `SHELF`.
- Put quotes around a variable: `"$SHELF"`. Without them, the shell cuts the value at each space.
- `SHELF=C3 ./script.sh` gives the value to this one start only."""

S3 = """Write `set -euo pipefail` as the second line of each new Bash script.

| Part | Without it | With it |
|---|---|---|
| `-e` | Bash goes on after a command that fails | The script stops |
| `-u` | A variable with no value is an empty text | The script stops and names the variable |
| `-o pipefail` | Only the last command of a pipe counts | Each command of the pipe counts |

An empty variable is dangerous near `rm`. If `DIR` has no value, then `rm -rf "$DIR"/*` means all folders of the server. With `-u`, the line does not run.

`-e` does not stop at each error. Bash ignores it at places where it expects a "no":

| Line | What occurs with `-e` |
|---|---|
| `if grep -q Chess backup.log; then` | The script goes on: `if` asks a question |
| `grep Chess backup.log` | The script stops, because no line fits and the code is 1 |
| `local n=$(grep -c done nofile.log)` | The script goes on, because `local` works. The error is lost |

If a search with no result is normal, write `|| true` after the command. The script then goes on.

For `local`, use two lines: first `local n`, and then `n=$(...)`.

Two codes tell you much before you read a message. The code `127` means that the shell did not find the command. The code `126` means that it found the file and was not able to run it.

ShellCheck reads your script and finds such traps before the night. It already has a remark on the first script of Zoe:

```text
$ shellcheck backup.sh
In backup.sh line 2:
cd /srv/backup
^------------^ SC2164 (warning): Use 'cd ... || exit' or 'cd ... || return'
in case cd fails.
```

It has no remark on the last version, because strict mode stops at a bad `cd`. We broke its long line in two."""

S4 = """Build the new result beside the old one, test it, and only then replace the old one. This is the script after the repair:

```bash backup.sh:7
#!/bin/bash
set -euo pipefail
export PATH=/opt/bookshop/bin:/usr/bin:/bin

cd /srv/backup
shop-export shop.new
test -s shop.new
mv shop.new shop.dump
echo "backup done"
```

The command `mv` in one folder changes only a name. So at each moment, `shop.dump` is a full file: the old one or the new one.

`test -s` is a small check. If it fails, the script stops, but it writes no message. One more line gives you a message for each failure:

```text
trap 'echo "FAILED in line $LINENO" >&2' ERR
```

Put it below `set`. `trap ... ERR` runs a command when strict mode finds an error, and `>&2` sends the text to the error output. With an empty file, we got `FAILED in line 8` and the exit code 1.

Now give the error output a place. This is the new line in the crontab:

```text
0 2 * * * /home/zoe/backup.sh >> /home/zoe/backup.log 2>&1
```

Read the end in three parts. `2` is the error output, `>` means "goes to", and `&1` means "the place of number one". Number one is the output. Without the `&`, the errors go into a new file with the name `1`.

The order is important. `2>&1` takes the place where the output goes now. So it must stand after `>> backup.log`.

Without this, cron tries to send the text by mail. On our server, its log had this line, one for each start with an error:

```text
(CRON) info (No MTA installed, discarding output)
```

MTA means a program that sends mail. Do not repair this with `> /dev/null 2>&1`. You find this end in many examples, and it throws the reason away."""

S5A = """A signature is a long number that fits only one text and one key. You can make one yourself, with the tool that also makes the key:

```text
$ echo 'I am Zoe' > text.txt
$ ssh-keygen -Y sign -f ~/.ssh/backup_key -n file text.txt
Signing file text.txt
Write signature to text.txt.sig
```

The one who checks needs three things: the text, the signature, and the public part. The file `signers` has the name `zoe` and the public part:

```text
$ ssh-keygen -Y verify -f signers -I zoe -n file -s text.txt.sig < text.txt
Good "file" signature for zoe with ED25519 key SHA256:...
```

Now change one letter, from `Zoe` to `Zoa`, and check it with the same signature:

```text
$ ssh-keygen -Y verify -f signers -I zoe -n file -s text.txt.sig < other.txt
Signature verification failed: incorrect signature
Could not verify signature.
```

On a server that has only the public part, nobody can sign the new text:

```text
$ ssh-keygen -Y sign -f ~/.ssh/backup_key.pub -n file other.txt
No private key found for public key "/home/zoe/.ssh/backup_key.pub"
```

| Question | Does a signature answer it? |
|---|---|
| Who signed this text? | Yes: a person who has the private part |
| Is the text still the same? | Yes: one different letter, and the check fails |
| Is the text secret? | No: each person can read it |
| Is the text true? | No: a person can also sign a wrong text |

Why can nobody calculate the private part from the public part? The calculation is quick in one direction only. The way back takes the computers of today much longer than a human life.

`ed25519` is the name of this calculation. In an SSH login, the text is new for each connection. So a thief who copies an old signature opens nothing with it.

For your own laptop, use a key with a passphrase, a password for the key file itself. A thief with the file then still needs the passphrase. A job at night cannot type it: with such a key, we got `Permission denied`."""

S5 = """Make one key for one job, and permit it only what this job needs.

| File | Where it is | What it does |
|---|---|---|
| `~/.ssh/backup_key` | Only on `bookshop` | The private part: it signs |
| `~/.ssh/backup_key.pub` | Can go to each server | The public part: it checks |
| `~/.ssh/authorized_keys` | On `archive` | The list of the public parts that may come in |
| `~/.ssh/known_hosts` | On `bookshop` | The servers that you accepted before |

The archive checks the key. SSH also checks the other direction: is this the real archive? The first time, `ssh` shows a short code, the fingerprint, and asks you. Compare the code with the one that you get from the owner of the server. Then your answer goes into `known_hosts`.

At night, nobody can answer this question. So make the first connection by hand, as the user of the job.

SSH refuses a private key that other users can read. After `chmod 644`, we got `WARNING: UNPROTECTED PRIVATE KEY FILE!` and `This private key will be ignored.` The correct mode is 600, and `ssh-keygen` sets it.

This is the limit in the list of the archive, on one line in the file:

```text
restrict,command="internal-sftp" ssh-ed25519 AAAAC3Nz... zoe@bookshop
```

`restrict` switches off the extra rights of a connection, for example tunnels. `command=` says what runs, and the wish of the visitor does not count. `internal-sftp` can only list, read and write files.

This limit has a hole: a thief with this key can still delete the copies on the archive. A stronger way is a store that keeps each version for a fixed time, or an archive that gets the files by itself.

Three short names stand on this page. SSH means Secure Shell: a shell on a different server, and nobody on the way can read the line. SFTP means SSH File Transfer Protocol: the rules for files that go through SSH. `scp` means secure copy: the command that copies one file on this way."""

S6 = """Restore the file one time before you call it a backup. Then choose the smallest tool for the job.

An empty database shows why the size is not enough. We made an export of a database with the wrong name:

```text
$ sqlite3 /tmp/wrong.db .dump > wrong.dump
$ echo $?
0
$ wc -c wrong.dump
52 wrong.dump
```

The exit code is 0, the file has 52 bytes, and `test -s` accepts it. But the file has no orders. Only the restore finds this: `no such table: orders`.

The shop has 4,120 orders, and the restore in the box below gives the same number. These are four checks, from the weak one to the strong one:

| Check | What it finds |
|---|---|
| Exit code of the export | The tool did not run, or it reported an error |
| `test -s` | The file is empty |
| Size against yesterday | A large part is missing |
| Restore and count | The content is wrong, or nobody can read it |

Which tool do you take?

| Your case | Use |
|---|---|
| A database in a cloud | The backup of the cloud, and one restore as a test |
| A job on Linux for other people | A [service and a timer](#d06), with the same script |
| A short list of commands | Bash with strict mode |
| Lists, numbers, JSON, or hundreds of lines | [Python](#d15), with tests |

One question stays open: who sees that no job ran at all? A log with no new line makes no noise. A good way turns the direction around: the job reports each good end, and an alarm comes when the report is missing. The lesson [Alarms with Prometheus and Alertmanager](#d52) shows how to build alarms."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Start the two servers, and see the fault", 6,
    ["Start Docker. Open the folder `labs/shop-backup` in the terminal.",
     "Run the first line of the box. It builds and starts the servers `bookshop` and `archive`.",
     "Run the second line. The prompt changes to `zoe@bookshop`: now you are on the server.",
     "After this prompt, type `cat backup.log`, and then `ls -l /srv/backup`. Compare the log with the folder.",
     "Type `./backup.sh`, and then `ls -l /srv/backup` again. The script works by hand."],
    "Eleven lines `backup done`, and then `total 0`. After the start by hand, the folder has the file `shop.dump` with 212434 bytes.",
    "docker compose up -d --build\ndocker compose exec bookshop su - zoe")
T1 = step("Ask cron for its settings", 5,
    ["Stay on `bookshop`: the boxes from here on work only there. Run the first line of the box. You see the job of the night.",
     "Run the second line. It adds a test job that starts each minute.",
     "Run the next two lines. They wait for cron and show what it gives to a job.",
     "Run the last two lines. They remove the test job and show the timetable again."],
    "Six settings, with `SHELL=/bin/sh`. `PATH` has nine folders, and `/opt/bookshop/bin` is not there. At the end, the timetable has one line again.",
    "crontab -l\n(crontab -l; echo '* * * * * env > /home/zoe/night.txt') | crontab -\nsleep 65\ncat night.txt\ncrontab -l | grep -v night.txt | crontab -\ncrontab -l")
T2 = step("Make the night at your desk", 5,
    ["Run the first two lines of the box. The shell keeps the value for itself.",
     "Run the next two lines. After `export`, a new program gets it.",
     "Run the fifth line. The script starts with only two folders.",
     "Run the last two lines. Look at the exit code and at the folder."],
    "First `child sees: []`, and then `child sees: [A1]`. The script writes `line 4: shop-export: command not found` and then `backup done`. The code is `0`, and the folder is empty.",
    "SHELF=A1\nbash -c 'echo \"child sees: [$SHELF]\"'\nexport SHELF\nbash -c 'echo \"child sees: [$SHELF]\"'\n" + NIGHT + "\necho $?\nls -l /srv/backup")
T3 = step("Let the script stop", 5,
    ["Run the first line of the box. ShellCheck reads the script.",
     "Run the second line. It adds strict mode as line 2. You can also use `nano backup.sh`.",
     "Run the next two lines. Make the night, and look at the code.",
     "Run the last two lines. A search with no result stops a strict script, and `|| true` permits it."],
    "First the remark `SC2164`. The script now writes only `line 5: shop-export: command not found`, and the code is `127`. The fifth line prints nothing, and the last line prints `goes on`.",
    "shellcheck backup.sh\nsed -i '1a set -euo pipefail' backup.sh\n" + NIGHT + "\necho $?\nbash -c 'set -e; grep Chess backup.log; echo \"goes on\"'\nbash -c 'set -e; grep Chess backup.log || true; echo \"goes on\"'")
T4 = step("Repair the script, then break it on purpose", 8,
    ["Open the script with `nano backup.sh`. Change it to the complete file above, and save it.",
     "Run the second and the third line of the box. The night works, and the file is there.",
     "Run the next three lines. They write a wrong folder into the PATH, and make the night again.",
     "Run the seventh line. It repairs the folder.",
     "Run the last two lines. The error output goes into the log from now on."],
    "`backup done`, and the file with 212434 bytes. With the wrong folder, you see `line 6: shop-export: command not found`, and the old file is still there. The crontab ends with `2>&1`.",
    "nano backup.sh\n" + NIGHT + "\nls -l /srv/backup\nsed -i 's#bookshop/bin#bookshop/bim#' backup.sh\n" + NIGHT + "\nls -l /srv/backup\nsed -i 's#bookshop/bim#bookshop/bin#' backup.sh\ncrontab -l | sed 's/backup.log$/backup.log 2>\\&1/' | crontab -\ncrontab -l")
LIMIT = "ssh -i ~/.ssh/backup_key copies@archive \\\n  \"sed -i 's/^/restrict,command=\\\"internal-sftp\\\" /' .ssh/authorized_keys\""
T5A = step("Sign a text, and change one letter", 5,
    ["Run the first line of the box. It makes the key. `-N ''` gives it an empty passphrase, because a job at night cannot type one.",
     "Run the next three lines. You write a text and sign it, and you put the public part into the file `signers`.",
     "Run the fifth line. It checks the text with the signature.",
     "Run the last two lines. They change one letter, and check it with the same signature."],
    "First `Good \"file\" signature for zoe`. After the change of one letter: `Signature verification failed: incorrect signature`.",
    "ssh-keygen -t ed25519 -N '' -f ~/.ssh/backup_key\necho 'I am Zoe' > text.txt\nssh-keygen -Y sign -f ~/.ssh/backup_key -n file text.txt\necho \"zoe $(cat ~/.ssh/backup_key.pub)\" > signers\n"
    "ssh-keygen -Y verify -f signers -I zoe -n file -s text.txt.sig < text.txt\necho 'I am Zoa' > other.txt\nssh-keygen -Y verify -f signers -I zoe -n file -s text.txt.sig < other.txt")
T5 = step("Send a copy to the archive", 7,
    ["Run the first line of the box. Answer `yes`, and type the password of this practice server: `practice`.",
     "Run the second line. It asks for no password now.",
     "Run the next two commands. The first one writes the limit in front of the key, and the second one tests it.",
     "Run the last two lines. The script gets its last step, and you make the night again."],
    "`Number of key(s) added: 1`, and then the answer `archive`. After the limit, the same command gives `This service allows sftp connections only.` The script ends with `backup done`.",
    "ssh-copy-id -i ~/.ssh/backup_key.pub copies@archive\nssh -i ~/.ssh/backup_key copies@archive hostname\n" + LIMIT +
    "\nssh -i ~/.ssh/backup_key copies@archive hostname\nsed -i '/^mv/a scp -i ~/.ssh/backup_key shop.dump copies@archive:' backup.sh\n" + NIGHT)
T6 = step("Restore the copy", 4,
    ["Run the first two lines of the box. They get the copy back and make a test database from it.",
     "Run the next two lines. Compare the number of orders in the test and in the shop.",
     "Run the last three lines. A database with the wrong name gives a file with a size and no orders."],
    "`4120` two times. Then `52 wrong.dump`, and the last line gives `no such table: orders`.",
    "scp -i ~/.ssh/backup_key copies@archive:shop.dump copy.dump\nsqlite3 test.db < copy.dump\nsqlite3 test.db 'SELECT count(*) FROM orders'\nsqlite3 /srv/shop/shop.db 'SELECT count(*) FROM orders'\n"
    "sqlite3 /tmp/wrong.db .dump > wrong.dump\nwc -c wrong.dump\nsqlite3 test2.db < wrong.dump; sqlite3 test2.db 'SELECT count(*) FROM orders'")

FILM = "The film and the lesson diagram show this picture already. The part adds tables, exceptions and measured results."
ref = lambda title, url: {"title": title, "url": url, "kind": "docs"}
CRON, BASH = "https://manpages.debian.org/bookworm/cron/crontab.5.en.html", MAN + "man1/bash.1.html"
HOST = {"dir": "shop-backup", "branch": "", "shell": "zsh"}
SECTIONS = [
    {"h": "A database, and an empty folder", "steps": [1, 5], "still": "3.96", "body": S0, "try": T0, "no_figure": "The film shows the lost order and the table. The part has short files and tables.",
     "q": "What does the shop lose, and why does a script say “done” when no file is there?",
     "next": "Who starts the script at night, and what does this program know?",
     "refs": []},
    {"h": "The substitute at night", "steps": [6, 8], "still": "8.96", "body": S1, "try": T1, "no_figure": "Four lines with one meaning each are a table. The film shows the parts of one line.",
     "q": "Who starts the script at night, and what does this program know?",
     "next": "From where does a program get its settings?",
     "refs": [ref("The crontab: times, settings and the percent sign", CRON)]},
    {"h": "The settings of the night", "steps": [9, 12], "still": "12.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "From where does a program get its settings?",
     "next": "Why did the script go on after the error?",
     "refs": [ref("The environment of a program", MAN + "man7/environ.7.html")]},
    {"h": "Stop at the first error", "steps": [13, 16], "still": "15.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "Why did the script go on after the error?",
     "next": "How does the script prove that its result is good?",
     "refs": [ref("Bash: set, and the exceptions of -e", BASH), ref("ShellCheck: SC2164", "https://www.shellcheck.net/wiki/SC2164")]},
    {"h": "Prove the result", "steps": [17, 19], "still": "18.96", "body": S4, "try": T4, "no_figure": FILM,
     "q": "How does the script prove that its result is good?",
     "next": "How does the file get to a second server when nobody types a password?",
     "refs": [ref("Bash: trap and redirection", BASH)]},
    {"h": "What a signature proves", "steps": [20, 21], "still": "21.96", "body": S5A, "try": T5A, "no_figure": FILM,
     "q": "How does the file get to a second server when nobody types a password?",
     "next": "How does the archive learn the key, and what may this key do?",
     "refs": [ref("ssh-keygen: sign a file and check a signature", MAN + "man1/ssh-keygen.1.html")]},
    {"h": "A copy on a second server", "steps": [22, 23], "still": "23.96", "body": S5, "figure": F6, "try": T5,
     "q": "How does the archive learn the key, and what may this key do?",
     "next": "Is this file a good backup, and do you need a script for it?",
     "refs": [ref("ssh-keygen", MAN + "man1/ssh-keygen.1.html"), ref("The file authorized_keys, with restrict and command", MAN + "man8/sshd.8.html")]},
    {"h": "Restore, and dos and don\u2019ts", "steps": [24, 27], "still": "24.96", "body": S6, "try": T6, "no_figure": "Four checks and four cases with one answer each are tables.",
     "q": "Is this file a good backup, and do you need a script for it?",
     "next": "How does one computer find another by its name, such as `archive`? The lesson [Names, addresses and ports](#d10) shows it.",
     "refs": [ref("SQLite: make a dump and read it again", "https://www.sqlite.org/cli.html")]},
]

L = {
    "id": "d07", "format": 2, "title": "Scripts that you can trust", "minutes": 90, "film": "d07-concept", "terminal": {"dir": "~", "branch": "", "shell": "bash"},
    "lead": "An online bookshop loses its list of orders, and the backup folder is empty. For eleven nights, the script did not find its export tool. But it went on to its last line and wrote “backup done”.",
    "goal": "By the end, you can write a Bash script that brings its own settings, stops at an error and checks its result. You can also start it with cron, and send its file to a second server with a key for this job only.",
    "before": [
        {"id": "d05", "idea": "A program has an output and an error output. `>`, `>>` and `2>` send them into files."},
        {"id": "d06", "idea": "Each program runs as a user, and the permission `x` permits you to run a file."}],
    "warmup": {
        "q": "A script has two lines: `cp report.csv /backup/` and `echo done`. The first line fails, because the folder `/backup` is not there. What do you see?",
        "options": ["Only the error, because the script stops there", "Only `done`", "The error, and then `done`", "Nothing"],
        "answer": 2,
        "why": "Bash runs the lines one after the other, and an error in one line does not stop it. `echo done` works, so the script ends with the exit code 0. A program that reads only this code sees no fault."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the script with a recipe for a substitute cook. cron is the substitute, who does not know your kitchen. PATH is the list of the drawers in which the cook looks for a tool. Strict mode is the rule: when a step fails, stop, and do not serve. The restore is the cook who tastes the soup. The picture stops at one place: a cook sees an empty pot, and a script sees only what you tell it to check.",
    "in_your_world": "You meet this in each place where a program starts your script. Examples are cron, a systemd timer and a pipeline in GitHub Actions. The sentence “it works on my laptop” often has this reason: a setting from your login is missing there. In a code review, look for a Bash script with no `set -euo pipefail`, and for a line in cron that ends with `> /dev/null 2>&1`.",
    "mistake": "The usual mistake is a test by hand in your own terminal. Your login gives the script a long PATH and many settings, so the test is good. At night, a different program starts it with a short list. Test each such script with `env -i PATH=/usr/bin:/bin`, and look at the result, not only at the last message.",
    "compare": {
        "title": "Three ways to start the same script",
        "head": ["Question", "By hand", "cron", "systemd timer"],
        "rows": [["Folders in the PATH, in our lab", "10", "9 on Ubuntu, 2 on Debian", "4"],
                 ["Where does the error output go?", "On your screen", "By mail, or away", "Into the journal"],
                 ["Who sees a bad exit code?", "You, with `echo $?`", "Nobody", "`systemctl --failed`"],
                 ["The server was off at this time", "You see it", "The start is lost", "With `Persistent=true`, it comes later"]],
        "note": "No way gives you the settings of your login. So the script must bring its own."},
    "worked": {
        "title": "Read a script like the night does",
        "steps": [
            {"say": "A teammate sends you this script. It makes a list of the books that are sold out, each morning at six. By hand, it works.",
             "code": "#!/bin/bash\ncd $REPORT_DIR\nbook-stock | grep ',0$' > sold-out.csv\necho \"list done\"", "lang": "bash"},
            {"say": "First question: which settings come from the login? `REPORT_DIR` is not in the script, and `book-stock` is not a tool of the system. With cron, both are missing.",
             "code": "REPORT_DIR    from .bashrc\nbook-stock    from /opt/bookshop/bin", "lang": "text"},
            {"say": "Second question: what occurs in the first bad line? `cd` with an empty variable goes to the home folder, with no error. So the file goes to a wrong place.",
             "code": "cd            works, code 0, wrong folder", "lang": "text"},
            {"say": "Third question: what occurs in the pipe? The tool is not found, and `grep` gets no lines. The shell made the file before that, so an empty list replaces the old one.",
             "code": "sold-out.csv  0 bytes: \"no book is sold out\"", "lang": "text"},
            {"say": "The repair has four parts: strict mode, the settings in the script, a new file first, and a check. `test -s` is wrong here, because an empty list can be true. So the script checks the input.",
             "code": "#!/bin/bash\nset -euo pipefail\nexport PATH=/opt/bookshop/bin:/usr/bin:/bin\ncd /srv/reports\nbook-stock > stock.new\ntest -s stock.new\ngrep ',0$' stock.new > sold-out.new || true\nmv sold-out.new sold-out.csv\necho \"list done\"", "lang": "bash"}]},
    "lab": {
        "title": "Keep seven days", "minutes": 20,
        "files": ["labs/shop-backup/README.md", "labs/shop-backup/backup.sh", "labs/shop-backup/shop-export"],
        "run": "docker compose exec bookshop su - zoe",
        "steps": ["If you are not `zoe` on `bookshop` now, run the command above. Then type `touch -d '10 days ago' /srv/backup/shop-old.dump`. It makes a file that is ten days old.",
                  "Change `backup.sh`: the file gets the day in its name, for example `shop-2027-02-04.dump`.",
                  "Send this file to the archive too. Then delete each file in `/srv/backup` that is older than a week.",
                  "Add the line with `trap`, so that each failure has a message.",
                  "Make the night, and then make a bad night with a wrong folder in the PATH."],
        "hints": ["`day=$(date +%F)` puts the day into a variable. In a script, the percent sign is no problem.",
                  "`find . -name 'shop-*.dump' -mtime +7 -delete` deletes the old files. Run it first without `-delete`.",
                  "Delete the old files at the end, after the copy. So a bad night deletes nothing."],
        "done_when": "After the good night, the folder has the file of today, and `shop-old.dump` is gone. The bad night writes `FAILED in line` and the number, and the file of today is still there. To remove the servers at the end, leave them with `exit` and run `docker compose down`."},
    "drill": {
        "title": "Write the safe start from memory", "minutes": 5,
        "prompt": "Close this page. Write the first three lines of a Bash script that cron can start: the program, strict mode, and the PATH with `/opt/bookshop/bin`. Then add a line that stops when the file `shop.new` is empty. Compare your lines with the answer.",
        "answer": {"lang": "bash", "src": "#!/bin/bash\nset -euo pipefail\nexport PATH=/opt/bookshop/bin:/usr/bin:/bin\n\ntest -s shop.new"}},
    "recap": ["A database keeps lists and answers questions about them. A backup is its copy in a different place, and only a restore proves it.",
              "A program gets its settings from the program that starts it. So make the night at your desk with `env -i PATH=/usr/bin:/bin ./backup.sh`.",
              "The exit code 0 means good. Without strict mode, only the last line of a script gives the code.",
              "Make the new file beside the old one, check it, and then replace the old one with `mv`.",
              "`2>&1` after the name of the log keeps the reason of a failure.",
              "A signature proves who signed, and that the text is the same. A key for a job has no passphrase, so it gets a limit on the other server."],
    "quiz": [
        {"q": "A script works in your terminal. In cron, it writes `node: command not found`. What is the best repair?",
         "options": ["Start the job as root", "Put the folder of `node` into the PATH in the script", "Write the line two times into the crontab", "Add the folder to your file `.bashrc`"],
         "answer": 1, "why": "cron does not read `.bashrc`, and a different user has the same short PATH. When the script sets the PATH itself, each start has the same folders."},
        {"q": "A script has `set -e`, and the line `export-orders | gzip > orders.gz`. The command `export-orders` fails. What occurs?",
         "options": ["The script stops, because the first command failed", "The script stops, because `gzip` gets no lines", "The script goes on, because `gzip` works and only the last command of the pipe counts", "Bash shows no message, and the file is not made"],
         "answer": 2, "why": "Without `pipefail`, the exit code of a pipe is the code of its last command. `gzip` also works with no input, so the code is 0 and a very small file stays."},
        {"q": "A teammate ends each line in cron with `> /dev/null 2>&1`, “because I get too many mails”. What is lost?",
         "options": ["The exit code of the script", "The reason of each failure", "The time of the next start", "The PATH of the job"],
         "answer": 1, "why": "The output and the error output go away, so nobody can read why a night was bad. Send both into a log file, and connect the job to an alarm."},
        {"q": "The night job copies a file with an SSH key that has no passphrase. Which step makes a stolen key less dangerous?",
         "options": ["Use the same key for all servers, so that you can change it fast", "Send the private part to the archive", "Set the key file to `644`", "Write `restrict` and `command=` in front of the public key on the archive"],
         "answer": 3, "why": "The limit stands on the other server, so a thief cannot remove it. The key can only transfer files then. With `644`, SSH ignores the key."},
        {"q": "Zoe runs `sudo ./backup.sh` one time, on a day when `shop.dump` is not there. Who is the owner of the new file?", "from": "d06",
         "options": ["root, because the program that made the file ran as root", "`zoe`, because she typed the command", "cron, because it owns the job", "`zoe`, because the folder belongs to her"],
         "answer": 0, "why": "The user who makes a file is its owner, and `sudo` runs the script as root. Here the folder belongs to `zoe`, so her next night can still replace the file with `mv`."}],
    "terms": [
        {"term": "Database", "plain": "A program that keeps lists and answers questions about them. One list is a table, and one line of it is a row."},
        {"term": "Environment variable", "plain": "A setting with a name and a value. A program gets a copy from the program that starts it."},
        {"term": "PATH", "plain": "The environment variable with the folders in which the shell looks for a program."},
        {"term": "cron", "plain": "A program that starts jobs at fixed times. The timetable of a user is the crontab."},
        {"term": "Exit code", "plain": "The number that a program gives back at its end. 0 is good, and each other number is an error."},
        {"term": "Strict mode", "plain": "The line `set -euo pipefail`. A Bash script then stops at an error."},
        {"term": "Signature", "plain": "A number that the private part of a key calculates from a text. The public part checks that the two fit."},
        {"term": "SSH key", "plain": "Two files that belong together: the private part signs, and the public part checks."}],
    "commands": [
        {"cmd": NIGHT, "what": "Start a script with almost no settings, as at night."},
        {"cmd": "echo $?", "what": "Show the exit code of the last command."},
        {"cmd": "crontab -l", "what": "Show your timetable. `crontab -e` changes it."},
        {"cmd": "journalctl -u cron", "what": "See which jobs cron started."},
        {"cmd": "shellcheck backup.sh", "what": "Let a program look for the usual traps in a script."},
        {"cmd": "ssh-keygen -t ed25519 -f ~/.ssh/backup_key", "what": "Make a key for one job."},
        {"cmd": "ssh-copy-id -i ~/.ssh/backup_key.pub copies@archive", "what": "Put the public part on the list of the other server."},
        {"cmd": "scp -i ~/.ssh/backup_key shop.dump copies@archive:", "what": "Copy a file to the other server with this key."}],
    "explain_back": {
        "prompt": "A teammate says: \"The backup is good. The log says done each night, and I tested the script myself.\" Explain why this proves nothing, and what proves it.",
        "answer": "The log line comes from the last line of the script, and Bash also runs this line after an error. The test by hand used the settings of a login, and cron gives other settings. So the two facts say nothing about the file. Start the script with `env -i` and a short PATH, use strict mode, and look at the file. The proof is a restore: make a test database from the file, and count the rows."},
    "interview": [
        {"q": "A script works by hand and fails in cron. How do you find the reason?",
         "a": "First I send the output and the error output into a log, so I can read the message. Then I start the script with `env -i` and a short PATH, and this usually shows the same error at my desk. The usual reasons are the PATH, a missing variable, a different folder at the start, and `/bin/sh` in place of Bash."},
        {"q": "What does `set -euo pipefail` do, and where does it not help?",
         "a": "`-e` stops at a command that fails, `-u` stops at a variable with no value, and `pipefail` counts each command of a pipe. `-e` does not count in an `if` test or in front of `||` and `&&`. It also does not see a command that gives 0 with a wrong result. So I check the result too."},
        {"q": "How does a login with an SSH key work?",
         "a": "The private part stays with the client, and the public part is in `authorized_keys` on the server. The client signs data of this connection with the private part, and the server checks the signature with the public part. So the private part never goes over the network. The client also checks the server with `known_hosts`."},
        {"q": "How do you know that a backup is good?",
         "a": "I restore it. A regular job makes a test database from the newest copy and compares some numbers, for example the count of the orders. The copy is on a different server, and old versions stay for seven days. An alarm comes when the last good backup is too old."}],
    "deeper": {"minutes": 5, "body": """What occurs when one night takes longer than a day, or when somebody starts the script by hand at two in the morning? Two copies of the script then write into `shop.new` at the same time.

The command `flock` prevents this. It holds a lock file while your command runs, and with `-n` a second start stops at once:

```text
0 2 * * * flock -n /tmp/backup.lock /home/zoe/backup.sh >> ...
```

We started a command under a lock, and then a second one with the same lock. The second one did not run, and its exit code was 1. `flock` writes no message in this case, so the log shows nothing. A systemd service does not have this problem, because one service runs only one time.

A second subject is the shell of cron. A line in the crontab runs with `/bin/sh`. On Ubuntu, this is not Bash but a small shell with fewer functions. So `set -o pipefail` in the crontab line itself is not a safe idea. Keep the line short, and put all logic into the script with its own first line."""},
    "sources": [
        {"title": "The crontab: times, settings and the percent sign", "url": CRON},
        {"title": "Bash manual page: set, trap and exit codes", "url": BASH},
        {"title": "sshd: the format of authorized_keys", "url": MAN + "man8/sshd.8.html"},
        {"title": "ssh-keygen", "url": MAN + "man1/ssh-keygen.1.html"},
        {"title": "ShellCheck: SC2164", "url": "https://www.shellcheck.net/wiki/SC2164"}],
}
SECTIONS[0]["terminal"] = HOST      # part 1 begins on the laptop, all others are on the server

try:
    L["stage"] = json.loads((ROOT / "content/stage/d07.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d07.json"
# the copy button gives a form that runs only on the practice server
for n in range(2, 9): L["sections"][n - 1]["try"]["code"]["on"] = "bookshop"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1,): L["sections"][n - 1]["try"]["code"]["in"] = "shop-backup"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
