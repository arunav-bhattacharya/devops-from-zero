"""The two evenings in real time, with the programs of labs/first-thirty/cluster as normal processes and no Docker.
   python3 evenings.py FIRST_PORT      about 36 minutes; writes payments-1.csv, payments-2.csv and evenings.log beside this file.

Why not in the cluster: the second Mac went away in the middle of evenings.sh, and a cluster on this Mac can stay for 15 minutes only.
A change of the version does what a Deployment does: for each of the three copies, start a new one, wait until it answers "ready", send customers to it, and stop the old one.
How long this needs in a real cluster (4 to 7 seconds) stands in short.log. Here, each new copy waits so long that a change needs about the same time (1.5 seconds for each copy)."""
import os, pathlib, signal, subprocess, sys, threading, time, urllib.error, urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
R = pathlib.Path(__file__).resolve().parent; C = R.parents[3] / "labs/first-thirty/cluster"; P = int(sys.argv[1]); F = int(os.environ.get("FAST", 1))
FIELD, WAIT = {"2.3": "amount", "2.4": "total", "2.5": "total"}, {"2.3": 2, "2.4": 2, "2.5": 10}
OUT = R if F == 1 else pathlib.Path(os.environ["OUT"]); LOG = open(OUT / "evenings.log", "w"); ALL = []
def start(name, out=None, **env):
    p = subprocess.Popen([sys.executable, "-u", str(C / name)], env={**os.environ, **{k: str(v) for k, v in env.items()}}, stdout=out or subprocess.DEVNULL, stderr=subprocess.STDOUT); ALL.append(p); return p
def ready(port):
    for _ in range(100):
        try: urllib.request.urlopen(f"http://127.0.0.1:{port}/", timeout=1).read(); return
        except OSError: time.sleep(.05)
    sys.exit("a copy does not get ready")
class Evening:
    def __init__(s, name, port):
        s.name, s.port, s.next, s.copies, s.turn = name, port, port + 10, [], 0; me = s
        class Service(BaseHTTPRequestHandler):      # one address for all copies, as a Service has
            def do_POST(self):
                me.turn += 1; port = me.copies[me.turn % len(me.copies)][0]
                try:
                    with urllib.request.urlopen(f"http://127.0.0.1:{port}/pay", b"", timeout=12) as a: code, body = a.status, a.read()
                except urllib.error.HTTPError as e: code, body = e.code, e.read()
                self.send_response(code); self.end_headers(); self.wfile.write(body)
            def log_message(self, *a): pass
        threading.Thread(target=ThreadingHTTPServer(("127.0.0.1", port), Service).serve_forever, daemon=True).start()
    def new(s, v):
        port = P + 100 + s.next % 900; s.next += 1; p = start("shop.py", VERSION=v, FIELD=FIELD[v], WAIT=WAIT[v], PORT=port, BANK_URL=f"http://127.0.0.1:{P}"); ready(port); return port, p
    def change(s, v):
        t = time.time()
        for i in range(3):
            time.sleep(1.5 / F); c = s.new(v); old, s.copies[i] = s.copies[i], c; time.sleep(.1); old[1].terminate(); old[1].wait()
        say(f"{s.name}: version {v} is in use, after {time.time() - t:.1f} seconds")
T0 = None
def say(x): m = "" if T0 is None else time.strftime("%H:%M:%S ", time.gmtime(18 * 3600 + (time.time() - T0) * 1)); print(m + x, file=LOG, flush=True)
try:
    start("bank.py", PORT=P); time.sleep(1); E = [Evening("Monday", P + 1), Evening("the game", P + 2)]; E[1].next += 400
    for e in E: e.copies = [e.new("2.3") for _ in range(3)]
    raw = [open(OUT / f"{i}.raw", "w") for i in (1, 2)]
    for e, f in zip(E, raw): start("customers.py", f, SHOP_URL=f"http://127.0.0.1:{e.port}/pay")
    T0 = int(time.time()) + 310 // F; say("the start, five minutes before 18:00 of the story")
    def play(e, plan):
        for at, v in plan:
            time.sleep(max(0, T0 + at / F - time.time())); say(f"{e.name}: change to version {v}"); e.change(v)
    TH = [threading.Thread(target=play, args=a) for a in ((E[0], [(120, "2.4"), (1080, "2.3"), (1140, "2.5")]), (E[1], [(120, "2.4"), (720, "2.3")]))]
    for t in TH: t.start()
    for t in TH: t.join()
    time.sleep(max(0, T0 + 1500 / F - time.time())); n2 = subprocess.run([sys.executable, C / "to_csv.py", str(T0), OUT / "2.raw"], capture_output=True, text=True).stdout
    time.sleep(max(0, T0 + 1800 / F - time.time())); n1 = subprocess.run([sys.executable, C / "to_csv.py", str(T0), OUT / "1.raw"], capture_output=True, text=True).stdout
    (OUT / "payments-1.csv").write_text(n1); (OUT / "payments-2.csv").write_text(n2); say("the end")
finally:
    for p in ALL: p.poll() is None and p.terminate()
