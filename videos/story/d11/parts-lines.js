// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ curl -I https://pay.citypower.example": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-I</tspan> https://pay.citypower.example",
 "$ openssl s_client -connect pay.citypower.example:443 \\": "<tspan fill=\"#3FD36B\">openssl</tspan> s_client <tspan fill=\"#3CCFE0\">-connect</tspan> pay.citypower.example:443 \\",
 "    &lt;/dev/null 2&gt;/dev/null | openssl x509 -noout -enddate": "    &lt;<tspan fill=\"#D392F0\">/dev/null</tspan> 2&gt;<tspan fill=\"#D392F0\">/dev/null</tspan> | <tspan fill=\"#3FD36B\">openssl</tspan> x509 <tspan fill=\"#3CCFE0\">-noout</tspan> <tspan fill=\"#3CCFE0\">-enddate</tspan>",
 "$ openssl x509 -in certs/pay.crt -noout -enddate": "<tspan fill=\"#3FD36B\">openssl</tspan> x509 <tspan fill=\"#3CCFE0\">-in</tspan> <tspan fill=\"#D392F0\">certs/pay.crt</tspan> <tspan fill=\"#3CCFE0\">-noout</tspan> <tspan fill=\"#3CCFE0\">-enddate</tspan>",
 "$ nginx -s reload": "<tspan fill=\"#3FD36B\">nginx</tspan> <tspan fill=\"#3CCFE0\">-s</tspan> reload",
 "$ ./check-door.sh pay.citypower.example:443": "<tspan fill=\"#3FD36B\">./check-door.sh</tspan> pay.citypower.example:443",
 "$ echo $?": "<tspan fill=\"#3FD36B\">echo</tspan> <tspan fill=\"#87D75F\">$?</tspan>",
 "$ python3 app.py 2": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">app.py</tspan> 2",
 "$ nginx -t": "<tspan fill=\"#3FD36B\">nginx</tspan> <tspan fill=\"#3CCFE0\">-t</tspan>",
 "$ curl https://pay.citypower.example/bill": "<tspan fill=\"#3FD36B\">curl</tspan> https://pay.citypower.example/bill",
 "$ openssl s_client -connect your-site.example:443 \\": "<tspan fill=\"#3FD36B\">openssl</tspan> s_client <tspan fill=\"#3CCFE0\">-connect</tspan> your-site.example:443 \\",
 "    -servername your-site.example &lt;/dev/null 2&gt;/dev/null \\": "    <tspan fill=\"#3CCFE0\">-servername</tspan> your-site.example &lt;<tspan fill=\"#D392F0\">/dev/null</tspan> 2&gt;<tspan fill=\"#D392F0\">/dev/null</tspan> \\",
 "    | openssl x509 -noout -enddate": "    | <tspan fill=\"#3FD36B\">openssl</tspan> x509 <tspan fill=\"#3CCFE0\">-noout</tspan> <tspan fill=\"#3CCFE0\">-enddate</tspan>"
});
