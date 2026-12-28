# check.sh: the fresh checker runs boxes of the page again, on a copy of the lab with its own names and ports. Log: check.log. Run: redo/tools/m2.sh LESSON lab redo/brief/runs/LESSON/check.sh
I=d55; W=$(mktemp -d); export HOME=$W/home; mkdir -p "$HOME" "$W/lab"; bash redo/brief/runs/$I/copy.sh "$W/lab"
trap '(cd "$W/lab" && docker compose down -v >/dev/null 2>&1); docker image rm $(docker images -q --filter "reference=dfz-$I-*") >/dev/null 2>&1; docker image prune -f --filter label=dfz=$I >/dev/null; rm -rf "$W"' EXIT
for i in elasticsearch:9.5.5 kibana:9.5.5 fluent/fluent-bit:5.1.5; do docker pull -q $i; done
docker images --format '{{.Repository}}:{{.Tag}}' | grep -E 'elastic|kibana|fluent|otel|jaeger|redis|python'
python3 - $I > "$W/boxes.cmds" <<'P'
import json, sys
i = sys.argv[1]; L = json.load(open(f"redo/content/lessons/{i}.json"))
for n in {"d55": range(7), "d57": (0, 2, 4, 5, 6)}[i]:
    t = L["sections"][n]["try"]; print(f"## box {n + 1}: {t['title']}\n{t['code']['src']}")
    if (i, n) == ("d57", 4): print("docker compose exec store redis-cli info commandstats | grep cmdstat_set:\ndocker compose logs --no-log-prefix ticket | tail -3")
P
python3 redo/tools/runbox.py $I "$W/lab" "$W/boxes.cmds" --names tickets-old --images tickets --ports 8000,9200,5601,24224 2>&1 | grep -vE '^#|Pulling|Pull|Download|Extract|Waiting|Creating|Created|Starting|Stopping|Removing' | cut -c1-260 > redo/brief/runs/$I/check.log
