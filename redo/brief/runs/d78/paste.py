"""Pastes each box of the page at once into a real zsh, as the Terminal of macOS does, then the worked example, the task and the drill. paste.sh starts it: ROOT, the copy of the lab, the name of the cluster, the port."""
import json, os, pathlib, pty, re, select, sys, time
ROOT, W, C, PORT = pathlib.Path(sys.argv[1]), sys.argv[2], sys.argv[3], sys.argv[4]
L = json.loads((ROOT / "redo/content/lessons/d78.json").read_text())
def there(c): return re.sub(r"tabletop(?=-|$|\s)", C, c.replace("tabletop-orders", C + "-orders"))
def back(o): return re.sub(r"/Users/\w+", "~", o.replace(C + "-orders", "tabletop-orders").replace(C, "tabletop").replace("/private" + W, "<this folder>").replace(W, "<this folder>").replace(":" + PORT, ":8078"))
pid, FD = pty.fork()
if pid == 0: os.chdir(W); os.environ.update(TERM="xterm", PS1="$ ", LINES="50", COLUMNS="200"); os.execvp("zsh", ["zsh", "-f", "-i"])
os.set_blocking(FD, False); REST = b""
def get():
    try: return os.read(FD, 65536)
    except (BlockingIOError, OSError): return b""
def paste(name, src, limit=1500):
    global REST
    ready, t = REST, time.time()
    while b"\x1b[?2004h" not in ready and time.time() - t < 60: select.select([FD], [], [], 1); ready += get()      # this sign says that zsh waits for a paste
    send = b"\x1b[200~" + ("echo BOX_START_$((1+1)); set -x\n" + there(src) + "\n{ set +x; } 2>/dev/null; echo BOX_END_$((1+1))").encode() + b"\x1b[201~\r"; o = b""; t = time.time()
    while b"BOX_END_2" not in o and time.time() - t < limit:
        select.select([FD], [], [], 0.02 if send else 1); o += get()
        try: send = send[os.write(FD, send[:256]):] if send else send
        except BlockingIOError: pass
    REST = o.split(b"BOX_END_2")[-1]; o = o.decode(errors="replace")
    if "BOX_END_2" not in o: print(back(o[-4000:])); sys.exit("NOT FINISHED: " + name)
    o = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r", "", o.split("BOX_START_2", 1)[1].split("BOX_END_2")[0])
    print(f"\n## {name}\n" + re.sub(r"(?m)^\+zsh:\d+> ", "$ ", back(o)).strip() + f"\n[{time.time()-t:.0f} s]", flush=True)
D = "--ignore-daemonsets"
for i, s in enumerate(L["sections"], 1): paste(f"box {i}: {s['try']['title']}", s["try"]["code"]["src"])
paste("the endpoints, the counter of old forms and the memory", "kubectl get endpoints orders\nkubectl get --raw /metrics | grep '^apiserver_requested_deprecated_apis'\nkubectl get --raw /apis/policy\ndocker stats --no-stream --format '{{.Name}} {{.MemUsage}}' | grep tabletop-")
N = "$(kubectl get pods -l app=bills -o jsonpath='{.items[0].spec.nodeName}')"
paste("the worked example", f"kubectl create deployment bills --image=tabletop-orders:1.0\nkubectl create pdb bills --selector=app=bills --min-available=1\nkubectl rollout status deployment/bills\nkubectl drain {N} {D} --timeout=20s\nkubectl get pdb\nkubectl get deployment bills\nkubectl scale deployment bills --replicas=2\nkubectl rollout status deployment/bills\nkubectl get pdb bills\nkubectl uncordon tabletop-worker3 tabletop-worker2\nkubectl drain {N} {D} --timeout=60s\nkubectl uncordon tabletop-worker3 tabletop-worker2\nkubectl delete deployment,pdb bills\nkubectl rollout restart deployment/orders\nkubectl rollout status deployment/orders")
T = f"kubectl drain tabletop-worker2 {D} --timeout=60s"
paste("the task", f"kubectl apply -f task-menus.yaml\nsed -i.x 's/v1beta1/v1/' task-menus.yaml\nkubectl apply -f task-menus.yaml\nkubectl rollout status deployment/menus\nkubectl get pods -o wide\n{T}\nkubectl get pdb\nsed -i.x 's/minAvailable: 2/minAvailable: 1/' task-menus.yaml\nkubectl apply -f task-menus.yaml\n{T}\nkubectl get pods -o wide\nkubectl uncordon tabletop-worker2\nkubectl get pdb")
pathlib.Path(W, "drill.yaml").write_text(L["drill"]["answer"]["src"]); paste("the drill", "kubectl apply --dry-run=server -f drill.yaml")
paste("the end", "kind delete cluster --name tabletop\nrm receipts-rule-new.yaml"); print("end")
