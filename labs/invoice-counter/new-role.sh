#!/usr/bin/env bash
# Make a role with no rights, and a profile with the same name for it.   ./new-role.sh mailer
set -eu
role="${1:?give the name of the role}"
aws iam create-role --role-name "$role" --assume-role-policy-document file://trust.json > /dev/null
aws configure set role_arn "arn:aws:iam::123456789012:role/$role" --profile "$role"
aws configure set source_profile bookshop --profile "$role"
aws configure set region eu-central-1 --profile "$role"
echo "role $role: made, with no rights"
