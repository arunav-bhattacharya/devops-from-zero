#!/usr/bin/env python3
"""Starts moto, the practice AWS. practice.sh calls it.

moto 5.2.7 knows some calls of S3 by other names than the real AWS. This file repairs two things:
1. The names of the rights. For example, moto asks for CreateBucket when somebody changes the block.
2. One call, the tags of a bucket. moto refuses its signature, and does not see which bucket it is about.
"""
from urllib.parse import unquote

from moto.iam.access_control import IAMRequestBase
from moto.s3.responses import ACTION_MAP
from moto.server import main

BUCKET = ACTION_MAP["BUCKET"]
BUCKET["HEAD"]["DEFAULT"] = "ListBucket"
BUCKET["GET"].update({
    "publicAccessBlock": "GetBucketPublicAccessBlock",
    "encryption": "GetEncryptionConfiguration",
    "replication": "GetReplicationConfiguration",
    "object-lock": "GetBucketObjectLockConfiguration",
    "requestPayment": "GetBucketRequestPayment",
})
for method in ("PUT", "DELETE"):      # AWS asks for the right "Put..." also when a setting is deleted
    BUCKET[method].update({
        "publicAccessBlock": "PutBucketPublicAccessBlock",
        "encryption": "PutEncryptionConfiguration",
        "lifecycle": "PutLifecycleConfiguration",
    })

TAGS = "/v20180820/tags/"
signature, permitted = IAMRequestBase.check_signature, IAMRequestBase.check_action_permitted


def check_signature(self):
    if TAGS not in self._path:
        signature(self)


def check_action_permitted(self, resource):
    if TAGS in self._path:
        resource = unquote(self._path.split(TAGS)[1])
    permitted(self, resource)


IAMRequestBase.check_signature = check_signature
IAMRequestBase.check_action_permitted = check_action_permitted
main()
