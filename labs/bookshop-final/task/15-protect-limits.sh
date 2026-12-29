#!/bin/bash
# Each container of the shop has a limit for its memory.
. checks/lib.sh
all=$(k -n shop get deployments -o json) || stop "the cluster does not answer"
count=$(jq '.items | length' <<< "$all")
[ "$count" -gt 0 ] || stop "the shop has no parts"
bad=$(jq -r '.items[] | select(.spec.template.spec.containers[] | .resources.limits.memory == null) | .metadata.name' <<< "$all")
[ -z "$bad" ] || stop "no limit for: $(xargs <<< "$bad")"
echo "all $count parts have a limit"
