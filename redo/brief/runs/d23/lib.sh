# Shared parts of the runs of d23. No settings of the computer, fixed dates, the names of the story.
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1 GIT_EDITOR=true LC_ALL=C PYTHONDONTWRITEBYTECODE=1
SHOP="$(cd "$(dirname "$0")/../../../.." && pwd)/labs/discount/make-shop.sh"
W="${1:?give a work folder that does not exist}"
mkdir "$W"; W="$(cd "$W" && pwd -P)"
clean() { sed -e "s#$W/##g" -e "s#$W#.#g" -e 's/ in 0\.[0-9]*s/ in 0.000s/'; }
at() { export GIT_AUTHOR_DATE="$1" GIT_COMMITTER_DATE="$1"; }       # the time of the next commits
part() { printf '\n## %s\n' "$*"; }
run() { printf '$ %s\n' "$*"; local c=0; eval "$*" 2>&1 | clean || true; c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit code $c]"; }
set_discount() { sed -i.bak "s/^DISCOUNT = .*/DISCOUNT = $1/" prices.py && rm prices.py.bak; echo "# in the editor: DISCOUNT = $1"; }
