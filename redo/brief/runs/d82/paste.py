"""The boxes of the page, each one pasted at once into a real zsh, then the worked sum, the task and the drill, in a cluster of its own. paste.sh starts it."""
import json, os, pathlib, pty, re, select, sys, time
ROOT, W, C = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), sys.argv[3]
L = json.loads((ROOT / "redo/content/lessons/d82.json").read_text())
def there(c): return re.sub(r"recipes-worker", C + "-worker", c.replace("--name recipes", "--name " + C))
def back(o): return re.sub(r"/Users/\w+", "~", o.replace(C + "-shop", "bookshop-recipes").replace(C, "recipes").replace("/private" + str(W), "<this folder>").replace(str(W), "<this folder>"))
pid, FD = pty.fork()
if pid == 0: os.chdir(W); os.environ.update(TERM="xterm", PS1="$ ", LINES="24", COLUMNS="400"); os.execvp("zsh", ["zsh", "-f", "-i"])
os.set_blocking(FD, False); REST = b""
def get():
    try: return os.read(FD, 65536)
    except BlockingIOError: return b""
def paste(name, src):
    global REST
    print(f"\n## {name}", flush=True); ready = REST
    while b"\x1b[?2004h" not in ready: select.select([FD], [], [], 1); ready += get()
    t = time.time(); o = b""
    send = b"\x1b[200~" + ("echo BOX_START_$((1+1)); set -x\n" + there(src) + "\n{ set +x; } 2>/dev/null; echo BOX_END_$((1+1))").encode() + b"\x1b[201~\r"
    while b"BOX_END_2" not in o and time.time() - t < 1200:
        select.select([FD], [], [], 0.02 if send else 1); o += get()
        try: send = send[os.write(FD, send[:256]):] if send else send
        except BlockingIOError: pass
    REST = o.split(b"BOX_END_2")[-1]; o = o.decode(errors="replace")
    if "BOX_END_2" not in o: print(back(o[-3000:])); sys.exit("NOT FINISHED")
    o = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r", "", o.split("BOX_START_2", 1)[1].split("BOX_END_2")[0])
    print(re.sub(r"(?m)^\+zsh:\d+> ", "$ ", back(o)).strip() + f"\n[{time.time()-t:.0f} s]", flush=True)
for i, s in enumerate(L["sections"], 1): paste(f"box {i}: {s['try']['title']}", s["try"]["code"]["src"])
paste("the task", 'ps -p "$(cat cloud.pid)"\n' + L["lab"]["run"] + "\nsleep 40\nkubectl get pods -l app=newsletter\ntail -n 3 cloud.log\nsed -i.x 's/2500m/250m/' newsletter.yaml\nkubectl apply -f newsletter.yaml\nkubectl rollout status deployment/newsletter --timeout=240s\nkubectl get nodes\nkubectl get pods -o wide\ntail -n 4 cloud.log")
(W / "drill.yaml").write_text(L["drill"]["answer"]["src"]); paste("the drill", "kubectl apply --dry-run=server -f drill.yaml")
paste("other commands of the page", "kubectl get events --sort-by=.lastTimestamp | tail -n 5\nkubectl get priorityclass\nkubectl get pdb -A")
paste("the end", 'kill "$(cat cloud.pid)"\nkind delete cluster --name recipes\nrm cloud.log cloud.pid')
print("end")
