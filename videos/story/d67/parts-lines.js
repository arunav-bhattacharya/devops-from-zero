// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ kubectl get pods -n cargo -L team": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods <tspan fill=\"#3CCFE0\">-n</tspan> cargo <tspan fill=\"#3CCFE0\">-L</tspan> team",
 "$ gh repo create cargobird/parcel-print \\": "<tspan fill=\"#3FD36B\">gh</tspan> repo create cargobird/parcel-print \\",
 "    --template cargobird/service-template \\": "    <tspan fill=\"#3CCFE0\">--template</tspan> cargobird/service-template \\",
 "    --private --clone": "    <tspan fill=\"#3CCFE0\">--private</tspan> <tspan fill=\"#3CCFE0\">--clone</tspan>",
 "$ ./check.sh": "<tspan fill=\"#3FD36B\">./check.sh</tspan>",
 "$ perl -pi -e 's/parcel-track/parcel-print/g;' \\": "<tspan fill=\"#3FD36B\">perl</tspan> <tspan fill=\"#3CCFE0\">-pi</tspan> <tspan fill=\"#3CCFE0\">-e</tspan> <tspan fill=\"#E9CF5E\">'s/parcel-track/parcel-print/g;'</tspan> \\",
 "    -e 's/my-team/print/g' \\": "    <tspan fill=\"#3CCFE0\">-e</tspan> <tspan fill=\"#E9CF5E\">'s/my-team/print/g'</tspan> \\",
 "    $(grep -rl --exclude-dir=.git parcel-track .)": "    <tspan fill=\"#D392F0\">$(</tspan><tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#3CCFE0\">-rl</tspan> <tspan fill=\"#3CCFE0\">--exclude-dir=.git</tspan> parcel-track <tspan fill=\"#D392F0\">.</tspan><tspan fill=\"#D392F0\">)</tspan>",
 "$ mv chart/parcel-track chart/parcel-print": "<tspan fill=\"#3FD36B\">mv</tspan> chart/parcel-track chart/parcel-print",
 "$ ./start.sh parcel-photo delivery": "<tspan fill=\"#3FD36B\">./start.sh</tspan> parcel-photo delivery",
 "$ docker build -t parcel-print:1.0 parcel-print": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">build</tspan> <tspan fill=\"#3CCFE0\">-t</tspan> parcel-print:1.0 parcel-print",
 "$ kind load docker-image parcel-print:1.0 --name cargobird": "<tspan fill=\"#3FD36B\">kind</tspan> load docker-image parcel-print:1.0 <tspan fill=\"#3CCFE0\">--name</tspan> cargobird",
 "$ helm install parcel-print \\": "<tspan fill=\"#3FD36B\">helm</tspan> install parcel-print \\",
 "    parcel-print/chart/parcel-print -n cargo": "    parcel-print/chart/parcel-print <tspan fill=\"#3CCFE0\">-n</tspan> cargo",
 "$ kubectl apply -f team-label.yaml": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">team-label.yaml</tspan>",
 "$ kubectl get policyreports -n cargo": "<tspan fill=\"#3FD36B\">kubectl</tspan> get policyreports <tspan fill=\"#3CCFE0\">-n</tspan> cargo",
 "$ kubectl apply -f apps-named.yaml": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">apps-named.yaml</tspan>",
 "$ kubectl get pods -n cargo -o json \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods <tspan fill=\"#3CCFE0\">-n</tspan> cargo <tspan fill=\"#3CCFE0\">-o</tspan> json \\",
 "    | jq -r -f cost.jq": "    | <tspan fill=\"#3FD36B\">jq</tspan> <tspan fill=\"#3CCFE0\">-r</tspan> <tspan fill=\"#3CCFE0\">-f</tspan> cost.jq",
 "$ kubectl get pods -A -L team": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods <tspan fill=\"#3CCFE0\">-A</tspan> <tspan fill=\"#3CCFE0\">-L</tspan> team"
});
