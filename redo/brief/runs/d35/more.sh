#!/usr/bin/env bash
# The facts of the page that the film does not show. W=<folder> bash more.sh > more.log
. "$(dirname "$0")/lib.sh"; fresh
export TF_CLI_ARGS="-no-color"
quiet() { grep -vE 'Refreshing|Reading|Read complete|^$|^─|^Note: You|^guarantee'; }
( cd access && terraform init > /dev/null && echo yes | terraform apply | tail -8 | back )
cd bucket; terraform init > /dev/null; echo yes | terraform apply > /dev/null; cp ../later/backend.tf .; echo yes | terraform init -migrate-state > /dev/null
aws s3 cp --quiet ../invoice-2207.txt s3://$B/2207.txt
at bucket "a rule for everybody, written by hand, is not in the files: the plan is silent"
cat > ../everybody.json <<END
{"Version": "2012-10-17", "Statement": [{"Effect": "Allow", "Principal": "*",
 "Action": "s3:GetObject", "Resource": "arn:aws:s3:::$B/*"}]}
END
show "aws s3api put-bucket-policy --bucket $B --policy file://../everybody.json"
show "terraform plan | tail -4"; show "aws s3api get-bucket-policy-status --bucket $B"
show "aws s3api delete-bucket-policy --bucket $B"
at bucket "somebody deletes the block"
show "aws s3api delete-public-access-block --bucket $B"; show "terraform plan | quiet"
echo yes | terraform apply | tail -4 | back
at access "the state of this folder moves too"
cp ../later/backend-access.tf backend.tf; show "echo yes | terraform init -migrate-state | sed -n 1,9p"; show "aws s3 ls s3://teashop-state-123456789012"
at access "a second laptop: a folder with no state"
cp -R "$W/invoices/bucket" "$W/invoices/second"; rm -rf "$W/invoices/second/.terraform" "$W"/invoices/second/terraform.tfstate*
cd ../second; show "terraform init | sed -n 1,5p"; show "terraform state list"; show "terraform plan | tail -4"; cd ..; rm -rf second
for r in teashop-plan teashop-apply; do
  cd "$W/invoices/bucket"; echo; echo "## the role $r   (folder invoices/bucket)"
  show "../borrow-role.sh $r"
  ( source ../practice/$r.env
    show "aws sts get-caller-identity --query Arn"
    show "terraform plan | tail -14"; show "terraform plan -lock=false | tail -4"
    show "aws s3 cp s3://$B/2207.txt -"
    show "aws iam create-user --user-name stranger"
    show "aws s3api put-public-access-block --bucket $B --public-access-block-configuration $OLD"
    show "echo yes | terraform apply | tail -5" )
done
( source ../practice/teashop-apply.env; at access "the pipeline cannot change its own rights"; show "terraform plan -lock=false" )
at bucket "a stolen old state: versions of the state"
show "aws s3api list-object-versions --bucket teashop-state-123456789012 --prefix invoices.tfstate --query 'Versions[].[Key,Size,IsLatest]' --output text"
at bucket "prevent_destroy"
perl -0pi -e 's/(bucket = "teashop-invoices[^\n]*\n)/$1\n  lifecycle {\n    prevent_destroy = true\n  }\n/' main.tf
show "echo yes | terraform destroy | quiet"; show "aws s3api get-public-access-block --bucket $B --query PublicAccessBlockConfiguration.BlockPublicPolicy"
cp "$LAB/bucket/main.tf" main.tf
at bucket "the end, in the right order: empty the bucket, destroy, bring the state of access home"
show "echo yes | terraform destroy 2>&1 | grep -E 'Error|BucketNotEmpty|Destruction'"
show "aws s3api get-public-access-block --bucket $B"
show "../empty-bucket.sh $B"; show "echo yes | terraform destroy | tail -3"
cd ../access; rm backend.tf; show "echo yes | terraform init -migrate-state | grep -v '^$' | sed -n 1,9p"
show "../empty-bucket.sh teashop-state-123456789012"; show "echo yes | terraform destroy | tail -3"
