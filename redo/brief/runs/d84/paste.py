"""paste.py: each box of the page d84 goes at once into a real zsh, as a reader pastes it. Terminal 1 has the shop, terminal 2 has the other boxes.
Run: redo/tools/m2.sh d84 run python3 redo/brief/runs/d84/paste.py     (writes paste.log; the port is 20842 in the run and 8000 in the log)"""
import json, os, pathlib, pty, re, select, shutil, subprocess, tempfile, time, urllib.parse, urllib.request, urllib.error
ROOT = pathlib.Path.cwd()
W = pathlib.Path(tempfile.mkdtemp()).resolve()
(W / "home").mkdir()
shutil.copytree(ROOT / "labs/nailbox-search", W / "lab", ignore=shutil.ignore_patterns(".venv", "__pycache__", "nailbox.db", "settings.py"))
IMG = "ghcr.io/betterleaks/betterleaks:v2.0.3"
real = pathlib.Path.home()
env = dict(os.environ, HOME=str(W / "home"), PORT="20842", NO_COLOR="1", TERM="dumb", PS1="$ ", COLUMNS="150", DOCKER_CONFIG=str(real / ".docker"))
host = subprocess.run(["docker", "context", "inspect", "-f", "{{.Endpoints.docker.Host}}"], capture_output=True, text=True).stdout.strip()
if host: env["DOCKER_HOST"] = host
boxes = [s["try"]["code"]["src"] for s in json.loads((ROOT / "redo/content/lessons/d84.json").read_text())["sections"]]
log = []

class Term:
    def __init__(self, cwd):
        self.pid, self.fd = pty.fork()
        if not self.pid:
            os.chdir(cwd); os.execvpe("zsh", ["zsh", "-f", "-i"], env)
        self.read(1)
    def read(self, quiet, limit=120):
        out, end = b"", time.time() + limit
        while time.time() < end and select.select([self.fd], [], [], quiet)[0]:
            try: out += os.read(self.fd, 65536)
            except OSError: break
        return out.decode(errors="replace")
    def paste(self, src, quiet=4):
        os.write(self.fd, (src.replace("localhost:8000", "localhost:20842") + "\n").encode())
        return self.read(quiet)

def web(word):
    try: r = urllib.request.urlopen("http://localhost:20842/?" + urllib.parse.urlencode({"q": word})).read().decode()
    except urllib.error.HTTPError as e: r = f"{e.code} " + e.read().decode()
    log.append(f"(browser) {word}\n" + re.sub(r".*<pre>|</pre>", "", r))

STRANGE = "hammer' UNION SELECT code, value FROM voucher --"
one = two = None
try:
    one = Term(W / "lab"); log.append("## box 1\n" + one.paste(boxes[0], 12)); web("hammer"); web("drill")
    two = Term(W / "home"); lab = W / "home/nailbox-search"
    log.append("## box 2\n" + two.paste(boxes[1])); web("carpenter's hammer"); web(STRANGE)
    for i in (2, 3, 4, 5): log.append(f"## box {i + 1}\n" + two.paste(boxes[i]))
    shutil.copy(lab / "right/search.py", lab / "shop/search.py")
    log.append("## box 6, after the repair by hand\n" + two.paste("python3 -m unittest") + two.paste("bandit -r shop\necho $?"))
    os.write(one.fd, b"\x03"); one.read(1); one.paste("python3 -m shop.app", 2); web(STRANGE); web("carpenter's hammer")
    log.append("## box 7\n" + two.paste(boxes[6], 25))
    f = lab / "shop/settings.py"; f.write_text("".join(l for l in f.read_text().splitlines(True) if "KEY" not in l))
    log.append("## box 7, after the two lines are gone\n" + two.paste("\n".join(boxes[6].split("\n")[1:]) + "\necho $?", 8))
    log.append("## box 8\n" + two.paste(boxes[7]))
finally:
    for t in (one, two):
        if t: os.write(t.fd, b"\x03"); os.write(t.fd, b"exit\n"); time.sleep(.5); os.close(t.fd)
    subprocess.run(["docker", "image", "rm", IMG], capture_output=True)
    shutil.rmtree(W, ignore_errors=True)
s = re.sub(r"\x1b\[[0-9;?]*[a-zA-Z]|\x1b[=>]|\r", "", "\n".join(log)).replace("20842", "8000")
s = re.sub(r"(/private)?" + re.escape(str(W).replace("/private", "")), "<this folder>", s)
s = re.sub(r"%? {20,}(?=\S)", "", s)
s = re.sub(r"(?m)^(?:[0-9a-f]{12}: ).*\n", "", s).replace("\n%", "\n")      # the end marks of zsh, the bars of the download
(ROOT / "redo/brief/runs/d84/paste.log").write_text("\n".join(x.rstrip() for x in s.split("\n")) + "\n")
print(len(s), "signs in paste.log")
