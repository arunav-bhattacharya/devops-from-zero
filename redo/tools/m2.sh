#!/bin/bash
# m2.sh LESSON COMMAND: runs a check of one lesson on the second Mac ("ssh mac2", 18 cores), so this one stays free for Docker and the helpers.
#   m2.sh d19 ready scenes        the gate (redo/tools/ready.py)
#   m2.sh d19 cv slides 1,13      each command of the film engine that makes pictures (look, slides, check, empty, scan, signs, motion, panel, read, people, text)
#   m2.sh d19 page                the full page, wide and phone. Also: figures, stage (the lesson diagram)
# It copies the lesson and the shared files there, runs the command, and brings back only what this run made: the pictures of build/story/<lesson>, the pictures of a page (their folder is printed),
# parts-cues.js, parts-lines.js and STORYBOARD.md. It never brings back a script or a scene, so your work here is safe. If the second Mac does not answer, the command runs here.
# Not there: Docker (labs and runbox.py run here), and the voice of d38. The address of the second Mac stands only in ~/.ssh/config.
cd "$(dirname "$0")/../.." || exit 2; L=$PWD; id=${1:-}; what=${2:-}; shift 2 2>/dev/null || { sed -n '2,8p' "$0"; exit 2; }
[[ $id =~ ^d[0-9][0-9]$ ]] || { echo "the first word is a lesson, for example d19"; exit 2; }
case $what in
  ready) C=(python3 redo/tools/ready.py "$id" "$@");;
  cv) C=(python3 build/engine/engine/cv.py "videos/story/$id" "$@");;
  page) C=(node redo/tools/onepage.cjs "$id" @T/page);;
  figures) C=(node redo/site/figshot.cjs "$id" @T/figures);;
  stage) C=(node redo/site/stageshot.cjs "$id" @T/stage);;
  *) echo "not known: $what"; exit 2;;
esac
T=$(mktemp -d "${TMPDIR:-/tmp}/dfz-m2-$id-XXXX"); N=$(basename "$T"); [ -d "$T" ] && [ -n "$N" ] || exit 2; H=mac2; D=dfz-mirror/devops-from-zero
SSH=(ssh -o BatchMode=yes -o ConnectTimeout=8 -o ControlMaster=auto -o "ControlPath=/tmp/dfz-m2-$id-%C" -o ControlPersist=300)
here() { echo "[$1, so this runs here]" >&2; export NODE_PATH=~/.cache/explainer-video/node_modules; "${C[@]//@T/$T}"; exit $?; }
# many helpers at one moment: ssh refuses some of them, so try again
for n in 1 2 3 4 5 no; do [ $n = no ] && here "the second Mac does not answer"; "${SSH[@]}" $H "mkdir -p $D/build/engine $D/build/story/$id $D/redo/{site,tools,content/lessons,content/stage,brief/gen,brief/runs} $D/videos/story/$id $D/docs/stories/notes $D/labs dfz-mirror/tmp/$N && ln -sfn ../labs $D/redo/labs" 2>/dev/null && break; sleep $((RANDOM % 3 + 1)); done
up() { rsync -az --exclude __pycache__ --exclude .DS_Store --exclude node_modules --exclude .terraform -e "${SSH[*]}" "$@"; }
one() { if [ -d "$1" ]; then up --delete "$1/" "$H:$D/$1/"; elif [ -e "$1" ]; then up "$1" "$H:$D/$1"; fi; }
shared() { for p in build/engine redo/site redo/tools labs; do one $p || return 1; done; up videos/story/*.js videos/story/cv.json "$H:$D/videos/story/" && up redo/content/*.json "$H:$D/redo/content/" && up redo/brief/gen/people.py "$H:$D/redo/brief/gen/"; }
own() { for p in "videos/story/$id" "redo/brief/runs/$id" "redo/content/lessons/$id.json" "redo/content/stage/$id.stage.json" "docs/stories/notes/$id.md" redo/brief/gen/$id*.py; do one "$p" || return 1; done; }
# the shared files: one copy at a time, because --delete of one copy removes the half-written file of another one
export H D id; export -f up one shared; export SSHS="${SSH[*]}"
{ python3 redo/tools/turn.py m2copy 1 -- bash -c 'SSH=($SSHS); shared' && own; } || here "the copy to the second Mac stopped"
Q=$(printf '%q ' "${C[@]}"); Q=${Q//@T/\$TMPDIR}
"${SSH[@]}" $H "cd $D && touch ../tmp/$N/.start && export PATH=/opt/homebrew/bin:\$PATH TMPDIR=\$HOME/dfz-mirror/tmp/$N CV_EYES=12 NODE_PATH=\$HOME/.cache/explainer-video/node_modules && nice -n 10 caffeinate -is python3 redo/tools/turn.py m2 8 -- $Q" 2>&1 | sed -E "s#/Users/[a-z]+/dfz-mirror/tmp/$N#$T#g; s#/Users/[a-z]+/$D#$L#g"; c=${PIPESTATUS[0]}
[ "$c" = 255 ] && here "the line to the second Mac broke"
back() { "${SSH[@]}" $H "cd $1 && find . -type f -newer \$HOME/dfz-mirror/tmp/$N/.start $2 | tar cf - -T -" | tar xf - -C "$3"; }
mkdir -p "build/story/$id"; back "$D/build/story/$id" "-not -name '*.html' -not -path './voice/*'" "build/story/$id"; back "$D/videos/story/$id" "\\( -name parts-cues.js -o -name parts-lines.js -o -name STORYBOARD.md \\)" "videos/story/$id"; back "dfz-mirror/tmp/$N" "-name '*.png' -o -newer \$HOME/dfz-mirror/tmp/$N/.start -name '*.jpg'" "$T"
"${SSH[@]}" $H "rm -rf dfz-mirror/tmp/$N"; exit "$c"
