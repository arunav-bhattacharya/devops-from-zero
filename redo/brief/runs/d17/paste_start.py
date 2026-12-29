#!/usr/bin/env python3
"""paste_start.py LESSON before|after [ROUNDS]: pastes each box of a page at once into a real zsh, as the copy button does it, and looks if a client asks a server that does not listen yet.

A box that needs more than a paste (an editor, a shell in the container) is changed for this test; the log says it with "[test: ...]". Names begin with dfz-<lesson>-, ports are 20000 + 10 x lesson, and the log has the names of the page again.
The log is redo/brief/runs/<lesson>/paste-start.log. Run it with turn.py (labhere:3) or m2.sh. The way to paste comes from runs/d47/boxes.py."""
import json, os, pathlib, pty, re, select, shutil, signal, subprocess, sys, tempfile, time
ID, PHASE, ROUNDS = sys.argv[1], sys.argv[2], int((sys.argv + ["3"])[3]); ROOT = pathlib.Path(__file__).resolve().parents[4]; P = f"dfz-{ID}-"; BASE = 20000 + 10 * int(ID[1:])
C = {  # folder, names, own images, ports in their order, boxes
 "d06": dict(lab="sales-report", names="bookshop", images="bookshop-server", ports="8080", boxes=[1]),
 "d10": dict(lab="shop-move", boxes=[1, 2, 3, 4, 5, 6]),
 "d11": dict(lab="city-power", boxes=[1, 2, 3, 4, 5, 6, 7]),
 "d17": dict(lab="nailbox-first", names="web,second,nailbox", ports="8080,8081,8000", boxes=[4, 5, 6, 7]),
 "d18": dict(lab="nailbox-price", names="server1,server2,registry,old", images="nailbox", ports="8001,8002,8003,5001", boxes=[1, 2, 3, 4, 5]),
 "d19": dict(lab="nailbox-build", names="nailbox", images="nailbox", ports="8000", boxes=[1, 3, 5, 6]),
 "d20": dict(lab="nailbox", names="nailbox,redis,nailbox-file,nailbox-fil,nailbox-data,nailbox-net", images="nailbox", ports="8000", boxes=[1, 2, 3, 4, 5, 6, 7]),
 "d21": dict(lab="nailbox-compose", ports="8000", boxes=[1, 2, 3, 4, 5, 6]),
 "d22": dict(lab="nailbox-release", names="packages,nailbox", images="nailbox", ports="8022,8000", boxes=[1]),
 "d27": dict(lab="publish-safely", names="registry,shop", ports="5001,8000", boxes=[1, 2, 3, 4, 5, 6]),
 "d36": dict(lab="parcelpost", ports="8080", boxes=[1, 6, "lab"]),
 "d37": dict(lab="parcelpost", sub="emails", ports="8081,,,,8025", boxes=[1, 5]),
}[ID]
NAMES = sorted(filter(None, C.get("names", "").split(",")), key=len, reverse=True); IMAGES = [x for x in C.get("images", "").split(",") if x]
PORT = {p: str(BASE + i) for i, p in enumerate(C.get("ports", "").split(",")) if p}; W = pathlib.Path(tempfile.mkdtemp(prefix=f"dfz-{ID}-paste-")).resolve(); PROJECT = f"dfz-{ID}"
L = json.loads((ROOT / f"redo/content/lessons/{ID}.json").read_text()); OLDPROJECT = {"d21": "nailbox", "d11": "city-power", "d10": "shop-move"}.get(ID)
sh = lambda c, **k: subprocess.run(c, shell=True, capture_output=True, text=True, **k).stdout
real = os.path.expanduser("~"); HOME = W / "home"; HOME.mkdir(); (HOME / ".gitconfig").write_text("[user]\n name = Mia\n email = mia@example.com\n")
ENV = {**os.environ, "HOME": str(HOME), "DOCKER_CONFIG": os.environ.get("DOCKER_CONFIG", real + "/.docker"), "DOCKER_HOST": os.environ.get("DOCKER_HOST") or sh("docker context inspect -f '{{.Endpoints.docker.Host}}'").strip(), "DOCKER_CLI_HINTS": "false", "BUILDKIT_PROGRESS": "plain", "COMPOSE_PROGRESS": "plain", "NO_COLOR": "1", "ANSIBLE_NOCOLOR": "1", "PYTHONWARNINGS": "ignore", "PYTHONDONTWRITEBYTECODE": "1", "UV_CACHE_DIR": real + "/.cache/uv", "UV_PYTHON_INSTALL_DIR": real + "/.local/share/uv/python", "TERM": "xterm", "PS1": "$ ", "COLUMNS": "200", "LINES": "50"}
ENV.pop("VIRTUAL_ENV", None)
if OLDPROJECT: ENV["COMPOSE_PROJECT_NAME"] = PROJECT
if ID == "d27": ENV["REGISTRY"] = f"localhost:{PORT['5001']}"
if ID in ("d36", "d37"): ENV.update(PATH=f"{W}/bin:{os.environ['PATH']}", UV_TOOL_DIR=f"{W}/tools", UV_TOOL_BIN_DIR=f"{W}/bin", ANSIBLE_SSH_CONTROL_PATH_DIR=f"/tmp/dfz-{ID}-cp")      # a short path: ssh allows 104 letters


def there(c):
    for n in IMAGES:
        c = re.sub(r"(?<![\w/.-])" + re.escape(n) + r":(?=[\w.]+)(?!/)", P + n + ":", c)
        c = re.sub(r"(docker (?:image ls|images|image history|history)(?: -{1,2}[\w-]+(?:=\S+)?)*) " + re.escape(n) + r"(?=\s|$)", lambda m: m[1] + " " + P + n, c)
    for n in NAMES: c = re.sub(r"(?<![\w/.-])(name=)?" + re.escape(n) + r"(?=[\s\"',)]|$|:/)", lambda m: (m[1] or "") + P + n, c)
    for p, q in PORT.items(): c = re.sub(rf"(?<!\d){p}:(\d+)", rf"{q}:\1", c); c = re.sub(rf"(localhost|127\.0\.0\.1):{p}\b", rf"\1:{q}", c)
    if OLDPROJECT: c = re.sub(rf"\b{OLDPROJECT}(?=[_-](?:web|redis|app|default|orders)|_)", PROJECT, c)
    return re.sub(r"(?m)docker ps( -a)?(?= |$)(?!.*--filter)", lambda m: m[0] + f" --filter name={P}", c)


def back(o):
    for p, q in PORT.items(): o = o.replace(q, p)
    for f in ("/host_mnt" + str(W), "/private" + str(W), str(W)): o = o.replace(f, "<work>")
    if OLDPROJECT: o = o.replace(PROJECT, OLDPROJECT)
    return re.sub(r"/Users/\w+", "~", o.replace(P, "").replace(real, "~"))


class Shell:
    def __init__(s, cwd):
        s.pid, s.fd = pty.fork()
        if s.pid == 0: os.chdir(cwd); os.execvpe("zsh", ["zsh", "-f", "-i"], ENV)
        os.set_blocking(s.fd, False); s.rest = b""
    def get(s):
        try: return os.read(s.fd, 65536)
        except BlockingIOError: return b""
    def paste(s, src, limit=900):
        ready = s.rest; t = time.time()
        while b"\x1b[?2004h" not in ready: select.select([s.fd], [], [], 1); ready += s.get()
        send = b"\x1b[200~" + ("echo BOX_START_$((1+1)); set -x\n" + src + "\n{ set +x; } 2>/dev/null; echo BOX_END_$((1+1))").encode() + b"\x1b[201~\r"; o = b""
        while b"BOX_END_2" not in o and time.time() - t < limit:
            select.select([s.fd], [], [], 0.02 if send else 1); o += s.get()
            try: send = send[os.write(s.fd, send[:256]):] if send else send
            except BlockingIOError: pass
        s.rest = o.split(b"BOX_END_2")[-1]; o = o.decode(errors="replace"); done = "BOX_END_2" in o
        o = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r", "", o.split("BOX_START_2", 1)[-1].split("BOX_END_2")[0]); o = re.sub(r"(?m)^\+zsh:\d+> ", "$ ", back(o))
        o = re.sub(r"(?m)^(#\d+ .*|#\d+|\s*)\n", "", o + "\n")      # no lines of the builder
        return o.strip() + ("" if done else "\n[NOT FINISHED]") + f"\n[{time.time()-t:.0f} s]", done
    def end(s):
        for f in (lambda: os.close(s.fd), lambda: os.kill(s.pid, signal.SIGKILL), lambda: os.waitpid(s.pid, 0)):      # the shell of this test, by its process id
            try: f()
            except OSError: pass


def edit(f, a, b):
    t = f.read_text(); assert a in t, (f, a); f.write_text(t.replace(a, b))
def clean(last=False):
    ids = sh(f"docker ps -aq --filter name=^/?dfz-{ID}[-_]").split()
    if ids: subprocess.run(["docker", "rm", "-fv", *ids], capture_output=True)
    for k in ("volume", "network"):
        for n in sh(f"docker {k} ls --format '{{{{.Name}}}}'").split():
            if re.match(rf"dfz-{ID}[-_]", n): subprocess.run(["docker", k, "rm", n], capture_output=True)
    if last:
        im = [i for i in sh("docker images --format '{{.Repository}}:{{.Tag}}'").split() if re.match(rf"dfz-{ID}[-:]", i) or any(i.startswith(f"localhost:{q}/") for q in PORT.values())]
        im += [i for i in MINE if i]
        if im: subprocess.run(["docker", "rmi", "-f", *im], capture_output=True)
def untagged(): return set(sh("docker images -q --filter dangling=true").split())


BAD = re.compile(r"reset by peer|Empty reply|Failed to connect|Connection refused|LOADING|is not running|Couldn't connect|Broken pipe|Recv failure|Could not connect|cannot remove container|No such container|Bad Gateway|no database at", re.I)
def main():
    log = ROOT / f"redo/brief/runs/{ID}/paste-start.log"; LAB = ROOT / "labs" / C["lab"]; txt = []
    def say(x): txt.append(x); print(x, flush=True)
    say(f"# {ID}, {PHASE}: each box pasted at once into zsh, {ROUNDS} times ({time.strftime('%d %B %Y')})")
    try:
        for r in range(1, ROUNDS + 1):
            clean(); shutil.rmtree(HOME / "release", ignore_errors=True); top = W / "lab"; shutil.rmtree(top, ignore_errors=True); shutil.copytree(LAB, top, ignore=shutil.ignore_patterns("__pycache__", ".keys", ".vault_pass", ".ansible", "ca", "certs")); cwd = top / C.get("sub", "")
            if ID == "d21": [edit(f, "8000:8000", f"{PORT['8000']}:8000") for f in top.glob("compose*.yaml")]
            if ID == "d22": [edit(top / f, "internal:8022", f"internal:{PORT['8022']}") for f in ("pip.conf.example",)]; (top / "pip.conf.example").open("a").write(f"# {time.time()}\n")      # a new file, so the build asks the store again and takes nothing from the cache
            if ID in ("d36", "d37"):
                for f in ("compose.yaml", "ssh_config"): t = (cwd / f).read_text(); (cwd / f).write_text(re.sub(r"\b22[01]([123])\b", lambda m: str(BASE + int(m[1])), t))
                edit(cwd / "compose.yaml", "name: parcelpost", f"name: {P}parcelpost"); [edit(cwd / f, "parcelpost-server:1", f"{P}parcelpost-server:1") for f in ("compose.yaml", "setup.sh")]
                for f, q in ([("compose.yaml", "8080"), ("pay.sh", "8080")] if ID == "d36" else [("compose.yaml", "8081"), ("parcels.sh", "8081"), ("compose.yaml", "8025"), ("inbox.sh", "8025")]): edit(cwd / f, q, PORT[q])
                if r == 1: subprocess.run(["uv", "tool", "install", "-q", "ansible-core==2.22.1"], env=ENV)
            z = Shell(cwd)
            for b in C["boxes"]:
                src = L["lab"]["run"] if b == "lab" else L["sections"][b - 1]["try"]["code"]["src"]; note = ""; shop = HOME / "release/bookshop/.github/workflows"
                if ID == "d06": src = "\n".join(l for l in src.split("\n") if "docker exec -it" not in l); note = "without the last line, which opens a shell in the container"
                if ID == "d27" and b == 4: edit(shop / "release.yml", "packages: write", "packages: read")
                if ID == "d37" and b == 5: t = (cwd / "roles/mail/vars/main.yml"); t.write_text(re.sub(r"(?m)^mail_host:.*\n", "", t.read_text())); note = "the line mail_host is deleted before"
                o, done = z.paste(there(src)); bad = [l for l in o.split("\n") if BAD.search(l) and not l.startswith("$ ")]
                say(f"\n## {PHASE}, round {r}, " + (f"part {b}" if b != "lab" else "the task") + (f" [test: {note}]" if note else "") + (f"   LOOK: {len(bad)}" if bad else "") + "\n" + o)
                if not done: break
            z.end()
    finally:
        clean(True); shutil.rmtree(W, ignore_errors=True); shutil.rmtree(f"/tmp/dfz-{ID}-cp", ignore_errors=True)
        old = log.read_text() if log.exists() and PHASE == "after" else ""; log.write_text((old + "\n" if old else "") + "\n".join(txt) + "\n")
MINE = []
main()
