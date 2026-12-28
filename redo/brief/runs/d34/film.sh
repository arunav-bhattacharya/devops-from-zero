#!/bin/bash
# The commands of the film, in its order. W=<empty folder> bash film.sh > film.log 2>&1
. "$(dirname "$0")/lib.sh"
copy
echo "## before: two databases, and two copied folders"
show "./databases.sh start" ./databases.sh start
for e in test prod; do cd "$W/mailer/envs/$e"; tf init -no-color >/dev/null; show "terraform apply ($e)" yes_tf apply; done
at . "the fault"
show "docker ps" mailers
show "curl localhost:8202/mail/1250/frank@example.com" mail 20342
show "curl localhost:8201/mail/1250/frank@example.com" mail 20341
show "diff envs/test/main.tf envs/prod/main.tf" diff envs/test/main.tf envs/prod/main.tf
show "grep DB_HOST envs/*/main.tf" grep DB_HOST envs/*/main.tf
show "terraform plan (prod, before)" bash -c "cd envs/prod && $(declare -f tf); W='$W' tf plan -no-color"

at . "the module"
cp -R done/modules . && rm -rf modules/mailer/tests
show "ls modules/mailer" ls modules/mailer
cp done/envs/test/main.tf envs/test/main.tf; cp done/envs/prod/main.tf envs/prod/main.tf
at envs/test "test: init, wrong word, plan with and without moved"
show "terraform plan" tf plan -no-color
show "terraform init" tf init -no-color
sed -i '' 's/"test"/"tset"/' main.tf; show "terraform plan (env = tset)" tf plan -no-color; sed -i '' 's/"tset"/"test"/' main.tf
show "terraform plan" tf plan -no-color
cp ../../done/envs/test/moved.tf .
show "terraform plan" tf plan -no-color
show "terraform apply" yes_tf apply
show "terraform state list" tf state list
show "docker ps" mailers
at envs/prod "prod"
cp ../../done/envs/prod/moved.tf .
show "terraform init" tf init -no-color
show "terraform plan" tf plan -no-color
show "terraform apply" yes_tf apply
show "docker ps" mailers
show "curl localhost:8202/mail/1250/frank@example.com" mail 20342
show "terraform plan" tf plan -no-color

at modules/mailer "the test, with no Docker socket and no network"
cp -R ../../done/modules/mailer/tests .
show "terraform init" tf init -no-color
show "terraform test" nodocker test -no-color
perl -pi -e 's/db-\$\{var.env\}/db-test/' main.tf; grep -n DB_HOST main.tf | back
show "terraform test (with the old mistake)" nodocker test -no-color
cp ../../done/modules/mailer/main.tf main.tf
show "terraform test" nodocker test -no-color
at . end
for e in prod test; do cd "$W/mailer/envs/$e"; show "terraform destroy ($e)" yes_tf destroy; done
cd "$W/mailer"; show "./databases.sh stop" ./databases.sh stop
