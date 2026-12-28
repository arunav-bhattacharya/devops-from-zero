#!/bin/bash
# tidy.sh: remove the images that the runs of this lesson left (their label begins with d19-). For the build cache: cache.py list, look, cache.py remove ID ...
for i in $(docker images -aq | sort -u); do
  l=$(docker image inspect "$i" --format '{{index .Config.Labels "run"}}' 2> /dev/null)
  case "$l" in d19-*) docker image rm -f "$i" > /dev/null && echo "image $i $l";; esac
done
