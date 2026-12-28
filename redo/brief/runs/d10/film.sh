#!/bin/bash
# Each command of the film, in the order of the story. Run: bash redo/brief/runs/d10/film.sh LAB_FOLDER WORK_FOLDER
# All computers of the lab get a clock that the test can set (libfaketime), so the resolver of the mobile network really counts
# from six in the evening to six on the next evening. The answers come from the programs: nsd, unbound, nginx, dig, nc, curl.
HERE=$(cd "$(dirname "$0")" && pwd); LAB=$1; W=$2/film; rm -rf "${W:?}"; mkdir -p "$W/clock"; printf "silent\nshow-error\n" > "$W/clock/.curlrc"; cp -R "$LAB/." "$W"; cd "$W" || exit 1
export COMPOSE_PROJECT_NAME=dfz-d10 COMPOSE_PROGRESS=quiet CLOCK_DIR="$W/clock" COMPOSE_FILE="compose.yaml:$HERE/compose.clock.yaml"
trap 'docker compose down >/dev/null 2>&1' EXIT
clock() { python3 - "$1" "$2" > clock/new <<'P'
import sys, time, calendar
day, hms = int(sys.argv[1]), sys.argv[2]
print(f"{calendar.timegm(time.strptime(f'2027-01-{day:02} {hms}', '%Y-%m-%d %H:%M:%S')) - time.time():+.2f}")
P
  cat clock/new > clock/offset; echo; echo "== the clock: day $(($1-11)), $2"; }
on() { local w=$1; shift; echo "$w \$ $*"; docker compose exec -T -e CURL_HOME=/clock "$w" bash -c "$*" 2>&1; echo "[exit $?]"; echo; }
quiet() { local w=$1; shift; docker compose exec -T -e CURL_HOME=/clock "$w" bash -c "$*" >/dev/null 2>&1; }
# asks again and again until the resolver says exactly this number of seconds, and prints this one answer
at() { local w=$1 n=$2 a i; for i in $(seq 60); do a=$(docker compose exec -T "$w" bash -c "$DIG" 2>&1); case $a in *"	$n	"*) printf '%s $ %s\n%s\n[exit 0]\n\n' "$w" "$DIG" "$a"; return;; esac; done; echo "NOT SEEN: $n, last $a"; }
DIG='dig +noall +answer www.bookshop.example'
order() { quiet "$1" "curl -s https://www.bookshop.example/orders -d customer=$2 -d book=$3 -d price=$4"; }
clock 12 17:55:00; docker compose down >/dev/null 2>&1; docker compose up -d; sleep 2
on laptop "$DIG"
clock 12 18:00:00; echo "(somebody in the mobile network asks)"; on phone "$DIG"
clock 12 19:00:00; echo "(the move)"; cat steps/2-moved.zone > dns/bookshop.zone; on names 'nsd-control reload'; sleep 1
on laptop 'dig @203.0.113.10 +noall +answer www.bookshop.example'
on laptop "$DIG"; on office-dns 'unbound-control flush www.bookshop.example'; on laptop "$DIG"
clock 12 20:15:00; order laptop Ida Bread_at_Home 21.00
clock 12 21:32:00; order phone Omar Maps_of_the_North 24.00
clock 13 08:03:00; order laptop Paul The_Night_Train 12.00
clock 13 08:09:57; at phone 35400; on phone "curl https://www.bookshop.example/orders -d customer=Laura -d book=The_Blue_Harbour -d price=18.00"
clock 13 09:59:55; at laptop 32400; clock 13 09:59:57; at phone 28800; at phone 28795
on new 'tail -n 3 /data/orders.txt'; on old 'tail -n 3 /data/orders.txt'
on old 'tail -n 2 /var/log/nginx/access.log'
clock 13 10:20:00
on phone 'curl -I --resolve www.bookshop.example:443:203.0.113.80 https://www.bookshop.example'
on old 'nc -zv 203.0.113.80 443'; on old 'nc -zv 203.0.113.80 8080'; on old 'time nc -zv -w 3 203.0.113.80 5432'
on phone 'curl -I https://ww.bookshop.example'; on phone 'curl -I https://www.bookshop.example:8080'; on phone 'curl -I --connect-timeout 3 https://203.0.113.80:5432'
clock 13 10:30:00
on phone 'curl -I https://www.bookshop.example'
cat steps/send-on.conf > old/site.conf; on old 'nginx -t'; on old 'nginx -s reload'; sleep 1
on phone "$DIG"; on phone 'curl -I https://www.bookshop.example'
on new 'python3 shop.py add 21:32 Omar Maps_of_the_North 24.00'; on new 'python3 shop.py add 08:10 Laura The_Blue_Harbour 18.00'
on new 'tail -n 4 /data/orders.txt'
echo "(a smaller time at the name server now does not change the cache)"; sed 's/86400/60/' steps/2-moved.zone > dns/bookshop.zone; on names 'nsd-control reload'; sleep 1; on phone "$DIG"
cat steps/2-moved.zone > dns/bookshop.zone; quiet names 'nsd-control reload'
clock 13 17:41:00; order phone Rita A_Garden_in_May 15.50; on new 'tail -n 1 /data/orders.txt'; on old 'tail -n 1 /data/orders.txt'
clock 13 17:59:50; on phone "$DIG"; clock 13 18:00:05; on phone "$DIG"; on phone 'curl -I https://www.bookshop.example'
clock 13 18:10:00; on old 'tail -n 2 /var/log/nginx/access.log'
