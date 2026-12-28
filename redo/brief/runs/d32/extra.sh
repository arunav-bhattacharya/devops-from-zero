#!/bin/bash
# The numbers of the figure (for_each), and Terraform in a real terminal (expect gives one). W=<empty folder> bash extra.sh > extra.log
. "$(dirname "$0")/lib.sh"
sum() { echo; echo "\$ $1"; shift; "$@" 2>&1 | back | short; }
cp "$LAB/named/main.tf" "$LAB/named/moved.tf" .; there main.tf; tf init -no-color >/dev/null; yes_tf apply >/dev/null
sum "for_each: take out rome" tf plan -no-color -var='cities={berlin=20321,oslo=20322}'
sum "for_each: take out oslo" tf plan -no-color -var='cities={berlin=20321,rome=20323}'
sum "for_each: take out berlin" tf plan -no-color -var='cities={oslo=20322,rome=20323}'
yes_tf destroy >/dev/null
echo; echo "## moved and a new port for oslo at the same time"
cp "$LAB/main.tf" .; there main.tf; rm moved.tf; yes_tf apply >/dev/null; cp "$LAB/named/main.tf" "$LAB/named/moved.tf" .; there main.tf
sum "terraform plan" tf plan -no-color -var='cities={berlin=20321,oslo=20325,rome=20323}'
yes_tf destroy >/dev/null
echo; echo "## the function of the page, with -it, in a real terminal"
cat > run.exp <<'X'
set timeout 60
log_user 1
spawn bash --norc -c {terraform() { docker run --rm -it -v "$PWD":/work -w /work -v /var/run/docker.sock:/var/run/docker.sock hashicorp/terraform:1.17.3 "$@"; }; terraform apply -no-color; terraform console; terraform plan -no-color -var='cities={berlin=20321}' -out=tfplan >/dev/null; terraform show -json tfplan | jq '[.resource_changes[] | select(.change.actions | index("delete"))] | length'; terraform destroy -no-color}
expect "Enter a value:" { send "yes\r" }
expect "> " { send "length(var.cities)\r" }
expect "3" { }
expect "> " { send "exit\r" }
expect "Enter a value:" { send "yes\r" }
expect eof
X
expect run.exp 2>&1 | tr -d '\r' | back | perl -pe 's/\x08+//g; s/\e\[[0-9]*J//g' > raw.txt; grep -E '^(Plan|Apply|Destroy|Error|spawn)|^ ?[0-9]+$|Enter a value|cannot attach|parse error|^2$|exit *2?$' raw.txt | cut -c1-90
