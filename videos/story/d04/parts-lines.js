// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ find /var/log -name '*.log' -mmin -180": "<tspan fill=\"#3FD36B\">find</tspan> /var/log <tspan fill=\"#3CCFE0\">-name</tspan> <tspan fill=\"#E9CF5E\">'*.log'</tspan> <tspan fill=\"#3CCFE0\">-mmin</tspan> <tspan fill=\"#3CCFE0\">-180</tspan>",
 "$ cd /var/log/bookshop": "<tspan fill=\"#3FD36B\">cd</tspan> /var/log/bookshop",
 "$ wc -l payments.log": "<tspan fill=\"#3FD36B\">wc</tspan> <tspan fill=\"#3CCFE0\">-l</tspan> <tspan fill=\"#D392F0\">payments.log</tspan>",
 "$ less payments.log": "<tspan fill=\"#3FD36B\">less</tspan> <tspan fill=\"#D392F0\">payments.log</tspan>",
 "$ grep 'paid' payments.log": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#E9CF5E\">'paid'</tspan> <tspan fill=\"#D392F0\">payments.log</tspan>",
 "$ grep -c ERROR payments.log": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#3CCFE0\">-c</tspan> ERROR <tspan fill=\"#D392F0\">payments.log</tspan>",
 "$ grep -c -i error payments.log": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#3CCFE0\">-c</tspan> <tspan fill=\"#3CCFE0\">-i</tspan> error <tspan fill=\"#D392F0\">payments.log</tspan>",
 "$ grep 'order=5521' payments.log": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#E9CF5E\">'order=5521'</tspan> <tspan fill=\"#D392F0\">payments.log</tspan>",
 "$ grep -c 'not started' payments.log": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#3CCFE0\">-c</tspan> <tspan fill=\"#E9CF5E\">'not started'</tspan> <tspan fill=\"#D392F0\">payments.log</tspan>",
 "$ grep -c -E 'order=[0-9]+ paid' payments.log": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#3CCFE0\">-c</tspan> <tspan fill=\"#3CCFE0\">-E</tspan> <tspan fill=\"#E9CF5E\">'order=[0-9]+ paid'</tspan> <tspan fill=\"#D392F0\">payments.log</tspan>",
 "$ grep 'refused|expired|timeout' payments.log": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#E9CF5E\">'refused|expired|timeout'</tspan> <tspan fill=\"#D392F0\">payments.log</tspan>",
 "$ grep -n -E 'refused|expired|timeout' payments.log": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#3CCFE0\">-n</tspan> <tspan fill=\"#3CCFE0\">-E</tspan> <tspan fill=\"#E9CF5E\">'refused|expired|timeout'</tspan> <tspan fill=\"#D392F0\">payments.log</tspan>",
 "$ grep -C 2 'key expired' payments.log": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#3CCFE0\">-C</tspan> 2 <tspan fill=\"#E9CF5E\">'key expired'</tspan> <tspan fill=\"#D392F0\">payments.log</tspan>",
 "$ tail -n 1 -f payments.log": "<tspan fill=\"#3FD36B\">tail</tspan> <tspan fill=\"#3CCFE0\">-n</tspan> 1 <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">payments.log</tspan>"
});
