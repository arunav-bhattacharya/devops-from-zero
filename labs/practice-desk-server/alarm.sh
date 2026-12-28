#!/usr/bin/env bash
# Sends an email when the processor works a lot for ten minutes.
#   ./alarm.sh emma@example.com
set -euo pipefail
export AWS_PAGER=""
EMAIL="${1:?Give an email address: ./alarm.sh emma@example.com}"
: "${INSTANCE_ID:?First: export INSTANCE_ID=...}"

topic=$(aws sns create-topic --name practice-desk-alarms \
  --query TopicArn --output text)
aws sns subscribe --topic-arn "$topic" --protocol email \
  --notification-endpoint "$EMAIL" > /dev/null
echo "1. mailbox: practice-desk-alarms, to $EMAIL"

aws cloudwatch put-metric-alarm \
  --alarm-name practice-desk-cpu \
  --namespace AWS/EC2 --metric-name CPUUtilization \
  --dimensions "Name=InstanceId,Value=$INSTANCE_ID" \
  --statistic Average \
  --comparison-operator GreaterThanThreshold --threshold 70 \
  --period 300 --evaluation-periods 2 \
  --alarm-actions "$topic"
echo "2. alarm: practice-desk-cpu, more than 70 percent, 2 x 5 minutes"
echo "Now open your mailbox, and confirm the address."
