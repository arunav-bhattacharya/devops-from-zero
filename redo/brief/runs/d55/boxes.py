# boxes.py: writes the commands of all boxes of the page, then the task, then two more cases, as one list for runbox.py. Prints it
import json, re
L = json.load(open("redo/content/lessons/d55.json"))
for i, s in enumerate(L["sections"], 1):
    print(f"## box {i}: {s['try']['title']}\n{s['try']['code']['src']}")
    if i == 6: print("## KIBANA")
print("## the task\n" + L["lab"]["run"] + r"""
sleep 5
curl -d amount=48 localhost:8000/orders/4811
VERSION=1.6 PAYMENT_KEY=yes docker compose up -d --build app
sleep 25
curl 'localhost:9200/tickets-logs-*/_search?q=order:4811&sort=@timestamp' | jq -r '.hits.hits[]._source | [.version, .event] | join("  ")'
curl -H 'Content-Type: application/json' 'localhost:9200/_query?format=txt' -d @double-payments.json
## a restart keeps the log (normal driver)
docker run -d --name tickets-old tickets:1.4
sleep 2
docker restart tickets-old
sleep 2
docker logs tickets-old
docker rm -f tickets-old
## the store is away, and Fluent Bit starts again
docker compose stop elasticsearch
curl -d amount=10 localhost:8000/orders/4804
sleep 24
docker compose restart fluent-bit
docker compose start elasticsearch
sleep 75
curl 'localhost:9200/tickets-logs-*/_count?q=order:4804' | jq .count
docker compose down -v""")
