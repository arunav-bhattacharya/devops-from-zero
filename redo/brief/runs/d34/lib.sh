# The helpers of the runs of d34 (from d33). Terraform runs from its official image and talks to the Docker of this computer.
# Names get dfz-d34- for the run and lose it in the print. The ports 8201 and 8202 are 20341 and 20342.
set -u
LAB="$(cd "$(dirname "$0")/../../../../labs/teashop/mailer" && pwd)"
W="${W:?a folder for the work}"; rm -rf "$W"; mkdir -p "$W/cache"; W="$(cd "$W" && pwd -P)"
P=dfz-d34-
there() { for f in "$@"; do [ -f "$f" ] || continue; perl -pi -e 's/(?<![\w-])(mailer-(?=\$|test|prod)|db-(?=\$|test|prod)|tea-mail)/dfz-d34-$1/g; s/8201/20341/g; s/8202/20342/g' "$f"; done; }
copy() { rm -rf "$W/mailer"; cp -R "$LAB" "$W/mailer"; cd "$W/mailer"; there databases.sh envs/*/*.tf done/envs/*/*.tf done/modules/mailer/*.tf done/modules/mailer/tests/*.hcl; }
at() { cd "$W/mailer/$1"; echo; echo "## $2   (folder mailer/$1)"; }
back() { perl -pe "s!\e\[[0-9;]*m!!g; s/$P//g; s/20341/8201/g; s/20342/8202/g; s#\Q$W\E#~#g; s#/Users/[a-z]*#~#g"; }
tf() { docker run --rm -i -e TF_PLUGIN_CACHE_DIR="$W/cache" -v "$W":"$W" -w "$PWD" -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }
yes_tf() { echo yes | tf "$@" -no-color; }
nodocker() { docker run --rm --network none -i -e TF_PLUGIN_CACHE_DIR="$W/cache" -v "$W":"$W" -w "$PWD" hashicorp/terraform:1.17.3 "$@"; }
show() { echo; echo "\$ $1"; shift; "$@" 2>&1 | back; local c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
mail() { curl -sS --retry 5 --retry-connrefused --retry-delay 1 --retry-all-errors "localhost:$1/mail/1250/frank@example.com"; }
mailers() { docker ps --filter name=${P}mailer --format '{{.ID}}  {{.Names}}' | sort -k2; }
clean() { docker ps -aq --filter name=$P | xargs docker rm -f -v >/dev/null 2>&1; docker network ls -q --filter name=$P | xargs docker network rm >/dev/null 2>&1; }
trap clean EXIT; clean
