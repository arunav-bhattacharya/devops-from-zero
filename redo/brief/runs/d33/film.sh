#!/bin/bash
# The commands of the film, in its order. W=<empty folder> bash film.sh > film.log 2>&1
. "$(dirname "$0")/lib.sh"
docker network create $NET >/dev/null
echo "## before: the setup of Tom, and the orders of the morning"
copy tom
show "terraform init" tf init -no-color
show "terraform apply" yes_tf apply
PET1=$(tf output -raw database | sed "s/${P}tea-db-//"); A=${P}tea-db-$PET1; ready $A
sed -i '' "s/^DB_HOST=.*/DB_HOST=$A/" shop.env
show "ls -a" ls -a
for o in "1038 Assam" "1039 Sencha" "1040 Earl Grey" "1041 Rooibos"; do ./shop.sh order ${o%% *} "${o#* }"; done
show "./shop.sh list" ./shop.sh list

copy zoe; at zoe "morning: the folder of Zoe from Git, with no state"
show "ls -a" ls -a
show "terraform init" tf init -no-color
sed -i '' 's/memory      = 256/memory      = 512/' main.tf
show "terraform state list" tf state list
show "terraform apply" yes_tf apply
PET2=$(tf output -raw database | sed "s/${P}tea-db-//"); B=${P}tea-db-$PET2; ready $B
show "docker ps" dbs
echo; echo "(the settings of the shop get the new address)"
cp ../../tom/orders-db/shop.env shop.env; cat shop.env | back; sed -i '' "s/^DB_HOST=.*/DB_HOST=$B/" shop.env; cat shop.env | back
for o in "1042 Darjeeling" "1043 Green tea" "1044 Chai"; do ./shop.sh order ${o%% *} "${o#* }"; done
show "./shop.sh list tea-db-calm-owl" ./shop.sh list $A
show "./shop.sh list" ./shop.sh list

at tom "what is the state"
show "terraform state list" tf state list
show "terraform state show docker_container.main" tf state show -no-color docker_container.main
show "terraform state show random_pet.name" tf state show -no-color random_pet.name
show "docker ps --no-trunc" docker ps --no-trunc --filter name=${P}tea-db --format '{{.ID}}  {{.Names}}'
at zoe "the same address, another id"
show "terraform state show docker_container.main" tf state show -no-color docker_container.main
show "terraform state show random_pet.name" tf state show -no-color random_pet.name

at tom "plain text"
show "grep PASSWORD terraform.tfstate" grep PASSWORD terraform.tfstate
show "head terraform.tfstate" head -8 terraform.tfstate
show "terraform plan (refresh)" tf plan -no-color

at zoe "first repair"
sed -i '' "s/^DB_HOST=.*/DB_HOST=$A/" shop.env
copyit() { docker exec $B pg_dump -U postgres --data-only -t orders postgres | docker exec -i $A psql -U postgres; }
show "docker exec tea-db-brave-fox pg_dump ... | docker exec -i tea-db-calm-owl psql -U postgres" copyit
show "./shop.sh list" ./shop.sh list
show "terraform destroy" yes_tf destroy
show "docker ps" dbs
show "ls -a" ls -a

at tom "moved"
sed -i '' 's/docker_container" "main"/docker_container" "db"/; s/docker_container.main/docker_container.db/' main.tf
show "terraform plan" tf plan -no-color
cp later/moved.tf .
show "terraform plan" tf plan -no-color
show "terraform apply" yes_tf apply
show "terraform state list" tf state list
show "docker ps" dbs

at tom "import"
ID=$(docker network inspect -f '{{.Id}}' $NET); echo "$ID"
sed "s/PUT-THE-ID-HERE/$ID/" later/network.tf > network.tf
show "terraform plan" tf plan -no-color
show "terraform apply" yes_tf apply
show "terraform state list" tf state list

at tom "drift"
show "docker update --restart no tea-db-calm-owl" docker update --restart no $A
show "terraform plan -refresh-only" tf plan -refresh-only -no-color
show "terraform plan" tf plan -no-color
show "terraform apply" yes_tf apply
show "docker inspect" docker inspect -f '{{.HostConfig.RestartPolicy.Name}}' $A

at tom "backend"
docker run -d --name ${P}tea-state --network $NET --network-alias ${P}tea-server -e POSTGRES_PASSWORD=practice-only -e POSTGRES_DB=state postgres:18 >/dev/null; ready ${P}tea-state
export PG_CONN_STR="$CONN"
cp later/backend.tf .
show "terraform plan" tf plan -no-color
show "terraform init -migrate-state" yes_tf init -migrate-state
show "terraform state list" tf state list
show "ls -l" bash -c "ls -lA | awk 'NR>1 {print \$5, \$9}'"
show "the table of the states" docker exec ${P}tea-state psql -U postgres -d state -c "select id, name, length(data) from terraform_remote_state.states"

cp main.tf moved.tf backend.tf network.tf ../../zoe/orders-db/
at zoe "the shared state"
show "terraform init" tf init -no-color
show "terraform state list" tf state list
show "terraform plan" tf plan -no-color

at tom "lock"
(sleep 60; echo no) | tf apply -no-color -var db_password=other > "$W/held.log" 2>&1 &
sleep 25
at zoe "Zoe at the same time"
show "terraform plan" tf plan -no-color
wait
back < "$W/held.log" | tail -8

at zoe "the small change"
sed -i '' 's/memory      = 256/memory      = 512/' main.tf
show "terraform plan" tf plan -no-color
show "terraform apply" yes_tf apply
show "docker inspect" docker inspect -f '{{.HostConfig.Memory}}' $A
show "docker ps" dbs
show "./shop.sh list" ./shop.sh list
at tom "Tom takes main.tf from Git"
cp ../../zoe/orders-db/main.tf .
show "terraform plan" tf plan -no-color
