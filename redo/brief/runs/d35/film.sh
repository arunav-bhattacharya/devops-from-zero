#!/usr/bin/env bash
# The commands of the film in their order, with a practice AWS (moto). W=<folder> bash film.sh > film.log
. "$(dirname "$0")/lib.sh"; fresh
at . "step 2: the name of the old bucket stands in no change"
git init -q -b main; git add -A; git -c user.name=Peter -c user.email=peter@example.com commit -qm "The shop"
show "git log --oneline -S teashop-invoices-old"
at bucket "step 8: who am I"
show "aws sts get-caller-identity"
at bucket "step 9: the private bucket"
show "terraform init"; show "terraform plan"; show "echo yes | terraform apply"
show "aws s3 cp ../invoice-2207.txt s3://$B/2207.txt"
show "curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:20350/$B/2207.txt"
at access "step 10: the state bucket and the roles, from the laptop"
show "terraform init"; show "echo yes | terraform apply"
at bucket "step 10: the state moves"
cp ../later/backend.tf .
show "echo yes | terraform init -migrate-state"
show "aws s3 ls s3://teashop-state-123456789012"; show "wc -c terraform.tfstate terraform.tfstate.backup"; show "terraform plan"
at bucket "step 11: the lock. A first apply waits for its yes, a second run starts"
cp ../later/old-versions.tf .
( (sleep 45; echo no) | terraform apply > ../first.log 2>&1 ) & sleep 25
show "aws s3 ls s3://teashop-state-123456789012"; show "terraform plan"; wait; rm old-versions.tf
show "aws s3 ls s3://teashop-state-123456789012"
at . "step 17: a switch is off in the file"
perl -pi -e 's/(block_public_policy +)= true/$1= false/' bucket/main.tf
show "trivy config --quiet --severity HIGH,CRITICAL --exit-code 1 bucket"
cd bucket; show "terraform test"; cd ..; git checkout -q bucket/main.tf
show "trivy config --quiet --severity HIGH,CRITICAL --exit-code 1 bucket"
at bucket "step 18: the change of the pull request"
cp ../later/old-versions.tf .
show "terraform fmt -check -recursive .."; show "terraform validate"; show "terraform test"
show "terraform plan"; show "echo yes | terraform apply"
at bucket "step 20: opened by hand"
show "aws s3api put-public-access-block --bucket $B --public-access-block-configuration $OLD"
show "terraform plan"; show "terraform plan -detailed-exitcode > /dev/null"
show "echo yes | terraform apply"; show "terraform plan -detailed-exitcode"
at bucket "step 22: the end"
show "echo yes | terraform destroy"
show "aws s3api get-public-access-block --bucket $B"; show "aws s3 ls s3://$B"
