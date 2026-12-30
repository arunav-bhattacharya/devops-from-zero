"""Lesson d37, "Ansible roles: which value wins?", one part for each chapter of the film. Run: python3 redo/brief/gen/d37.py

Each output comes from a run on the test Mac (ansible-core 2.22.1, ansible-lint 26.11.1, three containers of Ubuntu 24.04 with systemd). The
scripts and the logs: redo/brief/runs/d37/ (film, extra, boxes; github-*.log: the two runs on GitHub, 30 December 2026). The film: videos/story/d37. The files of the reader: labs/parcelpost/emails.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d37_fig import ONCE
LAB = ROOT.parent / "labs/parcelpost/emails"
code = lambda name: (LAB / name).read_text().rstrip()
DOC = "https://docs.ansible.com/ansible/latest/"
LINT = "https://docs.ansible.com/projects/lint/"

S0 = """You changed a value, and the run says `changed=0`. Do not read this as good news. It means that your new value did not reach a server.

The practice place has three servers, a load balancer and the new mail server. The old mail server does not exist any more. The script `parcels.sh` brings three parcels, and `inbox.sh` shows each email that the new mail server took:

```text
$ ./parcels.sh
Ingrid: parcel taken  (web1)
Oscar: parcel taken  (web2)
Lena: parcel taken  (web3)
$ ./inbox.sh
No email
```

The customer sees no error, because the server took the parcel. The app writes each email into a queue, a folder on the server. It tries to send the queue every three seconds. The reason stands only in its log:

```text
$ ansible web1 -b -a 'journalctl -u mailer -n 1 -o cat'
web1 | CHANGED | rc=0 >>
PP-4821.mail waits, mail-old.parcelpost.example:
  [Errno -2] Name or service not known
```

The log has the last two lines as one long line.

These four signs were there on Tuesday, and each one looks good alone:

| Sign | What it says | What it does not say |
|---|---|---|
| The recap | `changed=0`, `failed=0` | That a new value did not arrive |
| The start page | The server answers | That the emails wait |
| The mail service | It runs | That it speaks to nobody |
| The file `group_vars/web.yml` | `mail-new` | That another file is stronger |

A better check looks at the queue: how old is its oldest email?"""

S1 = """Write one template for all servers, and put into it only the names of the values. Ansible fills it in for each server.

```jinja roles/mail/templates/mail.env.j2:4
""" + code("roles/mail/templates/mail.env.j2") + """
```

The ending `.j2` stands for Jinja, the template language that Ansible uses. A field has two curly brackets on each side. Ansible fills the template on the control node, so the servers do not need Jinja.

These are the finished files of two servers. Two lines are different:

| Line | web1 | web3 | Where the value comes from |
|---|---|---|---|
| `MAIL_PORT` | 25 | 25 | The `defaults` of the role |
| `MAIL_TIMEOUT` | 5 | 20 | The `defaults`, and `host_vars` for web3 |
| `MAIL_SENDER` | web1 | web3 | A fact of the server |

The name of the server is a **fact**. The step `Gathering Facts` at the start of a run collects about a hundred of them. You read one with `ansible_facts['hostname']`.

A second kind of value comes from Ansible itself. `inventory_hostname` is the name of the server in your inventory. It can be different from the name that the server has for itself.

Two rules prevent errors in YAML:

- A value that begins with a field needs quotes: `name: "{{ mail_service }}"`.
- A name has only small letters, digits and the sign `_`. `mail-host` is not a correct name."""

S2 = """Learn six places and their order. The strongest place wins, and Ansible does not name the places that lose.

| Place, from weak to strong | For whom | Example |
|---|---|---|
| `defaults` of the role | Each server with the role | `mail_port: 25` |
| `group_vars` | The group `web` | `mail_host: ...` |
| `host_vars` | One server, `web3` | `mail_timeout: 20` |
| `vars:` in the playbook | This playbook | |
| `vars` of the role | Each server with the role | `mail_service: mailer` |
| `-e` in the command | This one run | `-e mail_timeout=30` |

The documentation has 22 levels. Two of the others are frequent: `group_vars/all.yml` is for all servers and is weaker than a named group. The values that a task makes with `set_fact` are stronger than the vars of a role.

The files in `group_vars` must have the name of the group. A file `group_vars/webs.yml` has no group, so Ansible never reads it, and no message names this file.

Which value does Ansible use? The module `debug` answers for the group and for the server:

```text
$ ansible web -m ansible.builtin.debug -a var=mail_timeout
web1 | SUCCESS => {
    "mail_timeout": "<< error 1 - 'mail_timeout' is undefined >>"
}
web3 | SUCCESS => {
    "mail_timeout": 20
}
```

We left out `web2` and a warning. The result proves the trap: `web1` has a default of 5 in the role, and this command does not see it. The ad-hoc command uses no role.

Two questions are safer:

1. Where does the name stand? `grep -rn mail_host .` shows each place in your files.
2. What does the server get? `ansible-playbook site.yml --check --diff` uses the role, so it shows the true value."""

S3 = """Put values that people change into `defaults`, and only fixed details into `vars`. A role that does the opposite cannot be used by another team.

A role of Ansible has no rights, as a role in the cloud has. It is a folder for one job. This is the role of the emails:

| Folder | Content | Question that it answers |
|---|---|---|
| `tasks` | Two tasks | What must be true? |
| `templates` | `mail.env.j2` | Which file does each server get? |
| `handlers` | The restart | What occurs after a change? |
| `defaults` | Port 25, time limit 5 | What is normal? |
| `vars` | The name of the service | What belongs to the role? |

A role can also have `files` for files with no fields, and `meta` for a description. Ansible reads the file `main.yml` of each folder. A folder that you do not need can be missing.

The tasks do not say in which folder the template is. A role looks in its own folder `templates`:

```yaml roles/mail/tasks/main.yml:3
""" + code("roles/mail/tasks/main.yml") + """
```

The playbook only says who gets the role:

```yaml site.yml:5
""" + code("site.yml") + """
```

All roles of a server share one set of names. If two roles have a variable `port`, they disturb each other. So each name begins with the name of its role: `mail_port`, `mail_host`.

`ansible-galaxy role init roles/shop` makes an empty role with all folders. Roles of other people are on the site Ansible Galaxy. Read such a role before you run it, because it works as `root` on your servers."""

S4 = """Delete the second value. Do not only make it equal, or the same fault comes back with the next change.

The file `vars/main.yml` keeps the fixed detail and loses the address:

```diff roles/mail/vars/main.yml
 # The fixed values of this role.
 mail_service: mailer
-mail_host: mail-old.parcelpost.example
```

Does each value need a default? Decide with this table:

| The value | Example | Default |
|---|---|---|
| Is right for almost each team | The port, the time limit | Yes |
| Is different for each team, and nobody can guess it | The address of the mail server | No, so a missing value stops the run |
| Is a secret | The password | No |

This is the stop, when nobody gives an address:

```text
$ ansible-playbook site.yml
TASK [mail : The mail settings are correct] ***
[ERROR]: Task failed: 'mail_host' is undefined
```

We left out the other lines. The run failed on all three servers before it changed the file.

After the repair, the plan shows the two lines that were missing on Tuesday:

```text
$ ansible-playbook site.yml --check --diff --limit web1
-MAIL_HOST=mail-old.parcelpost.example
+MAIL_HOST=mail-new.parcelpost.example
 MAIL_PASSWORD=practice-mail-one
 MAIL_PORT=25
 MAIL_TIMEOUT=5
changed: [web1]
```

A diff also shows some lines around the change. Here, one of them is the password. If a pipeline runs this command, the password is in its log."""

S5 = """Lock one value, not the full file. Then a search still finds the name, and a review still shows which value changed.

```text
$ ansible-vault encrypt_string --prompt
Variable name (enter for no name): mail_password
String to encrypt (hidden):
Encryption successful
mail_password: !vault |
          $ANSIBLE_VAULT;1.1;AES256
          3033396639366637643931353039373236346130643836633833...
```

The real text has five lines of numbers. Your numbers are different in each run, also for the same password.

Two shorter ways have a trap. If you write the password into the command, it stays in the history of your shell. If you type it without `--prompt` and press Enter, the Enter becomes a part of the password.

Ansible finds the password of the Vault with this line in `ansible.cfg`:

```ini ansible.cfg:4
""" + code("ansible.cfg") + """
```

What does the lock protect? We looked at each place:

| Place | What a reader sees |
|---|---|
| The file in Git | The locked text |
| The old versions in Git | The old password. So get a new one |
| The screen, ansible-core 2.22 | `$REDACTED$` |
| The screen, ansible-core 2.21 | The open password |
| The file on the server | The open password |

The new version hides only what comes out of the Vault. The old password in the minus line of a diff comes from the server, and it stays visible. So the task gets `diff: false`.

The last line of the table needs file permissions. `ansible-lint` finds that they are missing:

```text
$ ansible-lint
risky-file-permissions: File permissions unset or incorrect.
roles/mail/tasks/main.yml:1 Task/Handler: The mail settings are correct
```

Two lines repair the task:

```yaml roles/mail/tasks/main.yml:5
- name: The mail settings are correct
  ansible.builtin.template:
    src: mail.env.j2
    dest: /etc/parcelpost/mail.env
    mode: "0600"
  diff: false
  notify: Restart the mail service
```

In a pipeline, the file `.vault_pass` does not exist, and then Ansible stops at once. The linter does not open a locked value, so any text in this file is enough:

```yaml .github/workflows/ansible.yml:9
on: pull_request
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: pipx install ansible-lint
      - run: echo no-real-password > .vault_pass
      - run: ansible-lint
```

This file is for a repository that has `ansible.cfg` and `site.yml` at its top. Add it after the two lines above, because without `mode` the job is red.

We ran this file on GitHub, in one pull request. First the task had no `mode`, and the job was red:

```text
risky-file-permissions: File permissions unset or incorrect.
roles/mail/tasks/main.yml:1 Task/Handler: The mail settings are correct
Error: Process completed with exit code 2.
```

Then we pushed the two lines of the repair, and the job was green after about 13 seconds:

```text
Passed: 0 failure(s), 0 warning(s) in 13 files processed of 22 encountered.
```

On your computer, the linter reads 12 files before you add this workflow. The workflow is the 13th file. We left out the warnings and the end of the last line."""

S6 = """Begin with a playbook and three values. Add a place only when you have a reason for it.

| Your case | Use |
|---|---|
| One playbook, three values | `vars:` in the playbook |
| Some servers need another value | `group_vars` or `host_vars` |
| Two playbooks do the same job | A role |
| One value is secret | Vault, from the first day |
| Many teams and many secrets | A store for secrets, for example a cloud service |

The option `-e` is good for a value that belongs to one run, such as a version number. It is bad for a repair. The next run without it brings the old value back.

When a value does not arrive, use this order:

1. Search for the name: `grep -rn mail_host .`
2. Count the places that give it a value, and find the strongest one.
3. Delete all places except one.
4. Look at the plan with `--check --diff`. Your new value must be in it.
5. Start the run, and test the service.

No tool did this work for us. `ansible-lint` read 12 files of the practice role, and it said nothing about the two addresses."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("See a run that changes nothing", 6,
    ["Start Docker. If the practice place of the lesson before still runs, stop it with `./setup.sh down` in `labs/parcelpost`.",
     "Open the folder `labs/parcelpost/emails`, and run the first line of the box. It needs Ansible, one or two minutes at the first time.",
     "Run the next two lines. Three parcels come, and you look for the emails.",
     "Run the last two lines. Compare the address in your file `group_vars/web.yml` with the recap."],
    "`No email`, and `changed=0` on all three servers. The last command shows one waiting email on each server, for example `PP-4821.mail`.",
    "./setup.sh\n./parcels.sh\n./inbox.sh\nansible-playbook site.yml\nansible web -a 'ls /var/lib/mailer'")
T1 = step("Compare the template with the finished files", 5,
    ["Run the first line of the box. It shows the template with its fields.",
     "Run the second line, and find the two lines that are different on `web3`.",
     "Run the last line. It shows some facts of `web1`."],
    "`web3` has `MAIL_TIMEOUT=20`, and the others have 5. Each server has its own name in `MAIL_SENDER`. The facts say `Ubuntu` and `24.04`.",
    "cat roles/mail/templates/mail.env.j2\nansible web -a 'cat /etc/parcelpost/mail.env'\nansible web1 -m ansible.builtin.setup -a 'filter=ansible_distribution*'")
T2 = step("Ask the wrong question, then the right one", 5,
    ["Run the first line of the box. It asks Ansible for the value.",
     "Run the second line. It asks the servers for the line in their file.",
     "Run the last line, and count the places that give the name a value."],
    "Ansible says `mail-new`, and the servers say `mail-old`. The search shows three lines: two of them give a value, and the template only uses it.",
    "ansible web -m ansible.builtin.debug -a var=mail_host\nansible web -a 'grep MAIL_HOST /etc/parcelpost/mail.env'\ngrep -rn mail_host .")
T3 = step("Two lines in one file: one wins and one loses", 6,
    ["Open `group_vars/web.yml`. Add the line `mail_port: 2525` at its end, and save the file.",
     "Now the file has a new address and a new port. Say which one goes to the server.",
     "Run the box.",
     "Take the line `mail_port: 2525` out again."],
    "The plan changes only `MAIL_PORT`, from 25 to 2525. The port beats a default. The address loses against the vars of the role, so `MAIL_HOST` still says `mail-old`.",
    "ansible-playbook site.yml --check --diff --limit web1")
T4 = step("Give the address one home", 7,
    ["Open `roles/mail/vars/main.yml`, and delete the line with `mail_host`.",
     "Run the first line of the box. One line gives the value, and one line uses it.",
     "Run the second line. Find the line with a minus and the line with a plus.",
     "Run the last three lines. `sleep 5` waits five seconds before `./inbox.sh`, because each server tries to send its emails only every three seconds."],
    "The plan shows `mail-old` with a minus and `mail-new` with a plus on each server. After the run, `./inbox.sh` shows three emails, with the numbers `PP-4821` to `PP-4823`. Their order can change. The last recap says `changed=0`, and now this is good.",
    "grep -rn mail_host .\nansible-playbook site.yml --check --diff\nansible-playbook site.yml\nsleep 5; ./inbox.sh\nansible-playbook site.yml")
T5 = step("Lock the password, and close the file", 10,
    ["Run the first line of the box. Type `mail_password` as the name and `practice-mail-two` as the secret. You do not see the secret.",
     "Open `group_vars/web.yml`. Replace the line of the open password with the new text, from `mail_password: !vault |` to the last number.",
     "Run the next two lines. They install the linter and start it. It finds one problem, and it can also write some warnings about itself.",
     "Open `roles/mail/tasks/main.yml`, and add the two lines `mode: \"0600\"` and `diff: false` from the text above. Keep the indent.",
     "Run the last four lines."],
    "The linter says `Passed: 0 failure(s)`. The run says only `changed` for the settings, with no line of the file. The last command shows `600 root` for each server.",
    "ansible-vault encrypt_string --prompt\nuv tool install ansible-lint\nansible-lint\nansible-lint\nansible-playbook site.yml --diff\n./parcels.sh\nansible web -b -a 'stat -c \"%a %U\" /etc/parcelpost/mail.env'")
T6 = step("A repair that does not stay", 5,
    ["Run the first two lines of the box. The option `-e` gives all servers a time limit of 30 seconds.",
     "Say what `web1` and `web3` have after the next run without the option.",
     "Run the last two lines."],
    "First, all three servers have 30. After the second run, `web1` and `web2` have 5 again, and `web3` has 20.",
    "ansible-playbook site.yml -e mail_timeout=30\nansible web -b -a 'grep TIMEOUT /etc/parcelpost/mail.env'\nansible-playbook site.yml\nansible web -b -a 'grep TIMEOUT /etc/parcelpost/mail.env'")

FILM = "The film and the lesson diagram show this picture already. The part adds the files, a table and exceptions."
SECTIONS = [
    {"h": "Changed, and nothing changed", "steps": [1, 4], "still": "2.96", "body": S0, "try": T0, "no_figure": "Four signs with the same two properties are a table.",
     "q": "Why does a run say changed=0 after you changed a value?",
     "next": "How do three servers get a file from one template?",
     "refs": [{"title": "Ansible: check mode and diff mode", "url": DOC + "playbook_guide/playbooks_checkmode.html", "kind": "docs"}]},
    {"h": "One file for many servers", "steps": [5, 7], "still": "6.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "How do three servers get a file from one template?",
     "next": "What occurs when one name has two values?",
     "refs": [{"title": "Ansible: templates with Jinja", "url": DOC + "playbook_guide/playbooks_templating.html", "kind": "docs"},
              {"title": "Ansible: facts and magic variables", "url": DOC + "playbook_guide/playbooks_vars_facts.html", "kind": "docs"}]},
    {"h": "Which value wins", "steps": [8, 11], "still": "9.96", "body": S2, "try": T2, "no_figure": "Six places with the same properties are a table, and the film shows them as a tower.",
     "q": "What occurs when one name has two values?",
     "next": "Why does a role have a weak place and a strong place?",
     "refs": [{"title": "Ansible: variables, and the full list of 22 levels", "url": DOC + "playbook_guide/playbooks_variables.html", "kind": "docs"}]},
    {"h": "A role keeps a job together", "steps": [12, 13], "still": "13.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "Why does a role have a weak place and a strong place?",
     "next": "How do you repair a value that loses?",
     "refs": [{"title": "Ansible: roles", "url": DOC + "playbook_guide/playbooks_reuse_roles.html", "kind": "docs"}]},
    {"h": "The repair", "steps": [14, 16], "still": "15.96", "body": S4, "try": T4, "no_figure": "Three kinds of values with one answer each are a table.",
     "q": "How do you repair a value that loses?",
     "next": "How can a password stand in Git?",
     "refs": [{"title": "Ansible: check mode and diff mode", "url": DOC + "playbook_guide/playbooks_checkmode.html", "kind": "docs"}]},
    {"h": "A password in Git", "steps": [17, 19], "still": "17.96", "body": S5, "try": T5, "no_figure": "Five places with one answer each are a table.",
     "q": "How can a password stand in Git?",
     "next": "Do you need all this for each playbook?",
     "refs": [{"title": "Ansible Vault: how to encrypt content", "url": DOC + "vault_guide/vault_encrypting_content.html", "kind": "docs"},
              {"title": "ansible-core 2.22: secret masking", "url": DOC + "porting_guides/porting_guide_core_2.22.html", "kind": "docs"},
              {"title": "ansible-lint: the rule risky-file-permissions", "url": LINT + "rules/risky-file-permissions/", "kind": "docs"}]},
    {"h": "When, dos and don\u2019ts", "steps": [20, 22], "still": "21.96", "body": S6, "figure": ONCE, "try": T6,
     "q": "Do you need all this for each playbook?",
     "next": "Ansible repairs servers that live for months or years. What if nobody repairs a server, because something replaces the broken part? The lesson [Why Kubernetes](#d38) shows it.",
     "refs": [{"title": "Ansible: variables, and where to set them", "url": DOC + "playbook_guide/playbooks_variables.html", "kind": "docs"}]},
]

L = {
    "id": "d37", "format": 2, "title": "Ansible roles: which value wins?", "minutes": 85, "film": "d37-concept", "terminal": {"dir": "emails", "branch": ""},
    "lead": "Grace wrote the new address of the mail server into the settings. Ansible says that all is well, and no customer gets an email. The old address stands in a second place, and this place is stronger.",
    "goal": "By the end, you can say which value of a variable wins, and build a role with safe defaults. You can also lock a password for Git.",
    "before": [
        {"id": "d36", "idea": "A playbook says how each server must be, and a second run changes nothing."},
        {"id": "d08", "idea": "Git keeps each version of a file, also the versions that you deleted."},
        {"id": "d06", "idea": "File permissions say which user can read a file."}],
    "warmup": {
        "q": "`group_vars/web.yml` says `mail_host: mail-new`. The file `vars/main.yml` of the role says `mail_host: mail-old`. You run the playbook. What do the servers get?",
        "options": ["`mail-new`, because it is the newest line", "`mail-old`, and Ansible says nothing", "`mail-old`, and Ansible writes a warning", "An error, because one name has two values"],
        "answer": 1,
        "why": "The vars of a role are stronger than the values of a group, and the date does not count. In our run, all three servers kept `mail-old`, with `changed=0` and no warning. The part \"Which value wins\" has the order."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film shows an office. The team leader writes a new rule today, and an old rule of the director still wins, because the rank counts and not the date. The team leader is `group_vars`, and the director is the vars of a role. This picture stops at one place: a person asks when two rules do not agree. Ansible does not ask.",
    "in_your_world": "Look for the folders `roles`, `group_vars` and `host_vars` in a repository with Ansible. In a code review, open the file `vars/main.yml` of each role. Does it have an address, a size or a version that a team changes? Then it belongs in `defaults` or in `group_vars`. In the log of a pipeline, look for `changed=0` directly after a change of a value.",
    "mistake": "The usual mistake is a quick repair with `-e`. The value is correct after this run, so nobody looks for the second place. Later, a timer starts the playbook without the option, and the old value comes back at night. Use `-e` for values of one run only. Repair the file, and prove it with a run that has no options.",
    "compare": {
        "title": "Three homes for a value",
        "head": ["Question", "Role defaults", "Group vars", "Role vars"],
        "rows": [["Who writes it?", "The author of the role", "The team that uses the role", "The author of the role"],
                 ["What is in it?", "Normal values", "The values of these servers", "Fixed details of the role"],
                 ["Can the value of one server replace it?", "Yes", "Yes", "No"],
                 ["Example", "The port, 25", "The address of the mail server", "The name of the service"]],
        "note": "If you are not sure, take `defaults`. A weak value can always be replaced."},
    "worked": {
        "title": "Find four values by hand",
        "steps": [
            {"say": "You are Ansible, and you fill the template for `web3`. The first field is `mail_host`. You begin at the strongest place: the command has no `-e`."},
            {"say": "The next place is the vars of the role. The name stands there, so you stop. You do not read `group_vars` for this name.",
             "code": "MAIL_HOST=mail-old.parcelpost.example", "lang": "text"},
            {"say": "The field `mail_port`: no `-e`, not in the vars of the role, not in the playbook, not in `host_vars`, not in `group_vars`. The last place is `defaults`, with 25.",
             "code": "MAIL_PORT=25", "lang": "text"},
            {"say": "The field `mail_timeout`: `host_vars/web3.yml` has 20. You stop before you come to the default of 5.",
             "code": "MAIL_TIMEOUT=20", "lang": "text"},
            {"say": "The last field is a fact. The server gave you its name at the start of the run.",
             "code": "MAIL_SENDER=web3", "lang": "text"}]},
    "lab": {
        "title": "Three places for one time limit", "minutes": 15,
        "files": ["labs/parcelpost/emails/host_vars/web3.yml", "labs/parcelpost/emails/roles/mail/defaults/main.yml"],
        "run": "cd ~/code/devops-from-zero/labs/parcelpost/emails\nansible-playbook site.yml\nansible web -b -a 'grep TIMEOUT /etc/parcelpost/mail.env'",
        "steps": ["Make a table with three columns: `web1`, `web2` and `web3`. Write your guess before each run, and the result after it.",
                  "Add `mail_timeout: 10` at the end of `group_vars/web.yml`. Run the commands above.",
                  "Add a block `vars:` with `mail_timeout: 15` to `site.yml`, above `roles:`. Run them again.",
                  "Take the block out of `site.yml`. Run them one more time.",
                  "Run `grep -rn mail_timeout .`, and say for each line which servers use it."],
        "hints": ["The order from weak to strong: defaults, group, one server, playbook, vars of the role, `-e`.",
                  "The block in `site.yml` has the same indent as `roles:`. Its value has two spaces more."],
        "done_when": "Your three results are 10, 10, 20, then 15, 15, 15, then 10, 10, 20, and you can give the reason for each one. At the end, `./setup.sh down` removes all servers and keys, and `git checkout .` in the folder `labs/parcelpost/emails` puts the files back."},
    "drill": {
        "title": "Write a safe task from memory", "minutes": 5,
        "prompt": "Close this page. Write a task for a role: the template `mail.env.j2` goes to `/etc/parcelpost/mail.env`. Only the owner can read the file, no line of it comes onto the screen, and the handler `Restart the mail service` runs after a change. Then compare your lines with the answer.",
        "answer": {"lang": "yaml", "src": "- name: The mail settings are correct\n  ansible.builtin.template:\n    src: mail.env.j2\n    dest: /etc/parcelpost/mail.env\n    mode: \"0600\"\n  diff: false\n  notify: Restart the mail service"}},
    "recap": ["A run with changed=0 directly after a change of a value means that your value did not arrive.",
              "A template has the names of the values, and Ansible fills it for each server, also with facts.",
              "The strongest place wins with no warning, and a search for the name finds all places.",
              "A role is a folder for one job: weak defaults for normal values, strong vars for fixed details.",
              "Delete the second value, look for the new one in the plan, and do not repair a value with `-e`.",
              "Vault protects a value in Git, and the file on the server needs its own permissions."],
    "quiz": [
        {"q": "A role has `mail_timeout: 5` in its defaults. `group_vars/web.yml` says 10, and `host_vars/web3.yml` says 20. Which time limits do `web1` and `web3` get?",
         "options": ["5 and 5", "10 and 10", "5 and 20", "10 and 20"],
         "answer": 3, "why": "The defaults are the weakest place, so the group beats them on `web1`. One server is stronger than its group, so `web3` gets 20."},
        {"q": "`ansible web -m ansible.builtin.debug -a var=mail_host` shows the new address. The file on the server has the old one, also after a run. Where do you look first?",
         "options": ["In the vars of the role", "In the cache of the server", "In the inventory", "In the defaults of the role"],
         "answer": 0, "why": "The debug command does not read the role. The vars of the role are stronger than the group, so a value there wins in the playbook. The defaults cannot win against the group."},
        {"q": "You write a role for five teams. Each team has another number of worker processes, and four is a good start. Where does this value go?",
         "options": ["Into the vars of the role, so that it is safe", "Into the template, as a fixed number", "Into the defaults of the role", "Only into the command, with `-e`"],
         "answer": 2, "why": "A default is weak, so each team can replace it in `group_vars`. In the vars of the role, the value beats the group, and no team can change it there."},
        {"q": "You locked a password with Ansible Vault, and the playbook ran. Who can still read the password?",
         "options": ["Nobody, because it is encrypted everywhere", "Each person who can read the finished file on the server", "Each person who can read the repository", "Only the program Ansible"],
         "answer": 1, "why": "Ansible opens the value during the run and writes it into the file in open text. So the file needs a mode such as `0600`. The repository has only the locked text."},
        {"q": "A teammate changes a file on `web2` by hand. Your playbook has a task for this file. What does the next run report for `web2`?", "from": "d36",
         "options": ["`changed`, because the file is different", "`ok`, because Ansible did the task before", "`failed`, because somebody changed the file", "`unreachable`, because the server is different"],
         "answer": 0, "why": "Ansible compares the file with the state in the playbook in each run. The file is different, so it writes the correct content back and reports `changed`."}],
    "terms": [
        {"term": "Variable", "plain": "A name for a value, for example `mail_port` for 25."},
        {"term": "group_vars and host_vars", "plain": "Two folders with values: one file for each group, and one file for each server."},
        {"term": "Precedence", "plain": "The order of strength. It says which value wins when one name has two values."},
        {"term": "Template", "plain": "A file with empty fields that Ansible fills for each server."},
        {"term": "Fact", "plain": "A value that comes from the server itself, for example its name or its system."},
        {"term": "Role", "plain": "A folder for one job, with its tasks, templates, handlers and values."},
        {"term": "Ansible Vault", "plain": "The part of Ansible that encrypts a value or a file with a password."},
        {"term": "Lint", "plain": "A program that reads your files and looks for known mistakes. It needs no server."}],
    "commands": [
        {"cmd": "grep -rn mail_host .", "what": "Show each place where a name stands, with the line number."},
        {"cmd": "ansible web -m ansible.builtin.debug -a var=mail_host", "what": "Show the value of the group and of the server. It does not read a role."},
        {"cmd": "ansible web1 -m ansible.builtin.setup", "what": "Show all facts of one server."},
        {"cmd": "ansible-playbook site.yml --check --diff", "what": "Show the lines that a run wants to change. Change nothing."},
        {"cmd": "ansible-playbook site.yml -e mail_timeout=30", "what": "Give a value for this run only. It beats all others."},
        {"cmd": "ansible-galaxy role init roles/shop", "what": "Make the folders of a new role."},
        {"cmd": "ansible-vault encrypt_string --prompt", "what": "Lock one value. The secret does not come onto the screen."},
        {"cmd": "ansible-lint", "what": "Read the files and look for known mistakes."}],
    "explain_back": {
        "prompt": "A teammate says: \"I changed the version in group_vars, the playbook is green, and the servers still have the old version. Ansible is broken.\" Explain what probably happened, and how your teammate can prove it.",
        "answer": "Ansible takes the strongest value and gives no warning about the others. The version probably also stands in a stronger place, for example in the vars of the role or in host_vars. Search for the name with grep and count the places that give it a value. Then delete all except one, and look at the plan with check and diff. The new version must be in the plan before you start the run."},
    "interview": [
        {"q": "What is the difference between the defaults and the vars of a role?",
         "a": "The defaults are the weakest place of all, so each user of the role can replace them in group_vars or host_vars. The vars of a role are stronger than both. So I put normal values that people change into defaults, and only fixed details of the role into vars."},
        {"q": "You changed a variable, and the playbook reports changed=0. What do you do?",
         "a": "I search for the name in the full folder, because the same variable can have a value in a stronger place. An ad-hoc debug command is not enough, since it does not load the role. After the repair, I run check and diff and look for my new value."},
        {"q": "How do you keep a password in a repository with Ansible?",
         "a": "I encrypt the single value with ansible-vault, so the name stays readable. The password of the Vault stays out of Git. Ansible opens the value during the run, so I also set the mode of the finished file and turn off the diff for this task. A password that was open in Git before must be replaced."},
        {"q": "When do you make a role?",
         "a": "When a second playbook needs the same job, or when one playbook gets too long to read. For one playbook with some values, a vars block is enough. A role with one user only adds folders."}],
    "deeper": {"minutes": 6, "body": """How do you prove that a role is right, before a real server gets it? Use small servers that you can throw away.

The practice place of this lesson does this by hand. It starts three containers, runs the playbook, and you run it a second time. The tool Molecule does the same for a role in a pipeline. It makes test servers, runs the role two times, starts your checks, and removes all servers.

What if your servers come and go in a cloud? Then a fixed list gets old. A dynamic inventory asks the cloud for its servers at the start of each run. For AWS, the plugin `amazon.aws.aws_ec2` does this. It can make groups from the tags of a server, so your `group_vars` still work.

What about two environments, test and production? Give each one its own inventory folder with its own `group_vars`:

```text
inventories/
  test/        hosts.ini   group_vars/web.yml
  production/  hosts.ini   group_vars/web.yml
roles/mail/
site.yml
```

The command chooses the folder: `ansible-playbook -i inventories/test site.yml`. The role is the same for both, and the values are different. We did not run these three examples here. The links are in the documentation of Ansible."""},
    "sources": [
        {"title": "Ansible: variables and their precedence", "url": DOC + "playbook_guide/playbooks_variables.html"},
        {"title": "Ansible: roles", "url": DOC + "playbook_guide/playbooks_reuse_roles.html"},
        {"title": "Ansible Vault: how to encrypt content", "url": DOC + "vault_guide/vault_encrypting_content.html"},
        {"title": "ansible-core 2.22: porting guide, secret masking", "url": DOC + "porting_guides/porting_guide_core_2.22.html"},
        {"title": "ansible-lint: risky-file-permissions", "url": LINT + "rules/risky-file-permissions/"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d37.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d37.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "emails"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
