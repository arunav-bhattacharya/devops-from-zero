#!/usr/bin/env bash
# Deletes each version of each file in one bucket. The bucket stays. You cannot get the files back.
#   ./empty-bucket.sh teashop-invoices-123456789012
set -euo pipefail
BUCKET="${1:?the name of the bucket}"
for kind in Versions DeleteMarkers; do
  aws s3api list-object-versions --bucket "$BUCKET" --output text \
    --query "$kind[].[Key, VersionId]" | while read -r key version; do
      [ "$key" = None ] && continue
      aws s3api delete-object --bucket "$BUCKET" --key "$key" --version-id "$version" > /dev/null
      echo "deleted one version of $key"
    done
done
