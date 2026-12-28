#!/bin/bash
# Three small tests with one test customer. shop-test.sh starts them.
key='{"email": {"S": "test@example.com"}}'
ask() { aws dynamodb "$@" --table-name customers --key "$key" 2> /dev/null; }
say() { if [ "$2" = "$3" ]; then echo "$1: good"; else echo "$1: NOT good"; fi; }
aws dynamodb put-item --table-name customers --item "$key" 2> /dev/null
say "test 1, new customer" "$?" 0
say "test 2, sign in" "$(ask get-item --query Item.email.S --output text)" test@example.com
ask delete-item
say "test 3, customer leaves" "$(ask get-item --query Item.email.S --output text)" None
