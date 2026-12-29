#!/bin/bash
# The image that deploy/ names is in the registry, and its program does not run as root.
. checks/lib.sh
digest=$(git show origin/main:deploy/shop/kustomization.yaml | awk '$1 == "digest:" {print $2}')
[[ $digest = sha256:* ]] || stop "deploy/ names no image yet"
store=http://localhost:5068/v2/bookshop
config=$(ask -H "Accept: application/vnd.oci.image.manifest.v1+json, application/vnd.docker.distribution.manifest.v2+json" \
  "$store/manifests/$digest" | jq -r .config.digest)
[ -n "$config" ] || stop "the registry does not have ${digest:0:15}"
user=$(ask "$store/blobs/$config" | jq -r '.config.User // "root"')
[ "$user" != root ] && [ "$user" != 0 ] || stop "the program runs as root"
echo "${digest:0:15} is there, and it runs as user $user"
