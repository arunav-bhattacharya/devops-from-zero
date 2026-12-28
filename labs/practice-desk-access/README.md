# A report with no stored key

These files give a small script the right to read one report, with no key in the script. You need no AWS account: a free program, moto, answers like AWS on your computer.
You need uv, curl and version 2 of the AWS command line.

1. Start the practice AWS: `./practice.sh`
2. Connect this terminal to it: `source practice/env`
3. Ask who you are: `aws sts get-caller-identity`. The answer ends with `user/kate`.
4. Follow the lesson "An AWS account with no stored key".
5. Stop it: `./practice.sh stop`. This also deletes the folder `practice/`.

| File | What it is |
|---|---|
| `practice.sh` | Starts and stops the practice AWS. It uses port 5050. For a different port: `PORT=5051 ./practice.sh` |
| `report-with-key.sh` | The old script, with the example key from the documentation of AWS in lines 4 and 5 |
| `report.sh` | The new script, with the name of a profile in line 4 |
| `reader-trust.json` | Who may take the role |
| `reader-policy.json` | What the role may do: list one bucket, and read its files |
| `servers-everywhere.sh` | Lists the servers of all regions |
| `empty-bucket.sh` | Deletes each version of each file in `$BUCKET`, and then the bucket |
| `reports/` | One report |

## With a real account

Close the terminal of the practice first. Sign in with `aws login --profile learn`, and then `export AWS_PROFILE=learn`.
Put your own account number and the name of your user into the two JSON files, and the number into `BUCKET`. `empty-bucket.sh` deletes files that you cannot get back, so read the name in `$BUCKET` before you start it.
