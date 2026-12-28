// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ tail -n 3 /data/orders.txt": "<tspan fill=\"#3FD36B\">tail</tspan> <tspan fill=\"#3CCFE0\">-n</tspan> 3 /data/orders.txt",
 "$ dig @203.0.113.10 +noall +answer www.bookshop.example": "<tspan fill=\"#3FD36B\">dig</tspan> @203.0.113.10 +noall +answer www.bookshop.example",
 "$ dig +noall +answer www.bookshop.example": "<tspan fill=\"#3FD36B\">dig</tspan> +noall +answer www.bookshop.example",
 "$ nc -zv 203.0.113.80 443": "<tspan fill=\"#3FD36B\">nc</tspan> <tspan fill=\"#3CCFE0\">-zv</tspan> 203.0.113.80 443",
 "$ nc -zv 203.0.113.80 8080": "<tspan fill=\"#3FD36B\">nc</tspan> <tspan fill=\"#3CCFE0\">-zv</tspan> 203.0.113.80 8080",
 "$ nc -zv -w 3 203.0.113.80 5432": "<tspan fill=\"#3FD36B\">nc</tspan> <tspan fill=\"#3CCFE0\">-zv</tspan> <tspan fill=\"#3CCFE0\">-w</tspan> 3 203.0.113.80 5432",
 "$ curl -I https://ww.bookshop.example": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-I</tspan> https://ww.bookshop.example",
 "$ nginx -t": "<tspan fill=\"#3FD36B\">nginx</tspan> <tspan fill=\"#3CCFE0\">-t</tspan>",
 "$ nginx -s reload": "<tspan fill=\"#3FD36B\">nginx</tspan> <tspan fill=\"#3CCFE0\">-s</tspan> reload",
 "$ curl -I https://www.bookshop.example": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-I</tspan> https://www.bookshop.example",
 "$ python3 shop.py add 21:32 Omar Maps_of_the_North 24.00": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">shop.py</tspan> add 21:32 Omar Maps_of_the_North 24.00",
 "$ python3 shop.py add 08:10 Laura The_Blue_Harbour 18.00": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">shop.py</tspan> add 08:10 Laura The_Blue_Harbour 18.00",
 "$ curl -I --resolve www.bookshop.example:443:203.0.113.80 \\": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-I</tspan> <tspan fill=\"#3CCFE0\">--resolve</tspan> www.bookshop.example:443:203.0.113.80 \\",
 "    https://www.bookshop.example": "    https://www.bookshop.example",
 "$ dig +noall +answer your-app.example": "<tspan fill=\"#3FD36B\">dig</tspan> +noall +answer your-app.example"
});
