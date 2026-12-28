# /// script
# requires-python = ">=3.12"
# dependencies = ["pyyaml==6.*"]
# ///
"""A small stand-in for GitHub Actions, for practice with no account.

    uv run practice_runner.py REPOSITORY WORKFLOW [-f name=value]
        [--why] [--log] [--stop-at "name of a step"]

It does one workflow file of your last commit, one job after the other.
It knows if, the four status functions, needs, outputs, env, inputs,
artifacts, a composite action and a reusable workflow of this repository.
--why shows the full question in front of each step and its answer.
--log shows the output of all steps.
--stop-at plays a person who stops the run in the middle of this step.
It is a model: GitHub does more."""

import argparse
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import yaml

args = argparse.ArgumentParser()
args.add_argument("repository")
args.add_argument("workflow")
args.add_argument("-f", action="append", default=[], metavar="name=value")
args.add_argument("--why", action="store_true")
args.add_argument("--log", action="store_true")
args.add_argument("--stop-at", default="")
ASK = args.parse_args()
REPO = pathlib.Path(ASK.repository).resolve()
STATUS = re.compile(r"\b(success|failure|cancelled|always) *\(")
TOKEN = re.compile(r"\s*('(?:[^']|'')*'|==|!=|&&|\|\||[!()]|[\w.-]+)")
MARK = {"success": "✓", "failure": "X", "skipped": "-", "cancelled": "!"}
stopped = False


def git(*command):
    done = subprocess.run(
        ["git", *command], cwd=REPO, text=True, capture_output=True
    )
    if done.returncode:
        sys.exit(done.stderr.strip())
    return done.stdout


# ---- expressions: the text between ${{ and }}, and each if ----


def answer(text, facts, state):
    """Work out one expression. state is success, failure or cancelled."""
    tokens, at = TOKEN.findall(text), 0
    asks = {
        "success": state == "success",
        "failure": state == "failure",
        "cancelled": state == "cancelled",
        "always": True,
    }

    def take(want=None):
        nonlocal at
        now = tokens[at] if at < len(tokens) else None
        if want is None or now == want:
            at += 1
            return now
        return None

    def one():
        now = take()
        if now == "!":
            return not one()
        if now == "(":
            value = either()
            take(")")
            return value
        if now is None:
            raise ValueError(f"I cannot read this expression: {text}")
        if now.startswith("'"):
            return now[1:-1].replace("''", "'")
        if now in ("true", "false"):
            return now == "true"
        if now.isdigit():
            return int(now)
        if take("("):
            take(")")
            if now not in asks:
                raise ValueError(f"this model does not know {now}()")
            return asks[now]
        value = facts
        for name in now.split("."):
            value = value.get(name, "") if isinstance(value, dict) else ""
        return value

    def equal():
        value = one()
        while tokens[at : at + 1] in (["=="], ["!="]):
            same = take() == "=="
            other = one()
            value = (str(value).lower() == str(other).lower()) == same
        return value

    def both():
        value = equal()
        while take("&&"):
            other = equal()
            value = other if value else value
        return value

    def either():
        value = both()
        while take("||"):
            other = both()
            value = value if value else other
        return value

    return either()


def fill(text, facts, state="success"):
    """Write the values into the text. This is before the shell starts."""

    def value(found):
        got = answer(found[1], facts, state)
        return str(got).lower() if isinstance(got, bool) else str(got)

    return re.sub(r"\$\{\{(.*?)\}\}", value, str(text))


def question(condition):
    """The full question. This line is the subject of the lesson."""
    if condition is None:
        return "success()"
    text = str(condition).strip()
    text = re.sub(r"^\$\{\{(.*)\}\}$", r"\1", text).strip()
    return text if STATUS.search(text) else f"success() && ({text})"


# ---- steps ----


def shell(command, folder, env):
    done = subprocess.run(
        command,
        cwd=folder,
        env=env,
        text=True,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
    )
    return done.returncode, done.stdout


def use(step, given, job):
    """The actions that this model knows."""
    name, work, env = step["uses"], job["work"], job["env"]
    if name.startswith("actions/checkout@"):
        return shell(
            ["git", "clone", "-q", "--depth", "1", REPO.as_uri(), "."],
            work,
            os.environ,
        )
    if name.startswith("actions/setup-python@"):
        place = job["home"] / "python"
        env["PATH"] = f"{place}/bin:{env['PATH']}"
        version = given["python-version"]
        command = ["uv", "venv", "-q", "--seed", "--python", version, place]
        return shell(command, work, os.environ)
    if name.startswith("actions/upload-artifact@"):
        place, file = job["store"] / given["name"], work / given["path"]
        if not file.exists():
            return 0, f"No files were found with the path: {given['path']}\n"
        place.mkdir(parents=True)
        shutil.copy(file, place)
        return 0, f"kept: {file.name}\n"
    if name.startswith("actions/download-artifact@"):
        place = job["store"] / given["name"]
        if not place.exists():
            return 1, f"Artifact not found for name: {given['name']}\n"
        shutil.copytree(place, work, dirs_exist_ok=True)
        return 0, "".join(f"got: {p.name}\n" for p in place.iterdir())
    if name.startswith("./"):
        file = work / name / "action.yml"
        if not file.exists():
            return 1, f"Can't find 'action.yml' under '{name}'. Did you \
forget to run actions/checkout before running your local action?\n"
        action = yaml.safe_load(file.read_text())
        text = ""
        for inner in action["runs"]["steps"]:
            facts = {**job["facts"], "inputs": given}
            code, more = do_step(inner, facts, job)
            text += more
            if code:
                return code, text
        return 0, text
    return 1, f"this practice runner does not know the action {name}\n"


def do_step(step, facts, job):
    given = {k: fill(v, facts) for k, v in step.get("with", {}).items()}
    if "uses" in step:
        return use(step, given, job)
    own = {k: fill(v, facts) for k, v in step.get("env", {}).items()}
    script = job["home"] / "step.sh"
    script.write_text(fill(step["run"], facts))
    out = job["home"] / "output"
    out.write_text("")
    env = {**job["env"], **own, "GITHUB_OUTPUT": str(out)}
    code, text = shell(["bash", "-e", str(script)], job["work"], env)
    pairs = [x.split("=", 1) for x in out.read_text().splitlines() if "=" in x]
    if "id" in step:
        job["facts"]["steps"][step["id"]] = {"outputs": dict(pairs)}
    return code, text


def do_job(name, job, facts, store):
    global stopped
    facts = {**facts, "steps": {}}
    state = "success"
    print(f"\n{name}")
    with tempfile.TemporaryDirectory() as folder:
        home = pathlib.Path(folder).resolve()
        (home / "work").mkdir()
        env = {
            "HOME": str(home),
            "LANG": "C.UTF-8",
            "PATH": "/usr/bin:/bin",
            "GITHUB_SHA": facts["github"]["sha"],
        }
        for key in ("SHOP_PORT", "ALARM_URL", "UV_CACHE_DIR"):
            if key in os.environ:
                env[key] = os.environ[key]
        env |= {k: fill(v, facts) for k, v in job.get("env", {}).items()}
        place = {
            "home": home,
            "work": home / "work",
            "env": env,
            "facts": facts,
            "store": store,
        }
        for step in job["steps"]:
            label = step.get("name") or step.get("uses") or step["run"]
            full = question(step.get("if"))
            goes = answer(full, facts, state)
            code, text, result = 0, "", "skipped"
            if goes and label == ASK.stop_at:
                stopped, state, result = True, "cancelled", "cancelled"
            elif goes:
                code, text = do_step(step, facts, place)
                result = "failure" if code else "success"
                state = "failure" if code and not stopped else state
            if "id" in step:
                old = facts["steps"].get(step["id"], {"outputs": {}})
                facts["steps"][step["id"]] = {**old, "outcome": result}
            print(f"  {MARK[result]} {label}")
            if ASK.why:
                print(f"      if {full}  ->  {'yes' if goes else 'no'}")
            if text and (code or ASK.log or "ALARM" in text):
                text = text.replace(str(home), "~").rstrip()
                print("\n".join("      " + x for x in text.splitlines()))
            if code:
                print(f"      Process completed with exit code {code}.")
        out = {
            k: fill(v, facts, state) for k, v in job.get("outputs", {}).items()
        }
    return state, out


# ---- jobs ----


def do_workflow(file, inputs, store, before=""):
    flow = yaml.safe_load(git("show", f"HEAD:.github/workflows/{file}"))
    events = flow.get("on", flow.get(True)) or {}  # YAML reads on as true
    kind = "workflow_call" if before else "workflow_dispatch"
    asked = {}
    if isinstance(events, dict):
        asked = (events.get(kind) or {}).get("inputs") or {}
    for name, what in asked.items():
        value = inputs.get(name, what.get("default", ""))
        if what.get("type") == "boolean":
            value = str(value).lower() == "true"
        inputs[name] = value
    if unknown := set(inputs) - set(asked):
        sys.exit(f"Unexpected inputs provided: {sorted(unknown)}")
    sha = git("rev-parse", "HEAD").strip()
    done = {}
    todo = dict(flow["jobs"])
    while todo:
        name = next(n for n, j in todo.items() if not set(needs(j)) & set(todo))
        job = todo.pop(name)
        facts = {
            "github": {"sha": sha},
            "inputs": inputs,
            "needs": {n: done[n] for n in needs(job)},
            "env": job.get("env", {}),
        }
        # a red job far up the chain counts too, so look at all of them
        up, look = set(), list(needs(job))
        while look:
            up.add(now := look.pop())
            look += needs(flow["jobs"][now])
        results = {done[n]["result"] for n in up}
        state = "success"
        if results - {"success"}:
            state = "failure" if "failure" in results else "skipped"
        if stopped:
            state = "cancelled"
        full = question(job.get("if"))
        if not answer(full, facts, state):
            print(f"\n{before}{name}\n  - skipped")
            if ASK.why:
                print(f"      if {full}  ->  no")
            done[name] = {"result": "skipped", "outputs": {}}
        elif "uses" in job:
            given = {k: fill(v, facts) for k, v in job["with"].items()}
            called = pathlib.Path(job["uses"]).name
            inner = do_workflow(called, given, store, f"{before}{name} / ")
            red = "failure" in inner
            done[name] = {
                "result": "failure" if red else "success",
                "outputs": {},
            }
        else:
            result, out = do_job(before + name, job, facts, store)
            done[name] = {"result": result, "outputs": out}
    return [j["result"] for j in done.values()]


def needs(job):
    names = job.get("needs", [])
    return [names] if isinstance(names, str) else names


with tempfile.TemporaryDirectory() as shelf:
    given = dict(pair.split("=", 1) for pair in ASK.f)
    results = do_workflow(ASK.workflow, given, pathlib.Path(shelf))
sys.exit(1 if "failure" in results else 0)
