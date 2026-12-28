# labs/teashop/mailer: one module for test and production

Terraform runs the mail program of the Teashop two times: for test and for production. It uses the Docker of your computer, so you need no cloud account and pay nothing. The mail program prints each email and sends nothing.

| Path | What it is |
|---|---|
| `envs/test/`, `envs/prod/` | The start: two copied folders. In `envs/prod`, one line is wrong |
| `mailer.pl` | The mail program, a very small script. You do not have to read it |
| `databases.sh` | Makes and removes the two databases, `db-test` and `db-prod` |
| `done/modules/mailer/` | The finished module: inputs, outputs, the container and a test |
| `done/envs/` | The two short folders that call the module, with their `moved` blocks |
| `.gitignore` | The files that do not go into Git: the provider, the state and saved plans |

The page of the lesson says when to copy each file from `done`.

Make a copy, and see the fault:

```bash
cp -r labs/teashop/mailer ~/mailer
cd ~/mailer
./databases.sh start
cd ~/mailer/envs/test && terraform init && terraform apply
cd ~/mailer/envs/prod && terraform init && terraform apply
curl localhost:8202/mail/1250/frank@example.com
```

No error comes, and the email says `Test Testman`.

At the end, run `terraform destroy` in both folders. Then run `./databases.sh stop` in `~/mailer`.

You need Docker and Terraform 1.17 or newer: https://developer.hashicorp.com/terraform/install . If you do not want to install Terraform, make the command from its official image. This line works for all folders below `~/mailer`, because the folders of the environments must also see the folder of the module:

```bash
terraform() { docker run --rm -it -v "$HOME/mailer":"$HOME/mailer" -w "$PWD" -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }
```

The databases have no password. This is only for practice on your own computer. The ports 8201 and 8202 must be free.
