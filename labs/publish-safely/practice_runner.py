# /// script
# requires-python = ">=3.12"
# dependencies = ["pyyaml==6.*"]
# ///
"""A small stand-in for GitHub Actions, for practice with no account.

    uv run practice_runner.py REPOSITORY WORKFLOW
        [--tag v1.5.0] [--review approve|reject]
    uv run practice_runner.py REPOSITORY --lock

It does one workflow file of your last commit, or of a tag.
--review plays the person who answers at the gate of an environment.
--lock writes .github/workflows/actions.lock in the form of GitHub.

It shows four things: which commit a borrowed step takes, how a log
hides a secret, what the key of a job can do, and the gate.
ghcr.io is a registry on your computer (localhost:5001).
It is a model: GitHub does more, and GitHub does it in other code."""

import argparse
import base64
import fnmatch
import os
import pathlib
import re
import secrets
import shutil
import subprocess
import sys
import tempfile
import yaml

args = argparse.ArgumentParser()
args.add_argument("repository")
args.add_argument("workflow", nargs="?")
args.add_argument("--tag")
args.add_argument("--review", choices=["approve", "reject"])
args.add_argument("--lock", action="store_true")
ASK = args.parse_args()
REPO = pathlib.Path(ASK.repository).resolve()
LAB = pathlib.Path(__file__).resolve().parent
REGISTRY = os.environ.get("REGISTRY", "localhost:5001")
NAME = "bookshop-example/shop"
LOCK = ".github/workflows/actions.lock"
FULL_ID = re.compile(r"[0-9a-f]{40}")

# The real actions that this model knows: commit, owner and repository.
CHECKOUT = "3d3c42e5aac5ba805825da76410c181273ba90b1", 44036562, 197814629
LOGIN_47 = "81c6f93d4bc991e510b342a00b419b3bb4efc5c6", 5429470, 287743349
LOGIN_48 = "8aa5831fb8d48d8f76594c7ddde61ae58019f550", 5429470, 287743349
PUSH = "c3c9e263c25d99ce0380d002d59b67737d91b0dc", 5429470, 241092383
KNOWN = {
    "actions/checkout@v7": CHECKOUT,
    "actions/checkout@v7.0.1": CHECKOUT,
    "docker/login-action@v4": LOGIN_48,
    "docker/login-action@v4.7.0": LOGIN_47,
    "docker/login-action@v4.8.0": LOGIN_48,
    "docker/build-push-action@v7": PUSH,
    "docker/build-push-action@v7.4.0": PUSH,
}


def git(*command, folder=REPO, must=True):
    done = subprocess.run(
        ["git", *command], cwd=folder, text=True, capture_output=True
    )
    if done.returncode and must:
        sys.exit(done.stderr.strip())
    return done.stdout.strip()


# ---- which commit is behind a borrowed step? ----


def commit_now(action):
    """Follow the name to its commit, as it is at this moment."""
    name, ref = action.split("@")
    if FULL_ID.fullmatch(ref):
        return ref
    if action in KNOWN:
        return KNOWN[action][0]
    place = LAB / "actions" / name
    found = place.is_dir() and git("rev-parse", ref, folder=place, must=False)
    if not found or not FULL_ID.fullmatch(found):
        sys.exit(f"this practice runner does not know the action {action}")
    return found


def commit_for(action, file, lock):
    """The lockfile wins. A workflow that is not in it follows the name."""
    if file not in lock.get("workflows", {}):
        by = "its id" if FULL_ID.search(action) else "the name"
        return commit_now(action), by
    entry = lock["dependencies"].get(action)
    if action not in lock["workflows"][file] or not entry:
        sys.exit(f"lockfile missing pin for {action}")
    return entry["commit"].removeprefix("sha1-"), "the lockfile"


def write_lock():
    """A new action gets its commit of this moment, an old one keeps it."""
    flows, pins = {}, {}
    file = REPO / LOCK
    old = yaml.safe_load(file.read_text()) if file.exists() else {}
    for path in sorted((REPO / ".github/workflows").glob("*.yml")):
        jobs = yaml.safe_load(path.read_text())["jobs"].values()
        used = {s["uses"] for j in jobs for s in j["steps"] if "uses" in s}
        flows[f".github/workflows/{path.name}"] = sorted(used)
        for action in used:
            real, now = KNOWN.get(action, (0, 0, 0)), commit_now(action)
            kept = old.get("dependencies", {}).get(action, {})
            commit = kept.get("commit", now).removeprefix("sha1-")
            if action not in pins and commit != now:
                print(f"moved: {action} is now {now[:7]}, not {commit[:7]}")
            pins[action] = commit, real[1], real[2]
    lines = ["# Made by practice_runner.py --lock, a model of gh actions-lock."]
    lines += ["# Do not edit by hand.", "version: 'v0.0.3'", "workflows:"]
    for name, used in flows.items():
        lines += [f"    '{name}':"] + [f"        - '{u}'" for u in used]
    lines.append("dependencies:")
    for action, (commit, owner, repo) in sorted(pins.items()):
        lines += [
            f"    '{action}':",
            f"        ref: '{action.split('@')[1]}'",
            f"        commit: 'sha1-{commit}'",
            f"        owner_id: {owner}",
            f"        repo_id: {repo}",
        ]
    file.write_text("\n".join(lines) + "\n")
    print(f"{LOCK}: {len(flows)} workflows, {len(pins)} actions")


# ---- one step ----


def fill(text, facts):
    def value(found):
        now = facts
        for name in found[1].strip().split("."):
            now = now.get(name, "") if isinstance(now, dict) else ""
        return str(now)

    return re.sub(r"\$\{\{(.*?)\}\}", value, str(text))


def hide(text, facts):
    """Stars for each secret as it is, and for its first base64 form."""
    for value in facts["secrets"].values():
        coded = base64.b64encode(value.encode()).decode()
        text = text.replace(value, "***").replace(coded, "***")
    return text


def shell(command, folder, env=None):
    done = subprocess.run(
        command,
        cwd=folder,
        env=env or os.environ,
        text=True,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
    )
    return done.returncode, done.stdout


def run(script, step, facts, job):
    own = {k: fill(v, facts) for k, v in step.get("env", {}).items()}
    file, out = job["home"] / "step.sh", job["home"] / "output"
    file.write_text(fill(script, facts))
    out.write_text("")
    names = {
        "GITHUB_OUTPUT": str(out),
        "GITHUB_STEP_SUMMARY": str(job["home"] / "summary"),
    }
    env = {**job["env"], **own, **names}
    code, text = shell(["bash", "-e", str(file)], job["work"], env)
    pairs = [x.split("=", 1) for x in out.read_text().splitlines() if "=" in x]
    return code, text, dict(pairs)


def log_in(given, facts, job):
    """The model asks one thing: is this a key that is still good?"""
    if given["password"] not in facts["secrets"].values():
        return 1, "denied: the registry does not know this key\n", {}
    job["key"] = given["password"]
    return 0, "Login Succeeded\n", {}


def push(given, facts, job):
    of_job = job["key"] == facts["secrets"]["GITHUB_TOKEN"]
    if not job["key"]:
        return 1, "denied: no login before the push\n", {}
    if of_job and job["rights"].get("packages") != "write":
        return 1, "denied: this key has no right to write packages\n", {}
    tag = given["tags"].replace("ghcr.io", REGISTRY)
    build = ["docker", "build", "-q", "-t", tag, "."]
    if "build-args" in given:
        build[2:2] = ["--build-arg", given["build-args"]]
    code, text = shell(build, job["work"])
    if not code:
        code, text = shell(["docker", "push", tag], job["work"])
    if code:
        return code, text, {}
    digest = re.search(r"digest: (sha256:\w+)", text)[1]
    said = f"pushed {given['tags']}\ndigest {digest}\n"
    return 0, said, {"digest": digest}


def use(step, commit, facts, job):
    given = {k: fill(v, facts) for k, v in step.get("with", {}).items()}
    name = step["uses"].split("@")[0]
    if name == "actions/checkout":
        shell(["git", "clone", "-q", REPO.as_uri(), "."], job["work"])
        return *shell(["git", "checkout", "-q", facts["sha"]], job["work"]), {}
    if name == "docker/login-action":
        return log_in(given, facts, job)
    if name == "docker/build-push-action":
        return push(given, facts, job)
    file = git("show", f"{commit}:action.yml", folder=LAB / "actions" / name)
    text = ""
    for inner in yaml.safe_load(file)["runs"]["steps"]:
        code, more, _ = run(inner["run"], inner, facts, job)
        text += more
        if code:
            return code, text, {}
    return 0, text, {}


# ---- one job ----


def gate(job):
    """True: the job starts. An environment with no rule stops nobody."""
    name = job.get("environment")
    if not name:
        return True
    file = LAB / "environments.yml"
    rules = yaml.safe_load(file.read_text()) if file.exists() else {}
    rule = (rules or {}).get(name)
    if not rule:
        print(f"  environment {name}: no rule, so the job starts at once")
        return True
    if not any(fnmatch.fnmatch(ASK.tag or "", t) for t in rule["tags"]):
        print(f"  environment {name}: only {rule['tags']} can come here")
        return False
    who = ", ".join(rule["reviewers"])
    if not ASK.review:
        print(f"  Waiting: {who} must review this job (environment {name})")
        return False
    print(f"  {who}: {ASK.review} (environment {name})")
    return ASK.review == "approve"


def do_job(name, flow, file, sha, lock):
    job = flow["jobs"][name]
    print(f"\n{name}")
    if not gate(job):
        return False
    given = [x.split("=", 1) for x in read("secrets.txt").splitlines()]
    facts = {
        "github": {
            "repository": NAME,
            "actor": "mia",
            "ref_name": ASK.tag or "main",
        },
        "secrets": {**dict(given), "GITHUB_TOKEN": secrets.token_hex(20)},
        "steps": {},
        "sha": sha,
    }
    facts["env"] = {k: fill(v, facts) for k, v in job.get("env", {}).items()}
    rights = job.get("permissions", flow.get("permissions", {}))
    if rights == "write-all":
        rights = {"contents": "write", "packages": "write"}
    shown = ", ".join(f"{k}: {v}" for k, v in rights.items())
    print(f"  the key of this job: {shown or 'the default of the project'}")
    with tempfile.TemporaryDirectory() as folder:
        home = pathlib.Path(folder).resolve()
        (home / "work").mkdir()
        env = {"HOME": str(home), "PATH": "/usr/bin:/bin", "LANG": "C.UTF-8"}
        env["GITHUB_REF_NAME"] = ASK.tag or "main"
        env |= facts["env"]
        place = {"home": home, "work": home / "work", "env": env}
        place |= {"rights": rights, "key": ""}
        for step in job["steps"]:
            note = ""
            if "uses" in step:
                commit, by = commit_for(step["uses"], file, lock)
                code, text, out = use(step, commit, facts, place)
                note = f"   {step['uses'].split('@')[0]}, {commit[:7]} by {by}"
            else:
                code, text, out = run(step["run"], step, facts, place)
            facts["steps"][step.get("id", "")] = {"outputs": out}
            print(f"  {'X' if code else '✓'} {step['name']}{note}")
            for line in hide(text, facts).rstrip().splitlines():
                print(f"      {line}")
            if code:
                print(f"      Process completed with exit code {code}.")
                return False
        if (home / "summary").exists():
            print("  summary: " + (home / "summary").read_text().strip())
    return True


def read(name):
    file = LAB / name
    return file.read_text().strip() if file.exists() else ""


def main():
    if ASK.lock:
        return write_lock()
    at = ASK.tag or "HEAD"
    sha = git("rev-parse", f"{at}^{{commit}}")
    file = f".github/workflows/{ASK.workflow}"
    flow = yaml.safe_load(git("show", f"{sha}:{file}"))
    events = flow.get("on", flow.get(True))  # YAML reads on as true
    pushed = (events.get("push") or {}) if isinstance(events, dict) else {}
    if tags := pushed.get("tags"):
        if not any(fnmatch.fnmatch(ASK.tag or "", t) for t in tags):
            sys.exit(f"{ASK.workflow} starts only with a tag like {tags}")
    lock = yaml.safe_load(git("show", f"{sha}:{LOCK}", must=False)) or {}
    for name in flow["jobs"]:  # from top to bottom, and a red job ends it
        if not do_job(name, flow, file, sha, lock):
            sys.exit(1)


main()
