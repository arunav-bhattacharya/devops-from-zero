#!/usr/bin/env bash
# Write a sign-in file for the agent: the address of the cluster, and a token for one hour.
set -euo pipefail
umask 077                       # only you can read the file
token=$(kubectl create token agent-reader -n bookshop --duration=1h)
server=$(kubectl config view --minify --raw -o jsonpath='{.clusters[0].cluster.server}')
ca=$(kubectl config view --minify --raw \
  -o jsonpath='{.clusters[0].cluster.certificate-authority-data}')
cat > agent.kubeconfig <<END
apiVersion: v1
kind: Config
clusters:
  - name: bookshop
    cluster: {server: "$server", certificate-authority-data: "$ca"}
users:
  - name: agent-reader
    user: {token: "$token"}
contexts:
  - name: agent
    context: {cluster: bookshop, user: agent-reader, namespace: bookshop}
current-context: agent
END
echo "Wrote agent.kubeconfig. The token ends in one hour."
