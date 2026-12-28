// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ docker build -t nailbox:1.0 .": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">build</tspan> <tspan fill=\"#3CCFE0\">-t</tspan> nailbox:1.0 <tspan fill=\"#D392F0\" text-decoration=\"underline\">.</tspan>",
 "$ docker run -d --name nailbox \\": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">run</tspan> <tspan fill=\"#3CCFE0\">-d</tspan> <tspan fill=\"#3CCFE0\">--name</tspan> nailbox \\",
 "    -p 8000:8000 nailbox:1.0": "    <tspan fill=\"#3CCFE0\">-p</tspan> 8000:8000 nailbox:1.0",
 "$ curl localhost:8000": "<tspan fill=\"#3FD36B\">curl</tspan> localhost:8000",
 "$ docker run --rm nailbox:1.0 ls -A": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">run</tspan> <tspan fill=\"#3CCFE0\">--rm</tspan> nailbox:1.0 ls <tspan fill=\"#3CCFE0\">-A</tspan>",
 "$ docker run --rm nailbox:1.0 cat .env": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">run</tspan> <tspan fill=\"#3CCFE0\">--rm</tspan> nailbox:1.0 cat .env",
 "$ docker build -t nailbox:1.1 .": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">build</tspan> <tspan fill=\"#3CCFE0\">-t</tspan> nailbox:1.1 <tspan fill=\"#D392F0\" text-decoration=\"underline\">.</tspan>",
 "$ docker run --rm nailbox:1.1 ls -A": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">run</tspan> <tspan fill=\"#3CCFE0\">--rm</tspan> nailbox:1.1 ls <tspan fill=\"#3CCFE0\">-A</tspan>",
 "$ docker rm -f nailbox": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">rm</tspan> <tspan fill=\"#3CCFE0\">-f</tspan> nailbox",
 "    -p 8000:8000 nailbox:1.1": "    <tspan fill=\"#3CCFE0\">-p</tspan> 8000:8000 nailbox:1.1",
 "$ docker build -t my-app .": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">build</tspan> <tspan fill=\"#3CCFE0\">-t</tspan> my-app <tspan fill=\"#D392F0\" text-decoration=\"underline\">.</tspan>"
});
