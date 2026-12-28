#!/usr/bin/env python3
"""Run a list of commands in ONE shell, in a copy of labs/campus-logs, and print them as a terminal shows them.

    python3 redo/brief/runs/d54/run.py redo/brief/runs/d54/film.cmds [> film.log]
    python3 redo/brief/runs/d54/run.py page            each box of the page and the commands of the lab

The names and ports of the test (dfz-d54-..., 20540 to 20543) become the names and ports of the page in the print. "@" hides a command that is only for the test.
KEEP=1 leaves the containers there."""
import json, os, pathlib, re, shlex, shutil, subprocess, sys
TOP, what = pathlib.Path(__file__).resolve().parents[4], sys.argv[1]
M = pathlib.Path.home() / "dfz-mirror/tmp"      # the second Mac
copy = (M if M.is_dir() else pathlib.Path(os.environ.get("TMPDIR", "/tmp")).resolve()) / "w-d54-run/campus-logs"
shutil.rmtree(copy.parent, ignore_errors=True)
shutil.copytree(TOP / "labs/campus-logs", copy, ignore=shutil.ignore_patterns("__pycache__"))
if what == "page":
    L = json.loads((TOP / "redo/content/lessons/d54.json").read_text())
    text = "".join(f"## box {i}: {s['try']['title']}\n{s['try']['code']['src']}\n" for i, s in enumerate(L["sections"], 1) if s.get("try")) + "## the lab\n" + L["lab"]["run"] + "\n"
else:
    text = pathlib.Path(what).read_text()
PORT = {"8000": "20540", "9090": "20541", "3000": "20542", "3100": "20543"}
env = {**os.environ, "COMPOSE_PROJECT_NAME": "dfz-d54-campus-logs", "HOMEWORK_PORT": "20540", "PROM_PORT": "20541", "GRAFANA_PORT": "20542", "LOKI_PORT": "20543", "LOKI": "http://localhost:20543",
       "PROM": "http://localhost:20541", "GRAFANA": "http://localhost:20542", "CURL_HOME": str(copy.parent), "RUNS": str(TOP / "redo/brief/runs/d54"), "TZ": "Europe/Paris"}
env["HOME"], env["HOME_REAL"] = str(copy.parent), str(pathlib.Path.home())
(copy.parent / ".curlrc").write_text("silent\nshow-error\n")
if not (copy.parent / ".docker").exists() and (pathlib.Path.home() / ".docker/cli-plugins").exists(): (copy.parent / ".docker").mkdir(); (copy.parent / ".docker/cli-plugins").symlink_to(pathlib.Path.home() / ".docker/cli-plugins")
EDITS = json.loads((TOP / "redo/brief/runs/d54/edits.json").read_text()) if (TOP / "redo/brief/runs/d54/edits.json").exists() else {}
script, cmd = [], ""
for line in text.splitlines():
    if not cmd and (not line.strip() or line.startswith("#")):
        script += [v for k, v in EDITS.items() if line.startswith(k)]      # the reader does this in the editor
        if line.strip(): script.append(f"printf '\\n%s\\n' {shlex.quote(line)}")
        continue
    cmd += line + "\n"
    if line.endswith("\\") or cmd.count("'") % 2: continue
    c = cmd.rstrip("\n"); cmd = ""
    real = re.sub(r"localhost:(8000|9090|3000|3100)", lambda m: "localhost:" + PORT[m[1]], c)
    real = re.sub(r"(?<!dfz-d54-)campus-logs-(\w+)-1", r"dfz-d54-campus-logs-\1-1", real)
    if not c.startswith("@"): script.append(f"printf '%s\\n' {shlex.quote('$ ' + c)}")
    script.append(real.lstrip("@"))
if not os.environ.get("KEEP"): script.append("docker compose -f compose.yaml -f compose.loki.yaml down -v --rmi local >/dev/null 2>&1")
p = subprocess.Popen(["bash", "-c", "\n".join(script)], cwd=copy, env=env, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
for l in p.stdout:
    if re.match(r"^#\d+ |^ (Image|Network|Volume) |^ Container .* (Creating|Created|Starting|Waiting|Stopping|Running|Recreate|Recreated|Restarting) *$|^ *$", l): continue
    l = l.replace("dfz-d54-", "").replace(str(copy), "<this folder>").replace("/private", "")
    for a, b in PORT.items(): l = l.replace("localhost:" + b, "localhost:" + a)
    print(re.sub(r"/Users/\w+", "~", l), end="", flush=True)
if not os.environ.get("KEEP"): shutil.rmtree(copy.parent, ignore_errors=True)
