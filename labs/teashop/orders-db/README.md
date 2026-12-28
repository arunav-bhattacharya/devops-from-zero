# labs/teashop/orders-db: one state for the team

Terraform builds the database for the orders of the Teashop: a PostgreSQL container with its disk. It uses the Docker of your computer, so you need no cloud account and pay nothing. Two copies of this folder stand for the laptops of two people.

| Path | What it is |
|---|---|
| `main.tf` | The database, its disk, and two random words for the names |
| `shop.sh`, `shop.env` | A very small shop. It writes orders into the database of `shop.env` |
| `later/moved.tf` | The new address of the container |
| `later/network.tf` | The import of the network that a person made by hand |
| `later/backend.tf` | The shared state in PostgreSQL |
| `.gitignore` | The files that do not go into Git: the provider, the state and saved plans |

Terraform does not read the folder `later`. The page of the lesson says when to copy each file.

Make two copies, and build the database two times:

```bash
docker network create tea-net
mkdir ~/tom ~/zoe
cp -r labs/teashop/orders-db ~/tom
cp -r labs/teashop/orders-db ~/zoe
cd ~/tom/orders-db && terraform init && terraform apply
cd ~/zoe/orders-db && terraform init && terraform apply
docker ps
```

No error comes, and two databases run. Each state knows only its own one.

At the end, run `terraform destroy` in both folders. Then remove the rest:

```bash
docker rm -f tea-state
docker network rm tea-net
```

If a thing is not there any more, Docker says so, and this is no problem.

You need Docker and Terraform 1.17 or newer. If you do not want to install Terraform, make the command from its official image. This line also gives Terraform the address of the shared state:

```bash
terraform() { docker run --rm -it -e PG_CONN_STR -v "$PWD":/work -w /work -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }
```

In this case, write `host.docker.internal` in place of `localhost` in `PG_CONN_STR`. This works with Docker Desktop.

The password `practice-only` is an example. Do not use it for a real database. The port 5433 must be free.
