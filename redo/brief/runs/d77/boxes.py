"""boxes.py PORT: runs each box of the page, and the task, in the copy of the lab (the folder where it starts). lib.sh changed the names and the port of the copy. A box with a second terminal: its first command runs beside the others."""
import json, pathlib, re, subprocess, sys, time
L = json.loads((pathlib.Path(sys.argv[2]) / "../../../content/lessons/d77.json").read_text()); port, name = sys.argv[1], sys.argv[3]


def there(c): return c.replace("localhost:8000", "localhost:" + port).replace("ticketline-load:1.0", name + ":1.0").replace("exec db", "exec -T db").replace("run --rm k6", "run --rm -T k6")


def out(c, o, code): print("$ " + c + "\n" + "\n".join(l for l in o.replace(name, "ticketline-load").replace(port, "8000").split("\n") if l.strip()) + (f"\n[exit {code}]" if code else ""), flush=True)


def box(title, src):
    print("\n## " + title, flush=True); cmds = src.split("\n"); side = None; last = 0
    if "second terminal" in title: side = subprocess.Popen(there(cmds[0]), shell=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True); c0 = cmds.pop(0); time.sleep(17)
    for c in cmds:
        if c == "echo $?": out(c, str(last), 0); continue
        r = subprocess.run(["bash", "-c", there(c)], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True, timeout=600); last = r.returncode; out(c, r.stdout, last)
    if side: o = side.communicate()[0]; out(c0, o, side.returncode)


for s in L["sections"]:
    t = s["try"]; box(t["title"] + (" (second terminal)" if "during" in t["title"] else ""), t["code"]["src"])
K = "docker compose run --rm k6 run -e RATE=33 /load/crowd.js"
box("task", "\n".join(f"VERSION=1 LINES={n} docker compose up -d --build --wait\n{K}" for n in (6, 7)))
