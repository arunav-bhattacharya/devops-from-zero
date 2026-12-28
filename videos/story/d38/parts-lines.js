// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ docker run -d --name shop \\": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">run</tspan> <tspan fill=\"#3CCFE0\">-d</tspan> <tspan fill=\"#3CCFE0\">--name</tspan> shop \\",
 "    --restart always nginx:1.28": "    <tspan fill=\"#3CCFE0\">--restart</tspan> always nginx:1.28",
 "$ docker ps": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">ps</tspan>",
 "$ docker exec shop nginx -s stop": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">exec</tspan> shop nginx <tspan fill=\"#3CCFE0\">-s</tspan> stop",
 "$ docker build -t bookshop:1.0 .": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">build</tspan> <tspan fill=\"#3CCFE0\">-t</tspan> bookshop:1.0 <tspan fill=\"#D392F0\" text-decoration=\"underline\">.</tspan>",
 "$ docker build -t bookshop:1.1 .": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">build</tspan> <tspan fill=\"#3CCFE0\">-t</tspan> bookshop:1.1 <tspan fill=\"#D392F0\" text-decoration=\"underline\">.</tspan>",
 "$ docker tag bookshop:1.1 \\": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">tag</tspan> bookshop:1.1 \\",
 "    localhost:5001/bookshop:1.1": "    localhost:5001/bookshop:1.1",
 "$ docker push \\": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">push</tspan> \\",
 "$ kubectl create \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> create \\",
 "  deployment web \\": "  deployment web \\",
 "  --image=bookshop:1.1 --replicas=3": "  <tspan fill=\"#3CCFE0\">--image=bookshop:1.1</tspan> <tspan fill=\"#3CCFE0\">--replicas=3</tspan>",
 "$ kind create cluster --name devops": "<tspan fill=\"#3FD36B\">kind</tspan> create cluster <tspan fill=\"#3CCFE0\">--name</tspan> devops",
 "$ kind load docker-image bookshop:1.1 \\": "<tspan fill=\"#3FD36B\">kind</tspan> load docker-image bookshop:1.1 \\",
 "    --name devops": "    <tspan fill=\"#3CCFE0\">--name</tspan> devops",
 "$ kubectl create deployment web \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> create deployment web \\",
 "    --image=bookshop:1.1 --replicas=3": "    <tspan fill=\"#3CCFE0\">--image=bookshop:1.1</tspan> <tspan fill=\"#3CCFE0\">--replicas=3</tspan>",
 "$ kubectl get pods": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods",
 "$ kubectl delete pod web-6f9bd45d68-9mpr6": "<tspan fill=\"#3FD36B\">kubectl</tspan> delete pod web-6f9bd45d68-9mpr6",
 "$ kubectl": "<tspan fill=\"#3FD36B\">kubectl</tspan>"
});
