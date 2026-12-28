#!/bin/bash
# Gives the live table its normal size again.
: "${AWS_ENDPOINT_URL:?Type first: source practice/env}"
aws dynamodb update-table --table-name customers \
  --region eu-central-1 --profile "${1:-$AWS_PROFILE}" --provisioned-throughput \
  ReadCapacityUnits=500,WriteCapacityUnits=50 > /dev/null &&
  ./size.sh "${1:-$AWS_PROFILE}"
