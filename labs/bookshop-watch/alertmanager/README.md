# Alarms for the small bookshop

These files add alarms to the shop: Prometheus finds a problem, and Alertmanager decides who gets the message. The file `README.md` in the folder above explains the shop itself.

| Path (from `labs/bookshop-watch`) | What it is |
|---|---|
| `compose.alarm.yaml` | Alertmanager on port 9093, the receiver, and a small disk of 100 MB for the orders |
| `prometheus/alarm.yml` | The file of Prometheus: where the rules are, and where Alertmanager is |
| `prometheus/alarms/bookshop.yml` | Two rules. `DiskAlmostFull` has a fault on purpose: it uses old names |
| `prometheus/tests/bookshop_test.yml` | The test that finds this fault |
| `prometheus/tests/payments_test.yml` | A test for a rule that you write: `prometheus/alarms/payments.yml` |
| `alertmanager/alertmanager.yml` | Who hears which alarm |
| `alertmanager/amtool.yml` | The address of Alertmanager and your name, for the tool `amtool` |
| `receiver.py` | Plays a pager and a list of tickets, and only prints the messages |
| `kubernetes/prometheusrule.yaml` | The same rule for a cluster with the Prometheus Operator |

No message goes to a real service.

## Start and stop

```bash
export COMPOSE_FILE=compose.yaml:compose.watch.yaml:compose.query.yaml:compose.alarm.yaml
docker compose up -d --wait
docker compose logs receiver                # the messages
docker compose down -v                      # remove the containers and all numbers
```

After a change in a file of Prometheus, use `docker compose restart prometheus`. If port 9093 is in use, set `ALERT_PORT` to another one.

## Let the alarms ring

| Command | What rings |
|---|---|
| `docker compose exec redis fallocate -l 95M /data/big-file` | `DiskAlmostFull`, when its names are right. The pager gets the message after about 3 minutes |
| `docker compose exec redis rm /data/big-file` | The alarm is over |
| `docker compose stop shop2 shop3` | `CopyDown`, two times. The tickets get one message |

The disk of the orders lies in memory (`tmpfs`). It is empty again after `docker compose down -v`.
