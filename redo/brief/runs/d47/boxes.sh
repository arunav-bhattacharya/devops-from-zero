#!/bin/bash
# The boxes of the page as they stand there, each one pasted at once, then the worked example, the task with its solution and the drill. docker and kind get the names of the lesson through two small programs in front of the real ones.
export P=dfz-d47b PORT=20475; . "$(dirname "$0")/lib.sh"; exec > >(tee "$W/boxes.log") 2>&1; trap gone EXIT; docker network create $P-net >/dev/null; mkdir $W/bin; D=$(command -v docker); N=$(command -v kind)
cat > $W/bin/docker <<P
#!/bin/bash
a=(); for x in "\$@"; do case "\$x" in clinic:*) x=$I:\${x#clinic:};; clinic-git:1) x=$G:1;; clinic-git) x=$G;; kind) x=$P-net;; 8047:8000) x=$PORT:8000;; esac; a+=("\$x"); [ "\$x" = run ] && a+=(--network-alias clinic-git); done
[ "\$1" = build ] && a+=(-q --label dfz=d47); exec $D "\${a[@]}"
P
cat > $W/bin/kind <<P
#!/bin/bash
a=(); for x in "\$@"; do case "\$x" in clinic:*) x=$I:\${x#clinic:};; clinic) x=$C;; esac; a+=("\$x"); done; $N "\${a[@]}" || exit
[ "\$1" = load ] && for v in 1.2 1.3; do $D exec $C-control-plane ctr -n k8s.io images tag docker.io/library/$I:\$v docker.io/library/clinic:\$v >/dev/null 2>&1; done; exit 0
P
export PASTE=${PASTE-1}      # each box is pasted at once into a real zsh; PASTE= runs it line by line
chmod +x $W/bin/*; date; PATH=$W/bin:$PATH python3 "$HERE/boxes.py" $ROOT $W && date && sleep 1 && cp $W/boxes.log "$HERE/boxes.log"      # a run that breaks keeps the old log
