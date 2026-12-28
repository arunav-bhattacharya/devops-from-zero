"""Each box of the page, taken from the lesson file, line by line, and the task. Run: python3 boxes.py > boxes.log
The home folder is a new temporary folder. A small replacement does the change of giftcard.py that the reader makes in the editor."""
import json, os, pathlib, re, shlex, subprocess, tempfile
R = pathlib.Path(__file__).resolve().parents[4]; LAB = R / "labs/gift-cards"
L = json.loads((R / "redo/content/lessons/d09.json").read_text())
home = pathlib.Path(tempfile.mkdtemp()).resolve(); env = {**os.environ, "HOME": str(home), "GIT_CONFIG_NOSYSTEM": "1", "GIT_CONFIG_GLOBAL": "/dev/null", "GIT_EDITOR": "true", "LC_ALL": "C", "PYTHONDONTWRITEBYTECODE": "1"}
def sh(line, cwd):
    if line.startswith("#"):
        f = cwd / "giftcard.py"; f.write_text(re.sub(r"<<<<<<<.*>>>>>>> [^\n]*\n", "    rest = max(price - cards.pop(code, 0), 0)\n", f.read_text(), flags=re.S)); print(line); return cwd
    p = subprocess.run(["bash", "-c", line + '\nc=$?; echo "@@$PWD"; exit $c'], cwd=cwd, env=env, capture_output=True, text=True)
    out, _, new = p.stdout.rpartition("@@"); txt = (out + p.stderr).replace("\r", "\n")
    txt = "\n".join(l for l in txt.split("\n") if not l.startswith("Rebasing (")).replace(str(home), "~").rstrip()
    print("$ " + line); print(txt) if txt else None
    if p.returncode: print(f"[exit code {p.returncode}]")
    return pathlib.Path(new.strip())
cwd = LAB
for s in L["sections"]:
    src = s["try"]["code"]["src"].split("\n"); print(f"\n## box: {s['try']['title']}")
    if src[0].startswith("bash make-team"): cwd = LAB
    for i, l in enumerate(src):
        cwd = sh(l, cwd)
        if l == "git diff --check" and src[i - 1].startswith("git merge"): cwd = sh("# change giftcard.py in the editor", cwd)
print("\n## the task"); cwd = LAB
sq = "git -c sequence.editor=\"sed -i.bak '2,3s/^pick/fixup/'\" rebase -i origin/gift-cards"
for l in [L["lab"]["run"], "cd ~/lease-lab/tom", "git -C ../nina push", "git fetch --quiet", sq, "git push --force-with-lease", "git ls-tree --name-only origin/card-message", "git reflog origin/card-message",
          "git cherry-pick 'origin/card-message@{1}'", "python3 -m unittest", "git push", "git ls-tree --name-only origin/card-message"]: cwd = sh(l, cwd)
print("\n## the drill"); cwd = LAB
for l in ["bash make-team.sh ~/drill monday", "cd ~/drill/tom", "git push"] + L["drill"]["answer"]["src"].split("\n")[:3] + ["# solve the conflict", "git diff --check", "python3 -m unittest", 'git commit -qam "Merge the rule of Nina"', "git push"]: cwd = sh(l, cwd)
