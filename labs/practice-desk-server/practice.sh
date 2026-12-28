#!/usr/bin/env bash
# Start a practice AWS on this computer: moto, a free program that answers like AWS.
# It needs uv and the AWS command line, and no account. Your files in ~/.aws/config and ~/.aws/credentials stay as they are.
#   ./practice.sh        start it, make the user emma and her old server, write practice/env
#   ./practice.sh stop   stop it and delete the folder practice/
set -eu
cd "$(dirname "$0")"
PORT="${PORT:-5050}"
URL="http://localhost:$PORT"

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
rm -rf practice && mkdir practice

cat > practice/env << END
export AWS_ENDPOINT_URL=$URL
export AWS_CONFIG_FILE="$PWD/practice/config"
export AWS_SHARED_CREDENTIALS_FILE="$PWD/practice/credentials"
export AWS_PAGER="" AWS_PROFILE=learn
unset AWS_REGION AWS_DEFAULT_REGION AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_SESSION_TOKEN
END

MOTO_IAM_LOAD_MANAGED_POLICIES=true uv tool run --from 'moto[server]==5.2.7' moto_server -H 127.0.0.1 -p "$PORT" > practice/log 2>&1 &
echo $! > practice/pid
for _ in $(seq 60); do
  curl -s -o /dev/null "$URL/moto-api/" 2> /dev/null && break
  sleep 1
done

# The first calls run without a check, as a new account needs a first user.
printf '[profile learn]\nregion = eu-central-1\n' > practice/config
source practice/env
unset AWS_PROFILE
export AWS_REGION=eu-central-1 AWS_ACCESS_KEY_ID=first AWS_SECRET_ACCESS_KEY=first
aws iam create-user --user-name emma > /dev/null
aws iam put-user-policy --user-name emma --policy-name all-rights --policy-document \
  '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"*","Resource":"*"}]}'
aws iam create-access-key --user-name emma --output text \
  --query 'AccessKey.[AccessKeyId, SecretAccessKey]' > practice/new
read -r id secret < practice/new
rm practice/new
printf '[learn]\naws_access_key_id = %s\naws_secret_access_key = %s\n' "$id" "$secret" > practice/credentials

# The old server of the story: its port 22 is open to all addresses.
group=$(aws ec2 create-security-group --group-name practice-desk-old \
  --description "the old server" --query GroupId --output text)
aws ec2 authorize-security-group-ingress --group-id "$group" --ip-permissions \
  'IpProtocol=tcp,FromPort=22,ToPort=22,IpRanges=[{CidrIp=0.0.0.0/0,Description=for five minutes}]' > /dev/null
image=$(aws ec2 describe-images --filters Name=architecture,Values=arm64 \
  --query 'Images[0].ImageId' --output text)
[ "$image" = None ] && image=ami-12345678
aws ec2 run-instances --image-id "$image" --instance-type t4g.micro --security-group-ids "$group" \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=practice-desk-old}]' > /dev/null
echo "export IMAGE=$image" >> practice/env

# From here on, each call is checked against the policies.
curl -s -o /dev/null -X POST -H 'Content-Type: text/plain' -d 0 "$URL/moto-api/reset-auth"
echo "practice AWS: ready. Now type: source practice/env"
