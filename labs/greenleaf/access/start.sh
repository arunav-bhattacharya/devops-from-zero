#!/usr/bin/env bash
# start.sh: starts the shop as it was before the leak was found: a cluster, a database outside of it, and the shop with the old password.
set -e
cd "$(dirname "$0")"; umask 077; mkdir -p ~/keys
OLD=$(git -C shop-code show "$(git -C shop-code rev-list --max-parents=0 HEAD)":settings.py | sed -n 's/^DB_PASSWORD = "\(.*\)"/\1/p')
echo "DB_PASSWORD=$OLD" > ~/keys/shop-db-old.env
kind create cluster --name greenleaf --config cluster.yaml --wait 90s -q
docker run -d --name db --network kind --network-alias db.greenleaf.example \
    -e POSTGRES_DB=shop -e POSTGRES_PASSWORD="$(openssl rand -hex 12)" postgres:18 -c log_connections=receipt,authorization > /dev/null
ready=; for i in $(seq 90); do docker exec db pg_isready -q -h db.greenleaf.example && { ready=yes; break; }; sleep 1; done
[ -n "$ready" ] || { echo "The database does not answer. Look at: docker logs db"; exit 1; }
echo "create role shop login" | ./admin.sh
./set-password.sh ~/keys/shop-db-old.env > /dev/null
./admin.sh < prices.sql
docker build -q -t greenleaf:1.5.0 . > /dev/null
kind load docker-image greenleaf:1.5.0 --name greenleaf -q
kubectl create namespace shop
kubectl create secret generic shop-db -n shop --save-config \
    --from-env-file="$HOME/keys/shop-db-old.env"
kubectl apply -f shop.yaml
kubectl rollout status deployment/shop -n shop --timeout=300s
for i in $(seq 30); do curl -sf -o /dev/null localhost:8000/price/olive-tree 2> /dev/null && break; sleep 1; done
