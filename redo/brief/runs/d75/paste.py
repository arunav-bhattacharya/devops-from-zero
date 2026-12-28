#!/usr/bin/env python3
"""paste.py: each box of the page, pasted at once into a real terminal (a pty), as a reader does it, and then the task.
Two shells: zsh with a marked paste (the Terminal of macOS), and bash 3.2 with plain lines, one after the other. On the second Mac: redo/tools/m2.sh d75 lab redo/brief/runs/d75/paste.sh
A command that takes the next line as its input stops here with "NOT FINISHED"."""
import json, os, pathlib, pty, re, select, shutil, subprocess, sys, tempfile, time
here = pathlib.Path(__file__).resolve().parent
top = here.parents[3]
L = json.loads((top / "redo/content/lessons/d75.json").read_text())


def there(t): return t.replace("localhost:8001", "localhost:20751").replace("localhost:8002", "localhost:20752").replace("wheelaway:1.0", "dfz-d75p:1.0")


def paste(fd, box, marked, limit=420):
    body = there(box) + "\necho BOX_END_$((1+1))"
    os.write(fd, (b"\x1b[200~" + body.encode() + b"\x1b[201~\r") if marked else body.encode() + b"\n")
    out, end = "", time.time() + limit
    while time.time() < end:
        if select.select([fd], [], [], 1)[0]:
            out += os.read(fd, 65536).decode(errors="replace")
            if "BOX_END_2" in out: return out, True
    return out, False


print(f"this Mac: {os.cpu_count()} cores")
for shell, marked in ((["zsh", "-f", "-i"], True), (["/bin/bash", "--norc", "-i"], False)):
    base = pathlib.Path(tempfile.mkdtemp(prefix="dfz-d75p-")); work = base / "wheelaway"; shutil.copytree(top / "labs/wheelaway", work)
    f = work / "compose.yaml"; f.write_text(there(f.read_text()).replace("name: wheelaway", "name: dfz-d75p", 1).replace("  build: .", "  build: {context: ., labels: {dfz: d75}}").replace('"8001:', '"20751:').replace('"8002:', '"20752:'))
    f = work / "look.py"; f.write_text(f.read_text().replace("8001", "20751").replace("8002", "20752"))
    (base / "home").mkdir()
    try:
        pid, fd = pty.fork()
        if pid == 0:
            os.chdir(work); os.environ.update(HOME=str(base / "home"), TERM="xterm", PS1="$ ", COMPOSE_PROGRESS="quiet", COMPOSE_MENU="false")
            os.execvp(shell[0], shell)
        time.sleep(2); print(f"\n######## {shell[0]}, {'marked paste' if marked else 'plain lines'}", flush=True)
        for n, s in enumerate(L["sections"], 1):
            t = time.time(); out, ok = paste(fd, s["try"]["code"]["src"], marked)
            out = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r", "", out)
            keep = [l for l in out.splitlines() if re.match(r"(old copy|new copy|ERROR|error|saved|SET|ALTER|INSERT|Time|the slowest|\d+ rows| *\d+ \||[ \d]+$|\(\d| number| \w+ *$|[<>] |Untagged)", l)]
            print(f"\n== box {n}: {'finished' if ok else 'NOT FINISHED'}, {time.time() - t:.0f} s"); print("\n".join(l[:110] for l in keep), flush=True)
            if not ok: print(out[-900:]); os.write(fd, b"\x03"); time.sleep(1)
        os.write(fd, b"\nexit\n")
    finally:
        subprocess.run(["docker", "compose", "down", "-v"], cwd=work, capture_output=True); subprocess.run(["docker", "image", "rm", "-f", "dfz-d75p:1.0"], capture_output=True); shutil.rmtree(base)

# two sentences of page part 5: a new column that must have a value
base = pathlib.Path(tempfile.mkdtemp(prefix="dfz-d75p-")); work = base / "wheelaway"; shutil.copytree(top / "labs/wheelaway", work)
f = work / "compose.yaml"; f.write_text(there(f.read_text()).replace("name: wheelaway", "name: dfz-d75p", 1).replace('"8001:', '"20751:').replace('"8002:', '"20752:'))
sh = lambda c: print("$ " + c + "\n" + (lambda r: r.stdout + r.stderr)(subprocess.run(there(c).replace("exec db", "exec -T db"), shell=True, cwd=work, stdin=subprocess.DEVNULL, capture_output=True, text=True)).strip(), flush=True)
try:
    print("\n######## a new column with NOT NULL"); subprocess.run(["docker", "compose", "up", "-d", "--build", "--wait"], cwd=work, capture_output=True)
    sh('docker compose exec db psql -c "ALTER TABLE booking ADD COLUMN key_code text NOT NULL"')
    sh('''docker compose exec db psql -c "ALTER TABLE booking ADD COLUMN key_code text NOT NULL DEFAULT 'none'"''')
    sh("curl -s -d 7230 localhost:8001/code/4"); sh('docker compose exec db psql -c "SELECT * FROM booking ORDER BY number"')
finally:
    subprocess.run(["docker", "compose", "down", "-v"], cwd=work, capture_output=True); subprocess.run(["docker", "image", "rm", "-f", "dfz-d75p:1.0"], capture_output=True); shutil.rmtree(base)
