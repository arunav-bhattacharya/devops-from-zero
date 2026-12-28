# Bookshop recipes: machines that come and go

The lab of the lesson "Machines that come and go". Bookshop is an invented shop. You fill two small machines of a Kubernetes cluster, let a new machine come when copies wait, keep a reserve, and let empty machines go.

**No real cloud and no real autoscaler runs here.** The script `cloud.py` plays both. It starts and stops the containers that are the machines of the cluster. It follows the rules of the Cluster Autoscaler, but its times are shorter.

You need Docker (two processors, about 3 GB of free memory), `kind`, `kubectl` and Python 3. The first start loads an image with about 0.4 GB.

```bash
bash start.sh
kubectl apply -f bookshop.yaml
python3 cloud.py > cloud.log 2>&1 & echo $! > cloud.pid
python3 crowd.py 12
cat cloud.log
```

| File | What it is |
|---|---|
| `start.sh` | Builds the cluster: a control plane and four machines with four places each. Two machines are switched off at the end |
| `recipe.py`, `Dockerfile` | The app. It needs two seconds to start |
| `bookshop.yaml` | The app with eight copies. Each copy asks for 250m, so for one place |
| `cloud.py` | The stand-in for the node autoscaler and the cloud. Its times are at its top, for example `MACHINE=20 python3 cloud.py` |
| `crowd.py` | Orders a number of copies, and shows how long they wait |
| `until.py` | Waits until a number of machines is on |
| `priority.yaml`, `reserve.yaml` | The reserve: four placeholders that give their places away |
| `budget-eight.yaml` | A rule that keeps a machine at night |
| `budget-one-away.yaml` | The better rule |
| `newsletter.yaml` | The task: an app that never starts |

| Time | In this lab | Real |
|---|---|---|
| Between two looks | 10 seconds | 10 seconds (Cluster Autoscaler) |
| Until a new machine starts | 60 seconds | 3 to 4 minutes on Google Cloud, from its documentation |
| Without need, before a machine goes | 60 seconds | 10 minutes (Cluster Autoscaler) |

At the end: `kill "$(cat cloud.pid)"`, then `kind delete cluster --name recipes`.
