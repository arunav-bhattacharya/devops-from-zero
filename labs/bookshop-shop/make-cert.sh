#!/bin/bash
# Make a practice authority and one certificate for all names of the shop.
# Only for your own test cluster: no browser trusts this authority.
# The folder cert has two private keys, so Git leaves it out.
set -euo pipefail
days=${1:-90}
mkdir -p cert && echo '*' > cert/.gitignore && cd cert
openssl req -x509 -newkey rsa:2048 -nodes -days 365 \
  -subj "/CN=Practice authority" -keyout ca.key -out ca.crt 2>/dev/null
openssl req -new -newkey rsa:2048 -nodes \
  -subj "/CN=*.bookshop.example" -keyout door.key -out door.csr 2>/dev/null
printf 'subjectAltName=DNS:*.bookshop.example\nextendedKeyUsage=serverAuth\n' > door.ext
openssl x509 -req -in door.csr -days "$days" -extfile door.ext \
  -CA ca.crt -CAkey ca.key -CAcreateserial -out door.crt 2>/dev/null
rm door.csr door.ext
openssl x509 -in door.crt -noout -subject -enddate
