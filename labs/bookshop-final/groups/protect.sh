#!/bin/bash
# Makes your key pair, writes the public part into your project, and installs Kyverno.
set -e
cd "$(dirname "$0")/.."
mkdir -p ~/final-keys
[ -f ~/final-keys/cosign.key ] ||
  COSIGN_PASSWORD="" cosign generate-key-pair --output-key-prefix ~/final-keys/cosign 2> /dev/null
cp ~/final-keys/cosign.pub ~/bookshop-final/pipeline/cosign.pub
./groups/signed.sh ~/final-keys/cosign.pub > ~/bookshop-final/deploy/rules/signed.yaml
helm install kyverno kyverno --repo https://kyverno.github.io/kyverno --version 3.10.0 \
  -n kyverno --create-namespace -f groups/kyverno.yaml --wait --timeout 10m > /dev/null
echo "ready: the key and Kyverno"
