# labs/wheelhouse: a shop, a slow service, and a proxy

Wheelhouse sells bicycle parts. Its shop asks a delivery service for the delivery day. The service runs two times. You can make one copy hang, and then put the proxy Envoy in front of the two copies.

```text
without the proxy:  shop :8000 ------------------> delivery-a or delivery-b --> its timetable
with the proxy:     shop :8000 --> envoy :10000 --> delivery-a or delivery-b --> its timetable
```

| File | What it is |
|---|---|
| `shop.py` | The shop. Four workers answer all pages: `/` and `/order` |
| `delivery.py` | The delivery service: `/day` reads the timetable, `/health` does not |
| `compose.yaml` | The shop, `delivery-a`, `delivery-b`, and one timetable for each copy |
| `compose.proxy.yaml` | Adds Envoy, and gives the shop the address of Envoy |
| `envoy.yaml` | The settings of Envoy: listener, route, cluster, time limits, retry, outlier detection |
| `orders.py` | Twenty customers who order at the same moment: `python3 orders.py 20` |
| `watch.py` | One request each second through Envoy. It prints each slow answer: `python3 watch.py 60` |

You need Docker, `curl` and Python 3. Nothing is built: the two apps run in the image `python:3.13-slim`.

## Start and stop

```bash
docker compose up -d --wait                                    # without the proxy
docker compose -f compose.yaml -f compose.proxy.yaml up -d     # with the proxy
docker compose down --remove-orphans                           # remove all of it
```

| Port on your computer | What answers |
|---|---|
| 8000 | The shop |
| 8001 and 8002 | `delivery-a` and `delivery-b`, with no proxy |
| 10000 | Envoy, in front of the two copies |
| 9901 | The admin page of Envoy. It has no login, so it is open only for this computer |

## Make copy B hang

```bash
docker compose pause timetable-b       # copy B waits for its timetable, and its health page still says ok
docker compose unpause timetable-b     # copy B is good again
docker compose restart -t 1 delivery-b # only if you want to end the requests that still wait
```

Before `docker compose up`, let the timetable run again. Docker cannot start a container that is paused.

After a change in `envoy.yaml`, start Envoy again: `docker restart wheelhouse-envoy-1`. This also clears all its counters.

Envoy runs with one worker thread (`--concurrency 1`), so the two copies take turns. Without this setting, Envoy uses one thread for each processor core, and each thread has its own turn.
