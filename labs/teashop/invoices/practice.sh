#!/usr/bin/env bash
# Start a practice AWS on this computer: moto, a free program that answers like AWS.
# It needs uv, Docker and the AWS command line, and no account. Your files in ~/.aws stay as they are.
#   ./practice.sh        start it, make the user peter, write practice/env
#   ./practice.sh stop   stop it and delete the folder practice/
set -euo pipefail
cd "$(dirname "$0")"
PORT="${PORT:-5050}"
URL="http://127.0.0.1:$PORT"

if [ "${1:-start}" = stop ]; then
  [ -f practice/pid ] && kill "$(cat practice/pid)" 2> /dev/null || true
  rm -rf practice
  echo "practice AWS: stopped"
  exit 0
fi

if curl -s -o /dev/null "$URL/moto-api/" 2> /dev/null; then
  echo "Port $PORT is busy: a practice cloud still runs. Run ./practice.sh stop in its folder, or choose a port: PORT=5051 ./practice.sh"
  # the box goes on after this line, so its next commands must not reach a real account
  [ -f practice/env ] || { mkdir -p practice; echo "export AWS_ENDPOINT_URL=$URL AWS_REGION=eu-central-1 AWS_ACCESS_KEY_ID=practice AWS_SECRET_ACCESS_KEY=practice; unset AWS_PROFILE AWS_SESSION_TOKEN" > practice/env; }
  exit 1
fi
rm -rf practice && mkdir -p practice/plugins

cat > practice/env << END
export AWS_ENDPOINT_URL=$URL
export AWS_CONFIG_FILE="$PWD/practice/config"
export AWS_SHARED_CREDENTIALS_FILE="$PWD/practice/credentials"
export AWS_PAGER="" AWS_PROFILE=teashop AWS_REGION=eu-central-1
export TF_PLUGIN_CACHE_DIR="$PWD/practice/plugins"
unset AWS_DEFAULT_REGION AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_SESSION_TOKEN
END

# In this terminal, terraform is the official image. It sees only this folder and the practice AWS.
# From a container, this computer has another address. S3 also wants a name with the account number in front.
HOST=$(docker run --rm --add-host host.docker.internal:host-gateway --entrypoint getent \
  hashicorp/terraform:1.17.3 ahostsv4 host.docker.internal | awk 'NR==1 {print $1}')
cat >> practice/env << END
terraform() {
  local tty=""; [ -t 0 ] && tty=-t
  docker run --rm -i \$tty -v "$PWD":"$PWD" -w "\$PWD" --add-host 123456789012.practice.test:$HOST \\
    -e AWS_ENDPOINT_URL=http://$HOST:$PORT -e AWS_ENDPOINT_URL_S3_CONTROL=http://practice.test:$PORT \\
    -e AWS_CONFIG_FILE -e AWS_SHARED_CREDENTIALS_FILE -e AWS_PROFILE -e AWS_REGION \\
    -e AWS_ACCESS_KEY_ID -e AWS_SECRET_ACCESS_KEY -e AWS_SESSION_TOKEN \\
    -e TF_PLUGIN_CACHE_DIR -e CHECKPOINT_DISABLE=1 hashicorp/terraform:1.17.3 "\$@"
}
END

uv run --quiet --no-project --with 'moto[server]==5.2.7' python practice-aws.py -H 127.0.0.1 -p "$PORT" > practice/log 2>&1 &
echo $! > practice/pid
for _ in $(seq 90); do
  curl -s -o /dev/null "$URL/moto-api/" 2> /dev/null && break
  sleep 1
done

# The first calls run without a check, as a new account needs a first user.
printf '[profile teashop]\nregion = eu-central-1\n' > practice/config
source practice/env
unset AWS_PROFILE
export AWS_ACCESS_KEY_ID=first AWS_SECRET_ACCESS_KEY=first
aws iam create-user --user-name peter > /dev/null
aws iam put-user-policy --user-name peter --policy-name all-rights --policy-document \
  '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"*","Resource":"*"}]}'
aws iam create-access-key --user-name peter --output text \
  --query 'AccessKey.[AccessKeyId, SecretAccessKey]' > practice/new
read -r id secret < practice/new
rm practice/new
printf '[teashop]\naws_access_key_id = %s\naws_secret_access_key = %s\n' "$id" "$secret" > practice/credentials

# From here on, each call is checked against the policies.
curl -s -o /dev/null -X POST -H 'Content-Type: text/plain' -d 0 "$URL/moto-api/reset-auth"
echo "practice AWS: ready. Now type: source practice/env"
