#!/bin/bash
# The boxes of the page as they stand there. docker and kind get the names of the lesson through two small programs in front of the real ones.
. "$(dirname "$0")/lib.sh"; trap 'command kind delete cluster --name $C -q; command docker rmi -f $I:1.0 >/dev/null 2>&1; rm -rf $W $W.bin' EXIT
cp $LAB/* $W/; mkdir $W.bin; D=$(command -v docker); N=$(command -v kind)
printf '#!/bin/bash\na=(); for x in "$@"; do [ "$x" = reader:1.0 ] && x=%s:1.0; a+=("$x"); done; exec %s "${a[@]}"\n' $I $D > $W.bin/docker
printf '#!/bin/bash\na=(); for x in "$@"; do [ "$x" = reader:1.0 ] && x=%s:1.0; [ "$x" = bookshop ] && x=%s; a+=("$x"); done; %s "${a[@]}" || exit; [ "$1" = load ] && %s exec %s-control-plane ctr -n k8s.io images tag docker.io/library/%s:1.0 docker.io/library/reader:1.0 >/dev/null; exit 0\n' $I $C $N $D $C $I > $W.bin/kind
chmod +x $W.bin/*; PATH=$W.bin:$PATH python3 "$(dirname "$0")/boxes.py" $ROOT $W
