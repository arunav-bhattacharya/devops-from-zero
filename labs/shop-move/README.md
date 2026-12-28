# labs/shop-move: a web shop moves to a new server

Seven small computers in containers. A name server, two resolvers with a cache, the old and the new web server, a phone and a laptop.

| Service | What it is | Address |
|---|---|---|
| `names` | The name server of the shop (NSD). It reads `dns/bookshop.zone` | 203.0.113.10 |
| `mobile-dns` | The resolver of the mobile network (Unbound), with a cache | 203.0.113.53 |
| `office-dns` | The resolver of the office (Unbound), with a cache | 203.0.113.54 |
| `old` | The old web server: nginx and the shop | 203.0.113.20 |
| `new` | The new web server: nginx and the shop | 203.0.113.80 |
| `phone` | A computer in the mobile network. It asks `mobile-dns` | |
| `laptop` | A computer in the office. It asks `office-dns` | |

| Path | What it is |
|---|---|
| `dns/bookshop.zone` | The records of the shop. The files `steps/*.zone` are the next versions |
| `old/site.conf`, `new/site.conf` | The settings of nginx on the two web servers |
| `steps/send-on.conf` | The old server sends each request to the new one |
| `steps/shop.conf` | The settings from the start |
| `shop.py` | The shop. Each server keeps its orders in its own file, `/data/orders.txt` |

```bash
docker compose up -d --build
docker compose exec phone dig +noall +answer www.bookshop.example
```

The answer has the old address, 203.0.113.20, and the time to live, 86400 seconds.

The addresses 203.0.113.x are for examples only. They work between the containers, and not from your computer. So each command
runs in a container, and the lab uses no port of your computer. The practice certificate is made in the image. Only the containers trust it.

Back to the start:

```bash
cp steps/1-start.zone dns/bookshop.zone
cp steps/shop.conf old/site.conf
docker compose up -d --force-recreate
```

The end: `docker compose down --rmi local`. You need Docker, and about 230 MB of its disk.
