"""Each box of the page, taken from the lesson file, line by line, then the task and the drill. Run: python3 boxes.py > boxes.log
The home folder is a new temporary folder. A line with "# in the editor" is the change that the reader makes in the editor."""
import json, os, pathlib, re, subprocess, tempfile
R = pathlib.Path(__file__).resolve().parents[4]; LAB = R / "labs/discount"
L = json.loads((R / "redo/content/lessons/d23.json").read_text())
home = pathlib.Path(tempfile.mkdtemp()).resolve(); env = {**os.environ, "HOME": str(home), "GIT_CONFIG_NOSYSTEM": "1", "GIT_CONFIG_GLOBAL": "/dev/null", "GIT_EDITOR": "true", "GIT_PAGER": "cat", "LC_ALL": "C", "TZ": "UTC", "PYTHONDONTWRITEBYTECODE": "1"}
def sh(line, cwd):
    p = subprocess.run(["bash", "-c", line + '\nc=$?; echo "@@$PWD"; exit $c'], cwd=cwd, env=env, capture_output=True, text=True)
    out, _, new = p.stdout.rpartition("@@"); txt = (out + p.stderr).replace(str(home), "~").rstrip()
    print("$ " + line); print(txt) if txt else None
    if p.returncode: print(f"[exit code {p.returncode}]")
    return pathlib.Path(new.strip())
def price(cwd, v):
    f = cwd / "prices.py"; f.write_text(re.sub(r"(?m)^DISCOUNT = .*", f"DISCOUNT = {v}", f.read_text())); print(f"# in the editor: DISCOUNT = {v}")
def test(cwd):
    f = cwd / "test_prices.py"; f.write_text(f.read_text() + "\n    def test_book_of_20_euros(self):\n        self.assertEqual(prices.to_pay(20), 19)\n"); print("# in the editor: the test with 20 and 19 euros")
cwd = LAB
for s in L["sections"]:
    if not s.get("try"): continue
    print(f"\n## box: {s['try']['title']}"); src = s["try"]["code"]["src"].split("\n")
    if src[0].startswith("bash make-shop"): cwd = LAB
    for l in src:
        cwd = sh(l, cwd)
        if l == "git switch -c five-percent-off": price(cwd, "0.5")
        if l == "cd ~/bookshop/olivia" and "Put two" in s["try"]["title"]: price(cwd, "0.05")
print("\n## the task"); cwd = LAB
for l in [L["lab"]["run"], "cd ~/discount-lab/olivia", "git branch", test, "python3 -m unittest", "0.05", "python3 -m unittest", 'git commit -am "Use 0.05 for 5 percent"', "git push", "git switch main", "git merge --squash five-percent-off", 'git commit -m "5 percent off (#12)"', "git push",
          'git tag -a v1.4.1 -m "Repair the discount"', "git push origin v1.4.1", "python3 -m unittest", "git log --oneline", "git describe", "python3 prices.py 20"]:
    if l is test: test(cwd)
    elif l == "0.05": price(cwd, l)
    else: cwd = sh(l, cwd)
print("\n## the drill (without gh)"); cwd = LAB
for l in ["bash make-shop.sh ~/drill friday", "cd ~/drill/olivia", "git revert --no-edit HEAD", "git push"]: cwd = sh(l, cwd)
price(cwd, "0.05")
for l in L["drill"]["answer"]["src"].split("\n")[:3]: cwd = sh(l, cwd)
