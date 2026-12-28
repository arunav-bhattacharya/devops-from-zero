# env.sh: names and ports of this lesson on the shared computer. "source" it. tidy makes a log with the names of the reader
export KUBECONFIG=/tmp/dfz-d56.kube STORE=http://localhost:20560 T=/tmp/dfz-d56-lab R=$PWD/redo/brief/runs/d56 HOME=/tmp/dfz-d56-home HELM_CACHE_HOME=/tmp/dfz-d56-home/helm; mkdir -p $HOME
[ -e $KUBECONFIG ] || [[ $0 = */up.sh || $0 = */boxes.sh ]] || { echo "no cluster here: up.sh first"; exit 1; }
rm -rf $T; cp -R labs/train-tickets/cluster-logs $T
sed -i '' -e 's/^name: train/name: dfz-d56-train/' -e 's/hostPort: 8000/hostPort: 20561/' -e 's/hostPort: 9200/hostPort: 20560/' $T/kind.yaml
sed -i '' 's/image: tickets:/image: dfz-d56-tickets:/' $T/shop.yaml; cd $T
tidy() { sed -l -E -e 's/dfz-d56-//g' -e 's/localhost:20560/localhost:9200/g' -e 's/localhost:20561/localhost:8000/g' -e 's#/Users/[a-z]+#~#g' -e 's#/(private/)?tmp/[A-Za-z0-9._/-]*##g'; }
say() { echo "\$ $*" ; eval "$@" 2>&1; }
