#!/bin/bash
# How much does the cache of pip save with large packages? bash cache.sh TEMPORARY_FOLDER > cache.log    The packages come from PyPI and are removed at the end.
T=$(mkdir -p "$1" && cd "$1" && pwd -P); cd "$T"; trap 'rm -rf "$T"/env "$T"/cache' EXIT; export PIP_CACHE_DIR=$T/cache
one() { rm -rf env; uv venv -q --seed --python 3.13 env; s=$(perl -MTime::HiRes=time -e 'print time'); env/bin/pip -q install --disable-pip-version-check numpy scipy pandas scikit-learn matplotlib || echo FAILED; perl -MTime::HiRes=time -e 'printf "%-24s %.1f s\n", $ARGV[1], time-$ARGV[0]' "$s" "$1"; }
echo "pip install numpy scipy pandas scikit-learn matplotlib"
for i in 1 2 3; do rm -rf cache; one "empty cache"; one "full cache"; done; echo "size of the cache: $(du -sh cache | cut -f1)"
