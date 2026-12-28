#!/bin/bash
# The boxes of the page as they stand there. docker and kind get the names of the lesson through two small programs in front of the real ones.
. "$(dirname "$0")/lib.sh"; trap gone EXIT; cp $LAB/* $W/; mkdir $W.bin; D=$(command -v docker); N=$(command -v kind)
printf '#!/bin/bash\na=(); for x in "$@"; do x=${x/#bookshop:/%s:}; a+=("$x"); done; [ "$1" = build ] && a+=(-q); exec %s "${a[@]}"\n' $I $D > $W.bin/docker
printf '#!/bin/bash\na=(); for x in "$@"; do x=${x/#bookshop:/%s:}; [ "$x" = bookshop ] && x=%s; a+=("$x"); done; %s "${a[@]}" || exit; if [ "$1" = load ]; then for v in 1.1 1.2; do %s exec %s-control-plane ctr -n k8s.io images tag docker.io/library/%s:$v docker.io/library/bookshop:$v >/dev/null; done; fi; exit 0\n' $I $C $N $D $C $I > $W.bin/kind
chmod +x $W.bin/*; PATH=$W.bin:$PATH python3 "$(dirname "$0")/boxes.py" $ROOT $W
