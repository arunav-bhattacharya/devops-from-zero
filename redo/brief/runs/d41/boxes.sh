#!/bin/bash
# The boxes of the page as they stand there. docker and kind get the names of the lesson through two small programs in front of the real ones.
. "$(dirname "$0")/lib.sh"; trap gone EXIT; cp $LAB/* $W/; mkdir $W.bin; D=$(command -v docker); N=$(command -v kind)
cat > $W.bin/docker <<P
#!/bin/bash
a=(); for x in "\$@"; do x=\${x/#bookshop:/dfz-d41-shop:}; x=\${x/#prices:/dfz-d41-prices:}; a+=("\$x"); done; [ "\$1" = build ] && a+=(-q); exec $D "\${a[@]}"
P
cat > $W.bin/kind <<P
#!/bin/bash
a=(); for x in "\$@"; do x=\${x/#bookshop:/dfz-d41-shop:}; x=\${x/#prices:/dfz-d41-prices:}; [ "\$x" = bookshop ] && x=$C; a+=("\$x"); done; $N "\${a[@]}" || exit
if [ "\$1" = load ]; then for n in \$($N get nodes --name $C); do for v in shop:1.3=bookshop:1.3 prices:1.0=prices:1.0; do $D exec \$n ctr -n k8s.io images tag docker.io/library/dfz-d41-\${v%=*} docker.io/library/\${v#*=} >/dev/null; done; done; fi; exit 0
P
chmod +x $W.bin/*; PATH=$W.bin:$PATH python3 "$(dirname "$0")/boxes.py" $ROOT $W
