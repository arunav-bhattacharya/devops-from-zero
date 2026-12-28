#!/bin/bash
# The server runs this script one time, as root, on its first start.
set -euo pipefail
BUCKET=__BUCKET__
export DEBIAN_FRONTEND=noninteractive

echo "1. packages"
apt-get -q -o DPkg::Lock::Timeout=300 update
apt-get -q -o DPkg::Lock::Timeout=300 install -y \
  gunicorn python3-flask unzip curl

echo "2. the command line of AWS"
cd /tmp
curl -fsS -o aws.zip \
  "https://awscli.amazonaws.com/awscli-exe-linux-$(uname -m).zip"
unzip -q aws.zip
./aws/install
rm -rf aws aws.zip

echo "3. a user for the app"
useradd --system --shell /usr/sbin/nologin desk

echo "4. the app files, read with the role of the server"
mkdir -p /opt/practice-desk
aws s3 cp "s3://$BUCKET/app/" /opt/practice-desk/ \
  --recursive --no-progress

echo "5. the service"
cp /opt/practice-desk/practice-desk.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable --quiet --now practice-desk
echo "first start: done"
