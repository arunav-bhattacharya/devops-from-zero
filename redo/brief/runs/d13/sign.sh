#!/bin/bash
# The idea of a signature with a shared secret (step 2, page part 1): a number from the request and the secret. One changed word gives a different number.
cd "$(dirname "$0")" || exit 1
s() { echo "\$ printf '$1' | openssl dgst -sha256 -hmac '$2'"; printf "$1" | openssl dgst -sha256 -hmac "$2"; }
{ s 'List the files' practice-secret; s 'List the files' practice-secret; s 'Start a server' practice-secret; s 'List the files' other-secret; } > sign.log 2>&1; cat sign.log
