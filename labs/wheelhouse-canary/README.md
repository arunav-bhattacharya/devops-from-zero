# labs/wheelhouse-canary: a new page for a few customers first

Wheelhouse sells bicycle parts. Its new payment page has a button that is dead in old browsers. Here, two versions of the shop run side by side, and nginx gives the new one to 5 of 100 customers.

```text
customers --> nginx :8080 --> shop-old    (95 of 100 customers)
                          --> shop-new    (5 of 100 customers)
```

| File | What it is |
|---|---|
| `compose.yaml` | nginx, `shop-old` and `shop-new` |
| `nginx/groups.conf` | The weights of the two groups |
| `nginx/shop.conf` | The cookie with the number of the customer, the log, and the way to the shops |
| `pages/` | The payment page: old, new, repaired, and the page with a flag |
| `shop.py` | The shop. It gives one of the pages |
| `customers.py` | A script that plays customers with new and old phones |
| `compare.py` | Reads the log, and compares the groups |
| `chance.py` | Ten groups of the same page. It shows what chance does |
| `limit.py` | Is the group large enough? It plays 10,000 releases with dice |
| `compose.flag.yaml`, `shop_flag.py`, `flags/flags.json` | The shop with a feature flag |

You need Docker, `curl` and Python 3. Nothing is built: the shops run in the image `python:3.13-slim`.

**The customers are not real.** `customers.py` gives an old phone to 8 of 100 customers, and 2 of 100 go away. These numbers are examples. When the page has `crypto.randomUUID`, an old phone of the script sends no payment, because a real old browser stops there too.

## Start and stop

```bash
docker compose up -d --wait
python3 customers.py 2000
docker compose logs --no-log-prefix nginx | python3 compare.py 2000
docker compose down
```

| Port on your computer | What answers |
|---|---|
| 8080 | nginx, in front of the two shops |
| 8082 | `shop-new` alone, for a test of the team |
| 8090 | The shop with the flag |

## Change the weight

Change the number in `nginx/groups.conf`. Then test the file, and give the reload:

```bash
docker compose exec -T nginx nginx -t < /dev/null
docker compose exec -T nginx nginx -s reload < /dev/null
```

`< /dev/null` gives `exec` an empty input. Without it, `exec` can take the next pasted line as its input.

For the way back, take the line with `new` out. nginx does not accept `0%`.

After a new start of `shop-new`, give a reload too, because its address in the Docker network can change.

## The flag

```bash
docker compose -f compose.flag.yaml up -d --wait
python3 customers.py 2000 http://localhost:8090
docker compose -f compose.flag.yaml logs --no-log-prefix shop | python3 compare.py 2000
docker compose -f compose.flag.yaml down
```

Change the number in `flags/flags.json`. The shop reads it for each request, so it needs no new start.
