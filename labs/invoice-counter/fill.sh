#!/usr/bin/env bash
# Put 12 small invoice files into the practice bucket, one for each month.
set -eu
B=s3://bookshop-invoices
aws s3 ls "$B" > /dev/null 2>&1 || aws s3 mb "$B" > /dev/null
box=$(mktemp -d)
for m in 01 02 03 04 05 06 07 08 09 10 11 12; do
  echo "Bookshop, invoices of month $m" > "$box/2025-$m.txt"
done
aws s3 cp "$box" "$B/invoices/" --recursive --only-show-errors
rm -r "$box"
echo "invoices in the bucket: $(aws s3 ls "$B/invoices/" | grep -c .)"
