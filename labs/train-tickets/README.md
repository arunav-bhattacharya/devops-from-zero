# Train Tickets: all logs in one place

A small ticket shop for practice. It writes each event as one line of JSON. Docker sends each line to Fluent Bit, Fluent Bit sends it to Elasticsearch, and you search in Kibana.

**For practice only.** Elasticsearch has no password here. Each program on your computer that can reach port 9200 can read and delete each log. Do not run this file on a server.

| File | What it does |
|---|---|
| `app.py` | The shop. It takes an order, takes the payment, makes the ticket (20 seconds, long for the practice) and saves the order |
| `Dockerfile` | Makes the image `tickets` |
| `compose.yaml` | Starts the shop, Fluent Bit, Elasticsearch and Kibana |
| `fluent-bit.yaml` | The way of a line: input, filter, output |
| `double-payments.json` | A question: which orders have more than one payment? |

## Before you start

- Docker needs about 3 GB of free memory and about 3 GB of free disk for the images.
- The ports 8000, 9200, 5601 and 24224 must be free. They are open only for your own computer.

## Start it

```bash
docker compose up -d --build
docker compose ps
curl -d amount=48 localhost:8000/orders/4710
sleep 25
curl 'localhost:9200/tickets-logs-*/_search?q=order:4710' | jq '.hits.hits[0]._source'
```

Kibana needs about one minute more. Its page is http://localhost:5601. Open Discover, and make a data view with the index pattern `tickets-logs-*`.

## Play the double payment

```bash
curl -d amount=48 localhost:8000/orders/4711
VERSION=1.5 docker compose up -d --build app
sleep 25
curl -H 'Content-Type: application/json' 'localhost:9200/_query?format=txt' -d @double-payments.json
```

Run the first two lines in less than 20 seconds. The new version finds an open order and takes the payment again.

With `PAYMENT_KEY=yes` in front of `docker compose up`, the shop sends a key with each payment. The payment service then knows the second request, and it takes no money.

`payments.txt` in the volume `orders` stands for the payment service. No real money moves.

## Stop it

```bash
docker compose down -v
```

The option `-v` also deletes the stored logs.

## When something is wrong

- **No line in Elasticsearch:** read `docker compose logs fluent-bit`. It says why the store refuses a line.
- **Elasticsearch stops with exit code 137:** it has too little memory. Give Docker more memory.
- **Kibana shows nothing:** look at the time at the top right. It begins with "Last 15 minutes".
- **An old order is open:** the volume `orders` keeps it, so the shop starts it again after each new start.
