#!/bin/bash
# What docker ps shows for the container of Terraform. W=<empty folder> bash ps.sh > ps.log
. "$(dirname "$0")/lib.sh"
cp "$LAB/main.tf" .; there main.tf; tf init -no-color >/dev/null; tf apply -auto-approve -no-color >/dev/null
show 'docker ps' docker ps --filter name=dfz-d31-
tf destroy -auto-approve -no-color | tail -1
