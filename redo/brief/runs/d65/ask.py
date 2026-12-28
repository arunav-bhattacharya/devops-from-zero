"""Ask a local model for the firewall rule. No key, no account: Ollama on this computer.
   python3 ask.py MODEL first|context RUNS"""
import json, sys, time, urllib.request
MODEL, WHICH, RUNS = sys.argv[1], sys.argv[2], int(sys.argv[3])
FIRST = "The report tool cannot reach the database on port 5432. Write a firewall rule in Terraform for AWS."
CONTEXT = """The report tool cannot reach the database on port 5432. Write a firewall rule in Terraform for AWS.
The report tool runs on one server outside AWS. Its address is 203.0.113.25. Nobody else can come in.
The security group of the database is sg-0a1b2c3d4e5f67890.
The plan of the last draft: + cidr_ipv4 = "0.0.0.0/0"
The check said: DENY aws_vpc_security_group_ingress_rule.report_db: port 5432 is open for all addresses (0.0.0.0/0)
Change only this one rule."""
for n in range(1, RUNS + 1):
    body = {"model": MODEL, "stream": False, "think": False, "messages": [{"role": "user", "content": FIRST if WHICH == "first" else CONTEXT}]}
    t = time.time()
    r = urllib.request.urlopen(urllib.request.Request("http://localhost:11434/api/chat", json.dumps(body).encode(), {"Content-Type": "application/json"}), timeout=580)
    a = json.load(r)["message"]["content"]
    print(f"\n######## {MODEL}, {WHICH}, run {n}, {time.time() - t:.0f} s\n{a}", flush=True)
