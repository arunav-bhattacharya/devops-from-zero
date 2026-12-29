"""Lesson d23, "Pull requests and code review", one part for each chapter of the film. Run: python3 redo/brief/gen/d23.py

Each output of git and Python comes from a run on the test Mac (macOS 27, Git 2.56.0, Python 3.15). The scripts and the logs:
redo/brief/runs/d23/ (film, boxes, extra). The commands of gh and the rule on main ran on GitHub: redo/brief/runs/d23/github/. The words of a review of a second person come from the documentation: docs/stories/notes/d23.md.
The film: videos/story/d23. The files of the reader: labs/discount.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d23_fig import SQUASH
GIT = "https://git-scm.com/docs/"
PR = "https://docs.github.com/en/pull-requests/"
REPO = "https://docs.github.com/en/repositories/"
CREATE = PR + "how-tos/create-pull-requests/creating-a-pull-request"
REVIEW = PR + "how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request"
FEED = PR + "how-tos/review-pull-requests/incorporating-feedback-in-your-pull-request"
MERGE = PR + "how-tos/merge-and-close-pull-requests/merging-a-pull-request"
KINDS = PR + "reference/pull-request-merges"
DIFF = PR + "reference/branches"
OWNERS = REPO + "managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners"
RULES = REPO + "configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets"
EVENTS = "https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows"
FOWLER = "https://martinfowler.com/bliki/ContinuousDelivery.html"
SEMVER = "https://semver.org/"
SMALL = "https://google.github.io/eng-practices/review/developer/small-cls.html"
COMMENTS = "https://google.github.io/eng-practices/review/reviewer/comments.html"

PRICES = (ROOT.parent / "labs/discount/shop/prices.py").read_text().rstrip()
TEST = (ROOT.parent / "labs/discount/shop/test_prices.py").read_text().rstrip()

S0 = """Read each test with one question: where does the right answer come from? If it comes from the code, the test cannot find a wrong number.

This is the complete price file of the shop. Line 4 is the change of Olivia:

```python prices.py:4
""" + PRICES + """
```

And this is its test. Line 7 calculates the right answer with the same `DISCOUNT`:

```python test_prices.py:7
""" + TEST + """
```

We ran the test with three values:

| Line in `prices.py` | The test says | A book of 20 euros costs |
|---|---|---|
| `DISCOUNT = 0` | `OK` | 20.00 euros |
| `DISCOUNT = 0.5` | `OK` | 10.00 euros |
| `DISCOUNT = 0.05` | `OK` | 19.00 euros |

So this test checks the formula, but not the value. Only the third line is five percent.

On a shared branch, undo a change with `git revert`. It adds a commit, so the copies of your colleagues stay correct. The lesson [How Git keeps your work](#d08) compares `revert` and `reset`."""

S1 = """Make a branch, push it, and open the pull request (short: PR). You can open it in the terminal or on the page.

| Step | Terminal | Page of GitHub |
|---|---|---|
| Open the pull request | `gh pr create --fill` | "Compare & pull request" in the yellow banner, then "Create pull request" |
| Open it, but not ready | `gh pr create --draft --fill` | "Create Draft Pull Request" in the menu of the button |
| Say that it is ready | `gh pr ready` | "Ready for review" |
| Ask a person | `gh pr edit --add-reviewer NAME` | "Reviewers" at the right side |
| Read the change | `gh pr diff` | The tab "Files changed" |

`gh` needs an account at GitHub, and one time the command `gh auth login`. In this lesson, you need neither of them: a folder on your disk plays GitHub.

This is the answer on GitHub. The name of the repository and the number are examples:

```text
$ gh pr create --fill
Creating pull request for five-percent-off into main in bookshop/shop

https://github.com/bookshop/shop/pull/12
```

With one commit, `--fill` takes the title and the text from this commit. So write the reason into the commit, or use `--title` and `--body`. A good text answers three questions:

```md
5 percent off

Why:   the shop gives 5 percent off on all books, from Friday on.
What:  one line in prices.py.
Tried: a book of 20 euros costs 19 euros.
```

With the last line, Olivia finds the mistake before Tom: her shop says 10 euros.

The page shows the diff with three dots, `main...five-percent-off`. The number of dots is important:

| Command | It compares the branch with | What you see |
|---|---|---|
| `git diff main...five-percent-off` | the last common commit | only the change of the branch |
| `git diff main..five-percent-off` | main as it is now | also the new work of others, backwards |

The lesson [Branches and a safe push](#d09) explains the common commit, and how you join a branch that is behind."""

S2 = """As a reviewer, read in this order: the title, the tests, the code. Then you know what the change must do before you see how it does it.

On the page of GitHub, a review has these steps:

1. Open the tab "Files changed", and click the blue icon beside a line.
2. Write your comment, and click "Start a review". Only you see it now.
3. Tick "Viewed" at each file that you read.
4. Click "Review changes", and choose one of the three answers.
5. Click "Submit review".

| Answer | When you take it |
|---|---|
| "Comment" | You have a question or an idea, and you do not decide |
| "Approve" | You read it, and it can go into main |
| "Request changes" | Something must change before it goes in |

"Request changes" stops the merge only if a rule asks for reviews. Without a rule, it is a message.

The same fault, in three comments:

| Comment | What the author can do with it |
|---|---|
| "This is wrong." | Nothing. Which part, and why? |
| "Please use 0.05." | Repair it, but the reason is not there |
| "The title says 5 percent. Is 0.5 not 50 percent?" | See the fault, and check the reason |

Put `Nit:` in front of a small thing, for example a name. Then the author knows that the merge does not wait for it.

You can also write the new line for the author. In the comment, click the "Suggestion" icon, and write `DISCOUNT = 0.05` into the block.

The author clicks "Commit suggestion", and GitHub makes the commit on the branch. This is good for one line. For the test, Olivia needs her editor:

```python test_prices.py:11
    def test_book_of_20_euros(self):
        self.assertEqual(prices.to_pay(20), 19)
```

The number 19 does not come from `prices.py`. So with the line 0.5, this test is red:

```text
AssertionError: 10.0 != 19
```"""

S3 = """Add the file `.github/CODEOWNERS` as soon as two teams share one repository. Put the general line first and the special lines below it.

```text CODEOWNERS:4
# All files: the team of the shop
*             @bookshop/shop
# The prices: who knows them
/prices.py    @bookshop/prices
# This file: only the lead
/.github/     @bookshop/lead
```

The names are examples. An owner is a person (`@name`) or a team (`@organization/team`).

| Changed file | Which lines fit | Who gets the request |
|---|---|---|
| `cart.py` | line 2 | `@bookshop/shop` |
| `prices.py` | lines 2 and 4 | `@bookshop/prices` |
| `.github/CODEOWNERS` | lines 2 and 6 | `@bookshop/lead` |

The last line that fits wins. Five more rules of GitHub explain most surprises:

- An owner needs the right to write in the repository. If not, GitHub does not ask this owner.
- GitHub reads the file on the branch that the change goes into. A pull request cannot choose its own reviewers.
- A draft asks no owner until it is ready.
- A line with an error is skipped. GitHub marks it when you open the file on the page.
- The file only asks for a review. The merge waits for an owner only if a rule says "Require review from Code Owners".

With two owners on one line, the approval of one of them is enough."""

S4 = """Set a rule on main, and choose one way to merge for the full team. For small pull requests, squash is a good choice.

A rule for a branch is a part of a ruleset, in the settings of the repository. These four are a good start:

| Rule at GitHub | What it stops |
|---|---|
| "Require a pull request before merging" | The push of Friday |
| "Required approvals", with the number 1 | A merge that no second person saw |
| "Require status checks to pass before merging" | A merge with a red check |
| "Dismiss stale pull request approvals when new commits are pushed" | An approval for lines that came later |

In a public repository, you can set these rules with no paid plan. A private repository needs one, for example GitHub Pro or GitHub Team. The same is true for the file `CODEOWNERS`.

With the first rule, `git push` on main stops like this. Lines are left out:

```text
remote: - Changes must be made through a pull request.
 ! [remote rejected] main -> main (push declined due to ...)
```

The reason at the end is `repository rule violations`.

The lesson [A CI pipeline that people wait for](#d25) sets such a rule.

On the page, click the menu beside the merge button and choose "Squash and merge". Then click "Confirm squash and merge". In the terminal, it is one command (some lines are left out):

```bash
$ gh pr merge --squash --delete-branch
✓ Squashed and merged pull request bookshop/shop#12 (5 percent off)
✓ Deleted local branch five-percent-off and switched to branch main
✓ Deleted remote branch five-percent-off
```

It also gets the new main to your laptop. Without `--delete-branch`, you stay on your branch, and you get main yourself.

On your disk, `git merge --squash` does the same job. We ran it, and main has one line for the full change:

```text
$ git log --oneline main
d7ac17f 5 percent off (#12)
139dbb2 Revert "5 percent off"
eda6352 5 percent off
d223b05 Start the prices
```

The `(#12)` is the number of the pull request. After a year, it takes you from this line to the page with the question of Tom."""

S5 = """Ask one question to find the correct word: who sends the change to the customer?

| | What it means | Who sends it live |
|---|---|---|
| Continuous integration (CI) | Each small change goes into main soon, and a machine tests it | Nobody yet |
| Continuous delivery | Main is always ready to go live | A person, at a time of their choice |
| Continuous deployment | Each change that passes goes live | The machine, at once |

The short form CD has two meanings. So ask your team which one it uses.

The Friday of Olivia in the three ways:

| The team has | What the line 0.5 does |
|---|---|
| Only CI | It is on main, and it waits for the next release |
| Continuous delivery | It waits for the person who clicks. This person can still see it |
| Continuous deployment | It goes live with no more wait for a person |

No way is better in each case. With continuous deployment, a repair also goes live with no wait. On Monday, this helped Olivia.

What makes a change small? Google gives its developers two numbers: 100 lines is usually a good size, and 1,000 lines is usually too large. A small change is also easy to undo: one commit, one `git revert`."""

S6 = """Give a version to each state that customers get. The three numbers say how much they must care.

The usual rule is semantic versioning, `MAJOR.MINOR.PATCH`:

| Change in the shop | From 1.4.0 to | Which part |
|---|---|---|
| The discount is repaired | 1.4.1 | PATCH: a repair |
| A cart for more books comes in | 1.5.0 | MINOR: new, and all old things work |
| `to_pay` gets a new name, and other programs call it | 2.0.0 | MAJOR: something old stops |

When a number goes up, the numbers at its right begin with 0 again.

In Git, a version is a tag. By habit, its name has a `v` in front: the tag `v1.4.1` is the version 1.4.1.

| | Branch | Tag |
|---|---|---|
| Points at | The last commit of a line | One fixed commit |
| Moves with a new commit | Yes | No |
| `git push` sends it | Yes, the branch where you are | No. Use `git push origin v1.4.1` |

Use `-a`, because then the tag also has a date, a name and a message.

Never move a tag that other people have. A computer that has `v1.4.1` does not get the new place with a normal fetch, so two states have one name. Make `v1.4.2`.

Put the tag on main, after the merge. Then the version has exactly what the check and the reviewer saw."""

S7 = """Run the checks on main too, because a green pull request is only as new as its last check.

Two branches change different files, and each one is green. This is what we got after the second merge:

```text
$ python3 -m unittest
E..
ERROR: test_two_books (test_cart.Cart.test_two_books)
AttributeError: module 'prices' has no attribute 'to_pay'
Ran 3 tests in 0.000s
FAILED (errors=1)
```

(We show only the important lines.) Git compares text, and the two texts do not touch. Only a test of both together finds the fault.

The rule "Require branches to be up to date before merging" stops this. Then the second branch must take the new main first, and its check runs again. On GitHub, the second merge then stopped with `Required status check "tests" is expected.` The price: with many people, each merge sends the others back to the check.

How much of this lesson do you need?

| Your case | Use |
|---|---|
| Alone, no users | A branch and the checks |
| Alone, with users | A pull request, the checks, and you read your own diff |
| A team | All of it, with a rule on main and one approval |
| Many teams in one repository | Also CODEOWNERS |

If you work alone, set "Required approvals" to 0. GitHub does not let you approve your own pull request, so with the number 1 your approval never comes. `gh pr review --approve` answers: `Review Can not approve your own pull request`."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("See the wrong price behind a green test", 5,
    ["Open the folder `labs/discount` in the terminal. Run the first two lines of the box: they make the shop, and you are Olivia after her push.",
     "Run the next two lines. Compare the answer of the test with the price.",
     "Run the last three lines. They undo the change and show the price again."],
    "First `OK` and `costs 10.00 euros`. After the revert, `git push` shows `main -> main`, and the book costs 20.00 euros.",
    "bash make-shop.sh ~/bookshop friday\ncd ~/bookshop/olivia\npython3 -m unittest\npython3 prices.py 20\ngit revert --no-edit HEAD\ngit push\npython3 prices.py 20")
T1 = step("Put the line on a branch and read the diff", 5,
    ["Stay in the folder of the last box. Run the first line of the box.",
     "Open `prices.py` in your editor. Write `DISCOUNT = 0.5` again, and save.",
     "Run the next two lines. They make the commit and push the branch.",
     "Run the last two lines. The first one is the diff that a pull request shows."],
    "The push says `[new branch]`. The diff has one line with a minus and one with a plus. The last line shows `DISCOUNT = 0`: main did not change.",
    "git switch -c five-percent-off\ngit commit -am \"5 percent off\"\ngit push -u origin five-percent-off\ngit diff main...five-percent-off\ngit show main:prices.py | grep ^DISCOUNT")
T2 = step("Do the check, and then the review", 7,
    ["Open `labs/discount` again, and run the first two lines of the box. You are Tom now.",
     "Run the next five lines. This is the check: the branch and main together, only for a trial.",
     "Run the line with `diff`. Think of the title, 5 percent off, and then read the green line.",
     "Run the last two lines. They try the change with a real price.",
     "Write your comment on paper: the place, what you see, and one question."],
    "The check says `OK`. The diff has `+DISCOUNT = 0.5`, and the book costs 10.00 euros. Five percent off is 19.00 euros.",
    "bash make-shop.sh ~/bookshop-review review\ncd ~/bookshop-review/tom\ngit fetch\ngit switch --detach origin/main\ngit merge --no-ff --no-commit origin/five-percent-off\npython3 -m unittest\ngit merge --abort\ngit diff main...origin/five-percent-off\ngit switch five-percent-off\npython3 prices.py 20")
T3 = step("Find the people who know a file", 3,
    ["Stay in the folder of Tom. Run the first line: it counts the commits of each person for this file.",
     "Run the second line, and read who did what.",
     "Do the same in a project of your own, with a file that worries you."],
    "`3  Olivia` and `1  Tom`. Olivia has the most commits, but Tom wrote the file. So both names are a good start for the owners.",
    "git shortlog -sn HEAD -- prices.py\ngit log --format='%an: %s' -- prices.py")
T4 = step("Put two commits into one", 6,
    ["Go to the first shop with the first line of the box. You are Olivia, on the branch `five-percent-off`.",
     "Open `prices.py` in your editor, write `DISCOUNT = 0.05`, and save.",
     "Run the next three lines. The list shows the two commits of the branch.",
     "Run the next three lines. They do the job of \"Squash and merge\".",
     "Run the last three lines. They show main, push it, and show the price."],
    "The first list has two commits. Then main has one new commit, `5 percent off (#12)`, and the book costs 19.00 euros. Your commit numbers are different from ours, because the time is a part of a commit.",
    "cd ~/bookshop/olivia\ngit commit -am \"Use 0.05 for 5 percent\"\ngit push\ngit log --oneline main..five-percent-off\ngit switch main\ngit merge --squash five-percent-off\ngit commit -m \"5 percent off (#12)\"\ngit log --oneline\ngit push\npython3 prices.py 20")
T6 = step("Name the repair, and compare two versions", 4,
    ["Stay in `~/bookshop/olivia`, on main. Run the first line. It lists the versions with their messages.",
     "Run the next two lines. They make the tag and push it.",
     "Run the last two lines. They compare the two versions, and read the old price line."],
    "The push says `[new tag]`. The diff goes from `0.5` to `0.05`. The last line shows `DISCOUNT = 0.5`, the state of Friday.",
    "git tag -n\ngit tag -a v1.4.1 -m \"Repair the discount\"\ngit push origin v1.4.1\ngit diff v1.4.0 v1.4.1 -- prices.py\ngit show v1.4.0:prices.py | grep ^DISCOUNT")
T7 = step("Break main with two green branches", 6,
    ["Open `labs/discount` again, and run the first two lines of the box.",
     "Run the next four lines. They test each branch alone.",
     "Run the next three lines. They merge both, as two pull requests do it.",
     "Run the last two lines. The first one is red, and the second one finds the old name."],
    "Two times `OK`. The merges have no conflict. Then `FAILED (errors=1)`, and the search shows `cart.py:6`.",
    "bash make-shop.sh ~/bookshop-two two-branches\ncd ~/bookshop-two/olivia\ngit switch --detach origin/clear-name\npython3 -m unittest\ngit switch --detach origin/cart\npython3 -m unittest\ngit switch main\ngit merge --no-ff -m \"Give to_pay a clear name (#14)\" origin/clear-name\ngit merge --no-ff -m \"Add the cart (#15)\" origin/cart\npython3 -m unittest\ngit grep -nw to_pay")

FILM = "The film and the lesson diagram show this picture already. The part adds tables and commands."
MAIN = {"dir": "olivia", "branch": "main"}
OLIVIA = {"dir": "olivia", "branch": "five-percent-off"}
TOM = {"dir": "tom", "branch": "main"}
SECTIONS = [
    {"h": "One line on a Friday", "steps": [1, 4], "still": "3.96", "body": S0, "try": T0, "no_figure": FILM, "terminal": MAIN,
     "q": "Why did a wrong price stay green for a full weekend?",
     "next": "How does a change wait for a second person before it goes into main?",
     "refs": [{"title": "git revert", "url": GIT + "git-revert", "kind": "docs"}]},
    {"h": "A branch and a pull request", "steps": [5, 9], "still": "8.96", "body": S1, "try": T1, "no_figure": FILM, "terminal": OLIVIA,
     "q": "How does a change wait for a second person before it goes into main?",
     "next": "The page is open. What does the machine check, and what must a person see?",
     "refs": [{"title": "GitHub: create a pull request", "url": CREATE, "kind": "docs"},
              {"title": "GitHub: how the page compares two branches", "url": DIFF, "kind": "docs"}]},
    {"h": "What the checks see, and what a person sees", "steps": [10, 13], "still": "11.96", "body": S2, "try": T2, "no_figure": FILM, "terminal": TOM,
     "q": "What does the machine check, and what must a person see?",
     "next": "Tom was the right person this time. How does GitHub find the right person for each file?",
     "refs": [{"title": "GitHub: review a pull request", "url": REVIEW, "kind": "docs"},
              {"title": "GitHub: use the comments of a review", "url": FEED, "kind": "docs"},
              {"title": "Google: how to write review comments", "url": COMMENTS, "kind": "read"}]},
    {"h": "The right person for each file", "steps": [14, 14], "still": "14.96", "body": S3, "try": T3, "no_figure": "Three files with their lines and owners are a table.", "terminal": TOM,
     "q": "How does GitHub find the right person for each file?",
     "next": "The right person says yes. What occurs at the merge?",
     "refs": [{"title": "GitHub: about code owners", "url": OWNERS, "kind": "docs"}]},
    {"h": "Into main", "steps": [15, 16], "still": "16.96", "body": S4, "figure": SQUASH, "try": T4, "terminal": OLIVIA,
     "q": "What occurs at the merge?",
     "next": "The change is on main. Who sends it to the customers, and when?",
     "refs": [{"title": "GitHub: merge a pull request", "url": MERGE, "kind": "docs"},
              {"title": "GitHub: the rules for a branch", "url": RULES, "kind": "docs"}]},
    {"h": "CI, delivery, deployment", "steps": [17, 18], "still": "18.96", "body": S5, "no_figure": "Three words with the same two questions are a table.", "terminal": MAIN,
     "q": "Who sends a change to the customers, and when?",
     "next": "New states go live each day. How do you name one of them?",
     "refs": [{"title": "Martin Fowler: continuous delivery", "url": FOWLER, "kind": "read"},
              {"title": "Google: small changes", "url": SMALL, "kind": "read"}]},
    {"h": "A name for each version", "steps": [19, 20], "still": "20.96", "body": S6, "try": T6, "no_figure": FILM, "terminal": MAIN,
     "q": "How do you name one state of the shop?",
     "next": "Where does this way stop, and how much of it do you need?",
     "refs": [{"title": "Semantic versioning", "url": SEMVER, "kind": "docs"},
              {"title": "git tag", "url": GIT + "git-tag", "kind": "docs"}]},
    {"h": "Its limit, and when you need it", "steps": [21, 24], "still": "23.96", "body": S7, "try": T7, "no_figure": "Four cases with one answer each are a table.", "terminal": MAIN,
     "q": "Where does this way stop, and how much of it do you need?",
     "next": "In this lesson, you were the machine: you typed the test. The lesson [Your first GitHub Actions workflow](#d24) gives this work to GitHub.",
     "refs": [{"title": "GitHub: the rules for a branch", "url": RULES, "kind": "docs"}]},
]

L = {
    "id": "d23", "format": 2, "title": "Pull requests and code review", "minutes": 75, "film": "d23-concept", "terminal": MAIN,
    "lead": "Olivia sends one line directly to main, and 180 orders go out at half the price. Her test is green. A second person reads the title and the line, and finds the fault with one question.",
    "goal": "By the end, you can take a change from a branch to main through a pull request. You can also write a review that helps, name the owners of a file, and mark a version with a tag.",
    "before": [
        {"id": "d09", "idea": "A branch is a line of work with a name. `git switch -c` makes it, and `git push -u` sends it to the shared repository."},
        {"id": "d09", "idea": "Git compares two branches with their last common commit, and it compares text, not sense."},
        {"id": "d08", "idea": "`git revert` undoes a commit with a new commit, so the history stays."}],
    "warmup": {
        "q": "The code says `DISCOUNT = 0.5`, but the team wants 5 percent off. The test calculates its answer with the same `DISCOUNT`. What does the test say?",
        "options": ["It is red, because 0.5 is too large", "It is green", "It is yellow, as a warning", "It does not start"],
        "answer": 1,
        "why": "In our run, the test said `OK`, and a book of 20 euros cost 10 euros. The code and the test read the same line, so they always agree. The part \"One line on a Friday\" has this run."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares a pull request with the list that two pilots read before a flight. One pilot sets the switches, and the other one looks at each switch and answers. This picture stops at one place: the pilots sit side by side and look at the same time. A reviewer often reads later and alone, so the pull request must say why the change is there.",
    "in_your_world": "You meet pull requests in each team that uses GitHub. GitLab has the same thing with the name merge request. You also read them before you use a program of other people: the pull requests of an open project show why a line is there. If an AI tool writes a change for you, it comes to you as a diff, and you are the reviewer.",
    "mistake": "The usual mistake is an approval from politeness: the check is green, the author is good, so you click \"Approve\" after ten seconds. Then two people signed, and nobody looked. Say what you read, for example: \"I read prices.py and tried 20 euros, but not the test.\" The author then knows what is still open.",
    "compare": {
        "title": "Three ways to merge at GitHub",
        "head": ["Question", "Merge commit", "Squash", "Rebase"],
        "rows": [["What does main get?", "All commits, and one that joins them", "One new commit", "A copy of each commit"],
                 ["Does main show \"wip\" commits?", "Yes", "No", "Yes"],
                 ["How do you undo all of it?", "`git revert -m 1`", "`git revert`", "One revert for each commit"],
                 ["Good for", "A long branch with clean commits", "A small pull request", "Clean commits, one straight line"]],
        "note": "The words in the menu are \"Create a merge commit\", \"Squash and merge\" and \"Rebase and merge\"."},
    "worked": {
        "title": "Read one pull request as Tom",
        "steps": [
            {"say": "Start with the title, not with the code. The change must give 5 percent off. So you expect 19 euros for a book of 20 euros."},
            {"say": "Read the tests. The one test takes its answer from `prices.DISCOUNT`. So the green check says nothing about the value.",
             "code": "right = 20 * (1 - prices.DISCOUNT)", "lang": "python"},
            {"say": "Now read the diff. The formula in line 8 is `price * (1 - DISCOUNT)`. One minus 0.5 is one half.",
             "code": "-DISCOUNT = 0\n+DISCOUNT = 0.5", "lang": "diff"},
            {"say": "Your expected price and the price of the shop are different. Run `python3 prices.py 20`, because then the comment has a fact.",
             "code": "A book of 20.00 euros costs 10.00 euros.", "lang": "text"},
            {"say": "Write the comment at the line, and send the review with \"Request changes\". Ask for the test too, because the next reviewer can be tired.",
             "code": "The title says 5 percent. Is 0.5 not 50 percent?\nA book of 20 euros costs 10 euros here.\nPlease add a test with this price: 20 euros must become 19.", "lang": "md"}]},
    "lab": {
        "title": "Find the line, repair it, and release it", "minutes": 15,
        "files": ["labs/discount/make-shop.sh", "labs/discount/shop/prices.py"],
        "run": "bash make-shop.sh ~/discount-lab review",
        "steps": ["Open `labs/discount`, and run the command above. Go to `~/discount-lab/olivia`. You are on the branch `five-percent-off`.",
                  "Before you change the price line, add a test with a real price to `test_prices.py`. Run the tests: the new one must be red.",
                  "Repair the line in `prices.py`, and run the tests again. Commit, and push the branch.",
                  "Bring the branch into main as one commit, with the message `5 percent off (#12)`. Push main.",
                  "Mark this commit as the version 1.4.1, and push the tag."],
        "hints": ["The number in the test must not come from `prices.py`. Calculate it on paper: 5 percent of 20 euros is 1 euro.",
                  "`git merge --squash` changes your files, but it makes no commit. `git commit` is the second half."],
        "done_when": "`python3 -m unittest` says `Ran 2 tests` and `OK` on main. `git log --oneline` has four commits, `git describe` says `v1.4.1`, and a book of 20 euros costs 19.00 euros."},
    "drill": {
        "title": "Write the way into main from memory", "minutes": 4,
        "prompt": "Close this page. You changed `prices.py`, and you are on main with no commit. Write the commands to a merged pull request: branch, commit, push, open. Then the check is green and a second person approves: write the merge with one commit. Compare your lines with the answer.",
        "answer": {"lang": "bash", "src": "git switch -c five-percent-off\ngit commit -am \"5 percent off\"\ngit push -u origin five-percent-off\ngh pr create --fill\ngh pr merge --squash --delete-branch"}},
    "recap": ["A pull request is a page that asks to bring a branch into main. Nothing changes before the merge.",
              "A check knows only the tests. If a test takes its answer from the code, it cannot find a wrong value.",
              "A reviewer compares the title with the lines. A good comment stands at the line and asks a question.",
              "CODEOWNERS asks the right people for each file. A rule on main makes their answer necessary.",
              "With continuous delivery, a person sends the change live. With continuous deployment, nobody clicks.",
              "A tag is a name that stays at one commit, and you push it by its name."],
    "quiz": [
        {"q": "A pull request has the title \"Free shipping from 50 euros\". The line says `if total > 500:`. The check is green. What do you do as the reviewer?",
         "options": ["Approve it, because the check is green", "Change main yourself", "Write a question at this line, and choose \"Request changes\"", "Close the pull request"],
         "answer": 2, "why": "The title and the line do not agree. A question at the line gives the author the place and the reason."},
        {"q": "Your branch is behind main by two commits of other people. Which command shows only your own change?",
         "options": ["`git diff main...my-branch`", "`git diff main..my-branch`", "`git log main`", "`git status`"],
         "answer": 0, "why": "Three dots compare your branch with the last common commit. Two dots also show the work of the others, backwards."},
        {"q": "Git refuses your push to a branch with `(fetch first)`. What does this mean?", "from": "d09",
         "options": ["Your password is old", "The branch at origin has a commit that you do not have", "Your branch has a conflict", "The branch does not exist"],
         "answer": 1, "why": "A normal push does not remove commits of other people. Fetch, read the news, join it, and push again."},
        {"q": "Each change on main waits until Kate clicks \"Release\". What is this?",
         "options": ["Continuous deployment", "Only a code review", "A rule on main", "Continuous delivery"],
         "answer": 3, "why": "Main is ready at each moment, but a person decides. With continuous deployment, nobody clicks."},
        {"q": "The pull request changes `prices.py`. CODEOWNERS has first `*  @bookshop/shop` and below it `/prices.py  @bookshop/prices`. Whom does GitHub ask?",
         "options": ["Only the team shop", "Only the team prices", "Both teams", "Nobody, because two lines fit"],
         "answer": 1, "why": "The last line that fits wins. So the general line stands at the top, and the special ones stand below it."}],
    "terms": [
        {"term": "Pull request", "plain": "A page that asks to bring one branch into another one. People and checks look at it before the merge."},
        {"term": "Diff", "plain": "The list of the lines that a change removes and adds."},
        {"term": "Check", "plain": "A machine that tests a pull request and answers with a green tick or a red cross."},
        {"term": "Review", "plain": "A second person reads the change and answers: comment, approve, or request changes."},
        {"term": "CODEOWNERS", "plain": "A file that names the people for each part of the project. GitHub asks them for a review."},
        {"term": "Squash", "plain": "A way to merge: all commits of the branch become one commit on main."},
        {"term": "Continuous integration", "plain": "Short: CI. All people bring small changes into main often, and a machine tests each one."},
        {"term": "Tag", "plain": "A name for one commit, for example `v1.4.1`. A new commit does not move it, but its owner can. The lesson [Publish an image safely](#d27) shows why this matters."}],
    "commands": [
        {"cmd": "git switch -c five-percent-off", "what": "Make a branch and go to it."},
        {"cmd": "gh pr create --fill", "what": "Open a pull request, with the title from your commit."},
        {"cmd": "git diff main...five-percent-off", "what": "Show what the pull request changes."},
        {"cmd": "gh pr checks --watch", "what": "Follow the checks until they end."},
        {"cmd": "gh pr merge --squash --delete-branch", "what": "Merge as one commit, and remove the branch."},
        {"cmd": "git tag -a v1.4.1 -m \"Repair the discount\"", "what": "Give this commit a version."},
        {"cmd": "git push origin v1.4.1", "what": "Send this tag to the shared repository."}],
    "explain_back": {
        "prompt": "A colleague says: \"Our tests are green, so a review only costs time.\" Explain with the discount what a review finds.",
        "answer": "The test calculated its answer with the same line as the shop, so it was green with 0.5 and with 0.05. Tom read the title, 5 percent off, and then the line. One minus 0.5 is one half, so the two do not agree. A person knows what the change must do, and the test knew only the code. After the review, the team has a second test with a real price, and this test finds the fault from now on."},
    "interview": [
        {"q": "What makes a pull request easy to review?",
         "a": "It is small, and it does one thing. The title says what it must do, and the text says why and how I tried it. I read my own diff first and remove what does not belong there. Then the reviewer needs less than 15 minutes, and not an afternoon."},
        {"q": "What is the difference between continuous delivery and continuous deployment?",
         "a": "In both, each change on main is tested and ready to go live. With continuous delivery, a person decides when. With continuous deployment, it goes live with no person. Then the checks and the review are the last stop, so they must be good."},
        {"q": "Two pull requests were green, and main is red after both merges. How is this possible?",
         "a": "Each check tested one branch with the main of that time. Together, they do not fit: one gave a function a new name, and the other one calls the old name. Git sees no conflict, because the lines are different. I run the checks on main too, and a rule can say that a branch must be up to date before the merge."},
        {"q": "When do you squash, and when do you keep all commits?",
         "a": "I squash a small pull request, because main then has one line for each change, and one revert undoes it. I keep the commits when each one is clean and has a sense of its own, for example in a large change with several steps."}],
    "deeper": {"minutes": 4, "body": """What exactly does the check test? For an open pull request, GitHub makes a commit that joins your branch with main, only for a trial. It has a name of its own:

| Name at GitHub | What it is |
|---|---|
| `refs/pull/12/head` | The last commit of the branch |
| `refs/pull/12/merge` | The branch and main together |

The number 12 is the number of the pull request. A workflow for pull requests gets the second one as its normal state.

Three things follow from this:

- With a conflict, the joined commit is not possible. So a workflow for the event `pull_request` does not run.
- By default, such a workflow runs when the pull request opens, gets a new commit, or opens again. A new commit on main is not in this list.
- So a green tick can be older than main. The part "Its limit, and when you need it" shows what then goes wrong.

In your box "Do the check, and then the review", you made such a joined state by hand: `git merge --no-ff --no-commit`."""},
    "sources": [
        {"title": "GitHub: review a pull request", "url": REVIEW},
        {"title": "GitHub: about code owners", "url": OWNERS},
        {"title": "GitHub: the event pull_request, and the joined commit", "url": EVENTS},
        {"title": "GitHub: how a pull request is merged", "url": KINDS},
        {"title": "Semantic versioning", "url": SEMVER}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d23.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d23.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (2, 7): L["sections"][n - 1]["try"]["code"]["in"] = "olivia"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
