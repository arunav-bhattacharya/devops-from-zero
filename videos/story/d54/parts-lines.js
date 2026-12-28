// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ docker compose -f compose.yaml \\": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">compose.yaml</tspan> \\",
 "  -f compose.loki.yaml up -d --wait": "  <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">compose.loki.yaml</tspan> up <tspan fill=\"#3CCFE0\">-d</tspan> <tspan fill=\"#3CCFE0\">--wait</tspan>",
 "$ curl localhost:3100/ready": "<tspan fill=\"#3FD36B\">curl</tspan> localhost:3100/ready",
 "$ curl -X POST 'localhost:8000/hand-in?student=1503'": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-X</tspan> POST <tspan fill=\"#E9CF5E\">'localhost:8000/hand-in?student=1503'</tspan>",
 "$ docker compose stop store": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> stop store",
 "$ curl -X POST 'localhost:8000/hand-in?student=1042'": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-X</tspan> POST <tspan fill=\"#E9CF5E\">'localhost:8000/hand-in?student=1042'</tspan>",
 "$ python3 look.py '{service=\"homework\"}'": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">look.py</tspan> <tspan fill=\"#E9CF5E\">'{service=\"homework\"}'</tspan>",
 "$ python3 look.py '{service=\"homework\"} |= \"503\"'": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">look.py</tspan> <tspan fill=\"#E9CF5E\">'{service=\"homework\"} |= \"503\"'</tspan>",
 "$ python3 look.py '{service=\"homework\"}": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">look.py</tspan> <tspan fill=\"#E9CF5E\">'{service=\"homework\"}</tspan>",
 "  | json | status &gt;= 500'": "<tspan fill=\"#E9CF5E\">  | json | status &gt;= 500'</tspan>",
 "  | json | student = 1042'": "<tspan fill=\"#E9CF5E\">  | json | student = 1042'</tspan>",
 "$ docker compose start --wait store": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> start <tspan fill=\"#3CCFE0\">--wait</tspan> store",
 "$ python3 look.py 'sum(count_over_time(": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">look.py</tspan> <tspan fill=\"#E9CF5E\">'sum(count_over_time(</tspan>",
 "  {service=\"homework\"} |= \"ConnectionError\" [1m]))'": "<tspan fill=\"#E9CF5E\">  {service=\"homework\"} |= \"ConnectionError\" [1m]))'</tspan>",
 "$ docker stop campus-logs-alloy-1": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">stop</tspan> campus-logs-alloy-1",
 "$ python3 look.py --since 50h --until 23h \\": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">look.py</tspan> <tspan fill=\"#3CCFE0\">--since</tspan> 50h <tspan fill=\"#3CCFE0\">--until</tspan> 23h \\",
 "  '{day=\"example\"} |= \"8841\"'": "  <tspan fill=\"#E9CF5E\">'{day=\"example\"} |= \"8841\"'</tspan>",
 "$ docker compose logs --since 10m homework": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">compose</tspan> logs <tspan fill=\"#3CCFE0\">--since</tspan> 10m homework"
});
