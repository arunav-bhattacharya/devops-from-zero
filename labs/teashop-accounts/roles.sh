#!/usr/bin/env bash
# Makes the roles in the accounts test, production and logs, and one profile for each. Then the old user leo with all rights goes.
source "$(dirname "$0")/lib.sh"
role 444455556666 developer admin.json
role 123456789012 reader reader.json
role 123456789012 admin admin.json
role 123456789012 pipeline pipeline.json
role 777788889999 admin admin.json
profile test 444455556666 developer eu-west-1
profile production 123456789012 reader eu-central-1
profile production-admin 123456789012 admin eu-central-1
profile logs 777788889999 admin eu-central-1

in_account 123456789012 aws iam delete-user-policy --user-name leo --policy-name all-rights
KEY=$(in_account 123456789012 aws iam list-access-keys --user-name leo --query 'AccessKeyMetadata[0].AccessKeyId' --output text)
in_account 123456789012 aws iam delete-access-key --user-name leo --access-key-id "$KEY"
in_account 123456789012 aws iam delete-user --user-name leo
echo "test              role developer  all rights"
echo "production        role reader     looks at tables"
echo "production-admin  role admin      all rights"
echo "The old user with all rights is gone."
