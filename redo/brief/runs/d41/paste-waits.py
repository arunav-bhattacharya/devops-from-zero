"""paste.py LESSON: pastes each box of the page at once into a real zsh (a pty), in the order of the page, in a copy of the lab.
Names in Docker get dfz-<lesson>-, ports are changed, and the log has the names of the page again. Writes redo/brief/runs/<lesson>/paste-waits.log.
BOXES=1,2 runs only these boxes."""
import json, os, pathlib, pty, re, select, shutil, signal, subprocess, sys, tempfile, time
TOP = pathlib.Path(__file__).resolve().parents[4]; id = sys.argv[1]; P = f"dfz-{id}-"
W = pathlib.Path(tempfile.mkdtemp(prefix=f"{id}pw-")).resolve(); (W / "home").mkdir(); (W / "bin").mkdir()
L = json.loads((TOP / f"redo/content/lessons/{id}.json").read_text())
CONF = {
 "d30": dict(lab="labs/cloudbird-container", subs=[("8080:8080", "20300:8080")], names=["cloudbird", "small"], images=["cloudbird"]),
 "d33": dict(lab="labs", subs=[], names=[], images=[]),
 "d39": dict(lab="labs/bookshop-reader", subs=[("8000:8000", "20390:8000"), ("8001:8000", "20391:8000"), ("localhost:8001", "localhost:20391")], names=[], images=["reader"], cluster="bookshop"),
 "d40": dict(lab="labs/bookshop-shop", subs=[], names=[], images=["bookshop"], cluster="bookshop"),
 "d41": dict(lab="labs/bookshop-shop", subs=[("bookshop-worker", P + "bookshop-worker")], names=[], images=["bookshop", "prices"], cluster="bookshop"),
 "d42": dict(lab="labs/bookshop-shop", subs=[], names=[], images=["bookshop"], cluster="bookshop"),
 "d56": dict(lab="labs/train-tickets/cluster-logs", subs=[("localhost:9200", "localhost:20560"), ("localhost:8000", "localhost:20561"), ("exec train-tickets-", "exec " + P + "train-tickets-")], names=[], images=["tickets"], cluster="train-tickets"),
 "d67": dict(lab="labs/cargobird", subs=[], names=[], images=["parcel-print", "parcel-photo"], cluster="cargobird"),
}[id]
D = W / "lab"; shutil.copytree(TOP / CONF["lab"], D); CL = CONF.get("cluster"); IM = CONF["images"]
real = {n: shutil.which(n) for n in ("docker", "kind")}
def img(x):
    for i in IM: x = re.sub(rf"^{i}:", f"{P}{i}:", x)
    return x
# two small programs in front of docker and kind, which give the names of the lesson
SH = "case \"$x\" in " + " ".join(f"{i}:*) x={P}$x;;" for i in IM) + " " + " ".join(f"{n}) x={P}$x;;" for n in CONF["names"]) + (f" {CL}) x={P}{CL};;" if CL else "") + " esac"
if id == "d30": SH += '; [ "$1" = ps ] && [ "$x" = ps ] && a+=(ps --filter name=dfz-d30-) && continue'
SH += '; a+=("$x")'
(W / "bin/docker").write_text(f"#!/bin/bash\na=(); for x in \"$@\"; do {SH}; [ \"$x\" = build ] && a+=(--label dfz={id}); done\nexec {real['docker']} \"${{a[@]}}\"\n")
tag = "\n".join(f"  for t in $({real['docker']} images --format '{{{{.Tag}}}}' {P}{i}); do {real['docker']} exec $n ctr -n k8s.io images tag docker.io/library/{P}{i}:$t docker.io/library/{i}:$t; done" for i in IM)
if CL: (W / "bin/kind").write_text(f"#!/bin/bash\na=(); for x in \"$@\"; do {SH}; done\n{real['kind']} \"${{a[@]}}\" || exit\nif [ \"$1\" = load ]; then for n in $({real['kind']} get nodes --name {P}{CL}); do\n{tag}\ndone >/dev/null 2>&1; fi; exit 0\n")
for f in (W / "bin").iterdir(): f.chmod(0o755)
ENV = {**os.environ, "DOCKER_CONFIG": os.environ["HOME"] + "/.docker", "DOCKER_HOST": subprocess.run(["docker", "context", "inspect", "--format", "{{.Endpoints.docker.Host}}"], capture_output=True, text=True).stdout.strip(),
       "HOME": str(W / "home"), "KUBECONFIG": str(W / "kube"), "PATH": f"{W}/bin:{os.environ['PATH']}", "TERM": "xterm", "PS1": "$ ", "CLOUDBIRD": "http://localhost:20300", "BUILDKIT_PROGRESS": "plain", "LINES": "40", "COLUMNS": "150", "GRADLE_USER_HOME": str(W / "gradle")}
if id == "d33":
    D = W / "home/course"; D.mkdir(); shutil.move(W / "lab", D / "labs")
    def t33(t): return re.sub(r"(?<!dfz-d33-)\btea-(db-|data-|net|state)", r"dfz-d33-tea-\1", t)
    for f in (D / "labs/teashop/orders-db").rglob("*"):
        if f.suffix in (".tf", ".sh", ".env"): f.write_text(t33(f.read_text()))
if id == "d56":
    k = D / "kind.yaml"; k.write_text(k.read_text().replace("name: train", f"name: {P}train").replace("hostPort: 8000", "hostPort: 20561").replace("hostPort: 9200", "hostPort: 20560")); ENV["STORE"] = "http://localhost:20560"
def there(c):
    for a, b in CONF["subs"]: c = c.replace(a, b)
    if id == "d33": c = re.sub(r"docker ps(?! -a)", "docker ps --filter name=dfz-d33-", t33(c)).replace("5433:", "20331:").replace("@localhost:5433", "@host.docker.internal:20331")
    if id == "d67": c = c.replace("git restore .", ":")
    return c
def back(o):
    o = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]", "", o).replace("\r\n", "\n")
    o = "\n".join(l.rstrip("\r").split("\r")[-1] for l in o.split("\n"))      # a line that is written again and again: only its last state
    o = re.sub(r"/var/folders/\S+/T/", "<temp>/", o)
    for a, b in CONF["subs"]: o = o.replace(b, a)
    o = o.replace(P, "").replace("20331", "5433").replace("localhost:20300", "localhost:8080").replace("20390", "8000").replace("20391", "8001").replace("host.docker.internal:5433", "localhost:5433")
    return re.sub(r"/Users/\w+", "~", o.replace(str(W / "home"), "~").replace(str(W), "<temp>").replace("/private<temp>", "<temp>"))
LOG = open(TOP / f"redo/brief/runs/{id}/paste-waits.log" if not os.environ.get("BOXES") else W.parent / f"{id}-part.log", "w")
def say(t): print(t, file=LOG, flush=True); print(t.strip()[:200].split("\n")[0], flush=True)
pid, fd = pty.fork()
if pid == 0: os.chdir(D); os.execvpe("zsh", ["zsh", "-f", "-i"], ENV)
os.set_blocking(fd, False); rest = b""
def get():
    select.select([fd], [], [], 0.3)
    try: return os.read(fd, 65536)
    except BlockingIOError: return b""
def paste(title, src, limit=1500, side=None):
    global rest
    while b"\x1b[?2004h" not in rest: rest += get()
    p = subprocess.Popen(["bash", "-c", "exec " + side], cwd=D, env=ENV, stdout=subprocess.PIPE, text=True) if side else None
    if p: time.sleep(2)
    send = b"\x1b[200~" + ("echo BOX_START_$((1+1)); set -x\n" + there(src) + "\n{ set +x; } 2>/dev/null; echo BOX_END_$((1+1))").encode() + b"\x1b[201~\r"; o = b""; t = time.time(); yes = 0; stopped = False
    while time.time() - t < limit:
        o += get()
        if send:
            try: send = send[os.write(fd, send[:256]):]
            except BlockingIOError: pass
            continue
        now = o.split(b"BOX_START_2", 1)[-1] if b"BOX_START_2" in o else b""
        if now.count(b"Enter a value:") > yes and b"BOX_START_2" in o: yes += 1; time.sleep(.5); os.write(fd, b"yes\r")
        if not stopped and b"port-forward pod/reader 20390" in now and b"Forwarding from 127" in now:
            time.sleep(1); say("(the browser) " + subprocess.run(["curl", "-s", "localhost:20390"], capture_output=True, text=True).stdout); os.write(fd, b"\x03"); stopped = True
        if b"\x1b[?2004h" in now: break
    rest = o[o.rfind(b"\x1b[?2004h"):] if b"BOX_START_2" in o else b""; o = o.decode(errors="replace").split("BOX_START_2", 1)[-1]; ok = "BOX_END_2" in o or stopped
    x = re.sub(r"(?m)^\++zsh:\d+> ", "$ ", back(o.split("BOX_END_2")[0])).strip()
    x = re.sub(r"(?m)^#\d+ .*\n?", "", x)      # the long output of docker build
    say(f"\n## {title}: {'finished' if ok else 'NOT FINISHED'}, {time.time() - t:.0f} s\n{x}")
    if p: time.sleep(4); p.send_signal(signal.SIGINT); say("(the second terminal)\n" + back(p.communicate()[0]))
    if not ok and time.time() - t >= limit: raise SystemExit("stuck")
def edit(f, a, b): f = pathlib.Path(f); t = f.read_text(); assert a in t, a; f.write_text(t.replace(a, b))
only = [int(x) for x in os.environ.get("BOXES", "").split(",") if x]
try:
    say(time.strftime("%d %B %Y") + ", " + subprocess.run(["uptime"], capture_output=True, text=True).stdout.split("load")[1].strip().replace("averages", "load of the computer"))
    if id == "d33": paste("the function terraform of the README", """terraform() { docker run --rm -it -e PG_CONN_STR -v "$PWD":/work -w /work -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }""")
    if id == "d67": subprocess.run("git init -q . && git add . && git -c user.name=x -c user.email=x@example.com commit -qm start", shell=True, cwd=D, env=ENV)
    for i, s in enumerate(L["sections"], 1):
        if only and i not in only: continue
        T = W / "home/tom/orders-db"; Z = W / "home/zoe/orders-db"
        if id == "d33" and i == 5: edit(T / "main.tf", '"docker_container" "main"', '"docker_container" "db"'); edit(T / "main.tf", "docker_container.main.name", "docker_container.db.name")
        if id == "d33" and i == 8: edit(Z / "main.tf", "memory      = 256", "memory      = 512")
        if id == "d40" and i == 8 or id == "d42" and i == 8 or id == "d41" and i == 7: pass
        paste(f"box {i}: {s['try']['title']}", s["try"]["code"]["src"], side="kubectl get pods -l app=bookshop -w" if id == "d40" and i == 7 else None)
        if id == "d30" and i == 1: say("(the browser is not used)")
    if id == "d30": paste("the command of the task", L["lab"]["run"])
    if id == "d42": paste("the worked example, last step", re.sub(r"(?m)^(?!\$ ).*\n?", "", next(x["code"] for x in L["worked"]["steps"] if "sleep 5" in x.get("code", ""))).replace("$ ", "").strip())
finally:
    try: os.write(fd, b"\x03exit\r")
    except OSError: pass
    if CL: subprocess.run([real["kind"], "delete", "cluster", "--name", P + CL, "-q"], env=ENV)
    q = f"docker ps -aq --filter name={P} | xargs docker rm -f; docker volume ls -q --filter name={P} | xargs docker volume rm; docker network ls -q --filter name={P} | xargs docker network rm; docker images -q --filter label=dfz={id} | sort -u | xargs docker rmi -f; docker image prune -f --filter label=dfz={id}"
    subprocess.run(q, shell=True, env=ENV, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); shutil.rmtree(W, ignore_errors=True)
