"""Lesson d27, "Publish an image safely", one part for each chapter of the film. Run: python3 redo/brief/gen/d27.py

Each output comes from a run on the test Mac (macOS 27, Git 2.56, Docker 29.5, actionlint 1.7.12, zizmor 1.33.1). The workflows ran in the practice runner of the lab, a model, and the release also on GitHub: redo/brief/runs/d27/github/.
The scripts and the logs: redo/brief/runs/d27/ (film, extra, boxes). The film: videos/story/d27. The files of the reader: labs/publish-safely.
gh actions-lock did not run, and the page says so: docs/stories/notes/d27.md, "To run". The text obeys ASD-STE100. The page has the work at the desk.
"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d27_fig import KEYFIG
LAB = ROOT.parent / "labs/publish-safely"
code = lambda name: (LAB / name).read_text().rstrip()
LOG = (ROOT / "brief/runs/d27/film.log").read_text()
LONG, KEY = "ZEdWaExXRnVaQzF3WVhCbGNpMHlOdz09Cg==", "tea-and-paper-27"
GOOD, BAD, HAND = "25d5812", "18d7642", "81c6f93d4bc991e510b342a00b419b3bb4efc5c6"
DIGEST = re.search(r"digest (sha256:\w{64})\n  ✓ Show", LOG)[1]
assert all(x in LOG for x in (LONG, KEY, GOOD, BAD, HAND))
GH = "https://docs.github.com/en/actions/"
SEC, HOW = GH + "reference/security/", GH + "how-tos/"
LOCKDOC, LOCKHOW = GH + "concepts/security/workflow-dependency-lockfiles", HOW + "secure-your-work/lock-workflow-dependencies"
ENVDOC = GH + "reference/workflows-and-actions/deployments-and-environments"
GHCR = "https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry"
ADV = "https://github.com/advisories/GHSA-mrrh-fwg8-r2c3"
RUN = "uv run ../practice_runner.py . "


def cut(file, start, end=None):
    """The lines of a file from one text to the line before another text."""
    t = code(file); a = t.index(start); a = t.rfind("\n", 0, a) + 1
    return t[a:t.rfind("\n", 0, t.index(end, a)) if end else len(t)].rstrip()


S0 = f"""Make a leaked key invalid first, and look for the cause after that. A new key does not help while the old one still opens the door. Then remove the log, but do not count on this: somebody can have a copy.

Mia compares two runs of the same commit. These are the steps of the last one in the practice runner:

```text
  ✓ Check the links   octo-org/link-check, {BAD} by the name
      link-check: no fault
      {LONG}
```

In the night before, the same step was the commit `{GOOD}`, and the last line was not there. The text at the end is base64, a form that writes data with letters and digits only. It is not a lock: each person can turn it back.

```text
$ echo {LONG} \\
    | base64 -d | base64 -d
{KEY}
```

The cause is in the old workflow. Two lines open the door:

```yaml .github/workflows/nightly.yml:6,11
{cut("nightly.yml", "jobs:", "      - name: Log in")}
```

- The key stands under `env` of the job, so each step of the job gets it.
- The step comes from another project by the name `v3`, so its owner decides which code runs.

`octo-org/link-check` is an invented project of the lab. The lesson [An image that is ready for the world](#d22) shows the same first action for a key in an image: make it invalid."""

S1 = f"""Ask for the commit behind a name before you trust the name. `git ls-remote` reads the names of a project on GitHub, with no account and no copy of the project:

```text
$ git ls-remote --tags https://github.com/docker/login-action \\
    v4 v4.7.0 v4.8.0
8aa5831fb8d48d8f76594c7ddde61ae58019f550	refs/tags/v4
{HAND}	refs/tags/v4.7.0
8aa5831fb8d48d8f76594c7ddde61ae58019f550	refs/tags/v4.8.0
```

This is the state of December 2026. The name `v4` has the commit of the newest release, so it moves with each release. After the version 4.9.0, you get a different first line.

A workflow can name an action in four ways:

| You write | Who can change the code | Example |
|---|---|---|
| A branch | Each person who can push to it | `@main` |
| A large version | The owner, with each release | `@v4` |
| A full version | The owner, but it is not usual | `@v4.7.0` |
| A commit id | Nobody | `@81c6f93d...` |

One kind of tag cannot move. An owner can switch on immutable releases. Then GitHub locks the tag of each new release to its commit. The releases of `docker/login-action` have this lock, but the name `v4` does not belong to a release, so it still moves.

The case of March 2025 is in the [GitHub Advisory Database]({ADV}): more than 23,000 projects, and bad names between 14 and 15 March. In March 2026, it happened again. A stranger moved 76 of the 77 version tags of a [scanner action](https://github.com/advisories/GHSA-69fq-xp46-6x23). After about 12 hours, they were right again."""

S2 = f"""Lock your actions with the lockfile. The security guide of GitHub now puts it in the first place. The commit id by hand is for a project that cannot use a lockfile. You need the program `gh`, and you must be signed in:

```text
$ gh extension install github/gh-actions-lock
$ gh actions-lock
$ git diff .github/workflows
```

The tool writes the file `.github/workflows/actions.lock`. This is one of its entries, with the real commit:

```yaml .github/workflows/actions.lock:4
dependencies:
    'docker/login-action@v4.7.0':
        ref: 'v4.7.0'
        commit: 'sha1-{HAND}'
        owner_id: 5429470
        repo_id: 287743349
```

We did not run this tool. The commands come from the documentation of GitHub, and the form of the entry comes from a public project of GitHub. In the box below, our practice runner writes a file with the same form.

The two numbers at the end belong to the account and to the project. So GitHub also sees if another person takes over the old name of a project.

Read the difference before you commit. The tool can also change your workflow, for example from `@v4` to the full version. Do not change the lockfile by hand. After each new `uses` line, start the tool again, or the run stops. The documentation shows the error `lockfile missing pin for ...`.

This is the way by hand. The version behind the `#` is only a note for people:

```yaml .github/workflows/release.yml:2
      - name: Log in to the registry
        uses: docker/login-action@{HAND} # v4.7.0
```

- Take the id from the project itself, and not from a copy of it (a fork).
- If `git ls-remote` shows a second line with `^{{}}` at its end, take the id of that line. The first one is the id of the tag, and not of the commit.

The lockfile has limits too:

| What you borrow | What fixes it |
|---|---|
| An action, and the actions inside it | The lockfile |
| A reusable workflow of another project | Its commit id, by hand |
| An image, for example in `container:` | Its digest, see [Images, layers and versions](#d18) |
| A package that a `run` line installs | The lockfile of that language |"""

S3 = f"""Give a job only the key that it needs, and only in the step that uses it. The new release has no stored key:

```yaml .github/workflows/release.yml:4,14
{cut("release.yml", "    environment: production", "      - name: Get the code")}
      ...
{cut("release.yml", "      - name: Log in to the registry", "      - name: Build and push")}
```

GitHub makes the `GITHUB_TOKEN` for each job. It works only in this project, and it ends with the job, or after 6 hours on a machine of GitHub.

With `permissions`, you say what it can do. If you name one right, all rights that you do not name are off. With no `permissions` at all, the setting of the project counts. In a new personal project, it can read the code and the packages. In an old one, it can be able to write everything, so write the lines in each workflow.

| `permissions` in the file | What the key can do |
|---|---|
| `contents: read` | Get the code |
| `packages: write` | Push an image to `ghcr.io` |
| `id-token: write` | Ask for a signed paper for a cloud |
| `permissions: {{}}` | Nothing |

Some secrets are necessary, for example the key of another company. Store them with `gh secret set NAME`. This command asks for the value, so it does not stay in the history of your shell. Then read a log as a stranger reads it. GitHub hides the exact text and some simple forms, but not each form. We printed an invented secret in a run on GitHub:

| What a step prints | What the log shows |
|---|---|
| `{KEY}` | `***` |
| The same, coded one time with base64 | `***` |
| The same, coded two times | `{LONG}` |

The line `persist-credentials: false` at the checkout is a small lock too. Without it, checkout keeps the key of the job on the disk for later steps."""

S4 = f"""An environment is a gate in front of a job. It is not the list of settings that a program reads. That list has the same name, environment.

Make the environment and its rule before you push the first tag. If a workflow names an environment that does not exist, GitHub makes it with no rule, and the job runs at once. This was the result in the practice runner with no rule:

```text
image
  environment production: no rule, so the job starts at once
```

GitHub did the same with our first tag: the job ran, and nobody was asked. After it, the settings had a new environment `production` with no rule.

On GitHub, an owner of the project does these steps one time:

1. Open `Settings`, then `Environments`, and make a new environment with the name `production`.
2. Switch on the required reviewers, and add the person who says yes.
3. Under the deployment branches and tags, choose the selected ones, and add a rule for tags with the name `v*`.

In the workflow, one line connects the job to the gate:

```yaml .github/workflows/release.yml:3,10
{cut("release.yml", "on:", "    permissions:")}
```

Then the release starts with three commands:

```text
$ git push
$ git tag -a v1.5.0 -m "The shop shows its version"
$ git push origin v1.5.0
```

`git push` alone does not send a tag, so the last line is necessary. The lesson [Pull requests and code review](#d23) shows these tags.

- One yes is enough, also when the rule has six people.
- After a no, the run fails with `The deployment was rejected or didn't satisfy other protection rules.` Nothing is pushed.
- A run waits 30 days at most.
- You work alone? Then do not switch on the rule against a review of your own run, or nobody can say yes.
- The secrets of an environment open only after the yes. So put a necessary key there, and not into the project.

While it waits, the page of the run shows `Waiting`, and at the job `production waiting for review`. The reviewer clicks `Approve and deploy` or `Reject`. We gave our yes and our no with the API of GitHub. So the names of these buttons and of the settings come from the documentation.

One limit is important: in the plans Free, Pro and Team, required reviewers work only in public projects."""

S5 = f"""Build one time, and give the result to all. This is the second half of the job:

```yaml .github/workflows/release.yml:3,11
{cut("release.yml", "      - name: Read the version", "      - name: Log in")}
      ...
{cut("release.yml", "      - name: Build and push")}
```

`GITHUB_REF_NAME` is the name of the tag, and `#v` takes the v away. The value goes to the next steps as a step output, see [When does a step run?](#d26).

The digest on the page of the run and the digest in the registry must be the same:

```text
$ docker buildx imagetools inspect \\
    ghcr.io/bookshop-example/shop:1.5.0
Name:      ghcr.io/bookshop-example/shop:1.5.0
MediaType: application/vnd.oci.image.index.v1+json
Digest:    {DIGEST[:47]}...
```

The name and the digest are examples from the test Mac. The media type is the one from GitHub: an index, a list with the image and a paper about its build. More lines come after it. Your digest is a different one. To start exactly this image, a server takes the digest in the place of the version:

```bash
docker run -d -p 8000:8000 \\
ghcr.io/bookshop-example/shop@{DIGEST}
```

Four things surprise people with `ghcr.io`:

| What you see | The cause, and what helps |
|---|---|
| `docker pull` is refused | The package is private. Make it public in the settings of the package |
| `no matching manifest for linux/arm64/v8` | GitHub built for Intel and AMD, and your Mac has an Apple processor. Write `--platform linux/amd64` after `docker pull` and `docker run` |
| The push is refused, but the job has `packages: write` | You pushed this package by hand before, so it does not belong to the project. Connect it to the project in the settings of the package |
| The name of the image is not valid | Your account has a capital letter, and an image name cannot have one. Write the name in small letters in the file |

Look at the sign of the package before you give its name to other people. The documentation says that a new package is private at first. But our public repository got a public package in its first run, and nobody changed a setting.

This job builds for one kind of processor. The lesson [An image that is ready for the world](#d22) adds the second one, and the scan."""

S6 = f"""Three things stay after the first release: a cloud key, new versions, and changes from strangers.

Begin with the key for a cloud. With OIDC, OpenID Connect, the job shows a signed paper, and the cloud gives a key back. GitHub signs the paper with its private key. The cloud gets the public key of GitHub from the internet and checks the signature. So no secret goes from one side to the other. For Amazon, it is one action and one more right:

```yaml .github/workflows/deploy.yml:3,6
    permissions:
      contents: read
      id-token: write
    steps:
      - name: Get a key for one hour
        uses: aws-actions/configure-aws-credentials@v6.3.3
        with:
          role-to-assume: ${{{{ vars.AWS_ROLE_ARN }}}}
          aws-region: eu-west-1
```

The rule on the side of Amazon must name your project and your environment. With a rule that is too wide, other projects get a key too. The lesson [Terraform on a real cloud](#d35) makes this rule.

For new versions, use Dependabot. This file makes Dependabot look each week. It waits until a version is seven days old:

```yaml .github/dependabot.yml:3,8
{code("dependabot.yml")}
```

In our practice repository, the first pull request came after about a minute: `Bump docker/login-action from 4.7.0 to 4.8.0`.

With no `cooldown`, Dependabot waits three days. For a locked workflow, it changes the lockfile in the same pull request. The documentation says this: our practice repository had no lockfile. For ids by hand, it changes the id and the note behind it. The runs of its pull requests get no secrets.

For changes from strangers, choose the event with care. Two events have almost the same name:

| | `pull_request` | `pull_request_target` |
|---|---|---|
| Whose workflow file runs? | The one of the pull request | The one of your main branch |
| Secrets for a stranger's pull request | No | Yes |
| The key of the job | Can only read | Can write, if you do not limit it |
| Good for | Tests and builds | A label or a comment |

The danger of the second one comes with a checkout of the pull request: then the code of a stranger runs beside your keys. GitHub now has a default rule that blocks this event in public projects. Do not switch the rule off to make a test green."""

S7 = """Begin with the file that has a secret. A workflow with no secret and no right to write can wait.

| Your case | What is enough |
|---|---|
| A private image for your own test | `docker push` from your laptop |
| A workflow with no secret | A version name of a project that you trust |
| A workflow with a secret or a right to write | The lockfile, and small `permissions` |
| Other people start your image | A tag, an environment with a reviewer, and the digest |
| A deploy into a cloud | OIDC, and no stored key |

This command shows each borrowed step that has only a name. The names stay in the workflow also with a lockfile, so look if `actions.lock` is there too:

```text
$ grep -nE "uses: +[^.].*@" .github/workflows/*.yml \\
    | grep -vE "@[0-9a-f]{40}"
```

A second tool is `zizmor`. It reads workflow files, needs no account, and knows the lockfile:

```text
$ uvx zizmor --offline .
```

For the old workflow of the shop, it finds four names with no lock, a missing `permissions`, and a checkout that keeps its key. For the new release with its lockfile, it finds nothing. `actionlint` finds nothing in the two files, because they are correct workflows.

A tool sees names and rights. It does not see that a key is stored for years, or that nobody must say yes. So read the file with two questions: which code runs here, and what can it open?"""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Let a name move, and lose a key", 8,
    ["Open the folder `labs/publish-safely` in the terminal.",
     "Do you have a container of your own with the name `registry` or `shop`? Give it a different name first, for example `docker rename registry my-registry`, because this lesson deletes both later.",
     "Run the first six lines of the box. They make your copy, a registry on your computer, the practice action and the old workflow.",
     "Run the next line. The practice runner does the workflow of the night. It needs no account.",
     "Run the next two lines. The first one plays the stranger: it moves the name v3. Compare the step `Check the links` in the two runs.",
     "Run the last line. It turns the long line back into text."],
    f"In the second run, all steps are green again, but the commit is `{BAD}`, and a long line is there. The last command prints `{KEY}`, the practice key of the shop. Stay in this terminal for the next boxes.",
    "mkdir ~/release && cp -R . ~/release\ncd ~/release/bookshop\ndocker run -d --name registry -p 5001:5000 registry:3.1.5\n../link-check/make.sh\nmkdir -p .github/workflows && cp ../nightly.yml .github/workflows\ngit init -b main && git add . && git commit -m \"Publish each night\"\n"
    + RUN + "nightly.yml\n../link-check/move.sh\n" + RUN + "nightly.yml\necho " + LONG + " | base64 -d | base64 -d")
T1 = step("Ask which commit a name has", 4,
    ["Run the first line. It shows the history of the practice action and the place of its label.",
     "Run the second line. It asks the same project from outside.",
     "Run the last command, which has two lines. It asks a real project on GitHub. Find the two names with the same commit."],
    f"The label `v3` is at `{BAD}`, the newer commit. In the real project, `v4` has the same commit as one of the full versions. It is a newer one than 4.8.0 if there was a release after December 2026.",
    "git -C ../actions/octo-org/link-check log --oneline --decorate\ngit ls-remote --tags ../actions/octo-org/link-check\ngit ls-remote --tags https://github.com/docker/login-action \\\n  v4 v4.7.0 v4.8.0")
T2 = step("Lock the steps, and move the name again", 6,
    ["Run the first line. It plays the owner, who repairs the project. This comes first, because a lock takes the commit of this moment.",
     "Run the next four lines. They change the old workflow for the two new ones, and make the lockfile.",
     "Open `.github/workflows/actions.lock`, and find the commit of `link-check`.",
     "Run the last three lines. They commit, move the name again, and start the check of the links."],
    f"The name v3 is at `{BAD}` again, but the run says `{GOOD} by the lockfile`. The long line does not come.",
    "../link-check/back.sh\ngit rm .github/workflows/nightly.yml\nmkdir -p .github/workflows\ncp ../links.yml ../release.yml .github/workflows\n" + RUN + "--lock\ngit add . && git commit -m \"Release with small keys and fixed steps\"\n../link-check/move.sh\n" + RUN + "links.yml")
T3 = step("Take one right away from the key", 5,
    ["Open `.github/workflows/release.yml`, and write `read` in the place of `write` behind `packages`.",
     "Run the first three lines of the box. They make a commit and a practice tag, and start the release.",
     "Read the red step. The login is green, because the key is a good one.",
     "Run the last line. It brings the right back."],
    "`X Build and push the image` with `denied: this key has no right to write packages`. The words are from the practice runner. GitHub says: `denied: installation not allowed to Write organization package`.",
    "git commit -am \"Try a smaller key\"\ngit tag v0.0.1\n" + RUN + "release.yml --tag v0.0.1 --review approve\ngit revert --no-edit HEAD")
T4 = step("Stand at the gate", 4,
    ["Open `environments.yml` in the folder above, and read the rule of the gate.",
     "Run the first two lines. The release starts with your tag, and stops at the gate.",
     "Run the last line. You are Max, and you say no."],
    "First `Waiting: Max must review this job (environment production)`, and no step runs. Then `Max: reject`, and again no step runs. The key of the job was never made.",
    "git tag -a v1.5.0 -m \"The shop shows its version\"\n" + RUN + "release.yml --tag v1.5.0\n" + RUN + "release.yml --tag v1.5.0 --review reject")
T5 = step("Publish 1.5.0, and look at it from outside", 6,
    ["Run the first line. Now Max says yes. Write down the first six signs of the digest.",
     "Run the second line. It asks the registry on your computer, which has the place of `ghcr.io` here.",
     "Run the next two commands. `sleep 2` waits two seconds, because the shop does not answer directly after the start. Read the first line of the page.",
     "Run the last line. It removes the container, and the registry stays for the next box."],
    "Two times the same digest, and then `Bookshop 1.5.0`. The digest is a different one than on this page, because your image has files with other times.",
    RUN + "release.yml --tag v1.5.0 --review approve\ndocker buildx imagetools inspect localhost:5001/bookshop-example/shop:1.5.0\ndocker run -d --name shop --pull always -p 8000:8000 \\\n  localhost:5001/bookshop-example/shop:1.5.0\nsleep 2; curl localhost:8000\ndocker rm -f shop")
T6 = step("Be Dependabot for one action", 5,
    ["Open `.github/workflows/release.yml`, and change `docker/login-action@v4.7.0` to `@v4.8.0`.",
     "Run the first two lines. The release stops, because the lockfile does not know this version.",
     "Run the next two lines. They make the entry, and show the change.",
     "Run the last two lines. They make a commit and a new version."],
    f"First `lockfile missing pin for docker/login-action@v4.8.0`. The lock tool also says that v3 moved, and it keeps `{GOOD}`. In the difference, the name and the commit of the login action are new. The last run is green.",
    "git commit -am \"Login action 4.8.0\" && git tag v1.5.1\n" + RUN + "release.yml --tag v1.5.1 --review approve\n" + RUN + "--lock\ngit --no-pager diff -U0\ngit commit -am \"Lock the new version\" && git tag v1.5.2\n" + RUN + "release.yml --tag v1.5.2 --review approve")
T7 = step("Find the names in your own workflows", 5,
    ["Open a repository of your team in the terminal, and run the box there. The first two lines are one command.",
     "Count the lines that it shows, and look for the file `actions.lock`.",
     "Choose the workflow that has a secret. Lock this one first.",
     "You have no such repository? Run the box in `~/release/bookshop`."],
    "A list of borrowed steps with only a name, and then the report of `zizmor`. In the shop, the first command shows five lines, and `zizmor` finds nothing, because the lockfile has all of them.",
    "grep -nE \"uses: +[^.].*@\" .github/workflows/*.yml \\\n  | grep -vE \"@[0-9a-f]{40}\"\nuvx zizmor --offline .")
T0["code"]["terminal"] = {"dir": "publish-safely", "branch": ""}

SECTIONS = [
    {"h": "Nobody changed a line", "steps": [1, 3], "still": "3.96", "body": S0, "try": T0, "no_figure": "The film shows the two logs beside each other. The part has the lines of the file that open the door.",
     "q": "How can a key get out when nobody changed a line?",
     "next": "The step has the same name as before. How can its code be different?",
     "refs": [{"title": "GitHub: secrets and what the log hides", "url": GH + "concepts/security/secrets", "kind": "docs"}]},
    {"h": "A name can move", "steps": [4, 7], "still": "7.96", "body": S1, "try": T1, "no_figure": "Four ways to name an action, with the same two questions, are a table.",
     "q": "The step has the same name as before. How can its code be different?",
     "next": "A name can move. What cannot move?",
     "refs": [{"title": "GitHub Advisory Database: the case of March 2025", "url": ADV, "kind": "docs"},
              {"title": "CISA: the alert about the same case", "url": "https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-github-action-cve-2025-30066", "kind": "docs"},
              {"title": "GitHub: immutable releases", "url": "https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases", "kind": "docs"}]},
    {"h": "Lock each borrowed step", "steps": [8, 9], "still": "9.96", "body": S2, "try": T2, "no_figure": "The film shows the way from the name to the lockfile. The part has the file, the commands and the limits.",
     "q": "A name can move. What cannot move?",
     "next": "The steps are fixed. What can they open if one of them is bad?",
     "refs": [{"title": "GitHub: workflow dependency lockfiles", "url": LOCKDOC, "kind": "docs"},
              {"title": "GitHub: lock the actions of a repository", "url": LOCKHOW, "kind": "docs"},
              {"title": "GitHub: secure use, third-party actions", "url": SEC + "secure-use#using-third-party-actions", "kind": "docs"}]},
    {"h": "Small keys", "steps": [10, 12], "still": "12.96", "body": S3, "figure": KEYFIG, "try": T3,
     "q": "What can a step open if it is bad?",
     "next": "The key is small. Who decides that the release starts?",
     "refs": [{"title": "GitHub: GITHUB_TOKEN", "url": GH + "concepts/security/github_token", "kind": "docs"},
              {"title": "GitHub: permissions in a workflow", "url": GH + "reference/workflows-and-actions/workflow-syntax#permissions", "kind": "docs"},
              {"title": "The source of the runner: the forms that it hides", "url": "https://github.com/actions/runner/blob/main/src/Runner.Common/HostContext.cs", "kind": "docs"}]},
    {"h": "A person says yes", "steps": [13, 14], "still": "14.96", "body": S4, "try": T4, "no_figure": "The film and the diagram show the gate. The part has the settings and their limits.",
     "q": "Who decides that a release starts?",
     "next": "Max said yes. What does the job do, and how do you check its result?",
     "refs": [{"title": "GitHub: deployments and environments", "url": ENVDOC, "kind": "docs"},
              {"title": "GitHub: manage environments", "url": HOW + "deploy/configure-and-manage-deployments/manage-environments", "kind": "docs"},
              {"title": "GitHub: review a deployment", "url": HOW + "deploy/configure-and-manage-deployments/review-deployments", "kind": "docs"}]},
    {"h": "From a tag to an image", "steps": [15, 17], "still": "16.96", "body": S5, "try": T5, "no_figure": "The film has the full path in one picture. Three surprises with a reason and a cure are a table.",
     "q": "How does a tag become an image, and how do you check it?",
     "next": "The first release is out. What changes in the next months?",
     "refs": [{"title": "GitHub: the container registry", "url": GHCR, "kind": "docs"},
              {"title": "GitHub: publish Docker images", "url": GH + "tutorials/publish-packages/publish-docker-images", "kind": "docs"}]},
    {"h": "Keep keys and steps fresh", "steps": [18, 20], "still": "20.96", "body": S6, "try": T6, "no_figure": "Two events with the same four questions are a table. The two files stand in the text.",
     "q": "What stays to do after the first release?",
     "next": "Do you need all this for each project?",
     "refs": [{"title": "GitHub: OpenID Connect", "url": GH + "concepts/security/openid-connect", "kind": "docs"},
              {"title": "GitHub: the options of Dependabot", "url": "https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference", "kind": "docs"},
              {"title": "GitHub: use pull_request_target safely", "url": SEC + "securely-using-pull_request_target", "kind": "docs"}]},
    {"h": "When you need it", "steps": [21, 23], "still": "22.96", "body": S7, "try": T7, "no_figure": "Five cases with one answer each are a table.",
     "q": "Do you need all this for each project?",
     "next": "The Bookshop is in Python, so its image needs only files. Code in Java or Kotlin must be compiled first. The lesson [What Gradle does](#d28) shows how.",
     "refs": [{"title": "zizmor: the list of its checks", "url": "https://docs.zizmor.sh/audits/", "kind": "docs"}]},
]

L = {
    "id": "d27", "format": 2, "title": "Publish an image safely", "minutes": 85, "film": "d27-concept", "terminal": {"dir": "bookshop", "branch": "main"},
    "lead": "The team of Mia changed nothing, and the pipeline was green. But a stranger moved the version name of a borrowed step. The new code printed the key of the shop into a public log.",
    "goal": "By the end, you can publish an image with locked steps, a key that ends with the job, and a person who says yes. You can also check from outside that it is the right image.",
    "before": [
        {"id": "d26", "idea": "A step output takes a value to the next step, and `env` takes it into a command."},
        {"id": "d24", "idea": "An action is a ready step with `uses`, and each job is a new machine."},
        {"id": "d18", "idea": "A tag of an image is a label that can move, and a digest comes from the content."}],
    "warmup": {
        "q": "Your workflow has the line `uses: docker/login-action@v4`. The last run was green, and nobody changed the file. Which code does the next run start?",
        "options": ["The same code as in the last run, because the file is the same", "The code that you tested, because GitHub keeps a copy", "The code that `v4` has at this moment, and this can be different", "None, because GitHub asks you after each change"],
        "answer": 2,
        "why": "`v4` is a tag, and its owner moves it with each release. GitHub looks up its commit in each run. Only a commit id fixes the code: in the lockfile, or in the line itself."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": f"The film compares a version name with the wine of the house. The line on the menu stays the same, and the cook decides which bottle stands behind it. So the same words can bring a different wine. The number on one bottle is the commit id: a guest who orders by the number gets this bottle or no bottle at all. The picture stops at one place. You can taste a wine and send it back, but a step runs at once, with your keys.",
    "in_your_world": "You know names that move from other places. `python:3.13-slim` in a Dockerfile is a name, and the digest behind it changes with each repair. A `package-lock.json` has the same idea as `actions.lock`. The first file says what you want, and the lock says exactly what you get. In GitLab, an `include` from another project can name a branch, a tag or a commit id.",
    "mistake": "The usual mistake is a gate that is not there. The workflow has the line `environment: production`, so the team believes that somebody must say yes. But nobody made the rule in the settings, and GitHub made an empty environment in the first run. The job starts at once, and no message comes. Push a practice tag such as `v0.0.1` first, and look for the word Waiting.",
    "compare": {
        "title": "Three ways to write the same borrowed step",
        "head": ["Question", "Only the name", "Id by hand", "Lockfile"],
        "rows": [["Which code runs?", "What the name has now", "This commit", "This commit"],
                 ["Actions inside an action", "Not fixed", "Not fixed", "Fixed"],
                 ["What do people read?", "`@v4`", "40 signs and a note", "`@v4.7.0`"],
                 ["What do you need?", "Nothing", "`git ls-remote`", "`gh` and an account"],
                 ["A new version", "Comes alone, not seen", "Pull request", "Pull request"]],
        "note": "For the two fixed ways, Dependabot opens the pull request. Fixed code is not good code: read what you lock, and take only projects that you trust."},
    "worked": {
        "title": "Be GitHub for the tag v1.5.0",
        "steps": [
            {"say": "Mia pushes the tag `v1.5.0`. You look into the workflow files of the commit behind this tag. `links.yml` starts on a push to main, so it does not match. `release.yml` has `tags: [\"v*\"]`, and it matches."},
            {"say": "The job `image` names the environment `production`. Its rule wants a yes from Max, so you start no machine and make no key.",
             "code": "Waiting: Max must review this job (environment production)", "lang": "text"},
            {"say": "Max says yes. You make a new `GITHUB_TOKEN` with the two rights of the job, and you start a new machine.",
             "code": "the key of this job: contents: read, packages: write", "lang": "text"},
            {"say": "`release.yml` is in the lockfile. So you do not ask which commit `v4.7.0` has now. You take the commit of the entry.",
             "code": "docker/login-action, 81c6f93 by the lockfile", "lang": "text"},
            {"say": "The version comes from the name of the tag, with no v. The job builds the image and pushes it. The registry answers with the digest.",
             "code": f"pushed ghcr.io/bookshop-example/shop:1.5.0\ndigest {DIGEST}", "lang": "text"},
            {"say": "The job ends, so you take the machine away and make the key invalid. The image, its version name and its digest stay in the registry."}]},
    "lab": {
        "title": "Find five dangers in a release", "minutes": 20,
        "files": ["labs/publish-safely/task/publish.yml", "labs/publish-safely/task/solution.yml", "labs/publish-safely/practice_runner.py"],
        "run": "cd ~/release/bookshop\ncp ../task/publish.yml .github/workflows/publish.yml\ngit add . && git commit -m \"The release of another team\"\ngit tag v1.6.0\n" + RUN + "publish.yml --tag v1.6.0",
        "steps": ["Run the commands above in the folder `bookshop`. The run is green, and one line of the log is a problem. Which one?",
                  "Run `uvx zizmor --offline .`. It finds four dangers of the same kind. Count them as one, and find the other four with your eyes.",
                  "Repair the file. Use commit ids by hand, and give the check of the links a job of its own.",
                  "Make a commit and the tag `v1.6.1`, and run the release with `--review approve`."],
        "hints": ["Two questions find all five: which code runs, and what can it open?",
                  "The commit id of a real action is in `by-hand/release.yml`. The good commit of `link-check` is in your `actions.lock`.",
                  "Compare the head of the job with `release.yml`: the gate is missing there, and the rights are too large."],
        "done_when": "The run without `--review` waits for Max. With his yes, the log has no long line, the key of the job can read the code and write packages, and `zizmor` finds nothing."},
    "drill": {
        "title": "Write the head of a safe release from memory", "minutes": 7,
        "prompt": "Close this page. Write a workflow up to the word `steps`. It starts with a version tag, and its jobs can only read the code. Its one job waits at the gate `production`, and this job can write packages. Then compare it with the answer.",
        "answer": {"lang": "yaml", "src": cut("release.yml", "name: release", "    steps:") + "\n    steps:"}},
    "recap": ["A version name of an action can move to other code, and the run stays green.",
              "Lock each borrowed step to its commit id: with `actions.lock`, or by hand if you cannot use it.",
              "The `GITHUB_TOKEN` ends with the job, and `permissions` says what it can do.",
              "An environment stops a job only if it has a rule in the settings.",
              "The digest tells you that the image in the registry is the one from your run."],
    "quiz": [
        {"q": "A bad step prints a secret into a public log at night. The secret is the `GITHUB_TOKEN` of the job. A stranger reads the log in the morning. What can the stranger do?",
         "options": ["Push to the registry until you make a new key", "Nothing, because this key ended with the job", "Read the code for 30 days", "Start a new run with this key"],
         "answer": 1, "why": "GitHub makes this key for one job and ends it with the job. A stored key is different: it is good until somebody makes it invalid."},
        {"q": "The workflow says `environment: production`. You push the first tag, and the job runs at once. What is the cause?",
         "options": ["The tag has no `v` at its start", "The job has the wrong `permissions`", "GitHub is slow with the first message", "Nobody made a rule for this environment in the settings"],
         "answer": 3, "why": "GitHub makes a missing environment by itself, with no rule. Then nothing stops the job. Make the environment and its reviewer first."},
        {"q": "Your `actions.lock` has an entry for `octo-org/link-check@v3`. A stranger moves `v3` to a new commit. What does the next run take?",
         "options": ["The commit in the lockfile", "The new commit, because the workflow says `v3`", "The newer one of the two commits", "No commit, the run waits for a review"],
         "answer": 0, "why": "For a workflow in the lockfile, GitHub takes the commit of the entry. The name in the workflow stays only a name for people."},
        {"q": "A project gets pull requests from strangers. The tests must run for each of them. Which event fits?",
         "options": ["`pull_request_target`, because the tests need the secrets", "`push`, because it is the default", "`pull_request`, because the run gets no secrets", "`schedule`, because it starts at night"],
         "answer": 2, "why": "With `pull_request`, the code of a stranger runs with a key that can only read, and with no secrets. With `pull_request_target`, the same code finds your secrets."},
        {"q": "A server must start exactly the image that Max said yes to, also next month. What does it use?", "from": "d18",
         "options": ["The digest of the image", "The tag `1.5.0`", "The tag `latest`", "The commit id of the workflow"],
         "answer": 0, "why": "A tag of an image is a label, and a push can move it. The digest comes from the content, so it always means the same image."}],
    "terms": [
        {"term": "Action", "plain": "A ready step from another project. A workflow borrows it with the word uses."},
        {"term": "Version tag", "plain": "A name that the owner puts on a commit. The owner can move it."},
        {"term": "Commit id", "plain": "Forty signs that Git makes from the content of a commit. It is also called SHA."},
        {"term": "Lockfile", "plain": "A file with the commit id of each action that your workflows use."},
        {"term": "Secret", "plain": "A value in the safe of GitHub, which a workflow gets by its name."},
        {"term": "GITHUB_TOKEN", "plain": "A key that GitHub makes for one job. It ends with the job."},
        {"term": "Least privilege", "plain": "A key gets only the rights that its work needs."},
        {"term": "Environment", "plain": "A gate in front of a job, with its own rules and secrets."}],
    "commands": [
        {"cmd": "git ls-remote --tags https://github.com/docker/login-action", "what": "Show each version name of a project with its commit."},
        {"cmd": "gh actions-lock", "what": "Write the lockfile for all workflows of the repository."},
        {"cmd": "git tag -a v1.5.0 -m \"The shop shows its version\"", "what": "Make a version tag with a text."},
        {"cmd": "git push origin v1.5.0", "what": "Send this one tag to GitHub, and start the release."},
        {"cmd": "docker buildx imagetools inspect ghcr.io/bookshop-example/shop:1.5.0", "what": "Read the digest from the registry, with no download."},
        {"cmd": "uvx zizmor --offline .", "what": "Look for dangers in the workflow files."}],
    "explain_back": {
        "prompt": "A teammate says: \"We did not change the pipeline for a year, so it is safe.\" Explain why this is not true, and what you change first.",
        "answer": "Our file did not change, but the code behind its names can change in each run. `uses: someone/action@v3` asks for the commit that v3 has now. If a stranger gets into that project and moves v3, our next run starts the new code, with the keys of the job. The run can still be green. So I lock the actions to their commit ids first, in the workflow that has a secret. Then I look at the keys: can the job use the `GITHUB_TOKEN` in the place of a stored one?"},
    "interview": [
        {"q": "Why do you lock an action to a commit id and not to a version tag?",
         "a": "A tag is a label that the owner of the project can move, or a stranger who gets into it. The commit id comes from the content, so nobody can put other code behind it. In March 2025, many projects lost secrets because the tags of one action were moved. I use the lockfile of GitHub, because it also fixes the actions inside an action. Where it does not work, I write the id by hand."},
        {"q": "A secret was printed in a public log. What do you do?",
         "a": "I make the secret invalid at the place that gave it, before I look for the cause. Then I make a new one, if it is necessary. I look at what was done with the old key since the leak. I delete the log, but I do not trust this, because somebody can have a copy. At the end, I remove the cause and give the job a key that ends with the job."},
        {"q": "What is the difference between a secret and the GITHUB_TOKEN?",
         "a": "A secret is a value that a person stores, and it is good until somebody changes it. GitHub makes the `GITHUB_TOKEN` for each job, only for this project, and it ends with the job. I set its rights with `permissions`. For `ghcr.io` it is enough. For a cloud I use OIDC, so I store no key there too."},
        {"q": "How does OIDC help a pipeline that deploys to a cloud?",
         "a": "The job gets a signed paper from GitHub. It says which project, which branch or environment, and which workflow this is. The cloud checks the signature and compares the facts with its own rule. If they are right, it gives a key that ends, for example after one hour. So no cloud key is stored in GitHub, and nobody must change it each month."}],
    "deeper": {"minutes": 6, "body": """A lockfile protects a file only if the file is in it. A new workflow with a name and no entry follows the name, as before. Two rules close this gap:

- Run `gh actions-lock --verify` in the check of each pull request. It writes nothing, and it fails if an entry is missing or wrong.
- Switch on the policy `Require lockfile` in the settings for Actions. Then GitHub stops each workflow that has no entries.

The tool knows three cases of a name that moved. A large version such as `v3` keeps its old commit, and you get a warning. A full version such as `v3.1.0` must not move, so you get an error. If the old commit is no longer in the history of the project, you also get an error. Look at the project before you accept the new commit.

The local form of an action has a trap too. `uses: ./.github/actions/setup-app` takes the files that are on the machine at this moment. The new form `uses: $/.github/actions/setup-app` takes them from the commit of the workflow, so the lockfile can follow the actions inside. `gh actions-lock --migrate-local-actions` changes the lines for you. The lesson [When does a step run?](#d26) makes such an action.

A commit id fixes the code of the action, but not all that it does. An action can download a program when it runs, and this program can change. So read the file `action.yml` of a small project before you lock it. For some work, the best action is no action: `docker login`, `docker build` and `docker push` are three commands that need no other project.

An image can also carry a proof: who built it, from which commit, and what is in it. The lesson [The software supply chain](#d63) shows the signature and the list of the parts."""},
    "sources": [
        {"title": "GitHub: secure use reference", "url": SEC + "secure-use"},
        {"title": "GitHub: workflow dependency lockfiles", "url": LOCKDOC},
        {"title": "GitHub: deployments and environments", "url": ENVDOC},
        {"title": "GitHub: the container registry", "url": GHCR},
        {"title": "GitHub Advisory Database: CVE-2025-30066", "url": ADV}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d27.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d27.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n, d in {1: "publish-safely", 2: "bookshop", 3: "bookshop", 4: "bookshop", 5: "bookshop", 6: "bookshop", 7: "bookshop", 8: "bookshop"}.items(): L["sections"][n - 1]["try"]["code"]["in"] = d
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
