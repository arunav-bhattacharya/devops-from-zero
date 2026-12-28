#!/bin/sh
# check-door.sh HOST:PORT: is the certificate good for 14 more days?
# It asks the server, not the file. Exit code 0: yes. 1: no, or no answer.
openssl s_client -connect "$1" -servername pay.citypower.example \
  </dev/null 2>/dev/null | openssl x509 -noout -enddate -checkend 1209600
