#!/bin/bash
# The extra facts of the page. W=<empty folder> bash more.sh > more.log 2>&1
. "$(dirname "$0")/lib.sh"
short() { grep -vE -- '-> null|known after apply|unchanged|^ *$|Refreshing|^Terraform (used|will)|^plan. Resource|Note: You|guarantee|─────'; }
sh_tf() { "$@" 2>&1 | short; return ${PIPESTATUS[0]}; }
old() { cp "$LAB/envs/$1/main.tf" "$W/mailer/envs/$1/main.tf"; there "$W/mailer/envs/$1/main.tf"; rm -rf "$W/mailer/envs/$1/moved.tf" "$W/mailer/envs/$1/"terraform.tfstate*; }
new() { cp "$W/mailer/done/envs/$1/"*.tf "$W/mailer/envs/$1/"; }
copy; ./databases.sh start | back; cp -R done/modules .

for i in 1 2 3; do
  docker rm -f ${P}mailer-test >/dev/null 2>&1; old test; at envs/test "no moved block, run $i: apply"
  tf init -no-color >/dev/null; yes_tf apply >/dev/null; new test; rm moved.tf; tf init -no-color >/dev/null
  yes_tf apply 2>&1 | back | grep -E '^Plan|Creat|Destr|Error|Conflict|Apply'
  tf state list | back; docker ps -a --filter name=${P}mailer --format '{{.Names}}' | back
done

docker rm -f ${P}mailer-test ${P}mailer-prod >/dev/null 2>&1; old test; old prod
for e in test prod; do cd "$W/mailer/envs/$e"; tf init -no-color >/dev/null; yes_tf apply >/dev/null; new $e; tf init -no-color >/dev/null; yes_tf apply | back | grep ^Plan; done
at envs/test "moved.tf goes after the apply"; rm moved.tf; show "terraform plan" sh_tf tf plan -no-color; rm ../prod/moved.tf
show "terraform output -raw address" tf output -raw address
show "terraform state show" sh_tf tf state show -no-color module.mailer.docker_image.mail

at envs/prod "the old mistake through the call"
perl -pi -e 's/(  port = )/  db_host = "db-test"\n$1/' main.tf; show "terraform plan (db_host = db-test)" tf plan -no-color; new prod; rm moved.tf
sed -i '' '/port = /d' main.tf; show "terraform plan (no port)" tf plan -no-color; new prod; rm moved.tf
sed -i '' 's/env  = "prod"/env  = "test"/' main.tf; show "terraform plan (env = test in envs/prod)" sh_tf tf plan -no-color; show "terraform apply" sh_tf yes_tf apply; docker ps -a --filter name=${P}mailer --format '{{.Names}} {{.Status}}' | back
new prod; rm moved.tf; show "terraform apply (right again)" sh_tf yes_tf apply
perl -pi -e 's/module.mailer.address/module.mailer.docker_container.mail.id/' main.tf; show "terraform plan (a thing that is no output)" tf plan -no-color; new prod; rm moved.tf

at . "a change in the module reaches both"
sed -i '' 's/unless-stopped/always/' modules/mailer/main.tf
for e in test prod; do cd "$W/mailer/envs/$e"; show "terraform plan ($e, no init)" sh_tf tf plan -no-color; done
cp "$W/mailer/done/modules/mailer/main.tf" "$W/mailer/modules/mailer/main.tf"

at modules/mailer "the test: time, no mock, invented ids"
tf init -no-color >/dev/null; for i in 1 2 3; do s=$(perl -MTime::HiRes=time -e 'print time'); nodocker test -no-color | tail -1; perl -MTime::HiRes=time -e "printf \"%.1f s\n\", time-$s"; done
sed -i '' '/mock_provider/d' tests/mailer.tftest.hcl; show "terraform test (no mock, no Docker)" nodocker test -no-color
cat > tests/mailer.tftest.hcl <<'X'
mock_provider "docker" {}
run "ids" {
  command = apply
  variables {
    env  = "prod"
    port = 8202
  }
  assert {
    condition     = docker_container.mail.id == "x"
    error_message = "This shows the id."
  }
}
X
show "terraform test (apply with a mock, prints the id)" nodocker test -no-color
cp ../../done/modules/mailer/tests/mailer.tftest.hcl tests/

at modules/mailer "a module with no required_providers"
perl -0pi -e 's/^terraform \{.*?\n\}\n\n//s' main.tf; cd ../../envs/test; rm -rf .terraform; show "terraform init" tf init -no-color; cp ../../done/modules/mailer/main.tf ../../modules/mailer/; tf init -no-color >/dev/null

at . "a module with versions, from a git repository"
mkdir "$W/shared"; cp -R done/modules/mailer "$W/shared/"; cd "$W/shared"; g() { git -c user.name=team -c user.email=team@example.com -c commit.gpgsign=false -c tag.gpgsign=false "$@"; }
g init -q -b main; g add .; g commit -qm one; g tag v1.0.0; sed -i '' 's/unless-stopped/always/' mailer/main.tf; g commit -qam two; g tag v1.1.0
cd "$W/mailer/envs/test"; printf '[safe]\n\tdirectory = *\n' > "$W/gitconfig"
gtf() { docker run --rm -i -e GIT_CONFIG_GLOBAL="$W/gitconfig" -e TF_PLUGIN_CACHE_DIR="$W/cache" -v "$W":"$W" -w "$PWD" -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }
src() { perl -pi -e "s!source = \"[^\"]*mailer(\\?ref=[^\"]*)?\"!source = \"git::file://$W/shared//mailer$1\"!" main.tf; }
src "?ref=v1.0.0"; grep mailer main.tf | back; show "terraform plan (no init)" gtf plan -no-color; show "terraform init" sh_tf gtf init -no-color; show "terraform plan (v1.0.0)" sh_tf gtf plan -no-color
src "?ref=v1.1.0"; show "terraform plan (v1.1.0, no init)" gtf plan -no-color; show "terraform init" sh_tf gtf init -no-color; show "terraform plan (v1.1.0)" sh_tf gtf plan -no-color
src ""; show "terraform init (no ref)" sh_tf gtf init -no-color; show "terraform plan (no ref: the newest)" sh_tf gtf plan -no-color
new test; rm moved.tf; rm -rf .terraform/modules; tf init -no-color >/dev/null

at envs/test "workspace"
show "terraform workspace new tryout" tf workspace new -no-color tryout; show "terraform workspace list" tf workspace list -no-color
show "terraform apply" sh_tf yes_tf apply; tf destroy -auto-approve >/dev/null 2>&1; tf workspace select default | back; find . -name '*.tfstate' | sort

at . "one folder, one state, two files of values"
mkdir one; cd one; sed 's#\.\./\.\./modules#../modules#; s/env  = "test"/env  = var.env/; s/port = 20341/port = var.port/' ../done/envs/test/main.tf > main.tf
printf '\nvariable "env" {}\nvariable "port" {}\n' >> main.tf; echo 'env = "test"
port = 20341' > test.tfvars; echo 'env = "prod"
port = 20342' > prod.tfvars; docker rm -f ${P}mailer-test ${P}mailer-prod >/dev/null; tf init -no-color >/dev/null
show "terraform apply -var-file=test.tfvars" sh_tf yes_tf apply -var-file=test.tfvars; show "terraform plan -var-file=prod.tfvars" sh_tf tf plan -no-color -var-file=prod.tfvars; tf destroy -auto-approve -var-file=test.tfvars >/dev/null

at . "two networks: the fault is loud"
old prod; cd envs/prod; tf init -no-color >/dev/null; yes_tf apply >/dev/null; sleep 1; show "curl (one network)" mail 20342
docker network disconnect ${P}tea-mail ${P}db-test; show "curl (db-test in another network)" mail 20342; show "docker logs mailer-prod" docker logs ${P}mailer-prod
