// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ terraform init": "<tspan fill=\"#3FD36B\">terraform</tspan> init",
 "$ terraform plan -var='first_port=tea'": "<tspan fill=\"#3FD36B\">terraform</tspan> plan <tspan fill=\"#3CCFE0\">-var=</tspan><tspan fill=\"#E9CF5E\">'first_port=tea'</tspan>",
 "$ terraform plan -var='first_port=80'": "<tspan fill=\"#3FD36B\">terraform</tspan> plan <tspan fill=\"#3CCFE0\">-var=</tspan><tspan fill=\"#E9CF5E\">'first_port=80'</tspan>",
 "$ terraform console": "<tspan fill=\"#3FD36B\">terraform</tspan> console",
 "$ terraform output": "<tspan fill=\"#3FD36B\">terraform</tspan> output",
 "$ terraform apply": "<tspan fill=\"#3FD36B\">terraform</tspan> apply",
 "$ docker ps": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">ps</tspan>",
 "$ terraform state list": "<tspan fill=\"#3FD36B\">terraform</tspan> state list",
 "$ docker exec tea-shop-8102 sh -c \\": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">exec</tspan> tea-shop-8102 sh <tspan fill=\"#3CCFE0\">-c</tspan> \\",
 "    'echo order 1042 &gt; /orders.txt'": "    <tspan fill=\"#E9CF5E\">'echo order 1042 &gt; /orders.txt'</tspan>",
 "$ docker exec tea-shop-8102 cat /orders.txt": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">exec</tspan> tea-shop-8102 cat /orders.txt",
 "$ terraform plan \\": "<tspan fill=\"#3FD36B\">terraform</tspan> plan \\",
 "    -var='cities=[\"oslo\",\"rome\"]'": "    <tspan fill=\"#3CCFE0\">-var=</tspan><tspan fill=\"#E9CF5E\">'cities=[\"oslo\",\"rome\"]'</tspan>",
 "$ terraform apply \\": "<tspan fill=\"#3FD36B\">terraform</tspan> apply \\",
 "$ docker exec tea-shop-8102 printenv CITY": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">exec</tspan> tea-shop-8102 printenv CITY",
 "$ terraform plan": "<tspan fill=\"#3FD36B\">terraform</tspan> plan"
});
