#!/bin/bash
# Shows how large the live table is. The profile is the first word, for example: ./size.sh production
size=$(aws dynamodb describe-table --table-name customers \
  --region eu-central-1 --profile "${1:-teashop}" --output text \
  --query Table.ProvisionedThroughput.ReadCapacityUnits) &&
  echo "live table customers, reads in a second: $size"
