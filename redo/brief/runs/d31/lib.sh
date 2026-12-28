# The helpers of the runs of d31. Terraform runs from its official image and talks to the Docker of this computer.
# The name and the ports change for the run (dfz-d31-tea-shop, 20310, 20311) and change back in the print.
set -u
LAB="$(cd "$(dirname "$0")/../../../../labs/teashop" && pwd)"
W="${W:?a folder for the work}"; rm -rf "$W"; mkdir -p "$W"; W="$(cd "$W" && pwd -P)"; cd "$W"
there() { sed -e 's/"tea-shop"/"dfz-d31-tea-shop"/' -e 's/= 8090/= 20310/' -e 's/= 8091/= 20311/' "$1" > "$1.x" && mv "$1.x" "$1"; }
back() { sed -e 's/dfz-d31-//g' -e 's/20310/8090/g' -e 's/20311/8091/g' -e "s#$W#<this folder>#g" -e 's#/Users/[a-z]*#~#g'; }
tf() { docker run --rm -i -v "$PWD":/work -w /work -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }
show() { echo; echo "\$ $1"; shift; "$@" 2>&1 | back; local c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
clean() { docker rm -f dfz-d31-tea-shop dfz-d31-by-hand >/dev/null 2>&1; }
now() { python3 -c 'import time; print(time.time())'; }
trap clean EXIT
