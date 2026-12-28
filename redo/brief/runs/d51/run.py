#!/usr/bin/env python3
"""Run a list of commands in ONE shell, in a copy of labs/bookshop-watch, and print them as a terminal shows them.

    python3 redo/brief/runs/d51/run.py COPY_FOLDER redo/brief/runs/d51/film.cmds [> film.log]
    python3 redo/brief/runs/d51/run.py COPY_FOLDER page            each box of the page and the commands of the lab

redo/tools/runbox.py starts a new shell for each command, so an `export` is lost. This lesson uses `export`, so it has its own runner (the one of d50).
The names and ports of the lesson (dfz-d51-..., 20510 to 20512) become the names and ports of the page in the print."""
import json, os, pathlib, re, shlex, shutil, subprocess, sys
TOP = pathlib.Path(__file__).resolve().parents[4]
copy, what = pathlib.Path(sys.argv[1]).resolve(), sys.argv[2]
shutil.rmtree(copy, ignore_errors=True)
shutil.copytree(TOP / "labs/bookshop-watch", copy, ignore=shutil.ignore_patterns("__pycache__", "sli.txt"))
if what == "page":
    L = json.loads((TOP / "redo/content/lessons/d51.json").read_text())
    text = "".join(f"## box {i}: {s['try']['title']}\n{s['try']['code']['src']}\n" for i, s in enumerate(L["sections"], 1) if s.get("try")) + "## the lab\n" + L["lab"]["run"] + "\n"
else:
    text = pathlib.Path(what).read_text()
PORT = {"8000": "20510", "9090": "20511", "9100": "20512"}
env = {**os.environ, "COMPOSE_PROJECT_NAME": "dfz-d51-bookshop-watch", "SHOP_PORT": "20510", "PROM_PORT": "20511", "NODE_PORT": "20512",
       "SHOP": "http://localhost:20510", "PROM": "http://localhost:20511", "CURL_HOME": str(copy)}
(copy / ".curlrc").write_text("silent\nshow-error\n")      # curl shows no progress in a terminal, but it does in a file
script, cmd = [], ""
for line in text.splitlines():
    if not cmd and (not line.strip() or line.startswith("#")):
        if line.startswith("# Now add"): script.append("printf 'rule_files:\\n  - rules/*.yml\\n' >> prometheus/query.yml")      # the reader does this in the editor
        if line.strip(): script.append(f"printf '\\n%s\\n' {shlex.quote(line)}")
        continue
    cmd += line + "\n"
    if line.endswith("\\"): continue
    c = cmd.rstrip("\n"); cmd = ""
    real = re.sub(r"localhost:(8000|9090|9100)", lambda m: "localhost:" + PORT[m[1]], c)
    if what == "page" and c == "docker compose restart prometheus": script.append("printf 'rule_files:\\n  - rules/*.yml\\n' >> prometheus/query.yml")      # the reader does this in the editor
    if not c.startswith("@"): script.append(f"printf '%s\\n' {shlex.quote('$ ' + c)}")      # "@" hides a command that is only for the test
    script.append(real.lstrip("@"))
script.append("docker compose -f compose.yaml -f compose.watch.yaml -f compose.query.yaml --profile three down -v --rmi local >/dev/null 2>&1")
p = subprocess.Popen(["bash", "-c", "\n".join(script)], cwd=copy, env=env, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
for l in p.stdout:
    l = l.replace("dfz-d51-", "").replace(str(copy), "<this folder>").replace("/private", "")
    for a, b in PORT.items(): l = l.replace("localhost:" + b, "localhost:" + a).replace("0.0.0.0:" + b, "0.0.0.0:" + a)
    print(re.sub(r"/Users/\w+", "~", l), end="", flush=True)
