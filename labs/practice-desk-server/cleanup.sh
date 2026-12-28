#!/usr/bin/env bash
# Deletes all that server-up.sh and alarm.sh made, and then counts what is left.
# You can run it two times: it skips what is gone.
set -uo pipefail
export AWS_PAGER=""
NAME=practice-desk-server
TEST=Name=tag:Project,Values=practice-desk-test
LIVE=Name=instance-state-name,Values=pending,running,stopping,stopped
ACCOUNT=$(aws sts get-caller-identity --query Account --output text) || exit 1
BUCKET="practice-desk-app-$ACCOUNT"

ids=$(aws ec2 describe-instances --filters "$TEST" "$LIVE" \
  --query 'Reservations[].Instances[].InstanceId' --output text)
if [ -n "$ids" ]; then
  # shellcheck disable=SC2086 # there can be more than one ID
  aws ec2 terminate-instances --instance-ids $ids > /dev/null &&
    aws ec2 wait instance-terminated --instance-ids $ids &&
    echo "deleted: server $ids"
fi

topic="arn:aws:sns:$(aws configure get region):$ACCOUNT:practice-desk-alarms"
aws cloudwatch delete-alarms --alarm-names practice-desk-cpu 2> /dev/null
aws sns get-topic-attributes --topic-arn "$topic" > /dev/null 2>&1 &&
  aws sns delete-topic --topic-arn "$topic" && echo "deleted: alarm and mailbox"

aws ec2 delete-security-group --group-name practice-desk-web \
  > /dev/null 2>&1 && echo "deleted: security group"

aws iam remove-role-from-instance-profile \
  --instance-profile-name "$NAME" --role-name "$NAME" 2> /dev/null
aws iam delete-instance-profile --instance-profile-name "$NAME" 2> /dev/null
aws iam detach-role-policy --role-name "$NAME" 2> /dev/null \
  --policy-arn arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore
aws iam delete-role-policy --role-name "$NAME" --policy-name read-app 2> /dev/null
aws iam delete-role --role-name "$NAME" 2> /dev/null && echo "deleted: role"

aws s3 rb "s3://$BUCKET" --force > /dev/null 2>&1 && echo "deleted: bucket"

echo
echo "servers: $(aws ec2 describe-instances --filters "$TEST" "$LIVE" \
  --query 'length(Reservations[].Instances[])' --output text)"
echo "disks: $(aws ec2 describe-volumes --filters "$TEST" \
  --query 'length(Volumes)' --output text)"
echo "fixed addresses: $(aws ec2 describe-addresses \
  --query 'length(Addresses)' --output text)"
echo "buckets: $(aws s3api list-buckets --output text \
  --query "length(Buckets[?Name=='$BUCKET'])")"
