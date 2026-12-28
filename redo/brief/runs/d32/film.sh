#!/bin/bash
# The commands of the film, in its order. W=<empty folder> bash film.sh > film.log
. "$(dirname "$0")/lib.sh"
O=dfz-d32-tea-shop-20322
OUT2='cities=["oslo","rome"]'
cp "$LAB/main.tf" .; there main.tf
echo "## init, fmt, validate"; tf init -no-color | tail -8; show 'terraform fmt' tf fmt; show 'terraform validate' tf validate -no-color
echo; echo "## type and rule"
show "terraform plan -var='first_port=tea'" tf plan -no-color -var='first_port=tea'
show "terraform plan -var='first_port=80'" tf plan -no-color -var='first_port=80'
echo; echo "## the console"
for e in 'length(var.cities)' 'var.cities[0]' 'title("oslo")' 'var.first_port + 1' 'local.last_port' 'upper("oslo")'; do echo "> $e"; echo "$e" | tf console | back; done
echo; echo "## count"
show 'terraform apply      (yes)' yes_tf apply
show 'terraform output' tf output
show 'terraform state list' tf state list
show 'docker ps' ps3; city | back
echo; echo "## an order in Oslo"
show "docker exec tea-shop-8102 sh -c 'echo order 1042 > /orders.txt'" docker exec $O sh -c 'echo order 1042 > /orders.txt'
show 'docker exec tea-shop-8102 cat /orders.txt' docker exec $O cat /orders.txt
echo; echo "## Berlin goes out of the list"
show "terraform plan -var='$OUT2'" tf plan -no-color -var="$OUT2"
show "terraform apply -var='$OUT2'      (yes)" yes_tf apply -var="$OUT2"
show 'terraform state list' tf state list
show 'docker ps' ps3; city | back
for p in 20321 20322; do show "docker exec tea-shop-$p cat /orders.txt" docker exec dfz-d32-tea-shop-$p cat /orders.txt; done
echo; echo "## all three again (no -var)"
yes_tf apply 2>&1 | back | short
docker exec $O sh -c 'echo order 1042 > /orders.txt'; show 'docker ps' ps3; city | back
echo; echo "## for_each without moved"
cp "$LAB/named/main.tf" .; there main.tf
show 'terraform plan' tf plan -no-color
echo; echo "## for_each with moved"
cp "$LAB/named/moved.tf" .
show 'terraform plan' tf plan -no-color
show 'terraform apply      (yes)' yes_tf apply
show 'terraform state list' tf state list
show 'docker ps' ps3
echo; echo "## Berlin goes out of the map"
sed -i '' '/^    berlin/d' main.tf
show 'terraform plan' tf plan -no-color
show 'terraform apply      (yes)' yes_tf apply
show 'terraform state list' tf state list
show 'docker ps' ps3
show 'docker exec tea-shop-8102 cat /orders.txt' docker exec $O cat /orders.txt
show 'terraform destroy      (yes)' yes_tf destroy
