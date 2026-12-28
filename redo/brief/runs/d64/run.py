#!/usr/bin/env python3
"""run.py (--page | FILE.cmds ...): runs commands in one terminal, in a copy of labs/greenleaf/access, and prints them with their output. The logs show the names of the lesson.

The computer is shared. So while a command runs, each container, image, network and cluster has the prefix "dfz-d64-", the port is 20640, and the home folder is a temporary one.
Start it on the second Mac: redo/tools/m2.sh d64 run python3 redo/brief/runs/d64/run.py --log film1.log film.cmds"""
import fcntl, json, os, pathlib, pty, re, select, shutil, struct, subprocess, sys, tempfile, termios, threading, time
HERE = pathlib.Path(__file__).resolve().parent; TOP = HERE.parents[3]; W = pathlib.Path(tempfile.mkdtemp(prefix="d64-")).resolve(); D = W / "access"; H = W / "home"; H.mkdir()
A = sys.argv[1:]; LOG = open(HERE / A[A.index("--log") + 1], "w") if "--log" in A else None
if LOG: i = A.index("--log"); del A[i:i + 2]
def out(*a):
    print(*a, flush=True)
    if LOG: print(*a, file=LOG, flush=True)
shutil.copytree(TOP / "labs/greenleaf/access", D, ignore=shutil.ignore_patterns("shop-code", "shop-copy", "__pycache__"))
P = "dfz-d64-"; NET = P + "net"
def there(c):
    c = c.replace("localhost:8000", "localhost:20640").replace("hostPort: 8000", "hostPort: 20640")
    c = re.sub(r"(?<![\w/.-])greenleaf:(?=1\.)", P + "greenleaf:", c); c = re.sub(r"--name greenleaf\b", f"--name {P}greenleaf", c)
    c = c.replace("--network kind", "--network " + NET).replace("--name db ", f"--name {P}db ").replace("docker build ", "docker build --label dfz=d64 ")
    return re.sub(r"(docker (?:exec|logs|rm)(?: -\w+)*) db\b", rf"\1 {P}db", c)
for f in D.rglob("*"):
    if f.is_file() and f.suffix in (".sh", ".yaml"): f.write_text(there(f.read_text()))
(H / ".curlrc").write_text("-s\n-S\n")
ENV = {**os.environ, "HOME": str(H), "KUBECONFIG": str(W / "kube"), "KIND_EXPERIMENTAL_DOCKER_NETWORK": NET, "BUILDKIT_PROGRESS": "plain", "TERM": "dumb", "GIT_PAGER": "cat", "UV_CACHE_DIR": str(W / "uv")}
def back(o):
    o = re.sub(r"\b([0-9a-f]{6})[0-9a-f]{18}\b", r"\1...", o)      # no complete random password goes into a log
    o = re.sub(r"(DB_PASSWORD: \w{6})[\w=]+", r"\1...", o)
    o = re.sub(r"\x1b\[[0-9;]*m", "", o).replace(str(H), "~").replace(str(D), "<this folder>").replace(str(W), "<temp>").replace("20640", "8000")
    return re.sub(r"/Users/\w+", "~", o.replace("/private/var", "/var").replace(NET, "kind").replace(P, ""))
sh = subprocess.Popen(["bash"], cwd=D, env=ENV, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
def run(c):
    out("$ " + c); t = time.time(); sh.stdin.write(there(c) + "\necho \"@@ $?\"\n"); sh.stdin.flush(); o = ""; code = "?"
    for l in sh.stdout:
        if m := re.search(r"@@ (\d+)$", l.rstrip("\n")): o += l[:m.start()]; code = m[1]; break
        o += l
    if c.startswith("./start.sh") and code != "0": out(back(o)); sys.exit("the start stopped")
    s = time.time() - t; out(back(o).rstrip("\n") + ("\n" if o.strip() else "") + (f"[exit {code}] " if code != "0" else "") + (f"[{s:.1f} s]" if s > 4 else ""))
def paste(text, limit=1200):
    """Types the full text at once into a new terminal of 24 lines, as a reader who pastes a box."""
    a, b = pty.openpty(); fcntl.ioctl(b, termios.TIOCSWINSZ, struct.pack("HHHH", 24, 100, 0, 0))
    e = {k: v for k, v in ENV.items() if k != "GIT_PAGER"} | {"TERM": "xterm", "PS1": "$ ", "BASH_SILENCE_DEPRECATION_WARNING": "1"}
    q = subprocess.Popen(["bash", "--norc", "--noprofile", "-i"], cwd=D, env=e, stdin=b, stdout=b, stderr=b, start_new_session=True, preexec_fn=lambda: fcntl.ioctl(0, termios.TIOCSCTTY, 0)); os.close(b); time.sleep(1)
    data = (there(text) + '\necho "@""@ end"\n').encode(); threading.Thread(target=lambda: os.write(a, data) if len(data) < 900 else [os.write(a, data[i:i + 200]) for i in range(0, len(data), 200)], daemon=True).start()
    o = b""; t = time.time()
    while b"@@ end" not in o and time.time() - t < limit:
        if select.select([a], [], [], 2)[0]:
            try: o += os.read(a, 65536)
            except OSError: break
    out(re.sub(r"\x1b[\[(>=?][0-9;?]*[A-Za-z]?", "", back(o.decode(errors="replace")).replace("\r", "")), f"\n[{time.time() - t:.0f} s]", "" if b"@@ end" in o else "THE BOX DID NOT END"); q.kill(); os.close(a)
def boxes():
    L = json.loads((TOP / "redo/content/lessons/d64.json").read_text())
    for i, s in enumerate(L["sections"], 1):
        if i == len(L["sections"]): out("\n## the task, before the clean-up"); lines((HERE / "task.cmds").read_text())
        if s.get("try"): out(f"\n## box {i}, pasted at once: {s['try']['title']}"); paste(s["try"]["code"]["src"])
def lines(text):
    cmd = ""
    for l in text.splitlines():
        if not cmd and (not l.strip() or l.startswith("#")):
            if l.startswith("## sleep"): time.sleep(int(l.split()[2]))
            elif l == "## paste the boxes": boxes()
            elif l.startswith("## then "): out("\n@ " + l.split()[2]); lines((HERE / l.split()[2]).read_text())
            elif l.strip(): out("\n" + l)
            continue
        cmd += l + "\n"
        if not l.endswith("\\"): run(cmd.rstrip("\n")); cmd = ""
def gone():
    q = lambda *a: subprocess.run(a, capture_output=True, text=True).stdout.split()
    subprocess.run(["kind", "delete", "cluster", "--name", P + "greenleaf", "-q"], env=ENV)
    for n in q("docker", "ps", "-aq", "--filter", f"name={P}"): q("docker", "rm", "-fv", n)
    q("docker", "network", "rm", NET); I = [i for i in q("docker", "images", "--format", "{{.Repository}}:{{.Tag}}") if i.startswith(P)]
    if I: q("docker", "rmi", "-f", *I)
    q("docker", "image", "prune", "-f", "--filter", "label=dfz=d64"); sh.stdin.close(); shutil.rmtree(W, ignore_errors=True)
try:
    out(time.strftime("%Y-%m-%d %H:%M"), "| a Mac with 18 cores, Docker with 10 processors and 20 GB")
    for a in A:
        if a == "--page":
            L = json.loads((TOP / "redo/content/lessons/d64.json").read_text())
            for i, s in enumerate(L["sections"], 1):
                if i == len(L["sections"]): out("\n## the task, before the clean-up"); lines((HERE / "task.cmds").read_text())
                if s.get("try"): out(f"\n## box {i}: {s['try']['title']}"); lines(s["try"]["code"]["src"])
        else: lines((HERE / a).read_text())
    out("\nend")
finally: gone()
