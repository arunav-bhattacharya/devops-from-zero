#!/bin/bash
# The boxes of the page as they stand there, then the worked example, the task with its solution and the drill. docker, kind and kubectl port-forward get the names of the lesson through small programs in front of the real ones.
V=${V:-b} N=5; . "$(dirname "$0")/lib.sh"; trap gone EXIT; cp -R $LAB/. $W/; sed -i '' "s/8443/$DOOR/" $W/door.txt; mkdir -p $W.bin; DK=$(command -v docker); KD=$(command -v kind)
cat > $W.bin/docker <<P
#!/bin/bash
a=(); for x in "\$@"; do x=\${x/#bookshop:/$X-shop:}; a+=("\${x/#invoices:/$X-invoices:}"); done; [ "\$1" = build ] && a+=(-q --label dfz=d44$V); exec $DK "\${a[@]}"
P
cat > $W.bin/kind <<P
#!/bin/bash
a=(); for x in "\$@"; do x=\${x/#bookshop:/$X-shop:}; x=\${x/#invoices:/$X-invoices:}; [ "\$x" = bookshop ] && x=$C; a+=("\$x"); done; $KD "\${a[@]}" || exit
[ "\$1" = load ] && { $DK exec $C-control-plane ctr -n k8s.io images tag docker.io/library/$X-shop:1.5 docker.io/library/bookshop:1.5; for v in 1.0 1.1; do $DK exec $C-control-plane ctr -n k8s.io images tag docker.io/library/$X-invoices:\$v docker.io/library/invoices:\$v; done; } >/dev/null; exit 0
P
chmod +x $W.bin/*; PATH=$W.bin:$PATH python3 "$(dirname "$0")/boxes.py" $ROOT $W $DOOR $X
