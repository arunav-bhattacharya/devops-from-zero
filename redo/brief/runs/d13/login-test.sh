# Is a role reached from a profile of `aws login`? The session file is written by hand, because no real sign-in is made here.
export AWS_LOGIN_CACHE_DIRECTORY=$PWD/practice/login BUCKET=practice-desk-reports-123456789012
aws s3 mb s3://$BUCKET; aws s3 cp reports/2026-11-06.csv s3://$BUCKET/reports/ --no-progress
aws iam create-role --role-name report-reader --assume-role-policy-document file://reader-trust.json --query Role.Arn --output text
aws iam put-role-policy --role-name report-reader --policy-name read-reports --policy-document file://reader-policy.json
echo "## aws login refuses a profile that has a key, before any call"
aws login --profile learn
# The short keys come from a role of the practice AWS with all rights, because the practice AWS has no sign-in.
aws iam create-role --role-name day-session --assume-role-policy-document file://reader-trust.json > /dev/null
aws iam put-role-policy --role-name day-session --policy-name all --policy-document '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"*","Resource":"*"}]}'
sed 's#arn:aws:iam::123456789012:user/kate#*#' reader-trust.json > practice/trust.json      # the practice AWS does not know a session as a principal
aws iam update-assume-role-policy --role-name report-reader --policy-document file://practice/trust.json
aws sts assume-role --role-arn arn:aws:iam::123456789012:role/day-session --role-session-name kate --query Credentials > practice/card.json
echo "## the session file by hand, and a profile with login_session"
mkdir practice/login
python3 - <<'P'
import datetime, hashlib, json
c = json.load(open("practice/card.json"))
s = "arn:aws:iam::123456789012:user/kate"
exp = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(minutes=30)).strftime("%Y-%m-%dT%H:%M:%SZ")
json.dump({"accessToken": {"accessKeyId": c["AccessKeyId"], "secretAccessKey": c["SecretAccessKey"], "sessionToken": c["SessionToken"], "accountId": "123456789012", "expiresAt": exp},
           "tokenType": "aws_sigv4", "refreshToken": "x", "idToken": "x", "clientId": "x", "dpopKey": "x"}, open(f"practice/login/{hashlib.sha256(s.encode()).hexdigest()}.json", "w"))
P
: > practice/credentials
printf '[profile learn]\nlogin_session = arn:aws:iam::123456789012:user/kate\nregion = eu-central-1\n' > practice/config
aws configure list
aws sts get-caller-identity
echo "## a role profile with no region of its own"
aws configure set role_arn arn:aws:iam::123456789012:role/report-reader --profile report-reader
aws configure set source_profile learn --profile report-reader
aws sts get-caller-identity --profile report-reader
echo "## with a region"
aws configure set region eu-central-1 --profile report-reader
cat practice/config
aws sts get-caller-identity --profile report-reader
aws configure list --profile report-reader
./report.sh 2026-11-06
echo "## who wins: an old key in the credentials file, then in the environment"
printf '[learn]\naws_access_key_id = AKIAIOSFODNN7EXAMPLE\naws_secret_access_key = x\n' > practice/credentials
aws configure list; aws s3 ls
: > practice/credentials
export AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE AWS_SECRET_ACCESS_KEY=x
aws configure list; aws s3 ls
echo "## with --profile"
aws configure list --profile learn; aws s3 ls --profile learn
echo "## the key in line 4 of report-with-key.sh, which nobody has any more"
unset AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY
./report-with-key.sh 2026-11-06
echo "## logout"
aws logout
aws configure list
