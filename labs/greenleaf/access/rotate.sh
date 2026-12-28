#!/usr/bin/env bash
# rotate.sh: the full change in one command: a new random password, the database, the Secret in the cluster, and a new start of the shop.
set -e
cd "$(dirname "$0")"; umask 077
echo "DB_PASSWORD=$(openssl rand -hex 12)" > ~/keys/shop-db.env
./set-password.sh ~/keys/shop-db.env
kubectl create secret generic shop-db -n shop --from-env-file="$HOME/keys/shop-db.env" --dry-run=client -o yaml | kubectl apply -f -
kubectl rollout restart deployment/shop -n shop
kubectl rollout status deployment/shop -n shop --timeout=300s
