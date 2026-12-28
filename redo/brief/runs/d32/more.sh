#!/bin/bash
# The other runs: sources of a value, expressions, types, other removals, names with the city, guards. W=<empty folder> bash more.sh > more.log
. "$(dirname "$0")/lib.sh"
sum() { echo; echo "\$ $1"; shift; "$@" 2>&1 | back | short; }
con() { echo "> $1"; echo "$1" | tf console 2>&1 | back; }
reset() { cp "$1" main.tf; there main.tf; rm -f moved.tf; }
N="$LAB/named/main.tf"; C="$LAB/main.tf"
reset "$C"; tf init -no-color >/dev/null

echo "## which source of a value wins (first_port, each source added to the ones before)"
val() { echo 'var.first_port' | docker run --rm -i ${E:-} -v "$PWD":/work -w /work hashicorp/terraform:1.17.3 console "$@"; }
echo "default: $(val | back)"
E="-e TF_VAR_first_port=9001"; echo "+ TF_VAR_first_port=9001: $(val)"
echo 'first_port = 9002' > terraform.tfvars; echo "+ terraform.tfvars 9002: $(val)"
echo 'first_port = 9003' > team.auto.tfvars; echo "+ team.auto.tfvars 9003: $(val)"
echo "+ -var first_port=9004: $(val -var first_port=9004)"
rm terraform.tfvars team.auto.tfvars; E=

echo; echo "## expressions"
for e in 'var.cities[2]' 'var.cities[3]' '"tea-shop-${8101 + 1}"' '"8101" + 1' '"tea" + 1' 'length(var.cities) > 2 ? "many" : "few"' '[for c in var.cities : upper(c)]' '{ for i, c in var.cities : c => 8101 + i }' 'toset(["oslo", "berlin", "oslo"])' 'contains(var.cities, "oslo")' 'type(var.cities)'; do con "$e"; done

echo; echo "## types"
sum "terraform plan -var='cities=berlin'" tf plan -no-color -var='cities=berlin'
show "terraform plan -var='cities=berlin' (all)" bash -c "$(declare -f tf); tf plan -no-color -var='cities=berlin' | tail -14"
show "terraform plan -var='cities=[8101]' (a number in a list of texts)" bash -c "$(declare -f tf); tf plan -no-color -var='cities=[8101]' | grep CITY"
sed -i '' '/default = \["berlin/d' main.tf; show 'terraform plan -input=false      (no default)' tf plan -no-color -input=false
reset "$C"

echo; echo "## count: other changes of the list"
yes_tf apply >/dev/null; show 'terraform output -raw ports' tf output -raw ports; echo; show 'terraform output -json' tf output -json
sum "take out the last one (rome)" tf plan -no-color -var='cities=["berlin","oslo"]'
sum "take out the middle one (oslo)" tf plan -no-color -var='cities=["berlin","rome"]'
sum "add madrid at the end" tf plan -no-color -var='cities=["berlin","oslo","rome","madrid"]'
sum "add madrid at the start" tf plan -no-color -var='cities=["madrid","berlin","oslo","rome"]'
show "the reason for [2]" bash -c "$(declare -f tf); tf plan -no-color -var='cities=[\"oslo\",\"rome\"]' | grep -A1 'shop\[2\] will'"

echo; echo "## guard 1: a saved plan and jq"
tf plan -no-color -var='cities=["oslo","rome"]' -out=tfplan >/dev/null
tf show -json tfplan > plan.json
show "jq: addresses that go" jq -r '.resource_changes[] | select(.change.actions | index("delete")) | .address' plan.json
show "jq: how many" jq '[.resource_changes[] | select(.change.actions | index("delete"))] | length' plan.json
echo; echo "## guard 2: prevent_destroy"
sed -i '' 's/^  ports {/  lifecycle {\
    prevent_destroy = true\
  }\
\
  ports {/' main.tf
show "terraform plan -var='cities=[\"oslo\",\"rome\"]'" bash -c "$(declare -f tf); tf plan -no-color -var='cities=[\"oslo\",\"rome\"]' | grep -A40 '^Error' "
show "exit code" bash -c "$(declare -f tf); tf plan -no-color -var='cities=[\"oslo\",\"rome\"]' >/dev/null 2>&1; echo \$?"

echo; echo "## for_each"
reset "$N"; cp "$LAB/named/moved.tf" .; yes_tf apply >/dev/null; rm moved.tf
sum "moved.tf removed after the apply" tf plan -no-color
sum "one more city" tf plan -no-color -var='cities={berlin=20321,oslo=20322,rome=20323,madrid=20324}'
sum "one more city, first in the map" tf plan -no-color -var='cities={amsterdam=20324,berlin=20321,oslo=20322,rome=20323}'
sum "a new key for the same server (oslo -> oslo-north)" tf plan -no-color -var='cities={berlin=20321,oslo-north=20322,rome=20323}'
sum "a new port for oslo" tf plan -no-color -var='cities={berlin=20321,oslo=20325,rome=20323}'
show "a port of 80" bash -c "$(declare -f tf); tf plan -no-color -var='cities={berlin=80}' | grep -A9 '^Error'"
sed 's/for_each = var.cities$/for_each = ["berlin", "oslo"]/' main.tf > x && cp main.tf ok.txt && mv x main.tf; show 'terraform validate      (for_each = ["berlin", "oslo"])' tf validate -no-color
sed 's/for_each = var.cities$/for_each = toset([docker_image.nginx.image_id])/' ok.txt > main.tf; docker rm -f $(docker ps -aq --filter name=dfz-d32-) >/dev/null; rm -f terraform.tfstate*; show 'terraform plan      (keys from a thing that does not exist yet)' bash -c "$(declare -f tf); tf plan -no-color | grep -A25 '^Error'"
cp ok.txt main.tf; rm ok.txt

echo; echo "## count as a switch"
mkdir ../switch$$; cd ../switch$$; cp ../$(basename "$W")/.terraform.lock.hcl .; cat > main.tf <<'T'
terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.7"
    }
  }
}

variable "test_shop" {
  type    = bool
  default = false
}

resource "docker_container" "test" {
  count = var.test_shop ? 1 : 0
  name  = "dfz-d32-tea-shop-test"
  image = "nginx:1.28"
}
T
tf init -no-color >/dev/null; sum 'terraform plan' tf plan -no-color; sum "terraform plan -var='test_shop=true'" tf plan -no-color -var='test_shop=true'
cd "$W"; rm -rf ../switch$$

echo; echo "## the city in the name of the container, with count: apply without Berlin, 8 runs"
reset "$C"; sed -i '' 's/name  = "dfz.*/name  = "dfz-d32-tea-shop-${var.cities[count.index]}"/' main.tf; rm -f terraform.tfstate*
for i in 1 2 3 4 5 6 7 8; do yes_tf apply >/dev/null 2>&1; yes_tf apply -var='cities=["oslo","rome"]' > out.txt 2>&1; echo "run $i: $(grep -cE '^Error' out.txt) errors, $(grep '^Apply' out.txt)"; grep -hE 'Conflict' out.txt | back | cut -c1-150 | head -1; yes_tf destroy >/dev/null 2>&1; clean; rm -f terraform.tfstate*; done
