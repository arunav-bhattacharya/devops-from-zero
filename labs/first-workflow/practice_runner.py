# /// script
# requires-python = ">=3.12"
# dependencies = ["pyyaml==6.*"]
# ///
"""A small stand-in for GitHub Actions, for practice with no account.

    uv run practice_runner.py FOLDER_OF_YOUR_REPOSITORY [--log]

With --log you see the text of each step, not only of a red one.
It reads .github/workflows/ of your last commit, makes a new empty folder
for each job, and does the steps there. It knows only actions/checkout,
actions/setup-python and run. GitHub itself does much more."""
import pathlib
import subprocess
import sys
import tempfile
import yaml

REPO = pathlib.Path(sys.argv[1]).resolve()
LOG = "--log" in sys.argv


def start(command, folder, env=None):
    done = subprocess.run(command, cwd=folder, env=env, text=True,
                          stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    return done.returncode, done.stdout


def do_step(step, work, home, env):
    uses = step.get("uses", "")
    if uses.startswith("actions/checkout@"):
        return start(["git", "clone", "--quiet", "--depth", "1",
                      REPO.as_uri(), "."], work)
    if uses.startswith("actions/setup-python@"):
        version = str(step["with"]["python-version"])
        env["PATH"] = f"{home}/python/bin:{env['PATH']}"
        return start(["uv", "venv", "--quiet", "--seed", "--python", version,
                      str(home / "python")], home)
    if "run" in step:
        script = home / "step.sh"
        script.write_text(step["run"])
        return start(["bash", "-e", str(script)], work, env)
    return 1, f"this practice runner does not know the action {uses}\n"


def do_job(job):
    with tempfile.TemporaryDirectory() as name:
        home = pathlib.Path(name).resolve()
        # nothing from your own terminal: no settings, no tools of your own
        env = {"HOME": str(home), "PATH": "/usr/bin:/bin", "LANG": "C.UTF-8"}
        work = home / "work"
        work.mkdir()
        for step in job["steps"]:
            label = step.get("name") or f"Run {step.get('uses') or step['run']}"
            code, text = do_step(step, work, home, env)
            print("X" if code else "✓", label)
            if (code or LOG) and text:
                print(text.replace(str(home), "~").rstrip())
            if code:
                print(f"Error: Process completed with exit code {code}.")
                return code
    return 0


_, files = start(["git", "ls-tree", "-r", "--name-only", "HEAD",
                  ".github/workflows/"], REPO)
files = [f for f in files.split() if f.endswith((".yml", ".yaml"))]
if not files:
    print("no file in .github/workflows/ of the last commit: nothing starts")
result = 0
for file in files:
    flow = yaml.safe_load(start(["git", "show", f"HEAD:{file}"], REPO)[1])
    events = flow.get("on", flow.get(True))     # YAML reads the word on as true
    if "push" not in events:
        print(f"{file}: a push does not start this workflow")
        continue
    for job_name, job in flow["jobs"].items():
        print(f"{flow.get('name', file)}, job {job_name}")
        result = do_job(job) or result
sys.exit(1 if result else 0)
