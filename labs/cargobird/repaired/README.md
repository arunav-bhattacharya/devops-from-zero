# A new service at Cargobird

This is the golden path of the platform team. A service that starts here has its image, its checks, its files for the cluster and the name of its team.

1. Make a repository from this template.
2. Run `./start.sh SERVICE TEAM`, for example `./start.sh parcel-photo delivery`. It writes both names into all files and names the folder of the chart.
3. Run `./check.sh`. Each line must say `PASS`.

| File | What it is |
|---|---|
| `app.py`, `test_app.py` | The service and its test |
| `Dockerfile` | The image |
| `check.sh` | All checks with one command |
| `.github/workflows/check.yml` | The pipeline. It runs `check.sh` for each pull request |
| `chart/` | The files for the cluster, as a Helm chart, with the team label |
| `catalog-info.yaml` | The entry for the catalog: name and owner |

Is something missing on this path? Tell the platform team. We repair the template, not only your service.
