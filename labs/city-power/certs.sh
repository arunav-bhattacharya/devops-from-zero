#!/bin/sh
# certs.sh old|new: make a certificate for pay.citypower.example.
# A small authority for practice signs it. No browser knows this authority.
# old = it ended last night. new = it came 30 days ago and has 60 days left.
# OLD_START, OLD_END, NEW_START and NEW_END set other dates, for example NEW_END=20270129.
set -e
NAME=pay.citypower.example
cd "$(dirname "$0")"
mkdir -p ca certs

if [ ! -f ca/authority.crt ]; then
  openssl req -x509 -newkey rsa:2048 -nodes -days 365 -subj "/CN=Example Authority" \
    -keyout ca/authority.key -out ca/authority.crt 2>/dev/null
fi

case "$1" in
  old) from=${OLD_START:-$(date -u -d "-91 days" +%Y%m%d)}; to=${OLD_END:-$(date -u -d "-1 day" +%Y%m%d)} ;;
  new) from=${NEW_START:-$(date -u -d "-30 days" +%Y%m%d)}; to=${NEW_END:-$(date -u -d "+60 days" +%Y%m%d)} ;;
  *) echo "usage: certs.sh old|new" >&2; exit 2 ;;
esac

printf 'subjectAltName=DNS:%s\n' "$NAME" > certs/names.txt
openssl req -new -newkey rsa:2048 -nodes -subj "/CN=$NAME" \
  -keyout certs/next.key -out certs/next.csr 2>/dev/null
openssl x509 -req -in certs/next.csr -CA ca/authority.crt -CAkey ca/authority.key \
  -not_before "${from}000000Z" -not_after "${to}235959Z" \
  -extfile certs/names.txt -out certs/next.crt 2>/dev/null
mv certs/next.key certs/pay.key
mv certs/next.crt certs/pay.crt
rm certs/next.csr certs/names.txt
echo "new file: certs/pay.crt"
