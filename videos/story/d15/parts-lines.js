// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ uv run logsum.py": "<tspan fill=\"#3FD36B\">uv</tspan> run <tspan fill=\"#D392F0\">logsum.py</tspan>",
 "$ ls logs/access.log": "<tspan fill=\"#3FD36B\">ls</tspan> <tspan fill=\"#D392F0\">logs/access.log</tspan>",
 "$ echo $?": "<tspan fill=\"#3FD36B\">echo</tspan> <tspan fill=\"#87D75F\">$?</tspan>",
 "$ uv run logsum.py &gt; report.txt": "<tspan fill=\"#3FD36B\">uv</tspan> run <tspan fill=\"#D392F0\">logsum.py</tspan> &gt; <tspan fill=\"#D392F0\">report.txt</tspan>",
 "$ cat report.txt": "<tspan fill=\"#3FD36B\">cat</tspan> <tspan fill=\"#D392F0\">report.txt</tspan>",
 "$ uv run logsum.py shop/access.log": "<tspan fill=\"#3FD36B\">uv</tspan> run <tspan fill=\"#D392F0\">logsum.py</tspan> <tspan fill=\"#D392F0\">shop/access.log</tspan>",
 "$ uv run logsum.py shop/access.log \\": "<tspan fill=\"#3FD36B\">uv</tspan> run <tspan fill=\"#D392F0\">logsum.py</tspan> <tspan fill=\"#D392F0\">shop/access.log</tspan> \\",
 "    --max-error-rate 5": "    <tspan fill=\"#3CCFE0\">--max-error-rate</tspan> 5",
 "$ touch empty.log": "<tspan fill=\"#3FD36B\">touch</tspan> <tspan fill=\"#D392F0\">empty.log</tspan>",
 "$ uv run logsum.py empty.log": "<tspan fill=\"#3FD36B\">uv</tspan> run <tspan fill=\"#D392F0\">logsum.py</tspan> <tspan fill=\"#D392F0\">empty.log</tspan>",
 "    --json | jq .server_errors": "    <tspan fill=\"#3CCFE0\">--json</tspan> | <tspan fill=\"#3FD36B\">jq</tspan> .server_errors",
 "$ uv run logsum.py logs/access.log \\": "<tspan fill=\"#3FD36B\">uv</tspan> run <tspan fill=\"#D392F0\">logsum.py</tspan> <tspan fill=\"#D392F0\">logs/access.log</tspan> \\",
 "$ set -o pipefail": "<tspan fill=\"#3FD36B\">set</tspan> <tspan fill=\"#3CCFE0\">-o</tspan> pipefail",
 "$ awk '$9 &gt;= 500' shop/access.log | wc -l": "<tspan fill=\"#3FD36B\">awk</tspan> <tspan fill=\"#E9CF5E\">'$9 &gt;= 500'</tspan> <tspan fill=\"#D392F0\">shop/access.log</tspan> | <tspan fill=\"#3FD36B\">wc</tspan> <tspan fill=\"#3CCFE0\">-l</tspan>"
});
