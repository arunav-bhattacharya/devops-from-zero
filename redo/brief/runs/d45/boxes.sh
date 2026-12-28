#!/bin/bash
# The boxes of the page as they stand there. docker and kind get the names of the lesson through two small programs in front of the real ones.
. "$(dirname "$0")/lib.sh"; exec > "$HERE/boxes.log" 2>&1; trap gone EXIT; mkdir -p $D $W/bin; cp -R $LAB/. $D/; DO=$(command -v docker); N=$(command -v kind); date
cat > $W/bin/docker <<P
#!/bin/bash
a=(); for x in "\$@"; do a+=("\${x/#bookshop:/dfz-d45-shop:}"); done; [ "\$1" = build ] && a+=(-q --label dfz=d45); exec $DO "\${a[@]}"
P
cat > $W/bin/kind <<P
#!/bin/bash
a=(); for x in "\$@"; do x=\${x/#bookshop:/dfz-d45-shop:}; [ "\$x" = bookshop ] && x=$C; a+=("\$x"); done; $N "\${a[@]}" || exit
[ "\$1" = load ] && for v in 2.0 2.1; do $DO exec $C-control-plane ctr -n k8s.io images tag docker.io/library/dfz-d45-shop:\$v docker.io/library/bookshop:\$v >/dev/null; done; exit 0
P
chmod +x $W/bin/*; PATH=$W/bin:$PATH python3 "$HERE/boxes.py" $ROOT $D; date
