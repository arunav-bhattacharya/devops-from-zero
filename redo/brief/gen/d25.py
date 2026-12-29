"""Lesson d25, "A CI pipeline that people wait for", one part for each chapter of the film. Run: python3 redo/brief/gen/d25.py

Each output comes from a run on the test Mac (macOS 27, Git 2.56, Python 3.14.7 and 3.13.15, pytest 9.2.0, ruff 0.17.8, Docker 29.5.3). The scripts and
the logs: redo/brief/runs/d25/ (film, times, cache, boxes). The film: videos/story/d25. The files of the reader: labs/ci-pipeline.
The runs on GitHub: redo/brief/runs/d25/github/. The text obeys ASD-STE100. The page has the work at the desk.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d25_fig import TIMEFIG
LAB = ROOT.parent / "labs/ci-pipeline"
code = lambda name: (LAB / name).read_text().rstrip()
GH = "https://docs.github.com/en/actions/"
SYN = GH + "reference/workflows-and-actions/workflow-syntax"
RULES = "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/"
PULLS = "https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/"
STEPS_OLD = code("ci-old.yml").split("requirements-dev.txt\n")[1]
BUILD = "  build:\n" + code("ci.yml").split("  build:\n")[1]
TEST = "  test:\n" + code("ci.yml").split("  test:\n")[1].split("\n\n  build:")[0]

S0 = """Write down two things about your own pipeline: the order of its checks, and the minutes of each one. This is the end of the old file of the Bookshop:

```yaml .github/workflows/ci.yml:5
""" + STEPS_OLD + """
```

The style check is the quickest one, and it is the last one. A job stops at its first red step. So the order also decides what you do not hear:

| The fault | The job stops at | You do not hear |
|---|---|---|
| A wrong line in the `Dockerfile` | Build the image | The tests and the style |
| A test that fails | Run the tests | The style |
| An import that nothing uses | Check the style | Nothing, but you wait for all of it |

In the old pipeline, a person with two faults needs two full runs to see both.

Two facts about GitHub make this worse:

- A red check does not stop a merge by itself. Only a rule on the branch does that.
- For a pull request, GitHub tests your branch together with `main`. When `main` is red, your pull request is red too, also when your change is good.

Look at `main` first when a red result surprises you:

```text
$ gh run list --branch main --limit 10
```

The lesson [Your first GitHub Actions workflow](#d24) explains the words workflow, job, step and runner. The lesson [Pull requests and code review](#d23) shows how a review and a check work together."""

S1 = """Give each check its own job, and let the slow one wait. The name of each job stands on the pull request. So you see which check is red before you open a log.

This is the slow job in the new file:

```yaml .github/workflows/ci.yml:2
""" + BUILD + """
```

Jobs start at the same time. The key `needs` changes this for one job:

| The jobs before it | What GitHub does with `build` |
|---|---|
| `lint` and `test` are green | It starts `build` |
| One of them is red | It skips `build` |
| One of them was skipped | It skips `build` too |

What does the new order give you? The figure has the example numbers of the film. The first answer comes after 1 minute in place of 25. The full green run goes only from 25 to 24 minutes. Take `needs` away, and the full run needs 14 minutes, but then each red change pays for a build too.

`ruff` reads Python code and does not start it. Each fault has a code, for example `F401` for an import that nothing uses. The sign `[*]` means that `ruff` can repair it:

```text
$ ruff check . --output-format concise
app.py:1:8: F401 [*] `json` imported but unused
Found 1 error.
[*] 1 fixable with `--fix`.
$ ruff check --fix .
Found 1 error (1 fixed, 0 remaining).
```

On the test Mac, `ruff check .` needed less than half a second for the shop. Start it before each commit, and then the pipeline has nothing to say. `ruff format --check .` is a second quick check: it is red when the form of a file is not the standard form."""

S2 = """Put the versions that you support into a matrix. The Bookshop has 3.13 on its server and 3.14 on the laptops:

```yaml .github/workflows/ci.yml:7
""" + TEST + """
```

The sign `${{ matrix.python }}` keeps a place. Before a job starts, GitHub puts a value there: `3.13` in the first job, `3.14` in the second one. So one text is right for the two jobs. Everything between `${{` and `}}` works in this way.

GitHub writes the value of the matrix into the name of the job: `test (3.13)` and `test (3.14)`. You need these exact names for the rule on `main`.

This function gives each order a number. It is green on a laptop with 3.14:

```python order.py:5
""" + code("versions/order.py") + """
```

The job with 3.13 gave this answer (we left out the end of the line):

```text
AttributeError: module 'uuid' has no attribute 'uuid7'
```

Three details help you with a matrix:

- Write `fail-fast: false`. The normal value is `true`, and then GitHub stops the other jobs of the matrix when one is red. You do not see if the fault is in all versions.
- Two lists multiply. Two versions of Python and two operating systems are four jobs. One matrix can make 256 jobs at most.
- Put each version in quotes, because YAML reads `3.10` as the number 3.1.

Each job uses its own machine for its own time. In a private repository, two jobs cost the minutes of two jobs. So test only the versions that somebody uses."""

S3 = """Add two lines to the step `Get Python`, and `pip` keeps its files from one run to the next:

```yaml .github/workflows/ci.yml:5
      - name: Get Python
        uses: actions/setup-python@v7
        with:
          python-version: ${{ matrix.python }}
          cache: pip
          cache-dependency-path: requirements-dev.txt
```

The second line is necessary here. With no such line, the action looks for a file with the name `requirements.txt`. When it finds no such file, and no `pyproject.toml`, the step is red.

The key of a cache begins with the system, the processor and the version of Python. It ends with a hash of the list. A hash is a short text that a program computes from a file. One changed letter in the file gives a different hash. This is a real key, with a shorter hash:

```text
setup-python-Linux-x64-26.04-Ubuntu-python-3.14.11-pip-b6bd9350...
```

The job saves its cache only when it is green. In our first run, `lint` was red and saved nothing. The next `lint` found the cache of `test (3.14)`, because the key is the same.

| The log says | What happened | What `pip` does |
|---|---|---|
| `pip cache is not found` | No cache fits | It downloads all packages |
| `Cache restored from key:` with your key | The list did not change | It downloads no package |
| `Cache restored from key:` with another key | The list changed | It downloads only what is new |

How much does it save? On GitHub, one job of the shop did not download about 13 MB again. On the test Mac, the time changed too little to measure. It was 6.5 to 8.2 seconds with an empty cache, and 4.7 to 6.4 seconds with a full one. In a second test there with five large packages, the full cache was slower in two of three runs, because the computer had other work. So compare some runs of your own pipeline before you say that a cache helps.

Know the limits of the cache of GitHub:

- GitHub removes a cache that nobody used for 7 days. All caches of one repository have 10 GB together, if you do not pay for more.
- A pull request can use the caches of `main`, but `main` cannot use the cache of a pull request. This is one reason to start the workflow on `main` too.
- **Each person who can open a pull request can read the cache of `main`.** Never put a password or a key into it."""

S4 = """Save each file that you want to read after the job. The machine goes away, and the file with it:

```yaml .github/workflows/ci.yml:4
      - name: Run the tests
        run: pytest --junitxml=reports/junit.xml
      - name: Keep the report
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@v7
        with:
          name: report-${{ matrix.python }}
          path: reports/junit.xml
```

The option `--junitxml` writes the results into a file of the form JUnit XML. Many tools can read this form.

The line with `if` is the important one. It is a question before the step. `cancelled()` asks if a person or GitHub stopped the run, and the sign `!` means not. So the step runs if nobody stopped the run, also after a red test. Without it, GitHub does not start a step after a red step, so the report is missing exactly when a test fails. The lesson [When does a step run?](#d26) explains such conditions.

Each artifact of a run needs its own name. Two jobs of the matrix with the name `report` fight for one place, and the second job is red. So the version of Python is a part of the name.

Get the files with `gh`, or on the page of the run:

```text
$ gh run download
```

A cache and an artifact both keep files at GitHub, but their work is different:

| Question | Cache | Artifact |
|---|---|---|
| What is in it? | Files that you can get again | A result of this run |
| Who uses it? | The next run | A person, or another job of this run |
| How long does it stay? | 7 days after its last use | 90 days, or your `retention-days` |
| What if it is missing? | The job is only slower | The result is lost |

An artifact stays in the store of GitHub, so do not put a password into it."""

S5 = """Write the name of each check into the rule, and not only the last one. The film shows why: a red test makes GitHub skip `build`, and a skipped check counts as passed.

1. On GitHub, open Settings of the repository, then Rulesets. Click New ruleset, then New branch ruleset.
2. Give it a name, and set the enforcement status to Active. A new ruleset is Disabled at first.
3. Add the default branch as the target.
4. Select Require a pull request before merging, and Require status checks to pass.
5. Add the four names, and click Create.

You can also give the same rule to GitHub as a file. The four names stand in it:

```json main-rule.json:6
""" + "\n".join(__import__("textwrap").dedent("\n".join(code("main-rule.json").split("\n")[19:31])).split("\n")) + """
```

```text
$ gh api repos/bookshop/shop/rulesets --method POST --input ../main-rule.json
```

These cases stop a merge that you want, or permit one that you do not want:

| The case | What GitHub does |
|---|---|
| A job is skipped, because a job before it is red | Counts it as passed |
| The workflow starts only for some files (`paths:`), and none of them changed | The check stays pending, and the merge is closed |
| The rule has a name that no job has, for example after a new version in the matrix | The check never comes, and the merge is closed |
| The check was not green in the last 7 days | The check cannot be a required one |

With the rule, `gh pr merge` refuses a red pull request:

```text
$ gh pr merge --squash
X Pull request bookshop/shop#21 is not mergeable: ...
```

The reason is `the base branch policy prohibits the merge`. The answer goes on with two hints, `--auto` and `--admin`. With `--auto`, you can give the merge to GitHub, and do other work:

```text
$ gh pr merge --auto --squash
```

GitHub does the merge when all checks are green. An owner must permit this one time in the settings of the repository. Then nobody must sit in front of a pipeline of 24 minutes.

Rulesets are free in public repositories. A private repository needs a paid plan, for example GitHub Pro or GitHub Team."""

S6 = """Begin with one job that has the quick check first. For a small project, this is the complete pipeline. These are its last two steps:

```yaml .github/workflows/ci.yml:1
""" + code("ci-small.yml").split("requirements-dev.txt\n")[1] + """
```

Add a part only when you have the problem that it solves:

| You have this problem | Add |
|---|---|
| The style fault comes after a slow check | The style check as the first step |
| One check needs many minutes | A job for each check, and `needs` for the slow one |
| The server has another version than the laptops | A matrix |
| The log shows the same large downloads in each run | A cache |
| People merge before the result | A ruleset with the names of all checks |

Two more settings keep the pipeline quick. The first one stops the old run when you push again to the same branch:

```yaml .github/workflows/ci.yml:3
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: ${{ github.ref != 'refs/heads/main' }}
```

On `main`, each run goes to its end, because each merge must have its own result. The second setting is `timeout-minutes` for each job. Without it, a job that hangs stops only after 360 minutes.

The complete file also has the line `contents: read` under `permissions`. With it, the jobs can read your code and change nothing. The lesson [Publish an image safely](#d27) explains these permissions.

Remove a test that is red by chance from the required checks, and repair it on the same day. When people see red with no cause, they no longer look at it."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Wait for the old pipeline", 6,
    ["Open the folder `labs/ci-pipeline` in the terminal, and start Docker. Run the first six lines: they make your copy of the shop, with the old pipeline on `main`.",
     "Run the next three lines. They bring the change of Zoe onto a branch.",
     "Run the last line. The practice runner does the workflow of your last commit on your computer. It needs no account."],
    "Five green steps, and then `X Check the style` with ``F401 [*] `json` imported but unused``. The quickest check is the last one. Stay in this terminal for the next boxes.",
    "mkdir ~/pipeline && cp -R . ~/pipeline\ncd ~/pipeline/bookshop\nmkdir -p .github/workflows && cp ../ci-old.yml .github/workflows/ci.yml\ngit init -b main\ngit add .\ngit commit -m \"The shop with the old pipeline\"\ngit switch -c free-delivery\ncp ../change/*.py .\ngit commit -am \"Free delivery from 30 dollars\"\nuv run ../practice_runner.py .")
T1 = step("Split the job, and let the build wait", 6,
    ["Open `../ci.yml` in your editor. Find the three jobs and the line `needs: [lint, test]`.",
     "Run the first two lines of the box. They put the new file into the repository, and `actionlint` looks for faults in it. No output means: no fault.",
     "Run the next two lines, and find the job that did not start.",
     "Run the last three lines. `ruff` repairs the fault, and the pipeline runs again."],
    "First: `lint` is red, the two tests are green, `build` is skipped. After the repair: four green jobs. Your times are different, and all jobs share one computer here.",
    "cp ../ci.yml .github/workflows/ci.yml\nuvx --from actionlint-py actionlint\ngit commit -am \"Quick checks first\"\nuv run ../practice_runner.py .\nuvx ruff@0.17.8 check --fix .\ngit commit -am \"Remove an import\"\nuv run ../practice_runner.py .")
T2 = step("Find a fault that only one version has", 5,
    ["Run the first two lines of the box. They make a second branch with the order number.",
     "Run the third line. It starts the tests with Python 3.14, the version of the laptop.",
     "Run the next three lines, and read which job is red.",
     "Run the last line. It goes back to the branch of the pull request."],
    "On the laptop: `4 passed`. In the pipeline, `test (3.14)` is green, and `test (3.13)` is red with `module 'uuid' has no attribute 'uuid7'`.",
    "git switch -c order\ncp ../versions/*.py .\nuv run --python 3.14 --with pytest==9.2.0 pytest -q\ngit add .\ngit commit -m \"A number for each order\"\nuv run ../practice_runner.py .\ngit switch free-delivery")
T3 = step("See the cache work", 5,
    ["Run the first two lines of the box. They remove the cache of the practice runner and start the pipeline.",
     "Run the third line. It starts the pipeline again, and now the cache is there.",
     "Run the next two lines. They change one line of the list and commit it. The last line shows the new key."],
    "Three times `pip cache is not found` and `Cache saved with the key`. Then three times `Cache restored from key`. After the change of the list: `Cache restored from key` with the old key, and then `Cache saved with the key` with a new last part.",
    "rm -rf ../practice-cache\nuv run ../practice_runner.py . --log | grep -E \"not found|the key|from key\"\nuv run ../practice_runner.py . --log | grep -E \"not found|the key|from key\"\necho 'iniconfig==2.3.1' >> requirements-dev.txt\ngit commit -am \"Name one more tool\"\nuv run ../practice_runner.py . --log | grep -E \"not found|the key|from key\"")
T4 = step("Read the report of a red test", 4,
    ["Open `discount.py`, and change `PERCENT = 10` to `PERCENT = 20`. This is wrong on purpose.",
     "Run the first two lines of the box. Both tests are red.",
     "Run the third line. The practice runner puts each artifact into the folder `artifacts`.",
     "Run the last line, and find the name of the test that failed."],
    "`X Run the tests`, and under it `✓ Keep the report`. The folder has `report-3.13` and `report-3.14`. The report names `test_page_shows_the_discount`. Do not repair the discount now.",
    "git commit -am \"Try a wrong discount\"\nuv run ../practice_runner.py .\nls ../artifacts\ngrep -o 'name=\"test_page[a-z_]*\" time=\"[0-9.]*\"><failure' ../artifacts/report-3.13/junit.xml")
T5 = step("Close the open door", 5,
    ["Run the first line of the box. The rule in `../task` asks only for `build`.",
     "Run the second line. The rule `main-rule.json` asks for all four checks.",
     "Run the last two lines. They take the wrong discount back."],
    "With the red tests: `merge: open`, and then `merge: closed, because of test (3.13), test (3.14)`. After the repair: four green jobs and `merge: open`.",
    "uv run ../practice_runner.py . --rule ../task/main-rule.json\nuv run ../practice_runner.py . --rule ../main-rule.json\ngit revert --no-edit HEAD\nuv run ../practice_runner.py . --rule ../main-rule.json")
T6 = step("Look at your last ten merges", 5,
    ["Open a repository of your team on GitHub. Go to Pull requests, and then to the closed ones.",
     "Open the last ten that have a merge. For each one, compare the time of the merge with the end of the checks.",
     "Count two numbers: merges before the end, and merges with a red check.",
     "You have no such repository? Run the lines of the box. They show the small pipeline on your copy of the shop."],
    "Two numbers for your team. If one of them is not zero, your checks are too late, or no rule reads them. In the box: one job, and `Check the style` comes before `Run the tests`.",
    "cp ../ci-small.yml .github/workflows/ci.yml\ngit commit -am \"One small job\"\nuv run ../practice_runner.py .")

T0["code"]["terminal"] = {"dir": "ci-pipeline", "branch": ""}      # the box begins in the folder of the lab, before there is a repository

SECTIONS = [
    {"h": "Why nobody waited", "steps": [1, 3], "still": "3.96", "body": S0, "try": T0, "no_figure": "The film shows the line of time. The part has the file and a table of what each fault hides.",
     "q": "Why did four people merge without the result?",
     "next": "Which check comes first, and which one waits?",
     "refs": [{"title": "GitHub: status checks", "url": "https://docs.github.com/en/pull-requests/reference/status-checks", "kind": "docs"},
              {"title": "GitHub: the pull request event tests the merged result", "url": GH + "reference/workflows-and-actions/events-that-trigger-workflows#pull_request", "kind": "docs"}]},
    {"h": "Three jobs, quick ones first", "steps": [4, 9], "still": "9.96", "body": S1, "figure": TIMEFIG, "try": T1,
     "q": "Which check comes first, and which one waits?",
     "next": "Your tests are green on your laptop. Are they green on the server?",
     "refs": [{"title": "GitHub: use jobs in a workflow, with needs", "url": GH + "how-tos/write-workflows/choose-what-workflows-do/use-jobs", "kind": "docs"},
              {"title": "ruff: the rule F401", "url": "https://docs.astral.sh/ruff/rules/unused-import/", "kind": "docs"}]},
    {"h": "Two versions at the same time", "steps": [10, 11], "still": "11.96", "body": S2, "try": T2, "no_figure": "The film and the diagram show one text that becomes two jobs. The part has the complete job.",
     "q": "Your tests are green on your laptop. Are they green on the server?",
     "next": "Each machine is empty. Must each job download the same tools again?",
     "refs": [{"title": "GitHub: run variations of jobs, the matrix", "url": GH + "how-tos/write-workflows/choose-what-workflows-do/run-job-variations", "kind": "docs"},
              {"title": "Python: uuid7, new in version 3.14", "url": "https://docs.python.org/3/library/uuid.html#uuid.uuid7", "kind": "docs"}]},
    {"h": "The cache", "steps": [12, 13], "still": "13.96", "body": S3, "try": T3, "no_figure": "Three lines of a log with one meaning each are a table.",
     "q": "Each machine is empty. Must each job download the same tools again?",
     "next": "What happens to a file that the job makes?",
     "refs": [{"title": "GitHub: the reference for caches", "url": GH + "reference/workflows-and-actions/dependency-caching", "kind": "docs"},
              {"title": "The action setup-python: the cache of packages", "url": "https://github.com/actions/setup-python#caching-packages-dependencies", "kind": "docs"}]},
    {"h": "The report that stays", "steps": [14, 15], "still": "15.96", "body": S4, "try": T4, "no_figure": "Two things with the same four questions are a table.",
     "q": "What happens to a file that the job makes?",
     "next": "All the checks are quick now. Who stops a person who does not look at them?",
     "refs": [{"title": "GitHub: workflow artifacts", "url": GH + "concepts/workflows-and-actions/workflow-artifacts", "kind": "docs"},
              {"title": "The action upload-artifact", "url": "https://github.com/actions/upload-artifact", "kind": "docs"}]},
    {"h": "Red means stop", "steps": [16, 19], "still": "18.96", "body": S5, "try": T5, "no_figure": "The film and the diagram show the open and the closed merge. The part has the steps and a table of exceptions.",
     "q": "Who stops a person who does not look at the checks?",
     "next": "Do you need all this for a small project?",
     "refs": [{"title": "GitHub: create a ruleset", "url": RULES + "creating-rulesets-for-a-repository", "kind": "docs"},
              {"title": "GitHub: problems with required checks", "url": PULLS + "troubleshooting-required-status-checks", "kind": "docs"},
              {"title": "GitHub: merge automatically", "url": PULLS + "automatically-merging-a-pull-request", "kind": "docs"}]},
    {"h": "When you need it", "steps": [20, 22], "still": "22.96", "body": S6, "try": T6, "no_figure": "Five problems with one answer each are a table.",
     "q": "Do you need all this for a small project?",
     "next": "One line of the pipeline had a condition: `!cancelled()`. What if a condition is wrong, and an alarm never comes? The lesson [When does a step run?](#d26) shows it.",
     "refs": [{"title": "GitHub: control the concurrency of workflows", "url": GH + "how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency", "kind": "docs"},
              {"title": "GitHub: workflow syntax", "url": SYN, "kind": "docs"}]},
]

L = {
    "id": "d25", "format": 2, "title": "A CI pipeline that people wait for", "minutes": 85, "film": "d25-concept", "terminal": {"dir": "bookshop", "branch": "free-delivery"},
    "lead": "The checks of the Bookshop need twenty-five minutes, so the team merges before the result comes. On the day of the release, main is red with six changes in it, and nobody knows which one is wrong.",
    "goal": "By the end, you can build a pipeline that gives its first answer quickly and tests two versions of Python. You can also set a rule that keeps a red change out of main.",
    "before": [
        {"id": "d24", "idea": "A workflow has jobs, a job is one new machine, and its steps go from top to bottom."},
        {"id": "d23", "idea": "A change comes into main through a pull request, and a rule on main can refuse a push."},
        {"id": "d19", "idea": "The command `docker build` makes an image from a Dockerfile."}],
    "warmup": {
        "q": "A pipeline has the jobs `lint`, `test` and `build`. `build` needs the other two. The rule on main requires only `build`. A test is red on a pull request. What happens with the merge?",
        "options": ["It is closed, because `build` did not run", "It is open, because a skipped `build` counts as passed", "It is closed, because one check is red", "GitHub starts the test again"],
        "answer": 1,
        "why": "GitHub skips `build`, because a job that it needs is red. The documentation says that a skipped job reports success. So the rule sees no problem. Require `lint` and the tests by name too."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the pipeline with the inspection of a car. The style check is the lamps, the tests are the brakes, and the build of the image is the engine. A good hall begins with the lamps, because this takes seconds. The rule on main is the stamp: without it, the car does not go on the road. This picture stops at one place: one car goes through the hall alone. The jobs of a pipeline start at the same time on different machines.",
    "in_your_world": "Open a pull request of a tool that you use on GitHub, and look at the box with the checks. The first name is frequently `lint`, and names with brackets, such as `test (3.13)`, come from a matrix. The word Required stands beside the checks that the rule asks for. GitLab has the same parts under other names: jobs, `needs`, `parallel: matrix`, `cache` and `artifacts`.",
    "mistake": "The usual mistake is a rule that requires only the last job. It looks correct, because this job needs all others, and it works on each green day. On the first red test, GitHub skips the last job and counts it as passed, and the merge is open. Make one test red on purpose after each change of the rule, and look if the merge is closed.",
    "compare": {
        "title": "Three pipelines for the same checks",
        "head": ["Question", "One job, slow first", "One job, quick first", "Three jobs and a rule"],
        "rows": [["When does a style fault answer?", "At the end", "At the start", "At the start"],
                 ["Two faults in one change", "You see the first one", "You see the first one", "You see a fault in lint and in the tests"],
                 ["How many machines?", "One", "One", "Four, with a matrix of two"],
                 ["Can a red change go into main?", "Yes", "Yes", "No"]],
        "note": "A rule also works with one job. Then it needs only one name. Split the job when one check is much slower than the others."},
    "worked": {
        "title": "Be GitHub for one red pull request",
        "steps": [
            {"say": "A pull request has the wrong discount of 20 percent. The workflow has `lint`, `test` with 3.13 and 3.14, and `build` with `needs: [lint, test]`."},
            {"say": "Which jobs start first? `lint` has no `needs`, and `test` has none. The matrix makes two jobs from `test`. So three jobs start at the same time."},
            {"say": "`ruff` finds no fault and gives back 0. `lint` is green."},
            {"say": "In both test jobs, the test asks for 18.00 dollars and gets 16.00. `pytest` gives back 1, so both jobs are red. The step with the report still runs, because of its condition.",
             "code": "FAILED test_app.py::test_page_shows_the_discount\n1 failed, 2 passed", "lang": "text"},
            {"say": "`build` needs `test`, and `test` is not green. You do not start `build`. Its result is: skipped."},
            {"say": "Now the rule. A rule with only `build` finds a skipped check, which is good: the merge is open. A rule with four names finds two red ones: the merge is closed.",
             "code": "the rule asks for: lint, test (3.13), test (3.14), build\nmerge: closed, because of test (3.13), test (3.14)", "lang": "text"}]},
    "lab": {
        "title": "Find four faults in a pipeline", "minutes": 20,
        "files": ["labs/ci-pipeline/task/ci.yml", "labs/ci-pipeline/task/main-rule.json", "labs/ci-pipeline/practice_runner.py"],
        "run": "cd ~/pipeline/bookshop\ncp ../task/ci.yml .github/workflows/ci.yml\ngit commit -am \"The pipeline of another team\"\nuv run ../practice_runner.py . --rule ../task/main-rule.json",
        "steps": ["Run the commands above in the folder `bookshop`, on the branch `free-delivery`. The code is good, but one test job is red. Write down why.",
                  "Repair this fault, make a commit, and run the last command again.",
                  "Set `PERCENT = 20` in `discount.py`, make a commit, and run it again. Three things are wrong now: a report is missing, `build` did too much, and the merge is open.",
                  "Repair the three faults in `.github/workflows/ci.yml` and in `../task/main-rule.json`. Run the last command again.",
                  "Take the wrong discount back, and make a last commit."],
        "hints": ["The first fault: the two jobs of the matrix want to keep a file with the same name.",
                  "The report and the build: compare your file with the parts about the report and about the three jobs. One line is missing in each place.",
                  "The merge: count the names in the rule, and count the jobs in the table."],
        "done_when": "With the wrong discount, both reports are there, `build` is skipped and the merge is closed. With the correct discount, all is green and the merge is open."},
    "drill": {
        "title": "Write the three jobs from memory", "minutes": 8,
        "prompt": "Close this page. Write the part `jobs` of a pipeline: `lint` with ruff, `test` with two versions of Python and a report, and `build` that waits for both. Then compare it with the answer. The answer is the complete file.",
        "answer": {"lang": "yaml", "src": code("ci.yml")}},
    "recap": ["People do not wait for a slow result, and a red check does not stop a merge by itself.",
              "Quick checks go first. With `needs`, the slow job starts only when they are green.",
              "A matrix makes one job for each version, and each job has its own name.",
              "A cache saves downloads. Its key changes when the list of packages changes.",
              "An artifact keeps a result after the machine goes. Its step needs `!cancelled()` for a red test.",
              "A ruleset stops a red merge only if it names each check, because a skipped check counts as passed."],
    "quiz": [
        {"q": "Your pipeline has one job: build the image (12 minutes), tests (6 minutes), style check (20 seconds). Most red runs come from the style check. What do you change first?",
         "options": ["Add a cache for the packages", "Add a second version of Python", "Move the style check in front of the other two", "Set a longer time limit"],
         "answer": 2, "why": "The most frequent fault now comes after 18 minutes. As the first step, the same check answers in less than a minute, and the job stops there. This change costs nothing."},
        {"q": "You add Python 3.15 to the matrix and remove 3.13. The rule on main stays as it is. The next pull request has only green checks, but the merge is closed. Why?",
         "options": ["The rule waits for `test (3.13)`, and this job does not exist any more", "The cache has the key of the old version", "A matrix needs two versions that follow each other", "GitHub does not know Python 3.15"],
         "answer": 0, "why": "The version is a part of the name of the check. A required name that no job has never gets a result, so GitHub waits for it. Change the names in the rule when you change the matrix."},
        {"q": "A test is red, and you want its report. The step that uploads the report is gray. What is missing?",
         "options": ["The option `--junitxml`", "A longer `retention-days`", "A second job with `needs: test`", "The line `if: ${{ !cancelled() }}` at this step"],
         "answer": 3, "why": "After a red step, GitHub does not start the next steps, if they have no condition of their own. With `!cancelled()`, the step also runs after a failure."},
        {"q": "You change one version in `requirements-dev.txt`. What does the cache of `pip` do in the next run?",
         "options": ["It gives the old files, and the job uses the old version", "The key is different, so the run uses an older cache as a start and downloads only what is new", "It is red, because the key does not fit", "It is the same, because a cache stays for 7 days"],
         "answer": 1, "why": "A part of the key is the hash of this file. No cache has the new key, so the action takes one with the same start: same system, same Python. `pip` always installs the version from the list."},
        {"q": "A workflow has the step `run: ruff check . | tee style.txt`. Ruff finds a fault, but the step is green. Which number did GitHub read?", "from": "d15",
         "options": ["The number of faults", "The exit code of `ruff`, which is 1", "The exit code of `tee`, the last command of the pipe", "No number, because the output is in a file"],
         "answer": 2, "why": "A pipe gives back the exit code of its last command, and `tee` ends with 0. With `shell: bash`, GitHub starts the shell with the option `pipefail`, and then the step is red."}],
    "terms": [
        {"term": "CI pipeline", "plain": "The row of checks that each change goes through before the merge."},
        {"term": "Lint", "plain": "A check that reads the code and does not start it."},
        {"term": "Matrix", "plain": "A list of values. GitHub makes one job for each value from one text."},
        {"term": "Cache", "plain": "Files that GitHub keeps from one run for the next one, to save time."},
        {"term": "Cache key", "plain": "The name of a cache. A part of it comes from the list of packages."},
        {"term": "Artifact", "plain": "A file that a job saves at GitHub before its machine goes away."},
        {"term": "Required check", "plain": "A check that must pass before the merge, because a rule names it."},
        {"term": "Ruleset", "plain": "A list of rules on GitHub for a branch, for example main."}],
    "commands": [
        {"cmd": "ruff check .", "what": "Look for faults in the Python files of this folder."},
        {"cmd": "ruff check --fix .", "what": "Repair the faults that ruff can repair safely."},
        {"cmd": "actionlint", "what": "Look for faults in the workflow files before you push them."},
        {"cmd": "gh pr checks --watch", "what": "Follow all checks of your pull request until they end."},
        {"cmd": "gh run view --log-failed", "what": "Show the log of the red steps only."},
        {"cmd": "gh run download", "what": "Get the artifacts of a run."},
        {"cmd": "gh ruleset check main", "what": "Show the rules that GitHub uses for the branch main."},
        {"cmd": "gh pr merge --auto --squash", "what": "Let GitHub do the merge when all requirements are complete."}],
    "explain_back": {
        "prompt": "A teammate says: \"We have CI on each pull request, so main cannot break.\" Explain what is missing.",
        "answer": "CI only shows a result. It does not stop the merge. When the checks are slow, people merge before the end, and the red result comes too late. We need quick checks first, so that people see the answer. We also need a ruleset on main that names each check. Then a red change cannot go in, also on a busy day."},
    "interview": [
        {"q": "How do you make a slow pipeline quicker?",
         "a": "First I measure each check. I put the quick checks first, so that a small fault answers in seconds. I split the job, so that checks run at the same time, and the slow one waits with `needs`. Then I look at the downloads and add a cache, and I compare the times again. Old runs of the same branch stop with `concurrency`."},
        {"q": "What is the difference between a cache and an artifact?",
         "a": "A cache has files that I can get again, for example packages. It makes the next run quicker, and the job must also work without it. An artifact is a result of this run, for example a test report or a program. A person or another job uses it, and if it is missing, it is lost."},
        {"q": "Your rule on main requires only the last job. Why is this a risk?",
         "a": "The last job needs the others. When one of them is red, GitHub skips the last job, and a skipped check counts as passed. So the merge is open with red tests. I require each check by name. Or I add one last job that always runs, and it is red when another job was not green."},
        {"q": "When do you use a matrix, and when not?",
         "a": "I use it when the same checks must pass in more than one place, for example two versions of Python that we support. I set `fail-fast: false` to see all results. I do not use it for versions that nobody uses, because each value is one more job that costs time and must stay green."}],
    "deeper": {"minutes": 6, "body": """The names of a matrix change with each new version, and you must change the rule each time. Many teams put one more job at the end, and the rule names only this one:

```yaml .github/workflows/ci.yml:2
  all-green:
    if: ${{ always() }}
    needs: [lint, test, build]
    runs-on: ubuntu-latest
    timeout-minutes: 5
    steps:
      - name: Each job must be green
        if: >-
          ${{ contains(needs.*.result, 'failure')
          || contains(needs.*.result, 'cancelled')
          || contains(needs.*.result, 'skipped') }}
        run: exit 1
```

The line `if: ${{ always() }}` is the important one. It starts this job also when a job before it is red. So GitHub cannot skip it, and the open door of the film stays closed. On GitHub, a red `test (3.13)` gave a skipped `build` and a red `all-green`.

The ruleset has one more choice: Require branches to be up to date before merging. Then a branch must have the newest `main` before the merge. It finds two changes that are green alone and red together, as in the lesson [Pull requests and code review](#d23). The price is one more run each time that `main` moves. Use it when your pipeline is quick.

The image has a cache of its own. On a new machine, `docker build` begins with no layer. The actions of Docker can keep the layers in the cache of GitHub:

```yaml .github/workflows/ci.yml:7
      - uses: docker/setup-buildx-action@v4
      - uses: docker/build-push-action@v7
        with:
          context: .
          push: false
          tags: bookshop:ci
          cache-from: type=gha
          cache-to: type=gha,mode=max
```

With `push: false`, the step builds the image and sends it nowhere. For the small image of the shop, this gives nothing. On the test Mac, a build needed less than one second, with old layers and without them. The base image was on the computer already. The lesson [A Dockerfile that builds in seconds](#d19) explains layers."""},
    "sources": [
        {"title": "GitHub: workflow syntax", "url": SYN},
        {"title": "GitHub: the reference for caches", "url": GH + "reference/workflows-and-actions/dependency-caching"},
        {"title": "GitHub: problems with required checks", "url": PULLS + "troubleshooting-required-status-checks"},
        {"title": "GitHub: the rules of a ruleset", "url": RULES + "available-rules-for-rulesets"},
        {"title": "The source of setup-python: the key and the log of the cache", "url": "https://github.com/actions/setup-python/tree/main/src/cache-distributions"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d25.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d25.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n, d in {1: "ci-pipeline", 2: "bookshop", 3: "bookshop", 4: "bookshop", 5: "bookshop", 6: "bookshop", 7: "bookshop"}.items(): L["sections"][n - 1]["try"]["code"]["in"] = d
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
