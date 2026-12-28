#!/usr/bin/env bash
# Print the appointments of one day: ./report-with-key.sh 2026-11-06
set -eu
export AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
export AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
aws s3 cp "s3://$BUCKET/reports/$1.csv" - |
  awk -F, 'NR == 2 { print $1 ": " $2 " appointments, " $3 " missed" }'
