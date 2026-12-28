# The signed link: the practice AWS with its checks OFF, because with checks on it answers 500 to a signed link (moto 5.2.7).
curl -s -o /dev/null -X POST -H 'Content-Type: text/plain' -d inf "$AWS_ENDPOINT_URL/moto-api/reset-auth"
export BUCKET=practice-desk-reports-123456789012
aws s3 mb "s3://$BUCKET"; aws s3 cp reports/2026-11-06.csv "s3://$BUCKET/reports/" --no-progress
link=$(aws s3 presign "s3://$BUCKET/reports/2026-11-06.csv" --expires-in 2)
echo "signed link:"; curl -s -w 'status %{http_code}\n' "$link"
echo "plain link:"; curl -s -w 'status %{http_code}\n' "${link%%\?*}"
sleep 4; echo "signed link after its end (the practice AWS does not look at the end; the real AWS does):"; curl -s -o /dev/null -w 'status %{http_code}\n' "$link"
echo "the link for the real AWS, made on this computer with no call:"
env -u AWS_ENDPOINT_URL -u AWS_PROFILE AWS_CONFIG_FILE=/dev/null AWS_SHARED_CREDENTIALS_FILE=/dev/null AWS_ACCESS_KEY_ID=ASIAIOSFODNN7EXAMPLE AWS_SECRET_ACCESS_KEY=x AWS_SESSION_TOKEN=x AWS_REGION=eu-central-1 \
  aws s3 presign "s3://$BUCKET/reports/2026-11-06.csv" --expires-in 300
