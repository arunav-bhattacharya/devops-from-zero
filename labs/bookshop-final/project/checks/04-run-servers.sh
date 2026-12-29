#!/bin/bash
# The servers outside of the cluster are equal to the files in infra/.
. checks/lib.sh
out=$(terraform -chdir=infra plan -detailed-exitcode -no-color -input=false -lock=false); code=$?
[ $code = 2 ] && stop "$(grep -o 'Plan: .*' <<< "$out")"
[ $code = 0 ] || stop "no plan yet: terraform init did not run"
echo "no changes: $(terraform -chdir=infra state list | grep -c docker_container) of our servers fit the files"
