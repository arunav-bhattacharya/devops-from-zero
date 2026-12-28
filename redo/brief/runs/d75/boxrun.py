"""boxrun.py FILE...: runs the commands of a file in a copy of labs/wheelaway, and prints them with their output, as a terminal shows them.

The Docker of this computer is shared, so the project is dfz-d75, and the ports 8001 and 8002 are 20751 and 20752. The print has the names of the lesson.
  ## text        a heading                     $ command      runs it and prints it ("\\" at the end continues it)
  &2 command     runs it in a second terminal  =2             waits for it, and prints it
  A> sql         one line for the open psql console A (B>, C> are others). It prints what came in 0.7 seconds
  A?             prints what came in console A since then, and when
  ... 3          waits 3 seconds
"""
import os, pathlib, re, shutil, subprocess, sys, tempfile, threading, time
LAB = pathlib.Path(__file__).resolve().parents[4] / "labs/wheelaway"
T = pathlib.Path(tempfile.mkdtemp(prefix="dfz-d75-")); D = T / "wheelaway"; shutil.copytree(LAB, D, ignore=shutil.ignore_patterns("__pycache__"))
(T / "home").mkdir(); (T / "home/.curlrc").write_text("silent\nshow-error\n")
f = D / "compose.yaml"; f.write_text(f.read_text().replace("name: wheelaway", "name: dfz-d75", 1).replace("wheelaway:1.0", "dfz-d75:1.0").replace("  build: .", "  build: {context: ., labels: {dfz: d75}}").replace('"8001:', '"20751:').replace('"8002:', '"20752:'))
f = D / "look.py"; f.write_text(f.read_text().replace("8001", "20751").replace("8002", "20752"))
ENV = {**os.environ, "CURL_HOME": str(T / "home"), "COMPOSE_PROGRESS": "plain", "COMPOSE_MENU": "false"}


def back(o):
    o = o.replace("dfz-d75:1.0", "wheelaway:1.0").replace("dfz-d75", "wheelaway").replace("20751", "8001").replace("20752", "8002").replace(str(D), "~/wheelaway")
    return re.sub(r"/Users/[\w.-]+", "~", o).rstrip("\n")


def there(c): return c.replace("localhost:8001", "localhost:20751").replace("localhost:8002", "localhost:20752").replace("docker compose exec db", "docker compose exec -T db").replace("docker compose exec new", "docker compose exec -T new").replace("wheelaway:1.0", "dfz-d75:1.0")
def sh(c):
    t = time.time(); r = subprocess.run(["bash", "-c", there(c)], cwd=D, env=ENV, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, timeout=900)
    return back(r.stdout) + (f"\n[exit {r.returncode}]" if r.returncode else "") + (f"\n[{time.time() - t:.1f} s]" if time.time() - t > 2 else "")


class Console:
    def __init__(self):
        self.p = subprocess.Popen(["docker", "compose", "exec", "-T", "db", "psql"], cwd=D, env=ENV, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, bufsize=1); self.new = []; self.t = time.time()
        threading.Thread(target=self.read, daemon=True).start(); time.sleep(1)
    def read(self):
        for l in self.p.stdout: self.new.append((time.time() - self.t, l.rstrip("\n")))
    def send(self, q): self.t = time.time(); self.new = []; self.p.stdin.write(q + "\n"); self.p.stdin.flush(); time.sleep(.7); return self.take()
    def take(self): n, self.new = self.new, []; return n


def show(n, late=False): return "\n".join(l + (f"      [after {t:.1f} s]" if late and i == 0 else "") for i, (t, l) in enumerate(n)) or "[no answer yet]"


C, BG, cmd = {}, {}, ""
def main(text):
    global cmd
    for line in text.splitlines():
        if cmd: cmd += "\n" + line
        elif m := re.match(r"([A-C])> (.*)", line):
            C.setdefault(m[1], None) or C.__setitem__(m[1], Console()); print(f"{m[1]}| wheelaway=# {m[2]}\n{show(C[m[1]].send(m[2]))}", flush=True); continue
        elif m := re.match(r"([A-C])\?", line): print(f"{m[1]}| {show(C[m[1]].take(), True)}", flush=True); continue
        elif m := re.match(r"&(\d) (.*)", line):
            def go(k=m[1], c=m[2]): BG[k][1] = f"[terminal {k}] $ {c}\n{sh(c)}"
            BG[m[1]] = [threading.Thread(target=go), ""]; BG[m[1]][0].start(); print(f"[terminal {m[1]} starts: {m[2]}]", flush=True); continue
        elif m := re.match(r"=(\d)", line): BG[m[1]][0].join(); print(BG[m[1]][1], flush=True); continue
        elif m := re.match(r"\.\.\. ([\d.]+)", line): time.sleep(float(m[1])); continue
        elif line.startswith("##"): print("\n" + line, flush=True); continue
        elif line.startswith("$ "): cmd = line[2:]
        else: continue
        if cmd.endswith("\\"): continue
        c, cmd = cmd, ""; print(f"$ {c}\n{sh(c)}".rstrip("\n"), flush=True)


try:
    for p in sys.argv[1:]: main(pathlib.Path(p).read_text())
finally:
    for c in C.values():
        if c: c.p.kill()
    subprocess.run(["docker", "compose", "down", "-v", "--remove-orphans"], cwd=D, env=ENV, capture_output=True); subprocess.run(["docker", "image", "rm", "-f", "dfz-d75:1.0"], capture_output=True)
    subprocess.run(["docker", "image", "prune", "-f", "--filter", "label=dfz=d75"], capture_output=True); shutil.rmtree(T, ignore_errors=True)
