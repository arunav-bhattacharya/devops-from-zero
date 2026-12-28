// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ docker compose up -d --build --wait": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> up <tspan fill=\"#3CCFE0\">-d</tspan> <tspan fill=\"#3CCFE0\">--build</tspan> <tspan fill=\"#3CCFE0\">--wait</tspan>",
 "$ curl -d 4711 localhost:8000/swap": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-d</tspan> 4711 localhost:8000/swap",
 "$ docker compose run --rm k6 run /load/guest.js": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> run <tspan fill=\"#3CCFE0\">--rm</tspan> k6 run /load/guest.js",
 "$ docker compose run --rm k6 run --vus 10 --duration 30s /load/guest.js": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> run <tspan fill=\"#3CCFE0\">--rm</tspan> k6 run <tspan fill=\"#3CCFE0\">--vus</tspan> 10 <tspan fill=\"#3CCFE0\">--duration</tspan> 30s /load/guest.js",
 "$ docker compose run --rm k6 run -e RATE=10 /load/crowd.js": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> run <tspan fill=\"#3CCFE0\">--rm</tspan> k6 run <tspan fill=\"#3CCFE0\">-e</tspan> RATE=10 /load/crowd.js",
 "$ docker compose run --rm k6 run -e RATE=33 /load/crowd.js": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> run <tspan fill=\"#3CCFE0\">--rm</tspan> k6 run <tspan fill=\"#3CCFE0\">-e</tspan> RATE=33 /load/crowd.js",
 "$ docker stats --no-stream": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">stats</tspan> <tspan fill=\"#3CCFE0\">--no-stream</tspan>",
 "$ curl localhost:8000/line": "<tspan fill=\"#3FD36B\">curl</tspan> localhost:8000/line",
 "$ docker compose exec db psql -f /lines.sql": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> exec db psql <tspan fill=\"#3CCFE0\">-f</tspan> /lines.sql",
 "$ VERSION=2 docker compose up -d --wait shop": "VERSION=2 <tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> up <tspan fill=\"#3CCFE0\">-d</tspan> <tspan fill=\"#3CCFE0\">--wait</tspan> shop",
 "$ docker compose run --rm k6 run -e RATE=66 /load/crowd.js": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> run <tspan fill=\"#3CCFE0\">--rm</tspan> k6 run <tspan fill=\"#3CCFE0\">-e</tspan> RATE=66 /load/crowd.js",
 "$ docker compose run --rm k6 run -e RATE=400 /load/crowd.js": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> run <tspan fill=\"#3CCFE0\">--rm</tspan> k6 run <tspan fill=\"#3CCFE0\">-e</tspan> RATE=400 /load/crowd.js",
 "$ echo $?": "<tspan fill=\"#3FD36B\">echo</tspan> <tspan fill=\"#87D75F\">$?</tspan>"
});
