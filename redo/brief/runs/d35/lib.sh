# The helpers of the runs of d35. W=a folder for the work. No AWS account and no call to AWS: moto answers on 127.0.0.1:20350 (5050 in the lesson).
# HOME is a folder of its own, so nothing reads or writes the real ~/.aws.
set -u
LAB="$(cd "$(dirname "$0")/../../../../labs/teashop/invoices" && pwd)"
W="${W:?a folder for the work}"; mkdir -p "$W/home"; W="$(cd "$W" && pwd -P)"
export DOCKER_HOST="$(docker context inspect --format '{{.Endpoints.docker.Host}}')"
export UV_CACHE_DIR="${UV_CACHE_DIR:-$W/uv}" HOME="$W/home" PORT=20350
back() { perl -pe "s!\e\[[0-9;]*m!!g; s#\Q$W\E/invoices#~/invoices#g; s#(/private)?/Users/\w+#~#g; s/20350/5050/g; s/192\.168\.65\.254/127.0.0.1/g"; }
show() { echo; echo "\$ $1"; eval "$1" 2>&1 | back; local c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
at() { cd "$W/invoices/$1"; echo; echo "## $2   (folder invoices/$1)"; }
fresh() { [ -x "$W/invoices/practice.sh" ] && (cd "$W/invoices" && ./practice.sh stop); rm -rf "$W/invoices"; cp -R "$LAB" "$W/invoices"; cd "$W/invoices"; ./practice.sh || exit 1; source practice/env; export TF_CLI_ARGS="-no-color"; }
finish() { (cd "$W/invoices" && ./practice.sh stop); }
trap finish EXIT
OLD=BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false
B=teashop-invoices-123456789012
