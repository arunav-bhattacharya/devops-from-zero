"""Runs each box of the page in its order, then the worked example, the task with its solution and the drill, in a cluster of its own. boxes.sh starts it."""
import json, os, pathlib, pty, re, select, subprocess, sys, time
ROOT = pathlib.Path(sys.argv[1]); W = sys.argv[2]; HOME = os.environ["HOME"]; L = json.loads((ROOT / "redo/content/lessons/d47.json").read_text()); cwd = str(ROOT / "labs/clinic-booking")
def back(o): return re.sub(r"/Users/\w+", "~", o.replace("localhost:20475", "localhost:8047").replace("dfz-d47b-", "").replace("/private" + HOME, "~").replace(HOME, "~").replace("/private" + W, "<tmp>").replace(W, "<tmp>").replace(str(ROOT) + "/", ""))
def run(c, quiet=False):
    global cwd
    if not quiet: print("$ " + back(c), flush=True)
    if c.startswith("cd "): cwd = os.path.expanduser(c[3:]); return ""
    t = time.time(); r = subprocess.run(["bash", "-c", c.replace("localhost:8047", "localhost:20475")], cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True); t = time.time() - t
    o = back(r.stdout).rstrip()
    if "initial-password" in c: o = re.sub(r"^\S{12,}$", "<the password>", o, flags=re.M)
    if not quiet: print(o + (f"\n[exit {r.returncode}]" if r.returncode else "") + (f"\n[{t:.0f} s]" if t > 5 else ""), flush=True)
    if c.startswith("kind create") and r.returncode:      # a very busy Mac: one more try
        subprocess.run(["kind", "delete", "cluster", "--name", "clinic"]); time.sleep(20)
        if subprocess.run(c, shell=True).returncode: sys.exit("no cluster, so stop here")
    return r.stdout.strip()
FD, REST = None, b""
def get():
    try: return os.read(FD, 65536)
    except BlockingIOError: return b""
def paste(src):
    """The full box at once into a real zsh, as the Terminal of macOS pastes it. A line that is eaten by the command before it is missing in the log."""
    global FD, cwd, REST
    if FD is None:
        pid, FD = pty.fork()
        if pid == 0: os.chdir(cwd); os.environ.update(TERM="xterm", PS1="$ ", LINES="24", COLUMNS="100"); os.execvp("zsh", ["zsh", "-f", "-i"])
        os.set_blocking(FD, False)
    ready = REST
    while b"\x1b[?2004h" not in ready:      # a person pastes when the prompt is there: this sign says that zsh waits for a paste
        select.select([FD], [], [], 1); ready += get()
    src = src.replace("localhost:8047", "localhost:20475"); t = time.time()
    send = b"\x1b[200~" + ("echo BOX_START_$((1+1)); set -x\n" + src + "\n{ set +x; } 2>/dev/null; echo BOX_END_$((1+1))").encode() + b"\x1b[201~\r"; o = b""
    while b"BOX_END_2" not in o and time.time() - t < 1200:      # a terminal takes only about 1,000 letters before somebody reads its echo, so write in small pieces and read between them
        select.select([FD], [], [], 0.02 if send else 1); o += get()
        try: send = send[os.write(FD, send[:256]):] if send else send
        except BlockingIOError: pass
    REST = o.split(b"BOX_END_2")[-1]; o = o.decode(errors="replace")
    if "BOX_END_2" not in o: print(back(o[-3000:])); sys.exit("NOT FINISHED")
    o = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r", "", o.split("BOX_START_2", 1)[1].split("BOX_END_2")[0]); o = re.sub(r"(?m)^\+zsh:\d+> ", "$ ", back(o))
    print(re.sub(r"(?m)^(?=\S*[a-z])(?=\S*[A-Z0-9])[\w-]{16}$", "<the password>", o).strip() + f"\n[{time.time()-t:.0f} s]", flush=True); cwd = os.path.expanduser("~/booking")
for i, s in enumerate(L["sections"], 1):
    print(f"\n## box {i}: {s['try']['title']}", flush=True)
    if os.environ.get("PASTE"): paste(s["try"]["code"]["src"])
    else:
        for c in s["try"]["code"]["src"].split("\n"): run(c)
    if i == 5:
        p = subprocess.Popen(["kubectl", "port-forward", "-n", "argocd", "service/argocd-server", "20476:443"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(4)
        print("the web page:", subprocess.run(["curl", "-sk", "-o", "/dev/null", "-w", "%{http_code}", "https://localhost:20476"], capture_output=True, text=True).stdout); p.terminate()
print("\n## the worked example", flush=True); DEP = "kubectl get -n clinic deployment clinic"
def edit(f, a, b): p = pathlib.Path(cwd, f); t = p.read_text(); assert a in t, (f, a); p.write_text(t.replace(a, b))
run("git switch -c three-copies"); edit("k8s/deployment.yaml", "replicas: 2", "replicas: 3")
for c in ('git commit -am "Three copies"', "git push -u origin three-copies", "argocd app get clinic --refresh", DEP, "kubectl get -n argocd application clinic", "kubectl get -n argocd application clinic -o jsonpath='{.status.sync.revision}'", "git rev-parse HEAD", "git branch --show-current", "git switch main", "git merge three-copies", "git push", "argocd app get clinic --refresh"): run(c)
time.sleep(10); run(DEP); run("argocd app history clinic")
print("\n## the task", flush=True); LAB = str(ROOT / "labs/clinic-booking"); CAL = "kubectl get -n clinic deployment calendar"; AP = "kubectl apply -n argocd -f calendar-application.yaml"
for c in ("mkdir calendar", f"cp {LAB}/calendar.yaml calendar/", f"cp {LAB}/task/calendar-application.yaml .", "git add .", 'git commit -m "The calendar"', "git push", AP): run(c)
time.sleep(8); run("kubectl get -n argocd applications"); run("argocd app get calendar"); edit("calendar-application.yaml", "path: calender", "path: calendar"); run(AP); time.sleep(10); run("kubectl get -n argocd applications")
edit("calendar/calendar.yaml", "spec:\n  selector:\n    matchLabels", "spec:\n  replicas: 2\n  selector:\n    matchLabels"); run("git add ."); run('git commit -m "Two calendars"'); run("git push"); run("argocd app get calendar --refresh"); time.sleep(12); run(CAL)
run("kubectl scale -n clinic deployment calendar --replicas=5"); time.sleep(20); run(CAL); run("kubectl get -n argocd applications"); run("kubectl exec -n clinic deployment/clinic -- python book.py")
print("\n## the drill"); pathlib.Path(cwd, "library.yaml").write_text(L["drill"]["answer"]["src"]); run("kubectl apply --dry-run=server -f library.yaml"); pathlib.Path(cwd, "library.yaml").unlink()
print("\n## more commands of the page"); run("kubectl get -n clinic deployment clinic -o jsonpath='{.metadata.annotations.argocd\\.argoproj\\.io/tracking-id}'"); run("kubectl logs -n clinic deployment/clinic --tail=2")
print("\n## the end"); run("kind delete cluster --name clinic"); run("docker rm -f clinic-git"); run("rm -rf ~/booking"); print("end")
