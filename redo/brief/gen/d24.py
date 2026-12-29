"""Lesson d24, "Your first GitHub Actions workflow", one part for each chapter of the film. Run: python3 redo/brief/gen/d24.py

Each output comes from a run on the test Mac (macOS 27, Git 2.56, Python 3.14.7, pytest 9.2.0, uv 0.13.15). The scripts and the logs:
redo/brief/runs/d24/ (film, extra, boxes). The film: videos/story/d24. The files of the reader: labs/first-workflow.
The runs on GitHub: redo/brief/runs/d24/github/. The text obeys ASD-STE100. The page has the work at the desk.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d24_fig import WAYFIG
LAB = ROOT.parent / "labs/first-workflow"
code = lambda name: (LAB / name).read_text().rstrip()
GH = "https://docs.github.com/en/actions/"
SYN = GH + "reference/workflows-and-actions/workflow-syntax"

S0 = """Run `git status --short` before each push, and read each line that begins with `??`. Git does not know these files, so no commit has them.

```text
$ git status --short
 M app.py
 M test_app.py
?? discount.py
```

These signs come most frequently:

| Sign | Meaning | Does `git commit -am` take it? |
|---|---|---|
| ` M` | A known file with a change | Yes |
| `A ` | A new file, and `git add` took it | Yes |
| ` D` | A known file that you removed | Yes |
| `??` | A file that Git does not know | No |

The answer of `git commit -am` has no warning. It says only `2 files changed`, and you must know that there were three.

One more case is harder to see. A file that a line in `.gitignore` names does not come into this list at all. Ask for these files with one more option:

```text
$ git status --short --ignored
!! discount.py
$ git check-ignore -v discount.py
.gitignore:4:discount.py	discount.py
```

The second command names the line in `.gitignore`. The lesson [How Git keeps your work](#d08) shows the way of a file into a commit."""

S1 = """Start your app in a fresh clone when you want to know what others get. A clone has the files of the commits, and nothing else. This is the clone of Victor (we made the path of the file shorter):

```text
$ ls ../clean
app.py
requirements-dev.txt
test_app.py
$ python ../clean/app.py
Traceback (most recent call last):
  File "clean/app.py", line 1, in <module>
    from discount import reduced
ModuleNotFoundError: No module named 'discount'
```

A clone on your own laptop is a good first test, but it is not a clean machine. These things of your laptop still help the app:

| What is on your laptop | Does a clone find it? | Does a runner of GitHub find it? |
|---|---|---|
| A file that you did not commit | No | No |
| A commit that you did not push | Yes, if you clone your own folder | No |
| A package that you installed by hand | Yes | No |
| A setting in your terminal, for example `API_KEY` | Yes | No |

We made the third case on the test Mac. The list `requirements-dev.txt` had no `pytest`. On the laptop, the tests were green. On a clean machine, the step stopped with `pytest: command not found` and the exit code 127."""

S2 = """Put the workflow into `.github/workflows/`, with the ending `.yml` or `.yaml`. GitHub reads the file from the commit that you push, so the workflow is a part of your code.

This is the complete file:

```yaml .github/workflows/ci.yml:2
""" + code("ci.yml") + """
```

The key `on` names the events. These four come most frequently:

| Event | It starts the workflow when |
|---|---|
| `push` | Somebody pushes a commit or a tag |
| `pull_request` | A pull request opens, or gets a new commit |
| `workflow_dispatch` | A person uses the button Run workflow |
| `schedule` | The clock comes to a time that you give |

You can write more than one: `on: [push, workflow_dispatch]`. The button comes only when the file is on the default branch, which is usually `main`.

Three faults of YAML hide in a first file:

- A tab at the start of a line. Use spaces.
- A version with no quotes. YAML reads `3.10` as the number 3.1.
- A command with a colon and a space in it, such as `run: echo "Result: ok"`. Write `run: |`, and put the command on the next line."""

S3 = """Give each step a `name`, and use one of two words in it: `run` for your own command, `uses` for an action.

| Part | In our file | What it is |
|---|---|---|
| Job | `test:` | A group of steps on one machine. Two jobs run at the same time on two machines |
| Runner | `runs-on:` | The machine. The label `ubuntu-latest` means Ubuntu 26.04 in December 2026 |
| Command | `run:` | Lines for the shell. The step stops at the first line that fails |
| Action | `uses:` | A finished step from another repository. `@v7` is its version |
| Input | `with:` | The values that the action reads, for example the version of Python |

`ubuntu-latest` moves to a newer Ubuntu from time to time. Write `ubuntu-26.04` when your app needs this version.

In a public repository, this runner has 4 processors and 16 GB of memory.

The action `checkout` gets only the one commit of the run, with no history. A step that reads old commits needs `fetch-depth: 0` under `with:`.

An action is a program of other people, and it runs beside your code. The two actions here come from GitHub itself. The owner of an action can move the name `v7` to a new commit. The lesson [Publish an image safely](#d27) shows how to fix an action by its commit id."""

S4 = """Look for the red cross in the list of commits, or watch the run in your terminal. On GitHub, each run stands under the tab Actions.

With a GitHub account, you can do this with your copy of the shop. The command `gh repo create` makes a public repository, which each person can read:

```text
$ gh repo create bookshop --public --source . --push
$ gh run watch
$ gh run view --log-failed
```

`gh run watch` asks which run you want, and it knows only runs that did not end yet. This small run needs less than 20 seconds. If you come too late, the answer is `found no in progress runs to watch`. Then use `gh run view`.

The list has more steps than your file. GitHub adds `Set up job`, `Post Get Python`, `Post Get the code` and `Complete job`.

GitHub reads one number from each step, the exit code. We got these numbers from `pytest` on the test Mac:

| Exit code | What happened |
|---|---|
| 0 | All tests passed |
| 1 | One test found a wrong price |
| 2 | The app did not load, so no test started |
| 5 | No test had the name that we gave |

GitHub writes the number at the end of a red step: `Process completed with exit code 2.`

The lesson [A script that tells the truth](#d15) shows how your own script gives an honest exit code."""

S5 = """Read a red log from the bottom. Look for the last line that begins with `E`, because `pytest` puts the cause there.

This is the end of the red step, with some lines left out. With `gh`, the name of the job and of the step stand in front of each line:

```text
test_app.py:1: in <module>
    from app import page
app.py:1: in <module>
    from discount import reduced
E   ModuleNotFoundError: No module named 'discount'
...
ERROR test_app.py
...
##[error]Process completed with exit code 2.
```

Five red logs come in almost each project. We saw the first four on GitHub, and the last one in the practice runner:

| The log says | The usual cause |
|---|---|
| `No module named 'discount'` | A file is not in the commit |
| `Could not open requirements file` | No `checkout` before this step, or a wrong path |
| `pytest: command not found`, exit code 127 | The tool is not in the list of packages |
| `The version '3.1' ... was not found` | `3.10` has no quotes in the workflow file |
| `AssertionError` and `1 failed` | The code or the test is wrong. This is the normal work of a test |

Do not start a red run again and hope. Do that only when the log shows a fault of the network."""

S6 = """Use a workflow when somebody else starts your code, or when you push again and again. For a small script of your own, a clone by hand is enough.

| Your case | Use |
|---|---|
| A script that only you use | A clone into an empty folder, from time to time |
| A project with tests and more than one person | A workflow with one job |
| Many people wait for the result | More jobs, so that a quick check answers first |

What does it cost? In a public repository, the standard runners of GitHub are free. In a private one, your plan includes an amount for each month. In December 2026, this is 12 dollars in the plan GitHub Free, and one minute of a standard Linux runner costs 0.006 dollars.

Two rules protect you:

- **Do not use your own computer as a runner for a public repository.** A stranger can send code to it with a pull request. The security guide of GitHub says the same.
- Do not write a password into the workflow file. Each person who reads the repository reads this file too.

Your workflow has one job now. The lesson [A CI pipeline that people wait for](#d25) adds a style check, a second Python version and a rule that stops a red merge."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Leave one file out", 6,
    ["Open the folder `labs/first-workflow` in the terminal. Run the first five lines: they make your copy of the shop and get `pytest`.",
     "Run the next three lines. The shop is now a Git repository with one commit.",
     "Run the next two lines. They copy the new page of Victor, and the tests are green.",
     "Run the last two lines, and read the answer of Git."],
    "`2 passed`, then `2 files changed`, and at the end one line: `?? discount.py`. Stay in this terminal for the next boxes.",
    "mkdir ~/first-ci && cp -R . ~/first-ci\ncd ~/first-ci/bookshop\nuv venv --python 3.14 ../tools\nsource ../tools/bin/activate\nuv pip install -r requirements-dev.txt\ngit init -b main\ngit add .\ngit commit -m \"The page of the shop\"\ncp ../change/*.py .\npytest\ngit commit -am \"Show the discount\"\ngit status --short")
T1 = step("Get what your colleague gets", 3,
    ["Run the first line of the box in the folder `bookshop`. It clones your repository into the empty folder `clean`.",
     "Run the next two lines, and compare the two lists.",
     "Run the last line. It starts the app in the clean folder."],
    "The folder `clean` has no `discount.py`. The app stops with `ModuleNotFoundError: No module named 'discount'`. Do not repair it now.",
    "git clone . ../clean\nls\nls ../clean\npython ../clean/app.py")
T2 = step("Write the workflow file", 6,
    ["Run the first line of the box.",
     "Open your editor, and write the file `.github/workflows/ci.yml` from this page. You can also copy it with the second line.",
     "Run the third line. It compares your file with the official form of a workflow.",
     "Run the last three lines. They put the file into a commit."],
    "The check says `ok -- validation done`. The last line shows only `?? discount.py`, because `git add .github` took the workflow.",
    "mkdir -p .github/workflows\ncp ../ci.yml .github/workflows/ci.yml\nuvx check-jsonschema --builtin-schema vendor.github-workflows .github/workflows/ci.yml\ngit add .github\ngit commit -m \"Test each push\"\ngit status --short")
T3 = step("Look into the empty room", 5,
    ["Open `ci.yml`. Write a new step above the step `Run the tests`: `- name: Show the folder`, and under it `run: ls`. Use the same spaces as the other steps.",
     "Run the first line of the box. It puts the change into a commit.",
     "Run the second line. The practice runner does the steps of your last commit in a new, empty folder. It needs no account.",
     "Find the text under `Show the folder`."],
    "The list has `app.py`, `requirements-dev.txt` and `test_app.py`. It does not have `discount.py`. The last step is red, and the next part tells you why.",
    "git commit -am \"Show the folder\"\nuv run ../practice_runner.py . --log")
T4 = step("See the first red run", 3,
    ["Run the first line of the box. With no `--log`, only the red step shows its text.",
     "Read the last line of the text.",
     "Run the last line. It shows the exit code of the test in your own folder."],
    "Four green ticks, then `X Run the tests` and `Error: Process completed with exit code 2.` In your own folder, the same command ends with 0.",
    "uv run ../practice_runner.py .\npytest > /dev/null; echo $?")
T5 = step("Repair it, and see green", 4,
    ["Run the first two lines of the box. The sign before the file changes from `??` to `A`.",
     "Run the next two lines. The practice runner begins again with an empty folder.",
     "Run the last line. It asks Git which files the commit has."],
    "Five green ticks and no text. The last list has `discount.py`.",
    "git add discount.py\ngit status --short\ngit commit -m \"Add the discount\"\nuv run ../practice_runner.py .\ngit ls-files")
T6 = step("Find what only your laptop has", 4,
    ["Run the first line of the box. It also shows the files that Git ignores.",
     "Run the second line, and start the app from it. Stop it with Ctrl+C.",
     "Do the same in a project of your own. Look at each line with `??` or `!!`, and ask: does the app need this file?"],
    "For the shop, you see only folders that Python makes, such as `!! __pycache__/`. The app starts in the new clone: `The shop is open: http://localhost:8000`.",
    "git status --short --ignored\ngit clone . ../again && python ../again/app.py")

FILM = "The film and the lesson diagram show this picture already. The part adds the exact signs, a table and exceptions."
SECTIONS = [
    {"h": "It works only on one laptop", "steps": [1, 3], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why were the tests green, and the app did not start for the colleague?",
     "next": "Where can you test with nothing of your own laptop?",
     "refs": [{"title": "Git: git status, the short format", "url": "https://git-scm.com/docs/git-status#_short_format", "kind": "docs"},
              {"title": "Git: git commit and its option -a", "url": "https://git-scm.com/docs/git-commit", "kind": "docs"}]},
    {"h": "A machine that knows nothing", "steps": [4, 6], "still": "6.96", "body": S1, "figure": WAYFIG, "try": T1,
     "q": "Where can you test with nothing of your own laptop?",
     "next": "How do you tell GitHub what to do on this machine, and when?",
     "refs": [{"title": "GitHub: understand GitHub Actions", "url": GH + "get-started/understand-github-actions", "kind": "docs"}]},
    {"h": "The workflow file", "steps": [7, 8], "still": "8.96", "body": S2, "try": T2, "no_figure": "The film builds the file line by line. The part has the complete file and a table of the events.",
     "q": "How do you tell GitHub what to do on this machine, and when?",
     "next": "What happens on the machine, line after line?",
     "refs": [{"title": "GitHub: workflow syntax", "url": SYN, "kind": "docs"},
              {"title": "GitHub: events that start a workflow", "url": GH + "reference/workflows-and-actions/events-that-trigger-workflows", "kind": "docs"}]},
    {"h": "Runner, job, step and action", "steps": [9, 12], "still": "12.96", "body": S3, "try": T3, "no_figure": "Five parts with the same properties are a table. The diagram shows where each one is.",
     "q": "What happens on the machine, line after line?",
     "next": "How does GitHub know that a step failed?",
     "refs": [{"title": "GitHub: the machines and their labels", "url": GH + "reference/runners/github-hosted-runners", "kind": "docs"},
              {"title": "The action checkout, version 7", "url": "https://github.com/actions/checkout/releases/tag/v7.0.1", "kind": "docs"},
              {"title": "The action setup-python, version 7", "url": "https://github.com/actions/setup-python/releases/tag/v7.1.0", "kind": "docs"}]},
    {"h": "The first run is red", "steps": [13, 14], "still": "13.96", "body": S4, "try": T4, "no_figure": "Four numbers with one meaning each are a table.",
     "q": "How does GitHub know that a step failed?",
     "next": "Which line of a long log helps you?",
     "refs": [{"title": "pytest: exit codes", "url": "https://docs.pytest.org/en/stable/reference/exit-codes.html", "kind": "docs"},
              {"title": "gh run watch", "url": "https://cli.github.com/manual/gh_run_watch", "kind": "docs"}]},
    {"h": "Read the log, repair, green", "steps": [15, 17], "still": "16.96", "body": S5, "try": T5, "no_figure": "A log is text. The part shows its last lines, and a table of causes.",
     "q": "Which line of a long log helps you?",
     "next": "Does each project need a workflow?",
     "refs": [{"title": "GitHub: use the logs of a run", "url": GH + "how-tos/monitor-workflows/use-workflow-run-logs", "kind": "docs"},
              {"title": "gh run view", "url": "https://cli.github.com/manual/gh_run_view", "kind": "docs"}]},
    {"h": "When you need it", "steps": [18, 20], "still": "20.96", "body": S6, "try": T6, "no_figure": "Three cases with one answer each are a table.",
     "q": "Does each project need a workflow?",
     "next": "Your tests take seconds. What happens when the checks take twenty-five minutes, and nobody waits for them? The lesson [A CI pipeline that people wait for](#d25) shows it.",
     "refs": [{"title": "GitHub: secure use, with the part about your own runners", "url": GH + "reference/security/secure-use", "kind": "docs"},
              {"title": "GitHub: what the runners cost", "url": "https://docs.github.com/en/billing/concepts/product-billing/github-actions", "kind": "docs"}]},
]

L = {
    "id": "d24", "format": 2, "title": "Your first GitHub Actions workflow", "minutes": 75, "film": "d24-concept", "terminal": {"dir": "bookshop", "branch": "main"},
    "lead": "The tests of Victor are green, and he pushes. His colleague gets the code, and the app stops at line one. The new file discount.py is only on the laptop of Victor, and no test told him.",
    "goal": "By the end, you can write a workflow that tests each push on a clean machine. You can also read the log of a red run and repair the cause.",
    "before": [
        {"id": "d08", "idea": "A commit has only the files that you gave to Git with `git add`."},
        {"id": "d15", "idea": "A program gives back one number at its end, and 0 means success."},
        {"id": "d23", "idea": "A pull request shows the result of the checks before the merge."}],
    "warmup": {
        "q": "You make the new file `discount.py`, and you change `app.py`. Then you use `git commit -am \"Show the discount\"` and `git push`. What does a colleague get?",
        "options": ["The two files, because `-a` means all files", "Only the change of `app.py`", "Nothing, because Git stops with an error", "The two files, and a warning for `discount.py`"],
        "answer": 1,
        "why": "The option `-a` takes the files that Git knows already. `discount.py` is new, so it stays on your laptop, and Git gives no warning. The first part has the exact signs."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the repository with a cupboard in a box. The empty room is the runner, the paper is the workflow, and the forgotten screw is `discount.py`. The maker tests the box at home, with a screw from his pocket. This picture stops at one place: a stranger looks for another screw. A runner never looks. It stops at the first step that fails.",
    "in_your_world": "You meet workflows in almost each project on GitHub: open the folder `.github/workflows` of a tool that you use, and read what starts it. In a pull request, the checks near the button for the merge are the results of these files. Other systems have the same parts under other names. GitLab reads `.gitlab-ci.yml`, and Jenkins reads a `Jenkinsfile`.",
    "mistake": "The usual mistake is a folder with the wrong name: `.github/workflow`, with no `s`. Then no run starts, and GitHub shows no error, because it never looks there. The old green tick of another commit makes this harder to see. After the first push of a workflow, open the tab Actions and look for the run of your commit.",
    "compare": {
        "title": "Three places for the same test",
        "head": ["Question", "Your folder", "A fresh clone", "A runner of GitHub"],
        "rows": [["A file that is not in a commit", "The test is green", "The test is red", "The test is red"],
                 ["A tool that only you installed", "The test is green", "The test is green", "The test is red"],
                 ["Who starts the test?", "You, if you think of it", "You, if you think of it", "Each push"],
                 ["Who sees the result?", "You", "You", "Each person who sees the commit"]],
        "note": "The fresh clone needs one minute and no file. It is the correct first step for a project that has no workflow."},
    "worked": {
        "title": "Be the runner for one minute",
        "steps": [
            {"say": "You are a new machine. You have Ubuntu, Git and Python. Your work folder is empty, and you get one job with the name `test`."},
            {"say": "Step 1 says `uses: actions/checkout@v7`. You copy the pushed commit into your folder. It has three files of the shop and the workflow."},
            {"say": "Step 2 says `python-version: \"3.14\"`. You get this version, and you put it first in the list of programs."},
            {"say": "Step 3 says `pip install -r requirements-dev.txt`. The file is there, because of step 1. You install one tool. The exit code is 0.",
             "code": "pytest==9.2.0", "lang": "text"},
            {"say": "Step 4 says `pytest`. The test loads `app.py`, and line 1 of the app asks for `discount`. You do not have it, and you do not look for it.",
             "code": "E   ModuleNotFoundError: No module named 'discount'", "lang": "text"},
            {"say": "`pytest` ends with 2. This is not 0, so the step is red, and the job too. You send the log and the result to GitHub. The next job gets another new machine."}]},
    "lab": {
        "title": "Repair three broken workflows", "minutes": 15,
        "files": ["labs/first-workflow/broken/1.yml", "labs/first-workflow/practice_runner.py"],
        "run": "cd ~/first-ci/bookshop\ncp ../broken/1.yml .github/workflows/ci.yml\ngit commit -am \"Broken 1\"\nuv run ../practice_runner.py .",
        "steps": ["Stay in the folder `bookshop` of your copy, with `discount.py` in the last commit. Run the commands above.",
                  "Read the log from the bottom. Write down the cause in one sentence, before you open the file.",
                  "Repair the file `.github/workflows/ci.yml`, make a commit, and start the practice runner again.",
                  "Do the same with `2.yml` and `3.yml` of the folder `broken`."],
        "hints": ["File 1: the list of packages is not there. Which step brings the files to the machine?",
                  "File 2: the log names a Python version that you did not want. Look at the quotes.",
                  "File 3: `command not found` means that the tool is not on the machine. Which step gets it?"],
        "done_when": "You have three causes in your own words, and after each repair all steps have a green tick."},
    "drill": {
        "title": "Write the workflow from memory", "minutes": 6,
        "prompt": "Close this page. Write a workflow for a Python project: start at each push, one job on Ubuntu, a limit of five minutes, and four steps. Then compare your file with the answer.",
        "answer": {"lang": "yaml", "src": code("ci.yml")}},
    "recap": ["`git commit -am` leaves out each new file, and your own tests do not see it.",
              "A runner has only what is in the commit, so it finds what is only on your laptop.",
              "The workflow is a YAML file in `.github/workflows`, and `on` names the event that starts it.",
              "A job is one machine, and its steps go from top to bottom until one fails.",
              "GitHub reads the exit code of each step: 0 is green, each other number is red.",
              "Green means that your tests passed. It says nothing about a thing that no test looks at."],
    "quiz": [
        {"q": "You push a new workflow. The tab Actions shows no run, and no error. What do you look at first?",
         "options": ["The version of Python in the file", "The amount that your plan includes", "The path of the file: `.github/workflows/`", "The exit code of the last step"],
         "answer": 2, "why": "GitHub reads workflows only from `.github/workflows/`. A file in another folder is a normal file, so no run starts and no error comes. After the path, look at the key `on`."},
        {"q": "The first step of a job is `run: pip install -r requirements-dev.txt`. The log says that it cannot open the file. The file is in the repository. Why?",
         "options": ["No step brought the code to the machine", "`pip` is not on the runner", "The file needs the ending `.yml`", "The job needs a longer time limit"],
         "answer": 0, "why": "A runner starts with none of your files. The step `actions/checkout` copies the repository to it, and it must come before each step that reads a file."},
        {"q": "All tests are green on your laptop. On the runner, the step ends with `pytest: command not found`. What is the cause?",
         "options": ["The tests have a fault", "The runner has no network", "The event is wrong", "`pytest` is only on your laptop, and not in the list of packages"],
         "answer": 3, "why": "You installed `pytest` one time by hand. The machine installs only what the workflow says. Add the tool to `requirements-dev.txt`."},
        {"q": "Somebody sets the discount to 100 percent, and removes the test for it. What does the workflow show?",
         "options": ["Red, because the prices are zero", "Green, because all remaining tests pass", "No result, because a test is missing", "Yellow, as a warning"],
         "answer": 1, "why": "The workflow knows only the exit code of the tests that exist. We tried it: green, and each book costs 0.00 dollars. A person must read such a change, in a pull request."},
        {"q": "A script catches each error and ends with 0, also when it did no work. The script is a step in your workflow. Which color has the step after a failure?", "from": "d15",
         "options": ["Red, because GitHub reads the text of the log", "Red, because the script wrote no result", "Green, because the exit code is 0", "Gray, because the step did not start"],
         "answer": 2, "why": "GitHub reads only the exit code. A script that hides its failure makes a green step."}],
    "terms": [
        {"term": "Workflow", "plain": "A file in .github/workflows that says what GitHub does, and when."},
        {"term": "Event", "plain": "Something that happens in the repository and starts a workflow, for example a push."},
        {"term": "Run", "plain": "One time that a workflow did its work, with its own log and result."},
        {"term": "Runner", "plain": "The machine that does one job. GitHub gives a new one for each job."},
        {"term": "Job", "plain": "A group of steps on one runner."},
        {"term": "Step", "plain": "One task in a job: a command of yours, or an action."},
        {"term": "Action", "plain": "A finished step from another repository. The word uses brings it in."},
        {"term": "Log", "plain": "The text that the steps wrote, with each command and its answer."}],
    "commands": [
        {"cmd": "git status --short", "what": "Show each change. The sign ?? is a file that Git does not know."},
        {"cmd": "git clone . ../clean", "what": "Copy the commits of this folder into an empty folder."},
        {"cmd": "mkdir -p .github/workflows", "what": "Make the folder for workflow files."},
        {"cmd": "gh run watch", "what": "Follow a run on GitHub in the terminal, until it ends."},
        {"cmd": "gh run view --log-failed", "what": "Show the log of the red steps only."},
        {"cmd": "gh run list", "what": "Show the last ten runs of the repository."},
        {"cmd": "uvx check-jsonschema --builtin-schema vendor.github-workflows .github/workflows/ci.yml", "what": "Check the form of a workflow file before you push it."}],
    "explain_back": {
        "prompt": "A teammate says: \"The tests are green on my laptop, so the push is good.\" Explain why this is not enough, and what a workflow adds.",
        "answer": "The tests on a laptop use all that is in its folder: new files that no commit has, and tools that somebody installed by hand. The repository can be different. A workflow gets the pushed commit onto a new machine and starts the same tests there. If a file or a tool is missing, the run is red, and the log names it."},
    "interview": [
        {"q": "What happens on GitHub after a push, until the green tick?",
         "a": "The push is an event. GitHub reads the files in `.github/workflows` of this commit, and starts a run for each workflow that has `push` under `on`. Each job gets a new runner. The runner does the steps in their order. When all exit codes are 0, the job is green, and the result stands at the commit."},
        {"q": "What is the difference between a job and a step?",
         "a": "A job is one machine with a list of steps. The steps of one job share the machine and its files. Two jobs run on two machines at the same time, and they share nothing, if I do not save a file between them."},
        {"q": "Why does almost each job begin with checkout?",
         "a": "The runner is a new machine with none of my files. `actions/checkout` copies the commit of the run into the work folder. It gets one commit with no history, so a step that needs old commits must set `fetch-depth: 0`."},
        {"q": "A test is green on the laptop and red in CI. How do you find the cause?",
         "a": "I read the red step from the bottom, and look for the first real cause. Then I clone the repository into an empty folder and start the same commands. If it fails there too, a file is not in the commit. If it does not, I compare the tools, the versions and the settings of the two machines."}],
    "deeper": {"minutes": 6, "body": """What is behind the name `actions/checkout@v7`? It is a tag, a name for a commit, in the repository of the action. You can ask for it with no account:

```text
$ git ls-remote https://github.com/actions/checkout refs/tags/v7
3d3c42e5aac5ba805825da76410c181273ba90b1	refs/tags/v7
```

We got this answer in December 2026. The tag `v7` was then the same commit as `v7.0.1`. When version 7.1 comes, the owner moves `v7` to the new commit. This gives you repairs with no work, and it also means that the code can change with no change in your file. In a workflow, you can write the commit id in place of the tag.

How does the runner start your command? For a step with `run`, it writes the lines into a file and starts it with `bash -e`. With this option, the shell stops at the first command that fails. We tried a step with two lines, a `pytest` that fails and an `echo`:

| How the shell starts | Exit code |
|---|---|
| `bash -e` | 4, the code of `pytest` |
| `bash`, with no option | 0, the code of `echo` |

A step with a pipe needs one more setting, `shell: bash`. The lesson [A script that tells the truth](#d15) has the reason.

One key in our file protects you from a long wait: `timeout-minutes: 5`. With no such line, GitHub stops a job after 360 minutes. A server that starts in a step and never ends is the usual cause."""},
    "sources": [
        {"title": "GitHub: understand GitHub Actions", "url": GH + "get-started/understand-github-actions"},
        {"title": "GitHub: workflow syntax", "url": SYN},
        {"title": "GitHub: the machines and their labels", "url": GH + "reference/runners/github-hosted-runners"},
        {"title": "GitHub: secure use of Actions", "url": GH + "reference/security/secure-use"},
        {"title": "The source of the runner: the exit code of a step", "url": "https://github.com/actions/runner/blob/main/src/Runner.Worker/Handlers/ScriptHandler.cs"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d24.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d24.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n, d in {1: "first-workflow", 2: "bookshop", 3: "bookshop", 4: "bookshop", 5: "bookshop", 6: "bookshop", 7: "bookshop"}.items(): L["sections"][n - 1]["try"]["code"]["in"] = d
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
