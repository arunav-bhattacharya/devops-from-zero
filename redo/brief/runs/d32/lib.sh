# The helpers of the runs of d32 (from d31). Terraform runs from its official image and talks to the Docker of this computer.
# The names and ports change for the run (dfz-d32-tea-shop-20321 to 20323) and change back in the print.
set -u
LAB="$(cd "$(dirname "$0")/../../../../labs/teashop/cities" && pwd)"
W="${W:?a folder for the work}"; rm -rf "$W"; mkdir -p "$W"; W="$(cd "$W" && pwd -P)"; cd "$W"
there() { for f in "$@"; do sed -e 's/"tea-shop-/"dfz-d32-tea-shop-/' -e 's/810\([0-9]\)/2032\1/g' "$f" > "$f.x" && mv "$f.x" "$f"; done; }
back() { perl -pe "s!\e\[[0-9;]*m!!g" | sed -e 's/dfz-d32-//g' -e 's/2032\([0-9]\)/810\1/g' -e "s#$W#<this folder>#g" -e 's#/Users/[a-z]*#~#g'; }
tf() { docker run --rm -i -v "$PWD":/work -w /work -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }
yes_tf() { echo yes | tf "$@" -no-color; }
show() { echo; echo "\$ $1"; shift; "$@" 2>&1 | back; local c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
ps3() { docker ps --filter name=dfz-d32- --format '{{.ID}}  {{.Names}}' | sort -k2; }
city() { for p in 20321 20322 20323; do docker inspect -f "{{.Name}} {{index .Config.Env 0}}" dfz-d32-tea-shop-$p 2>/dev/null; done; }
short() { grep -E '^(Plan|No changes|Apply|Destroy|Error|Success|Changes)|^  # |forces replacement|^ +[~+-]+ (env|name|external)|CITY=|has moved|^│' | grep -v unchanged; }
clean() { docker ps -aq --filter name=dfz-d32- | xargs docker rm -f >/dev/null 2>&1; }
now() { python3 -c 'import time; print(time.time())'; }
trap clean EXIT
