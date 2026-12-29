#!/bin/bash
# Shows why Argo CD cannot bring the last commit into the cluster.
kubectl --context kind-bookshop-final -n argocd get application shop -o json |
  jq -r '.status.operationState.syncResult.resources[] | select(.status == "SyncFailed") | .name + ": " + .message'
