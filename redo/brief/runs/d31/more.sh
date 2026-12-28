#!/bin/bash
# The other runs: times, data, a change by hand, the signs of five changes, faults. W=<empty folder> bash more.sh > more.log
. "$(dirname "$0")/lib.sh"
N=dfz-d31-tea-shop
short() { grep -E '^(Plan|No changes|Apply|Destroy|Error|Success|Saved)|^  # |forces replacement|^ +[~+-]+ (restart|name|memory|external|content) |^Error' | grep -v unchanged; }
plan() { echo; echo "\$ $1"; tf plan -no-color 2>&1 | back | short; }
cp "$LAB/main.tf" . ; there main.tf
tf init -no-color >/dev/null
echo "## the answer no"; echo; echo "\$ terraform apply      (no)"; echo no | tf apply -no-color 2>&1 | tail -4
tf apply -auto-approve -no-color >/dev/null; cp .terraform.lock.hcl ../lock.txt
echo; echo "## the size of the folder"; du -sh .terraform; echo; cat .terraform.lock.hcl | cut -c1-60

echo; echo "## the container is lost: rm -f, then apply (3 runs, with the start of the terraform container)"
for i in 1 2 3; do docker rm -f $N >/dev/null; a=$(now); tf apply -auto-approve -no-color >/dev/null; until curl -s localhost:20310 >/dev/null; do sleep .05; done; b=$(now); python3 -c "print(f'run $i: {$b-$a:.1f} s until the page answers')"; done

echo; echo "## the data in the container"
show 'docker exec tea-shop sh -c "echo order 1042 > /orders.txt"' docker exec $N sh -c "echo order 1042 > /orders.txt"
show 'docker exec tea-shop cat /orders.txt' docker exec $N cat /orders.txt
docker rm -f $N >/dev/null; tf apply -auto-approve -no-color >/dev/null
show 'docker exec tea-shop cat /orders.txt      (after rm -f and apply)' docker exec $N cat /orders.txt

echo; echo "## a change by hand"
show 'docker update --restart always tea-shop' docker update --restart always $N
plan 'terraform plan'
tf apply -auto-approve -no-color 2>&1 | back | short
show 'docker inspect (restart)' docker inspect -f '{{.HostConfig.RestartPolicy.Name}}' $N
show 'docker stop tea-shop' docker stop $N
plan 'terraform plan      (the container is stopped)'
tf apply -auto-approve -no-color 2>&1 | back | short

echo; echo "## the sign of each change"
cp main.tf ../ok.tf
try() { echo; echo "# $1"; cp ../ok.tf main.tf; sed -i '' "$2" main.tf; tf plan -no-color 2>&1 | back | short; }
try 'memory = 128' 's/^  image = docker_image.nginx.image_id/&\
  memory = 128/'
try 'restart = "always"' 's/^  image = docker_image.nginx.image_id/&\
  restart = "always"/'
try 'external = 8091' 's/external = 20310/external = 20311/'
try 'the text of the page' 's/is open/is open again/'
try 'name = "tea-shop-2"' 's/"dfz-d31-tea-shop"/"dfz-d31-tea-shop-2"/'
echo; echo "# no container block"; sed -n '1,16p' ../ok.tf > main.tf; tf plan -no-color 2>&1 | back | short

echo; echo "## faults that validate finds"
cp ../ok.tf main.tf; sed -i '' 's/docker_image.nginx.image_id/docker_image.ngnix.image_id/' main.tf
show 'terraform validate' tf validate -no-color
cp ../ok.tf main.tf; sed -i '' 's/external = 20310/extern   = 20310/' main.tf
show 'terraform validate' tf validate -no-color
cp ../ok.tf main.tf; sed -i '' 's/nginx:1.28/nginx:1.2888/' main.tf
show 'terraform validate      (an image that does not exist)' tf validate -no-color

echo; echo "## a saved plan"
cp ../ok.tf main.tf; sed -i '' 's/external = 20310/external = 20311/' main.tf
tf plan -no-color -out=tfplan 2>&1 | back | tail -5
echo; echo "\$ terraform apply tfplan"; tf apply -no-color tfplan 2>&1 | back
tf plan -no-color -out=tfplan >/dev/null 2>&1; sed -i '' 's/20311/20310/' main.tf; tf plan -no-color -out=tfplan2 >/dev/null; tf apply -auto-approve -no-color >/dev/null
show 'terraform apply tfplan2      (the state is newer than the plan)' tf apply -no-color tfplan2
tf destroy -auto-approve -no-color >/dev/null

echo; echo "## the office: only main.tf and the lock file (3 runs)"
for i in 1 2 3; do rm -rf ../office; mkdir ../office; cp ../ok.tf ../office/main.tf; cp .terraform.lock.hcl ../office/; cd ../office; a=$(now); tf init -no-color > init.txt; b=$(now); tf apply -auto-approve -no-color > apply.txt; until curl -s localhost:20310 >/dev/null; do sleep .05; done; c=$(now); python3 -c "print(f'run $i: init {$b-$a:.1f} s, apply {$c-$b:.1f} s')"; grep -h '^Apply' apply.txt; curl -s localhost:20310; [ $i = 3 ] || tf destroy -auto-approve -no-color >/dev/null; cd ../$(basename "$W"); done
echo; echo "## the same setup from a second folder without the state, while the container is there"
rm -rf ../second; mkdir ../second; cp ../ok.tf ../second/main.tf; cd ../second; tf init -no-color >/dev/null; show 'terraform apply      (yes)' bash -c "$(declare -f tf); echo yes | tf apply -no-color 2>&1 | tail -9"
cd ../office; tf destroy -auto-approve -no-color | tail -1
