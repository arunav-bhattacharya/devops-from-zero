# boxes.sh: each box of the page and the task, from an empty Docker to the end, in one cluster. full.sh (the disk with no last mark) runs alone, because the store does not come back
source redo/brief/runs/d56/env.sh; cd - >/dev/null
C="dfz-d56-train-tickets"
for i in 1 2 3 4 5 6; do kind delete cluster --name $C >/dev/null 2>&1; docker ps -a --format '{{.Names}}' | grep -q "^$C" || break; sleep 20; done   # a cluster of a run that stopped
docker ps -a --format '{{.Names}}' | grep -q "^$C" && { echo "the old cluster $C does not go away"; exit 1; }
# fill.py needs one minute, and more than 110 seconds on a busy computer: the same limit as for the commands that wait
B=/tmp/dfz-d56-runbox.py; sed -e 's/rollout status|/rollout status|fill[.]py|/' -e "s#pathlib.Path(__file__).resolve().parents\[1\]#pathlib.Path('$PWD/redo')#" redo/tools/runbox.py > $B; grep -q 'fill\[.\]py' $B || exit 1
box() { python3 $B d56 $T $1 --names train-tickets-worker2,train-tickets-worker,train-tickets-control-plane,train-tickets --images tickets --ports 9200,8000; }
{ date -u; uptime; box --page; box redo/brief/runs/d56/task.cmds; docker stats --no-stream | grep d56; uptime; } 2>&1 | tidy | tee $R/boxes.new
grep -q "stopped after" $R/boxes.new || ! grep -qx 429 $R/boxes.new || mv $R/boxes.new $R/boxes.log      # a run that stopped does not replace a good log
bash redo/brief/runs/d56/down.sh
