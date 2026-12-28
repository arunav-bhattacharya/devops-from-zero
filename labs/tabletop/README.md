# Tabletop: update a cluster that is in use

The lab of the lesson "Update a cluster that is in use". Tabletop is an invented app to order at the table in cafés. You empty the machines of a small Kubernetes cluster while guests order, and you count the lost orders.

You need Docker, `kind`, `kubectl` and Python 3. The cluster has four machines (containers) and needs about 3 GB of memory. The first start loads two images with about 0.4 GB each.

```bash
kind create cluster --config cluster.yaml --wait 90s
docker build -t tabletop-orders:1.0 .
kind load docker-image tabletop-orders:1.0 --name tabletop
kubectl cordon tabletop-worker3
kubectl apply -f orders.yaml
kubectl rollout status deployment/orders
python3 guests.py 60
```

| File | What it is |
|---|---|
| `cluster.yaml` | One control plane (1.37), two old machines (1.36), one new machine (1.37). The port 8078 of the laptop goes to the order app |
| `order.py`, `Dockerfile` | The order app. It is ready after 10 seconds (`START`), and it still answers for 5 seconds after the signal to stop (`LEAVE`) |
| `guests.py` | Five orders each second. `.` is a good second, `X` is a second with a lost order |
| `orders.yaml` | The app with two copies, and its Service |
| `orders-spread.yaml` | The same Deployment with a spread rule |
| `rule-one.yaml` | The budget: one copy must stay ready |
| `rule-two.yaml` | The trap: two of two copies must stay, so nobody may leave |
| `old-project/` | Two files of an old project. One has a form that new clusters refuse |
| `task-menus.yaml` | The task: an app of another team, with two faults in its rule |

kind cannot update a machine in place. So the lab replaces an old machine with a new one, as many clouds do.

At the end: `kind delete cluster --name tabletop`.
