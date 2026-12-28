#!/bin/bash
# Asks for the account number first, and then starts the test.
here=$(aws sts get-caller-identity --query Account --output text)
if [ "$here" != 444455556666 ]; then
  echo "stop: account $here is not the test account"
  exit 1
fi
./shop-test.sh
