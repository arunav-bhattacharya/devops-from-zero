#!/usr/bin/env bash
# Used by top.sh and roles.sh. While they build, the practice AWS works with no check of rights. After that, each call is checked again.
set -eu
cd "$(dirname "${BASH_SOURCE[0]}")"
[ -f practice/env ] || { echo "Start ./practice.sh first"; exit 1; }
source practice/env
unset AWS_PROFILE
check() { curl -s -o /dev/null -X POST -H 'Content-Type: text/plain' -d "$1" "$AWS_ENDPOINT_URL/moto-api/reset-auth"; }
trap 'check 0' EXIT
check inf

# in_account NUMBER COMMAND: run one command inside this account
in_account() {
  local number=$1 keys; shift
  keys=$(AWS_REGION=eu-central-1 AWS_ACCESS_KEY_ID=first AWS_SECRET_ACCESS_KEY=first aws sts assume-role \
    --role-arn "arn:aws:iam::$number:role/OrganizationAccountAccessRole" --role-session-name setup \
    --query 'Credentials.[AccessKeyId, SecretAccessKey, SessionToken]' --output text)
  read -r id secret token <<< "$keys"
  AWS_REGION=eu-central-1 AWS_ACCESS_KEY_ID=$id AWS_SECRET_ACCESS_KEY=$secret AWS_SESSION_TOKEN=$token "$@"
}

# role NUMBER NAME POLICY: make a role with this policy. The user leo may take it.
role() {
  in_account "$1" aws iam create-role --role-name "$2" --assume-role-policy-document file://trust.json > /dev/null
  in_account "$1" aws iam put-role-policy --role-name "$2" --policy-name "$2" --policy-document "file://$3"
}

# profile NAME NUMBER ROLE REGION
profile() {
  printf '[profile %s]\nrole_arn = arn:aws:iam::%s:role/%s\nsource_profile = leo\nrole_session_name = leo\nregion = %s\n' "$1" "$2" "$3" "$4" >> practice/config
}
