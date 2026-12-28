#!/usr/bin/env python3
"""paste.py [model]: each box of the page of d70, pasted at once into a real zsh, as a reader does it. Without the word "model", no model answers (a reader with no Ollama), and the containers run.
With "model", only the boxes that need no Docker run, with the model of this Mac, and the last command of box 5 runs three times."""
import json, os, pathlib, pty, re, select, shutil, sys, tempfile, time
here = pathlib.Path(__file__).resolve().parent; top = here.parents[3]
model = "model" in sys.argv
boxes = [s["try"] for s in json.loads((top / "redo/content/lessons/d70.json").read_text())["sections"]]
base = pathlib.Path(tempfile.mkdtemp(prefix="dfz-d70-")); work = base / "night-assistant"
shutil.copytree(top / "labs/night-assistant", work); (base / "home").mkdir()
f = work / "compose.yaml"; f.write_text(f.read_text().replace("night-assistant:1.0", "dfz-d70-night-assistant:1.0"))
docker = os.environ.get("DOCKER_CONFIG") or str(pathlib.Path.home() / ".docker")
pid, fd = pty.fork()
if pid == 0:
    os.chdir(work)
    os.environ.update(HOME=str(base / "home"), DOCKER_CONFIG=docker, TERM="xterm", COMPOSE_PROJECT_NAME="dfz-d70", PYTHONDONTWRITEBYTECODE="1", COMPOSE_PROGRESS="plain")
    if not model: os.environ["OLLAMA_URL"] = "http://localhost:1"
    os.execvp("zsh", ["zsh", "-f", "-i"])


def paste(text, limit=900):
    os.write(fd, b"\x1b[200~" + (text + "\necho BOX_END_$((1+1))").encode() + b"\x1b[201~\r")
    out, end = "", time.time() + limit
    while time.time() < end and "BOX_END_2" not in out:
        if select.select([fd], [], [], 1)[0]: out += os.read(fd, 65536).decode(errors="replace")
    out = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r", "", out).replace(str(base), "~")
    out = out.rsplit("BOX_END_$((1+1))", 1)[-1].strip()
    return "$ " + text.replace("\n", "\n$ ") + "\n\n" + out + ("" if "BOX_END_2" in out else "\nNOT FINISHED")


time.sleep(1)
for n, b in enumerate(boxes, 1):
    src = b["code"]["src"]
    if model:
        if "docker" in src: continue
        if n == 3: src += "\n" + src.split("\n")[0].replace(" --recorded 10", "")      # the third step of the box
        if n == 5: src += ("\n" + src.split("\n")[-1]) * 2
    print(f"\n#### box {n}: {b['title']}\n{paste(src)}", flush=True)
if not model: print(paste("docker compose down -v --rmi local; docker image rm dfz-d70-night-assistant:1.0", 120))
os.write(fd, b"exit\r"); time.sleep(1); shutil.rmtree(base, ignore_errors=True)
