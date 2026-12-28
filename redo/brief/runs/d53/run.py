#!/usr/bin/env python3
"""Run a list of commands in ONE shell, in a copy of labs/campus, and print them as a terminal shows them.

    python3 redo/brief/runs/d53/run.py redo/brief/runs/d53/film.cmds [> film.log]
    python3 redo/brief/runs/d53/run.py page            each box of the page and the commands of the lab

The names and ports of the lesson (dfz-d53-..., 20533 to 20535) become the names and ports of the page in the print. "@" hides a command that is only for the test."""
import json, os, pathlib, re, shlex, shutil, subprocess, sys
TOP, what = pathlib.Path(__file__).resolve().parents[4], sys.argv[1]
M = pathlib.Path.home() / "dfz-mirror/tmp"      # the second Mac
copy = (M if M.is_dir() else pathlib.Path(os.environ.get("TMPDIR", "/tmp")).resolve()) / "w-d53-run/campus"
shutil.rmtree(copy.parent, ignore_errors=True)
shutil.copytree(TOP / "labs/campus", copy, ignore=shutil.ignore_patterns("__pycache__", "week.txt"))
if what == "page":
    L = json.loads((TOP / "redo/content/lessons/d53.json").read_text())
    text = "".join(f"## box {i}: {s['try']['title']}\n{s['try']['code']['src']}\n" for i, s in enumerate(L["sections"], 1) if s.get("try")) + "## the lab\n" + L["lab"]["run"] + "\n"
else:
    text = pathlib.Path(what).read_text()
PORT = {"8000": "20533", "9090": "20534", "3000": "20535"}
env = {**os.environ, "COMPOSE_PROJECT_NAME": "dfz-d53-run-campus", "COURSES_PORT": "20533", "PROM_PORT": "20534", "GRAFANA_PORT": "20535", "PROM": "http://localhost:20534", "GRAFANA": "http://localhost:20535",
       "CURL_HOME": str(copy.parent), "RUNS": str(TOP / "redo/brief/runs/d53"), "HOME_REAL": str(pathlib.Path.home()), "GIT_AUTHOR_NAME": "Alice", "GIT_AUTHOR_EMAIL": "alice@campus.example", "GIT_COMMITTER_NAME": "Alice", "GIT_COMMITTER_EMAIL": "alice@campus.example", "GIT_CONFIG_GLOBAL": "/dev/null"}
(copy.parent / ".curlrc").write_text("silent\nshow-error\n")
script, cmd = (["rm -rf .git; git init -q -b main; git add -A; git commit -qm start"] if what == "page" else []), ""
for line in text.splitlines():
    if not cmd and (not line.strip() or line.startswith("#")):
        for k, v in json.loads((TOP / "redo/brief/runs/d53/edits.json").read_text()).items():      # the reader does this in the editor
            if line.startswith(k): script.append(v)
        if line.strip(): script.append(f"printf '\\n%s\\n' {shlex.quote(line)}")
        continue
    cmd += line + "\n"
    if line.endswith("\\") or cmd.count("'") % 2: continue
    c = cmd.rstrip("\n"); cmd = ""
    real = re.sub(r"localhost:(8000|9090|3000)", lambda m: "localhost:" + PORT[m[1]], c)
    if not c.startswith("@"): script.append(f"printf '%s\\n' {shlex.quote('$ ' + c)}")
    script.append(real.lstrip("@"))
script.append("docker compose down -v --rmi local >/dev/null 2>&1")
p = subprocess.Popen(["bash", "-c", "\n".join(script)], cwd=copy, env=env, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
for l in p.stdout:
    if re.match(r"^#\d+ |^ (Image|Network|Volume) |^ Container .* (Creating|Created|Starting|Waiting|Stopping|Running|Recreate|Recreated|Restarting) *$", l): continue
    l = l.replace("dfz-d53-run-", "").replace(str(copy), "<this folder>").replace("/private", "")
    for a, b in PORT.items(): l = l.replace("localhost:" + b, "localhost:" + a)
    print(re.sub(r"/Users/\w+", "~", l), end="", flush=True)
shutil.rmtree(copy.parent, ignore_errors=True)
