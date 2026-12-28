// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ terraform init": "<tspan fill=\"#3FD36B\">terraform</tspan> init",
 "$ terraform apply": "<tspan fill=\"#3FD36B\">terraform</tspan> apply",
 "$ docker ps": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">ps</tspan>",
 "$ ./shop.sh list tea-db-calm-owl": "<tspan fill=\"#3FD36B\">./shop.sh</tspan> list tea-db-calm-owl",
 "$ ./shop.sh list": "<tspan fill=\"#3FD36B\">./shop.sh</tspan> list",
 "$ terraform state list": "<tspan fill=\"#3FD36B\">terraform</tspan> state list",
 "$ terraform state show docker_container.main": "<tspan fill=\"#3FD36B\">terraform</tspan> state show docker_container.main",
 "$ grep PASSWORD terraform.tfstate": "<tspan fill=\"#3FD36B\">grep</tspan> PASSWORD terraform.tfstate",
 "$ terraform plan": "<tspan fill=\"#3FD36B\">terraform</tspan> plan",
 "$ docker exec tea-db-brave-fox pg_dump \\": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">exec</tspan> tea-db-brave-fox pg_dump \\",
 "    -U postgres --data-only -t orders postgres \\": "    <tspan fill=\"#3CCFE0\">-U</tspan> postgres <tspan fill=\"#3CCFE0\">--data-only</tspan> <tspan fill=\"#3CCFE0\">-t</tspan> orders postgres \\",
 "    | docker exec -i tea-db-calm-owl psql -U postgres": "    | <tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">exec</tspan> <tspan fill=\"#3CCFE0\">-i</tspan> tea-db-calm-owl psql <tspan fill=\"#3CCFE0\">-U</tspan> postgres",
 "$ terraform destroy": "<tspan fill=\"#3FD36B\">terraform</tspan> destroy",
 "$ docker network inspect -f '{{.Id}}' tea-net": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">network</tspan> inspect <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#E9CF5E\">'{{.Id}}'</tspan> tea-net",
 "$ docker update --restart no tea-db-calm-owl": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">update</tspan> <tspan fill=\"#3CCFE0\">--restart</tspan> no tea-db-calm-owl",
 "$ terraform plan -refresh-only": "<tspan fill=\"#3FD36B\">terraform</tspan> plan <tspan fill=\"#3CCFE0\">-refresh-only</tspan>",
 "$ terraform init -migrate-state": "<tspan fill=\"#3FD36B\">terraform</tspan> init <tspan fill=\"#3CCFE0\">-migrate-state</tspan>"
});
