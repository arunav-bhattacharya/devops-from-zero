# Nailbox with Docker Compose

The small online shop for tools of the container lessons, as one project: the app `web` and its database `redis`. This variant of the app reads its catalogue one time, at the start. If the database gives no good answer at that moment, the app ends.

```bash
docker compose up -d                          # build the image, and start all
docker compose run --rm web python fill.py    # write two million orders, about 30 seconds
curl localhost:8000                           # the number of tools and orders
docker compose down                           # remove the containers and the network, keep the orders
docker compose down -v                        # remove the orders too
```

| File | What it is |
|---|---|
| `compose.yaml` | The start of the lesson: the app waits only until the container of Redis runs. With many orders, the app ends |
| `compose.right.yaml` | The result of the lesson: a health check, the long form of `depends_on`, and a restart policy |
| `fill.py` | Writes two years of example orders. A number makes it smaller: `python fill.py 1000` |

With two million orders, Redis needs about 530 MB of memory and 260 MB on the disk.

Each person who can open the port can read and write orders. Use this shop only to learn.
