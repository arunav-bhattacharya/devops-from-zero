# labs/cargobird: a template for new services, and the cost of each team

Cargobird is an invented parcel company with twelve teams. The lesson "Golden paths and the cost of each team" uses this folder.

| File | What it is |
|---|---|
| `service-template/` | The first files of a new service: a small web server, its test, its image, its checks, its chart. It has one fault, and the lesson finds it |
| `repaired/` | The repair: the script `start.sh` and new instructions. `cp repaired/* service-template/` puts them into the template |
| `apps.yaml` | Six old apps. Four of them have no team on their Pods. The containers only wait |
| `apps-named.yaml` | The same six apps, each with the label of its team |
| `stamp-test.yaml` | An app with no owner, for the worked example |
| `kyverno.yaml` | The settings for the install of Kyverno |
| `team-label.yaml` | The policy: each app needs a team. It only reports |
| `cost.jq` | Adds up the reserved processors of each team. The price of 40 dollars is an example |

You need Docker, kind, kubectl, helm, jq and Python 3. For all checks, you also need kubeconform, actionlint and shellcheck. A check with no tool says `SKIP`.

## Start

1. Make the cluster: `kind create cluster --name cargobird --wait 90s`
2. Start the six apps: `kubectl apply -f apps.yaml`
3. Show their teams: `kubectl get pods -n cargo -L team`
4. Show the cost of each team: `kubectl get pods -n cargo -o json | jq -r -f cost.jq`

## Remove all of it

1. `kind delete cluster --name cargobird`
2. `docker rmi -f parcel-print:1.0 parcel-photo:1.0`
3. `rm -rf parcel-print parcel-photo team-label.yaml.bak service-template/start.sh`
4. `git restore .`
