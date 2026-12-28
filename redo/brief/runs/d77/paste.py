"""paste.py PORT PAGE NAME: some boxes of the page, pasted at once into a real terminal (zsh, a marked paste, as the Terminal of macOS does it). It starts in a copy of the lab (boxrun.sh)."""
import fcntl, json, os, pty, re, select, struct, sys, termios, time
port, page, name = sys.argv[1:4]; L = json.load(open(page)); pid, fd = pty.fork()
if pid == 0: os.execvp("zsh", ["zsh", "-f", "-i"])
fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", 40, 120, 0, 0))      # with no size, psql shows its answer in a pager and waits for a key
def paste(body, limit=240):
    body = body.replace("localhost:8000", "localhost:" + port) + "\necho BOX_END_$((1+1))"; os.write(fd, b"\x1b[200~" + body.encode() + b"\x1b[201~\r"); out, end = "", time.time() + limit
    while time.time() < end:
        if select.select([fd], [], [], 1)[0]:
            out += os.read(fd, 65536).decode(errors="replace")
            if "BOX_END_2" in out: return out, "finished"
    return out, "NOT FINISHED"
time.sleep(1); bad = 0
for i in (0, 2, 5, 7):
    b = L["sections"][i]["try"]; src = "\n".join(l for l in b["code"]["src"].split("\n") if not l.startswith(("docker compose --profile", "docker image rm")))
    out, state = paste(src); out = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\r", "", out).replace(name, "ticketline-load").replace(port, "8000")
    keep = [l for l in out.split("\n") if re.search(r"hall, seat|^lines |p\(95\)<|iterations\.|idle|^ +\d+ \| |crossed|^99|^0$|-(shop|db|hall|k6)-", l) and "running" not in l]
    print(f"## {b['title']}: {state}\n" + "\n".join(keep[-14:]) + "\n", flush=True)
