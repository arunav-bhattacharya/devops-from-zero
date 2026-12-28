"""Runs each box of the page of d26 in one shell, from the first box to the lab, with the text of the lesson file. python3 boxes.py TEMPORARY_FOLDER > boxes.log
~ is the temporary folder. What a person does in the editor is done here by sed. The shop answers on port 20260 on this shared computer; the lab says 8000."""
import json, os, pathlib, re, subprocess, sys
H = pathlib.Path(__file__).resolve(); TOP = H.parents[4]; T = pathlib.Path(sys.argv[1]).resolve(); T.mkdir(parents=True)
L = json.loads((TOP / "redo/content/lessons/d26.json").read_text())
(T / ".gitconfig").write_text("[user]\n name = Sam\n email = sam@example.com\n")
subprocess.run(["cp", "-R", str(TOP / "labs/when-a-step-runs"), str(T / "when-a-step-runs")])
out = [f"cd {T}/when-a-step-runs"]; Y = ".github/workflows/deploy.yml"
def add(head, src):
    out.append(f"echo; echo '## {head}'"); cmd = ""
    for c in src.split("\n"):
        cmd += c + "\n"
        if c.endswith("\\"): continue
        out.append("cat <<'SHOW'\n$ " + cmd + "SHOW\n" + cmd + "c=$?; [ $c = 0 ] || echo \"[exit $c]\""); cmd = ""
for i, s in enumerate(L["sections"], 1):
    if i == 3: out.append(f"sed -i '' \"s/if: steps.deploy/if: failure() \\&\\& steps.deploy/\" {Y}")
    add(f"box {i}: {s['try']['title']}", s["try"]["code"]["src"])
RUN = L["lab"]["run"].split("\n")[-1]; LINT = L["sections"][2]["try"]["code"]["src"].split("\n")[0]
add("lab, step 1", L["lab"]["run"])
add("lab, step 2: actionlint", LINT)
out.append(f"""python3 - <<'P'
p = "{Y}"; s = open(p).read()
s = s.replace("    steps:\\n      - name: Make the version", "    outputs:\\n      version: ${{{{ steps.make.outputs.version }}}}\\n    steps:\\n      - name: Make the version").replace("needs: build", "needs: [version, build]")
open(p, "w").write(s)
P""")
add("lab, step 2: the two repairs", LINT + "\ngit commit -qam 'The way of the version'\n" + RUN)
add("lab, step 3", RUN + " -f break-deploy=true")
add("lab, step 4: the complete file", f"cp ../task/solution.yml {Y}\ngit commit -qam 'Two conditions'\n" + RUN + " -f break-deploy=true\n" + RUN)
env = {**os.environ, "HOME": str(T), "UV_CACHE_DIR": os.path.expanduser("~/.cache/uv"), "UV_PYTHON_INSTALL_DIR": os.path.expanduser("~/.local/share/uv/python"), "NO_COLOR": "1", "SHOP_PORT": "20260"}
env.pop("VIRTUAL_ENV", None)
r = subprocess.run(["bash", "-c", "\n".join(out)], env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True)
t = r.stdout.replace("/private" + str(T), "~").replace(str(T), "~")
print(re.sub(r"/Users/\w+", "~", t))
