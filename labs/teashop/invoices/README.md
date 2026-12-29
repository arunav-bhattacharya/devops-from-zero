# labs/teashop/invoices: a private bucket, a shared state, and a pipeline with no stored key

Terraform builds a private bucket for the invoices of the Teashop. You need no AWS account: a free program, moto, answers like AWS on your own computer. The lesson "Terraform on a real cloud" says when to use each file.

You need uv, Docker, curl and version 2 of the AWS command line. The first start loads moto and the provider for AWS (about 1 GB on the disk).

```bash
cp -r labs/teashop/invoices ~/teashop-invoices
cd ~/teashop-invoices
./practice.sh
source practice/env
cd bucket
terraform init
terraform plan
terraform apply
```

In this terminal, `terraform` is the official image of Terraform, and it talks only to the practice AWS. At the end, type `./practice.sh stop`. This also deletes the folder `practice/`.

| Path | What it is |
|---|---|
| `practice.sh` | Starts and stops the practice AWS. It uses port 5050. For a different port: `PORT=5051 ./practice.sh` |
| `practice-aws.py` | Starts moto, and repairs two small things in it. You do not have to read it |
| `borrow-role.sh` | Takes a role in the practice AWS, to test what it may do |
| `empty-bucket.sh` | Deletes each version of each file in one bucket |
| `bucket/` | The bucket for the invoices, and a test |
| `access/` | The bucket for the state, and the two roles for the pipeline |
| `later/` | Files that you copy into the other folders later. Terraform does not read this folder |
| `.github/workflows/terraform.yml` | The pipeline. It runs only on GitHub, in a repository of its own |
| `invoice-2207.txt` | A practice invoice. All data in it is invented |

## What the practice AWS cannot do

- It keeps the four switches of the block, but it does not act on them. A real AWS refuses a public policy while the block is on.
- It cannot check a pass of GitHub. `borrow-role.sh` takes a role without one.
- It forgets all things when it stops.

## With a real account

A real bucket costs a small amount of money. Close the terminal of the practice first, and sign in with `aws login`.

1. Write the number of your account into `later/backend.tf`, `later/backend-access.tf` and `terraform.yml`.
2. Write the name and the numbers of your repository into `access/roles.tf`. On GitHub, `gh api repos/OWNER/NAME --jq '.owner.id, .id'` prints the two numbers.
3. Read the plan before each apply. At the end, empty the buckets, and run `terraform destroy`.
