# One good answer of the lab task, and then the commands of "One step deeper". Run in a copy of labs/practice-desk-access, after "source practice/env".
export BUCKET=practice-desk-reports-123456789012; set -x
aws s3 mb s3://$BUCKET
aws iam create-role --role-name report-writer --assume-role-policy-document file://reader-trust.json --query Role.Arn --output text
aws iam put-role-policy --role-name report-writer --policy-name write-reports --policy-document file://writer-policy.json
aws configure set role_arn arn:aws:iam::123456789012:role/report-writer --profile report-writer
aws configure set source_profile learn --profile report-writer
aws configure set region eu-central-1 --profile report-writer
aws s3 cp reports/2026-11-06.csv s3://$BUCKET/reports/ --no-progress --profile report-writer
aws s3 cp reports/2026-11-06.csv s3://$BUCKET/other/ --no-progress --profile report-writer
aws s3 cp s3://$BUCKET/reports/2026-11-06.csv - --profile report-writer
aws s3 ls s3://$BUCKET/reports/ --profile report-writer
aws iam create-user --user-name old-tool --query User.Arn
id=$(aws iam create-access-key --user-name old-tool --query AccessKey.AccessKeyId --output text)
aws iam list-access-keys --user-name old-tool --query 'AccessKeyMetadata[].Status'
aws iam get-access-key-last-used --access-key-id "$id" --query UserName
aws iam update-access-key --user-name old-tool --access-key-id "$id" --status Inactive
aws iam list-access-keys --user-name old-tool --query 'AccessKeyMetadata[].Status' --output text
aws iam delete-access-key --user-name old-tool --access-key-id "$id"
aws iam list-access-keys --user-name old-tool --query 'AccessKeyMetadata[].Status'
