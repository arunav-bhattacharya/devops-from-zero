// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ ./open-rules.sh": "<tspan fill=\"#3FD36B\">./open-rules.sh</tspan>",
 "$ grep \"password for\" auth.log | tail -3": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#E9CF5E\">\"password for\"</tspan> <tspan fill=\"#D392F0\">auth.log</tspan> | <tspan fill=\"#3FD36B\">tail</tspan> <tspan fill=\"#3CCFE0\">-3</tspan>",
 "$ ./server-up.sh test": "<tspan fill=\"#3FD36B\">./server-up.sh</tspan> test",
 "$ ./server-up.sh": "<tspan fill=\"#3FD36B\">./server-up.sh</tspan>",
 "$ export INSTANCE_ID=i-8469058dcb4841d0b": "<tspan fill=\"#E9CF5E\">export</tspan> INSTANCE_ID=i-8469058dcb4841d0b",
 "$ aws ssm start-session --target $INSTANCE_ID": "<tspan fill=\"#3FD36B\">aws</tspan> ssm start-session <tspan fill=\"#3CCFE0\">--target</tspan> <tspan fill=\"#87D75F\">$INSTANCE_ID</tspan>",
 "$ whoami": "<tspan fill=\"#3FD36B\">whoami</tspan>",
 "$ sudo tail -2 /var/log/cloud-init-output.log": "<tspan fill=\"#3FD36B\">sudo</tspan> <tspan fill=\"#3FD36B\">tail</tspan> <tspan fill=\"#3CCFE0\">-2</tspan> /var/log/cloud-init-output.log",
 "$ sudo tail -1 /var/log/cloud-init-output.log": "<tspan fill=\"#3FD36B\">sudo</tspan> <tspan fill=\"#3FD36B\">tail</tspan> <tspan fill=\"#3CCFE0\">-1</tspan> /var/log/cloud-init-output.log",
 "$ curl localhost:8000": "<tspan fill=\"#3FD36B\">curl</tspan> localhost:8000",
 "$ sudo systemctl kill -s KILL practice-desk": "<tspan fill=\"#3FD36B\">sudo</tspan> <tspan fill=\"#3FD36B\">systemctl</tspan> kill <tspan fill=\"#3CCFE0\">-s</tspan> KILL practice-desk",
 "$ systemctl is-active practice-desk": "<tspan fill=\"#3FD36B\">systemctl</tspan> is-active practice-desk",
 "$ aws ssm start-session --target $INSTANCE_ID \\": "<tspan fill=\"#3FD36B\">aws</tspan> ssm start-session <tspan fill=\"#3CCFE0\">--target</tspan> <tspan fill=\"#87D75F\">$INSTANCE_ID</tspan> \\",
 "  --document-name AWS-StartPortForwardingSession \\": "  <tspan fill=\"#3CCFE0\">--document-name</tspan> AWS-StartPortForwardingSession \\",
 "  --parameters portNumber=8000,localPortNumber=8000": "  <tspan fill=\"#3CCFE0\">--parameters</tspan> portNumber=8000,localPortNumber=8000",
 "$ ./alarm.sh emma@example.com": "<tspan fill=\"#3FD36B\">./alarm.sh</tspan> emma@example.com",
 "$ aws cloudwatch set-alarm-state --alarm-name practice-desk-cpu \\": "<tspan fill=\"#3FD36B\">aws</tspan> cloudwatch set-alarm-state <tspan fill=\"#3CCFE0\">--alarm-name</tspan> practice-desk-cpu \\",
 "  --state-value ALARM --state-reason \"a test by hand\"": "  <tspan fill=\"#3CCFE0\">--state-value</tspan> ALARM <tspan fill=\"#3CCFE0\">--state-reason</tspan> <tspan fill=\"#E9CF5E\">\"a test by hand\"</tspan>",
 "$ ./cleanup.sh": "<tspan fill=\"#3FD36B\">./cleanup.sh</tspan>"
});
