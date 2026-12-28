"""Runs each box of the page of d25 in one shell, from the first box to the lab, with the text of the lesson file. python3 boxes.py TEMPORARY_FOLDER > boxes.log    Docker is necessary.
~ is the temporary folder. What a person does in the editor is done here by sed. The image is dfz-d25-bookshop:ci on this shared computer; the log shows it as bookshop:ci. It is removed at the end."""
import json, os, pathlib, re, subprocess, sys
H = pathlib.Path(__file__).resolve(); TOP = H.parents[4]; T = pathlib.Path(sys.argv[1]).resolve(); T.mkdir(parents=True)
L = json.loads((TOP / "redo/content/lessons/d25.json").read_text())
(T / ".gitconfig").write_text("[user]\n name = Zoe\n email = zoe@example.com\n")
subprocess.run(["cp", "-R", str(TOP / "labs/ci-pipeline"), str(T / "ci-pipeline")])
for f in (T / "ci-pipeline").rglob("*.yml"): f.write_text(f.read_text().replace("bookshop:ci", "dfz-d25-bookshop:ci"))
os.symlink(os.path.expanduser("~/.docker"), T / ".docker")
sed = lambda a, b, f: f"sed -i '' 's/{a}/{b}/' {f}"
out = [f"cd {T}/ci-pipeline"]
def add(head, src):
    out.append(f"echo; echo '## {head}'")
    for c in src.split("\n"):
        out.append("cat <<'SHOW'\n$ " + c + "\nSHOW\n" + c + "\nc=$?; [ $c = 0 ] || echo \"[exit $c]\"")
for i, s in enumerate(L["sections"], 1):
    if i == 5: out.append(sed("PERCENT = 10", "PERCENT = 20", "discount.py"))
    add(f"box {i}: {s['try']['title']}", s["try"]["code"]["src"])
RUN = L["lab"]["run"].split("\n")[-1]; Y = ".github/workflows/ci.yml"
add("lab, step 1", L["lab"]["run"])
out.append(sed("name: report$", "name: report-${{ matrix.python }}", Y)); add("lab, step 2: a name for each version", "git commit -qam 'Two names'\n" + RUN)
out.append(sed("PERCENT = 10", "PERCENT = 20", "discount.py")); add("lab, step 3: the wrong discount", "git commit -qam 'A wrong discount'\n" + RUN)
add("lab, step 4: the complete files", f"cp ../ci.yml {Y}\ncp ../main-rule.json ../task/main-rule.json\ngit commit -qam 'Repair'\n" + RUN + "\nls ../artifacts")
out.append(sed("PERCENT = 20", "PERCENT = 10", "discount.py")); add("lab, step 5: the correct discount", "git commit -qam 'The correct discount'\n" + RUN)
out.append("docker rmi -f dfz-d25-bookshop:ci >/dev/null")
env = {**os.environ, "HOME": str(T), "UV_CACHE_DIR": os.path.expanduser("~/.cache/uv"), "UV_PYTHON_INSTALL_DIR": os.path.expanduser("~/.local/share/uv/python"), "NO_COLOR": "1"}
env.pop("VIRTUAL_ENV", None)
r = subprocess.run(["bash", "-c", "\n".join(out)], env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True)
t = r.stdout.replace("/private" + str(T), "~").replace(str(T), "~").replace("dfz-d25-bookshop", "bookshop")
print(re.sub(r"/Users/\w+", "~", t))
