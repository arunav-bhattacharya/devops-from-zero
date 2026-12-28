#!/usr/bin/env python3
"""Each box of the page of d54, then its lab, pasted at once into a real zsh (a pty), as a reader does it.
    python3 redo/brief/runs/d54/paste.py > redo/brief/runs/d54/paste.log
The test has its own names (dfz-d54-...) and the ports 20540 to 20543; the print shows those of the page. WORK is the folder for the copy of the lab."""
import json, os, pathlib, pty, re, select, shutil, subprocess, sys, tempfile, time
top = pathlib.Path(__file__).resolve().parents[4]
L = json.loads((top / "redo/content/lessons/d54.json").read_text())
PORT = {"8000": "20540", "9090": "20541", "3000": "20542", "3100": "20543"}
root = pathlib.Path(tempfile.mkdtemp(dir=os.environ.get("WORK"))).resolve(); work = root / "campus-logs"; home = root / "home"
shutil.copytree(top / "labs/campus-logs", work, ignore=shutil.ignore_patterns("__pycache__"))
(home / ".docker").mkdir(parents=True); plug = pathlib.Path.home() / ".docker/cli-plugins"
if plug.exists(): (home / ".docker/cli-plugins").symlink_to(plug)
host = os.environ.get("DOCKER_HOST") or subprocess.run(["docker", "context", "inspect", "--format", "{{.Endpoints.docker.Host}}"], capture_output=True, text=True).stdout.strip()
env = {**os.environ, "HOME": str(home), "DOCKER_CONFIG": str(home / ".docker"), "DOCKER_HOST": host, "TERM": "xterm", "PS1": "$ ", "COMPOSE_PROJECT_NAME": "dfz-d54-campus-logs", "HOMEWORK_PORT": "20540", "PROM_PORT": "20541",
       "GRAFANA_PORT": "20542", "LOKI_PORT": "20543", "LOKI": "http://localhost:20543", "TZ": "Europe/Paris"}
real = lambda c: re.sub(r"campus-logs-(\w+)-1", r"dfz-d54-campus-logs-\1-1", re.sub(r"localhost:(8000|9090|3000|3100)", lambda m: "localhost:" + PORT[m[1]], c))
pid, fd = pty.fork()
if pid == 0:
    os.chdir(work); os.environ.clear(); os.environ.update(env); os.execvp("zsh", ["zsh", "-f", "-i"])
time.sleep(2)


def paste(box, limit):
    os.write(fd, b"\x1b[200~" + (real(box) + "\necho BOX_END_$((1+1))").encode() + b"\x1b[201~\r")
    got, end = "", time.time() + limit
    while time.time() < end and "BOX_END_2" not in got:
        if select.select([fd], [], [], 1)[0]: got += os.read(fd, 65536).decode(errors="replace")
    ok = "BOX_END_2" in got
    if not ok: os.write(fd, b"\x03"); time.sleep(1)
    got = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]", "", got).replace("dfz-d54-", "").replace(str(work), "<this folder>")
    for a, b in PORT.items(): got = got.replace("localhost:" + b, "localhost:" + a)
    rows = [r for r in re.split(r"[\r\n]+", got) if re.match(r"(\d\d:\d\d:\d\d \{|\d+ (lines)?$|[\d,]+ lines|\{service|Loki read|FIRING|RESOLVED|the phone|handed in|error|no lines|no answer|number |\w{12} \w+$|20\d\d-|\w{3} \w{3}|24 |1000$|1$|Error|zsh:|curl:|.*(rror response|denied|not found))", r)]
    return ok, rows


boxes = [(f"box {i}: {s['try']['title']}", s["try"]["code"]["src"]) for i, s in enumerate(L["sections"], 1) if s.get("try")] + [("the lab", L["lab"]["run"])]
try:
    for name, box in boxes:
        t = time.time(); ok, rows = paste(box, 900)
        print(f"\n== {name}: {'finished' if ok else 'NOT FINISHED'} after {time.time() - t:.0f} s"); print("\n".join(r[:230] for r in rows), flush=True)
        if name.startswith("box 5"): time.sleep(60)      # the reader looks at the two pages
finally:
    subprocess.run(["docker", "compose", "-f", "compose.yaml", "-f", "compose.loki.yaml", "down", "-v", "--rmi", "local"], cwd=work, env=env, capture_output=True)
    os.write(fd, b"\nexit\n"); shutil.rmtree(root, ignore_errors=True)
