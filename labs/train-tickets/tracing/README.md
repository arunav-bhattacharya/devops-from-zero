# Train Tickets: follow one request

The ticket shop as four small services, a store, and all parts that make a trace. You can play an order that waits for some seconds, find the wait in a trace, and repair it.

**For practice only.** No part has a password. The ports are open only for your own computer.

| File | What it does |
|---|---|
| `ticket.py` | The ticket service. It takes an order, asks the three other services, and writes to the store |
| `price.py`, `seat.py`, `payment.py` | The three other services |
| `cleanup.py` | The clean-up job. It deletes old carts and needs connections to the store |
| `shop.py` | One log line for each order, with the time of the service |
| `fill.py` | Puts old carts into the store |
| `requirements.txt`, `Dockerfile` | One image for all four services |
| `compose.yaml` | Starts the four services, the store (Redis), the Collector and Jaeger |
| `collector.yaml` | Takes personal data out of the spans and sends them to Jaeger |
| `collector-few.yaml` | The same, but it keeps only some of the traces |

## Before you start

- Docker needs about 1 GB of free disk and about 300 MB of free memory.
- The ports 8000 and 16686 must be free.

## Start it

```bash
docker compose up -d --build
sleep 8
curl -X POST localhost:8000/orders/4901
```

The page of Jaeger is http://localhost:16686. Choose the service `ticket` and click "Find Traces". A trace needs about 5 seconds until it is there.

## Play the slow order

```bash
docker compose exec ticket python fill.py 40000
curl -X POST localhost:8000/clean-up
sleep 1; curl -X POST localhost:8000/orders/4902
```

The order waits until a worker of the clean-up gives its connection back. On our two computers, with 40,000 carts, this was between 2 and 13 seconds. It depends on the other work of the computer. When your order is too fast, use more carts.

## Settings

Write them in front of `docker compose up -d`.

| Setting | What it does |
|---|---|
| `WORKERS=1` | The clean-up has one worker, not four. This is the repair |
| `PIECE=100` | A worker gives its connection back after 100 carts |
| `WITHOUT=requests` | The ticket service sends no `traceparent` header |
| `COLLECTOR=collector-few.yaml` | The Collector keeps slow traces, traces with an error, and 10 percent of the others |

## Stop it

```bash
docker compose down
```

Jaeger keeps the traces in memory, so they go away too.

## When something is wrong

- **No trace in Jaeger:** wait 5 seconds and search again. Then read `docker compose logs ticket`. A wrong setting of OpenTelemetry does not stop the shop, but it stops the traces.
- **`Connection reset` or an empty answer:** the services need some seconds after the start.
- **The slow order answers at once:** the clean-up is ready already, or `WORKERS=1` is on.
