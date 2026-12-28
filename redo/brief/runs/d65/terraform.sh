#!/bin/bash
# In a copy of labs/check-the-answer: terraform 1.17.3 (container) on each draft, no account. Real plans go to <draft>/plan.json.
terraform() { echo "\$ terraform $*" >&2; docker run --rm --name dfz-d65-tf -e CHECKPOINT_DISABLE=1 -v "$PWD":/work -w /work hashicorp/terraform:1.17.3 "$@"; }
cp draft-1/report.tf .; terraform init -no-color; echo "[exit $?]"
for d in wrong-name draft-1 draft-2 draft-3 old-form port-22; do
  echo "## $d"; cp $d/report.tf .
  terraform fmt -check -diff -no-color report.tf; echo "[exit $?]"
  terraform validate -no-color; r=$?; echo "[exit $r]"
  if [ $r = 0 ]; then
    terraform plan -no-color -out=plan.out; echo "[exit $?]"
    terraform show -json plan.out > $d/plan.json; echo "[exit $?]"
  fi
done
