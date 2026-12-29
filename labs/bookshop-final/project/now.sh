#!/bin/bash
# Asks Argo CD to read Git now. Without this, it asks by itself: after about one to six minutes in our runs.
kubectl --context kind-bookshop-final -n argocd annotate applications --all \
  argocd.argoproj.io/refresh=normal --overwrite > /dev/null && echo "Argo CD reads Git now"
