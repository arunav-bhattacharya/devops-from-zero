#!/usr/bin/env python3
"""paste.py: each box of the page, pasted at once into a real terminal (a pty), as a reader does it.
Two shells: zsh with a marked paste (the Terminal of macOS), and bash 3.2 with plain lines, one after the other.
A command that takes the next line as its input stops here with "NOT FINISHED". On the second Mac: redo/tools/m2.sh d76 lab redo/brief/runs/d76/paste.sh"""
import json, os, pathlib, pty, re, select, shutil, subprocess, sys, tempfile, time
here = pathlib.Path(__file__).resolve().parent
top = here.parents[3]
lesson = json.loads((top / "redo/content/lessons/d76.json").read_text())
PORTS = {"8080": "20760", "8090": "20761", "8082": "20762"}


def ports(text):
    return re.sub(r"localhost:(8080|8090|8082)", lambda m: "localhost:" + PORTS[m[1]], text)


def paste(fd, box, marked, limit=150):
    body = ports(box) + "\necho BOX_END_$((1+1))"
    os.write(fd, (b"\x1b[200~" + body.encode() + b"\x1b[201~\r") if marked else body.encode() + b"\n")
    out, end = "", time.time() + limit
    while time.time() < end:
        if select.select([fd], [], [], 1)[0]:
            out += os.read(fd, 65536).decode(errors="replace")
            if "BOX_END_2" in out:
                return out, True
    return out, False


for shell, marked in ((["zsh", "-f", "-i"], True), (["/bin/bash", "--norc", "-i"], False)):
    work = pathlib.Path(tempfile.mkdtemp()) / "wheelhouse-canary"
    shutil.copytree(top / "labs/wheelhouse-canary", work)
    for f in work.glob("compose*.yaml"):
        t = f.read_text().replace("name: wheelhouse", "name: dfz-d76-wheelhouse")
        for a, b in PORTS.items():
            t = t.replace(f"127.0.0.1:{a}:", f"127.0.0.1:{b}:")
        f.write_text(t)
    f = work / "customers.py"; f.write_text(ports(f.read_text()))
    home = work.parent / "home"; home.mkdir()
    pid, fd = pty.fork()
    if pid == 0:
        os.chdir(work); os.environ.update(HOME=str(home), TERM="xterm", PS1="$ ")
        os.execvp(shell[0], shell)
    time.sleep(2)
    print(f"\n######## {shell[0]}, {'marked paste' if marked else 'plain lines'}")
    for n, s in enumerate(lesson["sections"], 1):
        out, ok = paste(fd, s["try"]["code"]["src"], marked)
        out = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r", "", out)
        keep = [l for l in out.splitlines() if re.match(r"(group |new|old|off|on |shop |\d+ +\S|Set-Cookie|nginx: conf|good page|bad page|<button| +\d+ <button|\d+$)", l)]
        print(f"\n== box {n}: {'finished' if ok else 'NOT FINISHED'}"); print("\n".join(l[:90] for l in keep))
        if not ok:
            print(out[-900:]); os.write(fd, b"\x03"); time.sleep(1)
    os.write(fd, b"\nexit\n")
    for c in (["docker", "compose", "down"], ["docker", "compose", "-f", "compose.flag.yaml", "down"]):
        subprocess.run(c, cwd=work, capture_output=True)
    shutil.rmtree(work.parent)
