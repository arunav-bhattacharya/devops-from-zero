# /// script
# requires-python = ">=3.12"
# dependencies = ["pyyaml==6.*"]
# ///
"""A small stand-in for GitHub Actions, for practice with no account.

    uv run practice_runner.py REPOSITORY [--log] [--rule main-rule.json]

It reads .github/workflows/ of your last commit. It knows several jobs at
the same time, needs, a matrix, the cache of pip, and artifacts. With --rule
it also says if GitHub permits the merge. It is a model: GitHub does more."""

import hashlib
import itertools
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import time
from concurrent.futures import ThreadPoolExecutor
import yaml

REPO = pathlib.Path(sys.argv[1]).resolve()
LOG = "--log" in sys.argv
RULE = sys.argv[sys.argv.index("--rule") + 1] if "--rule" in sys.argv else ""
CACHE = REPO.parent / "practice-cache"
KEPT = REPO.parent / "artifacts"
ONE_AT_A_TIME = threading.Lock()


def start(command, folder, env=None):
    done = subprocess.run(
        command,
        cwd=folder,
        env=env,
        text=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
    )
    return done.returncode, done.stdout


def fill(text, values):
    """Write the values of the matrix into ${{ matrix.name }}."""
    return re.sub(
        r"\$\{\{ *matrix\.([\w-]+) *\}\}",
        lambda found: str(values[found[1]]),
        str(text),
    )


def get_python(given, work, home, env, after):
    env["PATH"] = f"{home}/python/bin:{env['PATH']}"
    code, text = start(
        [
            "uv",
            "venv",
            "--quiet",
            "--seed",
            "--python",
            given["python-version"],
            str(home / "python"),
        ],
        home,
    )
    if code or given.get("cache") != "pip":
        return code, text
    names = given.get("cache-dependency-path", "requirements.txt")
    lists = sorted(work.glob(names))
    if not lists:
        return 1, f"No file matched to [{names}] for pip.\n"
    mark = hashlib.sha256(b"".join(p.read_bytes() for p in lists))
    key = f"python-{given['python-version']}-pip-{mark.hexdigest()[:8]}"
    here = home / "pip-cache"
    env["PIP_CACHE_DIR"] = str(here)
    found = CACHE / key
    if not found.exists():
        # no such key: take the newest cache with the same start, as GitHub does
        same = CACHE.glob(f"python-{given['python-version']}-pip-*")
        found = max(same, key=lambda p: p.stat().st_mtime, default=None)
    if found:
        shutil.copytree(found, here)

    def save():
        with ONE_AT_A_TIME:
            if not (CACHE / key).exists():
                shutil.copytree(here, CACHE / key)
                (CACHE / key).touch()
        return f"Cache saved with the key: {key}"

    if not found or found.name != key:
        after.append(save)
    if found:
        return 0, f"Cache restored from key: {found.name}\n"
    return 0, "pip cache is not found\n"


def keep(given, work):
    place, file = KEPT / given["name"], work / given["path"]
    if not file.exists():
        return 0, f"No files were found with the path: {given['path']}\n"
    with ONE_AT_A_TIME:
        if place.exists():
            return 1, "an artifact with this name already exists\n"
        place.mkdir(parents=True)
    shutil.copy(file, place)
    return 0, f"kept: artifacts/{given['name']}/{file.name}\n"


def do_step(step, values, work, home, env, after):
    uses = step.get("uses", "")
    given = {k: fill(v, values) for k, v in step.get("with", {}).items()}
    if uses.startswith("actions/checkout@"):
        return start(
            ["git", "clone", "--quiet", "--depth", "1", REPO.as_uri(), "."],
            work,
        )
    if uses.startswith("actions/setup-python@"):
        return get_python(given, work, home, env, after)
    if uses.startswith("actions/upload-artifact@"):
        return keep(given, work)
    if "run" in step:
        script = home / "step.sh"
        script.write_text(fill(step["run"], values))
        return start(["bash", "-e", str(script)], work, env)
    return 1, f"this practice runner does not know the action {uses}\n"


def do_job(job, values):
    out, red, after = [], False, []
    with tempfile.TemporaryDirectory() as name:
        home = pathlib.Path(name).resolve()
        # nothing from your own terminal, only the program docker
        docker = pathlib.Path(shutil.which("docker") or "/usr/bin/docker")
        env = {
            "HOME": str(home),
            "LANG": "C.UTF-8",
            "PATH": f"/usr/bin:/bin:{docker.parent}",
            "DOCKER_CONFIG": str(pathlib.Path.home() / ".docker"),
            "DOCKER_CLI_HINTS": "false",
        }
        if "DOCKER_HOST" in os.environ:
            env["DOCKER_HOST"] = os.environ["DOCKER_HOST"]
        work = home / "work"
        work.mkdir()
        for step in job["steps"]:
            label = step.get("name") or step.get("uses") or step["run"]
            if red and "cancelled()" not in str(step.get("if", "")):
                out.append(f"  - {label}")
                continue
            code, text = do_step(step, values, work, home, env, after)
            out.append(f"  {'X' if code else '✓'} {label}")
            if (code or LOG) and text:
                out.append(text.replace(str(home), "~").rstrip())
            if code:
                out.append(f"Error: Process completed with exit code {code}.")
                red = True
        for task in [] if red else after:
            line = task()
            out += [line] if LOG else []
    return ("X" if red else "✓"), out


def one_run(flow):
    todo, result, ended = {}, {}, {}
    for name, job in flow["jobs"].items():
        matrix = (job.get("strategy") or {}).get("matrix") or {}
        for values in itertools.product(*matrix.values()):
            full = (
                f"{name} ({', '.join(map(str, values))})" if values else name
            )
            todo[full] = (name, job, dict(zip(matrix, values)))
    began = time.monotonic()
    while todo:

        def needed(job):
            names = job.get("needs", [])
            return [names] if isinstance(names, str) else names

        waits = {n for _, (n, _, _) in todo.items()}
        ready = [
            f
            for f, (_, job, _) in todo.items()
            if not waits & set(needed(job))
        ]

        def work(full):
            name, job, values = todo[full]
            before = [
                r for f, r in result.items() if f.split(" (")[0] in needed(job)
            ]
            if any(r != "✓" for r in before):
                mark, out = "-", ["  a job that it needs is not green"]
            else:
                mark, out = do_job(job, values)
            ended[full] = time.monotonic() - began
            with ONE_AT_A_TIME:
                print(f"{mark} {full}", *out, "", sep="\n")
            return full, mark

        with ThreadPoolExecutor() as machines:
            done = dict(machines.map(work, ready))
        result |= done
        todo = {f: v for f, v in todo.items() if f not in done}
    word = {"✓": "green", "X": "red", "-": "skipped"}
    for full, mark in result.items():
        print(f"{mark} {full:<12} {word[mark]:<8} after {ended[full]:.1f} s")
    return result


def merge(result):
    rules = json.loads(pathlib.Path(RULE).read_text())["rules"]
    names = [
        c["context"]
        for r in rules
        if r["type"] == "required_status_checks"
        for c in r["parameters"]["required_status_checks"]
    ]
    # green and skipped are both good for GitHub, red and missing are not
    bad = [n for n in names if result.get(n, "?") not in "✓-"]
    print("\nthe rule asks for:", ", ".join(names))
    print(
        "merge: closed, because of " + ", ".join(bad) if bad else "merge: open"
    )


_, files = start(
    ["git", "ls-tree", "-r", "--name-only", "HEAD", ".github/workflows/"], REPO
)
files = [f for f in files.split() if f.endswith((".yml", ".yaml"))]
if not files:
    sys.exit("no file in .github/workflows/ of the last commit")
shutil.rmtree(KEPT, ignore_errors=True)
everything = {}
for file in files:
    everything |= one_run(
        yaml.safe_load(start(["git", "show", f"HEAD:{file}"], REPO)[1])
    )
if RULE:
    merge(everything)
sys.exit(1 if "X" in everything.values() else 0)
