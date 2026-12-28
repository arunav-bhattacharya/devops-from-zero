#!/bin/bash
# The boxes of the page, each one pasted at once into a real zsh, in a new cluster.
export DOCKER_HOST=${DOCKER_HOST:-$(docker context inspect --format '{{.Endpoints.docker.Host}}')}; PL=$HOME/.docker/cli-plugins; V=p PORT=20789; . "$(dirname "$0")/lib.sh"; exec > "$R/paste.new" 2>&1; trap gone EXIT; mkdir -p $HOME/.docker; [ -d "$PL" ] && ln -s "$PL" $HOME/.docker/cli-plugins; cp -R $ROOT/labs/tabletop $T/lab; cd $T/lab
sed -i.x "s/name: tabletop/name: $C/; s/8078/$PORT/" cluster.yaml guests.py; sed -i.x "s/tabletop-orders/$C-orders/" *.yaml */*.yaml; rm -f *.x */*.x; quick
echo "$(sysctl -n hw.ncpu) cores; Docker: $(docker info --format '{{.NCPU}} processors, {{.MemTotal}} bytes')"; date -u; uptime; docker info >/dev/null || exit 1
python3 "$R/paste.py" "$ROOT" "$T/lab" "$C" "$PORT" && date -u && uptime && grep -v '^\[turn\]' "$R/paste.new" > "$R/paste.log" && rm "$R/paste.new"
