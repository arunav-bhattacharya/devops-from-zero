#!/bin/bash
# The image that runs has the signature of our pipeline.
. checks/lib.sh
[ -f pipeline/cosign.pub ] || stop "there is no key"
images=$(k -n shop get pods -l app=bookshop -o jsonpath='{range .items[*]}{.spec.containers[0].image}{"\n"}{end}' | sort -u)
[ -n "$images" ] || stop "no copy runs"
for image in $images; do
  cosign verify --key pipeline/cosign.pub --rekor-threshold=0 "$image" > /dev/null 2>&1 || stop "no signature: ${image##*@}"
done
echo "each running image has our signature"
