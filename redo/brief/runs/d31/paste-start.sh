#!/bin/bash
# Does the shop answer when curl comes directly after terraform apply (parts 4, 6, 7 and 8 of the page)? W=<empty folder> bash paste-start.sh > paste-start.log
. "$(dirname "$0")/lib.sh"
cp "$LAB/main.tf" .; there main.tf; tf init -no-color >/dev/null
echo "# d31: curl directly after the end of terraform apply, 10 times (28 December 2026)"
for i in 1 2 3 4 5 6 7 8 9 10; do docker rm -f dfz-d31-tea-shop >/dev/null 2>&1; tf apply -auto-approve -no-color 2>&1 | grep -E '^docker_container.*complete' | back | sed 's/ \[id.*//'; curl -sS localhost:20310 2>&1 | back; done
tf destroy -auto-approve -no-color | tail -1
