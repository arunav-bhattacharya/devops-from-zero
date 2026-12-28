# Nailbox: two prices, one name

The small online shop Nailbox with one tool, a drill. The price is a rule in the code: the list price of 99 euros minus the offer in `price.py`. A new offer needs a new image, so this lab shows what a tag and a digest promise.

| File | What it is |
|---|---|
| `price.py` | The price rule. `OFFER = 20` gives 79 euros, `OFFER = 10` gives 89 euros |
| `app.py` | The shop. It answers with the price of the drill |
| `Dockerfile` | The steps that build the image |
| `Dockerfile.photos` | The same steps, with a file that a later step deletes. The file is still in the image |

Two builds with one name:

```bash
docker build -t nailbox:latest .
docker run -d --name server1 -p 8001:8000 nailbox:latest
# change OFFER to 10 in price.py
docker build -t nailbox:latest .
docker run -d --name server2 -p 8002:8000 nailbox:latest
curl localhost:8001     # Drill: 79 euros
curl localhost:8002     # Drill: 89 euros
docker rm -f server1 server2
```

For `Dockerfile.photos`, make the large file first: `head -c 20000000 /dev/urandom > photos.zip`.

A registry for practice, only for your own computer: `docker run -d --name registry -p 127.0.0.1:5001:5000 registry:3.1.5`. Remove it with `docker rm -fv registry`.

Use this app only to learn. It has no protection.
