"""Pastes each box of the page at once into a real terminal (zsh, marked paste, as the Terminal of macOS), makes the changes that the steps ask for, and then does the task with its solution. paste.sh starts it.
It prints what the reader sees. The long middle part of `kubectl describe` is left out."""
import fcntl, json, os, pathlib, pty, re, select, struct, sys, termios, time
ROOT = pathlib.Path(sys.argv[1]); W = pathlib.Path(sys.argv[2]); L = json.loads((ROOT / "redo/content/lessons/d46.json").read_text())
pid, fd = pty.fork()
if pid == 0: os.chdir(W); os.environ.update(TERM="xterm", PS1="$ "); os.execvp("zsh", ["zsh", "-f", "-i"])
fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", 50, 400, 0, 0)); time.sleep(2); N = 0


def back(o):
    o = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\x1b\][^\x07]*\x07", "", o).replace("dfz-d46-shop", "bookshop").replace("dfz-d46-", ""); o = re.sub(r"\r+\n", "\n", o)
    o = "\n".join(l.split("\r")[-1].rstrip() for l in o.split("\n")).replace("/private" + str(W), "<this folder>").replace(str(W), "<this folder>")
    o = re.sub(r"\nPriority: .*?\n(?=    Last State:|Events:)", "\n...\n", o, flags=re.S); return re.sub(r"/Users/\w+", "~", o)


def paste(box, limit=900):
    global N; N += 1; end = f"BOX_END_{N}_ok"; os.write(fd, b"\x1b[200~" + (box + f"\necho BOX_END_{N}_$((0))ok").encode() + b"\x1b[201~\r"); out, t = "", time.time()
    while time.time() - t < limit:
        if select.select([fd], [], [], 1)[0]: out += os.read(fd, 65536).decode(errors="replace")
        if f"BOX_END_{N}_0ok" in out: break
    else: print("NOT FINISHED"); os.write(fd, b"\x03")
    print(back(out).strip() + f"\n[{time.time() - t:.0f} s]", flush=True); return out


def send(f, a, b, app=None):
    p = W / f; t = p.read_text(); assert a in t, (f, a); p.write_text(t.replace(a, b)); print(f"(the reader changes {f}: {a!r} becomes {b!r})", flush=True); paste(f"kubectl apply -f {f}" + (f"\nkubectl rollout status deployment/{app}" if app else ""))


def reports(): send("broken/reports.yaml", "40Mi", "512Mi", "reports"); paste("kubectl exec deployment/reports -- python peak.py"); send("broken/reports.yaml", "512Mi", "256Mi", "reports"); paste("sleep 20\nkubectl get pods")
def search(): send("broken/search-service.yaml", "search-api", "search"); time.sleep(3); paste("\n".join(L["sections"][5]["try"]["code"]["src"].split("\n")[:2]))
def four(): send("broken/catalog.yaml", "3.1", "3.0"); send("broken/checkout.yaml", "checkout-config", "checkout-settings"); time.sleep(20); paste("kubectl get pods")
AFTER = {3: lambda: (send("gift.yaml", "500Gi", "50Mi"), time.sleep(8), paste("kubectl get pods\nkubectl delete -f gift.yaml")), 4: four, 5: reports, 6: search}
for i, s in enumerate(L["sections"], 1): print(f"\n## box {i}: {s['try']['title']}", flush=True); paste(s["try"]["code"]["src"]); AFTER.get(i, lambda: 0)()
print("\n## the task", flush=True); paste(L["lab"]["run"] + "\nsleep 60\nkubectl get pods -l app=profile\nkubectl logs deployment/profile --previous\nkubectl describe pod -l app=profile")
send("task/profile.yaml", "8080", "8000", "profile"); paste("sleep 60\nkubectl get pods -l app=profile\nkind delete cluster --name bookshop"); os.write(fd, b"exit\n"); print("end")
