# labs/teashop/cities: one shop for each city

Terraform builds three web servers for the Teashop, in Berlin, Oslo and Rome. It uses the Docker of your computer, so you need no cloud account and pay nothing.

| Path | What it is |
|---|---|
| `main.tf` | Three containers with `count`: each copy has a number |
| `named/main.tf` | The same three containers with `for_each`: each copy has a name |
| `named/moved.tf` | The old and the new address of each copy, so that nothing is built again |
| `.gitignore` | The files that do not go into Git: the provider, the state and saved plans |

Make a copy, and work in the copy:

```bash
cp -r labs/teashop/cities ~/cities
cd ~/cities
terraform init
terraform apply
terraform state list
```

Take Berlin out, and read the last line of the plan:

```bash
terraform plan -var='cities=["oslo","rome"]'
```

Then change to names, and read the plan again:

```bash
cp named/main.tf named/moved.tf .
terraform plan
```

At the end, `terraform destroy` removes all of it.

You need Docker and Terraform 1.17 or newer. The README of `labs/teashop` shows how to get Terraform. The ports 8101, 8102 and 8103 must be free.
