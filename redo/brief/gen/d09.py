"""Lesson d09, "Branches and a safe push", one part for each chapter of the film. Run: python3 redo/brief/gen/d09.py

Each output comes from a run on the test Mac (macOS 27, Git 2.56.0, Python 3.15). The scripts and the logs:
redo/brief/runs/d09/ (film, extra, boxes). The film: videos/story/d09. The files of the reader: labs/gift-cards.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d09_fig import JOIN
DOC = "https://git-scm.com/docs/"
BOOK = "https://git-scm.com/book/en/v2/"
GH = "https://docs.github.com/en/"
PROTECT = GH + "repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"

S0 = """Read the line of a push that has the name of the branch. It says what happened, and in the brackets it says why.

| The line has | What it means | What you do |
|---|---|---|
| `0790545..df68047` | Origin took your commits, and nothing is lost | Continue |
| `[rejected]` and `(fetch first)` | Origin has a commit that you do not have | `git fetch`, then read |
| `[rejected]` and `(non-fast-forward)` | You have all commits, but one of them is not in your line | See the part "Clean your own branch" |
| `[rejected]` and `(stale info)` | A lease stopped you: the branch moved after your last fetch | `git fetch`, then read |
| `+` and `(forced update)` | Origin now has your state. Other commits can be away | Compare the two numbers |

This is the push of Tom, with all its lines:

```text
$ git push --force
To ../origin.git
 + df68047...4086691 gift-cards -> gift-cards (forced update)
```

The number at the left, `df68047`, was the last commit of the branch before the push. It is the test of Nina. So the one line that Tom did not read has the key to the lost work.

What did the shop get? We started the payment two times with one card of 20 euros and a book for 50 euros:

| The shared branch | First payment | Second payment |
|---|---|---|
| After the push with force | 30 euros to pay | 30 euros to pay |
| With the rule of Nina | 30 euros to pay | 50 euros to pay |

A green test run says only that the tests that are there are good. After the force it was `Ran 2 tests`, and with the work of Nina it is `Ran 3 tests`. A smaller number of tests is a reason to stop.

You need to know commits, the staging area, `reset` and the reflog for this lesson. The lesson [How Git keeps your work](#d08) explains them."""

S1 = """The name `gift-cards` is in three places. `origin/gift-cards` is one more name on your laptop: a note of the last fetch.

| Name | Where it is | What moves it |
|---|---|---|
| `gift-cards` on your laptop | your repository | `git commit`, `git merge`, `git rebase` |
| `origin/gift-cards` | your repository | `git fetch`, and your own `git push` |
| `gift-cards` at origin | the shared repository | the push of any person |

The note can be old, and Git does not say so. Before the fetch on Monday, `git status` was sure that Tom had nothing to get:

```text
$ git status -sb
## gift-cards...origin/gift-cards [ahead 1]
$ git fetch
From ../origin
   0790545..df68047  gift-cards -> origin/gift-cards
$ git status -sb
## gift-cards...origin/gift-cards [ahead 1, behind 2]
```

Two dots between two names show the commits that only the second one has:

| Command | What you see |
|---|---|
| `git log --oneline HEAD..@{u}` | what origin has, and you do not have |
| `git log --oneline @{u}..HEAD` | what you have, and origin does not have |

`HEAD` is your place now. `@{u}` is short for the note of your branch, for example `origin/gift-cards`. The option `-u` of the first push makes this connection.

`git pull` is a fetch and a merge (or a rebase) in one command. When the two sides have new commits and you made no choice, it stops:

```text
fatal: Need to specify how to reconcile divergent branches.
```

At the start, use `git fetch`, read the news, and then merge. You see each step."""

S2 = """To join two branches, Git compares each side with their last common commit. This commit is the merge base.

Without the base, Git sees two different lines and cannot know who changed what. With the base, there are four cases for each place in a file:

| Tom, compared with the base | Nina, compared with the base | Git takes |
|---|---|---|
| no change | changed | the text of Nina |
| changed | no change | the text of Tom |
| the same change | the same change | this change, one time |
| changed | changed in a different way | nothing: it is a conflict |

These two commands show the change of each side. The number `0790545` is the merge base:

```text
$ git diff 0790545 HEAD -- giftcard.py
-    rest = price - cards[code]
+    rest = max(price - cards[code], 0)
$ git diff 0790545 origin/one-payment -- giftcard.py
-    rest = price - cards[code]
+    rest = price - cards.pop(code, 0)
```

(We show only the changed lines.) The two sides have one line in common, so this is the last case of the table.

A merge has two possible results:

- **A merge commit.** The two branches have new commits. The new commit has two parents.
- **A fast-forward.** Your branch has no commit that the other one does not have. Git only moves your name forward, and it makes no commit.

With `git merge --ff-only`, Git accepts only the second result. If this is not possible, it stops and changes nothing."""

S3 = """In a conflict, write the text that is correct for both sides, and then remove the marks. No rule says that you must take one side.

This is the file while the merge waits for Tom:

```python giftcard.py:5
cards = {"BOOK-20": 20}


def pay(code, price):
<<<<<<< HEAD
    rest = max(price - cards[code], 0)
=======
    rest = price - cards.pop(code, 0)
>>>>>>> origin/one-payment
    return rest
```

And this is the file after his decision:

```python giftcard.py:5
cards = {"BOOK-20": 20}


def pay(code, price):
    rest = max(price - cards.pop(code, 0), 0)
    return rest
```

`cards.pop(code, 0)` gives the value of the card and takes the card out of the list. For a card that is not there, it gives 0.

Four commands help you in a conflict:

| Command | What it does |
|---|---|
| `git status` | Shows each file with a conflict, under `both modified` |
| `git diff --check` | Finds marks that you forgot, with the number of the line |
| `git merge --abort` | Takes you back to the state before the merge |
| `git config merge.conflictStyle zdiff3` | Also shows the old line of the base in the next conflict |

With `zdiff3`, one more block stands between the two sides. It shows what each person started from:

```text
||||||| 0790545
    rest = price - cards[code]
```

A merge with no conflict can also be wrong. Two people can change two different places that do not work together. Git says nothing then, so the tests are necessary after each merge."""

S4 = """Clean only the commits that no other person builds on. A rebase does not move commits: it writes new ones, and the old ones lose their name.

Why do this work? A straight history is easier to search. When a test was green before and is red now, go back one commit after the other. The first red commit brought the fault, because it changed only the state directly before it. In a history with two lines, the fault can also come from the join of the two. The command `git bisect` does this search for you: it always tests the commit in the middle.

In the list of `git rebase -i`, the word at the start of a line decides:

| Word | What Git does with the commit |
|---|---|
| `pick` | It keeps the commit |
| `reword` | It keeps the commit, and asks for a new message |
| `squash` | It puts the commit into the one above, and asks for one message for both |
| `fixup` | It puts the commit into the one above, and throws its message away |
| `drop` | It leaves the commit out |

This is the list of Tom, before and after his change:

```text
pick 1df9170 # Show what is on a card
pick 554770d # wip
pick a08a62e # Fix a typo
```

```text git-rebase-todo.txt:2
pick 1df9170 # Show what is on a card
fixup 554770d # wip
fixup a08a62e # Fix a typo
```

You can also change the order of the lines. If the list looks wrong, delete all lines and save: Git then does nothing.

A rebase can have a conflict too. It is different from a merge in three points:

- Git stops at one of your commits, not at the end of all. So more than one stop is possible.
- After `git add`, you type `git rebase --continue`, not `git commit`.
- `HEAD` is the side of the others, because Git writes your commits on top of their work. In a merge, `HEAD` is your side.

`git rebase --abort` takes you back to the state before the rebase."""

S5 = """Type `git push --force-with-lease` when you replace your own commits. Before it, fetch and read, because the lease knows only your last fetch.

The lease protected the test of Nina:

```text
$ git push --force-with-lease
To ../origin.git
 ! [rejected]        card-message -> card-message (stale info)
error: failed to push some refs to '../origin.git'
```

Now the limit. We did the same again, but with a `git fetch` before it that nobody read. The lease let the push through, and the test was away:

```text
$ git fetch --quiet
$ git push --force-with-lease
To ../origin.git
 + 09afce4...86cd074 card-message -> card-message (forced update)
```

This occurs when a program fetches for you. VS Code, for example, has the setting `git.autofetch`. The documentation of Git gives the same warning.

Two options make the lease stronger:

| Command | What it also checks |
|---|---|
| `git push --force-with-lease --force-if-includes` | Was the last fetched commit one time a part of your branch? |
| `git push --force-with-lease=card-message:09afce4` | Is the branch at origin at exactly this commit, that you name? |

In our run, the first one stopped the blind push: `(remote ref updated since checkout)`. But it also stops Tom after the `cherry-pick`, because a copy is a different commit. Then the second one is right: you read `09afce4`, so you name it.

If the push went through and a commit is gone, your note has a memory. `git reflog origin/card-message` lists each place where it was."""

S6 = """Protect the shared branch, and use a branch of your own for each piece of work. Then a push with force can damage only your own branch.

At GitHub, a rule for a branch refuses each push with force, as the documentation says. A shared folder on a disk has a setting for the same job:

```text
$ git -C ../origin.git config receive.denyNonFastForwards true
$ git push --force
remote: error: denying non-fast-forward refs/heads/gift-cards (you should
 ! [remote rejected] gift-cards -> gift-cards (non-fast-forward)
```

(We cut the end of the first answer and left out two lines.)

Which way is right for your case?

| Your case | Use |
|---|---|
| You work alone, on one computer | One branch and `git push` |
| The shared branch has news for you | `git fetch`, read, `git merge` |
| Your own branch is behind, and nobody else uses it | `git rebase`, then a push with a lease |
| Two people work on this branch | `git merge`, and never a rebase |
| A wrong commit is on the shared branch | `git revert`, and a normal push |

Keep a branch short: less than one week. Two branches that live for a month change more of the same lines, so the conflicts get larger.

In most teams, a branch does not go into the shared branch with a merge on a laptop. A person reads it first, in a pull request. The lesson [Pull requests and code review](#d23) shows this."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Lose two commits with one push", 5,
    ["Open the folder `labs/gift-cards` in the terminal. Run the first two lines of the box: they make the team, and you are Tom.",
     "Run `git push`, and read the word in the brackets.",
     "Do the mistake one time: run `git push --force`. This is safe here, because the shared repository is only a folder on your disk.",
     "Run the last two lines. They run the tests, and list the files of the shared branch."],
    "First `(fetch first)`, then `+ df68047...4086691` and `(forced update)`. The tests are green, but it is `Ran 2 tests`. The list has no `test_one_payment.py`.",
    "bash make-team.sh ~/gift-cards-team monday\ncd ~/gift-cards-team/tom\ngit push\ngit push --force\npython3 -m unittest\ngit ls-tree --name-only origin/gift-cards")
T1 = step("Get the commits back from the laptop of Nina", 4,
    ["Run the first two lines of the box. You are Nina now, and you look for your two commits.",
     "Run the next two lines. They make the branch `one-payment` and push it.",
     "Run the last three lines. You are Tom again: you fetch, and you read the news."],
    "The first list has `df68047` and `ca5e1be`. The push says `[new branch]`. The last command shows the same two commits, and your files did not change.",
    "cd ~/gift-cards-team/nina\ngit log --oneline -3\ngit switch -c one-payment\ngit push -u origin one-payment\ncd ../tom\ngit fetch\ngit log --oneline HEAD..origin/one-payment")
T2 = step("Predict the conflict", 3,
    ["Run the first line of the box. It shows the number of the merge base.",
     "Run the next two lines. For each side, they list the files that changed after the base.",
     "Guess before you merge: which file can have a conflict, and which one goes in with no question?"],
    "The base begins with `0790545`. Tom changed `giftcard.py` and `test_giftcard.py`. Nina changed `giftcard.py` and `test_one_payment.py`. Only `giftcard.py` is on both lists.",
    "git merge-base HEAD origin/one-payment\ngit diff --name-only 0790545 HEAD\ngit diff --name-only 0790545 origin/one-payment")
T3 = step("Solve the conflict and push", 8,
    ["Run the first two lines of the box. Git stops, and `git diff --check` lists the marks.",
     "Open `giftcard.py` in your editor. Write the one correct line, and remove all marks. The part above has the result.",
     "Run `git diff --check` and the tests again.",
     "When you see three good tests, run the last three lines."],
    "Before your change, the check lists three `leftover conflict marker` lines. After it, the check is silent and the tests say `Ran 3 tests` and `OK`. The push has no plus sign and no `forced update`.",
    "git merge origin/one-payment\ngit diff --check\ngit diff --check\npython3 -m unittest\ngit add giftcard.py\ngit commit -m \"Merge the rule of Nina\"\ngit push")
T4 = step("Make three commits into one", 6,
    ["Open `labs/gift-cards` again, and run the first two lines of the box. They make a second team, one day later. You are Tom, on the branch `card-message`.",
     "Run the next three lines. You fetch, read the news, and write your commits again on top.",
     "Run the line with `rebase -i`. The part with `sed` makes the change in the list for you: `fixup` in the second and the third line.",
     "Run the last three lines, and read why Git refuses the push."],
    "The log has one commit of Tom, `Show what is on a card`, on top of `5d19bd3`. Its number is different from ours, because the time is a part of a commit. The tests are good. The push says `(non-fast-forward)`.",
    "bash make-team.sh ~/gift-cards-tuesday tuesday\ncd ~/gift-cards-tuesday/tom\ngit fetch\ngit log --oneline HEAD..origin/gift-cards\ngit rebase origin/gift-cards\ngit -c sequence.editor=\"sed -i.bak '2,3s/^pick/fixup/'\" rebase -i origin/gift-cards\ngit log --oneline -3\npython3 -m unittest\ngit push")
T5 = step("Let the lease stop you", 5,
    ["Stay in the folder of the last box. Run the first line: Nina pushes her test to your branch.",
     "Run the second line. The lease stops your push.",
     "Run the next two lines, and find the commit that is not yours.",
     "Run the last three lines. They copy her test, run all tests, and push again."],
    "First `(stale info)`. The log has four commits, and `09afce4 Test the empty card` is the one of Nina. Then `Ran 4 tests` and `OK`, and the last push says `(forced update)`.",
    "git -C ../nina push\ngit push --force-with-lease\ngit fetch\ngit log --oneline HEAD..origin/card-message\ngit cherry-pick 09afce4\npython3 -m unittest\ngit push --force-with-lease")
T6 = step("Protect a shared branch", 4,
    ["Open `labs/gift-cards` again, and run the first two lines of the box. They make a third team.",
     "Run the next line. It sets the protection in the shared repository.",
     "Run `git push --force`, and compare it with your first box.",
     "Run the last line. The two commits of Nina are still on the shared branch."],
    "The push ends with `[remote rejected]`. The last command shows `df68047` at the top.",
    "bash make-team.sh ~/gift-cards-protected monday\ncd ~/gift-cards-protected/tom\ngit -C ../origin.git config receive.denyNonFastForwards true\ngit push --force\ngit -C ../origin.git log --oneline gift-cards")

FILM = "The film and the lesson diagram show this picture already. The part adds tables and exceptions."
TOM = {"dir": "tom", "branch": "gift-cards"}
CARD = {"dir": "tom", "branch": "card-message"}
SECTIONS = [
    {"h": "The green tests", "steps": [1, 2], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM, "terminal": TOM,
     "q": "Why did a push with no error take two days of work away?",
     "next": "Where are the two commits now, and how do they come back?",
     "refs": [{"title": "git push: the lines of the answer, and force", "url": DOC + "git-push", "kind": "docs"}]},
    {"h": "Talk with the shared copy", "steps": [3, 8], "still": "8.96", "body": S1, "try": T1, "no_figure": FILM, "terminal": TOM,
     "q": "Where are the two commits now, and how do they come back?",
     "next": "Tom has the commits of Nina on his laptop. How do the two lines become one?",
     "refs": [{"title": "Pro Git: remote branches", "url": BOOK + "Git-Branching-Remote-Branches", "kind": "read"},
              {"title": "git fetch", "url": DOC + "git-fetch", "kind": "docs"}]},
    {"h": "Join two branches", "steps": [9, 9], "still": "9.96", "body": S2, "try": T2, "no_figure": "Four cases with one answer each are a table.", "terminal": TOM,
     "q": "How do the two lines become one?",
     "next": "Tom and Nina changed the same line. Who decides?",
     "refs": [{"title": "Pro Git: basic branching and merging", "url": BOOK + "Git-Branching-Basic-Branching-and-Merging", "kind": "read"},
              {"title": "git merge", "url": DOC + "git-merge", "kind": "docs"}]},
    {"h": "A conflict", "steps": [10, 12], "still": "11.96", "body": S3, "try": T3, "no_figure": FILM, "terminal": TOM,
     "q": "Tom and Nina changed the same line. Who decides?",
     "next": "The shared branch is good again. How do you clean your own commits before others read them?",
     "refs": [{"title": "git merge: how to solve conflicts", "url": DOC + "git-merge#_how_to_resolve_conflicts", "kind": "docs"}]},
    {"h": "Clean your own branch", "steps": [13, 16], "still": "15.96", "body": S4, "figure": JOIN, "try": T4, "terminal": CARD,
     "q": "How do you clean your own commits before others read them?",
     "next": "Git refuses the clean branch. How do you replace the old commits, and nothing else?",
     "refs": [{"title": "Pro Git: rebasing", "url": BOOK + "Git-Branching-Rebasing", "kind": "read"},
              {"title": "git rebase", "url": DOC + "git-rebase", "kind": "docs"}]},
    {"h": "Push with a lease", "steps": [17, 21], "still": "18.96", "body": S5, "try": T5, "no_figure": FILM, "terminal": CARD,
     "q": "How do you replace the old commits, and nothing else?",
     "next": "Which of these ways do you need for your own project?",
     "refs": [{"title": "git push: force-with-lease and its limit", "url": DOC + "git-push", "kind": "docs"},
              {"title": "git cherry-pick", "url": DOC + "git-cherry-pick", "kind": "docs"}]},
    {"h": "When, dos and don’ts", "steps": [22, 24], "still": "23.96", "body": S6, "try": T6, "no_figure": "Five cases with one answer each are a table.", "terminal": TOM,
     "q": "Which of these ways do you need for your own project?",
     "next": "Tom pushes to a server that has a name, for example github.com. How does his laptop find it? The lesson [Names, addresses and ports](#d10) shows it.",
     "refs": [{"title": "GitHub: protected branches", "url": PROTECT, "kind": "docs"}]},
]

L = {
    "id": "d09", "format": 2, "title": "Branches and a safe push", "minutes": 85, "film": "d09-concept", "terminal": TOM,
    "lead": "Git refuses the push of Tom, so he pushes with force. Two days of work of his colleague Nina leave the shared branch, and her test leaves with them. All is green, and customers pay two times with one card.",
    "goal": "By the end, you can join two branches, solve a conflict, and clean a branch of your own. You can also push it again and prove that no commit of another person is lost.",
    "before": [
        {"id": "d08", "idea": "A commit is one full state of the project with a number. A branch is a name that points at a commit."},
        {"id": "d08", "idea": "The reflog lists the places where a name was, so you can find a commit that lost its name."},
        {"id": "d03", "idea": "You go from folder to folder in the terminal with `cd`, and `..` is the folder above."}],
    "warmup": {
        "q": "Git refuses your push with `(fetch first)`. You type `git push --force`. What does Git do with the commits of your colleague on this branch?",
        "options": ["It joins them with your commits", "It asks you which ones to keep", "It takes them away from the branch, and reports no error", "It refuses the push again"],
        "answer": 2,
        "why": "In our run, Git answered with one line: `+ df68047...4086691 gift-cards -> gift-cards (forced update)`. The two commits of Nina were not on the shared branch any more. The part \"The green tests\" has this run."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the shared branch with a travel plan on a kitchen wall. Two people change their own copies at home. A merge is one new plan with both changes, and a push with force is a copy that hangs over the plan on the wall. This picture stops at one place: two people talk about the line that both changed. Git only stops and shows both lines, and a person decides.",
    "in_your_world": "You meet this at each `git push` in a team. GitHub shows the button \"Update branch\" on a pull request when your branch is behind. Your editor shows two small numbers beside the name of the branch: the commits to get, and the commits to send. If an answer on the web says \"use force\", read the line of the refusal first.",
    "mistake": "The usual mistake is to solve a conflict with one side: you keep your own line, the marks are away, and Git is satisfied. In our case, the rule of Nina is lost again, this time with a normal push. Read what the other line wants to do, and run the tests. Her test, `test_one_payment.py`, fails when her rule is missing.",
    "compare": {
        "title": "Three ways to push after a rebase",
        "head": ["Question", "`git push`", "`--force`", "`--force-with-lease`"],
        "rows": [["What does it check?", "Your line has the last commit of origin", "Nothing", "Origin is as you saw it last"],
                 ["Your old commits", "Refused", "Replaced", "Replaced"],
                 ["A new commit of Nina", "Refused", "Away from the branch", "Refused: `(stale info)`"],
                 ["A new commit, fetched but not read", "Refused", "Away from the branch", "Away from the branch"]],
        "note": "The last row is the limit of the lease. Read the news directly before the push."},
    "worked": {
        "title": "Be origin for one minute",
        "steps": [
            {"say": "You are the shared repository. The last commit of your branch `gift-cards` is `df68047`."},
            {"say": "Tom sends a normal push with `4086691`. You go back from this commit: `4086691`, `0790545`, `cf60dbb`. You do not find `df68047`, so you refuse."},
            {"say": "Tom sends the same commit with force. You do not look for `df68047`. You move the name.",
             "code": "+ df68047...4086691 gift-cards -> gift-cards (forced update)", "lang": "text"},
            {"say": "On Tuesday, your last commit is `4086691`. Tom sends a normal push with `1946066`, a commit with two parents. The first parent is `4086691`, so you take it.",
             "code": "4086691..1946066  gift-cards -> gift-cards", "lang": "text"},
            {"say": "On the branch `card-message`, your last commit is `09afce4`. Tom sends a lease, and the lease says: replace only `c361b1e`. The two numbers are different, so the push stops.",
             "code": "! [rejected]        card-message -> card-message (stale info)", "lang": "text"}]},
    "lab": {
        "title": "Lose a commit with a lease, and find it again", "minutes": 15,
        "files": ["labs/gift-cards/make-team.sh"],
        "run": "bash make-team.sh ~/lease-lab tuesday",
        "steps": ["Open `labs/gift-cards`, and run the command above. Go to `~/lease-lab/tom`.",
                  "Run `git -C ../nina push`, and then `git fetch --quiet`. This fetch plays an editor that fetches in the background.",
                  "Make your three commits into one, with the `rebase -i` line of the part \"Clean your own branch\". Then run `git push --force-with-lease`.",
                  "Run `git ls-tree --name-only origin/card-message`. Write the name of the missing file, and get its commit back. Do not use the folder of Nina: your own laptop knows the number.",
                  "Run the tests, and push. Decide first: do you need force for this push?"],
        "hints": ["`git reflog origin/card-message` lists each place where your note was. The line with `fetch` has the number that you need.",
                  "`git cherry-pick` copies a commit onto your branch. After it, your line has the last commit of origin and one more commit, so a normal `git push` is enough."],
        "done_when": "The tests say `Ran 4 tests` and `OK`, a normal push worked, and `git ls-tree --name-only origin/card-message` lists `test_message.py`."},
    "drill": {
        "title": "Write the safe way from memory", "minutes": 4,
        "prompt": "Close this page. Git refused your push to a shared branch with `(fetch first)`. Write the commands from there to a normal push: get the news, read it, join it, test, push. In this drill, the merge has no conflict. Then compare your lines with the answer.",
        "answer": {"lang": "bash", "src": "git fetch\ngit log --oneline HEAD..@{u}\ngit merge\npython3 -m unittest\ngit push"}},
    "recap": ["A normal push refuses to remove a commit from the shared branch. A push with force asks no question.",
              "`origin/gift-cards` is a note of your last fetch, and it can be old.",
              "A merge compares each side with the last common commit. The same line with two changes is a conflict, and a person decides.",
              "Git compares text, so run the tests after each merge.",
              "A rebase writes new commits with new numbers. Use it only for commits that nobody else uses.",
              "A push with a lease stops when the branch moved after your last fetch. Fetch and read directly before it."],
    "quiz": [
        {"q": "Your tests were `Ran 48 tests` on Friday and are `Ran 45 tests` on Monday, all good. What do you look at first?",
         "options": ["The speed of the computer", "The last pushes to the branch, and what they removed", "The version of Python", "Nothing, because all tests are good"],
         "answer": 1, "why": "Tests that are away cannot fail. Look for a `(forced update)` in the last fetch, or for a merge that dropped files."},
        {"q": "`git status` says that your branch is up to date with `origin/gift-cards`. A colleague pushed ten minutes ago. Why does Git not show it?",
         "options": ["The colleague used a lease", "Your branch has a conflict", "The push needs one hour to arrive", "Git compares with your last fetch, and that is older"],
         "answer": 3, "why": "`git status` does not ask origin. It reads the note `origin/gift-cards` on your laptop. Type `git fetch`, and then look again."},
        {"q": "In a merge, only Nina changed `test_one_payment.py` after the merge base. What does Git do with this file?",
         "options": ["It takes the version of Nina, with no question", "It stops with a conflict", "It keeps the version of the base", "It leaves the file out"],
         "answer": 0, "why": "Only one side changed it, so the decision is clear. A conflict needs two different changes at the same place."},
        {"q": "You did a `git reset --hard` on your own branch, and a commit is not in `git log` any more. You did not push it. Where do you look?", "from": "d08",
         "options": ["In `git log origin/main`", "In the bin of the computer", "In `git reflog`", "In `git status`"],
         "answer": 2, "why": "The reflog lists each place where your branch was. The commit is still on the disk, and the reflog has its number."},
        {"q": "You made a rebase on your own branch. The lease stops the push with `(stale info)`. What is the correct next step?",
         "options": ["Fetch, and read the new commits", "Push with `--force`, because the branch is yours", "Fetch, and push with the lease directly after it", "Make the rebase again"],
         "answer": 0, "why": "Another person pushed to your branch. With `--force`, this commit is gone. A fetch that you do not read has the same result, because the lease is then satisfied."}],
    "terms": [
        {"term": "Branch", "plain": "A line of work. In Git, it is a name that points at one commit."},
        {"term": "Remote", "plain": "A copy of the repository in another place. The usual name of the shared one is origin."},
        {"term": "Fetch", "plain": "Get the new commits from the remote. Your own branches and files do not change."},
        {"term": "Merge", "plain": "Join two branches. Git compares each side with their last common commit, the merge base."},
        {"term": "Conflict", "plain": "Both sides changed the same place in different ways, so Git stops and a person decides."},
        {"term": "Fast-forward", "plain": "A merge that only moves the name of the branch forward, and makes no commit."},
        {"term": "Rebase", "plain": "Write your commits again on top of a different commit. They get new numbers."},
        {"term": "Lease", "plain": "The condition of a push with force: only if the branch at origin is as your last fetch saw it."}],
    "commands": [
        {"cmd": "git fetch", "what": "Get the news from origin, and change nothing of yours."},
        {"cmd": "git log --oneline HEAD..@{u}", "what": "Read the commits that origin has and you do not have."},
        {"cmd": "git switch -c card-message", "what": "Make a branch and go to it."},
        {"cmd": "git push -u origin card-message", "what": "Push a new branch the first time, and connect the two names."},
        {"cmd": "git merge origin/gift-cards", "what": "Join the news with your branch."},
        {"cmd": "git merge --abort", "what": "Go back to the state before the merge."},
        {"cmd": "git rebase -i origin/gift-cards", "what": "Write your own commits again, with a list that you can change."},
        {"cmd": "git push --force-with-lease", "what": "Replace your old commits, only if the branch is as you saw it last."}],
    "explain_back": {
        "prompt": "A colleague says: \"Git did not accept my push, so I used force, and now it works.\" Explain what the refusal said, and what you check now.",
        "answer": "The refusal said that the branch at origin has a commit that is not in your line. The force moved the branch to your state, so this commit is gone from it. I look at the line of the push: the number at the left is the old last commit. If you do not have it, I ask the person who pushed it. This person makes a new branch from the commits, and we merge it."},
    "interview": [
        {"q": "What is the difference between a merge and a rebase?",
         "a": "Both bring two lines of work together. A merge keeps all commits and adds one with two parents. A rebase writes my commits again on top of the other branch, so they get new numbers and the history is one line. I use a rebase only for commits that nobody else uses, because the others still have the old ones."},
        {"q": "Why does Git refuse a push, and what do you do?",
         "a": "The last commit of the remote branch is not a part of my history, so the push removes something. I fetch, read the new commits, merge or rebase, run the tests, and push normally."},
        {"q": "When is a push with force correct?",
         "a": "When I replaced commits on my own branch, for example after a rebase. I use `--force-with-lease`, and I fetch and read before it, because the lease compares only with my last fetch. On a shared branch I never use it, and a branch protection must refuse it."},
        {"q": "How does Git know that there is a conflict?",
         "a": "It finds the merge base, the last common commit, and compares each side with it. A place that only one side changed goes in directly. If both sides changed the same place in different ways, Git writes both texts into the file and waits for a person."}],
    "deeper": {"minutes": 5, "body": """What does the shared repository do with commits that have no name? In our run, they were still there after the push with force:

```text
$ git -C ../origin.git branch --contains df68047
$ git -C ../origin.git cat-file -t df68047
commit
```

The first command prints nothing: no branch has the commit. The second one finds the commit all the same. So a person who can open the shared repository can give it a name again:

```text
$ git -C ../origin.git branch rescued df68047
$ git fetch
From ../origin
 * [new branch]      rescued    -> origin/rescued
```

The number `df68047` stands in the answer to the push with force. This way needs no laptop of Nina, but it has two limits:

- Git removes commits with no name when it cleans the repository. The normal limit is two weeks, as the documentation of `git gc` says.
- At a service such as GitHub, you cannot open the repository like a folder. We did not test this way there.

So the first place to look is the laptop of the person who made the commits."""},
    "sources": [
        {"title": "git push: force-with-lease, and the note on safety", "url": DOC + "git-push"},
        {"title": "git merge: conflicts and their marks", "url": DOC + "git-merge"},
        {"title": "Pro Git: rebasing, and when not to do it", "url": BOOK + "Git-Branching-Rebasing"},
        {"title": "GitHub: protected branches", "url": PROTECT},
        {"title": "git gc: when commits with no name go away", "url": DOC + "git-gc"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d09.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d09.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (3, 4, 6): L["sections"][n - 1]["try"]["code"]["in"] = "tom"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
