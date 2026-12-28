#!/bin/bash
# certificates.sh FOLDER TIME      for example: ./certificates.sh new "1 year"
# Makes a trust anchor (ca) and an issuer for Linkerd. They end after TIME.
# openssl runs in a container, so each laptop makes the same files.
# The key of the anchor is not kept. Do not put the files into Git.
set -e
[ $# = 2 ] || { echo "usage: ./certificates.sh FOLDER TIME"; exit 2; }
mkdir -p "$1"
docker run --rm -i python:3.13-slim bash -s $2 <<'END' | tar -x -C "$1"
set -e; cd "$(mktemp -d)"
end=$(date -u -d "+$*" +%Y%m%d%H%M%SZ)
key() { openssl genpkey -quiet -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out "$1"; }
key ca.key; key issuer.key
openssl req -x509 -new -key ca.key -not_after "$end" -out ca.crt \
  -subj /CN=root.linkerd.cluster.local \
  -addext keyUsage=critical,keyCertSign,cRLSign
openssl req -new -key issuer.key -subj /CN=identity.linkerd.cluster.local -out issuer.csr
printf 'basicConstraints=critical,CA:true,pathlen:0\nkeyUsage=critical,keyCertSign,cRLSign\nsubjectKeyIdentifier=hash\nsubjectAltName=DNS:identity.linkerd.cluster.local\n' > ext
openssl x509 -req -in issuer.csr -CA ca.crt -CAkey ca.key -extfile ext \
  -not_after "$end" -out issuer.crt 2>/dev/null
tar -c ca.crt issuer.crt issuer.key
END
echo "ca.crt, issuer.crt, issuer.key: good for $2"
