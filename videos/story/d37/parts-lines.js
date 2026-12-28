// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ ansible-playbook site.yml": "<tspan fill=\"#3FD36B\">ansible-playbook</tspan> <tspan fill=\"#D392F0\">site.yml</tspan>",
 "$ ansible web -a 'grep MAIL_HOST /etc/parcelpost/mail.env'": "<tspan fill=\"#3FD36B\">ansible</tspan> web <tspan fill=\"#3CCFE0\">-a</tspan> <tspan fill=\"#E9CF5E\">'grep MAIL_HOST /etc/parcelpost/mail.env'</tspan>",
 "$ ansible web -m ansible.builtin.debug -a var=mail_host": "<tspan fill=\"#3FD36B\">ansible</tspan> web <tspan fill=\"#3CCFE0\">-m</tspan> ansible.builtin.debug <tspan fill=\"#3CCFE0\">-a</tspan> var=mail_host",
 "$ grep -rn mail_host .": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#3CCFE0\">-rn</tspan> mail_host <tspan fill=\"#D392F0\" text-decoration=\"underline\">.</tspan>",
 "$ ansible-playbook site.yml --check --diff": "<tspan fill=\"#3FD36B\">ansible-playbook</tspan> <tspan fill=\"#D392F0\">site.yml</tspan> <tspan fill=\"#3CCFE0\">--check</tspan> <tspan fill=\"#3CCFE0\">--diff</tspan>",
 "$ ./inbox.sh": "<tspan fill=\"#3FD36B\">./inbox.sh</tspan>",
 "$ ansible-vault encrypt_string --prompt": "<tspan fill=\"#3FD36B\">ansible-vault</tspan> encrypt_string <tspan fill=\"#3CCFE0\">--prompt</tspan>",
 "$ ansible-playbook site.yml --diff": "<tspan fill=\"#3FD36B\">ansible-playbook</tspan> <tspan fill=\"#D392F0\">site.yml</tspan> <tspan fill=\"#3CCFE0\">--diff</tspan>",
 "$ ansible-lint": "<tspan fill=\"#3FD36B\">ansible-lint</tspan>",
 "$ grep -rn its_name .": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#3CCFE0\">-rn</tspan> its_name <tspan fill=\"#D392F0\" text-decoration=\"underline\">.</tspan>"
});
