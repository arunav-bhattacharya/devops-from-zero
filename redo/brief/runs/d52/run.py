#!/usr/bin/env python3
"""Run a list of commands in ONE shell, in a copy of labs/bookshop-watch, and print them as a terminal shows them.

    python3 redo/brief/runs/d52/run.py COPY_FOLDER redo/brief/runs/d52/film.cmds [> film.log]
    python3 redo/brief/runs/d52/run.py COPY_FOLDER page            each box of the page and the commands of the lab

redo/tools/runbox.py starts a new shell for each command, so an `export` is lost. This lesson uses `export`, so it has its own runner (the one of d50).
The names and ports of the lesson (dfz-d52-..., 20520 to 20523) become the names and ports of the page in the print."""
import json, os, pathlib, re, shlex, shutil, subprocess, sys
TOP = pathlib.Path(__file__).resolve().parents[4]
copy, what = pathlib.Path(sys.argv[1]).resolve(), sys.argv[2]
shutil.rmtree(copy, ignore_errors=True)
shutil.copytree(TOP / "labs/bookshop-watch", copy, ignore=shutil.ignore_patterns("__pycache__", "sli.txt"))
if what == "page":
    L = json.loads((TOP / "redo/content/lessons/d52.json").read_text())
    text = "".join(f"## box {i}: {s['try']['title']}\n{s['try']['code']['src']}\n" for i, s in enumerate(L["sections"], 1) if s.get("try")) + "## the lab\n" + L["lab"]["run"] + "\n"
    # the page has no line with "#" in a terminal. Here stands what the reader does in the editor, and before which command
    TESTS = "docker compose exec prometheus \\\n  promtool test rules /etc/prometheus/tests/bookshop_test.yml\n"
    CHECKS = "docker compose exec prometheus \\\n  promtool check rules /etc/prometheus/alarms/bookshop.yml\n"
    PAY = "docker compose exec prometheus promtool test rules $T\n"
    for old, new in ((TESTS * 2, TESTS + "# Now repair the names\n" + TESTS), ("'\n" + CHECKS, "'\n# Now add the third rule\n" + CHECKS), (PAY * 2, PAY + "# Now write payments.yml\n" + PAY)):
        assert text.count(old) == 1, old
        text = text.replace(old, new)
else:
    text = pathlib.Path(what).read_text()
PORT = {"8000": "20520", "9090": "20521", "9100": "20522", "9093": "20523"}
env = {**os.environ, "COMPOSE_PROJECT_NAME": "dfz-d52-bookshop-watch", "SHOP_PORT": "20520", "PROM_PORT": "20521", "NODE_PORT": "20522", "ALERT_PORT": "20523",
       "SHOP": "http://localhost:20520", "PROM": "http://localhost:20521", "CURL_HOME": str(copy)}
(copy / ".curlrc").write_text("silent\nshow-error\n")      # curl shows no progress in a terminal, but it does in a file
EDIT = {
    "# Now repair": "sed -i.x -e 's/avail{/avail_bytes{/' -e 's/size{/size_bytes{/' prometheus/alarms/bookshop.yml; rm prometheus/alarms/*.x",
    "# Now add": "cat " + str(TOP / "redo/brief/runs/d52/missing.txt") + " >> prometheus/alarms/bookshop.yml",
    "# Now write": "cp " + str(TOP / "redo/brief/runs/d52/payments.yml") + " prometheus/alarms/payments.yml"}
script, cmd = [], ""
for line in text.splitlines():
    if not cmd and (not line.strip() or line.startswith("#")):
        for k, v in EDIT.items():      # the reader does this in the editor
            if line.startswith(k): script.append(v)
        if line.strip(): script.append(f"printf '\\n%s\\n' {shlex.quote(line)}")
        continue
    cmd += line + "\n"
    if line.endswith("\\") or cmd.count("'") % 2: continue      # a command goes on after a backslash, or inside of quotes
    c = cmd.rstrip("\n"); cmd = ""
    real = re.sub(r"localhost:(8000|9090|9100|9093)", lambda m: "localhost:" + PORT[m[1]], c)
    if not c.startswith("@"): script.append(f"printf '%s\\n' {shlex.quote('$ ' + c)}")      # "@" hides a command that is only for the test
    script.append(real.lstrip("@"))
script.append("docker compose -f compose.yaml -f compose.watch.yaml -f compose.query.yaml -f compose.alarm.yaml down -v --rmi local >/dev/null 2>&1")
p = subprocess.Popen(["bash", "-c", "\n".join(script)], cwd=copy, env=env, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
for l in p.stdout:
    l = l.replace("dfz-d52-", "").replace(str(copy), "<this folder>").replace("/private", "")
    for a, b in PORT.items(): l = l.replace("localhost:" + b, "localhost:" + a).replace("0.0.0.0:" + b, "0.0.0.0:" + a)
    print(re.sub(r"/Users/\w+", "~", l), end="", flush=True)
