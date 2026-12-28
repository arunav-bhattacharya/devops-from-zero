"""Runs each box of the page of d24 in one shell, from the first box to the lab, with the text of the lesson file. python3 boxes.py TEMPORARY_FOLDER > boxes.log
~ is the temporary folder. The edit of box 4 (a person does it in the editor) and the repairs of the lab are done here by a small program."""
import json, os, pathlib, re, subprocess, sys
H = pathlib.Path(__file__).resolve(); TOP = H.parents[4]; T = pathlib.Path(sys.argv[1]).resolve(); T.mkdir(parents=True)
L = json.loads((TOP / "redo/content/lessons/d24.json").read_text())
(T / ".gitconfig").write_text("[user]\n name = Victor\n email = victor@example.com\n[advice]\n detachedHead = false\n")
subprocess.run(["cp", "-R", str(TOP / "labs/first-workflow"), str(T / "first-workflow")])
EDIT = '''python3 - <<'P'
import pathlib
p = pathlib.Path(".github/workflows/ci.yml"); p.write_text(p.read_text().replace("      - name: Run the tests", "      - name: Show the folder\\n        run: ls\\n      - name: Run the tests"))
P
'''
out = [f"cd {T}/first-workflow"]
def add(head, src):
    out.append(f"echo; echo '## {head}'")
    for c in src.replace("\\\n", " ").split("\n"):
        if "again/app.py" in c: c = c.replace("python ", "perl -e 'alarm 4; exec @ARGV' python -u ")
        out.append("cat <<'SHOW'\n$ " + c + "\nSHOW\n" + c + "\nc=$?; [ $c = 0 ] || echo \"[exit $c]\"")
for i, s in enumerate(L["sections"], 1):
    if i == 4: out.append(EDIT)
    add(f"box {i}: {s['try']['title']}", s["try"]["code"]["src"])
for n in "123":
    add(f"lab, file {n}", L["lab"]["run"].replace("1", n)); add(f"lab, file {n}, repaired with the complete file", f"cp ../ci.yml .github/workflows/ci.yml\ngit commit -qam 'Repair {n}'\nuv run ../practice_runner.py .")
env = {**os.environ, "HOME": str(T), "UV_CACHE_DIR": os.path.expanduser("~/.cache/uv"), "UV_PYTHON_INSTALL_DIR": os.path.expanduser("~/.local/share/uv/python"), "PYTHONDONTWRITEBYTECODE": ""}
env.pop("VIRTUAL_ENV", None)
r = subprocess.run(["bash", "-c", "\n".join(out)], env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True)
t = r.stdout.replace(str(T), "~").replace("/private" + str(T), "~")
print(re.sub(r"/Users/\w+", "~", t))
