#!/usr/bin/env bash
# Start a practice AWS on this computer: moto, a free program that answers like AWS.
# It needs uv and the AWS command line, and no account. Your files in ~/.aws/config and ~/.aws/credentials stay as they are.
#   ./practice.sh        start it, make the user victor, the role counter and the bucket, write practice/env
#   ./practice.sh stop   stop it and delete the folder practice/
set -eu
cd "$(dirname "$0")"
PORT="${PORT:-5050}"
URL="http://localhost:$PORT"

# The command line keeps the short keys of a role in ~/.aws/cli/cache. Remove those of this practice, and no others.
forget_role() {
  grep -lsE 'arn:aws:sts::123456789012:assumed-role/(counter|mailer)/' ~/.aws/cli/cache/*.json |
    while read -r file; do rm "$file"; done || true
}

if [ "${1:-start}" = stop ]; then
  forget_role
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
forget_role
rm -rf practice && mkdir practice

cat > practice/env << END
export AWS_ENDPOINT_URL=$URL
export AWS_CONFIG_FILE="$PWD/practice/config"
export AWS_SHARED_CREDENTIALS_FILE="$PWD/practice/credentials"
export AWS_PAGER="" AWS_PROFILE=bookshop
unset AWS_REGION AWS_DEFAULT_REGION AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_SESSION_TOKEN
END

uv tool run --from 'moto[server]==5.2.7' moto_server -H 127.0.0.1 -p "$PORT" >> practice/log 2>&1 &
echo $! > practice/pid
for _ in $(seq 60); do
  curl -s -o /dev/null "$URL/moto-api/" 2> /dev/null && break
  sleep 1
done

# The first calls run without a check, as a new account needs a first user.
printf '[profile bookshop]\nregion = eu-central-1\n' > practice/config
source practice/env
unset AWS_PROFILE
export AWS_REGION=eu-central-1 AWS_ACCESS_KEY_ID=first AWS_SECRET_ACCESS_KEY=first
aws iam create-user --user-name victor > /dev/null
aws iam put-user-policy --user-name victor --policy-name all-rights --policy-document \
  '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"*","Resource":"*"}]}'
aws iam create-access-key --user-name victor --output text \
  --query 'AccessKey.[AccessKeyId, SecretAccessKey]' > practice/new
read -r id secret < practice/new
rm practice/new
printf '[bookshop]\naws_access_key_id = %s\naws_secret_access_key = %s\n' "$id" "$secret" > practice/credentials

# From here on, each call is checked against the policies.
curl -s -o /dev/null -X POST -H 'Content-Type: text/plain' -d 0 "$URL/moto-api/reset-auth"

# The role of the counting script, with all rights, as in the story. The profile "counter" takes it.
source practice/env
aws iam create-role --role-name counter --assume-role-policy-document file://trust.json > /dev/null
aws iam put-role-policy --role-name counter --policy-name counter --policy-document file://all.json
printf '[profile counter]\nrole_arn = arn:aws:iam::123456789012:role/counter\nsource_profile = bookshop\nregion = eu-central-1\n' >> practice/config
./fill.sh
echo "practice AWS: ready. Now type: source practice/env"
