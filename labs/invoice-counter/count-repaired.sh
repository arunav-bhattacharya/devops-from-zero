#!/bin/bash
set -euo pipefail
export AWS_PROFILE=counter
BUCKET=s3://bookshop-invoices
LISTS=lists

aws s3 ls "$BUCKET/invoices/" --recursive > names.txt
aws s3 cp names.txt "$BUCKET/$LISTS/names.txt" --only-show-errors
echo invoices: $(wc -l < names.txt)
aws s3 rm "$BUCKET/$LISTS" --recursive --only-show-errors
