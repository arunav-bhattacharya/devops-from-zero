#!/usr/bin/env bash
# Runs the script of the first start in a container on this computer.
# It needs Docker, the practice AWS, and the app files that ./server-up.sh puts into the bucket.
#   ./rehearse.sh               run first-start.sh on a new practice server
#   ./rehearse.sh other.sh      run a different script
#   ./rehearse.sh stop          delete the container and its image
set -euo pipefail
cd "$(dirname "$0")"
BOX="${BOX:-practice-desk-rehearsal}"
ROLE=practice-desk-rehearsal
if [ "${1:-}" = stop ]; then
  docker rm -f "$BOX" > /dev/null 2>&1 || true
  docker rmi "$BOX" > /dev/null 2>&1 || true
  echo "practice server: deleted"
  exit 0
fi
: "${AWS_ENDPOINT_URL:?First: source practice/env}"
FILE="${1:-first-start.sh}"
ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
USER_ARN=$(aws sts get-caller-identity --query Arn --output text)

docker build -q -t "$BOX" -f practice-server.Dockerfile . > /dev/null
docker rm -f "$BOX" > /dev/null 2>&1 || true
docker run -d --privileged --name "$BOX" -h practice-desk-server \
  --add-host host.docker.internal:host-gateway "$BOX" > /dev/null

# A container has no role. So a role with the same policy gives it short keys.
if ! aws iam get-role --role-name "$ROLE" > /dev/null 2>&1; then
  aws iam create-role --role-name "$ROLE" --assume-role-policy-document \
    "{\"Version\":\"2012-10-17\",\"Statement\":[{\"Effect\":\"Allow\",\"Principal\":{\"AWS\":\"$USER_ARN\"},\"Action\":\"sts:AssumeRole\"}]}" > /dev/null
fi
aws iam put-role-policy --role-name "$ROLE" --policy-name read-app \
  --policy-document file://server-policy.json
read -r id secret token < <(aws sts assume-role --role-session-name rehearsal \
  --role-arn "arn:aws:iam::$ACCOUNT:role/$ROLE" --output text \
  --query 'Credentials.[AccessKeyId, SecretAccessKey, SessionToken]')

echo "practice server: ready. The first start begins."
code=0
sed "s/__BUCKET__/practice-desk-app-$ACCOUNT/" "$FILE" |
  docker exec -i \
    -e "AWS_ENDPOINT_URL=${AWS_ENDPOINT_URL/localhost/host.docker.internal}" \
    -e AWS_REGION=eu-central-1 -e "AWS_ACCESS_KEY_ID=$id" \
    -e "AWS_SECRET_ACCESS_KEY=$secret" -e "AWS_SESSION_TOKEN=$token" "$BOX" \
    bash -c 'cat > /root/first-start.sh
      bash /root/first-start.sh > /var/log/cloud-init-output.log 2>&1' || code=$?
echo "first start: exit code $code"
