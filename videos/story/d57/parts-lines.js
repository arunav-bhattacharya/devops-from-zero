// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ docker compose logs --no-log-prefix | grep '\"4902\"'": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> logs <tspan fill=\"#3CCFE0\">--no-log-prefix</tspan> | <tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#E9CF5E\">'\"4902\"'</tspan>",
 "$ docker compose exec store redis-cli info commandstats \\": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> exec store redis-cli info commandstats \\",
 "    | grep cmdstat_set:": "    | <tspan fill=\"#3FD36B\">grep</tspan> cmdstat_set:",
 "$ docker compose up -d --build": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> up <tspan fill=\"#3CCFE0\">-d</tspan> <tspan fill=\"#3CCFE0\">--build</tspan>",
 "$ curl -X POST localhost:8000/orders/4901": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-X</tspan> POST localhost:8000/orders/4901",
 "$ docker compose exec ticket python fill.py 40000": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> exec ticket python <tspan fill=\"#D392F0\">fill.py</tspan> 40000",
 "$ curl -X POST localhost:8000/clean-up": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-X</tspan> POST localhost:8000/clean-up",
 "$ curl -X POST localhost:8000/orders/4902": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-X</tspan> POST localhost:8000/orders/4902",
 "$ docker compose logs --no-log-prefix ticket | tail -3": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> logs <tspan fill=\"#3CCFE0\">--no-log-prefix</tspan> ticket | <tspan fill=\"#3FD36B\">tail</tspan> <tspan fill=\"#3CCFE0\">-3</tspan>",
 "$ WORKERS=1 docker compose up -d ticket": "WORKERS=1 <tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> up <tspan fill=\"#3CCFE0\">-d</tspan> ticket",
 "$ curl -H 'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' \\": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-H</tspan> <tspan fill=\"#E9CF5E\">'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01'</tspan> \\",
 "    -X POST localhost:8000/orders/4903": "    <tspan fill=\"#3CCFE0\">-X</tspan> POST localhost:8000/orders/4903",
 "$ WITHOUT=requests docker compose up -d ticket": "WITHOUT=requests <tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> up <tspan fill=\"#3CCFE0\">-d</tspan> ticket",
 "$ curl -X POST localhost:8000/orders/4904": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-X</tspan> POST localhost:8000/orders/4904"
});
