"""Lesson d08, "How Git keeps your work", one part for each chapter of the page. Run: python3 redo/brief/gen/d08.py

Each output comes from a run on the test Mac (macOS 27, Git 2.56.0). The commands and the logs: redo/brief/runs/d08/ (film, start, more, boxes).
The film: videos/story/d08. The repository of the reader: labs/git-photos/make-shop.sh (fixed names and dates, so fixed commit ids).
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d08_fig import LETTERS
DOC = "https://git-scm.com/docs/"
BOOK = "https://git-scm.com/book/en/v2/"

S0 = """Read a reset before you run it: the option says what changes, and the number says how far. In `git reset --hard HEAD~3`, the option is `--hard` and the number is 3.

The practice repository has the same six commits as the film, with the same ids:

| Id | Message | Time |
|---|---|---|
| `9d8d7c6` | Remove a book from the cart | Tuesday, 12:00 |
| `f66b595` | Change the number of a book | Tuesday, 11:00 |
| `0b50436` | Add the cart | Tuesday, 10:00 |
| `d24e5f5` | Free delivery from 20 euros | Monday, 15:00 |
| `3bf726a` | Add the delivery cost | Monday, 11:30 |
| `a1362a3` | Start the Bookshop project | Monday, 10:00 |

The newest commit has the fault that Grace wants to undo. The function has the name `remove`, but it empties the full cart:

```python cart.py:15
\"\"\"The shopping cart of Bookshop.\"\"\"

cart = {}


def add(book):
    cart[book] = cart.get(book, 0) + 1


def change(book, number):
    cart[book] = number


def remove(book):
    cart.clear()
```

To undo one commit, the number must be 1. The answer of Git has the same form for each number:

```text
$ git reset --hard HEAD~3
HEAD is now at d24e5f5 Free delivery from 20 euros
```

So compare the message in this line with the message that you expect. Grace expected "Change the number of a book"."""

S1 = """A file can be in three places at the same time, and it can be different in each one. Almost each command of Git copies between two of them.

| Place | What it is | Where it is on the disk | What puts a file there |
|---|---|---|---|
| Working folder | The files that you open and change | The folder `bookshop` | Your editor |
| Staging area | The next commit, prepared | The file `.git/index` | `git add` |
| Repository | All commits | The folder `.git` | `git commit` |

Git also has other names for them. The documentation says "working tree" for the working folder, and "index" for the staging area.

`git status` compares the three places. Its short form has two letters in front of each file:

| First letter | Second letter | Meaning |
|---|---|---|
| `?` | `?` | Git does not know this file |
| `A` | empty | A new file, staged |
| `M` | empty | A change, staged |
| empty | `M` | A change, not staged |
| `A` | `M` | A new file is staged, and then you changed it again |

`git add` copies the file as it is at this moment. If you change the file after that, the staging area keeps the older state, and you must add it again.

Use `git add .` with care. The point means "all in this folder", so `ideas.txt` goes into the commit too."""

S2 = """A commit has five things: the state of all its files, its parent, a name, a time and a message. `git cat-file -p` shows them, and `-C` gives the folder of the repository:

```text
$ git -C ~/grace/bookshop cat-file -p 9d8d7c6
tree 15f083b3e6dc01242747963f5a1962181cced9a4
parent f66b595b0bf51af45e33e9e4b48234b9043f2493
author Grace <grace@example.com> 1791288000 +0000
committer Grace <grace@example.com> 1791288000 +0000

Remove a book from the cart
```

- `tree` is the list of all files, each with the id of its content.
- `parent` is the commit before this one. The first commit of a repository has no parent.
- The long number is the time, in seconds from the start of 1970.

Git calculates the id of a commit from this text. If one letter or one second is different, the id is different too. This is why your own commits get other ids than the commits on this page, and why nobody can change an old commit in secret.

The full id has 40 characters. The first 7 are usually enough.

Git stores each content one time. In the practice repository, `README.md` has the id `2430178` in the first commit and in the sixth one, so the two commits share it.

Write the message in this form:

1. One line with 50 characters or fewer that says what the commit does: "Remove one book from the cart".
2. If the reason is not clear from the change, one empty line, and then the reason."""

S3 = """A branch is one id in a small file, and HEAD is the name of a branch in another small file. You can read the two. This is `~/grace/bookshop` before the reset of Grace:

```text
$ cat ~/grace/bookshop/.git/refs/heads/main
9d8d7c6da1739008d7b1353a58db0fec086ccf8d
$ cat ~/grace/bookshop/.git/HEAD
ref: refs/heads/main
```

So a new branch copies no files. Read these files, but do not change them by hand. For large repositories, Git can also store the names in another form, so use `git rev-parse main` in a script.

You can name a commit in different ways. In the practice repository, before the reset, these names lead to these commits:

| You write | Meaning | Commit |
|---|---|---|
| `main` | The newest commit of the branch | `9d8d7c6` |
| `HEAD` | Where you are now | `9d8d7c6` |
| `HEAD~1` | One commit before HEAD | `f66b595` |
| `HEAD~3` | Three commits before HEAD | `d24e5f5` |
| `d24e5f5` | The commit with this id | `d24e5f5` |

The tilde `~` counts back along the parents. It always counts from the place where HEAD is now. After a reset, `HEAD~1` is a different commit, but the id `d24e5f5` stays the same commit. So in a chat or a ticket, write the id."""

S4 = """`git reset` always moves the branch. The option decides if the staging area and the working folder change too.

We ran the three forms on the test Mac. Each one went from `9d8d7c6` one commit back, to `f66b595`:

| Option | Branch | Staging area | Working folder | The work |
|---|---|---|---|---|
| `--soft` | moves | stays | stays | Staged |
| none | moves | changes | stays | Not staged |
| `--hard` | moves | changes | changes | Not in your files |

No option is the same as `--mixed`. After the first two forms, `cart.py` still had its 15 lines. After the hard one, it had 11.

No form deletes a commit from the repository. The three commits stay there, but no branch leads to them.

What happens with a file that Git does not know, such as `ideas.txt`? It usually stays. But the test found one exception. We wrote our own new `cart.py`, never added it, and made a hard reset to a commit that also has a `cart.py`. Git wrote over our file, with no warning. The documentation says the same: `--hard` "may overwrite untracked files".

If you use `git reset --hard` with no commit, the branch does not move. Then it only throws away each change that is not committed."""

S5 = """Use the reflog in three steps: read it, give the commit a name, then go back.

```text
$ git reflog -4
d24e5f5 (HEAD -> main) HEAD@{0}: reset: moving to HEAD~3
9d8d7c6 HEAD@{1}: commit: Remove a book from the cart
f66b595 HEAD@{2}: commit: Change the number of a book
0b50436 HEAD@{3}: commit: Add the cart
```

Each line has the id, the place in the list, and the command that moved HEAD. `HEAD@{1}` and `HEAD~1` look alike, but they are different. `HEAD@{1}` is where HEAD was before its last move. `HEAD~1` is the parent of the commit where HEAD is now.

The numbers change with each move, so an id is safer: `git branch rescue 9d8d7c6` gives the same result. In some shells, the braces have a special meaning. Then put the place in quotes: `'HEAD@{1}'`.

The reflog has limits:

| Case | Can you get it back? |
|---|---|
| A commit that no branch leads to | Yes, for 30 days by default |
| A commit on another laptop | Not from this reflog. A fresh clone had only one line, for the clone |
| Staged, but never committed | Sometimes, with `git fsck --lost-found` |
| Never staged and never committed | No, not with Git |

For the third case, Git lists contents that nothing leads to. Each one is a "dangling blob" with an id, and `git show` prints it. On the test Mac, this found our staged line. But the list has no file names, and by default Git can delete such contents after two weeks.

Your editor can help with the last case, because many editors have a history of their own."""

S6 = """Ask two questions: is it committed, and is it pushed? Then take the command from this table.

Before you throw an edit away, look at it. `git diff` shows each line that is different from the staging area: a line with `+` is new, and a line with `-` is gone. `git diff --staged` compares the staging area with the last commit.

| Your case | Command | What happens |
|---|---|---|
| Not staged, and you do not want it | `git restore cart.py` | The file gets the state of the staging area. The edit is gone |
| Staged by mistake | `git restore --staged cart.py` | It leaves the staging area. Your file stays |
| Committed, with a wrong message | `git commit --amend -m "..."` | A new commit takes the place of the last one |
| Committed, not pushed | `git reset --soft HEAD~1` | The branch moves back. Your work stays staged |
| Already pushed | `git revert d24e5f5` | A new commit does the opposite |

This is the output of the revert on the test Mac:

```text
$ git revert --no-edit d24e5f5
[main 46dcafa] Revert "Free delivery from 20 euros"
 Date: Tue Oct 6 14:00:00 2026 +0000
 1 file changed, 1 insertion(+), 1 deletion(-)
```

A revert takes back only the change of one commit. The cart came after `d24e5f5`, and it stays. If a later commit changed the same lines, Git stops and asks you to decide. The lesson [Branches and a safe push](#d09) shows how you do this.

`--amend` also makes a new commit with a new id. So the rule for a reset is also the rule for `--amend`: do it only before you push."""

S7 = """Write `.gitignore` before the first commit. Each line is a pattern, and Git leaves out each new file that agrees with it.

```text .gitignore:1
.env
*.log
```

`.env` is one name, and `*.log` is each name that ends in `.log`. A name with a slash at its end, such as `build/`, is a folder.

The file has no effect on a file that Git knows already. We committed `.env` on the test Mac and then changed it. `git status` showed the change, although `.env` is in the list. The repair has three steps:

1. Run `git rm --cached .env`. It takes the file out of the staging area, and your own copy stays.
2. Commit this change.
3. If you pushed the file, change the password. The old commit still has it: `git show HEAD~1:.env` printed the password.

When do you need Git, and when is less enough?

| Your case | Use |
|---|---|
| One text that only you read | The versions of your editor or cloud folder |
| A project, alone | Git, and a push to a second place |
| A project with a team | Git, a branch for each change, and a review |
| Large videos or a database | A backup system. Git keeps each version, so the repository grows fast |"""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Lose three commits", 4,
    ["Open the folder `labs/git-photos` in the terminal. Run the first two lines of the box: they make two practice repositories in your home folder.",
     "Go into `~/grace/bookshop`, and read the six commits.",
     "Run the reset of Grace, and compare the log and the files."],
    "First six commits, then `HEAD is now at d24e5f5 Free delivery from 20 euros`, then three commits. `cart.py` is not in the list of files. Leave this repository as it is: you repair it in the part \"Lost and found\".\n\nIn your own repositories, the terminal can wait with `(END)` at the bottom. Then Git opened the reader `less`, which you know from the command line. Press `q` to leave it. With some shells, for example with oh-my-zsh, Git opens it even for one line. The practice repositories have a setting that prints directly.\n\nThis line opens the reader only for long answers, in all your repositories: `git config --global core.pager 'less -FRX'`. `F` means: end at once when all fits on the screen. `R` keeps the colors, and `X` leaves the text on the screen.",
    "bash make-shop.sh\nbash make-shop.sh start\ncd ~/grace/bookshop\ngit log --oneline\ngit reset --hard HEAD~3\ngit log --oneline\nls")
T1 = step("One file in three places", 5,
    ["Go into the second repository. Here it is ten o'clock, and the cart is not committed.",
     "Stage the cart, and look at the status before and after it.",
     "Add one line to the file, and look at the two letters.",
     "Take this line away with `git restore`, and commit the cart. Then look at the status again."],
    "In front of `cart.py` stand two question marks, then an `A` in the first place, then `AM`. After the commit, only `?? ideas.txt` is left.",
    'cd ~/grace/bookshop-start\ngit status --short\ngit add cart.py\ngit status --short\necho "# gift cards" >> cart.py\ngit status --short\ngit restore cart.py\ngit commit -m "Add the cart"\ngit status --short')
T2 = step("Look into a commit", 5,
    ["Add one line to the cart. `git diff` shows what is not staged.",
     "Stage it. Now `git diff` shows nothing, and `git diff --staged` shows the line.",
     "Commit it. Print the last two lines of the log, and then the newest commit.",
     "Compare the line `parent` with the second line of the log."],
    "The commit has a `tree`, one `parent`, two lines with a name and a time, and your message. The id of the parent begins with the id of \"Add the cart\". Your ids are different from the ids of the film, because your time is different.",
    'echo "MAX_BOOKS = 10" >> cart.py\ngit diff\ngit add cart.py\ngit diff\ngit diff --staged\ngit commit -m "Set a limit for the cart"\ngit log --oneline -2\ngit cat-file -p HEAD')
T3 = step("See a branch move", 4,
    ["Make a branch with the name `before`. It points at the commit where you are now.",
     "Make one more commit.",
     "Read the log. Find the names in the round brackets.",
     "Read the two small files of Git."],
    "`(HEAD -> main)` stands at the new commit, and `(before)` stayed one commit behind. The first file has the id of your newest commit, and the second one has `ref: refs/heads/main`.",
    'git branch before\necho "MIN_BOOKS = 1" >> cart.py\ngit add cart.py\ngit commit -m "Set a minimum for the cart"\ngit log --oneline -3\ncat .git/refs/heads/main\ncat .git/HEAD')
T4 = step("One change, three distances", 5,
    ["Move only the name back, to the branch `before`. Your last change is still staged.",
     "Run `git reset` with no option and no commit. The change leaves the staging area.",
     "Run the hard reset. The change leaves the working folder too.",
     "Look at the letters after each command. The last line of the box looks for your change in the file."],
    "The `M` for `cart.py` is in the first place, then in the second place, then the line is gone. The last command prints nothing, because `MIN_BOOKS` is not in the file any more.",
    "git reset --soft before\ngit status --short\ngit reset\ngit status --short\ngit reset --hard\ngit status --short\ngrep MIN_BOOKS cart.py")
T5 = step("Get the three commits back", 4,
    ["Go back to the first repository, where the cart is lost. Read the reflog.",
     "Give the lost commit a name, and look at this branch.",
     "Move `main` to it, and list the files.",
     "Remove the name `rescue`. You do not need it now, because `main` leads to the commit."],
    "`HEAD@{1}` has the id `9d8d7c6`. After the reset, `cart.py` is in the list again. The last line says `Deleted branch rescue (was 9d8d7c6).`",
    "cd ~/grace/bookshop\ngit reflog -4\ngit branch rescue HEAD@{1}\ngit log --oneline -4 rescue\ngit reset --hard rescue\nls\ngit branch -d rescue")
T6 = step("Undo one commit, revert another one", 6,
    ["Run the first two lines of the box. They move the name one commit back, and show the status.",
     "Open `cart.py` in your editor. In the last line, write `del cart[book]` in place of `cart.clear()`, and save the file.",
     "Run the lines from `git add` to `git commit`.",
     "Run the last three lines. They take the free delivery from 20 euros back, and show the log and the last line of the file."],
    "After the soft reset, the cart has the letter `M` in the first place. After the revert, the log has one more commit, and the last line of `delivery.py` is `FREE_FROM = 30`.",
    'git reset --soft HEAD~1\ngit status --short\ngit add cart.py\ngit commit -m "Remove one book from the cart"\ngit revert --no-edit d24e5f5\ngit log --oneline -3\ntail -1 delivery.py')
T7 = step("Test the ignore file", 3,
    ["Make a log file, and look at the status. Git shows only the ideas.",
     "Ask Git which line of the file is the reason.",
     "Try to add the password file. Git refuses it. The last line removes the log file."],
    "`git check-ignore` prints `.gitignore:1:.env` and `.gitignore:2:*.log`, each with the name of the file. `git add .env` prints `The following paths are ignored by one of your .gitignore files:`.",
    'echo "hello" > test.log\ngit status --short\ngit check-ignore -v .env test.log\ngit add .env\nrm test.log')

FILM = "The film and the lesson diagram show this picture already. The part adds tables, exceptions and exact outputs."
SHOP, START = {"dir": "bookshop", "branch": "main"}, {"dir": "bookshop-start", "branch": "main"}
SECTIONS = [
    {"h": "One line, three commits", "steps": [1, 4], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM, "terminal": SHOP,
     "q": "What did Grace ask Git to do, and how can you see it before you press enter?",
     "next": "The cart left the files and the history. In which places was it before?",
     "refs": [{"title": "Git: git reset", "url": DOC + "git-reset", "kind": "docs"}]},
    {"h": "Three places", "steps": [5, 6], "still": "6.96", "body": S1, "figure": LETTERS, "try": T1, "terminal": START,
     "q": "In which places can a file be?",
     "next": "What does Git keep when you commit?",
     "refs": [{"title": "Git: git status, the short format", "url": DOC + "git-status", "kind": "docs"}]},
    {"h": "What a commit is", "steps": [7, 8], "still": "7.96", "body": S2, "try": T2, "no_figure": FILM, "terminal": START,
     "q": "What does Git keep when you commit?",
     "next": "How does Git know which commit is the newest one, and where you are?",
     "refs": [{"title": "Pro Git: Git objects", "url": BOOK + "Git-Internals-Git-Objects", "kind": "read"},
              {"title": "Git: git commit, the message", "url": DOC + "git-commit", "kind": "docs"}]},
    {"h": "Branch and HEAD", "steps": [9, 10], "still": "10.96", "body": S3, "try": T3, "no_figure": FILM, "terminal": START,
     "q": "How does Git know which commit is the newest one, and where you are?",
     "next": "What changes when a reset moves this name?",
     "refs": [{"title": "Git: the data model of Git", "url": DOC + "gitdatamodel", "kind": "docs"}]},
    {"h": "What a reset does", "steps": [11, 12], "still": "12.96", "body": S4, "try": T4, "no_figure": FILM, "terminal": START,
     "q": "What does a reset do to each of the three places?",
     "next": "How do you find a commit that no branch leads to?",
     "refs": [{"title": "Pro Git: Reset demystified", "url": BOOK + "Git-Tools-Reset-Demystified", "kind": "read"}]},
    {"h": "Lost and found", "steps": [13, 16], "still": "15.96", "body": S5, "try": T5, "no_figure": FILM, "terminal": SHOP,
     "q": "How do you find a commit that no branch leads to?",
     "next": "How do you undo something and lose nothing?",
     "refs": [{"title": "Git: git reflog", "url": DOC + "git-reflog", "kind": "docs"},
              {"title": "Git: gc.reflogExpireUnreachable, 30 days", "url": DOC + "git-config", "kind": "docs"}]},
    {"h": "Choose the undo", "steps": [17, 19], "still": "17.96", "body": S6, "try": T6, "no_figure": "Five cases with one command each are a table.", "terminal": SHOP,
     "q": "Which command is the correct undo?",
     "next": "What must never get into a commit, and when is Git too much?",
     "refs": [{"title": "Git: git revert", "url": DOC + "git-revert", "kind": "docs"},
              {"title": "Git: git restore", "url": DOC + "git-restore", "kind": "docs"}]},
    {"h": "When, dos and don\u2019ts", "steps": [20, 23], "still": "22.96", "body": S7, "try": T7, "no_figure": "Four cases with one answer each are a table.", "terminal": SHOP,
     "q": "What must never get into a commit, and when is Git too much?",
     "next": "Until now, Grace worked alone on her laptop. What changes when two people work on the same files? The lesson [Branches and a safe push](#d09) shows it.",
     "refs": [{"title": "Git: gitignore", "url": DOC + "gitignore", "kind": "docs"},
              {"title": "GitHub: remove a password from a repository", "url": "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository", "kind": "docs"}]},
]

L = {
    "id": "d08", "format": 2, "title": "How Git keeps your work", "minutes": 85, "film": "d08-concept", "terminal": SHOP,
    "lead": "Grace wants to undo one commit, and pastes a line from a web page. Three commits leave the history, and the new cart is gone from her files. But Git still has all three on her disk.",
    "goal": "By the end, you can save your work in small commits and say what a reset does to each of the three places. You can also get a lost commit back, and choose the correct undo.",
    "before": [
        {"id": "d02", "idea": "Git is on your laptop, and it knows your name and your email address."},
        {"id": "d03", "idea": "A name that begins with a point is hidden, and `ls -a` shows it."},
        {"id": "d07", "idea": "A script or a pasted command can do damage, so you read it before you run it."}],
    "warmup": {
        "q": "You run `git reset --hard HEAD~1`, and your last commit is not in `git log` any more. Where is this commit now?",
        "options": ["Git deleted it from the disk", "On GitHub, because Git makes a copy first", "Still in the repository, but no branch leads to it", "In the staging area, ready for a new commit"],
        "answer": 2,
        "why": "A reset moves the name of the branch. It does not delete the commit. On the test Mac, `git reflog` still showed the id after the reset, and one command brought the commit back. The part \"Lost and found\" has the commands."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares Git with the photo album of a building site. A commit is one photo of the full house. The branch is the bookmark at the newest photo, and the reflog is the list of its places. This picture stops at one place: from a photo you cannot build the house again. From a commit, Git brings back each file exactly.",
    "in_your_world": "You meet the three places each day, even when you do not use the terminal. The view \"Source Control\" of VS Code has a list \"Changes\" and a list \"Staged Changes\". On GitHub, each pull request is a list of commits, and the button \"Revert\" makes a new commit that takes one back. In a chat about a fault, people name a commit by the first 7 characters of its id.",
    "mistake": "The usual mistake comes after the loss: you write the work again in a hurry, or you delete the folder and clone it again. The new clone has no old reflog, so then the lost commit is gone for you. Stop, change nothing, and run `git reflog` first. If you see your message in the list, give this commit a name with `git branch`.",
    "compare": {
        "title": "Three Git commands that undo something",
        "head": ["Question", "restore", "reset", "revert"],
        "rows": [["What does it take back?", "An edit in a file", "The last commits", "One commit, also an old one"],
                 ["What does it change?", "Files", "The name of the branch, and with options more", "It adds a new commit"],
                 ["Is the history the same after it?", "Yes", "No, it is shorter", "Yes, plus one commit"],
                 ["Can the team have the commit already?", "This is only about your files", "No", "Yes"],
                 ["Can you undo the undo?", "No", "Yes, with the reflog", "Yes, revert the revert"]],
        "note": "`git reset --hard` also takes your edits away. For them, the answer of `git restore` counts: you cannot undo it."},
    "worked": {
        "title": "Be Git for one minute",
        "steps": [
            {"say": "Your branch `main` has the id `9d8d7c6`. `cart.py` has 15 lines in all three places."},
            {"say": "Grace types `git reset --hard HEAD~3`. You start at `9d8d7c6` and follow the parents: `f66b595`, `0b50436`, `d24e5f5`. The third one is the target."},
            {"say": "You write `d24e5f5` into the file of the branch `main`. HEAD says \"main\", so you do not change HEAD."},
            {"say": "You write one line into the reflog.",
             "code": "d24e5f5 HEAD@{0}: reset: moving to HEAD~3", "lang": "text"},
            {"say": "The option is `--hard`. So you make the staging area the same as `d24e5f5`, and then the working folder. `cart.py` is not in this commit, so you remove it from the two places."},
            {"say": "You do not know `ideas.txt`, so you do not touch it. You delete no commit. You print one line, and you are ready.",
             "code": "HEAD is now at d24e5f5 Free delivery from 20 euros", "lang": "text"}]},
    "lab": {
        "title": "Lose two commits, and get the two back", "minutes": 15,
        "files": ["labs/git-photos/make-shop.sh"],
        "run": "git init ~/grace/practice",
        "steps": ["Run the command above, and go into `~/grace/practice`. Write one line into `notes.txt`, and commit it with the message \"First note\". Do it again with a second line and the message \"Second note\".",
                  "Replace the last message: `git commit --amend -m \"A better message\"`. Read `git log --oneline`. How many commits do you see?",
                  "Run `git reset --hard HEAD~1`. Now the log has one commit.",
                  "Use the reflog. Give the commit \"Second note\" the name `old`, and the commit \"A better message\" the name `new`.",
                  "Run `git log --oneline --all`."],
        "hints": ["The commit with the first message did not change. `--amend` made a second commit beside it, and moved the branch to this one.",
                  "Read the ids in `git reflog`, and use them: `git branch old <id>`. You need no reset for this."],
        "done_when": "`git log --oneline --all` shows three commits: \"First note\", \"Second note\" and \"A better message\"."},
    "drill": {
        "title": "Write the three distances from memory", "minutes": 4,
        "prompt": "Close this page. Write the three places of Git, one line for each. Then write for `--soft`, for no option and for `--hard` what a reset does to the branch, the staging area and the working folder. Then compare your lines with the answer.",
        "answer": {"lang": "md", "src": "Working folder: the files that I open and change.\nStaging area: the next commit, prepared with git add.\nRepository: all commits, in the folder .git.\n\n--soft      The branch moves. Staging area and files stay.\nno option   The branch moves, the staging area changes. The files stay.\n--hard      The branch moves, the staging area and the files change.\n\nNo form deletes a commit."}},
    "recap": ["Git has three places: the working folder, the staging area and the repository.",
              "A commit is the full state of all its files, with a parent, a name, a time and a message.",
              "A branch is a name that points at one commit, and HEAD says on which branch you are.",
              "A reset moves this name. With `--hard`, it also changes the staging area and your files.",
              "The reflog lists each place where HEAD was, so a lost commit comes back. An edit that you never staged does not.",
              "Not committed: restore. Committed, not pushed: reset. Already pushed: revert."],
    "quiz": [
        {"q": "You ran `git add price.py`, and then you changed `price.py` again. You commit now. What is in the commit?",
         "options": ["The newest state of the file", "The state at the time of `git add`", "The two states, one after the other", "Nothing, because Git sees a conflict"],
         "answer": 1, "why": "A commit takes the staging area, and `git add` copied the older state into it. `git status --short` shows this with a letter in the second place. Add the file again before you commit."},
        {"q": "A teammate runs `git reset HEAD~1` with no option. What does `git status --short` show for the file of the last commit, `cart.py`?",
         "options": ["An `M` in the first place, because the change is staged", "Two question marks, because Git forgot the file", "No line, because the change is gone", "An `M` in the second place, because the change is not staged"],
         "answer": 3, "why": "With no option, the branch moves and the staging area changes too. The file stays as it is. So the change is there, but not staged, and the letter is in the second place."},
        {"q": "Yesterday you pushed a commit with a wrong limit. Three teammates have it already. What do you do?",
         "options": ["`git revert` with the id of the commit", "`git reset --hard HEAD~1`, and then push", "`git commit --amend` with the correct limit", "Delete the repository on GitHub, and push again"],
         "answer": 0, "why": "A revert adds a new commit, so the history of the team stays the same. A reset and `--amend` replace a commit that the others have, and then the copies do not agree."},
        {"q": "Before a hard reset, you had one edit that you staged and one edit that you never staged. No commit has them. What can you get back with Git?",
         "options": ["The two edits, with the reflog", "Nothing at all", "Perhaps the staged one, with `git fsck --lost-found`", "Only the edit that was not staged"],
         "answer": 2, "why": "`git add` stores the content in the repository, so the staged edit can still be there as a \"dangling blob\". The other edit was only in the working folder. The reflog has no line for the two, because HEAD did not move for them."},
        {"q": "A script has no `set -e`. Its first line is `cd ~/old-shop`, and its second line is `git reset --hard`. The folder does not exist. What occurs?", "from": "d07",
         "options": ["The script stops at the first line", "The reset runs in the folder where you are now", "Git asks for the correct folder", "The reset makes the folder new"],
         "answer": 1, "why": "Without `set -e`, the script goes on after the failure. Then `git reset --hard` throws away the changes of another project. We ran such a script on the test Mac: the second line ran in the old folder."}],
    "terms": [
        {"term": "Working folder", "plain": "The files that you open and change. The documentation says \"working tree\"."},
        {"term": "Staging area", "plain": "The place where you prepare the next commit with `git add`. Its other name is \"index\"."},
        {"term": "Repository", "plain": "The memory of a project: the hidden folder `.git` with all commits."},
        {"term": "Commit", "plain": "The full state of all its files at one moment, with an id, a parent, a name, a time and a message."},
        {"term": "Branch", "plain": "A name that points at one commit. It moves with each new commit."},
        {"term": "HEAD", "plain": "The sign for where you are now. Usually it points at a branch."},
        {"term": "Reflog", "plain": "The list of all places where HEAD was, only on this laptop."},
        {"term": "Reset and revert", "plain": "A reset moves the branch to another commit. A revert makes a new commit that does the opposite of an old one."}],
    "commands": [
        {"cmd": "git status --short", "what": "Show the files that are different in the three places."},
        {"cmd": "git add cart.py", "what": "Copy a file into the staging area."},
        {"cmd": "git diff --staged", "what": "Show what the next commit has in it."},
        {"cmd": 'git commit -m "Add the cart"', "what": "Save the staging area as a commit."},
        {"cmd": "git log --oneline -4", "what": "Show the four newest commits of this branch."},
        {"cmd": "git reflog -4", "what": "Show the last four moves of HEAD."},
        {"cmd": "git branch rescue 9d8d7c6", "what": "Give a commit a name. No file changes."},
        {"cmd": "git reset --soft HEAD~1", "what": "Undo the last commit, and keep its work staged."},
        {"cmd": "git restore cart.py", "what": "Throw away an edit that is not staged."},
        {"cmd": "git revert --no-edit d24e5f5", "what": "Take one commit back with a new commit."}],
    "explain_back": {
        "prompt": "A teammate writes: \"I made a hard reset, and my work from this morning is gone. I will write it again.\" What do you ask, and what do you say?",
        "answer": "I ask first: did you commit it? If yes, the commits are still in the repository, because a reset only moves the name of the branch. Run `git reflog`, find your message, and give this commit a name with `git branch rescue` and the id. Then go back to it. If the work was only staged, `git fsck --lost-found` can sometimes find it. If it was never staged and never committed, Git does not have it."},
    "interview": [
        {"q": "What is the difference between `git reset` and `git revert`?",
         "a": "A reset moves the branch to an older commit, so the later commits leave the history of this branch. I use it for commits that only I have. A revert adds a new commit that does the opposite of an old one. The history stays, so it is correct for commits that the team has."},
        {"q": "What do `--soft`, `--mixed` and `--hard` do?",
         "a": "All three move the branch. Soft changes nothing else, so the work stays staged. Mixed is the default: it also resets the staging area, so the work is only in my files. Hard also resets the files, so each edit that is not committed is gone."},
        {"q": "You lost a commit after a hard reset. How do you get it back?",
         "a": "I run `git reflog` and find the commit by its message. I give it a name with `git branch rescue` and the id, look at it with `git log`, and then reset my branch to it. This works on the same laptop, and by default for 30 days."},
        {"q": "Somebody pushed a password. Is it enough to delete the file and commit?",
         "a": "No. The old commit still has the file, and each person with a copy can read it. First I change the password, because it is not secret any more. Then I stop to track the file, and write its name into `.gitignore`. To remove it from the history is a second job for the full team."}],
    "deeper": {"minutes": 6, "body": """Where does Git keep the content of a file, and why does the same file cost nothing in the next commit?

Git has three kinds of objects in the folder `.git/objects`:

- A blob is the content of one file, with no name.
- A tree is one folder: a list of names, each with the id of a blob or of another tree.
- A commit has the id of one tree, and the id of its parent.

This is the tree of the newest commit of Bookshop:

```text
$ git cat-file -p 9d8d7c6^{tree}
100644 blob 2334d82b84372b57467874acac340b18c6acbbf9	.gitignore
100644 blob 2430178262322b806bc72ffe4dc2850cf9c85434	README.md
100644 blob bfc67824e3d5eff9e7a46476c1b501705654fba7	cart.py
100644 blob bad1ec38f80f235fd6c12b3f397345bf30b62314	delivery.py
```

The id of a blob comes from its content. The same content gives the same id, so Git stores it one time. If you change one letter in `README.md`, Git makes a new blob, and the other three files keep theirs.

This also explains two facts of this lesson:

- `git add` stores a blob at once, before the commit. So a staged edit can sometimes come back, but only its content, with no name.
- `ideas.txt` is not in the tree. "The full state" means all files that you added, not all files in the folder.

One more fact about the first branch. With no setting, Git 2.56 on the test Mac gave the first branch the name `master`, and it printed a hint about this. The command `git config --global init.defaultBranch main` changes the name for each new repository."""},
    "sources": [
        {"title": "Git: git reset", "url": DOC + "git-reset"},
        {"title": "Git: git reflog", "url": DOC + "git-reflog"},
        {"title": "Git: gc.reflogExpireUnreachable and gc.pruneExpire", "url": DOC + "git-config"},
        {"title": "Git: gitignore", "url": DOC + "gitignore"},
        {"title": "Pro Git: Reset demystified", "url": BOOK + "Git-Tools-Reset-Demystified"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d08.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d08.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n, d in {1: "git-photos", 3: "bookshop-start", 4: "bookshop-start", 5: "bookshop-start", 7: "bookshop", 8: "bookshop"}.items(): L["sections"][n - 1]["try"]["code"]["in"] = d
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
