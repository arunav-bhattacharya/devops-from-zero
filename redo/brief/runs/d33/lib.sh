# The helpers of the runs of d33 (from d32). Terraform runs from its official image and talks to the Docker of this computer.
# Two folders, tom/ and zoe/, stand for two laptops. Names get dfz-d33- for the run and lose it in the print.
# random_pet makes other names in each run. The print shows the first one as calm-owl and the second one as brave-fox.
set -u
LAB="$(cd "$(dirname "$0")/../../../../labs/teashop/orders-db" && pwd)"
W="${W:?a folder for the work}"; rm -rf "$W"; mkdir -p "$W"; W="$(cd "$W" && pwd -P)"
PET1=none-1; PET2=none-2; P=dfz-d33-
there() { for f in "$@"; do sed -E -e 's/(dfz-d33-)?tea-(db-|data-|net|state|server)/dfz-d33-tea-\2/g' "$f" > "$f.x" && cat "$f.x" > "$f" && rm "$f.x"; done; }
copy() { mkdir -p "$W/$1"; cp -R "$LAB" "$W/$1/orders-db"; cd "$W/$1/orders-db"; there *.tf later/*.tf shop.sh shop.env; }
at() { cd "$W/$1/orders-db"; echo; echo "## $2"; }
back() { perl -pe "s!\e\[[0-9;]*m!!g" | sed -e "s/$P//g" -e "s/$PET1/calm-owl/g" -e "s/$PET2/brave-fox/g" -e "s#$W#<work>#g" -e 's#/Users/[a-z]*#~#g'; }
NET=${P}tea-net
CONN="postgres://${P}tea-server/state?sslmode=disable"
tf() { docker run --rm -i --network $NET -e PG_CONN_STR="${PG_CONN_STR-}" -e PGUSER=postgres -e PGPASSWORD=practice-only -v "$PWD":/work -w /work -v /var/run/docker.sock:/var/run/docker.sock --hostname "$(basename "$(dirname "$PWD")")-laptop" hashicorp/terraform:1.17.3 "$@"; }
yes_tf() { echo yes | tf "$@" -no-color; }
show() { echo; echo "\$ $1"; shift; "$@" 2>&1 | back; local c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
dbs() { docker ps --filter name=${P}tea-db --format '{{.ID}}  {{.Names}}' | sort -k2; }
q() { docker exec "$1" psql -U postgres -c "$2"; }
ready() { for i in $(seq 60); do docker exec "$1" pg_isready -h 127.0.0.1 -U postgres >/dev/null 2>&1 && return; sleep 1; done; echo "not ready: $1"; }
short() { grep -E '^(Plan|No changes|Apply|Destroy|Error|Success|Changes|Outputs|database)|^  # |forces replacement|has moved|Import|^│|Refreshing|Creation complete|^ +~ '; }
clean() { docker ps -aq --filter name=$P | xargs docker rm -f >/dev/null 2>&1; docker volume ls -q --filter name=$P | xargs docker volume rm >/dev/null 2>&1; docker network ls -q --filter name=$P | xargs docker network rm >/dev/null 2>&1; }
trap clean EXIT; clean
