#!/usr/bin/env bash
# Runs each box of the page (from the lesson file) in its order, with the lab before the last box. W=<folder> bash boxes.sh > boxes.log
# The edits that a box asks for are made here. "yes" goes into each terraform command. Port 20350 stands for 5050, HOME is a folder of its own.
TOP="$(cd "$(dirname "$0")/../../../.." && pwd)"; W="${W:?}"; mkdir -p "$W/home"; W="$(cd "$W" && pwd -P)"
export DOCKER_HOST="$(docker context inspect --format '{{.Endpoints.docker.Host}}')" UV_CACHE_DIR="${UV_CACHE_DIR:-$W/uv}" HOME="$W/home" PORT=20350
[ -x ~/invoices/practice.sh ] && ~/invoices/practice.sh stop; rm -rf ~/invoices; cd "$TOP"
trap '[ -x ~/invoices/practice.sh ] && ~/invoices/practice.sh stop > /dev/null' EXIT
python3 - "$TOP" "$W" <<'P'
import json, pathlib, sys
L = json.loads(pathlib.Path(sys.argv[1], "redo/content/lessons/d35.json").read_text()); out = pathlib.Path(sys.argv[2])
for i, s in enumerate(L["sections"], 1):
    if s.get("try"):
        cmds, cur = [], ""
        for l in s["try"]["code"]["src"].split("\n"):
            cur += l
            if l.endswith("\\"): cur += "\n"; continue
            cmds.append(cur); cur = ""
        for k, c in enumerate(cmds, 1): (out / f"box{i}.{k}").write_text(c)
(out / "drill").write_text(L["drill"]["answer"]["src"] + "\n")
P
back() { perl -pe "s!\e\[[0-9;]*m!!g; s#\Q$W\E/home#~#g; s#\Q$TOP\E#~/devops-from-zero#g; s#(/private)?/Users/\w+#~#g; s/20350/5050/g"; }
SHORT='Refreshing|Reading|Read complete|^ +[+-] |^ +[]}]|^$|^─|known after|unchanged attr|Creating|Creation|^Note|^guarantee|^any changes|^should|^If you|^rerun|^commands|^You may|^selections|^so that|^you run|^Terraform (used|will|has (created|compared))|^plan\.|^and found|^  (Terraform|Only)|^The |Installing|Finding|^ <='
run() { echo; echo "\$ $1"; eval "$1" < <(echo yes) > "$W/out" 2>&1; local c=$?; back < "$W/out" | if [[ "$1" == terraform* ]]; then grep -vE "$SHORT"; else cat; fi; [ $c = 0 ] || echo "[exit $c]"; }
box() { echo; echo "## box $1"; local k=1; while [ -f "$W/box$1.$k" ]; do run "$(cat "$W/box$1.$k")"; k=$((k+1)); done; }
one() { run "$(cat "$W/box$1")"; }
box 1; box 3; box 4; box 5
echo; echo "## box 6"; perl -pi -e 's/(block_public_policy +)= true/$1= false/' main.tf; one 6.1; perl -pi -e 's/(block_public_policy +)= false/$1= true/' main.tf; for k in 2 3 4 5 6 7 8; do one 6.$k; done
box 7
echo; echo "## the lab"; B=teashop-invoices-123456789012; sed "s/teashop-invoices-old/$B/" ../later/everybody.json > ../everybody.json
P="aws s3api put-bucket-policy --bucket $B --policy file://../everybody.json"
run "$P"; run "terraform plan"; cp "$W/drill" policy.tf; run "terraform fmt -check"; run "terraform plan"; run "terraform apply"; run "$P"; run "terraform plan"; eval "terraform plan" 2>&1 < /dev/null | back | sed -n '/bucket_policy.invoices will/,/^Plan/p'; run "terraform apply"; run "terraform plan"
box 8
rm -f "$W"/box* "$W/out" "$W/drill"
