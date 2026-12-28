# Train Tickets: collect the logs of a whole cluster

A small cluster with three nodes, the ticket shop in two Pods, one Fluent Bit on each node, and Elasticsearch with a very small disk. You can fill this disk, see the error 429, open the store again, and give old lines an end date.

**For practice only.** Elasticsearch has no password, and its disk is a piece of memory: when its Pod goes away, all logs go away. The ports are open only for your own computer.

| File | What it does |
|---|---|
| `kind.yaml` | The cluster: three nodes, two open ports, small log files on each node |
| `seats.py`, `Dockerfile` | The shop, version 2.0. Each Pod has its own list of the sold seats, and this is the fault to find |
| `shop.yaml` | Two Pods of the shop, each one on its own node |
| `store.yaml` | Elasticsearch with a disk of 320 MB |
| `fluent-bit-values.yaml` | The settings for the Helm chart of Fluent Bit |
| `fill.py` | Fills the store with ten old days |
| `seven-days.json` | The rule: delete an index after seven days |
| `template.json` | Gives the rule and the types to each new index |
| `old-indices.json` | Gives the rule to the indices that are there already |

## Before you start

- Docker needs about 4 GB of memory and about 6 GB of free disk.
- You need kind, kubectl, helm, jq and Python 3.
- The ports 8000 and 9200 must be free.

## Start it

```bash
docker build -q -t tickets:2.0 .
kind create cluster --config kind.yaml \
    --image kindest/node:v1.37.0 --wait 90s
kind load docker-image tickets:2.0 --name train-tickets
kubectl apply -f store.yaml -f shop.yaml
kubectl -n logging rollout status deploy/elasticsearch --timeout 1200s
helm repo add fluent https://fluent.github.io/helm-charts
helm upgrade --install fluent-bit fluent/fluent-bit \
    --version 0.59.1 -n logging -f fluent-bit-values.yaml
kubectl -n logging get pods -o wide
```

The first time, the node downloads Elasticsearch, about 740 MB. The command `rollout status` waits for it, and this can need some minutes. If it ends with "timed out", run it one more time.

## Fill the disk

```bash
python3 fill.py
sleep 30
curl -s -H 'Content-Type: application/json' \
    localhost:9200/k8s-logs-$(date -u +%Y.%m.%d)/_doc -d '{"event": "test"}' | jq
```

The answer has the status 429. If it has no error, the store did not look at its disk yet: wait some seconds, and send the line again. Delete the oldest index, and some seconds later the store takes new lines again.

## Stop it

```bash
kind delete cluster --name train-tickets
```

This deletes the shop, the store and all logs in it.

## When something is wrong

- **No line in the store:** read `kubectl -n logging logs daemonset/fluent-bit`. It says why the store refuses a line.
- **A node or Fluent Bit stops with "Too many open files":** another cluster runs in the same Docker. Stop it, and start again.
- **Elasticsearch starts again and again:** Docker has too little memory. Give it 4 GB or more.
- **`kind load` says "content digest not found":** load only the image that you built, `tickets:2.0`. The nodes pull the other images themselves.
- **Only one `seat sold` for the seat 12A:** all calls went to the same Pod. Buy the seat some times more.
