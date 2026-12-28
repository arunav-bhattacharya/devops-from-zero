#!/usr/bin/env python3
"""Run each box of the page, taken from redo/content/lessons/d11.json, then the task. python3 redo/brief/runs/d11/boxes.py LAB_FOLDER WORK_FOLDER"""
import json, os, pathlib, shutil, subprocess, sys
lab, work = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]) / "boxes"
L = json.loads((pathlib.Path(__file__).resolve().parents[3] / "content/lessons/d11.json").read_text())
shutil.rmtree(work, ignore_errors=True); shutil.copytree(lab, work, ignore=shutil.ignore_patterns("ca", "certs"))
env = {**os.environ, "COMPOSE_PROJECT_NAME": "dfz-d11", "COMPOSE_PROGRESS": "quiet"}
def run(title, src):
    print(f"== {title}\n$ " + src.replace("\n", "\n$ "), flush=True)
    p = subprocess.run(["zsh", "-c", src.replace("listen.py &", "listen.py &\nsleep 4")], cwd=work, env=env, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    print("\n".join(l for l in p.stdout.replace(str(work), ".").replace("\r", "\n").replace("b'GET", "\nb'GET").replace("b\"\\x16", "\nb\"\\x16").replace("b'\\x16", "\nb'\\x16").split("\n") if "Dload" not in l and "% Total" not in l and "--:--" not in l) + f"[exit {p.returncode}]\n", flush=True)
subprocess.run("docker compose --profile two down", shell=True, cwd=work, env=env, capture_output=True)
for s in L["sections"]: run(s["try"]["title"], s["try"]["code"]["src"])
ask = "curl -sS -m 5 -K laptop.curl https://pay.citypower.example/bill; echo \"curl exit $?\""
run("task 1", L["lab"]["run"]); run("task 2", "docker compose exec web nginx -s reload; echo $?\nsleep 1\n" + ask)
run("task 3", "docker restart dfz-d11-web-1\nsleep 3\n" + ask + "\ndocker compose logs web --tail 3\ndocker compose ps -a --format '{{.Service}} {{.State}}'")
run("task 4", "mv good.key certs/pay.key\ndocker compose --profile two up -d --force-recreate\nsleep 2\n" + ask)
run("the drill, on the server", "docker compose exec web sh -c 'nginx -t && nginx -s reload'")
run("the end", "docker compose --profile two down\ngit -C . status --short 2>/dev/null | head -3")
