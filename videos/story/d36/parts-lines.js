// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ ansible all -m ansible.builtin.ping": "<tspan fill=\"#3FD36B\">ansible</tspan> all <tspan fill=\"#3CCFE0\">-m</tspan> ansible.builtin.ping",
 "$ ansible web \\": "<tspan fill=\"#3FD36B\">ansible</tspan> web \\",
 "    -a 'ls /etc/parcelpost/bank-ca.crt'": "    <tspan fill=\"#3CCFE0\">-a</tspan> <tspan fill=\"#E9CF5E\">'ls /etc/parcelpost/bank-ca.crt'</tspan>",
 "$ ansible-playbook payments.yml \\": "<tspan fill=\"#3FD36B\">ansible-playbook</tspan> <tspan fill=\"#D392F0\">payments.yml</tspan> \\",
 "    --check --diff": "    <tspan fill=\"#3CCFE0\">--check</tspan> <tspan fill=\"#3CCFE0\">--diff</tspan>",
 "$ ansible-playbook payments.yml": "<tspan fill=\"#3FD36B\">ansible-playbook</tspan> <tspan fill=\"#D392F0\">payments.yml</tspan>",
 "$ ansible-playbook payments.yml --diff": "<tspan fill=\"#3FD36B\">ansible-playbook</tspan> <tspan fill=\"#D392F0\">payments.yml</tspan> <tspan fill=\"#3CCFE0\">--diff</tspan>",
 "$ sudo sed -i s/5/50/ \\": "<tspan fill=\"#3FD36B\">sudo</tspan> <tspan fill=\"#3FD36B\">sed</tspan> <tspan fill=\"#3CCFE0\">-i</tspan> s/5/50/ \\",
 "    /etc/parcelpost/payments.conf": "    /etc/parcelpost/payments.conf",
 "$ ansible web -a 'ls /etc/parcelpost'": "<tspan fill=\"#3FD36B\">ansible</tspan> web <tspan fill=\"#3CCFE0\">-a</tspan> <tspan fill=\"#E9CF5E\">'ls /etc/parcelpost'</tspan>",
 "$ ansible all -i inventory.ini -a 'ls -l /path/of/a/file'": "<tspan fill=\"#3FD36B\">ansible</tspan> all <tspan fill=\"#3CCFE0\">-i</tspan> <tspan fill=\"#D392F0\">inventory.ini</tspan> <tspan fill=\"#3CCFE0\">-a</tspan> <tspan fill=\"#E9CF5E\">'ls -l /path/of/a/file'</tspan>"
});
