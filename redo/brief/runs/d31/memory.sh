#!/bin/bash
# A plan is no promise: memory = 128 on a container that exists. W=<empty folder> bash memory.sh > memory.log
. "$(dirname "$0")/lib.sh"
N=dfz-d31-tea-shop; cp "$LAB/main.tf" .; there main.tf; tf init -no-color >/dev/null; tf apply -auto-approve -no-color >/dev/null
sed -i '' 's/^  image = docker_image.nginx.image_id/&\
  memory = 128/' main.tf
tf plan -no-color 2>&1 | back | grep -E '^Plan|~'
show 'terraform apply      (yes)' bash -c "$(declare -f tf); echo yes | tf apply -no-color 2>&1 | tail -12"
show 'terraform plan      (after the error)' bash -c "$(declare -f tf); tf plan -no-color 2>&1 | grep -E '^Plan|^No|~|#'"
docker inspect -f 'memory {{.HostConfig.Memory}} swap {{.HostConfig.MemorySwap}}' $N
show 'docker rm -f tea-shop, then terraform apply' bash -c "$(declare -f tf); docker rm -f $N; echo yes | tf apply -no-color 2>&1 | tail -2"
docker inspect -f 'memory {{.HostConfig.Memory}} swap {{.HostConfig.MemorySwap}}' $N
tf destroy -auto-approve -no-color | tail -1
