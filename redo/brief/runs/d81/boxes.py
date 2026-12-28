"""Prints all boxes of the page, the task and its test as one bash script that shows each command. run.sh does not start moto for it: box 4 does."""
import json, pathlib, shlex
L = json.loads((pathlib.Path(__file__).resolve().parents[3] / "content/lessons/d81.json").read_text())
def show(title, src):
    print(f"echo; echo {shlex.quote('## ' + title)}")
    cmd = ""
    for l in src.split("\n"):
        cmd += l + "\n"
        if l.endswith("\\"): continue
        c = cmd.rstrip("\n"); print(f"echo {shlex.quote('$ ' + c)}")
        if c == "echo $?": print('echo "$code"')
        else: print(c + "\ncode=$?")
        cmd = ""
for s in L["sections"]: show(s["try"]["title"], s["try"]["code"]["src"])
show("Task", L["lab"]["run"] + """
sed 's/"s3:PutObject", "s3:DeleteObject"/"s3:GetObject"/; s#lists/#invoices/#' counter.json > mailer.json
aws iam put-role-policy --role-name mailer --policy-name mailer --policy-document file://mailer.json
aws s3 ls s3://bookshop-invoices/invoices/ --profile mailer | wc -l
aws s3 cp s3://bookshop-invoices/invoices/2025-01.txt - --profile mailer
aws s3 rm s3://bookshop-invoices/invoices/2025-01.txt --profile mailer
aws iam list-users --profile mailer
aws iam get-role-policy --role-name counter --policy-name counter --query PolicyName
aws iam list-role-policies --role-name counter --output text
rm mailer.json
./practice.sh stop""")
