#!/bin/bash
# far.sh LESSON COMMAND...: one command of the film engine (cv.py) on the second Mac, with the real voice: far.sh d44 render listen publish · far.sh d45 slides · far.sh d46 voice
# It copies the engine, the film and the work folder there, runs the command, and brings the work folder and the published film back. The marks of the lanes (q) stay here.
# Code 255: the second Mac does not answer; then nothing changed here, and the caller does the work on this Mac. Its address stands only in ~/.ssh/config. Work folder there: ~/dfz-mirror.
cd "$(dirname "$0")/../.." || exit 2; id=${1:-}; shift; [[ $id =~ ^d[0-9][0-9]$ ]] && [ $# -gt 0 ] || { sed -n '2,5p' "$0"; exit 2; }
H=mac2; D=dfz-mirror/devops-from-zero; S=(ssh -o BatchMode=yes -o ConnectTimeout=8 -o ServerAliveInterval=15 -o ServerAliveCountMax=6 -o ControlMaster=auto -o "ControlPath=/tmp/dfz-far-%C" -o ControlPersist=300)
for n in 1 2 3 no; do [ $n = no ] && exit 255; "${S[@]}" $H "mkdir -p $D/build/engine $D/build/story/$id $D/videos/story/$id $D/videos/story/checks $D/redo/web/video/story" 2>/dev/null && break; sleep 3; done
cp() { rsync -az --exclude __pycache__ --exclude .DS_Store -e "${S[*]}" "$@"; local c=$?; [ $c = 24 ] && return 0; return $c; }
W=(--exclude /q --exclude /part --exclude /part-review --exclude /stills --exclude /voice/pool --exclude '*.mp4' --exclude '*.log' --exclude 'deck*.html')
{ cp build/engine/ "$H:$D/build/engine/" && cp videos/story/*.js videos/story/cv.json "$H:$D/videos/story/" && cp --delete "videos/story/$id/" "$H:$D/videos/story/$id/" && { [ ! -e "videos/story/checks/$id.txt" ] || cp "videos/story/checks/$id.txt" "$H:$D/videos/story/checks/"; } && cp "${W[@]}" "build/story/$id/" "$H:$D/build/story/$id/"; } || exit 255
Q=$(printf '%q ' "$@")
"${S[@]}" $H "cd $D && export PATH=/opt/homebrew/bin:\$PATH CV_JOBS=${FAR_JOBS:-10} NODE_PATH=\$HOME/.cache/explainer-video/node_modules && nice -n ${FAR_NICE:-4} caffeinate -is python3 build/engine/engine/cv.py videos/story/$id $Q" 2>&1 | sed -E "s#/Users/[a-z]+/$D#$PWD#g; s#/Users/[a-z]+/#~/#g"; c=${PIPESTATUS[0]}; [ "$c" = 255 ] && exit 255
cp "${W[@]}" "$H:$D/build/story/$id/" "build/story/$id/" || exit 255
case " $* " in *" publish "*) cp "$H:$D/redo/web/video/story/$id-*" redo/web/video/story/ && "${S[@]}" $H "rm -rf $D/build/story/$id/part $D/build/story/$id/$id-concept.mp4 $D/redo/web/video/story/$id-concept.*" || exit 255;; esac
case " $* " in *" signs "*) cp "$H:$D/videos/story/$id/parts-cues.js" "videos/story/$id/" || exit 255;; esac      # signs.txt -> parts-cues.js
case " $* " in *" record "*) cp "$H:$D/videos/story/checks/$id.txt" videos/story/checks/ || exit 255;; esac
exit "$c"
