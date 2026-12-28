# lib.sh: a copy of the lab with the names and ports of d77. Use: . lib.sh NAME ; it stands in the copy, and it removes all at the end
R=$(cd "$(dirname "$0")" && pwd); P=dfz-d77-$1-$$; T=$(mktemp -d "${TMPDIR:-/tmp}/dfz-d77-XXXX"); cp -R "$R/../../../../labs/ticketline-load" "$T/lab"; cd "$T/lab" || exit 2
sed -i.x -e "s/^name: ticketline-load/name: $P/; s/ticketline-load:1.0/$P:1.0/; s/\"8000:8000\"/\"$2:8000\"/; s/build: \./build: {context: ., labels: {dfz: d77}}/" compose.yaml; rm -f compose.yaml.x
trap 'cd "$T/lab"; docker compose --profile load down -v --remove-orphans >/dev/null 2>&1; docker image rm -f $P:1.0 >/dev/null 2>&1; docker image prune -f --filter label=dfz=d77 >/dev/null; rm -rf "$T"' EXIT
S=localhost:$2
k6() { docker compose run --rm -T k6 "$@" 2>&1 | sed "s/$P/ticketline-load/g"; return ${PIPESTATUS[0]}; }
up() { env "$@" docker compose up -d --build --wait db hall shop >/dev/null 2>&1; }
