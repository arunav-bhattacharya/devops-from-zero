"""Pastes each box of the page at once into a real zsh, as the Terminal of macOS does it. A line that a program eats (a pager, a program that reads the keyboard) is missing in the log. boxes.sh runs it, then boxes.py does the rest."""
import json, os, pathlib, pty, re, select, subprocess, sys, time
ROOT = pathlib.Path(sys.argv[1]); HOME = os.environ["HOME"]; L = json.loads((ROOT / "redo/content/lessons/d48.json").read_text()); LAB = ROOT / "labs/bookshop-promote"
pid, FD = pty.fork()
if pid == 0: os.chdir(LAB); os.environ.update(TERM="xterm", PS1="$ ", LINES="24", COLUMNS="100"); os.execvp("zsh", ["zsh", "-f", "-i"])
os.set_blocking(FD, False); REST = b""


def get():
    try: return os.read(FD, 65536)
    except BlockingIOError: return b""


def paste(src, limit=2400):
    global REST
    ready = REST
    while b"\x1b[?2004h" not in ready: select.select([FD], [], [], 1); ready += get()      # this sign says that zsh waits for a paste
    src = src.replace("localhost:8048", "localhost:" + os.environ["GIT_PORT"]); t = time.time()
    send = b"\x1b[200~" + ("echo BOX_START_$((1+1)); set -x\n" + src + "\n{ set +x; } 2>/dev/null; echo BOX_END_$((1+1))").encode() + b"\x1b[201~\r"; o = b""
    while b"BOX_END_2" not in o and time.time() - t < limit:
        select.select([FD], [], [], 0.02 if send else 1); o += get()
        try: send = send[os.write(FD, send[:256]):] if send else send
        except BlockingIOError: pass
    REST = o.split(b"BOX_END_2")[-1]; o = o.decode(errors="replace")
    if "BOX_END_2" not in o: print(o[-3000:]); sys.exit("NOT FINISHED")
    o = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r", "", o.split("BOX_START_2", 1)[1].split("BOX_END_2")[0])
    o = re.sub(r"(?m)^((?:Counting|Compressing|Writing) objects: ).*(100% \(\d+/\d+\).*?)$", r"\1\2", o)      # only the end of the progress of git
    o = re.sub(r"(?m)^\++zsh:\d+> ", "$ ", o).strip(); print(o + f"\n[{time.time() - t:.0f} s]", flush=True); return o


for i, s in enumerate(L["sections"], 1):
    print(f"\n## box {i}: {s['try']['title']}", flush=True); o = paste(s["try"]["code"]["src"])
    if i == 1 and "ready: the registry" not in o:      # a very busy Mac: one more try
        print("\n[the cluster did not start: one more try]", flush=True); paste(f"cd {LAB}\n./stop.sh\nrm -rf ~/bookshop-places\nsleep 20\n" + s["try"]["code"]["src"])
