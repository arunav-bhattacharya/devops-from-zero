# Nailbox

The small online shop for tools that the container lessons of this course use. It has one file, `app.py`.

```bash
docker build -t nailbox:1.0 .
docker run -d --name nailbox -p 8000:8000 nailbox:1.0
curl -d "1042 hammer" localhost:8000/orders   # save an order
curl localhost:8000/orders                    # list the orders
curl localhost:8000                           # the version, and the number of orders
```

| Variable | Meaning |
|---|---|
| `ORDERS_FILE` | The file with the orders. The default is `orders.txt` in the work folder `/app` |
| `REDIS_HOST` | The address of a Redis database. With it, the app writes no file |
| `PORT` | The port in the container. The default is 8000 |

A second version: `docker build --build-arg VERSION=1.1 -t nailbox:1.1 .`

Each person who can open the port can read and write orders. Use this app only to learn.
