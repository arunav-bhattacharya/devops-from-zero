# Prometheus for the small bookshop

These files add Prometheus and the node exporter to the shop. The file `README.md` in the folder above explains the shop itself.

| Path (from `labs/bookshop-watch`) | What it is |
|---|---|
| `compose.watch.yaml` | Prometheus on port 9090, and the node exporter on port 9100 |
| `prometheus/prometheus.yml` | Which pages Prometheus reads, and when |
| `ask.py` | One question to Prometheus: `python3 ask.py 'up'` |
| `customers.py` | Many different customers: `python3 customers.py 1 1000` |
| `customer_metrics.py` | The bad example: a label with the number of the customer |

## Start and stop

```bash
export COMPOSE_FILE=compose.yaml:compose.watch.yaml     # good for this terminal window
docker compose up -d --wait
python3 ask.py 'up'                                     # after 15 seconds, each target has a 1
docker compose down -v                                  # remove the containers and all numbers
```

After a change in `prometheus.yml`, use `docker compose restart prometheus`.

## Settings

| Setting | Normal value | What it does |
|---|---|---|
| `METRICS` | `./shop_metrics.py` | The file with the metrics of the shop. `./customer_metrics.py` is the bad example |
| `PROM_MEMORY` | `1g` | The memory of Prometheus. `64m` is small enough to stop it with some ten thousand customers |
| `PROM_PORT`, `NODE_PORT` | 9090, 9100 | Other ports, if these are in use. Then also set `PROM=http://localhost:PORT` for `ask.py` |

The node exporter shows the numbers of the computer where Docker runs. On a Mac or on Windows, this is the small Linux computer inside Docker Desktop, not the Mac itself.

The folder `/etc/prometheus` in the container is this folder. New rule files can go here, for example into `prometheus/rules/`.
