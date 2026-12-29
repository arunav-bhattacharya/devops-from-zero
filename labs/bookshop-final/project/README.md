# The Bookshop: one change, from the laptop to the visitor

A small shop with a full way: tests, image, pipeline, cluster, GitOps, numbers, alarm, logs, traces, backup, signature and rules. All of it runs on one laptop.

```text
laptop -> Git server -> pipeline -> registry
              |                        |
              +------> Argo CD ------> cluster -> door -> visitor
                                          |
                    Prometheus, alarm, Loki, Jaeger, Grafana
```

**Start it:** the folder `labs/bookshop-final` of the course has the scripts for the outside, and this is their order:

1. `start.sh` there, then push this folder, then `./pipeline/start.sh` here
2. `groups/run.sh` there, then `terraform -chdir=infra init` and `apply`, then `kubectl apply -f apps/shop.yaml` and `apps/watch.yaml`
3. `groups/protect.sh` there, then commit and push, then `kubectl apply -f apps/rules.yaml`

**Is it well?** `./check.sh` asks 14 questions, and each answer is PASS or FAIL.

**Change something:** write a new greeting in `shop/app.py`, commit, `git push`. Then `python3 way.py` shows when it arrives.

| Folder | What is in it |
|---|---|
| `shop/` | The app and its tests |
| `pipeline/` | The steps after each push, and the small runner |
| `infra/` | The servers beside the cluster, for Terraform |
| `deploy/` | What runs in the cluster |
| `apps/` | Which folder Argo CD follows |
| `dashboard/` | The page of Grafana |
| `checks/` | One check for each stage |
| `runbooks/` | What to do when something breaks |
| `decisions/` | Why it is built like this, and the price |

**What it is not:** it has one server and invented visitors, and each person on this laptop can write into its Git server.
