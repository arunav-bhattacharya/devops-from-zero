"""Pastes each box of the page at once into one real zsh (as the Terminal of macOS does), in the order of the page, then the task and the drill. paste.sh starts it.
A line that a command before it eats is missing in the log. The boxes begin where the box before them ended, as for a reader."""
import json, os, pty, re, select, sys, time
L = json.load(open(sys.argv[1])); LAB = os.environ["LAB"]; FD, REST = None, b""
def get():
    try: return os.read(FD, 65536)
    except BlockingIOError: return b""
def paste(src):
    global FD, REST
    src = src.replace("~/code/devops-from-zero/labs/bookshop-final", LAB).replace("~/code/devops-from-zero/labs/dfz-d68-book", LAB)
    if FD is None:
        pid, FD = pty.fork()
        if pid == 0: os.chdir(os.environ["HOME"]); os.environ.update(TERM="xterm", PS1="$ ", LINES="24", COLUMNS="160"); os.execvp("zsh", ["zsh", "-f", "-i"])
        os.set_blocking(FD, False)
    ready = REST; t = time.time()
    while b"\x1b[?2004h" not in ready: select.select([FD], [], [], 1); ready += get()
    send = b"\x1b[200~" + ("echo BOX_START_$((1+1)); set -x\n" + src + "\n{ set +x; } 2>/dev/null; echo BOX_END_$((1+1))").encode() + b"\x1b[201~\r"; o = b""
    while b"BOX_END_2" not in o and time.time() - t < 1800:
        select.select([FD], [], [], 0.02 if send else 1); o += get()
        try: send = send[os.write(FD, send[:256]):] if send else send
        except BlockingIOError: pass
    REST = o.split(b"BOX_END_2")[-1]; o = o.decode(errors="replace")
    if "BOX_END_2" not in o: print(o[-3000:]); sys.exit("NOT FINISHED")
    o = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r", "", o.split("BOX_START_2", 1)[1].split("BOX_END_2")[0])
    print(re.sub(r"(?m)^\+zsh:\d+> ", "$ ", o).strip() + f"\n[{time.time() - t:.0f} s]", flush=True)
for n, s in enumerate(L["sections"], 1):
    print(f"\n## box {n}: {s['try']['title']}   {time.strftime('%H:%M:%S')}", flush=True)
    if n == 6: paste("""sed -i '' 's/^GREETING = .*/GREETING = "Hello from the Bookshop."/' shop/app.py""")
    if n == 2: paste("cd ~/code/devops-from-zero/labs/bookshop-final")      # step 2 of the box says so
    paste(s["try"]["code"]["src"])
print("\n## the task", flush=True); paste(f"cp {LAB}/task/15-protect-limits.sh checks/\n./checks/15-protect-limits.sh")
p = os.environ["P"] + "/deploy/shop/visitors.yaml"; s = open(p).read(); a = "command: [python, /visitors.py]}"; assert a in s
open(p, "w").write(s.replace(a, "command: [python, /visitors.py], resources: {limits: {memory: 50Mi}}}"))
paste("git --no-pager diff\ngit add .\ngit commit -qm \"Stage fifteen: limits\"\ngit push -q\n./wait.sh\n./check.sh protect")
print("\n## the drill", flush=True); open(os.environ["W"] + "/drill.sh", "w").write(L["drill"]["answer"]["src"]); paste("bash $W/drill.sh")
