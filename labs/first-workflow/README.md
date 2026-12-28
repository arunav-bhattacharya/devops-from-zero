# labs/first-workflow: a first workflow for GitHub Actions

A very small bookshop, one new page, and a workflow that tests each push. You can do all of it with no GitHub account: a practice runner does the steps of the workflow on your computer.

| Path | What it is |
|---|---|
| `bookshop/` | The shop before the change: the app, one test, the list of tools |
| `change/` | The new page with the discount. `discount.py` is a new file |
| `ci.yml` | The complete workflow. In your repository, its place is `.github/workflows/ci.yml` |
| `practice_runner.py` | A stand-in for GitHub Actions. It reads the workflow of your last commit and does the steps in a new, empty folder |
| `broken/` | Three workflow files with one fault each, for the task |

Make a copy first, because the shop gets a Git repository of its own:

```bash
mkdir ~/first-ci
cp -R . ~/first-ci
cd ~/first-ci/bookshop
git init -b main
```

Then do the steps of the lesson. Start the practice runner in the folder `bookshop`:

```bash
uv run ../practice_runner.py .
uv run ../practice_runner.py . --log
```

You need `git` and `uv`. The practice runner gets Python and `pytest` with `uv` and `pip`, so the first run needs a network.

The practice runner knows only `actions/checkout`, `actions/setup-python` and `run`. GitHub uses a new virtual machine with Ubuntu for each job, and it writes more lines into the log.
