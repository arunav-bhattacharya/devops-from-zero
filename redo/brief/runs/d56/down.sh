# down.sh: removes the cluster and the image of this lesson
source redo/brief/runs/d56/env.sh
kind delete cluster --name dfz-d56-train-tickets; docker rmi -f dfz-d56-tickets:2.0 >/dev/null 2>&1; docker image prune -f --filter label=dfz=d56 >/dev/null; rm -rf /tmp/dfz-d56-*; docker ps -a | grep d56
