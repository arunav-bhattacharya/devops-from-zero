# labs/ticketline-load: a crowd before the big day

Ticketline sells concert tickets. The concert moves from the park into a hall, so each guest changes one ticket. Here, k6 plays the guests, and you look for the first part of the shop that is full.

```text
k6 --> shop :8000 --> db     (4 lines to the database)
                  --> hall   (a stand-in: it needs 0.2 seconds for each code)
```

**For practice only.** The password stands in the file `compose.yaml`. The crowd stays on your own computer. Never send it to a system of somebody else: this is an attack.

| File | What it is |
|---|---|
| `compose.yaml` | The database, the hall, the shop and k6 |
| `shop.py` | The shop. `VERSION` chooses `swap1.py` or `swap2.py`, and `LINES` is the number of lines to the database |
| `swap1.py` | Version 1: keeps the line while it waits for the hall |
| `swap2.py` | Version 2: gives the line back while it waits |
| `hall.py`, `hall_call.py` | The stand-in for the door system, and the call to it |
| `start.sql` | Makes the table with 20,000 tickets |
| `lines.sql` | Asks the database what the lines do now |
| `load/guest.js` | One guest for k6 |
| `load/crowd.js` | The same guest, but `RATE` new ones come in each second, for 30 seconds |
| `wait.py` | Calculates how long a queue gets. It sends nothing |

## Before you start

- Docker needs about 1 GB of free disk and about 1 GB of free memory.
- The port 8000 must be free.
- `wait.py` runs with the Python of your computer. It needs no package.

## Start it

```bash
docker compose up -d --build --wait
curl -d 4711 localhost:8000/swap
```

You see `ticket 4711: hall, seat 1, code H00001`.

## Send a crowd

```bash
docker compose run --rm k6 run -e RATE=10 /load/crowd.js
docker compose run --rm k6 run -e RATE=33 /load/crowd.js
```

The first test passes. If it fails, your computer is busy: close other heavy programs, and try again. In the second one, the limit for the time does not hold. While it runs, look at the lines in a second terminal:

```bash
curl localhost:8000/line
docker compose exec db psql -f /lines.sql
```

## Try the repair

```bash
VERSION=2 docker compose up -d --wait shop
docker compose run --rm k6 run -e RATE=33 /load/crowd.js
```

## Remove everything

```bash
docker compose --profile load down -v
docker image rm ticketline-load:1.0 grafana/k6:2.4.0
```
