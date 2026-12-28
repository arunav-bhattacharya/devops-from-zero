#!/bin/bash
# The other facts of the page. Run: bash redo/brief/runs/d11/extra.sh LAB_FOLDER WORK_FOLDER
LAB=$1; W=$2/extra; rm -rf "${W:?}"; mkdir -p "$W"; cp -R "$LAB/." "$W"; rm -rf "$W/ca" "$W/certs"; cd "$W" || exit 1
export COMPOSE_PROJECT_NAME=dfz-d11 COMPOSE_PROGRESS=quiet; U=https://pay.citypower.example
r() { echo "\$ $1"; bash -c "$1" 2>&1; echo "[exit $?]"; echo; }
W_() { docker compose exec -T web "$@" 2>&1; }
docker compose --profile two down >/dev/null 2>&1
docker compose run --rm web ./certs.sh new; docker compose up -d; sleep 1
echo "== the request and the reply"; r "curl -sv -K laptop.curl $U/bill 2>&1 | grep -E '^[<>]|Bill|SSL|TLS|subject|issuer|expire'"
echo "== three refusals"
r "curl -sS --connect-to pay.citypower.example:443:127.0.0.1:20110 $U"
r "curl -sS -K laptop.curl --connect-to shop.citypower.example:443:127.0.0.1:20110 https://shop.citypower.example"
W_ ./certs.sh old; W_ nginx -s reload; sleep 1; r "curl -sS -K laptop.curl $U"
echo "== the redirect"; r "curl -sSI -K laptop.curl http://pay.citypower.example/bill | grep -E 'HTTP|Location'"
echo "== bytes on the way"; r "(python3 listen.py &) ; sleep 4; curl -s -m 2 http://127.0.0.1:20112/bill; sleep 1"
r "(python3 listen.py &) ; sleep 4; curl -s -m 2 --connect-to pay.citypower.example:443:127.0.0.1:20112 $U/bill; sleep 1"
W_ ./certs.sh new; W_ nginx -s reload; sleep 1
echo "== a request during a reload (3 runs)"
for i in 1 2 3; do curl -s -K laptop.curl -w '%{http_code} %{time_total}\n' $U/slow & sleep 1; W_ nginx -s reload; wait; done
echo "== the key does not fit"; cp certs/pay.key good.key; openssl genrsa -out certs/pay.key 2048 2>/dev/null
r "docker compose exec -T web nginx -t"; r "docker compose exec -T web nginx -s reload"; r "curl -s -K laptop.curl -o /dev/null -w '%{http_code}\n' $U"; docker compose logs --no-log-prefix web | grep emerg | tail -1
cp good.key certs/pay.key
echo "== a restart instead of a reload, during a request"; curl -sS -K laptop.curl -w '%{http_code} %{time_total}\n' $U/slow & sleep 1; docker compose exec -T web nginx -s stop; wait
docker compose --profile two down; docker compose --profile two up -d; sleep 1
echo "== two copies without zone, 5 times 6 requests"; sed '/zone/d' steps/two-copies.conf > conf/pay.conf; W_ nginx -s reload; sleep 1
six() { for i in 1 2 3 4 5 6; do curl -s -K laptop.curl $U | grep -o 'copy .' | cut -c6 | tr '\n' ' '; done; echo; }
for n in 1 2 3 4 5; do six; done; echo "workers: $(W_ sh -c 'grep -l "nginx" /proc/[0-9]*/comm | wc -l') processes, $(W_ nproc) processors"
echo "== with zone"; cp steps/two-copies.conf conf/pay.conf; W_ nginx -s reload; sleep 1; for n in 1 2 3 4 5; do six; done
echo "== copy dies during a request (3 runs each)"
for m in GET POST; do for i in 1 2 3; do
  docker compose --profile two up -d >/dev/null 2>&1; W_ nginx -s reload >/dev/null; sleep 1
  curl -s -K laptop.curl -X $m -w "$m %{http_code} %{time_total}\n" $U/slow | grep -vE 'html|head|body|center' & sleep 1
  c=$(docker compose logs --no-log-prefix app-one app-two --since 3s | tail -1); docker compose kill app-one >/dev/null 2>&1; wait; done; done
docker compose logs --no-log-prefix web | grep '/slow' | tail -6
echo "== both copies are down"; docker compose stop app-one app-two; r "curl -s -K laptop.curl -o /dev/null -w '%{http_code}\n' $U"
docker compose --profile two down
