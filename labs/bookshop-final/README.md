# The Bookshop: a final project on one laptop

The lab of the lesson "Your own final project". One small shop goes the full way: a push starts the tests, the build and the signature. Argo CD brings the image into the cluster, and four tools watch it. Fourteen checks say pass or fail.

You need Docker Desktop with 8 GB of memory and about 8 GB of free disk, `terraform`, `git`, `python3`, and these tools: `brew install kind kubectl helm cosign uv jq`. You need no account.

| File | What it is |
|---|---|
| `start.sh`, `stop.sh` | Start a small Git server and a registry; remove everything of this lab |
| `groups/run.sh` | Makes the cluster, and installs Argo CD (the small kind with no web page) |
| `groups/protect.sh` | Makes your key pair in `~/final-keys`, and installs Kyverno |
| `cluster.yaml`, `hosts.toml` | The cluster, its ports on your laptop, and the way to the registry |
| `git-server/` | The Git server. It stands in for GitHub |
| `tools/` | Two helpers: the visitors of the shop, and a phone that prints each alarm |
| `project/` | The project itself. Copy it to `~/bookshop-final`. Its own `README.md` explains it |
| `project/steps/` | The next states of some files, for the boxes of the lesson |
| `task/` | The solution of the task: stage fifteen |

The commands are on the page of the lesson. They begin like this:

```bash
cp -R project ~/bookshop-final
./start.sh
cd ~/bookshop-final
./check.sh
```

| Address | What answers |
|---|---|
| `http://localhost:8068` | The shop |
| `http://localhost:3068/d/bookshop` | The dashboard |
| `http://localhost:9068`, `http://localhost:9069` | Prometheus and Alertmanager |
| `http://localhost:16068` | Jaeger, with the traces |

**Only for practice.** Each person on this laptop can write into the Git server and the registry. The private key in `~/final-keys` has no passphrase. Do not use it for other work.

## Clean up

```bash
./stop.sh
rm -rf ~/bookshop-final ~/final-keys
```
