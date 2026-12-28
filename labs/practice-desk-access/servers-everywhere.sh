#!/usr/bin/env bash
# List the servers of this account in each region.
# China and the US government need accounts of their own.
set -eu
aws ec2 describe-regions --query 'Regions[].RegionName' --output text |
  tr '\t' '\n' | grep -Ev '^(cn|us-gov)-' |
  xargs -P 6 -I {} aws ec2 describe-instances --region {} \
    --query "Reservations[].Instances[].['{}', InstanceId, InstanceType]" \
    --output text | sort
