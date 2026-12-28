"""play.py FILE.cmds|--page [NAME]: runs commands in a copy of labs/practice-desk-backup and prints them as a terminal shows them.

The computer is shared, so each "desk-" becomes "dfz-d74-desk-" in the copy and in the commands, and the print has the names of the lab again.
"\\" at the end continues a command. A line "##" is a heading. A line "@NAME regex" keeps the first group of the last output, and {{NAME}} in a later command is its value.
A line "~N" waits N seconds. At the end, all containers, volumes, images and networks of this run go away."""
import json, os, pathlib, re, shutil, subprocess, sys, tempfile
H = pathlib.Path(__file__).resolve().parent; TOP = H.parents[3]; P = f"dfz-d74-{os.getpid()}-desk-"
W = pathlib.Path(tempfile.mkdtemp(prefix="dfz-d74-")); F = W / "practice-desk-backup"; shutil.copytree(TOP / "labs/practice-desk-backup", F)
for n in ("compose.yaml", "restore-test.sh", "look.sh"): (F / n).write_text((F / n).read_text().replace("desk-", P))
ENV = {**os.environ, "HOME": str(W), "DOCKER_CONFIG": os.environ.get("DOCKER_CONFIG", os.path.expanduser("~/.docker"))}; keep = {}; last = ""; cwd = F


def back(o): return re.sub(r"/Users/\w+", "~", o.replace(P, "desk-").replace(str(F), "~/devops-from-zero/labs/practice-desk-backup"))


def run(text):
    global last, cwd
    cmd = ""
    for line in text.splitlines():
        if not cmd:
            if not line.strip(): continue
            if line.startswith("##"): print("\n" + line, flush=True); continue
            if m := re.match(r"@(\w+) (.*)", line):
                keep[m[1]] = re.search(m[2], last, re.M)[1]; continue
            if m := re.match(r"~(\d+)", line): subprocess.run(["sleep", m[1]]); continue
        cmd += line + "\n"
        if line.endswith("\\") or cmd.count('"') % 2: continue
        for k, v in keep.items(): cmd = cmd.replace("{{%s}}" % k, v)
        if m := re.match(r"cd (\S+)", cmd): print("$ " + cmd.rstrip(), flush=True); cmd = ""; continue
        if m := re.match(r"(\w+)=(\$\(.*\))$", cmd.strip()):      # a variable of the terminal, for the next commands
            ENV[m[1]] = subprocess.run(["bash", "-c", "echo " + m[2].replace("desk-", P)], cwd=cwd, env=ENV, capture_output=True, text=True).stdout.strip(); print("$ " + cmd.rstrip() + f"\n   [{m[1]} is {ENV[m[1]]}]", flush=True); cmd = ""; continue
        r = subprocess.run(["bash", "-c", cmd.replace("desk-", P)], cwd=cwd, env=ENV, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True, timeout=600); last = back(r.stdout)
        print("$ " + cmd.rstrip("\n") + "\n" + last.rstrip("\n") + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True); cmd = ""


try:
    if sys.argv[1] == "--page":
        L = json.loads((TOP / "redo/content/lessons/d74.json").read_text())
        for i, s in enumerate(L["sections"], 1):
            if t := s.get("try"): print(f"\n## box {i}: {t['title']}", flush=True); run((H / f"box{i}.cmds").read_text() if (H / f"box{i}.cmds").exists() else t["code"]["src"])
    else: run(pathlib.Path(sys.argv[1]).read_text())
finally:
    S = lambda c: subprocess.run(c, shell=True, capture_output=True, text=True).stdout
    S(f"docker rm -f -v $(docker ps -aq --filter name={P})"); S(f"docker volume rm $(docker volume ls -q --filter name={P})"); S(f"docker network rm $(docker network ls -q --filter name={P})"); S(f"docker rmi $(docker images -q {P}db)"); shutil.rmtree(W, ignore_errors=True)
    print("\n## left behind:", S(f"docker ps -aq --filter name={P}; docker volume ls -q --filter name={P}; docker network ls -q --filter name={P}").split())
