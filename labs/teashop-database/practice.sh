#!/usr/bin/env bash
# Start a practice AWS on this computer: moto, a free program that answers like AWS. It starts no database, it only keeps the settings.
# It needs uv, Docker and the AWS command line, and no account. Your files in ~/.aws are not used and not changed.
#   ./practice.sh        start it, build the network of the Teashop, write practice/env
#   ./practice.sh stop   stop it and delete the folder practice/
set -eu
cd "$(dirname "$0")"
PORT="${PORT:-5050}"
URL="http://127.0.0.1:$PORT"
IMAGE=hashicorp/terraform:1.17.3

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
rm -rf practice && mkdir -p practice/plugins && touch practice/config practice/credentials

cat > practice/env << END
export AWS_ENDPOINT_URL=$URL AWS_REGION=eu-central-1 AWS_PAGER=""
export AWS_ACCESS_KEY_ID=practice AWS_SECRET_ACCESS_KEY=practice
export AWS_CONFIG_FILE="$PWD/practice/config" AWS_SHARED_CREDENTIALS_FILE="$PWD/practice/credentials"
unset AWS_DEFAULT_REGION AWS_PROFILE AWS_DEFAULT_PROFILE AWS_SESSION_TOKEN
END

# In this terminal, terraform is the official image. It sees only this folder and the practice AWS.
# From a container, this computer has another address.
HOST=$(docker run --rm --add-host host.docker.internal:host-gateway --entrypoint getent \
  $IMAGE ahostsv4 host.docker.internal | awk 'NR==1 {print $1}')
cat >> practice/env << END
terraform() {
  local tty=""; [ -t 0 ] && tty=-t
  docker run --rm -i \$tty -v "$PWD":"$PWD" -w "\$PWD" -e AWS_ENDPOINT_URL=http://$HOST:$PORT \\
    -e AWS_REGION -e AWS_ACCESS_KEY_ID -e AWS_SECRET_ACCESS_KEY \\
    -e TF_PLUGIN_CACHE_DIR="$PWD/practice/plugins" -e CHECKPOINT_DISABLE=1 $IMAGE "\$@"
}
END

uv tool run --from 'moto[server]==5.2.7' moto_server -H 127.0.0.1 -p "$PORT" > practice/log 2>&1 &
echo $! > practice/pid
for _ in $(seq 90); do
  curl -s -o /dev/null "$URL/moto-api/" 2> /dev/null && break
  sleep 1
done
curl -s -o /dev/null "$URL/moto-api/" || { echo "moto did NOT start, see practice/log"; exit 1; }

# The network of the Teashop stands already: two private subnets in two zones, as one group with a name.
source practice/env
vpc=$(aws ec2 create-vpc --cidr-block 10.0.0.0/16 --query Vpc.VpcId --output text)
a=$(aws ec2 create-subnet --vpc-id "$vpc" --cidr-block 10.0.11.0/24 --availability-zone eu-central-1a --query Subnet.SubnetId --output text)
b=$(aws ec2 create-subnet --vpc-id "$vpc" --cidr-block 10.0.12.0/24 --availability-zone eu-central-1b --query Subnet.SubnetId --output text)
aws rds create-db-subnet-group --db-subnet-group-name teashop-private \
  --db-subnet-group-description "private-a and private-b" --subnet-ids "$a" "$b" > /dev/null
echo "practice AWS: ready. Now type: source practice/env"
