#!/bin/bash
# Asks Argo CD to read Git now. Without this, it looks by itself, some minutes later at most.
kubectl --context kind-bookshop-final -n argocd annotate applications --all \
  argocd.argoproj.io/refresh=normal --overwrite > /dev/null && echo "Argo CD reads Git now"
