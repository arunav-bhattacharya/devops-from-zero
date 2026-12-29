"""Lesson d26, "When does a step run?", one part for each chapter of the film. Run: python3 redo/brief/gen/d26.py

Each output comes from a run on the test Mac (macOS 27, Git 2.56, actionlint 1.7.12). The workflows ran in the practice runner of the lab, a model of the rule, and on GitHub: redo/brief/runs/d26/github/.
The scripts and the logs: redo/brief/runs/d26/ (film, extra, boxes). The film: videos/story/d26. The files of the reader: labs/when-a-step-runs.
The text obeys ASD-STE100. The page has the work at the desk.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d26_fig import LIMITFIG
LAB = ROOT.parent / "labs/when-a-step-runs"
code = lambda name: (LAB / name).read_text().rstrip()
V = "1.4.0-ci.0eaf411"
GH = "https://docs.github.com/en/actions/"
REF = GH + "reference/workflows-and-actions/"
SYN, EXP, CTX, CMD = REF + "workflow-syntax", REF + "expressions", REF + "contexts", REF + "workflow-commands"
assert V in (ROOT / "brief/runs/d26/film.log").read_text()


def job(name, file):
    """One job of a workflow file, with its name."""
    t = "\n" + code(file) + "\n"
    a = t.index(f"\n  {name}:\n") + 1
    rest = t[a:].split("\n\n")[0]
    return rest.rstrip()


RING1 = "      - name: Deploy\n" + code("repaired/deploy-1-alarm.yml").split("      - name: Deploy\n")[1]

S0 = """Look at the gray steps of a run, and not only at the red ones. A gray step can be correct, or it can be an alarm that never rings. These are the last two steps of the old file:

```yaml .github/workflows/deploy.yml:9
      - name: Deploy
        id: deploy
        timeout-minutes: 5
        env:
          DISCOUNT: "10"
          BREAK: ${{ inputs.break-deploy }}
        run: ./deploy.sh
      - name: Ring the alarm
        if: steps.deploy.outcome == 'failure'
        run: ./alarm.sh "The deploy failed"
```

`steps.deploy.outcome` is the result of the step with the id `deploy`. A step has one of four results:

| Result | In `gh` | What it means |
|---|---|---|
| `success` | `✓` | The step ran, and its exit code was 0 |
| `failure` | `X` | The step ran, and it ended with a fault |
| `cancelled` | `X` | Somebody stopped the run, or the job came to its time limit |
| `skipped` | `-` | Its condition said no, so it did not run |

Compare the alarm in two runs. In the lab, a good deploy and a broken deploy gave the same line:

```text
  - Ring the alarm
```

So a person who sees this line learns nothing. Only a failed run shows if an alarm works. The setting that was missing in the night is the variable `DISCOUNT`. The tests did not find this, because the test file brings its own `DISCOUNT`.

The lesson [Your first GitHub Actions workflow](#d24) explains the words workflow, job and step."""

S1 = """Say each condition aloud, with the hidden part in front. The runner of GitHub does the same with your text. In its source code, the new condition is `success() && (your text)`, if your text has no status function.

| You write | GitHub asks |
|---|---|
| No `if` | `success()` |
| `steps.deploy.outcome == 'failure'` | `success() && (steps.deploy.outcome == 'failure')` |
| `failure()` | `failure()` |
| `failure() && steps.deploy.outcome == 'failure'` | The same text, nothing is added |

The file `questions.yml` has one step for each function. We ran it three times on GitHub:

| Condition | Good run | After a fault | After a stop |
|---|---|---|---|
| `success()` or no `if` | runs | skipped | skipped |
| `failure()` | skipped | runs | skipped |
| `cancelled()` | skipped | skipped | runs |
| `always()` | runs | runs | runs |
| `!cancelled()` | runs | runs | skipped |

The documentation of GitHub recommends `!cancelled()` in place of `always()` for most work. A step with `always()` also starts after somebody stops the run. If it hangs, the run goes on until its time limit.

A job has a condition too, with the same hidden part. There, `success()` and `failure()` look at the jobs that it needs, and also at the jobs before those.

Three forms look correct and are wrong:

| You write | What happens |
|---|---|
| `if: ${{ steps.deploy.outcome }} == 'failure'` | Always true, because text stands beside the braces |
| `if: !cancelled()` | An error, because `!` has its own meaning in YAML. Write `${{ !cancelled() }}` |
| `if: steps.deploy.outcome == 'failure'` on a job | An error, because a job condition cannot read `steps` |

`actionlint` finds these three. It does not find the alarm of Sam, because his line is correct text with a wrong meaning."""

S2 = """Write `failure()` first, and then the exact step. This is the repaired file:

```yaml .github/workflows/deploy.yml:9
""" + RING1 + """
```

The second part decides which faults ring. When `Get the package` fails, the old version still runs, and nobody must get up. Do you want an alarm for each fault of the job? Then `failure()` alone is enough.

A deploy can also hang, and this is a different case. At the time limit of a job, GitHub cancels the job. A canceled job is not a failed job, so `failure()` says no. At the time limit of a step, the step is red. So give the deploy step a limit that is shorter than the limit of the job.

On GitHub, we tried both with a deploy that slept, and with shorter limits: one minute for the step, two for the job. The alarm ran only with the limit at the step.

`alarm.sh` prints its text. With an address in `ALARM_URL`, it also sends the text there. An alarm service gives you such an address. It is a secret, so it comes from the settings of the repository:

```yaml .github/workflows/deploy.yml:3
      - name: Ring the alarm
        if: failure() && steps.deploy.outcome == 'failure'
        env:
          ALARM_URL: ${{ secrets.ALARM_URL }}
        run: ./alarm.sh "The deploy failed"
```

Test the full way to the phone, not only the tick of the step. On GitHub, these two commands do the test:

```text
$ gh workflow run deploy.yml -f break-deploy=true
✓ Created workflow_dispatch event for deploy.yml at main
$ gh run watch
```

`gh` also prints the address of the run and two hints. `gh run watch` asks you which run you want to see. The first command works only when the file is on the default branch, for example `main`, and has `workflow_dispatch`."""

S3 = """Give the step an `id`, and write one line into the file `$GITHUB_OUTPUT`:

```yaml .github/workflows/deploy.yml:8
""" + job("version", "repaired/deploy-2-version.yml") + """
```

`GITHUB_SHA` is the id of the commit. The shell takes its first seven characters with `::7`. The two signs `>>` add a line at the end of a file.

GitHub gives each step more than one such file. Each one has a different reader:

| The step writes to | Who reads it |
|---|---|
| `$GITHUB_OUTPUT` | Later steps by its id and name, and other jobs through a job output |
| `$GITHUB_ENV` | All later steps of this job, as a variable, but not the step that writes it |
| `$GITHUB_STEP_SUMMARY` | A person, on the page of the run |
| The log | A person, but no step |

Three details save time:

- The name stands directly before the equals sign, with no space: `version=1.4.0`.
- An output is text. If a step writes `ready=true`, compare it with a text: `steps.check.outputs.ready == 'true'`.
- A step that did not run has no output. Then the value is empty, and an empty value is no error."""

S4 = """Name the job in `needs` before you read its value. These are the two ends of the way:

```yaml .github/workflows/deploy.yml:4,10,12
  version:
    runs-on: ubuntu-latest
    outputs:
      version: ${{ steps.make.outputs.version }}

  deploy:
    needs: [version, build]
    runs-on: ubuntu-latest
    env:
      VERSION: ${{ needs.version.outputs.version }}
    steps:
      - run: ./deploy.sh "$VERSION"
```

`deploy` needs `build`, and `build` needs `version`. This is not enough: `needs` has only the jobs that you name yourself. So `version` stands in the list too.

A break in this path is quiet, because GitHub reads a missing name as an empty text:

| What is missing | The value in `deploy` | `actionlint` |
|---|---|---|
| The lines `outputs:` in the job `version` | empty | finds it |
| `version` in the list `needs` | empty | finds it |
| The `id` of the step | empty | finds it |
| The line that writes to `$GITHUB_OUTPUT` | empty | finds nothing |

An expression, `${{ ... }}`, is ready before the shell starts. So its result is a part of your command, with all its signs. The lab has a small workflow for this. It prints one title in two ways:

```yaml .github/workflows/title.yml:2,7
      - name: The text goes into the command
        run: echo "${{ inputs.title }}"
      - name: The text goes through env
        if: ${{ !cancelled() }}
        env:
          TITLE: ${{ inputs.title }}
        run: echo "$TITLE"
```

With the title `New page"; echo "I am a command`, the practice runner printed this, and GitHub printed the same three lines:

```text
  ✓ The text goes into the command
      New page
      I am a command
  ✓ The text goes through env
      New page"; echo "I am a command
```

Titles, branch names, commit messages and comments can come from strangers. Give them to a step only with `env`, and put the variable in quotes."""

S5 = """Take the lines that repeat out of the jobs, and leave one line in their place. This is the complete composite action:

```yaml .github/actions/setup-app/action.yml:4,12
""" + code("tidy/setup-app/action.yml") + """
```

Each `run` in such a file needs the line `shell`. The path in `uses` is the folder, not the file. The step must come after `actions/checkout`:

```yaml .github/workflows/ci.yml:4
      - name: Get the code
        uses: actions/checkout@v7
      - name: Set up the shop
        uses: ./.github/actions/setup-app
```

A reusable workflow has its own start, `workflow_call`, and it names its inputs:

```yaml .github/workflows/deploy-to.yml:3
""" + code("tidy/deploy-to.yml").split("permissions:")[0].rstrip() + """
```

Two jobs of `deploy.yml` call it. A job that calls has no `runs-on` and no `steps`:

```yaml .github/workflows/deploy.yml:3,11
""" + job("test-server", "tidy/deploy.yml") + "\n\n" + job("shop", "tidy/deploy.yml") + """
```

| Question | Composite action | Reusable workflow |
|---|---|---|
| Where is it? | A folder with `action.yml` | A file in `.github/workflows` |
| Who uses it? | A step | A job |
| Can it have several jobs? | No | Yes |
| Can it read secrets? | No, give them as inputs | Yes, when the caller passes them |
| What does the log show? | One step | Each job and each step |

A called job has a new name on the page of the run: the calling job, a slash, and the called job, for example `shop / deploy`. When GitHub skips it, only `shop` stands there. In our runs, `gh run view --log` wrote `UNKNOWN STEP` in place of the names of its steps. If a rule on `main` asks for a check with the old name, change the rule too. The lesson [A CI pipeline that people wait for](#d25) shows this rule."""

S6 = """Begin with the email of GitHub, and add an alarm only when somebody must act before the morning. GitHub tells the person who started the run. You can set in your notification settings that it writes only after a failure.

| You want | Write |
|---|---|
| To know tomorrow that a run failed | Nothing, read the email |
| To wake somebody after a failed deploy | `if: failure()`, and the exact step |
| A test report after green and after red | `if: ${{ !cancelled() }}` |
| To clean up in each case | `if: always()`, with `timeout-minutes` |
| One value in two jobs | A step output and a job output |
| The same lines, for the third time | A composite action or a reusable workflow |

This command shows each condition that has the word failure but no status function:

```text
$ grep -nE "if:.*failure" .github/workflows/*.yml \\
    | grep -vE "(failure|always|cancelled) *\\("
```

In the lab, it finds the alarm of the old file. A line that it finds is not always a fault. A step with `continue-on-error: true` can fail, and the job stays green. Then a later step can ask for `steps.check.outcome == 'failure'` with no function, and this works.

A shared file has a price too. A reader must open two files to see one job, and a fault in the shared file is in all jobs at the same time. So change it on a branch."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


RUN = "uv run ../practice_runner.py . "
T0 = step("See the alarm that does not ring", 6,
    ["Open the folder `labs/when-a-step-runs` in the terminal. Run the first seven lines of the box. They make your copy of the shop, with the old workflow.",
     "Run the next line. The practice runner does the workflow of your last commit on your computer. It needs no account.",
     "Run the last line. It breaks the deploy on purpose. Compare the line of the alarm in the two runs."],
    "First: `✓ Deploy` and `- Ring the alarm`. Then: `X Deploy` with `KeyError: 'DISCOUNT'`, and again `- Ring the alarm`. Stay in this terminal for the next boxes.",
    "mkdir ~/alarm && cp -R . ~/alarm\ncd ~/alarm/bookshop\nmkdir -p .github/workflows\ncp ../deploy-old.yml .github/workflows/deploy.yml\ncp ../ci.yml ../questions.yml ../title.yml .github/workflows\ngit init -b main\ngit add . && git commit -m \"The shop with its deploy\"\n" + RUN + "deploy.yml\n" + RUN + "deploy.yml -f break-deploy=true")
T1 = step("Ask the four questions", 5,
    ["Open `.github/workflows/questions.yml` in your editor. Write down which steps run when the first step fails.",
     "Run the first line of the box: a good run. The option `--why` shows the full question of each step, also the hidden part.",
     "Run the second line: the first step fails. Compare the result with your list.",
     "Run the last line. It plays a person who stops the run in the first step."],
    "The step `The wrong alarm` is skipped in all three runs. Its question is `success() && (steps.work.outcome == 'failure')`. After the fault, `failure`, `always` and `not cancelled` run. After the stop, only `cancelled` and `always` run.",
    RUN + "questions.yml --why\n" + RUN + "questions.yml -f break-work=true --why\n" + RUN + "questions.yml --stop-at \"Do the work\"")
T2 = step("Repair the alarm, and prove it", 5,
    ["Open `.github/workflows/deploy.yml`. In the step `Ring the alarm`, write `failure() && ` in front of `steps.deploy.outcome`.",
     "Run the first line of the box. No output means that the file is correct.",
     "Run the next two lines. They commit the repair and break the deploy again.",
     "Run the last line: a good run."],
    "After the broken deploy: `✓ Ring the alarm` and `ALARM: The deploy failed`. After the good run: `- Ring the alarm`. Now the gray line is right.",
    "uvx --from actionlint-py actionlint\ngit commit -am \"Ring after a failed deploy\"\n" + RUN + "deploy.yml -f break-deploy=true --why\n" + RUN + "deploy.yml")
T3 = step("Be the runner for one step", 4,
    ["Run the first two lines of the box. They do the work of the runner: they make an empty file and give the id of your commit.",
     "Run the third line. It is the command from the workflow.",
     "Run the last line, and read the file as the runner reads it."],
    "One line, for example `version=" + V + "`. The last seven characters are different for you, because your commit has a different id. The command itself printed nothing.",
    "export GITHUB_OUTPUT=$(mktemp)\nexport GITHUB_SHA=$(git rev-parse HEAD)\necho \"version=1.4.0-ci.${GITHUB_SHA::7}\" >> \"$GITHUB_OUTPUT\"\ncat \"$GITHUB_OUTPUT\"")
T4 = step("Send the version to the alarm", 7,
    ["Run the first three lines of the box. They bring the job `version` into the workflow. The last one shows each line that is new.",
     "Run the next two lines, and find the version in the text of the alarm.",
     "Run the last two lines. The first title is normal, and the second one has quote marks and a command."],
    "`ALARM: Version 1.4.0-ci.` with your seven characters, and `did not start`. With the second title, the first step prints two lines, and the last one is `I am a command`. The second step prints the title as it is.",
    "cp ../repaired/deploy-2-version.yml .github/workflows/deploy.yml\nuvx --from actionlint-py actionlint\ngit --no-pager diff -U0\ngit commit -am \"The alarm names the version\"\n" + RUN + "deploy.yml -f break-deploy=true\n" + RUN + "title.yml --log\n" + RUN + "title.yml --log -f 'title=New page\"; echo \"I am a command'")
T5 = step("Write the setup and the deploy one time", 7,
    ["Run the first four lines of the box. They make a branch and bring the shared files into it.",
     "Open `.github/workflows/deploy.yml`, and find the three lines with `uses: ./`.",
     "Run the next three lines. The jobs `lint` and `test` use the composite action.",
     "Run the last line. The deploy to the test server fails."],
    "In `ci.yml`, both jobs have one step `Set up the shop`. In the last run, `test-server / deploy` is red, its alarm rings and names the server `test`, and `shop` is skipped.",
    "git switch -c tidy\nmkdir -p .github/actions\ncp -R ../tidy/setup-app .github/actions/\ncp ../tidy/*.yml .github/workflows/\nuvx --from actionlint-py actionlint\ngit add . && git commit -m \"Write it one time\"\n" + RUN + "ci.yml\n" + RUN + "deploy.yml -f break-deploy=true")
T6 = step("Look for a quiet alarm in your own files", 5,
    ["Open a repository of your team in the terminal, and run the box there. Its three lines are one command.",
     "Look at each line that it shows. Say the full question with `success()` in front. Can it be true?",
     "Count the alarms that somebody has heard one time. The other ones are not tested.",
     "You have no such repository? Run the command in `~/alarm/bookshop`."],
    "No output, or a list of conditions that you must read. In the shop, the command finds one line: the step `The wrong alarm` in `questions.yml`.",
    "grep -nE \"if:.*failure\" \\\n  .github/workflows/*.yml \\\n  | grep -vE \"(failure|always|cancelled) *\\(\"")
T0["code"]["terminal"] = {"dir": "when-a-step-runs", "branch": ""}
T5["code"]["terminal"] = {"dir": "bookshop", "branch": "tidy"}

SECTIONS = [
    {"h": "The alarm that did not ring", "steps": [1, 3], "still": "3.96", "body": S0, "try": T0, "no_figure": "The film shows the run and the gray step. Four results with the same properties are a table.",
     "q": "Why was the step for the alarm skipped?",
     "next": "The condition looks right. What does GitHub ask?",
     "refs": [{"title": "GitHub: the steps context, outcome and conclusion", "url": CTX + "#steps-context", "kind": "docs"}]},
    {"h": "The hidden success()", "steps": [4, 8], "still": "7.96", "body": S1, "try": T1, "no_figure": "Five conditions in three kinds of run are a table.",
     "q": "The condition looks right. What does GitHub ask?",
     "next": "How do you write an alarm that rings, and how do you prove it?",
     "refs": [{"title": "GitHub: status check functions", "url": EXP + "#status-check-functions", "kind": "docs"},
              {"title": "The source of the runner: success() in front of a condition", "url": "https://github.com/actions/runner/blob/main/src/Sdk/DTPipelines/Pipelines/ObjectTemplating/PipelineTemplateConverter.cs", "kind": "docs"},
              {"title": "actionlint: the list of its checks", "url": "https://github.com/rhysd/actionlint/blob/main/docs/checks.md", "kind": "docs"}]},
    {"h": "An alarm that you can trust", "steps": [9, 10], "still": "10.96", "body": S2, "figure": LIMITFIG, "try": T2,
     "q": "How do you write an alarm that rings, and how do you prove it?",
     "next": "The alarm rings. How does it know which version failed?",
     "refs": [{"title": "GitHub: a time limit for a step", "url": SYN + "#jobsjob_idstepstimeout-minutes", "kind": "docs"},
              {"title": "GitHub: run a workflow by hand", "url": GH + "how-tos/manage-workflow-runs/manually-run-a-workflow", "kind": "docs"}]},
    {"h": "A value for the next step", "steps": [11, 12], "still": "12.96", "body": S3, "try": T3, "no_figure": "The film shows the file and its line. Four places with one reader each are a table.",
     "q": "How does a step give a value to others?",
     "next": "The next job has another machine. How does the value get there?",
     "refs": [{"title": "GitHub: workflow commands and environment files", "url": CMD, "kind": "docs"}]},
    {"h": "A value for the next job", "steps": [13, 16], "still": "16.96", "body": S4, "try": T4, "no_figure": "The film and the diagram show the path of the value. The part has the two ends of it and a table of breaks.",
     "q": "The next job has another machine. How does the value get there?",
     "next": "Three jobs have the same lines. Must each one keep its own copy?",
     "refs": [{"title": "GitHub: pass information between jobs", "url": GH + "how-tos/write-workflows/choose-what-workflows-do/pass-job-outputs", "kind": "docs"},
              {"title": "GitHub: script injections", "url": GH + "concepts/security/script-injections", "kind": "docs"}]},
    {"h": "Write it one time", "steps": [17, 19], "still": "18.96", "body": S5, "try": T5, "no_figure": "Two things with the same five questions are a table.",
     "q": "Three jobs have the same lines. Must each one keep its own copy?",
     "next": "Do you need all this for each workflow?",
     "refs": [{"title": "GitHub: reusable workflows and composite actions", "url": GH + "concepts/workflows-and-actions/reusing-workflow-configurations", "kind": "docs"},
              {"title": "GitHub: create a composite action", "url": GH + "tutorials/create-actions/create-a-composite-action", "kind": "docs"}]},
    {"h": "When you need it", "steps": [20, 22], "still": "22.96", "body": S6, "try": T6, "no_figure": "Six wishes with one answer each are a table.",
     "q": "Do you need all this for each workflow?",
     "next": "The workflow makes a package and gives it to a server. How do you give an image to other people, and how do they know that it is yours? The lesson [Publish an image safely](#d27) shows it.",
     "refs": [{"title": "GitHub: notifications for workflow runs", "url": GH + "concepts/workflows-and-actions/notifications-for-workflow-runs", "kind": "docs"}]},
]

L = {
    "id": "d26", "format": 2, "title": "When does a step run?", "minutes": 75, "film": "d26-concept", "terminal": {"dir": "bookshop", "branch": "main"},
    "lead": "Sam starts a deploy in the evening and goes home. At night, the new version does not start, and the shop is closed until the morning. The step for the alarm was there, but GitHub skipped it.",
    "goal": "By the end, you can write a condition that is true after a failure, and prove it. You can also send a value from one job to the next, and keep repeated lines in one file.",
    "before": [
        {"id": "d24", "idea": "A workflow has jobs, a job is one new machine, and its steps go from top to bottom."},
        {"id": "d25", "idea": "With `needs`, a job waits for other jobs, and it is skipped when one of them is red."},
        {"id": "d15", "idea": "A command ends with an exit code: 0 is good, each other number is a fault."}],
    "warmup": {
        "q": "The step `Deploy` has the id `deploy`, and it fails. The next step has the line `if: steps.deploy.outcome == 'failure'`. Does this step run?",
        "options": ["Yes, because the result is failure", "Yes, but only on the branch main", "No, because GitHub puts `success()` in front of the condition", "No, because a condition cannot read the result of a step"],
        "answer": 2,
        "why": "GitHub adds `success()` to each condition that has no status function. After a failed step, `success()` is false, so the full question is false. Write `failure()` in front, and the step runs."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the conditions with three lamps in a stairwell. The normal lamp is on while the power is good: `success()`. The emergency lamp comes on only if the power fails: `failure()`. The exit sign is always on: `always()`. The alarm of Sam is an emergency lamp behind the normal lamp, so it can never come on. This picture stops at one place: a lamp can come on at any time, but a step gets only one turn.",
    "in_your_world": "Open the page Actions of a project on GitHub, and click a red run. The gray steps under the red one had the hidden `success()`. A step that ran after the red one has its own condition. GitLab has the same idea with one word for a job: `when: on_success`, `when: on_failure` and `when: always`. In Jenkins, the block `post` has the parts `success`, `failure` and `always`.",
    "mistake": "The usual mistake is a condition that names the fault but not the function: `if: steps.deploy.outcome == 'failure'`. It reads well, no tool finds a fault in it, and in each good run it is gray, as it must be. It fails on the one night when you need it. Break the step on purpose after each change of the alarm, and look for the tick.",
    "compare": {
        "title": "Three conditions for the same alarm",
        "head": ["What happens", "Only the outcome", "Only failure", "Both"],
        "rows": [["All is good", "quiet", "quiet", "quiet"],
                 ["The deploy fails", "quiet, and this is the fault", "rings", "rings"],
                 ["The package is missing, and the old shop runs", "quiet", "rings", "quiet"],
                 ["Somebody stops the run", "quiet", "quiet", "quiet"]],
        "note": "Only the outcome is the old line of Sam. Both is his repaired line. The last row has a reason: the person who stops a run knows about it. For an alarm in this case too, add `cancelled()` with `||`."},
    "worked": {
        "title": "Be GitHub for one failed deploy",
        "steps": [
            {"say": "Sam starts `deploy.yml` with `break-deploy=true`. The workflow has the jobs `version`, `build` and `deploy`, and the repaired alarm."},
            {"say": "`version` needs nothing, so it starts first. Its step writes one line, and the job output takes the value from it.",
             "code": "version=" + V, "lang": "text"},
            {"say": "`build` needs `version`, and `version` is green. You put the value into `VERSION`, and then the shell packs the shop.",
             "code": "bookshop-" + V + ".tar.gz", "lang": "text"},
            {"say": "In `deploy`, the first two steps have no `if`. The question is `success()`, and the answer is yes. The step `Deploy` has the same question, and it runs too.",
             "code": "Server: test. The old version stops.\nThe new version starts: " + V + ".\nKeyError: 'DISCOUNT'\nThe shop does not answer.\nProcess completed with exit code 1.", "lang": "text"},
            {"say": "The exit code is 1, so the outcome of `deploy` is failure. From now on, `success()` is false in this job, and `failure()` is true."},
            {"say": "The last step has a status function, so you add nothing. `failure()` is true, and the outcome is failure. Both are true, and the step runs.",
             "code": "ALARM: Version " + V + " did not start", "lang": "text"}]},
    "lab": {
        "title": "Find four faults in a deploy", "minutes": 20,
        "files": ["labs/when-a-step-runs/task/deploy.yml", "labs/when-a-step-runs/task/solution.yml", "labs/when-a-step-runs/practice_runner.py"],
        "run": "cd ~/alarm/bookshop\ngit switch main\ncp ../task/deploy.yml .github/workflows/deploy.yml\ngit commit -am \"The deploy of another team\"\nuv run ../practice_runner.py . deploy.yml",
        "steps": ["Run the commands above in the folder `bookshop`. The code is good, but the deploy is red. Read the message of `tar`: which part of the name is missing?",
                  "Run `actionlint`. It shows the path of the version. Repair the two faults that break this path, make a commit, and run the last command again.",
                  "Now the deploy is green. Break it on purpose with `-f break-deploy=true`. Two steps are gray, and `actionlint` says nothing about them.",
                  "Repair the two conditions. Make a commit, and run the broken deploy and the good deploy again."],
        "hints": ["The version leaves its job only through a job output. Compare the job `version` with the part about the next step.",
                  "The job `deploy` reads `needs.version`. Look at the list in its line `needs`.",
                  "An alarm runs after a fault. A log is useful after a good run and after a fault. These are two different functions."],
        "done_when": "After the broken deploy, `Keep the log of the shop` and `Ring the alarm` have a tick, and the alarm names the version. After the good deploy, the log is kept and the alarm is gray."},
    "drill": {
        "title": "Write the job with the alarm from memory", "minutes": 8,
        "prompt": "Close this page. Write the job `deploy`. It needs `version` and `build`, and it puts the version into a variable. It deploys, and it rings only after a failed deploy. Then compare it with the answer.",
        "answer": {"lang": "yaml", "src": job("deploy", "repaired/deploy-2-version.yml")}},
    "recap": ["Each step has a condition. With no `if`, it is `success()`: all steps before were good.",
              "GitHub also puts `success()` in front of your own condition, if it has no status function.",
              "An alarm needs `failure()`. A report needs `!cancelled()`. A deploy never needs `always()`.",
              "A step output goes into `$GITHUB_OUTPUT`. A job output takes it to the jobs that name this job in `needs`.",
              "GitHub fills in each expression before the shell starts. So text from strangers goes through `env`.",
              "Repeat some steps: a composite action. Repeat a full job: a reusable workflow."],
    "quiz": [
        {"q": "A nightly job makes a backup and then copies it to another place. A last step must send a message if the copy fails. Which condition is right?",
         "options": ["`if: failure() && steps.copy.outcome == 'failure'`", "`if: steps.copy.outcome == 'failure'`", "`if: always()`", "`if: ${{ steps.copy.outcome }} == 'failure'`"],
         "answer": 0, "why": "The function `failure()` takes the place of the hidden `success()`. The second condition can never be true. The third one sends a message each night. The last one is always true, because text stands beside the braces."},
        {"q": "The job `test` is green, and the job `deploy` needs only `build`. It reads `needs.test.outputs.count`. What does it get?",
         "options": ["The value, because all jobs are in one workflow", "An error that stops the job", "The value of the last run", "An empty text, because `test` is not in its list `needs`"],
         "answer": 3, "why": "`needs` has only the jobs that the job names itself. A missing name gives an empty text and no error in the run. `actionlint` finds it before you push."},
        {"q": "A workflow has the line `run: echo \"Branch ${{ github.head_ref }}\"`. A stranger opens a pull request from a branch with a quote mark and a command in its name. What happens?",
         "options": ["GitHub refuses such a name", "The shell runs the command, because the name is a part of the line", "The name is printed as it is", "The step is skipped"],
         "answer": 1, "why": "GitHub puts the name into the line before the shell starts. The quote mark ends the text, and the rest is a command. Give the name to the step with `env`, and print the variable."},
        {"q": "Five workflows get Node.js, install the packages and set up a cache. All three steps are the same, and each job then does different work on the same machine. What fits?",
         "options": ["A reusable workflow, because five workflows use it", "A job output with the packages", "A composite action, because some steps of a job repeat", "One large workflow with `always()`"],
         "answer": 2, "why": "The steps must run on the machine of each job, because the next steps need the packages there. A reusable workflow brings its own machine, and it goes away at the end."},
        {"q": "The jobs `lint` and `test` are red and green. `build` has `needs: [lint, test]` and no `if`. A rule on main requires only `build`. Is the merge open?", "from": "d25",
         "options": ["No, because `lint` is red", "Yes, because `build` is skipped, and GitHub counts this as passed", "No, because `build` did not run", "Yes, because `test` is green"],
         "answer": 1, "why": "`build` has the hidden `success()`, so it is skipped after a red job. For the rule, a skipped check is a passed check. Put the names of all checks into the rule."}],
    "terms": [
        {"term": "Condition", "plain": "A question in front of a step or a job. If the answer is no, GitHub skips it."},
        {"term": "Status function", "plain": "A question about what happened before: success, failure, cancelled or always."},
        {"term": "Input", "plain": "A value that a person or another workflow gives for one run."},
        {"term": "Expression", "plain": "A small formula between ${{ and }}. GitHub puts its result into the text."},
        {"term": "Step output", "plain": "A value that a step writes into the file GITHUB_OUTPUT for others."},
        {"term": "Job output", "plain": "A value that a job gives to the jobs that need it."},
        {"term": "Composite action", "plain": "Some steps in one file, used as one step."},
        {"term": "Reusable workflow", "plain": "A full workflow that a job of another workflow calls."}],
    "commands": [
        {"cmd": "gh workflow run deploy.yml", "what": "Start a workflow by hand."},
        {"cmd": "gh workflow run deploy.yml -f break-deploy=true", "what": "Start it with a value for an input."},
        {"cmd": "gh run watch", "what": "Follow the steps of a run until it ends."},
        {"cmd": "gh run view --log", "what": "Read the full log of a run that you choose."},
        {"cmd": "actionlint", "what": "Look for faults in the workflow files before you push them."},
        {"cmd": "echo \"name=value\" >> \"$GITHUB_OUTPUT\"", "what": "Write a step output, inside a workflow."}],
    "explain_back": {
        "prompt": "A teammate says: \"Our alarm works. In each run I see that step, and it is gray because nothing failed.\" Explain what the gray step proves, and what you do next.",
        "answer": "It proves nothing. A step is gray when its condition is false. This happens in a good run, and it also happens when the condition can never be true. GitHub puts `success()` in front of a condition with no status function, so an alarm can stay gray after a failure. I look for `failure()` in the line. Then I break the deploy on a test server and wait for the message on the phone."},
    "interview": [
        {"q": "A cleanup step does not run when a test fails. What do you look at?",
         "a": "First the condition of the step. With no `if`, it has the hidden `success()`, and after a failure this is false. For a cleanup I write `!cancelled()`, or `always()` with a limit of five minutes if it must also run after a stop. Then I make a test fail on purpose and look if the step has a tick."},
        {"q": "How do you pass a value from one job to another in GitHub Actions?",
         "a": "The step gets an id and writes `name=value` into the file `GITHUB_OUTPUT`. The job has `outputs`, which takes the value from the step. The other job names the first one in `needs` and reads `needs.job.outputs.name`. The value is text. For a file I use an artifact, and for a password I use a secret."},
        {"q": "What is the risk of an expression in a `run` line?",
         "a": "GitHub puts the result into the command before the shell starts. The text can come from outside, for example the title of a pull request. A quote mark in it can end my text and start a new command. That command then runs with the rights of my job. I give the value to the step with `env` and use the variable in quotes."},
        {"q": "When do you use a composite action, and when a reusable workflow?",
         "a": "A composite action is for steps that repeat inside jobs, for example the setup of a language. They run on the machine of the job. A reusable workflow is for full jobs that repeat, for example the same deploy for test and production. It has its own machines and it can read secrets. For two copies of three lines, I leave them as they are."}],
    "deeper": {"minutes": 6, "body": """An alarm in the same job has one weak point: if the machine of the job dies, no later step runs on it. A job of its own has its own machine:

```yaml .github/workflows/deploy.yml:3
  alarm:
    needs: [version, build, deploy]
    if: failure()
    runs-on: ubuntu-latest
    timeout-minutes: 5
    env:
      VERSION: ${{ needs.version.outputs.version }}
    steps:
      - name: Get the code
        uses: actions/checkout@v7
      - name: Ring the alarm
        run: ./alarm.sh "The deploy of $VERSION failed"
```

For a job, `failure()` is true when one of the jobs before it failed. So this alarm also rings when `build` is red and `deploy` is skipped. On GitHub, a red test in `build` gave a skipped `deploy` and a tick at the alarm. The price: it cannot see which step failed, because `steps` belongs to one job.

A step that is permitted to fail has two results. With `continue-on-error: true`, its `outcome` is `failure`, but its `conclusion` is `success`. The status functions look at the job, and the job stays green. So `failure()` is false after such a step, and this is the one case where a condition with only `outcome` works.

GitHub removes a secret from an output. If a value looks like a secret of the repository, the job shows the warning `Skip output 'NAME' since it may contain secret`, and the next job gets an empty text. Pass the secret itself to each job that needs it.

Reusable workflows can call each other, but at most ten levels deep. One workflow file can call 50 different ones. The variables under `env` at the top of the calling file do not go into the called file, so give each value as an input."""},
    "sources": [
        {"title": "GitHub: expressions and status check functions", "url": EXP},
        {"title": "GitHub: contexts", "url": CTX},
        {"title": "GitHub: workflow commands", "url": CMD},
        {"title": "GitHub: reusable workflows and composite actions", "url": GH + "concepts/workflows-and-actions/reusing-workflow-configurations"},
        {"title": "GitHub: script injections", "url": GH + "concepts/security/script-injections"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d26.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d26.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n, d in {1: "when-a-step-runs", 2: "bookshop", 3: "bookshop", 5: "bookshop", 6: "bookshop"}.items(): L["sections"][n - 1]["try"]["code"]["in"] = d
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
