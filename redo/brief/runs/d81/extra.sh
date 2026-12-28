#!/usr/bin/env bash
# Facts of the page that the film does not show. Needs the practice AWS (run.sh starts it).
p() { printf '%s' "$1" > /tmp/dfz-d81-p.json; aws iam put-role-policy --role-name counter --policy-name counter --policy-document file:///tmp/dfz-d81-p.json; }
one() { p "{\"Version\":\"2012-10-17\",\"Statement\":[{\"Effect\":\"Allow\",\"Action\":\"$1\",\"Resource\":\"$2\"${3:-}}]}"; }
try() { "$@" --profile counter 2>&1 | cut -c1-230 | tail -2; }
B=bookshop-invoices; A=arn:aws:s3:::$B
echo "## list with the form for files";      one s3:ListBucket "$A/*"; try aws s3 ls s3://$B/invoices/
echo "## delete with the form for the bucket"; one s3:DeleteObject "$A"; try aws s3 rm s3://$B/invoices/2025-01.txt
echo "## only the action delete, on all: a recursive delete must list first"; one s3:DeleteObject "*"; try aws s3 rm s3://$B/invoices/ --recursive
echo "## s3:Delete* on lists";  one 's3:Delete*' "$A/lists/*"; try aws s3 rm s3://$B/invoices/2025-01.txt
echo "## get with list only"; one s3:ListBucket "$A"; try aws s3 cp s3://$B/invoices/2025-01.txt -
echo "## small letters in the action"; one s3:listbucket "$A"; try aws s3 ls s3://$B/invoices/ | tail -1
echo "## a condition that is false (another address)"; one s3:ListBucket "$A" ',"Condition":{"IpAddress":{"aws:SourceIp":"203.0.113.7/32"}}'; try aws s3 ls s3://$B/invoices/ | tail -1
echo "## the same with ec2"; one ec2:DescribeInstances "*" ',"Condition":{"IpAddress":{"aws:SourceIp":"203.0.113.7/32"}}'; try aws ec2 describe-instances --query 'length(Reservations)'
echo "## a new date in Version"; p '{"Version":"2026-12-28","Statement":[{"Effect":"Allow","Action":"*","Resource":"*"}]}' 2>&1 | tail -1
echo "## no Resource"; p '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"*"}]}' 2>&1 | tail -1
echo "## allow may, as a word"; p '{"Version":"2012-10-17","Statement":[{"Effect":"May","Action":"*","Resource":"*"}]}' 2>&1 | tail -1
echo "## simulator"; aws iam simulate-principal-policy --policy-source-arn arn:aws:iam::123456789012:role/counter --action-names s3:ListBucket 2>&1 | tail -1 | cut -c1-200
echo "## read back"; aws iam put-role-policy --role-name counter --policy-name counter --policy-document file://counter.json;  aws iam get-role-policy --role-name counter --policy-name counter --query 'PolicyDocument.Statement[].Action' --output json
echo "## task: mailer"
cat > /tmp/dfz-d81-m.json <<J
{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"s3:ListBucket","Resource":"$A"},{"Effect":"Allow","Action":"s3:GetObject","Resource":"$A/invoices/*"}]}
J
./new-role.sh mailer; aws iam put-role-policy --role-name mailer --policy-name mailer --policy-document file:///tmp/dfz-d81-m.json
aws s3 ls s3://$B/invoices/ --profile mailer | wc -l
aws s3 cp s3://$B/invoices/2025-01.txt - --profile mailer
aws s3 rm s3://$B/invoices/2025-01.txt --profile mailer
aws s3 cp trust.json s3://$B/invoices/new.txt --profile mailer
aws s3 cp trust.json s3://$B/lists/names.txt --only-show-errors; aws s3 cp s3://$B/lists/names.txt - --profile mailer 2>&1 | tail -1
aws iam list-users --profile mailer 2>&1 | tail -1 | cut -c1-230
rm -f /tmp/dfz-d81-*.json
