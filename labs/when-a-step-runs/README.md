# labs/when-a-step-runs: an alarm that rings

The Bookshop with a deploy workflow. When a deploy fails, one step must send an alarm. In the first file, this step can never run. You can do all of it with no GitHub account: a practice runner does the workflow on your computer.

| Path | What it is |
|---|---|
| `bookshop/` | The shop, its test, `deploy.sh` and `alarm.sh` |
| `deploy-old.yml` | The deploy workflow with the alarm that never rings |
| `repaired/deploy-1-alarm.yml` | The same file with `failure()` |
| `repaired/deploy-2-version.yml` | The alarm names the version, which comes from another job |
| `ci.yml` | The checks, with the same setup lines in two jobs |
| `tidy/` | The setup as a composite action, and the deploy as a reusable workflow |
| `questions.yml` | One step for each status function |
| `title.yml` | One text, used in two ways |
| `practice_runner.py` | A stand-in for GitHub Actions |
| `task/` | A workflow with four faults, and the solution |

Make a copy first, because the shop gets a Git repository of its own:

```bash
mkdir ~/alarm
cp -R . ~/alarm
cd ~/alarm/bookshop
git init -b main
```

Then do the steps of the lesson. Start the practice runner in the folder `bookshop`:

```bash
uv run ../practice_runner.py . deploy.yml
uv run ../practice_runner.py . deploy.yml -f break-deploy=true --why
uv run ../practice_runner.py . questions.yml --stop-at "Do the work"
```

You need `git`, `uv`, `curl` and `python3`. The first run needs a network. The shop answers for some seconds on port 8000. If another program uses this port, type `export SHOP_PORT=8123` first.

The practice runner reads the last commit, so make a commit after each change. It is a model: it does one job after the other, and it knows only the actions of this lab. `deploy.sh` is a practice deploy. Its server is the machine of the job, and the shop stops when the job ends.

`alarm.sh` only prints its text. With the address of a real alarm service in `ALARM_URL`, it sends the text there.
