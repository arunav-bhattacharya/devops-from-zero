"""Runs each box of the page (from the lesson file) in its order, then the script of part 8, the guard and the lab. W=<empty folder> python3 boxes.py > boxes.log
The edits that a box asks for are made here between its commands. The names and ports change as in lib.sh. `yes` goes into apply and destroy."""
import json, os, pathlib, re, subprocess
HERE = pathlib.Path(__file__).resolve().parent; TOP = HERE.parents[3]
W = pathlib.Path(os.environ["W"]).resolve(); subprocess.run(["rm", "-rf", W]); (W / "course").mkdir(parents=True); subprocess.run(["cp", "-r", TOP / "labs", W / "course/labs"])
L = json.loads((TOP / "redo/content/lessons/d32.json").read_text()); cwd = W / "course"
FN = 'terraform() { local i=""; case "$1" in apply|destroy) i=yes;; esac; echo "$i" | docker run --rm -i -v "$PWD":/work -w /work -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }; export -f terraform\n'
def there(t): return re.sub(r"tea-shop-", "dfz-d32-tea-shop-", re.sub(r"\b810(\d)\b", r"2032\1", t)).replace("docker ps", "docker ps --filter name=dfz-d32- --format '{{.ID}}  {{.Names}}'")
def back(t): return re.sub(r"\b2032(\d)\b", r"810\1", re.sub(r"\x1b\[[0-9;]*m", "", t).replace("dfz-d32-", "")).replace("/private" + str(W), "~").replace(str(W), "~")
def files():
    for f in cwd.rglob("*.tf"):
        if ".terraform" not in str(f): t = f.read_text(); f.write_text(t if "dfz-" in t else there(t))
def edit(a, b, f="main.tf"):
    f = cwd / f; t = f.read_text(); a, b = there(a), there(b); assert a in t, a; f.write_text(t.replace(a, b, 1)); print(back(f"   (edit: {a.strip()} -> {b.strip()})"))
def run(c, all=False):
    global cwd
    r = subprocess.run(["bash", "-c", FN + there(c).replace("~/", str(W) + "/") + '\nc=$?; echo "@@$PWD"; exit $c'], cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True)
    out, _, d = r.stdout.rpartition("@@"); cwd = pathlib.Path(d.strip()); o = back(out).rstrip().split("\n")
    keep = o if all or not c.startswith("terraform") or " | " in c or c.startswith(("terraform state", "terraform output")) else [l for l in o if re.search(r"^(Plan|Apply|Destroy|No changes|Terraform has been|- Installing|Success|Error|ports =)|^  # |CITY=|a number|must be over|is required", l)]
    print("$ " + c + "\n" + "\n".join(keep) + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True)
def cmds(i):
    out, cur = [], ""
    for l in L["sections"][i]["try"]["code"]["src"].split("\n"):
        cur += ("\n" if cur else "") + l
        if l.endswith("\\") or cur.count("'") % 2: continue
        out.append(cur); cur = ""
    return out
def head(t): print(f"\n## {t}", flush=True)
def box(i): head(f"box {i + 1}: {L['sections'][i]['try']['title']}"); return cmds(i)
try:
    [run(c) for c in box(0)]
    b = box(1); [run(c) for c in b[:2]]; files(); [run(c) for c in b[2:]]
    [run(c) for c in box(2)]
    head("box 4: " + L["sections"][3]["try"]["title"])
    for l in L["sections"][3]["try"]["code"]["src"].split("\n")[1:-1]:
        r = subprocess.run(["docker", "run", "--rm", "-i", "-v", f"{cwd}:/work", "-w", "/work", "hashicorp/terraform:1.17.3", "console"], input=there(l[2:]) + "\n", capture_output=True, text=True); print(l + "\n" + back(r.stdout + r.stderr).strip())
    for i in (4, 5): [run(c) for c in box(i)]
    b = box(6); [run(c) for c in b[:6]]; edit("    berlin = 8101\n", ""); [run(c) for c in b[6:]]
    head("the text of part 2"); run("terraform state show 'docker_container.shop[\"oslo\"]' | head -3")
    head("the script of part 8, with Oslo out"); s = next(x for x in re.findall(r"```bash check-plan.sh\n(.*?)```", L["sections"][7]["body"], re.S)); (cwd / "check-plan.sh").write_text(s); keep = (cwd / "main.tf").read_text(); edit("    oslo   = 8102\n", "")
    run("bash check-plan.sh | tail -2"); run("bash check-plan.sh > /dev/null; echo exit code $?"); (cwd / "main.tf").write_text(keep); run("bash check-plan.sh | tail -12")
    [run(c) for c in box(7)]
    head("the lab"); cwd = W / "course"; run("cp -r labs/teashop/cities ~/cities-four"); run("cd ~/cities-four"); files(); named = (cwd / "named/main.tf").read_text(); moved = (cwd / "named/moved.tf").read_text(); run("rm -r named"); run("terraform init"); edit('"rome"]', '"rome", "madrid"]')
    run(L["lab"]["run"]); run("docker ps")
    (cwd / "main.tf").write_text(named); edit("    rome   = 8103\n", "    rome   = 8103\n    madrid = 8104\n"); (cwd / "moved.tf").write_text(moved + '\nmoved {\n  from = docker_container.shop[3]\n  to   = docker_container.shop["madrid"]\n}\n')
    run("terraform plan"); run("terraform apply"); edit("    oslo   = 8102\n", ""); run("terraform apply"); run("docker ps"); run("terraform destroy"); run("docker ps -a")
finally:
    subprocess.run("docker ps -aq --filter name=dfz-d32- | xargs docker rm -f", shell=True, capture_output=True)
