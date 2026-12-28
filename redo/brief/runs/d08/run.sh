# All runs of this lesson: bash run.sh FOLDER (an empty temporary folder). It writes film.log, start.log and more.log beside this file.
set -e; D=$(cd "$(dirname "$0")" && pwd); LAB="$D/../../../../labs/git-photos/make-shop.sh"; export HOME="$1/home"; mkdir -p "$HOME"
printf "[init]\n\tdefaultBranch = main\n" > "$HOME/.gitconfig"
for f in film start more; do rm -rf "${HOME:?}"/{test,second}; bash "$LAB" > /dev/null; bash "$LAB" start > /dev/null; python3 "$D/inzsh.py" "$HOME" '~' < "$D/$f.cmds" > "$D/$f.log"; done
rm -rf "${HOME:?}"/{test,second,practice}; python3 "$D/boxes.py" "$HOME" > "$D/boxes.log"
