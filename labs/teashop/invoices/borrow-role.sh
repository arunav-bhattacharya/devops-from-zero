#!/usr/bin/env bash
# Borrow a role in the practice AWS, to test what it may do.
#   ./borrow-role.sh teashop-plan     writes the short keys to practice/teashop-plan.env
# In the real AWS, only a job of GitHub with the right pass gets these roles.
# The practice AWS cannot check a pass, so this script turns its checks off for one call.
set -euo pipefail
cd "$(dirname "$0")"
source practice/env
ROLE="${1:?teashop-plan or teashop-apply}"

checks() { curl -s -o /dev/null -X POST -H 'Content-Type: text/plain' -d "$1" "$AWS_ENDPOINT_URL/moto-api/reset-auth"; }
trap 'checks 0' EXIT
checks 1000
aws sts assume-role --role-arn "arn:aws:iam::123456789012:role/$ROLE" --role-session-name practice \
  --output text --query 'Credentials.[AccessKeyId, SecretAccessKey, SessionToken]' > practice/new
read -r id secret token < practice/new
rm practice/new
cat > "practice/$ROLE.env" << END
unset AWS_PROFILE
export AWS_ACCESS_KEY_ID=$id AWS_SECRET_ACCESS_KEY=$secret AWS_SESSION_TOKEN=$token
END
echo "$ROLE: ready. Now type: source practice/$ROLE.env"
