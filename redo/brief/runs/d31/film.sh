#!/bin/bash
# The commands of the film, in its order. W=<empty folder> bash film.sh > film.log
. "$(dirname "$0")/lib.sh"
N=dfz-d31-tea-shop
echo "## the script: two times docker run"
show 'docker run -d --name tea-shop -p 8090:80 nginx:1.28' docker run -d --name $N -p 20310:80 nginx:1.28
show 'docker run -d --name tea-shop -p 8090:80 nginx:1.28' docker run -d --name $N -p 20310:80 nginx:1.28
show 'docker rm -f tea-shop' docker rm -f $N
echo; echo "## init, fmt, validate"
cp "$LAB/main.tf" . ; there main.tf
show 'terraform init' tf init -no-color
show 'ls -A' ls -A
sed -i '' 's/  name  = "dfz/  name = "dfz/' main.tf
show 'terraform fmt      (one space was wrong)' tf fmt -no-color
show 'terraform validate' tf validate -no-color
echo; echo "## plan, apply"
show 'terraform plan' tf plan -no-color
show 'docker ps' docker ps --filter name=dfz-d31- --format 'table {{.ID}}\t{{.Names}}\t{{.Status}}'
show 'terraform apply      (yes)' bash -c "$(declare -f tf); echo yes | tf apply -no-color"
show 'curl localhost:8090' curl -sS localhost:20310
echo; echo "## the state"
show 'ls -A' ls -A
show 'terraform state list' tf state list
show "docker ps --no-trunc" docker ps --no-trunc --filter name=dfz-d31- --format 'table {{.ID}}\t{{.Names}}'
show 'jq (name and id in terraform.tfstate)' jq -r '.resources[] | "\(.type).\(.name) \(.instances[0].attributes.id)"' terraform.tfstate
echo; echo "## the same command again"
show 'terraform apply' tf apply -no-color
echo; echo "## small change: restart"
sed -i '' 's/^  image = docker_image.nginx.image_id/&\n  restart = "unless-stopped"/' main.tf; tf fmt >/dev/null; cat main.tf | sed -n 17,32p | back
show 'terraform apply      (yes)' bash -c "$(declare -f tf); echo yes | tf apply -no-color"
show 'docker ps' docker ps --no-trunc --filter name=dfz-d31- --format 'table {{.ID}}\t{{.Names}}\t{{.Status}}\t{{.Ports}}'
echo; echo "## large change: the port"
sed -i '' 's/external = 20310/external = 20311/' main.tf
show 'terraform apply      (yes)' bash -c "$(declare -f tf); echo yes | tf apply -no-color"
show 'docker ps' docker ps --no-trunc --filter name=dfz-d31- --format 'table {{.ID}}\t{{.Names}}\t{{.Status}}\t{{.Ports}}'
show 'curl localhost:8091' curl -sS localhost:20311
echo; echo "## the server is gone"
docker run -d --name dfz-d31-by-hand nginx:1.28 >/dev/null
show 'docker rm -f tea-shop' docker rm -f $N
show 'curl localhost:8091' curl -sS localhost:20311
show 'terraform apply      (yes)' bash -c "$(declare -f tf); echo yes | tf apply -no-color"
show 'curl localhost:8091' curl -sS localhost:20311
echo; echo "## destroy, with one more container that was started by hand"
show 'terraform destroy      (yes)' bash -c "$(declare -f tf); echo yes | tf destroy -no-color"
show 'docker ps -a' docker ps -a --filter name=dfz-d31- --format 'table {{.Names}}\t{{.Status}}'
show 'cat terraform.tfstate' cat terraform.tfstate
