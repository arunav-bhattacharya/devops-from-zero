"""Runs each box of the page (from the lesson file) in its order, then the lab. W=<empty folder> python3 boxes.py > boxes.log
The edits that a box asks for are made here between its commands. Names get dfz-d33- and the port 5433 is 20331. `yes` goes into apply, destroy and init.
Terraform runs with its image, so localhost in PG_CONN_STR becomes host.docker.internal, as the page says."""
import json, os, pathlib, re, subprocess, time
HERE = pathlib.Path(__file__).resolve().parent; TOP = HERE.parents[3]
W = pathlib.Path(os.environ["W"]).resolve(); subprocess.run(["rm", "-rf", W]); (W / "course").mkdir(parents=True); subprocess.run(["cp", "-r", TOP / "labs", W / "course/labs"])
L = json.loads((TOP / "redo/content/lessons/d33.json").read_text()); cwd = W / "course"; VARS = {}
FN = 'terraform() { local i=""; case "$1" in apply|destroy|init) i=yes;; esac; [ -n "${SAY-}" ] && i="$SAY"; { [ -n "${SAY-}" ] && sleep 40; echo "$i"; } | docker run --rm -i -e PG_CONN_STR -v "$PWD":/work -w /work -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }; export -f terraform\n'
def there(t):
    t = re.sub(r"(?<!dfz-d33-)\b(tea-(db-|data-|net|state)|lab-(net|data))", r"dfz-d33-\1", t).replace("5433", "20331").replace("@localhost", "@host.docker.internal")
    return re.sub(r"docker ps(?! --filter)", "docker ps --filter name=dfz-d33-", t)
def back(t): return re.sub(r"\x1b\[[0-9;]*m", "", t).replace("dfz-d33-", "").replace("/private" + str(W), "~").replace(str(W), "~")
def files(d):
    for f in [*d.glob("*.tf"), *d.glob("later/*.tf"), d / "shop.sh"]:
        if f.exists(): f.write_text(there(f.read_text()))
def edit(a, b, f="main.tf"):
    f = cwd / f; t = f.read_text(); a, b = there(a), there(b); assert a in t, a; f.write_text(t.replace(a, b)); print(back(f"   (edit: {a.strip()} -> {b.strip()})"))
KEEP = r"^(Plan|Apply|Destroy|No changes|Terraform has been|Error|database =|Successfully|Note: Obj|\"?dfz)|^  # |restart  |memory  |^    (id|name) |^Do you want to copy|already locked"
def run(c, env=None):
    global cwd
    pre = "".join(f"export {k}='{v}'\n" for k, v in VARS.items())
    r = subprocess.run(["bash", "-c", pre + FN + there(c).replace("~/", str(W) + "/") + '\nc=$?; echo; echo "@@$PWD@@${tom-}@@${zoe-}@@${PG_CONN_STR-}"; exit $c'], cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True, env={**os.environ, **(env or {})})
    out, d, tom, zoe, pg = r.stdout.rsplit("@@", 4); cwd = pathlib.Path(d)
    VARS.update({k: v.strip() for k, v in (("tom", tom), ("zoe", zoe), ("PG_CONN_STR", pg)) if v.strip()})
    o = back(out).rstrip().split("\n"); full = not c.startswith("terraform") or c.startswith("terraform state list")
    print("$ " + c + "\n" + "\n".join(l for l in o if full or re.search(KEEP, l)) + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True)
def cmds(i):
    out, cur = [], ""
    for l in L["sections"][i]["try"]["code"]["src"].split("\n"):
        cur += ("\n" if cur else "") + l
        if l.endswith(("\\", "|")) or cur.count("'") % 2: continue
        out.append(cur); cur = ""
    return out
def box(i): print(f"\n## box {i + 1}: {L['sections'][i]['try']['title']}", flush=True); return cmds(i)
def wait(n):
    for _ in range(60):
        if subprocess.run(["docker", "exec", n, "pg_isready", "-h", "127.0.0.1", "-U", "postgres"], capture_output=True).returncode == 0: return
        time.sleep(1)
CLEAN = "docker ps -aq --filter name=dfz-d33- | xargs docker rm -f; docker volume ls -q --filter name=dfz-d33- | xargs docker volume rm; docker network ls -q --filter name=dfz-d33- | xargs docker network rm"
subprocess.run(CLEAN, shell=True, capture_output=True)
try:
    b = box(0); [run(c) for c in b[:4]]; files(W / "tom/orders-db"); files(W / "zoe/orders-db"); [run(c) for c in b[4:]]
    for i in (1, 2, 3): [run(c) for c in box(i)]
    b = box(4); run(b[0]); edit('"docker_container" "main"', '"docker_container" "db"'); edit("docker_container.main.name", "docker_container.db.name"); [run(c) for c in b[1:7]]
    edit("PUT-THE-ID-HERE", subprocess.run(["docker", "network", "inspect", "-f", "{{.Id}}", "dfz-d33-tea-net"], capture_output=True, text=True).stdout.strip(), "network.tf"); [run(c) for c in b[7:]]
    [run(c) for c in box(5)]
    b = box(6); run(b[0]); wait("dfz-d33-tea-state"); [run(c) for c in b[1:]]
    print("\n(the second terminal: Tom types terraform apply -replace=docker_container.db, and does not answer)", flush=True)
    p = subprocess.Popen(["bash", "-c", f"export PG_CONN_STR='{VARS['PG_CONN_STR']}'; export SAY=no; " + FN + "terraform apply -replace=docker_container.db"], cwd=W / "tom/orders-db", stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True); time.sleep(15)
    run("terraform plan"); o = p.communicate()[0]; print("(Tom: " + " / ".join(l for l in back(o).split("\n") if re.search(r"^Plan|cancelled|Error", l)) + ")"); run("terraform plan")
    b = box(7); edit("memory      = 256", "memory      = 512"); [run(c) for c in b]; run("docker ps -a")
    print("\n## the lab", flush=True); VARS.clear(); run("docker network create lab-net"); run("docker volume create lab-data"); (W / "adopt").mkdir(); cwd = W / "adopt"
    head = 'terraform {\n  required_providers {\n    docker = {\n      source  = "kreuzwerker/docker"\n      version = "~> 4.7"\n    }\n  }\n}\n\nresource "docker_network" "net" {\n  name = "lab-net"\n}\n\nresource "docker_volume" "data" {\n  name = "lab-data"\n}\n'
    (cwd / "main.tf").write_text(there(head)); run("terraform init"); run(L["lab"]["run"])
    nid = subprocess.run(["docker", "network", "inspect", "-f", "{{.Id}}", "dfz-d33-lab-net"], capture_output=True, text=True).stdout.strip()
    (cwd / "import.tf").write_text(there(f'import {{\n  to = docker_network.net\n  id = "{nid}"\n}}\n\nimport {{\n  to = docker_volume.data\n  id = "lab-data"\n}}\n')); run("terraform plan"); run("terraform apply")
    (cwd / "import.tf").unlink(); run("terraform plan"); edit('"docker_volume" "data"', '"docker_volume" "orders"'); (cwd / "moved.tf").write_text("moved {\n  from = docker_volume.data\n  to   = docker_volume.orders\n}\n"); run("terraform plan"); run("terraform destroy")
finally:
    subprocess.run(CLEAN, shell=True, capture_output=True)
