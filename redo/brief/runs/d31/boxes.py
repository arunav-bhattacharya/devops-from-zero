"""Runs each box of the page (from the lesson file) in its order, then the lab. W=<empty folder> python3 boxes.py > boxes.log
The edits that a box asks for are made here between its commands. The names and ports change as in lib.sh. `yes` goes into apply and destroy."""
import json, os, pathlib, re, subprocess
HERE = pathlib.Path(__file__).resolve().parent; TOP = HERE.parents[3]
W = pathlib.Path(os.environ["W"]).resolve(); subprocess.run(["rm", "-rf", W]); (W / "course").mkdir(parents=True); subprocess.run(["cp", "-r", TOP / "labs", W / "course/labs"])
L = json.loads((TOP / "redo/content/lessons/d31.json").read_text()); cwd = W / "course"
FN = 'terraform() { local i=""; case "$1" in apply|destroy) i=yes;; esac; echo "$i" | docker run --rm -i -v "$PWD":/work -w /work -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }\n'
def there(t): return re.sub(r"(?<![\w-])tea-shop(?!-office)(?=[\s\"';]|$)", "dfz-d31-tea-shop", t).replace("8090", "20310").replace("8091", "20311")
def back(t): return re.sub(r"\x1b\[[0-9;]*m", "", t).replace("dfz-d31-", "").replace("20310", "8090").replace("20311", "8091").replace("/private" + str(W), "~").replace(str(W), "~")
def edit(*pairs):
    f = cwd / "main.tf"; t = f.read_text()
    for a, b in pairs:
        a, b = there(a), there(b); assert a in t, a; t = t.replace(a, b); print(back(f"   (edit: {a.strip()} -> {b.strip()})"))
    f.write_text(t)
def run(c):
    global cwd
    r = subprocess.run(["bash", "-c", FN + there(c).replace("~/", str(W) + "/") + '\nc=$?; echo "@@$PWD"; exit $c'], cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True)
    out, _, d = r.stdout.rpartition("@@"); cwd = pathlib.Path(d.strip())
    if c.startswith("terraform fmt") or c.startswith("terraform state"): pass
    o = back(out).rstrip().split("\n"); keep = [l for l in o if len(o) < 14 or re.search(r"^(Plan|Apply|Destroy|No changes|Terraform has been|Terraform has created|- Installing|Success|Error)|^  # |forces replacement|^ +~ (restart|memory|external|name)|on main.tf|expected here", l)]
    print("$ " + c + "\n" + "\n".join(keep) + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True)
def lines(i): return L["sections"][i]["try"]["code"]["src"].split("\n")
def head(i): print(f"\n## box {i + 1}: {L['sections'][i]['try']['title']}", flush=True)
try:
    head(0); [run(c) for c in lines(0)]
    head(1); [run(c) for c in lines(1)]
    f = cwd / "main.tf"; f.write_text(there(f.read_text()))
    head(2); b = lines(2); [run(c) for c in b[:3]]; edit(("external =", "extern ="))
    run("terraform validate"); edit(("extern =", "external =")); run(b[3])
    head(3); [run(c) for c in lines(3)]
    head(4); [run(c) for c in lines(4)]
    print("\n## the text of part 5"); run("terraform state list"); run("docker ps --filter name=tea-shop --format '{{.ID}} {{.Names}}'"); run("grep '\"hostname\"' terraform.tfstate")
    head(5); b = lines(5); edit(("image_id\n", "image_id\n  restart = \"unless-stopped\"\n")); [run(c) for c in b[:2]]; edit(("external = 8090", "external = 8091")); [run(c) for c in b[2:]]
    head(6); [run(c) for c in lines(6)]
    head(7); [run(c) for c in lines(7)]
    print("\n## the lab"); cwd = W / "teashop"; run(L["lab"]["run"]); ok = (cwd / "main.tf").read_text()
    for a, b in ((("image_id\n", "image_id\n  memory = 128\n"),), (("is open", "is open again"),), (('"tea-shop"', '"tea-shop-2"'),)) and [(("image_id\n", "image_id\n  memory = 128\n"), 0), (("is open", "is open again"), 0)]:
        edit(a); run("terraform plan"); (cwd / "main.tf").write_text(ok)
    f = cwd / "main.tf"; f.write_text(ok.replace("dfz-d31-tea-shop", "dfz-d31-tea-shop-2")); print("   (edit: name -> tea-shop-2)"); run("terraform plan")
    f.write_text(ok[:ok.index('resource "docker_container"')]); print("   (edit: no docker_container block)"); run("terraform plan")
    f.write_text(ok); run("terraform plan"); edit(("is open", "is open until 8")); run("terraform apply"); run("curl -sS localhost:8091")
    f.write_text(f.read_text().replace("nginx.image_id\n", "nginx.image_id\n  memory = 128\n", 1)); print("   (more: memory = 128 applied)"); run("terraform apply")
    run("terraform destroy"); run("docker ps -a --filter name=tea-shop")
finally:
    subprocess.run("docker rm -f dfz-d31-tea-shop", shell=True, capture_output=True)
