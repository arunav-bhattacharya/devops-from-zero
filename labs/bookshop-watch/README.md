# labs/bookshop-watch: a small shop that you can watch

A small online bookshop with one store, Redis. You can break it, make it slow, and count what the customers get.

| Path | What it is |
|---|---|
| `compose.yaml` | The shop on port 8000, and Redis |
| `app.py` | The shop: the front page, the payment, the list of orders |
| `shop_metrics.py` | The numbers of the shop, and the page `/metrics` |
| `load.py` | Customers who pay: `python3 load.py 5 60` sends 5 payments each second, for 60 seconds |
| `error_budget.py` | From a target to an error budget and a burn rate |
| `alarms.csv` | An example: the 201 alarms of one week, and what a person did |

You need Docker, `curl` and Python 3. The two scripts install no package.

## Start and stop

```bash
docker compose up -d --wait              # the first start also builds the image
curl -X POST localhost:8000/pay          # paid: order 1
curl localhost:8000/orders               # the last ten orders
docker compose down                      # remove the shop and its orders
```

After a change in `app.py` or `shop_metrics.py`, use `docker compose up -d --wait --build`.

If port 8000 is in use, choose another one: `SHOP_PORT=8001 docker compose up -d --wait`.

## Break it

| Command | What the customers get |
|---|---|
| `docker compose stop redis` | Each payment fails: `payment failed`, code 503. The front page still says 200 |
| `docker compose start --wait redis` | The payments are good again, and the order numbers continue |
| `curl -X POST "localhost:8000/test?fail=2"` | Exactly 2 percent of the payments fail: each fiftieth one |
| `curl -X POST "localhost:8000/test?slow=300"` | Each payment waits 300 milliseconds more |
| `curl -X POST "localhost:8000/test"` | No fault and no wait |
| `docker compose restart shop` | All counters begin at zero again. The orders stay in Redis |

The page `/test` is for practice only. A real shop must not have it.

## The page /metrics

| Name | Kind | Labels | What it counts |
|---|---|---|---|
| `shop_orders_total` | counter | none | Paid orders |
| `shop_responses_total` | counter | `path`, `code` | Answers of the shop |
| `shop_response_seconds` | histogram | `path` | The time for one answer. Boxes: 0.01, 0.025, 0.05, 0.1, 0.3, 0.5, 1 and 2.5 seconds |
| `shop_requests_now` | gauge | none | Requests that wait for their answer at this moment |

- The paths are `/`, `/pay` and `/orders`. A wrong address has the path `other`, so a visitor cannot make new series.
- The pages `/metrics`, `/health` and `/test` do not count.
- A line of `shop_responses_total` comes only after its first answer. Before the first failure, no line has the code 503.
- The library also adds lines about Python and the process, for example `process_resident_memory_bytes`.
- The number of a customer is not a label. It is in the log: `docker compose logs shop`. Send it with `curl -d customer=17 localhost:8000/pay`.

## For the lessons about Prometheus, PromQL and alarms

- Add new files next to these, for example `prometheus.yml` and `compose.watch.yaml`. Start the two files together: `docker compose -f compose.yaml -f compose.watch.yaml up -d`. Do not change `app.py`, `shop_metrics.py` or `compose.yaml`, because all four lessons use them.
- In the network of Compose, the target is `shop:8000`.
- To test another set of numbers (a label with the customer), copy `shop_metrics.py` and mount the copy at `/app/shop_metrics.py`. In a hook of Flask, `request.form.get("customer")` has the number.
- For three copies of the shop: `SHOP_PORT=8000-8002 docker compose up -d --wait --scale shop=3`. Each copy counts for itself. Prometheus finds all three with `dns_sd_configs`: name `shop`, type `A`, port 8000.
- The shop has one worker process on purpose. With two processes, each visit to `/metrics` shows the numbers of only one of them.
