#!/usr/bin/env bash
# What the scan says when the file has no block at all, and when it has no reasons for the two findings that Peter accepts. W=<folder> bash scan.sh > scan.log
cd "$(dirname "$0")/../../../.."; W="${W:?}"; mkdir -p "$W/scan"; F=labs/teashop/invoices/bucket/main.tf
perl -0pe 's/resource "aws_s3_bucket_public_access_block".*?\n}\n//s' $F > "$W/scan/main.tf"; echo "## no block in the file"; trivy config --quiet --severity HIGH,CRITICAL --exit-code 1 "$W/scan" | grep -E '^(AWS|Fail)'; echo "exit ${PIPESTATUS[0]}"
grep -v 'trivy:ignore' $F > "$W/scan/main.tf"; echo; echo "## no reasons in the file"; trivy config --quiet "$W/scan" | grep -E '^(AWS|Fail)'
echo; echo "## the full lab"; trivy config --quiet --severity HIGH,CRITICAL --exit-code 1 labs/teashop/invoices > /dev/null; echo "exit $?"; rm -r "$W/scan"
