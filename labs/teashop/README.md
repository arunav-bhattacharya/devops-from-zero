# labs/teashop: a small shop from one file

Terraform builds one web server for the Teashop, an online shop for tea. It uses the Docker of your computer, so you need no cloud account and pay nothing.

| Path | What it is |
|---|---|
| `main.tf` | The setup: the provider for Docker, one image and one container with the name `tea-shop` on port 8090 |
| `.gitignore` | The files that do not go into Git: the provider, the state and saved plans |
| `cities/` and the other folders | Setups of later lessons. Terraform does not read them from here |

Make a copy, and work in the copy:

```bash
mkdir ~/teashop
cp labs/teashop/main.tf labs/teashop/.gitignore ~/teashop
cd ~/teashop
terraform init
terraform plan
terraform apply
curl localhost:8090
terraform destroy
```

You need Docker and Terraform 1.17 or newer: https://developer.hashicorp.com/terraform/install

If you do not want to install Terraform, make the command from its official image. This line works in bash and zsh until you close the terminal:

```bash
terraform() { docker run --rm -it -v "$PWD":/work -w /work -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }
```
