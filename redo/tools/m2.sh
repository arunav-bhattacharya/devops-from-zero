#!/bin/bash
# m2.sh LESSON COMMAND: runs a check of one lesson on the second Mac ("ssh mac2", 18 cores), so this one stays free for Docker and the helpers.
#   m2.sh d19 ready scenes        the gate (redo/tools/ready.py)
#   m2.sh d19 cv slides 1,13      each command of the film engine that makes pictures (look, slides, check, empty, scan, signs, motion, panel, read, people, text)
#   m2.sh d43 lab redo/brief/runs/d43/oom.sh      a script with Docker or kind (Colima there: 10 processors, 20 GB memory, 100 GB disk; helm, istioctl, linkerd, argocd, trivy, syft, cosign are there too)
#   m2.sh d43 run python3 redo/tools/runbox.py d43 labs/bookshop-shop --page --names ...      each other command, from the project folder. After lab and run, the new files of redo/brief/runs/<lesson> come back
#   m2.sh d19 page                the full page, wide and phone. Also: figures, stage (the lesson diagram)
# It copies the lesson and the shared files there, runs the command, and brings back only what this run made: the pictures of build/story/<lesson>, the pictures of a page (their folder is printed),
# parts-cues.js, parts-lines.js and STORYBOARD.md. It never brings back a script or a scene, so your work here is safe. If the second Mac does not answer, the command runs here.
# Not there: the voice of d38. An image that you build stays in the Docker of that Mac: name and remove it as here. The address of the second Mac stands only in ~/.ssh/config.
cd "$(dirname "$0")/../.." || exit 2; L=$PWD; id=${1:-}; what=${2:-}; shift 2 2>/dev/null || { sed -n '2,10p' "$0"; exit 2; }
[[ $id =~ ^d[0-9][0-9]$ ]] || { echo "the first word is a lesson, for example d19"; exit 2; }
# both Macs share the checks: four at a time there (the other project also uses that Mac), four here. Labs run there, five at a time (its 10 processors are full with that); a lab with no cluster can also get one of two places here
# If the second Mac does not answer, all runs here in a smaller number, and after ten minutes somebody looks if it is back
OFF=/tmp/dfz-m2-off; away() { [ -f $OFF ] && [ $(( $(date +%s) - $(stat -f %m $OFF) )) -lt 600 ]; }
if [ -z "${DFZ_PLACE:-}" ] && ! away; then
  for n in 1 2 3; do ssh -o BatchMode=yes -o ConnectTimeout=6 -o ControlMaster=auto -o "ControlPath=/tmp/dfz-m2-look-%C" -o ControlPersist=120 mac2 true 2>/dev/null && { rm -f $OFF; n=ok; break; }; sleep 2; done; [ $n = ok ] || touch $OFF
fi
if [ -z "${DFZ_PLACE:-}" ] && away; then
  P=here:4; [[ $what = lab || $what = run ]] && P=labhere:3; echo "[the second Mac is away, so this runs here ($P)]" >&2
  exec python3 redo/tools/turn.py $P 0 -- "$L/redo/tools/m2.sh" "$id" "$what" "$@"
fi
[ -z "${DFZ_PLACE:-}" ] && { P=m2:${M2_PLACES:-4},here:2; [[ $what = lab || $what = run ]] && { P=lab:5; grep -qsE "\bkind (create|load|delete|get|export|build)\b|istioctl|linkerd|kubectl" "${1:-/dev/null}" redo/brief/runs/$id/*.{sh,py,cmds} || [[ "$*" = *kind* ]] || P=lab:5,labhere:2; }; exec python3 redo/tools/turn.py $P 0 -- "$L/redo/tools/m2.sh" "$id" "$what" "$@"; }
back_runs=; ARGS=("$@")
# the diagram: some hundred lines say that a word on an object is small on a phone. The approved diagram has them too, and they hide the real faults
tidy() { if [ "$what" = stage ]; then awk '/SMALL/ {n++; next} {print} END {if (n) print n " small words on objects (normal)"}'; else cat; fi; }
case $what in
  lab) C=(perl -e "alarm 2700; exec @ARGV" bash "$@"); back_runs=1;;      # 45 minutes at most: a script that hangs gives its place back
  run) C=("$@"); back_runs=1;;
  ready) C=(python3 redo/tools/ready.py "$id" "$@");;
  cv) C=(python3 build/engine/engine/cv.py "videos/story/$id" "$@");;
  page) C=(node redo/tools/onepage.cjs "$id" @T/page);;
  figures) C=(node redo/site/figshot.cjs "$id" @T/figures);;
  stage) C=(node redo/site/stageshot.cjs "$id" @T/stage);;
  *) echo "not known: $what"; exit 2;;
esac
# the pictures of a check stay for three hours, then the next check removes them (one day left 3,222 folders and 11 GB)
G=$(getconf DARWIN_USER_TEMP_DIR 2>/dev/null); [ -d "$G" ] && find "$G" -maxdepth 1 -name 'dfz-*' -user "$(id -un)" -mmin +180 -exec rm -r {} + 2>/dev/null
T=$(mktemp -d "${TMPDIR:-/tmp}/dfz-m2-$id-XXXX"); N=$(basename "$T"); [ -d "$T" ] && [ -n "$N" ] || exit 2; H=mac2; D=dfz-mirror/devops-from-zero
SSH=(ssh -o BatchMode=yes -o ConnectTimeout=8 -o ControlMaster=auto -o "ControlPath=/tmp/dfz-m2-$id-%C" -o ControlPersist=300)
here() { [[ $what = lab || $what = run ]] && { echo "[$1: the lab did not end, and it does not start on this Mac. Look at the second Mac for a rest of it (docker ps), then start it again]" >&2; exit 3; }; echo "[$1, so this runs here]" >&2; export NODE_PATH=~/.cache/explainer-video/node_modules; "${C[@]//@T/$T}"; exit $?; }
[[ $DFZ_PLACE = here || $DFZ_PLACE = labhere ]] && { export TMPDIR="$T" DOCKER_CONFIG="${DOCKER_CONFIG:-$HOME/.docker}" DOCKER_HOST="${DOCKER_HOST:-$(docker context inspect --format "{{.Endpoints.docker.Host}}" 2>/dev/null)}"; export NODE_PATH=~/.cache/explainer-video/node_modules; "${C[@]//@T/$T}" 2>&1 | tidy; c=${PIPESTATUS[0]}; [ -d "$T/$what" ] && echo "pictures: $T/$what"; exit $c; }
# many helpers at one moment: ssh refuses some of them, so try again
for n in 1 2 3 4 5 no; do [ $n = no ] && { touch $OFF; DFZ_PLACE= exec "$L/redo/tools/m2.sh" "$id" "$what" "${ARGS[@]}"; }; "${SSH[@]}" $H "mkdir -p $D/build/engine $D/build/story/$id $D/redo/{site,tools,content/lessons,content/stage,brief/gen,brief/runs} $D/videos/story/$id $D/docs/stories/notes $D/labs dfz-mirror/tmp/$N && ln -sfn ../labs $D/redo/labs" 2>/dev/null && break; sleep $((RANDOM % 3 + 1)); done
up() { rsync -az --exclude __pycache__ --exclude .DS_Store --exclude node_modules --exclude .terraform -e "${SSH[*]}" "$@"; local c=$?; [ $c = 24 ] && return 0; return $c; }      # 24: a file went away while it was copied, because a helper works there
one() { if [ -d "$1" ]; then up --delete "$1/" "$H:$D/$1/"; elif [ -e "$1" ]; then up "$1" "$H:$D/$1"; fi; }
shared() { for p in build/engine redo/site redo/tools labs; do one $p || return 1; done; up videos/story/*.js videos/story/cv.json "$H:$D/videos/story/" && up redo/content/*.json "$H:$D/redo/content/" && up redo/brief/gen/people.py "$H:$D/redo/brief/gen/"; }
own() { if [ -d "redo/brief/runs/$id" ]; then up -u "redo/brief/runs/$id/" "$H:$D/redo/brief/runs/$id/" || return 1; fi      # no --delete, and -u: a lab can write its log there right now
  for p in "videos/story/$id" "redo/content/lessons/$id.json" "redo/content/stage/$id.stage.json" "docs/stories/notes/$id.md" redo/brief/gen/$id*.py; do one "$p" || return 1; done; }
# the shared files: one copy at a time, because --delete of one copy removes the half-written file of another one
export H D id; export -f up one shared; export SSHS="${SSH[*]}"
{ python3 redo/tools/turn.py m2copy 1 -- bash -c 'SSH=($SSHS); shared' && own; } || here "the copy to the second Mac stopped"
Q=$(printf '%q ' "${C[@]}"); Q=${Q//@T/\$TMPDIR}
"${SSH[@]}" $H "cd $D && touch ../tmp/$N/.start && export PATH=\$HOME/dfz-mirror/bin:/opt/homebrew/bin:\$PATH DOCKER_CONFIG=\$HOME/dfz-mirror/docker DOCKER_HOST=unix://\$HOME/.colima/default/docker.sock TMPDIR=\$HOME/dfz-mirror/tmp/$N CV_EYES=12 NODE_PATH=\$HOME/.cache/explainer-video/node_modules && nice -n 10 caffeinate -is $Q" 2>&1 | sed -E "s#/Users/[a-z]+/dfz-mirror/tmp/$N#$T#g; s#/Users/[a-z]+/$D#$L#g" | tidy; c=${PIPESTATUS[0]}
[ "$c" = 255 ] && here "the line to the second Mac broke"
back() { "${SSH[@]}" $H "cd $1 && find . -type f -newer \$HOME/dfz-mirror/tmp/$N/.start $2 | tar cf - -T -" | tar xf - -C "$3"; }
[ -n "$back_runs" ] && { mkdir -p "redo/brief/runs/$id"; back "$D/redo/brief/runs/$id" "-not -name '*.pyc'" "redo/brief/runs/$id"; }
mkdir -p "build/story/$id"; back "$D/build/story/$id" "-not -name '*.html' -not -path './voice/*'" "build/story/$id"; back "$D/videos/story/$id" "\\( -name parts-cues.js -o -name parts-lines.js -o -name STORYBOARD.md \\)" "videos/story/$id"; back "dfz-mirror/tmp/$N" "-name '*.png' -o -newer \$HOME/dfz-mirror/tmp/$N/.start -name '*.jpg'" "$T"
"${SSH[@]}" $H "rm -rf dfz-mirror/tmp/$N"; exit "$c"
