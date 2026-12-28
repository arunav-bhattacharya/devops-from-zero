# A managed database, and what it does not do

Two small labs for the lesson "A database that the cloud runs". You need no AWS account.

- `cloud/`: Terraform orders a managed database. A free program, moto, answers like AWS on your computer. It starts no database. It only keeps the settings.
- `laptop/`: two Postgres containers, a small shop, and a watcher. Here you see what happens when the first database dies. This is a stand-in, and not the way in which AWS works inside.

You need Docker. For `cloud/`, you also need uv, curl and version 2 of the AWS command line. The first start loads the provider for AWS (about 1 GB on the disk).

```bash
cd labs/teashop-database
./practice.sh
source practice/env
cd cloud
terraform init
terraform plan
```

In this terminal, `terraform` is the official image of Terraform, and it talks only to the practice AWS. At the end, type `./practice.sh stop`.

```bash
cd labs/teashop-database/laptop
./again.sh
./try.sh dead
docker compose down -v
```

| Path | What it is |
|---|---|
| `practice.sh` | Starts and stops the practice AWS. It uses port 5050. For a different port: `PORT=5051 ./practice.sh` |
| `cloud/main.tf` | The first text for the database. Some lines are missing on purpose |
| `cloud/later/main.tf` | The same text with the five lines that make it safe |
| `laptop/compose.yaml` | The two databases db1 and db2, and the shop |
| `laptop/orders.sql`, `let-db2-in.sh`, `follow.sh` | The table with three orders, and the settings for the second copy |
| `laptop/shop.py` | The shop: some orders in each second |
| `laptop/takeover.sh` | The watcher: it turns db1 off, and gives its work to db2 |
| `laptop/try.sh` | One full try: `dead`, `silent` or `worst` |
| `laptop/worst-moment.sh` | Stops db1 between the saving and the answer |
| `laptop/again.sh` | Removes the two databases, and starts them again |

The network of the lab uses the addresses 172.31.79.0/24. If Docker says that they overlap with another network, change `172.31.79` in `compose.yaml` and in `takeover.sh`.
