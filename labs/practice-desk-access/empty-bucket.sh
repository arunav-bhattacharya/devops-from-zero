#!/usr/bin/env bash
# Delete each version of each file in $BUCKET, and then the bucket itself.
set -eu
aws s3api list-object-versions --bucket "$BUCKET" --output text \
  --query '[Versions, DeleteMarkers][][].[VersionId, Key]' |
while read -r version key; do
  [ "$version" = None ] && continue
  aws s3api delete-object --bucket "$BUCKET" --key "$key" \
    --version-id "$version" > /dev/null
  echo "deleted one version of $key"
done
aws s3 rb "s3://$BUCKET"
