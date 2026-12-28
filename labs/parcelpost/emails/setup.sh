#!/usr/bin/env bash
# setup.sh        makes the key and the password of the Vault, starts the
#                 servers, and runs the playbook one time
# setup.sh down   removes the servers, the image, the key and the password
set -euo pipefail
cd "$(dirname "$0")"
K=.keys

if [[ "${1:-}" == "down" ]]; then
  docker compose down --timeout 5
  docker image rm -f parcelpost-server:1 > /dev/null || true
  rm -rf "$K" .vault_pass
  exit 0
fi
command -v ansible-playbook > /dev/null || {
  echo "Install Ansible first: uv tool install ansible-core"; exit 1; }

# 1. The SSH key and the password of the Vault. Both stay on this computer,
#    and .gitignore names them.
mkdir -p "$K" && chmod 700 "$K"
[[ -f "$K/id_ed25519" ]] ||
  ssh-keygen -q -t ed25519 -N '' -C parcelpost-practice -f "$K/id_ed25519"
[[ -f .vault_pass ]] ||
  (umask 077; echo "practice-vault-$(openssl rand -hex 6)" > .vault_pass)

# 2. The servers.
docker compose up -d --build --quiet-pull > "$K/start.log" 2>&1 ||
  { cat "$K/start.log"; exit 1; }

# 3. The key goes to each server. Then wait for SSH, and keep the host key.
rm -f "$K/known_hosts"
while read -r _ port; do
  s="web${port: -1}"
  docker compose exec -T "$s" bash -c \
    'install -d -m 700 -o ubuntu -g ubuntu /home/ubuntu/.ssh
     cat > /home/ubuntu/.ssh/authorized_keys
     chown ubuntu:ubuntu /home/ubuntu/.ssh/authorized_keys' < "$K/id_ed25519.pub"
  for _ in $(seq 1 30); do
    ssh-keyscan -p "$port" 127.0.0.1 2> /dev/null >> "$K/known_hosts" || true
    grep -q ":$port " "$K/known_hosts" && break
    sleep 1
  done
done < <(grep "  Port" ssh_config)

# 4. The playbook writes the settings. Then the load balancer starts again.
ansible-playbook site.yml > "$K/first-run.log" 2>&1 ||
  { cat "$K/first-run.log"; exit 1; }
docker compose restart --timeout 2 lb 2> /dev/null
echo "web1, web2 and web3 are ready"
