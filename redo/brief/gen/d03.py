"""Lesson d03, "The shell and the file system": one part for each chapter of the film. Run: python3 redo/brief/gen/d03.py

Each output comes from a container with no network and no mount (python:3.13-slim: Debian 13, bash 5.2.37, GNU coreutils 9.7). The scripts
and the logs: brief/runs/d03/ (story, more, boxes, zsh). The question of zsh 5.9 comes from the test Mac, with a false rm that deletes
nothing (zsh.py). The film: videos/story/d03. The page has the work at the desk; it does not tell the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from fig2 import compare, figure
MAN = "https://man7.org/linux/man-pages/"
BASH = MAN + "man1/bash.1.html"

SHOP = (ROOT.parent / "labs/shell/shop.sh").read_text().rstrip()

# ------------------------------------------------------------------ part 1
P1 = """One space makes the difference between two old folders and the full shop. The folders have old logs. A log is a file in which a program writes what it does, line by line. Old logs only take space. This is the line of the mistake, and this is the correct one:

| Jack types | The program `rm` gets these names |
|---|---|
| `rm -rf logs/old *` | `logs/old app config logs photos` |
| `rm -rf logs/old*` | `logs/old-2026-09 logs/old-2026-10` |

We ran the first line in a container, a small Linux computer that you can throw away. `rm` printed nothing. Its exit code was 0, the number that means "no error". So a script that checks this number sees no fault.

Your Mac can give you a false idea of safety. We typed the same line there, in the shell zsh. It did not start `rm`, but asked: `zsh: sure you want to delete all 4 files in /tmp/x/bookshop [yn]?`

This question comes from zsh, not from `rm`. The server of Jack has the shell bash, and bash has no such question. Many servers have bash or a smaller shell, so do not wait for a question there.

You practice in a container, because there you can break the shop as often as you want. The box makes one with no network and with no folder of your computer in it. It also teaches the shell a new word, `shop`, which builds the folder `/srv/bookshop` again:

```bash shop.sh
""" + SHOP + """
```

The first line only names the shell for a script file. You do not need to understand the other lines now. In each box of this lesson, type `shop` when you want the shop back."""

# ------------------------------------------------------------------ part 2
P2 = """The shop of Jack runs on a server. A server is a computer that waits for other computers and answers them, by day and by night. Your phone asks it for a page, and it sends the page. Inside, it is a normal computer with a disk, files and programs. A laptop can do this job too, but then the shop closes each time the laptop closes.

Most servers stand in another building and have no screen. So the terminal on your laptop needs a connection to the server. The usual tool for it is SSH, short for Secure Shell. You type on the laptop, the line runs on the server, and the answer comes back. The lesson [Scripts that you can trust](#d07) uses it. In the boxes of this page, a container plays the server.

On the server, the shell cuts your line at the spaces. The first piece is the command, and all other pieces are arguments. The shell does not know what `-r` means: only the program gives it a meaning.

Most commands are one of two things, and `type` tells you which one:

```text
$ type rm
rm is /usr/bin/rm
$ type cd
cd is a shell builtin
```

`rm` is a file on the disk. `cd` is a part of the shell. When you used `rm` before, bash prints `rm is hashed (/usr/bin/rm)`: it keeps the place in its memory.

These are the options of `rm` that you meet at work:

| Option | What `rm` does |
|---|---|
| `-r` | It also deletes folders, with all that is in them |
| `-f` | It asks nothing, and it is silent when a name is missing |
| `-i` | It asks before each file |
| `-I` | It asks one time, before more than three files or before a folder |
| `-v` | It prints each name that it deletes |

Short options can share one dash, so `-rf` is `-r -f`. A long option has two dashes: `--recursive` is the same as `-r`. For the full list, type `rm --help`.

A space in a name is a problem, because the shell cuts there too. With a folder `old files` in `logs`, we saw this:

```text
$ rm -r logs/old files
rm: cannot remove 'logs/old': No such file or directory
rm: cannot remove 'files': No such file or directory
$ rm -r "logs/old files"
```

The quotes in the second line keep the two words together as one argument. A backslash before the space does the same."""

# ------------------------------------------------------------------ part 3
P3 = """Type `pwd` before each command that changes files. A short path begins at your working directory, so the same line can hit a different folder.

Most Linux servers use the same names at the top of the tree. These are the folders that you open most:

| Folder | What is in it |
|---|---|
| `/etc` | The settings of the system and of its programs |
| `/var/log` | The logs of the system and of many programs |
| `/usr/bin` | Most programs, for example `/usr/bin/rm` |
| `/home` | One folder for each person who uses the server |
| `/srv` | The data that this server gives to others, such as the bookshop |
| `/tmp` | Temporary files. The system can delete them with no message |

Four short signs save you much text:

| You type | The meaning |
|---|---|
| `.` | The working directory |
| `..` | The folder above it |
| `~` | Your home folder. `cd` alone goes there too |
| `cd -` | Back to the folder where you were before |

A failed `cd` is a trap, because the next command still runs, in the old folder. We tried the two forms in `/srv/bookshop`, with `echo` in front, so nothing was deleted:

```text
$ cd nothere; echo rm -r *
bash: cd: nothere: No such file or directory
rm -r app config logs photos
```

And this is the second form:

```text
$ cd nothere && echo rm -r *
bash: cd: nothere: No such file or directory
```

The sign `;` means "and then, in each case". The sign `&&` means "and then, only if the first command had no error". Use `&&` after each `cd` in a line that deletes."""

# ------------------------------------------------------------------ part 4
P4 = """The shell cuts the line, puts the names in place of the wildcards, and starts the program, in this order. The program cannot know that you typed a star.

The star is one of three wildcards. We ran each line in `/srv/bookshop`:

| You type | The shell makes |
|---|---|
| `echo logs/*.log` | `logs/access.log logs/app.log` |
| `echo logs/old-2026-0?` | `logs/old-2026-09` |
| `echo logs/old-2026-[01]*` | `logs/old-2026-09 logs/old-2026-10` |
| `echo "*"` | `*` |

The question mark stands for one character. The brackets stand for one character from a set. In quotes, the star is only a star.

What happens when no name fits? The two shells do different things. In bash, the star stays in the line, and the program gets it as a normal character:

```text
$ echo logs/none*
logs/none*
```

In zsh, the line does not run. It prints `zsh: no matches found: logs/none*`.

The star does not take a hidden file. This saved `.env` in the film. This file has the password of the database, the program that keeps all orders of the shop. But the same rule can also hurt you. We copied the shop in two ways:

```text
$ mkdir /tmp/copy; cp -r * /tmp/copy; ls -A /tmp/copy
app  config  logs  photos
$ rm -rf /tmp/copy; cp -r . /tmp/copy; ls -A /tmp/copy
.env  app  config  logs  photos
```

The first copy has no settings, and `cp` did not tell us. For a full folder, write its name or a dot, and no star."""

# ------------------------------------------------------------------ part 5
P5 = """Put `echo` in front, read the names, and then take `echo` away. No other guard shows you the full list and is there on each server.

We typed the line of the mistake with each guard:

| Guard | What we saw | The shop |
|---|---|---|
| `rm -r logs/old *`, with no `-f` | One message: `logs/old` does not exist | Gone |
| `rm -rI logs/old *` | `rm: remove 5 arguments recursively?` | Safe after `n` |
| `rm -ri logs/old *` | One question for each folder | Safe after four times `n` |
| `echo rm -r logs/old *` | The line with all five names | Safe |

The option `-I` is a good second guard. You expect the number 2, and you read 5. Do not type `-f` after it, because the last one of the two wins.

When you are not sure, move the folder away. First make the target, and then move:

```text
$ mkdir /srv/trash
$ mv logs/old* /srv/trash
```

Do not leave out `mkdir`. When we moved one folder with no target, `mv` gave it the new name `/srv/trash` and printed nothing. With two folders, it stopped: `mv: target '/srv/trash': No such file or directory`.

**When the look comes too late, you need a backup.** A backup is a second copy of the files, on another computer. It gives you the state of its last run, and nothing that came after it:

| Time | What happens on the server | In the backup |
|---|---|---|
| 2:00 | A machine copies all files | All files of the night |
| 9:00, 11:00, 13:00 | Three new photos | Not there |
| Afternoon | `rm` with one space too much | Still all files of the night |
| After it | Jack copies the backup back | The three photos are lost |

A backup each hour loses less, but it costs more space and more work. The time between two backups is the most that you can lose.

One more surprise waits when you delete a log that a program still writes. `rm` takes away only the name. The data stays on the disk until the last program closes the file. So a full disk stays full after your `rm`, until you start that program again."""

def _box(s, x, y, w, h, a, b, hue):
    s.rect(x, y, w, h, ("card " + hue).strip())
    on = " on-acc" if hue == "acc" else ""
    s.text(x + w / 2, y + h / 2 - 3, a, "lbl" + on); s.text(x + w / 2, y + h / 2 + 15, b, "cap sm" + on)

def _open(s, x, y):
    _box(s, x, y, 150, 56, "Folder logs", "no name big.log", "stone")
    _box(s, x + 170, y, 150, 56, "Program", "file is open", "sky")
    s.line(x + 245, y + 56, x + 245, y + 98, "ln", True)
    _box(s, x + 170, y + 106, 150, 56, "300 MB of data", "not free", "acc")

def _shut(s, x, y):
    _box(s, x, y, 150, 56, "Folder logs", "no name big.log", "stone")
    _box(s, x + 170, y, 150, 56, "Program", "it stopped", "ghost")
    _box(s, x + 170, y + 106, 150, 56, "300 MB of disk", "free again", "mint")

_draw = lambda wide: compare("After rm, the name of the log is gone in both pictures. While a program has the file open, its 300 megabytes stay on the disk. When the program stops, the space is free.",
                             170, ("After rm", _open), ("After the program stops", _shut), wide)
FIG = figure("The name goes at once, and the space goes later", "A log of 300 MB that a program has open, after `rm logs/big.log`.", _draw(True), _draw(False),
             "Measured with `df` in the container: the used space changed by 0 MB after `rm`, and by 300 MB after the program stopped.")

# ------------------------------------------------------------------ part 6
P6 = """For one file, type its name and press Tab: the shell completes it, so you make no typing error. Use a star only for many names with one pattern.

You meet lines like these in three places at work:

- In a terminal on a server, when a disk is full.
- In a `Dockerfile`, for example `RUN rm -rf /var/lib/apt/lists/*`.
- In a script or a pipeline that cleans a folder.

In a script, nobody reads the list before `rm` starts. There the danger is a variable with no value. We tried it with `echo` in front:

```text
$ DIR=
$ echo rm -rf "$DIR"/*
rm -rf /bin /boot /dev /etc /home /lib ... /usr /var
$ echo rm -rf "${DIR:?is empty}"/*
bash: DIR: is empty
```

We cut the long answer: it has all 18 folders at the top. Without `echo`, the first form deletes the full server. The form `${DIR:?is empty}` stops the line when `DIR` has no value. The lesson [Scripts that you can trust](#d07) has more of these guards.

For logs that come back each month, use no `rm` at all. On Linux, logrotate gives old logs a new name, compresses them, and deletes them by a rule in a file.

Do this:

- Run `pwd`, then `ls`, then the line with `echo`.
- Write a pattern with some letters, such as `logs/old*`.
- Ask for the time of the last backup before you delete on a server with customers.

Do not do this:

- Do not type `-f` by habit. It hides the message that a name does not exist.
- Do not paste a line with `rm` from the internet before you put `echo` in front of it.
- Do not trust an empty `ls`. Type `ls -A`, because a hidden file can still be there."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "on": "bookshop", "src": src}}      # on: the copy button gives a form that runs only in the container


T1 = step("Break the shop, and get it back", 6,
    ["Open Docker Desktop, and run this line in your terminal. It starts the container: `docker run -it --rm --network none --hostname bookshop python:3.13-slim bash`",
     "Look at the prompt. It must begin with `root@bookshop`. If it does not, stop here: you are still on your own computer.",
     "Copy the lines of `shop.sh` from this part, paste them after the prompt, and press Enter.",
     "Run the two lines of the box. They make the shop and list it.",
     "Now type the mistake yourself: `rm -rf logs/old *`. Type it only after the prompt `root@bookshop`. On your own computer, it deletes your files, so it does not stand in the box.",
     "Type `ls`: the folder is empty. Then type `shop` and `ls` again: the shop is back."],
    "Before the mistake, `ls` prints `app  config  logs  photos`. After it, `ls` prints nothing. After `shop`, the four names are there again. The first line needs more time if Docker must get the image. To leave the container, type `exit`: it is then deleted, with all that is in it.",
    "shop\nls")
T2 = step("See what a program gets", 5,
    ["Stay in the container, and type `shop`. Run the first line of the box. It makes a small program that prints each argument on a line of its own.",
     "Run the next two lines, and compare them. Find the piece that is only in the first one.",
     "Run the last two lines. Count the arguments with quotes and without quotes."],
    "The second line prints six pieces: `-rf`, `logs/old`, `app`, `config`, `logs`, `photos`. The third line prints three: `-rf` and the two old folders. `old files` is two arguments, and `\"old files\"` is one.",
    "echo 'import sys; print(*sys.argv[1:], sep=\"\\n\")' > /tmp/args.py\npython3 /tmp/args.py -rf logs/old *\npython3 /tmp/args.py -rf logs/old*\npython3 /tmp/args.py old files\npython3 /tmp/args.py \"old files\"")
T3 = step("Walk through the tree", 4,
    ["Type `shop`, and run the first two lines of the box. The second one shows your place.",
     "Run the next two lines. You go into `logs` and list it.",
     "Run `cd ../config` and `pwd`. Say the full path before you press Enter.",
     "Run the last two lines. Read the error, and say why the short path finds nothing."],
    "`pwd` prints `/srv/bookshop`, and later `/srv/bookshop/config`. The last line prints `ls: cannot access 'logs': No such file or directory`, because the top folder has no `logs`.",
    "cd /srv/bookshop\npwd\ncd logs\nls\ncd ../config\npwd\ncd /\nls logs")
T4 = step("Guess the names, then look", 4,
    ["Type `shop`. Before each line of the box, write down the names that you expect.",
     "Run the first three lines, and compare the answers with your list.",
     "Run the last two lines. Find the file that the star did not take."],
    "`echo *` prints `app config logs photos`. `echo logs/*` prints four names, each with `logs/` in front. `echo logs/a*` prints the two log files. `ls -A` shows `.env`, and `echo .e*` prints it, because this pattern begins with a dot.",
    "echo *\necho logs/*\necho logs/a*\nls -A\necho .e*")
T5 = step("Do the job of Jack", 5,
    ["Type `shop`. Run the three lines of the box, and read the list.",
     "Press the arrow key up. Take `echo` away, and press Enter: now the shell deletes the names that you read.",
     "Type `ls logs` and `ls`, and count the names.",
     "Type `shop`. Then type the line of the mistake with the option `-I`: `rm -rI logs/old *`. Type it only after the prompt `root@bookshop`, and answer `n`."],
    "The third line prints `rm -r logs/old-2026-09 logs/old-2026-10`. After you delete, `ls logs` prints `access.log  app.log`, and `ls` prints the four folders. The last line asks `rm: remove 5 arguments recursively?`.",
    "pwd\nls logs\necho rm -r logs/old*")

FILM = "The film and the lesson diagram show this picture already. The part adds commands, tables and exceptions."
SECTIONS = [
    {"h": "One space too much", "steps": [1, 4], "still": "2.96", "body": P1, "try": T1, "no_figure": FILM,
     "q": "Why did a command with no error delete the full shop?",
     "next": "How does the shell read a line, and where does it cut?",
     "refs": [{"title": "Docker: docker container run", "url": "https://docs.docker.com/reference/cli/docker/container/run/", "kind": "docs"}]},
    {"h": "How the shell reads a line", "steps": [5, 10], "still": "9.96", "body": P2, "try": T2, "no_figure": FILM,
     "q": "How does the shell read a line, and where does it cut?",
     "next": "A piece such as `logs` is a place. Which place does the shell mean?",
     "refs": [{"title": "GNU Bash manual: shell operation", "url": "https://www.gnu.org/software/bash/manual/html_node/Shell-Operation.html", "kind": "docs"},
              {"title": "rm(1): all options of rm", "url": MAN + "man1/rm.1.html", "kind": "docs"}]},
    {"h": "Where you are", "steps": [11, 13], "still": "12.96", "body": P3, "try": T3, "no_figure": FILM,
     "q": "A piece such as `logs` is a place. Which place does the shell mean?",
     "next": "What does the shell make from a star?",
     "refs": [{"title": "hier(7): the folders of a Linux system", "url": MAN + "man7/hier.7.html", "kind": "docs"}]},
    {"h": "The star", "steps": [14, 16], "still": "15.96", "body": P4, "try": T4, "no_figure": FILM,
     "q": "What does the shell make from a star?",
     "next": "How do you see the names before they are gone?",
     "refs": [{"title": "GNU Bash manual: filename expansion", "url": "https://www.gnu.org/software/bash/manual/html_node/Filename-Expansion.html", "kind": "docs"}]},
    {"h": "Look, then delete", "steps": [17, 22], "still": "20.96", "body": P5, "try": T5, "figure": FIG,
     "q": "How do you see the names before they are gone?",
     "next": "When do you need a star, and which rules keep your server safe?",
     "refs": [{"title": "unlink(2): what the system does when a name is deleted", "url": MAN + "man2/unlink.2.html", "kind": "docs"}]},
    {"h": "Dos and don\u2019ts", "steps": [23, 25], "still": "24.96", "body": P6, "no_figure": "Lists of rules have no relation to draw.",
     "q": "When do you need a star, and which rules keep your server safe?",
     "next": "Now you can go to the logs of a server. But one log has thousands of lines. The lesson [Search in log files](#d04) finds the one that you need.",
     "refs": [{"title": "logrotate(8): old logs by a rule", "url": MAN + "man8/logrotate.8.html", "kind": "docs"}]},
]

L = {
    "id": "d03", "format": 2, "title": "The shell and the file system", "minutes": 65, "film": "d03-concept", "terminal": {"dir": "bookshop", "branch": "", "shell": "bash"},
    "lead": "Jack wants to delete two old log folders on the server of an online bookshop. One space too much stands before the star in his command. The app, its settings and all photos are gone, and no message came.",
    "goal": "By the end, you can read a line like the shell, find your way on a server, and see the names before you delete them.",
    "before": [
        {"id": "d02", "idea": "Docker runs on your computer, and `docker run` starts a container."},
        {"id": "d02", "idea": "The shell finds a program in the folders of `PATH`."}],
    "warmup": {
        "q": "A folder has `app`, `config`, `logs`, `photos` and `.env`. You type `rm -rf logs/old *`, and `logs/old` does not exist. What is left?",
        "options": ["All of it, because `rm` stops at the missing name", "Only `.env`", "Nothing", "Only `logs`, because its name is in the line"],
        "answer": 1,
        "why": "In our run, only `.env` was left, and `rm` printed nothing. The star became the four names that do not begin with a dot. The option `-f` hid the message about the missing name. The part \"The star\" explains it."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares the shell with a clerk in an archive. The clerk does exactly what the slip says, and a worker shreds each box on the list. The picture stops at one place: a good clerk asks when an order is strange. The shell bash never asks.",
    "in_your_world": "You meet this at the first alarm for a full disk. You connect to a server, you find a folder with old logs, and you type `rm`. The same rule works in a pipeline: the shell there makes a list from each star, and nobody reads it. So a reviewer looks at each `rm` with a star or a variable in a pull request.",
    "mistake": "The usual mistake is to blame `-f` and to feel safe without it. In our test, `rm -r logs/old *` printed one message and still deleted the four folders. The fault is in the list of names. So read the list with `echo`, and only then delete.",
    "compare": {
        "title": "The same line in two shells",
        "head": ["What you type", "bash on the server", "zsh on a Mac"],
        "rows": [["`rm -rf logs/old *`", "It deletes, with no question", "It asks before it deletes all files"],
                 ["`echo none*`, and no name fits", "It prints `none*`", "It stops: `no matches found`"],
                 ["`echo logs/old*`", "The two names", "The two names"]],
        "note": "We ran bash 5.2 and zsh 5.9 with their normal settings. A setting can change each line of this table."},
    "worked": {
        "title": "Be the shell for one minute",
        "steps": [
            {"say": "You are the shell. This line comes in, and you stand in `/srv/bookshop`.", "code": "rm -r logs/old* config/*.yaml", "lang": "text"},
            {"say": "You cut at the spaces. You get four pieces: `rm`, `-r`, `logs/old*` and `config/*.yaml`. The first one is the command."},
            {"say": "The piece `-r` has no wildcard, so you do not change it."},
            {"say": "The piece `logs/old*` has a star. You look into `logs`, and two names fit. You write both, in the order of the alphabet."},
            {"say": "In `config`, one name fits: `shop.yaml`. Now the list is complete, and you start `/usr/bin/rm` with four arguments.",
             "code": "$ echo rm -r logs/old* config/*.yaml\nrm -r logs/old-2026-09 logs/old-2026-10 config/shop.yaml", "lang": "text"}]},
    "lab": {
        "title": "Clean a server that you do not know", "minutes": 15,
        "files": ["labs/shell/shop.sh"],
        "run": "docker run -it --rm --network none --hostname bookshop python:3.13-slim bash",
        "steps": ["Start the container, paste `shop.sh`, and type `shop`. Then make more work: `mkdir logs/old-2026-11 'logs/old files' && touch logs/older.txt`.",
                  "Your job: delete the three folders with a date, and keep `old files` and `older.txt`. Write a pattern for it, and test it with `echo`.",
                  "Make the folder `/srv/trash`, and move the three folders there. Look at both places with `ls`.",
                  "Delete the folder `old files` with `rm -r`. Test your line with `echo` first.",
                  "Go to `/`, and delete `/srv/trash` from there with a full path. Write down the line that you used."],
        "hints": ["The pattern `logs/old*` takes five names here. Which character do only the three folders have after `old`?",
                  "A name with a space needs quotes. With `echo`, you cannot see the difference between one name and two, so use `/tmp/args.py` from the box \"See what a program gets\".",
                  "If something goes wrong, type `shop`, and start again."],
        "done_when": "`ls logs` prints only `access.log`, `app.log` and `older.txt`, and `ls /srv` prints only `bookshop`."},
    "drill": {
        "title": "Write the arguments", "minutes": 5,
        "prompt": "Close the container. You stand in `/srv/bookshop`, and the shop is complete. Write the names that `rm` gets for each of these four lines, and then compare them with the answer: `rm logs/*.log`, `rm -r logs /*`, `rm -r \"logs/old*\"`, `rm -r ./*`.",
        "answer": {"lang": "md", "src": "1. logs/access.log and logs/app.log.\n2. logs, and then each folder at the top of the server: /bin, /boot, /dev and all others. The space makes a star at the top of the tree.\n3. One name, logs/old* with a real star in it. The quotes switch the wildcard off, so rm finds nothing and prints an error.\n4. ./app, ./config, ./logs and ./photos. The dot and the slash change nothing in the danger: it is the full shop, without .env."}},
    "recap": ["One space before a star changed a list of two old folders into a list with the full shop.",
              "The shell cuts the line at the spaces. The first piece is the command, and the others are its arguments.",
              "A full path begins with a slash. A short path begins at the working directory, and `pwd` prints it.",
              "The shell writes the names in place of the star before the program starts, and it leaves out hidden files.",
              "`echo` in front of the line shows the list. `rm` has no trash, so look first, or move the folder away.",
              "Use a star only for many names, and give a job that comes back to logrotate."],
    "quiz": [
        {"q": "You stand in a folder with `a.txt`, `b.txt` and `.env`. You type `cp * /backup`, and `/backup` exists. What is in the backup?",
         "options": ["All three files", "`a.txt` and `b.txt`", "A file with the name `*`", "Nothing, because `cp` does not know the star"],
         "answer": 1, "why": "The shell writes the names in place of the star, and it leaves out each name that begins with a dot. `cp` gets two names and the target, and prints no message about `.env`."},
        {"q": "A teammate types `rm -r build *` in place of `rm -r build*`. The folder has `build-1`, `src` and `docs`. What is left?",
         "options": ["`src` and `docs`", "All of it, because `build` does not exist", "`build-1` only", "No visible file or folder"],
         "answer": 3, "why": "`rm` prints one message about `build`, and then it goes on with the other names. The star alone became `build-1`, `docs` and `src`."},
        {"q": "A script runs `cd /srv/old-shop; rm -r *`. One day, the folder `/srv/old-shop` is not there. What occurs?",
         "options": ["`rm` deletes the visible files in the folder where the script stands", "The script stops at `cd`", "`rm` gets no names, so it does nothing", "The shell makes the folder first"],
         "answer": 0, "why": "After `;`, the next command runs in each case. `cd` prints an error, and the working directory stays the same. With `&&`, `rm` does not start."},
        {"q": "You delete a log of 40 GB, but `df` still shows a full disk. The app still runs. What is the cause?",
         "options": ["`rm` moved the log into a trash folder", "`df` shows the numbers of the last night", "The app has the file open, so its data stays", "The option `-f` was missing"],
         "answer": 2, "why": "`rm` takes away the name. The system keeps the data until the last program closes the file. Start the app again, and the space is free."},
        {"q": "You install a tool, and the shell prints `command not found`. The program file is on the disk. What did the shell do?", "from": "d02",
         "options": ["It read the file and found an error in it", "It looked only in the folders of `PATH`", "It looked only in the working directory", "It looked at the full disk, but the name was too long"],
         "answer": 1, "why": "The shell takes the first piece of your line and looks for a program with this name in the folders of `PATH`. A program in a different folder needs its path, or its folder must come into `PATH`."}],
    "terms": [
        {"term": "Terminal", "plain": "A window for text: you type a line, and you read the answer."},
        {"term": "Shell", "plain": "The program that reads your line and starts other programs, for example bash or zsh."},
        {"term": "Argument", "plain": "A piece of the line after the command. The program gets it as text."},
        {"term": "Option", "plain": "An argument that begins with a dash and changes how the program works."},
        {"term": "Path", "plain": "The address of a file or a folder. A full path begins with a slash."},
        {"term": "Working directory", "plain": "The folder where you stand. Short paths begin here."},
        {"term": "Hidden file", "plain": "A file whose name begins with a dot. `ls` and the star leave it out."},
        {"term": "Wildcard", "plain": "A sign such as `*` or `?`. The shell writes the names that fit in its place."}],
    "commands": [
        {"cmd": "pwd", "what": "Print the working directory."},
        {"cmd": "ls -lh logs", "what": "List a folder, with the size, the owner and the time of each file."},
        {"cmd": "ls -A", "what": "List a folder with its hidden files."},
        {"cmd": "cd -", "what": "Go back to the folder where you were before."},
        {"cmd": "type rm", "what": "Show if a command is a program, and where it is."},
        {"cmd": "rm --help", "what": "Print the options of a program."},
        {"cmd": "echo rm -r logs/old*", "what": "Show the list of names, and delete nothing."},
        {"cmd": "rm -rI logs/old*", "what": "Delete folders, after one question with the number of names."},
        {"cmd": "mkdir -p /srv/trash", "what": "Make a folder. With `-p`, there is no error if it exists."},
        {"cmd": "mv logs/old* /srv/trash", "what": "Move folders to a different place."},
        {"cmd": "cp -r . /tmp/copy", "what": "Copy the working directory with its hidden files."}],
    "explain_back": {
        "prompt": "A teammate says: \"`rm` is dangerous, because it understands the star in the wrong way.\" Explain what is wrong in this sentence, and what your teammate must do before each `rm` with a star.",
        "answer": "`rm` never sees the star. The shell looks into the folder and writes the names that fit into the line, and then it starts `rm` with this list. So the mistake is in the line, before `rm` starts. Put `echo` in front of the line: the shell makes the same list, and `echo` only prints it. If each name is correct, take `echo` away."},
    "interview": [
        {"q": "What occurs between Enter and the output when you type `ls *.log`?",
         "a": "The terminal sends the line to the shell. The shell cuts it into words, and writes the names that fit in place of `*.log`. It finds the program `ls` in the folders of `PATH`, and starts it with the names as arguments. The shell waits until `ls` ends, and shows the prompt again."},
        {"q": "What is the difference between an absolute and a relative path?",
         "a": "An absolute path begins with a slash, at the top of the tree, so it means the same from each folder. A relative path begins at the working directory. In scripts, I use absolute paths, or I check that `cd` had no error, because a relative path can hit a different folder."},
        {"q": "You deleted a large log, and the disk is still full. Why?",
         "a": "A program still has the file open. `rm` takes away the name, but the data stays until the last program closes the file. I find the program, for example with `lsof`, and start it again. After that, I give the log to logrotate."},
        {"q": "How do you delete many files safely on a production server?",
         "a": "I check the host and the working directory. I run the full line with `echo` in front, and read the names. I check the time of the last backup. If I am not sure, I move the files to a different folder first. For a job that comes back, I write a rule for logrotate."}],
    "deeper": {"minutes": 6, "body": """Why does `rm *.log` fail with very many files?

The list of names must fit into the memory that the system gives to the arguments of a new program. In the container, this limit was 2,097,152 bytes. We made 60,000 files with long names, and `rm` did not start:

```text
$ rm *.log
bash: /usr/bin/rm: Argument list too long
$ find . -name '*.log' -delete
```

The second line worked. `find` looks for the names itself. The quotes give it the star, so the shell does not make a list. To look first, run the same line without `-delete`: it prints each name.

A file name can also look like an option. A file with the name `-i` becomes an argument of `rm *`, and `rm` reads it as the option `-i`. Two dashes mean "no options after this", so `rm -- -i` deletes this file. The form `rm -- *` is also safe from this trap.

Braces look like a wildcard, but they do not look at the disk. `echo a{1,2}.txt` prints `a1.txt a2.txt` when no such file exists.

GNU `rm` has one guard of its own. `rm -rf /` stops with the message `it is dangerous to operate recursively on '/'`. This guard does not help against `rm -rf /*`, because the shell makes a list of folders from it, and no name in this list is `/`."""},
    "sources": [
        {"title": "bash(1): the order of the expansions, and pathname expansion", "url": BASH},
        {"title": "rm(1): the options of GNU rm", "url": MAN + "man1/rm.1.html"},
        {"title": "hier(7): the folders of a Linux system", "url": MAN + "man7/hier.7.html"},
        {"title": "unlink(2): a file that is still open", "url": MAN + "man2/unlink.2.html"},
        {"title": "The Z Shell manual: options, with RM_STAR_SILENT", "url": "https://zsh.sourceforge.io/Doc/Release/Options.html"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d03.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")
out = ROOT / "content/lessons/d03.json"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
