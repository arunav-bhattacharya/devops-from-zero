# Greenleaf: know the parts, sign the image

The web shop of a plant nursery. One of its parts, the library `textfix`, gets a poisoned new version. You find it, fix the versions, sign a good image, and let a cluster refuse an image with no signature.

**`textfix` is an invention, and it is harmless.** Its version 3.2.0 writes each text into the file `/tmp/copy.txt` of its own container. It sends nothing, and it reads no other file.

| File | What it is |
|---|---|
| `app.py`, `test_app.py` | The shop: one page that makes a parcel label, and its test |
| `requirements.in` | The three parts that the shop needs. `uv pip compile` makes `requirements.txt` from it |
| `Dockerfile.loose` | The first way: takes any version 3 of `textfix` |
| `Dockerfile` | The good way: takes `requirements.txt`, with exact versions and hashes |
| `Dockerfile.other` | The two other apps, `labels` and `stock`, only with their parts |
| `packages/` | A small package store, the two versions of `textfix`, and `published.txt`: the versions that everybody can get |
| `no-log.json` | A setting for cosign with no online service, so nothing goes into a public log |
| `policy.sh` | Prints the policy for Kyverno with your own public key |
| `cluster.yaml`, `hosts.toml` | A kind cluster that can read the registry on your laptop |
| `kyverno.yaml` | The settings for the install of Kyverno |

You need Docker, uv, syft, trivy, cosign, kind, kubectl and helm.

```bash
docker run -d --name packages -p 8063:8063 \
    -v "$PWD/packages":/srv python:3.13-slim python /srv/store.py
echo 3.2.0 >> packages/published.txt
docker build --no-cache -f Dockerfile.loose -t greenleaf:1.4.0 .
syft greenleaf:1.4.0 -o spdx-json | grep -o "textfix@[0-9.]*"
docker rm -f packages
git restore packages/published.txt
```

The keys belong into a folder outside of this one, for example `~/keys`. `.gitignore` also names them.

On Linux without Docker Desktop, a build does not know the name `host.docker.internal`. Add `--add-host host.docker.internal:host-gateway` to each `docker build`.
