"""The runner: it stands in for GitHub Actions. Each 5 seconds, it asks the Git server for a new commit.

If the commit changes shop/ or pipeline/, it runs pipeline/run.sh in a clean copy.
A green run ends with a commit that brings the new image into deploy/. Stop it with Ctrl+C.
"""
import json
import os
import pathlib
import subprocess
import tempfile
import time

GIT = "http://localhost:8069/bookshop.git"
BOX = pathlib.Path(".runner")


def git(folder, *words):
    return subprocess.run(["git", "-C", folder, *words], capture_output=True, text=True, check=True).stdout.strip()


def say(words):
    print(time.strftime("%H:%M:%S"), words, flush=True)


def run(folder, commit):
    start = time.time()
    with open(BOX / f"{commit[:7]}.log", "w") as log:
        code = subprocess.run(["bash", "pipeline/run.sh", commit], check=False, cwd=folder,
                              stdout=log, stderr=log).returncode
    result = {"commit": commit, "green": code == 0, "seconds": round(time.time() - start)}
    if code == 0:
        git(folder, "commit", "-am", f"Bring {commit[:7]} into the cluster")
        git(folder, "pull", "--rebase")
        git(folder, "push")
    (BOX / "last.json").write_text(json.dumps(result))
    say(f"{commit[:7]} {'GREEN' if code == 0 else 'RED, see .runner/' + commit[:7] + '.log'}, "
        f"{result['seconds']} s")


BOX.mkdir(exist_ok=True)
(BOX / "pid").write_text(str(os.getpid()))
seen = json.loads((BOX / "last.json").read_text())["commit"] if (BOX / "last.json").exists() else ""
say("runner: waits for commits")
while True:
    with tempfile.TemporaryDirectory() as folder:
        try:
            git(".", "clone", "-q", GIT, folder)
            git(folder, "config", "user.name", "pipeline")
            git(folder, "config", "user.email", "pipeline@bookshop.example")
            commit = git(folder, "log", "-1", "--format=%H", "--", "shop", "pipeline")
        except subprocess.CalledProcessError:
            commit = ""  # no server, or no commit: ask again
        if commit and commit != seen:
            say(f"{commit[:7]} is new: {git(folder, 'log', '-1', '--format=%s', commit)}")
            run(folder, commit)
            seen = commit
    time.sleep(5)
