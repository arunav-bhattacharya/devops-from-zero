#!/bin/bash
# The last commit that changed the shop went through the pipeline, and the run is green.
. checks/lib.sh
[ -f .runner/last.json ] || stop "the pipeline never ran"
want=$(git log -1 --format=%H origin/main -- shop pipeline)
[ "$(jq -r .commit .runner/last.json)" = "$want" ] || stop "no run for commit ${want:0:7}"
[ "$(jq -r .green .runner/last.json)" = true ] || stop "the run for ${want:0:7} is red"
echo "the run for ${want:0:7} is green, $(jq -r .seconds .runner/last.json) seconds"
