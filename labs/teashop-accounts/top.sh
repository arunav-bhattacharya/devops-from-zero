#!/usr/bin/env bash
# Makes the new account at the top, the organization, and a user leo who can only take roles. The old account joins as "production".
# In the real AWS, the old account gets an invitation and accepts it. moto has no invitations, so this script puts it in.
source "$(dirname "$0")/lib.sh"
TOP=111122223333
in_account $TOP aws organizations create-organization --feature-set ALL > /dev/null
in_account $TOP aws organizations create-account --account-name production --email shop@example.com > /dev/null
ROOT=$(in_account $TOP aws organizations list-roots --query 'Roots[0].Id' --output text)
in_account $TOP aws organizations enable-policy-type --root-id "$ROOT" --policy-type SERVICE_CONTROL_POLICY > /dev/null

in_account $TOP aws iam create-user --user-name leo > /dev/null
in_account $TOP aws iam put-user-policy --user-name leo --policy-name take-roles --policy-document \
  '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"sts:AssumeRole","Resource":"*"}]}'
read -r id secret <<< "$(in_account $TOP aws iam create-access-key --user-name leo --output text \
  --query 'AccessKey.[AccessKeyId, SecretAccessKey]')"
printf '[leo]\naws_access_key_id = %s\naws_secret_access_key = %s\n' "$id" "$secret" >> practice/credentials
printf '[profile leo]\nregion = eu-west-1\n' >> practice/config
role $TOP top admin.json
profile top $TOP top eu-central-1
echo "top account: 111122223333"
echo "the old account joined, its name is production"
