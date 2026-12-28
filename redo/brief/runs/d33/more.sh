#!/bin/bash
# The other facts of the page. W=<empty folder> bash more.sh > more.log 2>&1
. "$(dirname "$0")/lib.sh"
s() { echo; echo "\$ $1"; shift; "$@" 2>&1 | back | perl -pe 's/\[id=.*?\]/[id=...]/' | grep -vE '^\s*$|Refreshing state' | grep -E "${KEEP:-.}"; local c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
K='^(Plan|No changes|Apply|Destroy|Error|Outputs|database)|^  # |forces|moved|mport|restart |│|Conflict|in use|Warning|Creation complete|Destruction complete|ID:|Who|Operation|Path'
docker network create $NET >/dev/null
copy tom; tf init -no-color >/dev/null; yes_tf apply >/dev/null
PET1=$(tf output -raw database | sed "s/${P}tea-db-//"); A=${P}tea-db-$PET1; ready $A

echo "## a. sensitive: hidden in the plan, not in the state"
s "terraform show | grep env" bash -c "$(declare -f tf); $(declare -p PWD NET); tf show -no-color | grep ' env '"
s "grep PASSWORD terraform.tfstate" grep PASSWORD terraform.tfstate

echo; echo "## b. two runs in one folder: the local lock"
(sleep 25; echo no) | tf apply -destroy -no-color >/dev/null 2>&1 & sleep 12
KEEP=$K s "terraform plan" tf plan -no-color; ls -a | grep lock; cat .terraform.tfstate.lock.info | back; echo; wait

echo; echo "## c. apply -refresh-only does not change the file"
docker update --restart no $A >/dev/null
KEEP=$K s "terraform apply -refresh-only" yes_tf apply -refresh-only
s "terraform state show ... | grep restart" bash -c "$(declare -f tf); $(declare -p PWD NET); tf state show -no-color docker_container.main | grep 'restart '"
KEEP=$K s "terraform plan" tf plan -no-color
yes_tf apply >/dev/null

echo; echo "## d. state rm, then import of the container"
ID=$(docker inspect -f '{{.Id}}' $A)
s "terraform state rm docker_container.main" tf state rm docker_container.main
s "docker ps" dbs
KEEP=$K s "terraform plan" tf plan -no-color
KEEP=$K s "terraform apply" yes_tf apply
printf 'import {\n  to = docker_container.main\n  id = "%s"\n}\n' "$ID" > adopt.tf
s "terraform plan with import" tf plan -no-color
printf 'import {\n  to = docker_container.main\n  id = "%s"\n}\n' "$A" > adopt.tf
KEEP=$K s "terraform plan, import with the name" tf plan -no-color
printf 'import {\n  to = docker_container.main\n  id = "%s"\n}\n' "$ID" > adopt.tf
cp main.tf main.keep
perl -0pi -e 's/  networks_advanced/  lifecycle {\n    ignore_changes = [env, volumes, networks_advanced]\n  }\n\n  networks_advanced/' main.tf
KEEP=$K s "terraform plan, import with ignore_changes" tf plan -no-color
KEEP=$K s "terraform apply" yes_tf apply
s "docker ps" dbs
cp main.keep main.tf; rm adopt.tf main.keep
KEEP=$K s "terraform plan, with the old main.tf" tf plan -no-color

echo; echo "## e. import of the network by its name, and the block after the apply"
sed "s/PUT-THE-ID-HERE/$NET/" later/network.tf > network.tf
KEEP=$K s "terraform plan, name in place of the id" tf plan -no-color
sed "s/PUT-THE-ID-HERE/$(docker network inspect -f '{{.Id}}' $NET)/" later/network.tf > network.tf
KEEP=$K s "terraform apply" yes_tf apply
sed -i '' '1,5d' network.tf; cat network.tf | back
KEEP=$K s "terraform plan without the import block" tf plan -no-color
printf 'removed {\n  from = docker_network.tea\n  lifecycle {\n    destroy = false\n  }\n}\n' > network.tf
s "terraform plan with a removed block" tf plan -no-color
rm network.tf
KEEP=$K s "terraform plan without the network in the files" tf plan -no-color

echo; echo "## f. the state is lost"
mv terraform.tfstate keep.tfstate; ls -a | grep tfstate
KEEP=$K s "terraform plan" tf plan -no-color
mv keep.tfstate terraform.tfstate
KEEP=$K s "terraform plan with the state again" tf plan -no-color
s "serial of the state and of the backup" grep '"serial"' terraform.tfstate terraform.tfstate.backup

echo; echo "## g. the shared state: two states meet"
copy zoe; tf init -no-color >/dev/null; yes_tf apply >/dev/null
PET2=$(tf output -raw database | sed "s/${P}tea-db-//"); B=${P}tea-db-$PET2
docker run -d --name ${P}tea-state --network $NET --network-alias ${P}tea-server -e POSTGRES_PASSWORD=practice-only -e POSTGRES_DB=state postgres:18 >/dev/null; ready ${P}tea-state
export PG_CONN_STR="$CONN"
at tom "Tom goes first"; cp later/backend.tf .; yes_tf init -migrate-state >/dev/null
s "terraform state pull | head -5" bash -c "$(declare -f tf); $(declare -p PWD NET PG_CONN_STR); tf state pull | head -5"
at zoe "Zoe has a full state of her own"; cp later/backend.tf .
s "terraform init" bash -c "$(declare -f tf); $(declare -p PWD NET PG_CONN_STR); tf init -no-color </dev/null"
s "terraform init -migrate-state, answer no" bash -c "$(declare -f tf); $(declare -p PWD NET PG_CONN_STR); echo no | tf init -migrate-state -no-color"
KEEP=. s "terraform init -reconfigure" bash -c "$(declare -f tf); $(declare -p PWD NET PG_CONN_STR); tf init -reconfigure -no-color | head -6"
s "terraform output" tf output -no-color
ls -la | grep tfstate | awk '{print $5, $9}'

echo; echo "## h. the lock"
cd "$W/tom/orders-db"; (sleep 30; echo no) | tf apply -destroy -no-color >/dev/null 2>&1 & sleep 12
cd "$W/zoe/orders-db"
KEEP=$K s "terraform plan" tf plan -no-color
KEEP="$K" s "terraform plan -lock-timeout=60s" tf plan -no-color -lock-timeout=60s; wait
echo; echo "a run that is killed"
cd "$W/tom/orders-db"; (sleep 30) | docker run --name ${P}held --rm -i --network $NET -e PG_CONN_STR="$PG_CONN_STR" -e PGUSER=postgres -e PGPASSWORD=practice-only -v "$PWD":/work -w /work -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 apply -destroy -no-color >/dev/null 2>&1 & sleep 12
cd "$W/zoe/orders-db"
KEEP='^(Error|No changes|Plan)' s "terraform plan, before the kill" tf plan -no-color
docker kill ${P}held >/dev/null; sleep 1
KEEP='^(Error|No changes|Plan)' s "terraform plan, after the kill" tf plan -no-color; wait
echo; echo "with -lock=false while Tom runs"
s "the locks in postgres" docker exec ${P}tea-state psql -U postgres -d state -tc "select count(*) from pg_locks where locktype='advisory'"
s "a copy" bash -c "$(declare -f tf); $(declare -p PWD NET PG_CONN_STR); tf state pull > copy.tfstate; grep -c PASSWORD copy.tfstate"
