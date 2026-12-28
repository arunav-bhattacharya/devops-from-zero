"""play.py FILE.cmds ...|--page: runs commands in a copy of labs/teashop-database and prints them as a terminal shows them.

The computer is shared, so the containers, networks and the image of the lab get names of their own (dfz-d79-<number>-...), and port 5050 becomes 20790. The print has the names of the lesson again.
"\\" at the end continues a command. A line "##" is a heading. A line "~N" waits N seconds. A line "& command" runs in a second terminal, and "=" waits for it and prints what it printed.
With --page, it runs each box of the page in its order, each one in its folder, and it answers "yes" to terraform apply.
At the end, all containers, volumes, images and networks of this run go away, and moto stops."""
import json, os, pathlib, re, shutil, signal, subprocess, sys, tempfile, time
signal.signal(signal.SIGTERM, lambda *a: sys.exit(1))
H = pathlib.Path(__file__).resolve().parent; TOP = H.parents[3]; ID = f"dfz-d79-{os.getpid()}"; NET = 100 + os.getpid() % 150
W = pathlib.Path(tempfile.mkdtemp(prefix="dfz-d79-")).resolve(); F = W / "teashop-database"; shutil.copytree(TOP / "labs/teashop-database", F, ignore=shutil.ignore_patterns("practice", ".terraform*"))
NAMES = {"teashop-db1": f"{ID}-db1", "teashop-db2": f"{ID}-db2", "teashop-shop": f"{ID}-shop", "teashop-inside": f"{ID}-inside", "teashop-door": f"{ID}-door"}
def there(t):
    for a, b in NAMES.items(): t = t.replace(a, b)
    t = t.replace("172.31.79.", f"172.31.{NET}.")
    return t.replace("name: teashop-database", f"name: {ID}").replace("teashop-database_", f"{ID}_")
for n in ("compose.yaml", "takeover.sh", "worst-moment.sh", "again.sh", "try.sh"): (F / "laptop" / n).write_text(there((F / "laptop" / n).read_text()))
real = os.path.expanduser("~")
ENV = {**os.environ, "HOME": str(W), "PORT": "20790", "UV_CACHE_DIR": os.environ.get("UV_CACHE_DIR", real + "/.cache/uv"), "DOCKER_CONFIG": os.environ.get("DOCKER_CONFIG", real + "/.docker")}
ENV.setdefault("DOCKER_HOST", subprocess.run(["docker", "context", "inspect", "--format", "{{.Endpoints.docker.Host}}"], capture_output=True, text=True).stdout.strip())
shell = subprocess.Popen(["bash"], cwd=F, env=ENV, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, bufsize=1); second = None


def back(o):
    for a, b in NAMES.items(): o = o.replace(b, a)
    o = o.replace(f"172.31.{NET}.", "172.31.79.")
    o = re.sub(r"\x1b\[[0-9;]*m", "", o).replace(str(F), "~/teashop-database").replace(str(W), "~").replace("20790", "5050").replace(ID, "teashop-database")
    return re.sub(r"/Users/\w+", "~", re.sub(r"192\.168\.65\.254", "127.0.0.1", o))


def do(cmd):      # one shell for all commands, so cd, source and variables stay
    shell.stdin.write("{ " + there(cmd).rstrip("\n") + "\n} < /dev/null; echo \"@@end $?\"\n"); shell.stdin.flush(); out = ""
    for line in shell.stdout:
        if m := re.match(r"(.*)@@end (\d+)", line): return back(out + m[1]), int(m[2])
        out += line
    return back(out), 99


def run(text):
    global second
    cmd = ""
    for line in text.splitlines():
        if not cmd:
            if not line.strip(): continue
            if line.startswith("##"): print("\n" + line, flush=True); continue
            if m := re.match(r"~(\d+)", line): time.sleep(int(m[1])); continue
            if line == "=": o = back(second.communicate(timeout=600)[0]); print("[the second terminal]\n" + o.rstrip(), flush=True); second = None; continue
            if line.startswith("& "): where = do("pwd")[0].strip().replace("~/teashop-database", str(F)); print("$ " + line[2:] + "      [in a second terminal]", flush=True); second = subprocess.Popen(["bash", "-c", there(line[2:])], cwd=where, env=ENV, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True); continue
        cmd += line + "\n"
        if line.endswith("\\") or subprocess.run(["bash", "-n", "-c", cmd], capture_output=True).returncode: continue      # a command that is not complete
        o, c = do(cmd); print("$ " + cmd.rstrip("\n") + "\n" + o.rstrip("\n") + (f"\n[exit {c}]" if c else ""), flush=True); cmd = ""


try:
    print(subprocess.run(["docker", "info", "--format", "Docker {{.ServerVersion}}, {{.NCPU}} processors"], capture_output=True, text=True, env=ENV).stdout.strip())
    if sys.argv[1] == "--page":
        for i, s in enumerate(json.loads((TOP / "redo/content/lessons/d79.json").read_text())["sections"], 1):
            if t := s.get("try"):
                print(f"\n## box {i}: {t['title']}", flush=True); do(f"cd {F}/{t['code']['terminal']['dir']}".replace("/teashop-database/teashop-database", "/teashop-database")); run(t["code"]["src"].replace("\nterraform apply", "\necho yes | terraform apply"))
    else:
        for f in sys.argv[1:]: run(pathlib.Path(f).read_text())
finally:
    if second: second.kill()
    if (F / "practice/pid").exists(): subprocess.run(["bash", str(F / "practice.sh"), "stop"], env=ENV)
    shell.kill(); S = lambda c: subprocess.run(c, shell=True, capture_output=True, text=True, env=ENV).stdout
    S(f"docker rm -f -v $(docker ps -aq --filter name={ID})"); S(f"docker volume rm $(docker volume ls -q --filter name={ID})"); S(f"docker network rm $(docker network ls -q --filter name={ID})"); S(f"docker rmi {ID}-shop:1"); shutil.rmtree(W, ignore_errors=True)
    print("\n## left behind:", S(f"docker ps -aq --filter name={ID}; docker volume ls -q --filter name={ID}; docker network ls -q --filter name={ID}; docker images -q {ID}-shop").split())
