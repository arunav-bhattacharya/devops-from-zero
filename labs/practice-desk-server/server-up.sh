#!/usr/bin/env bash
# Starts one small server with no open port. It installs the app itself.
#   ./server-up.sh        make all parts, and start the server
#   ./server-up.sh test   make all parts, and only ask if the start is allowed
# Delete all of it with ./cleanup.sh
set -euo pipefail
cd "$(dirname "$0")"
export AWS_PAGER=""

NAME=practice-desk-server
TAG="Key=Project,Value=practice-desk-test"
UBUNTU=/aws/service/canonical/ubuntu/server/24.04/stable/current
IMAGE="${IMAGE:-resolve:ssm:$UBUNTU/arm64/hvm/ebs-gp3/ami-id}"
ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
BUCKET="practice-desk-app-$ACCOUNT"

old=$(aws ec2 describe-instances --output text \
  --filters Name=tag:Project,Values=practice-desk-test \
    Name=instance-state-name,Values=pending,running,stopping,stopped \
  --query 'Reservations[].Instances[].InstanceId')
if [ -n "$old" ]; then
  echo "A test server is there already: $old. Run ./cleanup.sh first."
  exit 1
fi

# 1. The app files
aws s3api head-bucket --bucket "$BUCKET" > /dev/null 2>&1 || {
  aws s3 mb "s3://$BUCKET" > /dev/null
  aws s3api put-bucket-tagging --bucket "$BUCKET" --tagging "TagSet=[{$TAG}]"
}
aws s3 cp app/app.py "s3://$BUCKET/app/" > /dev/null
aws s3 cp app/practice-desk.service "s3://$BUCKET/app/" > /dev/null
echo "1. app files: s3://$BUCKET/app/"

# 2. The role: Session Manager, and the app files. No key.
if ! aws iam get-role --role-name "$NAME" > /dev/null 2>&1; then
  aws iam create-role --role-name "$NAME" --tags "$TAG" \
    --assume-role-policy-document file://server-trust.json > /dev/null
  aws iam attach-role-policy --role-name "$NAME" \
    --policy-arn arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore
  aws iam put-role-policy --role-name "$NAME" --policy-name read-app \
    --policy-document file://server-policy.json
  aws iam create-instance-profile --instance-profile-name "$NAME" > /dev/null
  aws iam add-role-to-instance-profile \
    --instance-profile-name "$NAME" --role-name "$NAME"
fi
echo "2. role: $NAME"

# 3. The security group: no rule for the way in
group=$(aws ec2 describe-security-groups --output text \
  --filters Name=group-name,Values=practice-desk-web \
  --query 'SecurityGroups[0].GroupId')
if [ "$group" = None ]; then
  group=$(aws ec2 create-security-group --group-name practice-desk-web \
    --description "Practice Desk, no way in" \
    --tag-specifications "ResourceType=security-group,Tags=[{$TAG}]" \
    --query GroupId --output text)
fi
echo "3. security group: $group"

# 4. The script of the first start, with the name of the bucket in it
script=$(mktemp)
trap 'rm -f "$script"' EXIT
sed "s/__BUCKET__/$BUCKET/" first-start.sh > "$script"

start() {
  aws ec2 run-instances "$@" \
    --image-id "$IMAGE" \
    --instance-type t4g.micro \
    --security-group-ids "$group" \
    --iam-instance-profile "Name=$NAME" \
    --user-data "file://$script" \
    --metadata-options HttpTokens=required \
    --tag-specifications \
      "ResourceType=instance,Tags=[{Key=Name,Value=$NAME},{$TAG}]" \
      "ResourceType=volume,Tags=[{$TAG}]" \
    --query 'Instances[0].InstanceId' --output text 2>&1
}

# A new role needs some seconds until the servers know it. So ask again.
for try in 1 2 3 4 5 6; do
  answer=$(start --dry-run || true)
  case "$answer" in
    *DryRunOperation*) break ;;
    *nstance?profile*|*InstanceProfile*) [ "$try" = 6 ] || sleep 10 ;;
    *) break ;;
  esac
done
case "$answer" in
  *DryRunOperation*) echo "4. dry run: the start is allowed" ;;
  *) echo "4. dry run: refused. $answer"; exit 1 ;;
esac
[ "${1:-}" = test ] && exit 0

id=$(start) || { echo "$id"; exit 1; }
aws ec2 wait instance-running --instance-ids "$id"
echo "5. server: $id is running"
echo
echo "export INSTANCE_ID=$id"
