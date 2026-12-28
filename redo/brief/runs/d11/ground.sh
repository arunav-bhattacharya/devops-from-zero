#!/bin/bash
# ground.sh WORK_FOLDER: the small examples of the steps 6, 7 and 10. It makes its own certificate in the work folder.
cd "$1" || exit 2
run() { echo "\$ $1"; bash -c "$1" 2>&1; echo; }
run "echo BILL | tr 'A-Z' 'D-ZA-C'"
run "echo ELOO | tr 'D-ZA-C' 'A-Z'"
echo "ELOO moved back by 1, 2 and 3:"; for i in 1 2 3; do python3 -c "print($i, ''.join(chr((ord(c)-65-$i)%26+65) for c in 'ELOO'))"; done; echo
run "python3 -c 'print(2**128, len(str(2**128)), len(str(2**256)))'"
run "python3 -c 'print(10**2, 10**3, (10**3)**2, (10**2)**3)'"
run "python3 -c 'print(10**2 % 97, 10**3 % 97, 30**2 % 97, 3**3 % 97)'"
openssl req -x509 -newkey rsa:2048 -nodes -days 30 -subj /CN=pay.citypower.example -keyout pay.key -out pay.crt 2>/dev/null
openssl genrsa -out thief.key 2048 2>/dev/null
run "echo 58214 > number.txt"
run "openssl dgst -sha256 -sign pay.key -out sign.bin number.txt"
run "xxd -p -l 12 sign.bin; wc -c < sign.bin"
run "openssl dgst -sha256 -sign thief.key number.txt | xxd -p -l 12"
run "openssl x509 -in pay.crt -noout -pubkey > public.key"
run "openssl dgst -sha256 -verify public.key -signature sign.bin number.txt"
run "openssl dgst -sha256 -sign thief.key -out thief.bin number.txt; openssl dgst -sha256 -verify public.key -signature thief.bin number.txt"
run "echo 90377 > number.txt; openssl dgst -sha256 -verify public.key -signature sign.bin number.txt"
run "openssl s_client -connect letsencrypt.org:443 -servername letsencrypt.org </dev/null 2>/dev/null | grep -E 'Cipher is|Temp Key|group'"
run "/usr/bin/openssl version; echo 58214 > number.txt; /usr/bin/openssl dgst -sha256 -verify public.key -signature sign.bin number.txt; /usr/bin/openssl dgst -sha256 -verify public.key -signature thief.bin number.txt"
