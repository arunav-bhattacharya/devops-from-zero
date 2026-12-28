"""Runs each box of the page from the lesson file itself, in clean login shells with a new home folder.
Run: python3 redo/brief/runs/d02/boxes.py > redo/brief/runs/d02/boxes.log 2>&1
Changed for the test: the clone comes from this folder (no internet), the app gets port 20020 and stops after two requests."""
import json, os, pathlib, re, shutil, socket, subprocess, tempfile
TOP = pathlib.Path(__file__).resolve().parents[4]
L = json.loads((TOP / "redo/content/lessons/d02.json").read_text())
H = pathlib.Path(tempfile.mkdtemp()).resolve(); (H / "code/devops-from-zero").mkdir(parents=True)
(H / ".zprofile").write_text('eval "$(/opt/homebrew/bin/brew shellenv zsh)"\n')
for d in ("laptop", "hello-devops"): shutil.copytree(TOP / "labs" / d, H / "code/devops-from-zero/labs" / d, ignore=shutil.ignore_patterns(".venv", "__pycache__", ".pytest_cache"))
ENV = {"HOME": str(H), "TERM": "dumb", "PATH": "/usr/bin:/bin", "PORT": "20020", "DOCKER_HOST": subprocess.run(["docker", "context", "inspect", "--format", "{{.Endpoints.docker.Host}}"], capture_output=True, text=True).stdout.strip(),
       "GIT_CONFIG_NOSYSTEM": "1", "PIP_DISABLE_PIP_VERSION_CHECK": "1"}
(H / ".gitconfig").write_text("[user]\n name = Mia\n email = mia@example.com\n")
def clean(t): t = t.replace(str(pathlib.Path.home()), "~"); return re.sub(r"http://(?!127)[0-9.]+:", "http://(address of the laptop):", re.sub(r"\x1b\[[0-9;]*m", "", t.replace(str(H), "~"))).replace(socket.gethostname(), "mia-laptop")
at = H
for n, s in enumerate(L["sections"], 1):
    src = s["try"]["code"]["src"]
    src = re.sub(r"^git clone .*$", "true  # git clone: the folder is a copy here", src, flags=re.M)
    src = src.replace("python app.py", "python app.py & sleep 3; curl -s localhost:20020; curl -s localhost:20020; kill %1")
    if n == 2: at = H / "code/devops-from-zero/labs/laptop"
    if n == 6: at = H / "code/hello-devops"
    if n == 6: src = src.replace("git init -b main\n", "git init -b main\n", 1)
    body = "\n".join("print -r -- " + "'$ " + l.replace("'", "'\\''") + "'\n" + l for l in src.split("\n"))
    print(f"\n## Box {n}: {s['try']['title']}", flush=True)
    env = dict(ENV); docker = shutil.which("docker")
    if docker: env["PATH"] += ":" + os.path.dirname(docker)
    r = subprocess.run(["/bin/zsh", "-l"], input=body, cwd=at, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, timeout=170)
    print(clean(r.stdout), flush=True)
    if n == 2:
        r = subprocess.run(["/bin/zsh", "-l"], input="hello-tool\n", cwd=at, env=env, capture_output=True, text=True); print("second window:", clean(r.stdout + r.stderr))
shutil.rmtree(H)
