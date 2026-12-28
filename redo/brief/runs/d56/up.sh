# up.sh: the cluster, the store, the shop, Fluent Bit. It stays for the next scripts; down.sh removes it
source redo/brief/runs/d56/env.sh
# two clusters with three nodes are too many for one Docker (128 inotify instances), so wait for the other one
for i in $(seq 100); do [ -z "$(kind get clusters 2>/dev/null)" ] && break; sleep 20; done
{ date -u; helm repo add fluent https://fluent.github.io/helm-charts; helm search repo fluent/fluent-bit
time say docker build -q -t dfz-d56-tickets:2.0 --label dfz=d56 .
time say kind create cluster --config kind.yaml --image kindest/node:v1.37.0 --wait 90s
say kind load docker-image dfz-d56-tickets:2.0 --name dfz-d56-train-tickets
say kubectl apply -f store.yaml -f shop.yaml
time say kubectl -n logging rollout status deploy/elasticsearch --timeout 600s
say kubectl rollout status deploy/tickets
say kubectl get pods -A -o wide
say "curl -s 'localhost:20560/_cat/allocation?v'"
docker stats --no-stream | grep d56; } 2>&1 | tidy | tee $R/up.log
