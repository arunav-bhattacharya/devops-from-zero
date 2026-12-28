"""paste.py: each box of the page, pasted at once into a real terminal (a pty), as a reader does it. zsh with a marked paste, then bash with plain lines.
The box with the cluster runs one time, in zsh, with a cluster name of its own. python3 redo/tools/turn.py kube 2 -- python3 redo/brief/runs/d73/paste.py > redo/brief/runs/d73/paste.log
SCRATCH = a folder for HOME."""
import json, os, pathlib, pty, re, select, shutil, subprocess, sys, tempfile, time
top = pathlib.Path(__file__).resolve().parents[4]; C = "dfz-d73-paste"
lesson = json.loads((top / "redo/content/lessons/d73.json").read_text())
sock = os.environ.get("DOCKER_HOST") or subprocess.run(["docker", "context", "inspect", "--format", "{{.Endpoints.docker.Host}}"], capture_output=True, text=True).stdout.strip()
conf = os.environ.get("DOCKER_CONFIG", os.path.expanduser("~/.docker"))
def paste(fd, box, marked, limit):
    body = re.sub(r"--name first-thirty", "--name " + C, box) + "\necho BOX_END_$((1+1))"
    os.write(fd, (b"\x1b[200~" + body.encode() + b"\x1b[201~\r") if marked else body.encode() + b"\n"); out, end = "", time.time() + limit
    while time.time() < end:
        if select.select([fd], [], [], 1)[0]:
            out += os.read(fd, 65536).decode(errors="replace")
            if "BOX_END_2" in out: return out, True
    return out, False
for shell, marked in ((["zsh", "-f", "-i"], True), (["/bin/bash", "--norc", "-i"], False)):
    root = pathlib.Path(tempfile.mkdtemp(dir=os.environ.get("SCRATCH"))); work = root / "first-thirty"; shutil.copytree(top / "labs/first-thirty", work)
    pid, fd = pty.fork()
    if pid == 0:
        os.chdir(work); os.environ.update(HOME=str(root), KUBECONFIG=str(root / "kube"), DOCKER_HOST=sock, DOCKER_CONFIG=conf, TERM="xterm", PS1="$ "); os.execvp(shell[0], shell)
    time.sleep(2); print(f"\n######## {shell[0]}, {'marked paste' if marked else 'plain lines'}")
    try:
        for n, src in enumerate([s["try"]["code"]["src"] for s in lesson["sections"]] + [lesson["lab"]["run"]], 1):
            kube = "kind create" in src
            if kube and not marked: continue
            out, ok = paste(fd, src, marked, 600 if kube else 30); out = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r|\x08", "", out)
            print(f"\n== box {n}: {'finished' if ok else 'NOT FINISHED'}")
            print("\n".join(l.replace(C, "first-thirty")[:110] for l in out.splitlines() if re.match(r"(18:\d\d|minute|STOP|GO|\d$|\d{10},| +\d+ 2\.|deployment|Deleted|[2-5] +<none>|error|zsh:|bash:|.*(rror|not found|denied))", l)))
            if not ok: print(out[-900:]); break
        os.write(fd, b"\nexit\n"); time.sleep(1); print("left in the folder:", sorted({str(p.relative_to(work)) for p in work.rglob("*") if p.is_file()} - {str(p.relative_to(top / "labs/first-thirty")) for p in (top / "labs/first-thirty").rglob("*") if p.is_file()}))
    finally:
        if marked:
            subprocess.run(["kind", "delete", "cluster", "--name", C], capture_output=True)
            subprocess.run(["docker", "rmi", "-f", "bookshop:2.3", "bookshop:2.4", "bookshop:2.5"], capture_output=True)
        shutil.rmtree(root)
