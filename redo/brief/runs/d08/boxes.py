"""Each box of the page, taken from the lesson file, then the task, all in the temporary home folder HOME. python3 boxes.py HOME > boxes.log
The one step in the editor (cart.py, last line) is a sed command here. The new commits get fixed dates (inzsh.py); a reader has other ids."""
import json, pathlib, subprocess, sys
D = pathlib.Path(__file__).parent; TOP = D.parents[3]; L = json.loads((TOP / "redo/content/lessons/d08.json").read_text()); c = []
for s in L["sections"]: c += [f"# box: {s['try']['title']}"] + [("sed -i '' 's/cart.clear()/del cart[book]/' cart.py" if l.startswith("# now") else l) for l in s["try"]["code"]["src"].split("\n")]
c += ["# the task", "cd ~", "git init ~/practice", "cd ~/practice", "git config user.name Grace", "git config user.email grace@example.com"]
for w in ("First", "Second"): c += [f'echo "{w}" >> notes.txt', "git add notes.txt", f'git commit -m "{w} note"']
c += ['git commit --amend -m "A better message"', "git log --oneline", "git reset --hard HEAD~1", "git log --oneline", "git reflog", "git branch old HEAD@{2}", "git branch new HEAD@{1}", "git log --oneline --all"]
c = [l.replace("bash make-shop.sh", f"bash {TOP}/labs/git-photos/make-shop.sh") for l in c]
o = subprocess.run([sys.executable, D / "inzsh.py", sys.argv[1], "~"], input="\n".join(c), capture_output=True, text=True)
print((o.stdout + o.stderr).replace(f"{TOP}/labs/git-photos/", ""))
