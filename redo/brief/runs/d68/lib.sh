# Shared by the scripts of d68. It copies the lab into a folder of its own, with names dfz-d68-... and ports 20680 to 20687, and writes the names of the lesson into the log.
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$HERE/../../../.." && pwd); W=${W:-$(mktemp -d)}; W=$(cd "$W" && pwd -P)
export DOCKER_CONFIG=${DOCKER_CONFIG:-$HOME/.docker} DOCKER_HOST=${DOCKER_HOST:-$(docker context inspect --format '{{.Endpoints.docker.Host}}')} UV_CACHE_DIR=${UV_CACHE_DIR:-$(uv cache dir)} UV_PYTHON_INSTALL_DIR=$(uv python dir)
export HOME=$W/home KUBECONFIG=$W/kube W; mkdir -p "$HOME" "$W/bin"
REAL=$(command -v docker); SOCK=/var/run/docker.sock
cat > "$W/bin/docker" <<D
#!/bin/bash
# each image of the test gets a label, so that the end of the script finds it
[ "\$1" = build ] && { shift; exec $REAL build --label dfz=d68 "\$@"; }
exec $REAL "\$@"
D
# Terraform runs in a container here. For the reader it is a normal program.
cat > "$W/bin/terraform" <<D
#!/bin/bash
exec $REAL run --rm --name dfz-d68-tf-\$\$ -v "$W:$W" -w "\$PWD" -v $SOCK:$SOCK hashicorp/terraform:1.17.3 "\$@"
D
chmod +x "$W"/bin/*; export PATH=$W/bin:$PATH
names() { sed -E -i '' -e 's/bookshop-final/dfz-d68-book/g' -e 's/(network|NETWORK|name)( = "| |=)final([" ]|$)/\1\2dfz-d68-net\3/g' -e 's/network (inspect|create|rm) final/network \1 dfz-d68-net/g' \
  -e 's/final-/dfz-d68-/g' -e 's/16068/20687/g' -e 's/5068/20680/g' -e 's/8068/20681/g' -e 's/8069/20682/g' -e 's/3068/20683/g' -e 's/3168/20684/g' -e 's/9068/20685/g' -e 's/9069/20686/g' "$@"; }
clean() { sed -E -e 's/dfz-d68-net/final/g' -e 's/dfz-d68-book/bookshop-final/g' -e 's/dfz-d68-/final-/g' -e 's/20687/16068/g' -e 's/20680/5068/g' -e 's/20681/8068/g' -e 's/20682/8069/g' -e 's/20683/3068/g' -e 's/20684/3168/g' -e 's/20685/9068/g' -e 's/20686/9069/g' \
  -e "s#(/private)?$W/home#~#g" -e "s#(/private)?$W#<this folder>#g" -e "s#$ROOT/##g" -e 's/(MacBook|macbook)[^ >]*/computer/g' -e 's#/Users/[a-z]*#~#g'; }
now() { python3 -c 'import time; print(time.time())'; }
since() { python3 -c "import time; print(f'{time.time()-$1:.0f} s')"; }
# say COMMAND: prints it as typed, runs it, prints its output and its exit code when it is not 0
say() { echo "\$ $*" | clean; eval "$*" 2>&1 | clean; local c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
part() { echo; echo "## $*   [$(date +%H:%M:%S)]"; }
lab() { cp -R "$ROOT/labs/bookshop-final" "$W/lab"; find "$W/lab" -type f -not -name '*.pyc' -print0 | while IFS= read -r -d '' f; do names "$f"; done; LAB=$W/lab; P=$HOME/dfz-d68-book
  git config --global user.name Felix; git config --global user.email felix@bookshop.example; git config --global init.defaultBranch main; git config --global pull.rebase true; }
gone() { [ -f "$P/.runner/pid" ] && { kill "$(cat "$P/.runner/pid")"; wait; } 2>/dev/null; bash "$LAB/stop.sh" 2>&1 | clean; $REAL rm -f -v dfz-d68-git dfz-d68-registry dfz-d68-door dfz-d68-grafana dfz-d68-restore >/dev/null 2>&1; $REAL network rm dfz-d68-net >/dev/null 2>&1
  $REAL images -q --filter label=dfz=d68 | sort -u | xargs $REAL rmi -f >/dev/null 2>&1; $REAL image prune -f --filter label=dfz=d68 >/dev/null 2>&1; [ -n "${KEEP:-}" ] || rm -rf "$W"; }
