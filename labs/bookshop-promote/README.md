# Bookshop: one image from test to production

The lab of the lesson "From test to production with GitOps". You push two images with one tag, and production gets the wrong one. Then you name the image by its digest, and move it from test to production with one line in Git.

You need Docker Desktop, `kind`, `kubectl`, `git`, `python3` and `argocd` (`brew install kind kubectl argocd`). The cluster has three servers. With Argo CD, it needs about 3 GB of memory in Docker. You need no account.

| File | What it is |
|---|---|
| `start.sh`, `stop.sh` | Start and remove the practice system: a cluster, a registry and a small Git server |
| `cluster.yaml` | One server for the test, one for production, and one for Kubernetes itself |
| `git-server/` | The Git server. It stands in for GitHub |
| `places/` | The content of your repository. Copy it to `~/bookshop-places` |
| `places/shop/` | The shop, its Dockerfile, and `smoke.py`, which orders one book |
| `places/base/` | The lines that both places share |
| `places/overlays/` | The differences: `test` and `prod` |
| `places/applicationset.yaml` | One pattern for two Applications of Argo CD |
| `places/ids.sh` | Which image runs in each place? |
| `places/put.py` | Writes a digest into an overlay |
| `places/compare.py` | Compares the image and the names of the settings of both places |
| `places/follow.sh` | Asks Argo CD to read Git now, and waits for the place |
| `places/steps/` | The next states of the files: `one-more-change`, `new-version` |
| `task/shop.py` | A shop that stops when its setting is missing |
| `task/smoke-job.yaml` | The smoke test as a job that Argo CD starts after each sync |

The commands are on the page of the lesson. They begin like this:

```bash
./start.sh
cp -R places ~/bookshop-places
cd ~/bookshop-places
git init -b main
git add .
git commit -m "Bookshop 1.4.2"
docker build -t localhost:5001/bookshop:1.4.2 shop
docker push localhost:5001/bookshop:1.4.2
kubectl apply -k overlays/test
```

The registry has the address `localhost:5001` for you and in the files. `start.sh` tells each server of the cluster where this registry is.

**The registry and the Git server are only for this lab.** Each person who reaches them can write to them.

## If a port is in use

`start.sh` and `stop.sh` read some variables: `REGISTRY_PORT`, `GIT_PORT`, and `PREFIX` for the names. The files always say `localhost:5001`, so with a different port you must push to your own port.

## Clean up

```bash
./stop.sh
rm -rf ~/bookshop-places
```
