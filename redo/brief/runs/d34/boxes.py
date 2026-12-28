"""Runs each box of the page (from the lesson file) in its order, then the lab. W=<empty folder> python3 boxes.py > boxes.log
The edits that a box asks for are made here between its commands. Names get dfz-d34-, the ports 8201 to 8203 are 20341 to 20343. `yes` goes into apply and destroy."""
import json, os, pathlib, re, subprocess
HERE = pathlib.Path(__file__).resolve().parent; TOP = HERE.parents[3]
W = pathlib.Path(os.environ["W"]).resolve(); subprocess.run(["rm", "-rf", W]); (W / "course").mkdir(parents=True); (W / "cache").mkdir(); subprocess.run(["cp", "-r", TOP / "labs", W / "course/labs"])
L = json.loads((TOP / "redo/content/lessons/d34.json").read_text()); cwd = W / "course"; H = W / "mailer"
FN = f'terraform() {{ echo yes | docker run --rm -i -e TF_PLUGIN_CACHE_DIR="{W}/cache" -v "{W}":"{W}" -w "$PWD" -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }}\n'
def there(t):
    t = re.sub(r"(?<![\w/-])(mailer-(?=\$|test|prod|staging)|db-(?=\$|test|prod|staging)|tea-mail)", r"dfz-d34-\1", t)
    for i in (1, 2, 3): t = t.replace(f"820{i}", f"2034{i}")
    return re.sub(r"docker ps(?! --filter)", "docker ps --filter name=dfz-d34-", t)
def back(t):
    for i in (1, 2, 3): t = t.replace(f"2034{i}", f"820{i}")
    return re.sub(r"\x1b\[[0-9;]*m", "", t).replace("dfz-d34-", "").replace("/private" + str(W), "~").replace(str(W), "~")
def edit(f, a, b):
    f = H / f; t = f.read_text(); a, b = there(a), there(b); assert a in t, a; f.write_text(t.replace(a, b)); print(back(f"   (edit in {f.name}: {a.strip()} -> {b.strip()})"), flush=True)
KEEP = r"^(Plan|Apply|Destroy comp|No changes|Terraform has been|Error|address =|Success|Failure|- mailer|Production must|Staging must|The env)|^  # |DB_HOST|SHOP_ENV|  name  .*mailer|restart  |^  run |external"
def run(c):
    global cwd
    r = subprocess.run(["bash", "-c", FN + there(c).replace("~/", str(W) + "/") + '\nc=$?; echo; echo "@@$PWD"; exit $c'], cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True)
    out, d = r.stdout.rsplit("@@", 1); cwd = pathlib.Path(d.strip()); full = "terraform" not in c or "|" in c
    print("$ " + c + "\n" + "\n".join(l for l in back(out).rstrip().split("\n") if full or re.search(KEEP, l)) + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True)
def box(i): print(f"\n## box {i + 1}: {L['sections'][i]['try']['title']}", flush=True); return L["sections"][i]["try"]["code"]["src"].split("\n")
CLEAN = "docker ps -aq --filter name=dfz-d34- | xargs docker rm -f -v; docker network ls -q --filter name=dfz-d34- | xargs docker network rm"
subprocess.run(CLEAN, shell=True, capture_output=True)
try:
    b = box(0); run(b[0])
    for f in [H / "databases.sh", *H.rglob("*.tf"), *H.rglob("*.hcl")]: f.write_text(there(f.read_text()))
    [run(c) for c in b[1:]]
    for i in (1, 2, 3, 4): [run(c) for c in box(i)]
    b = box(5); [run(c) for c in b[:2]]; M = "modules/mailer/main.tf"
    edit(M, "DB_HOST=db-${var.env}", "DB_HOST=db-test"); run(b[2]); edit(M, '"DB_HOST=db-test"', '"DB_HOST=db-${var.env}"'); run(b[3])
    b = box(6); edit(M, "unless-stopped", "always"); [run(c) for c in b]
    [run(c) for c in box(7)]
    print("\n## the lab", flush=True); run("cd ~/mailer/modules/mailer"); T = H / "modules/mailer/tests/mailer.tftest.hcl"
    T.write_text(T.read_text() + there('\nrun "staging_reads_the_staging_database" {\n  variables {\n    env  = "staging"\n    port = 8203\n  }\n\n  assert {\n    condition = docker_container.mail.env == toset([\n      "SHOP_ENV=staging",\n      "DB_HOST=db-staging",\n    ])\n    error_message = "Staging must read db-staging."\n  }\n}\n'))
    run(L["lab"]["run"]); edit("modules/mailer/variables.tf", '["test", "prod"]', '["test", "staging", "prod"]'); edit("modules/mailer/variables.tf", "must be test or prod.", "must be test, staging or prod."); run(L["lab"]["run"])
    (H / "envs/staging").mkdir(); (H / "envs/staging/main.tf").write_text((H / "envs/prod/main.tf").read_text().replace('"prod"', '"staging"').replace("20342", "20343")); run("cd ~/mailer/envs/staging"); run("terraform init"); run("terraform plan")
    print("\n## the drill", flush=True); run("cd ~/mailer/modules/mailer"); T.write_text('mock_provider "docker" {}\n\n' + there(L["drill"]["answer"]["src"].split("\n\nrun ")[1].join(["run ", "\n"]))); run("terraform test")
finally:
    subprocess.run(CLEAN, shell=True, capture_output=True)
