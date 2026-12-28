#!/bin/bash
# 14.5: the check with a certificate that ends ten days after 1 December, and the time of one answer when copy 1 is stopped. Run: bash date.sh LAB_FOLDER WORK_FOLDER
LAB=$1; W=$2/date; rm -rf "${W:?}"; mkdir -p "$W"; cp -R "$LAB/." "$W"; rm -rf "$W/ca" "$W/certs"; cd "$W" || exit 1
export COMPOSE_PROJECT_NAME=dfz-d11 COMPOSE_PROGRESS=quiet
docker compose run --rm -e OLD_END=20261211 web ./certs.sh old >/dev/null
docker compose --profile two up -d; sleep 2
echo '== a certificate that ends on 11 December'
echo '$ ./check-door.sh 127.0.0.1:20110; echo $?'; ./check-door.sh 127.0.0.1:20110; echo $?
docker compose exec -T web ./certs.sh new >/dev/null; cp steps/two-copies.conf conf/pay.conf; docker compose exec -T web nginx -s reload 2>/dev/null; sleep 1; docker compose stop app-one
echo '== copy 1 is stopped: status and seconds of ten answers'
for i in 1 2 3 4 5 6 7 8 9 10; do curl -s -K laptop.curl -o /dev/null -w '%{http_code} %{time_total}\n' https://pay.citypower.example/bill; done
docker compose --profile two down
