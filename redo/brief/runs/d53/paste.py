#!/usr/bin/env python3
"""Each box of the page, pasted at once into a real terminal (zsh with a marked paste, as the Terminal of macOS), in a copy of labs/campus. After a box come the commands that stand in its steps (edits.json: "before" = the work in the editor, "after" = the commands of the steps, @ = only for the test).
    redo/tools/m2.sh d53 run python3 redo/brief/runs/d53/paste.py        log: paste.log"""
import json, os, pathlib, pty, re, select, shutil, sys, time
TOP = pathlib.Path(__file__).resolve().parents[4]; RUN = TOP / "redo/brief/runs/d53"; LOG = open(RUN / "paste.log", "w")
L, E = json.loads((TOP / "redo/content/lessons/d53.json").read_text()), json.loads((RUN / "edits.json").read_text())
M = pathlib.Path.home() / "dfz-mirror/tmp"; base = (M if M.is_dir() else pathlib.Path(os.environ.get("TMPDIR", "/tmp")).resolve()) / "w-d53-paste"
shutil.rmtree(base, ignore_errors=True); (base / "home").mkdir(parents=True); work = base / "campus"
shutil.copytree(TOP / "labs/campus", work, ignore=shutil.ignore_patterns("__pycache__", "week.txt"))
P = {"8000": "20536", "9090": "20537", "3000": "20538"}
env = dict(HOME=str(base / "home"), TERM="xterm", DOCKER_CONFIG=os.environ.get("DOCKER_CONFIG", str(pathlib.Path.home() / ".docker")), COMPOSE_PROJECT_NAME="dfz-d53-paste", COURSES_PORT="20536", PROM_PORT="20537", GRAFANA_PORT="20538", PROM="http://localhost:20537", COMPOSE_PROGRESS="plain")
if os.environ.get("DOCKER_HOST"): env["DOCKER_HOST"] = os.environ["DOCKER_HOST"]
pid, fd = pty.fork()
if pid == 0: os.chdir(work); os.environ.update(env); os.execvp("zsh", ["zsh", "-f", "-i"])
bad = 0
def paste(text, show=True, limit=420):
    global bad
    real = re.sub(r"localhost:(8000|9090|3000)", lambda m: "localhost:" + P[m[1]], text)
    os.write(fd, b"\x1b[200~" + (real + "\necho BOX_END_$((1+1))").encode() + b"\x1b[201~\r"); out, end = "", time.time() + limit
    while time.time() < end and "BOX_END_2" not in out:
        if select.select([fd], [], [], 1)[0]: out += os.read(fd, 65536).decode(errors="replace")
    ok = "BOX_END_2" in out; bad += not ok
    out = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r|.\x08", "", out); out = out.split("BOX_END_$((1+1))")[-1].split("BOX_END_2")[0]
    rows = [l for l in out.split("\n") if l.strip() and not re.match(r"^\s*#\d+ |^\s*(Image|Network|Volume) |^\s*Container .* (Creating|Created|Starting|Waiting|Stopping|Running|Recreate|Recreated|Restarting|Removing)\s*$", l)]
    t = "\n".join(rows).replace("dfz-d53-paste", "campus"); t = re.sub(r"/Users/\w+", "~", t)
    for a, b in P.items(): t = t.replace("localhost:" + b, "localhost:" + a)
    if show: print("$ " + text, file=LOG)
    print(t, file=LOG); print("[the box ended]" if ok else "[NOT FINISHED]", file=LOG, flush=True); return ok
time.sleep(2); paste("git init -q -b main; git config user.name Alice; git config user.email alice@campus.example; git add -A; git commit -qm start", False)
boxes = [(f"## box {i}: {s['try']['title']}", s["try"]["code"]["src"]) for i, s in enumerate(L["sections"], 1) if s.get("try")] + [("## the lab", L["lab"]["run"])]
for title, src in boxes:
    print("\n" + title, file=LOG); key = title.split(":")[0]
    if key in E["before"]: paste(E["before"][key], False)
    if not paste(src): break
    for c in E["after"].get(key, []): paste(c.lstrip("@"), not c.startswith("@"))
paste("docker compose down -v --rmi local >/dev/null 2>&1", False); print("not finished:", bad, file=LOG, flush=True)
os.write(fd, b"exit\r"); shutil.rmtree(base, ignore_errors=True); print((RUN / "paste.log").read_text()[-1500:])
