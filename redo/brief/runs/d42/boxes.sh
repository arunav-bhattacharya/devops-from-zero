#!/bin/bash
# The boxes of the page as they stand there. docker and kind get the names of the lesson through two small programs in front of the real ones.
. "$(dirname "$0")/lib.sh"; trap gone EXIT; cp $LAB/* $W/; mkdir $W.bin; D=$(command -v docker); N=$(command -v kind)
cat > $W.bin/docker <<P
#!/bin/bash
a=(); for x in "\$@"; do a+=("\${x/#bookshop:/dfz-d42-shop:}"); done; [ "\$1" = build ] && a+=(-q --label dfz=d42); exec $D "\${a[@]}"
P
cat > $W.bin/kind <<P
#!/bin/bash
a=(); for x in "\$@"; do x=\${x/#bookshop:/dfz-d42-shop:}; [ "\$x" = bookshop ] && x=$C; a+=("\$x"); done; $N "\${a[@]}" || exit
[ "\$1" = load ] && $D exec $C-control-plane ctr -n k8s.io images tag docker.io/library/$I docker.io/library/bookshop:1.4 >/dev/null; exit 0
P
chmod +x $W.bin/*; PATH=$W.bin:$PATH python3 "$(dirname "$0")/boxes.py" $ROOT $W
