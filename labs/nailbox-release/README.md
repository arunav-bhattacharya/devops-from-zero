# Nailbox: the release

The small online shop for tools, ready to leave the laptop. The build needs a token for a private library, and the finished image must not have it.

| File | What it is |
|---|---|
| `app.py`, `requirements.txt` | The shop, with one public library (Jinja2) and one private library (nailbox-prices) |
| `packages/store.py` | The private package store, a small container on your laptop. It gives nothing without the token |
| `pip.conf.example` | The address of the store with the token. Copy it to `pip.conf`, a name that Git ignores |
| `Dockerfile.first` | The wrong way: it copies `pip.conf`, installs, and deletes the file |
| `Dockerfile.arg` | Also wrong: the token comes in with `ARG` |
| `Dockerfile.secret` | A secret mount, one stage |
| `Dockerfile` | The good way: a secret mount, two stages, a normal user |
| `Dockerfile.task` | For the task of the lesson: an image with a leak, which you repair |
| `open-layers.sh` | Saves an image and looks for a file name in each layer. It needs `jq` |

```bash
docker run -d --name packages -p 8022:8022 -e TOKEN=nbx-practice-4711 \
    -v "$PWD/packages":/srv python:3.13-slim python /srv/store.py
cp pip.conf.example pip.conf
docker build --secret id=pipconf,src=pip.conf -t nailbox:1.2 .
./open-layers.sh nailbox:1.2 pip.conf
docker rm -f packages
```

The token `nbx-practice-4711` is an invented text. It opens only this small store.

On Linux without Docker Desktop, a build does not know the name `host.docker.internal`. Add `--add-host host.docker.internal:host-gateway` to each `docker build`.
