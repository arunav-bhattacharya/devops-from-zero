"""run.py FILE [FOLDER]: copy labs/nailbox-compose into FOLDER, run the commands of FILE there in a wide terminal, and print each one with its last picture.

    uv run --with pyte python run.py film.cmds FOLDER
    uv run --with pyte python run.py --page FOLDER      each box of the page (content/lessons/d21.json), in its order, then the task (task.cmds)

The computer is shared, so the project "nailbox" is "dfz-d21" and port 8000 is 20210 while a command runs. The print has the names of the lesson again (the two project names have seven letters, so the columns stay).
"@wait 10" waits, "@use FILE" copies a file of this folder or of the lab to compose.yaml, "@until TEXT | COMMAND" repeats a command until its output has TEXT, "## ..." is a heading, "\\" continues a command.
"""
import json, os, pathlib, pty, re, select, shutil, struct, subprocess, sys, tempfile, time, fcntl, termios
import pyte

H = pathlib.Path(__file__).resolve().parent; TOP = H.parents[3]; LAB = TOP / "labs/nailbox-compose"
D = pathlib.Path(sys.argv[2]).resolve() / "nailbox-compose"
shutil.rmtree(D, ignore_errors=True); shutil.copytree(LAB, D, ignore=shutil.ignore_patterns("__pycache__"))
CURL = tempfile.mkdtemp(); pathlib.Path(CURL, ".curlrc").write_text("silent\nshow-error\n")
ENV = {**os.environ, "COMPOSE_PROJECT_NAME": "dfz-d21", "CURL_HOME": CURL, "TERM": "xterm-256color", "DOCKER_CLI_HINTS": "false"}   # no advertising lines of Docker Desktop


def port(p): p.write_text(re.sub(r"(?<!\d)8000:8000", "20210:8000", p.read_text()))
for f in D.glob("compose*.yaml"): port(f)


def there(c):
    c = c.replace("nailbox_", "dfz-d21_").replace("nailbox-web-1", "dfz-d21-web-1").replace("nailbox-redis-1", "dfz-d21-redis-1")
    c = re.sub(r"(?<![\w-])nailbox-(web|fill)(?![\w-])", r"dfz-d21-\1", c)
    return re.sub(r"(?<!\d)8000:8000", "20210:8000", c).replace("localhost:8000", "localhost:20210")


def back(o): return re.sub(r"/Users/\w+", "~", o.replace("dfz-d21", "nailbox").replace("20210", "8000").replace("/private" + str(D), "<this folder>").replace(str(D), "<this folder>"))


def term(c, limit=170):
    W = 90 if re.match(r"docker compose (up|down|run)", c) else 170
    pid, fd = pty.fork()
    if pid == 0:
        os.chdir(D); os.execvpe("bash", ["bash", "-c", there(c)], ENV)
    fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", 200, W, 0, 0))
    s = pyte.Screen(W, 200); st = pyte.ByteStream(s); end = time.time() + limit
    while time.time() < end:
        if select.select([fd], [], [], 1)[0]:
            try: b = os.read(fd, 65536)
            except OSError: break
            if not b: break
            st.feed(b)
    else: os.kill(pid, 9)
    code = os.waitstatus_to_exitcode(os.waitpid(pid, 0)[1])
    return "\n".join(l.rstrip() for l in s.display).rstrip(), code


def run(text):
    cmd = ""
    for line in text.splitlines():
        if not cmd:
            if not line.strip(): continue
            if line.startswith("#"): print("\n" + line, flush=True); continue
            if line.startswith("@wait"): time.sleep(float(line.split()[1])); continue
            if line.startswith("@use"):
                n = line.split()[1]; shutil.copy(H / n if (H / n).exists() else LAB / n, D / "compose.yaml"); port(D / "compose.yaml"); print(f"[compose.yaml is now {n}]"); continue
            if line.startswith("@until"):
                want, c = line[6:].split("|", 1); t = time.time()
                while want.strip() not in term(c.strip())[0] and time.time() - t < 60: time.sleep(.3)
                print(f"[after {time.time() - t:.1f} s: {want.strip()}]"); continue
        cmd += line + "\n"
        if line.endswith("\\"): continue
        t = time.time(); o, c = term(cmd); t = time.time() - t
        print("$ " + cmd.rstrip("\n") + "\n" + back(o) + (f"\n[exit {c}]" if c else "") + f"\n[{t:.1f} s]", flush=True)
        if "compose up" in cmd: time.sleep(1)   # the time that a person needs for the next command
        cmd = ""


if __name__ == "__main__":
    if sys.argv[1] == "--page":
        L = json.loads((TOP / "redo/content/lessons/d21.json").read_text())
        for i, s in enumerate(L["sections"], 1):
            t = s.get("try") or {}
            if t: print(f"\n## box {i}: {t['title']}", flush=True); run(t["code"]["src"])
        print("\n## the task", flush=True); run((H / "task.cmds").read_text())
    else: run(pathlib.Path(sys.argv[1]).read_text())
