# /// script
# requires-python = ">=3.12"
# dependencies = ["boto3", "moto[s3]"]
# ///
"""The same trap at AWS: one call, then all pages. moto is a stand-in for AWS, so no account."""
import boto3
from moto import mock_aws

BUCKET = "fjord-photos"

with mock_aws():
    s3 = boto3.client("s3", region_name="us-east-1")
    s3.create_bucket(Bucket=BUCKET)
    for n in range(1200):
        s3.put_object(Bucket=BUCKET, Key=f"photo-{n:04}.jpg", Body=b"")

    answer = s3.list_objects_v2(Bucket=BUCKET)
    print("one call: ", len(answer["Contents"]), "photos, more:", answer["IsTruncated"])

    pages = s3.get_paginator("list_objects_v2").paginate(Bucket=BUCKET)
    photos = [photo for page in pages for photo in page.get("Contents", [])]
    print("all pages:", len(photos), "photos")
