#!/usr/bin/env bash
# Start the practice shop on this computer, with moto: a free program that answers like AWS. It needs uv and the AWS command line, and no account.
# Your files in ~/.aws are not used and not changed.
#   ./practice.sh        start moto, get boto3 for Python, write practice/env
#   ./practice.sh stop   stop moto and the mail program, and delete the folder practice/
set -eu
cd "$(dirname "$0")"
PORT="${PORT:-5070}" MAIL_PORT="${MAIL_PORT:-5071}"
URL="http://localhost:$PORT"

if [ "${1:-start}" = stop ]; then
  for f in practice/pid practice/mailer.pid; do
    [ -f "$f" ] && kill "$(cat "$f")" 2> /dev/null || true
  done
  rm -rf practice
  echo "practice shop: stopped"
  exit 0
fi

if curl -s -o /dev/null "$URL/moto-api/" 2> /dev/null; then
  echo "Port $PORT is busy. Run ./practice.sh stop first, or choose a port: PORT=5080 ./practice.sh"
  # the box goes on after this line, so its next commands must not reach a real account
  [ -f practice/env ] || { mkdir -p practice; echo "export AWS_ENDPOINT_URL=$URL AWS_REGION=eu-central-1 AWS_ACCESS_KEY_ID=practice AWS_SECRET_ACCESS_KEY=practice; unset AWS_PROFILE AWS_SESSION_TOKEN" > practice/env; }
  exit 1
fi
rm -rf practice && mkdir practice && touch practice/config practice/credentials

cat > practice/env << END
export AWS_ENDPOINT_URL=$URL AWS_REGION=eu-central-1 AWS_DEFAULT_REGION=eu-central-1 AWS_PAGER="" MAIL_PORT=$MAIL_PORT
export AWS_ACCESS_KEY_ID=practice AWS_SECRET_ACCESS_KEY=practice
export AWS_CONFIG_FILE="$PWD/practice/config" AWS_SHARED_CREDENTIALS_FILE="$PWD/practice/credentials"
unset AWS_PROFILE AWS_DEFAULT_PROFILE AWS_SESSION_TOKEN
case ":\$PATH:" in *":$PWD/practice/venv/bin:"*) ;; *) export PATH="$PWD/practice/venv/bin:\$PATH" ;; esac
END

uv venv --quiet --python '>=3.11' practice/venv
uv pip install --quiet --python practice/venv/bin/python boto3==1.45.8
uv tool run --from 'moto[server]==5.2.7' moto_server -H 127.0.0.1 -p "$PORT" >> practice/log 2>&1 &
echo $! > practice/pid
for _ in $(seq 60); do
  curl -s -o /dev/null "$URL/moto-api/" 2> /dev/null && break
  sleep 1
done
curl -s -o /dev/null "$URL/moto-api/" || { echo "moto did NOT start, see practice/log"; exit 1; }
echo "practice shop: ready. Now type: source practice/env"
