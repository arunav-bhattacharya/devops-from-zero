#!/usr/bin/env bash
# setup.sh        makes the keys, starts the servers, and does the work by hand
#                 of Monday: three logins, and one forgotten step on web3
# setup.sh down   removes the servers, the image and the keys
set -euo pipefail
cd "$(dirname "$0")"
K=.keys

if [[ "${1:-}" == "down" ]]; then
  docker compose down --timeout 5
  docker image rm -f parcelpost-server:1 > /dev/null || true
  rm -rf "$K" files/bank-ca.crt
  exit 0
fi

# 1. The keys. They stay in .keys on this computer, and .gitignore names them.
if [[ ! -d "$K" ]]; then
  mkdir -p "$K/bank" && chmod 700 "$K"
  ssh-keygen -q -t ed25519 -N '' -C parcelpost-practice -f "$K/id_ed25519"
  new_ca() {   # name of the authority, name of the file
    openssl req -x509 -newkey rsa:2048 -nodes -days 365 -subj "/CN=$1" \
      -addext "basicConstraints=critical,CA:TRUE" \
      -addext "keyUsage=critical,keyCertSign" \
      -keyout "$K/$2.key" -out "$K/$2.crt" 2>/dev/null
  }
  new_ca "Practice Bank 2026" bank-ca
  new_ca "Practice Bank 2020" old-bank-ca
  openssl req -newkey rsa:2048 -nodes -subj "/CN=pay.bank.example" \
    -keyout "$K/bank/server.key" -out "$K/server.csr" 2>/dev/null
  printf '%s\n' "subjectAltName=DNS:pay.bank.example" \
    "authorityKeyIdentifier=keyid" > "$K/server.ext"
  openssl x509 -req -in "$K/server.csr" -CA "$K/bank-ca.crt" \
    -CAkey "$K/bank-ca.key" -CAcreateserial -days 365 \
    -extfile "$K/server.ext" -out "$K/bank/server.crt" 2>/dev/null
fi
cp "$K/bank-ca.crt" files/bank-ca.crt

# 2. The servers.
docker compose up -d --build --quiet-pull > "$K/start.log" 2>&1 || { cat "$K/start.log"; exit 1; }

# 3. The work by hand. The certificate for web3 is the forgotten step.
put() { docker compose exec -T "$1" bash -c "cat > $2 && chmod 644 $2" < "$3"; }
for s in web1 web2 web3; do
  docker compose exec -T "$s" bash -c \
    'install -d -m 700 -o ubuntu -g ubuntu /home/ubuntu/.ssh
     cat > /home/ubuntu/.ssh/authorized_keys
     chown ubuntu:ubuntu /home/ubuntu/.ssh/authorized_keys' < "$K/id_ed25519.pub"
  put "$s" /etc/parcelpost/old-bank-ca.crt "$K/old-bank-ca.crt"
  put "$s" /etc/parcelpost/payments.conf files/payments.conf
  if [[ "$s" != web3 ]]; then
    put "$s" /etc/parcelpost/bank-ca.crt files/bank-ca.crt
  fi
  docker compose exec -T "$s" bash -c \
    'until systemctl is-active -q ssh; do sleep 1; done 2>/dev/null
     systemctl enable -q --now payments'
done

# 4. Wait for SSH, and keep the host key of each server.
rm -f "$K/known_hosts"
while read -r _ port; do
  for _ in $(seq 1 30); do
    ssh-keyscan -p "$port" 127.0.0.1 2>/dev/null >> "$K/known_hosts" || true
    grep -q ":$port " "$K/known_hosts" && break
    sleep 1
  done
done < <(grep "  Port" ssh_config)
docker compose restart --timeout 2 lb 2>/dev/null
echo "web1, web2 and web3 are ready"
