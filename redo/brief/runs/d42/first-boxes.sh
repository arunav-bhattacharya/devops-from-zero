#!/bin/bash
# The boxes of the page as they stand there. docker and kind get the names of the lesson through two small programs in front of the real ones.
# Only the first 3 boxes, on the second Mac with its new Docker, in a cluster with its own name. The log: first-boxes.log
. "$(dirname "$0")/first-lib.sh"; trap gone EXIT; cp $LAB/* $W/; mkdir $W.bin; D=$(command -v docker); N=$(command -v kind)
cat > $W.bin/docker <<P
#!/bin/bash
a=(); for x in "\$@"; do a+=("\${x/#bookshop:/dfz-d42c-shop:}"); done; [ "\$1" = build ] && a+=(-q --label dfz=d42c); exec $D "\${a[@]}"
P
cat > $W.bin/kind <<P
#!/bin/bash
a=(); for x in "\$@"; do x=\${x/#bookshop:/dfz-d42c-shop:}; [ "\$x" = bookshop ] && x=$C; a+=("\$x"); done; $N "\${a[@]}" || exit
[ "\$1" = load ] && $D exec $C-control-plane ctr -n k8s.io images tag docker.io/library/$I docker.io/library/bookshop:1.4 >/dev/null; exit 0
P
chmod +x $W.bin/*; PATH=$W.bin:$PATH python3 "$HERE/first-boxes.py" $ROOT $W 2>&1 | tee "$HERE/first-boxes.log"
