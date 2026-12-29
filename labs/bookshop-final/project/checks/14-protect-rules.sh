#!/bin/bash
# The cluster refuses a part with no team, and the reader cannot delete.
. checks/lib.sh
k get namespace shop > /dev/null || stop "the cluster does not answer"
answer=$(k -n shop create deployment no-team --image=nginx:1.28 --dry-run=server 2>&1)
grep -q 'label "team"' <<< "$answer" || stop "a part with no team can come in"
reader=system:serviceaccount:shop:reader
[ "$(k -n shop auth can-i list pods --as $reader)" = yes ] || stop "the reader cannot look"
[ "$(k -n shop auth can-i delete pods --as $reader)" = no ] || stop "the reader can delete"
echo "a part with no team is refused, and the reader cannot delete"
