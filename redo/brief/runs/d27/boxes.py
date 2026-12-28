"""Runs each box of the page of d27 in one shell, from the first box to the task, with the text of the lesson file. python3 boxes.py TEMPORARY_FOLDER > boxes.log
~ is the temporary folder. What a person does in the editor is done here by sed. The registry has port 20270 and the shop 20271 on this shared computer; the log shows 5001 and 8000."""
import json, os, pathlib, re, subprocess, sys
H = pathlib.Path(__file__).resolve(); TOP = H.parents[4]; T = pathlib.Path(sys.argv[1]).resolve(); T.mkdir(parents=True)
L = json.loads((TOP / "redo/content/lessons/d27.json").read_text())
(T / ".gitconfig").write_text("[user]\n name = Mia\n email = mia@example.com\n")
subprocess.run(["cp", "-R", str(TOP / "labs/publish-safely"), str(T / "publish-safely")])
out = [f"cd {T}/publish-safely"]; W = ".github/workflows"
def here(c):
    c = c.replace("localhost:5001", "localhost:20270").replace("5001:5000", "20270:5000").replace("8000:8000", "20271:8000").replace("localhost:8000", "localhost:20271")
    c = re.sub(r"(--name |docker rm -f )(registry|shop)\b", r"\1dfz-d27-\2", c)
    return c.replace("curl ", "sleep 2; curl -s ") if c.startswith("curl") else c
def add(head, src):
    out.append(f"echo; echo '## {head}'"); cmd = ""
    for c in src.split("\n"):
        cmd += c + "\n"
        if c.endswith("\\"): continue
        out.append("cat <<'SHOW'\n$ " + cmd + "SHOW\n" + here(cmd) + "c=$?; [ $c = 0 ] || echo \"[exit $c]\""); cmd = ""
for i, s in enumerate(L["sections"], 1):
    if i == 2: out.append("sleep 1")
    if i == 4: out.append(f"sed -i '' 's/packages: write/packages: read/' {W}/release.yml")
    if i == 7: out.append(f"sed -i '' 's/login-action@v4.7.0/login-action@v4.8.0/' {W}/release.yml")
    add(f"box {i}: {s['try']['title']}", s["try"]["code"]["src"])
RUN = L["lab"]["run"].split("\n")[-1]
add("task, step 1", L["lab"]["run"]); add("task, step 2", "uvx zizmor --offline . | grep error")
add("task, step 4: the complete file", f"cp ../task/solution.yml {W}/publish.yml\ngit commit -qam 'A safe release'\ngit tag v1.6.1\n" + RUN.replace("v1.6.0", "v1.6.1") + "\n" + RUN.replace("v1.6.0", "v1.6.1") + " --review approve\nuvx zizmor --offline .")
out.append("docker rm -fv dfz-d27-registry dfz-d27-shop >/dev/null 2>&1; docker images -q localhost:20270/bookshop-example/shop | sort -u | xargs docker rmi -f >/dev/null 2>&1")
env = {**os.environ, "HOME": str(T), "DOCKER_CONFIG": os.path.expanduser("~/.docker"), "DOCKER_HOST": subprocess.run(["docker", "context", "inspect", "-f", "{{.Endpoints.docker.Host}}"], capture_output=True, text=True).stdout.strip(),
       "UV_CACHE_DIR": os.path.expanduser("~/.cache/uv"), "UV_PYTHON_INSTALL_DIR": os.path.expanduser("~/.local/share/uv/python"), "NO_COLOR": "1", "REGISTRY": "localhost:20270", "PYTHONDONTWRITEBYTECODE": "1"}
env.pop("VIRTUAL_ENV", None)
r = subprocess.run(["bash", "-c", "\n".join(out)], env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True)
t = r.stdout.replace("/private" + str(T), "~").replace(str(T), "~").replace("localhost:20270", "localhost:5001").replace("dfz-d27-", "").replace("20271", "8000")
print(re.sub(r"/Users/\w+", "~", t))
