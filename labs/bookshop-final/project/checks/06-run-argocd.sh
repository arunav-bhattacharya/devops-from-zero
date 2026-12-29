#!/bin/bash
# Each place in the cluster is equal to the last commit in Git.
. checks/lib.sh
last=$(git ls-remote http://localhost:8069/bookshop.git main | cut -c1-7)
apps=$(k -n argocd get applications -o json | jq -r '.items[] |
  .metadata.name + " " + .status.sync.status + " " + .status.health.status + " " + .status.sync.revision[0:7]')
[ -n "$apps" ] || stop "Argo CD does not follow a folder"
bad=$(grep -v " Synced Healthy $last" <<< "$apps" | head -1)
[ -z "$bad" ] || stop "$bad (Git: $last)"
echo "$(xargs <<< "$(cut -d' ' -f1 <<< "$apps")"): Synced, Healthy, commit $last"
