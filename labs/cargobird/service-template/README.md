# A new service at Cargobird

This is the golden path of the platform team. A service that starts here has its image, its checks, its files for the cluster and the name of its team.

1. Make a repository from this template.
2. Write the name of your service in place of `parcel-track`, in all files.
3. Write the name of your team in place of `my-team`, in all files.
4. Run `./check.sh`. Each line must say `PASS`.

| File | What it is |
|---|---|
| `app.py`, `test_app.py` | The service and its test |
| `Dockerfile` | The image |
| `check.sh` | All checks with one command |
| `.github/workflows/check.yml` | The pipeline. It runs `check.sh` for each pull request |
| `chart/` | The files for the cluster, as a Helm chart, with the team label |
| `catalog-info.yaml` | The entry for the catalog: name and owner |

Is something missing on this path? Tell the platform team. We repair the template, not only your service.
