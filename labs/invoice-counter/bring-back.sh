#!/usr/bin/env bash
# With versions, a delete only puts a mark on a file. This removes the marks of the invoices, so they are back.
set -eu
B=bookshop-invoices
aws s3api list-object-versions --bucket "$B" --output text \
  --query 'DeleteMarkers[?IsLatest && starts_with(Key, `invoices/`)].[Key, VersionId]' | { grep -v '^None' || true; } |
  while read -r key id; do
    aws s3api delete-object --bucket "$B" --key "$key" --version-id "$id" > /dev/null
  done
echo "invoices in the bucket: $(aws s3 ls "s3://$B/invoices/" | grep -c .)"
