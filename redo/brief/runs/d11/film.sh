#!/bin/bash
# Each command of the film, in the order of the story. Run: bash redo/brief/runs/d11/film.sh LAB_FOLDER WORK_FOLDER
# "laptop" is a container beside the server: it finds the server under its real name and trusts the practice authority.
# So each command has the same form as on a real laptop. "server" is the container with nginx.
LAB=$1; W=$2/film; rm -rf "${W:?}"; mkdir -p "$W"; cp -R "$LAB/." "$W"; rm -rf "$W/ca" "$W/certs"; cd "$W" || exit 1
export COMPOSE_PROJECT_NAME=dfz-d11 COMPOSE_PROGRESS=quiet
docker compose --profile two down >/dev/null 2>&1; docker rm -f dfz-d11-laptop >/dev/null 2>&1
docker compose run --rm -e OLD_START=20260902 -e OLD_END=20261130 web ./certs.sh old >/dev/null
docker compose up -d
docker compose exec -e NEW_START=20261031 -e NEW_END=20270129 web ./certs.sh new >/dev/null
IP=$(docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' dfz-d11-web-1)
docker run -d --name dfz-d11-laptop --network dfz-d11_default --add-host "pay.citypower.example:$IP" -v "$W:/srv/city-power:ro" -w /srv/city-power \
  -e CURL_CA_BUNDLE=/srv/city-power/ca/authority.crt nginx:1.28 sleep 900 >/dev/null
sleep 1
L() { echo "laptop \$ $1"; docker exec -t dfz-d11-laptop bash -c "$1" | sed $'s/\r//; s/\x1b\\[[0-9;]*m//g'; echo "[exit ${PIPESTATUS[0]}]"; echo; }
S() { echo "server \$ $1"; docker compose exec -T web bash -c "$1" 2>&1; echo "[exit $?]"; echo; }
echo "== step 2: the same page"; L 'curl -I https://pay.citypower.example'
echo "== step 9: the certificate"; L 'openssl s_client -connect pay.citypower.example:443 </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates -ext subjectAltName'
echo "== step 12: the date at the door"; L 'openssl s_client -connect pay.citypower.example:443 </dev/null 2>/dev/null | openssl x509 -noout -enddate'
echo "== step 13: the date on the disk"; S 'openssl x509 -in certs/pay.crt -noout -enddate'
echo "== step 15: reload"; S 'nginx -s reload'; sleep 1
L 'openssl s_client -connect pay.citypower.example:443 </dev/null 2>/dev/null | openssl x509 -noout -enddate'
L 'curl -I https://pay.citypower.example'; L 'curl https://pay.citypower.example/bill'
echo "== step 16: renew.sh"; echo 'nginx -s reload' >> renew.sh; cat renew.sh; docker compose exec -T -e NEW_START=20261031 -e NEW_END=20270129 web ./renew.sh; sleep 1
echo "== step 17: the check"; L './check-door.sh pay.citypower.example:443; echo $?'
docker compose exec -e OLD_END=20261213 -T web ./certs.sh old; docker compose exec -T web nginx -s reload; sleep 1
echo "(a certificate that ended on 13 December)"; L './check-door.sh pay.citypower.example:443; echo $?'
docker compose exec -e OLD_END=20270107 -T web ./certs.sh old; docker compose exec -T web nginx -s reload; sleep 1
echo "(a certificate that ends on 7 January, in 10 days)"; L './check-door.sh pay.citypower.example:443; echo $?'
docker compose exec -e NEW_START=20261031 -e NEW_END=20270129 -T web ./certs.sh new; docker compose exec -T web nginx -s reload; sleep 1
echo "== step 19: one copy, and it stops"; docker compose stop app-one; L 'curl -I https://pay.citypower.example'
docker compose start app-one
echo "== step 20: two copies"; docker compose up -d app-two; sleep 1; docker compose logs --no-log-prefix app-two
cp steps/two-copies.conf conf/pay.conf; S 'nginx -t'; S 'nginx -s reload'; sleep 1
for i in 1 2 3 4; do L 'curl https://pay.citypower.example/bill'; done
echo "== step 22: copy one stops"; docker compose stop app-one
for i in 1 2 3; do L 'curl https://pay.citypower.example/bill'; done
L 'curl -s -o /dev/null -w "%{http_code} %{time_total}\n" https://pay.citypower.example/bill'
docker compose start app-one; sleep 11
for i in 1 2 3 4; do L 'curl https://pay.citypower.example/bill'; done
docker rm -f dfz-d11-laptop >/dev/null; docker compose --profile two down
