# labs/ci-pipeline: checks that people wait for

The Bookshop with a slow pipeline, the new one, and a rule for `main`. You can do all of it with no GitHub account: a practice runner does the jobs on your computer.

| Path | What it is |
|---|---|
| `bookshop/` | The shop with its tests, its list of tools and a Dockerfile |
| `change/` | A small change of the page, with one import that nothing uses |
| `versions/` | A file that needs Python 3.14, and its test |
| `ci-old.yml` | The old pipeline: one job, and the slowest check is first |
| `ci.yml` | The new pipeline: `lint`, `test` with two versions, `build` |
| `ci-small.yml` | One quick job for a small project |
| `main-rule.json` | A ruleset for `main` with four required checks. GitHub can import this file |
| `practice_runner.py` | A stand-in for GitHub Actions and for the rule |
| `task/` | A pipeline and a rule with faults, for the task |

Make a copy first, because the shop gets a Git repository of its own:

```bash
mkdir ~/pipeline
cp -R . ~/pipeline
cd ~/pipeline/bookshop
git init -b main
```

Then do the steps of the lesson. Start the practice runner in the folder `bookshop`:

```bash
uv run ../practice_runner.py .
uv run ../practice_runner.py . --log
uv run ../practice_runner.py . --rule ../main-rule.json
```

You need `git`, `uv` and Docker. The first run needs a network. The practice runner writes two folders beside `bookshop`: `practice-cache` and `artifacts`.

The practice runner is a model. All its jobs share your computer, so its times say nothing about GitHub. It knows only `actions/checkout`, `actions/setup-python`, `actions/upload-artifact` and `run`.

To remove the image at the end: `docker rmi bookshop:ci`
