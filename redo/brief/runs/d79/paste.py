"""paste.py: each box of the page, pasted at once into zsh (a real terminal with a marked paste, as on macOS). It answers "yes" where Terraform asks.
The copy of the lab, its names and its cleaning are those of play.py. python3 paste.py > paste.log"""
import os, pathlib, pty, re, select, sys, time
H = pathlib.Path(__file__).resolve().parent
sys.argv = ["play.py", "/dev/null"]
src = (H / "play.py").read_text(); head, tail = src.split("\ntry:\n")[0], src.split("\nfinally:\n")[1]
__file__ = str(H / "play.py"); exec(head)


def paste(fd, box, limit=400):
    os.write(fd, b"\x1b[200~" + (there(box) + "\necho BOX_END_$((1+1))").encode() + b"\x1b[201~\r"); out, end, told = "", time.time() + limit, 0
    while time.time() < end:
        if select.select([fd], [], [], 1)[0]:
            try: out += os.read(fd, 65536).decode(errors="replace")
            except OSError: break
            if out.count("Enter a value:") > told: told += 1; time.sleep(1); os.write(fd, b"yes\n")
            if "BOX_END_2" in out: return out, True
    return out, False


pid, fd = pty.fork()
if pid == 0:
    os.chdir(F); ENV.update(TERM="xterm", PS1="$ ", COLUMNS="200"); os.execvpe("zsh", ["zsh", "-f", "-i"], ENV)
try:
    time.sleep(2)
    for i, s in enumerate(json.loads((TOP / "redo/content/lessons/d79.json").read_text())["sections"], 1):
        if t := s.get("try"):
            d = {"laptop": F / "laptop", "cloud": F / "cloud"}.get(t["code"]["terminal"]["dir"], F)
            out, ok = paste(fd, f"cd {d}\n" + t["code"]["src"]); out = back(re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\x1b\][^\x07]*\x07|\r", "", out))
            keep = [l for l in out.split("BOX_END_$((1+1))")[-1].splitlines() if l.strip() and not re.search(r"known after apply|Still (creat|modif)|^\s+[+] ", l)]
            print(f"\n== box {i}: {t['title']}: {'finished' if ok else 'NOT FINISHED'}\n" + "\n".join(l[:150] for l in keep), flush=True)
            if not ok: os.write(fd, b"\x03"); time.sleep(1)
finally:
    os.write(fd, b"\nexit\n"); time.sleep(1)
    exec("if 1:\n" + tail)
