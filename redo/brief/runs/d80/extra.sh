#!/usr/bin/env bash
# Extra tests for the notes and the page: the role of the function with the check of rights, two workers, what moto forgets. HOME must be a scratch folder.
cd "$(dirname "$0")/../../../../labs/tea-orders" || exit 1
export PORT="${PORT:-20800}" MAIL_PORT="${MAIL_PORT:-20801}"
./practice.sh > /dev/null; source practice/env; ./mailer.sh start > /dev/null
EMAILS=$(aws sqs create-queue --queue-name emails --attributes VisibilityTimeout=10 --query QueueUrl --output text)
aws sqs create-queue --queue-name invoices > /dev/null
echo "## default hidden time of a queue with no setting"
aws sqs get-queue-attributes --queue-url "${EMAILS%emails}invoices" --attribute-names VisibilityTimeout MessageRetentionPeriod MaximumMessageSize --query Attributes
echo "## the full command of take.sh"; python order.py ingrid > /dev/null
aws sqs receive-message --queue-url "$EMAILS" --message-system-attribute-names ApproximateReceiveCount
echo "## the role of the function, with the check of rights"
aws iam create-user --user-name function > /dev/null
aws iam put-user-policy --user-name function --policy-name function --policy-document file://role.json
read -r id secret < <(aws iam create-access-key --user-name function --query 'AccessKey.[AccessKeyId,SecretAccessKey]' --output text)
curl -s -o /dev/null -X POST -H 'Content-Type: text/plain' -d 0 "$AWS_ENDPOINT_URL/moto-api/reset-auth"
export AWS_ACCESS_KEY_ID=$id AWS_SECRET_ACCESS_KEY=$secret
sleep 10
h=$(aws sqs receive-message --queue-url "$EMAILS" --query 'Messages[0].ReceiptHandle' --output text); echo "receive: ${#h} characters of a receipt"
aws sqs delete-message --queue-url "$EMAILS" --receipt-handle "$h"; echo "delete: exit code $?"
aws sqs send-message --queue-url "$EMAILS" --message-body x 2>&1 | cut -c1-200
aws sqs receive-message --queue-url "${EMAILS%emails}invoices" 2>&1 | cut -c1-200
./practice.sh stop
