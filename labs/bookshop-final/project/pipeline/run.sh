#!/bin/bash
# The pipeline: run.sh COMMIT. It works in a clean copy of the repository. The first error stops it.
set -euo pipefail
version=${1:0:7}; image=registry.localhost:5068/bookshop

echo "== tests"
uv venv -q --python 3.13 .venv
uv pip install -q --python .venv -r shop/requirements-dev.txt
.venv/bin/ruff check -q shop
(cd shop && ../.venv/bin/pytest -q -p no:cacheprovider)

echo "== image"
docker build -q --provenance=false --build-arg VERSION="$version" \
  --label org.opencontainers.image.revision="$1" -t "$image:$version" shop > /dev/null
docker push -q "$image:$version" > /dev/null
digest=$(curl -fsS -H "Accept: application/vnd.oci.image.manifest.v1+json, application/vnd.docker.distribution.manifest.v2+json" \
  -o /dev/null -D - "http://localhost:5068/v2/bookshop/manifests/$version" | tr -d '\r' |
  awk 'tolower($1) == "docker-content-digest:" {print $2}')

if [ -f pipeline/cosign.pub ]; then
  echo "== signature"
  COSIGN_PASSWORD="" cosign sign --key ~/final-keys/cosign.key --signing-config pipeline/no-log.json \
    "$image@$digest" 2> /dev/null
fi

echo "== write the image into deploy/"
sed -i.old -E "s|^    digest: .*|    digest: $digest # $version|" deploy/shop/kustomization.yaml
rm deploy/shop/kustomization.yaml.old
