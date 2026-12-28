# boxes.sh: each box of the page and the task, from an empty Docker to the end, in one cluster
source redo/brief/runs/d56/env.sh; cd - >/dev/null
box() { python3 redo/tools/runbox.py d56 $T $1 --names train-tickets-worker2,train-tickets-worker,train-tickets-control-plane,train-tickets --images tickets --ports 9200,8000; }
{ date -u; box --page; box redo/brief/runs/d56/task.cmds; docker stats --no-stream | grep d56; } 2>&1 | tidy | tee $R/boxes.log
bash redo/brief/runs/d56/full.sh   # the last one: the store does not come back
