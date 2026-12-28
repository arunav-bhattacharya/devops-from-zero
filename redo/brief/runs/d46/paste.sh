#!/bin/bash
# Each box of the page, pasted at once (paste.py). docker and kind get the names of the lesson through two small programs in front of the real ones.
. "$(dirname "$0")/lib.sh"; exec > "$HERE/paste.log" 2>&1; trap gone EXIT; mkdir -p $D $W/bin; cp -R $LAB/. $D/; DO=$(command -v docker); N=$(command -v kind); date
cat > $W/bin/docker <<P
#!/bin/bash
a=(); for x in "\$@"; do x=\${x/#bookshop:/dfz-d46-shop:}; a+=("\${x/#covers:/dfz-d46-covers:}"); done; [ "\$1" = build ] && a+=(-q --label dfz=d46); exec $DO "\${a[@]}"
P
cat > $W/bin/kind <<P
#!/bin/bash
a=(); for x in "\$@"; do y=\$x; x=\${x/#bookshop:/dfz-d46-shop:}; x=\${x/#covers:/dfz-d46-covers:}; [ "\$x" = bookshop ] && x=$C; a+=("\$x"); [ "\$x" != "\$y" ] && [[ \$y = *:* ]] && I="\$x \$y"; done
if [ "\$1" = create ]; then for n in 1 2 3; do $N "\${a[@]}" && exit 0; $N delete cluster --name $C -q; sleep 30; done; exit 1; fi
$N "\${a[@]}" || exit
[ "\$1" = load ] && { set -- \$I; $DO exec $C-control-plane ctr -n k8s.io images tag docker.io/library/\$1 docker.io/library/\$2 >/dev/null; }; exit 0
P
chmod +x $W/bin/*; PATH=$W/bin:$PATH python3 "$HERE/paste.py" $ROOT $D; date
