#!/bin/bash
# Makes a small test table, and tests the sign-in of the shop.
: "${AWS_ENDPOINT_URL:?Type first: source practice/env}"
ask() { aws dynamodb "$@" --table-name customers; }
ask create-table --provisioned-throughput \
  ReadCapacityUnits=1,WriteCapacityUnits=1 \
  --attribute-definitions AttributeName=email,AttributeType=S \
  --key-schema AttributeName=email,KeyType=HASH > /dev/null
ask wait table-exists
size=$(ask describe-table --output text \
  --query Table.ProvisionedThroughput.ReadCapacityUnits)
if [ "$size" != 1 ]; then
  ask update-table --provisioned-throughput \
    ReadCapacityUnits=1,WriteCapacityUnits=1 > /dev/null &&
    echo "the size was $size, now it is 1"
fi
./sign-in-tests.sh
