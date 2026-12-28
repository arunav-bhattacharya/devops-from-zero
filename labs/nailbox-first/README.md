# Nailbox: the first container

The small online shop Nailbox, before it has an image of its own. It has no library to install. One line of `app.py` needs Python 3.11 or newer:

```python
from datetime import UTC, datetime
```

| File | What it is |
|---|---|
| `app.py` | The shop. It answers with its version and the time in UTC |
| `test_app.py` | Two tests. Start them with `python3 -m unittest` |

Start it with the Python of an image. You do not install a Python on your computer:

```bash
docker run --rm -v "$PWD":/app -w /app python:3.10-slim python app.py    # ends with an ImportError
docker run -d --name nailbox -p 8000:8000 -v "$PWD":/app -w /app python:3.14-slim python app.py
curl localhost:8000
docker logs nailbox
docker rm -f nailbox
```

The option `-v "$PWD":/app` shows this folder to the container, and `-w /app` makes it the work folder.

Use this app only to learn. It has no protection.
