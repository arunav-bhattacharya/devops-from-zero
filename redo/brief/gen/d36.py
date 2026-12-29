"""Lesson d36, "Ansible: one instruction for all servers", one part for each chapter of the film. Run: python3 redo/brief/gen/d36.py

Each output comes from a run on the test Mac (ansible-core 2.22.1, three containers of Ubuntu 24.04 with systemd, nginx 1.28). The scripts and
the logs: redo/brief/runs/d36/ (film, extra, absent, boxes). The film: videos/story/d36. The files of the reader: labs/parcelpost.
The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d36_fig import LOST
LAB = ROOT.parent / "labs/parcelpost"
code = lambda name: (LAB / name).read_text().rstrip()
DOC = "https://docs.ansible.com/ansible/latest/"
MOD = DOC + "collections/ansible/builtin/"

S0 = """A group of servers must be equal, and nobody sees when one of them is not. Test each server, not only the address that the customers use.

The practice place has three servers, a load balancer and a bank. All of them are containers on your computer. The script `pay.sh` buys labels one after the other:

```text
$ ./pay.sh 9
1  Label paid      (web1)
2  Label paid      (web2)
3  Payment failed  (web3)
4  Label paid      (web1)
5  Label paid      (web2)
6  Payment failed  (web3)
7  Label paid      (web1)
8  Label paid      (web2)
9  Payment failed  (web3)
```

The load balancer gives the payments to the servers in turn, so the fault comes at each third payment. With many customers at the same time, the order is not so clean. Then about one third of the payments fail.

The reason stands in the log of `web3`, and only there:

```text
$ ssh -F ssh_config web3 sudo journalctl -u payments -n 1 -o cat
payment failed: [SSL: CERTIFICATE_VERIFY_FAILED]
  certificate verify failed:
  unable to get local issuer certificate (_ssl.c:1001)
```

The log has this as one long line.

The service does not trust the bank, because it does not have the file `bank-ca.crt`. Two things have the name certificate here:

| | The card of the bank | The file `bank-ca.crt` |
|---|---|---|
| Where it is | At the bank, which shows it at each payment | On each of your servers |
| What it says | This is `pay.bank.example` | This is the public key of the office that signs the cards |
| Who makes it | The office of the bank | The same office |

For a shop on the web, your browser has the files of the large offices already. This bank has its own office, so you must copy its file to each server. The file is not a secret: with it, you can check a signature, but you cannot make one.

These are the twelve small jobs of Monday:

| Job | web1 | web2 | web3 |
|---|---|---|---|
| Install the package `python3-urllib3` | done | done | done |
| Write `payments.conf` | done | done | done |
| Copy `bank-ca.crt` | done | done | forgotten |
| Start the service again | done | done | done |

The start page needs no bank, so it is good on all three servers. A better check buys a test label on each server."""

S1 = """Install Ansible on one computer, the control node, and write your servers into an inventory.

```bash
$ uv tool install ansible-core
```

`ansible-core` is the small package: the commands and the normal modules. The package `ansible` has the same commands and many more modules. The control node can be macOS or Linux. On Windows, Ansible needs WSL.

The inventory has one group:

```ini inventory.ini:1
""" + code("inventory.ini") + """
```

The names are the names that SSH knows. In the practice place, the file `ssh_config` says that `web1` is port 2201 on your own computer. For real servers, you can also write the address into the inventory: `web1 ansible_host=192.0.2.11`.

The third file has the settings for this folder. Ansible reads `ansible.cfg` when you start it from here. In a folder without this file, name the inventory in each command: `-i inventory.ini`.

```ini ansible.cfg:2
""" + code("ansible.cfg") + """
```

The module `ping` is not the ping of the network. It does a login with SSH and starts Python on the server. So `pong` proves the two things that Ansible needs.

| Answer | Meaning | Look at |
|---|---|---|
| `SUCCESS`, `pong` | SSH and Python work | |
| `UNREACHABLE!` | The login does not work | The address, the port, the key, the user |
| `FAILED!` | The login works, but the task does not | The text after `msg` |

Ansible can write a warning about the key type DSA when it starts. It comes from one of its packages. You do not use this key type, so ignore it."""

S2 = """Use an ad-hoc command for a question. It has the group, a module and the values of the module:

```bash
$ ansible web -m ansible.builtin.command -a 'ls /etc/parcelpost/bank-ca.crt'
```

`command` is the normal module, so you can leave `-m` out. This is the answer of the three servers. At the start, Ansible also writes some lines with the word ERROR. We left them out here, and we broke one long line:

```text
$ ansible web -a 'ls /etc/parcelpost/bank-ca.crt'
web3 | FAILED | rc=2 >>
ls: cannot access '/etc/parcelpost/bank-ca.crt':
  No such file or directory
web1 | CHANGED | rc=0 >>
/etc/parcelpost/bank-ca.crt
web2 | CHANGED | rc=0 >>
/etc/parcelpost/bank-ca.crt
```

Two details surprise people:

- `rc` is the exit code of the command. `ls` gives 2 for a file that is not there.
- `CHANGED` is not true here. `ls` changes nothing, but Ansible cannot know what a Linux command does. So the module `command` always says `CHANGED`.

These are the options that you need most:

| Option | Meaning | Example |
|---|---|---|
| `-m` | The module | `-m ansible.builtin.ping` |
| `-a` | The values of the module, or the Linux command | `-a 'ls /etc/parcelpost'` |
| `-b` | Become: do it as `root` | `-b -a 'journalctl -u payments -n 1'` |
| `-i` | A different inventory | `-i test.ini` |

A file can be there and be wrong. So compare the content too: `sha256sum` gives a short number for the content of a file. Equal files have equal numbers."""

S3 = """Choose a module that knows a state. In Ansible, a module is a small program for one job. The module of Terraform, a folder with files, only has the same name. Then the second run does no harm.

We did the same small job two times on `web1`, first as a step and then as a state:

| Module | Run 1 | Run 2 | Lines |
|---|---|---|---|
| `shell`, a step | changed | changed | 2 |
| `lineinfile`, a state | changed | not changed | 1 |

The word for the second row is `idempotent`: two runs have the same result as one run.

Most modules of Ansible work like this. Each one has its own way to say the state. The full names begin with `ansible.builtin.`, for example `ansible.builtin.copy`:

| Module | It looks after | The state |
|---|---|---|
| `copy` | A file with a content | `src` or `content`, `dest`, `mode` |
| `file` | A file, a folder, or the rights | `state: directory`, `state: absent` |
| `apt` | A package on Ubuntu and Debian | `state: present`, `state: absent` |
| `service` | A service | `state: started`, `enabled: true` |

Two values of `service` look like states, but they are steps: `restarted` and `reloaded` do their work in each run. So they belong in a handler.

The modules `command` and `shell` also do their work in each run. Use them only when no other module does the job.

`ansible-doc ansible.builtin.copy` shows the help page of a module in the terminal, with examples at the end."""

S4 = """Write one task for each state, and give it a name that says the state. This is the complete playbook of Grace:

```yaml payments.yml:18
""" + code("payments.yml") + """
```

Read it from the top:

- `hosts: web` is the group of the inventory.
- `become: true` does each task as `root`. Without it, the copy fails with `Destination /etc/parcelpost not writable`.
- `src: bank-ca.crt` has no folder. Ansible looks in the folder `files` beside the playbook.
- `mode: "0644"` stands in quotes, so that YAML does not change the number.
- `enabled: true` starts the service also when the server starts.

Two tasks have the same line `notify`. If both of them change something, the handler still runs only one time, after the last task.

This has a trap. **When a later task fails, the handler does not run on this server.**

In the next run, the file is already there, so the task says `ok` and calls nobody. The recap looks perfect, but the service does not know the new file.

For this case, start the run that repairs the fault, and then restart the service by hand with one ad-hoc command. The option `--force-handlers` prevents the trap: then the handlers run also after a failure."""

S5 = """Look at the plan first, then start the run, then start it again. The third step is the proof that your playbook has only states.

The two options are different, and they work well together:

| Command | Changes the servers | Shows |
|---|---|---|
| `--check` | no | which tasks want to change something |
| `--diff` | yes | the lines that are different |
| `--check --diff` | no | the two together |

This is the recap of the first run and of the second run. We made the lines shorter:

```text
$ ansible-playbook payments.yml
web1  : ok=5  changed=0  unreachable=0  failed=0
web2  : ok=5  changed=0  unreachable=0  failed=0
web3  : ok=6  changed=2  unreachable=0  failed=0
$ ansible-playbook payments.yml
web1  : ok=5  changed=0  unreachable=0  failed=0
web2  : ok=5  changed=0  unreachable=0  failed=0
web3  : ok=5  changed=0  unreachable=0  failed=0
```

Why does it say 5, when the playbook has four tasks? Ansible has one task more at the start, `Gathering Facts`. And `web3` has 6 in the first run, because the handler counts too. `changed=2` is the certificate and the restart.

The plan is not perfect. A task with `command` or `shell` does nothing in check mode, so the plan does not know its result.

The exit code can surprise you in a pipeline. On the practice servers, `--check` ended with 0, also when `web3` had two changes to make. So a night job must read the recap, or it stays green while the servers are different.

| Exit code | Meaning in our runs |
|---|---|
| 0 | No task failed. It does not say if something changed |
| 2 | A task failed on one server or more |
| 4 | Ansible did not reach a server |

To see drift, change one line by hand and run the playbook with `--diff`. Ansible finds it only if a task names this file. A new file that no task names stays invisible."""

S6 = """Use Ansible for servers that stay for months or years. If you replace a server at each change, build a new one.

| Your case | Use |
|---|---|
| Some servers that must stay equal | A playbook |
| No server yet | Terraform makes it. Ansible can set up what is in it |
| The app runs in a container | The image has the files. Ansible looks after the computer below it |
| One server, new in minutes | A start script |
| One question today | An ad-hoc command |

The lesson [Your first Terraform](#d31) shows how a server comes from a file. Terraform keeps a state file, so it can remove what you delete from the code. Ansible has no such file. This is why a deleted task removes nothing.

To remove a thing, write the state `absent`, and keep the task until each server had one run:

```yaml payments.yml:4
- name: The old certificate is gone
  ansible.builtin.file:
    path: /etc/parcelpost/old-bank-ca.crt
    state: absent
```

Before a playbook goes to real servers:

1. Run `ansible-playbook payments.yml --syntax-check`.
2. Run it with `--check --diff`, and read each line that changes.
3. Run it on one server with `--limit web1`, and test this server.
4. Run it on all servers, and run it again. The second recap must show `changed=0`."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Find the server with the fault", 6,
    ["Start Docker. Open the folder `labs/parcelpost` in the terminal, and run the first line of the box. It makes the servers, and at the first time it needs one or two minutes.",
     "Run the second line, and look at the names in brackets.",
     "Run the last two lines. Compare the files of `web1` and `web3`."],
    "Each third payment fails, and it is always `web3`. In its folder, the file `bank-ca.crt` is missing.",
    "./setup.sh\n./pay.sh 9\nssh -F ssh_config web1 ls /etc/parcelpost\nssh -F ssh_config web3 ls /etc/parcelpost")
T1 = step("Say hello to three servers", 5,
    ["Run the first line of the box. It installs Ansible on your computer.",
     "Run the second line. It shows your inventory as a tree.",
     "Run the third line, and count the answers.",
     "Run the last line. It adds a server `web4` that does not exist."],
    "Three times `pong`. The last command has the answer `web4 | UNREACHABLE!`, and the other three servers still say `pong`.",
    "uv tool install ansible-core\nansible-inventory --graph\nansible all -m ansible.builtin.ping\nansible all -i inventory.ini -i web4, -m ansible.builtin.ping")
T2 = step("Ask three questions", 5,
    ["Run the first line of the box. It asks for the certificate.",
     "Run the second line. It compares the content of the setting on all servers.",
     "Run the last line. It reads the log of `web3` as `root`."],
    "`web3` has no certificate. The three numbers of the setting are equal, so this file is the same on all servers. The log says `certificate verify failed`.",
    "ansible web -a 'ls /etc/parcelpost/bank-ca.crt'\nansible web -a 'sha256sum /etc/parcelpost/payments.conf'\nansible web3 -b -a 'journalctl -u payments -n 1 -o cat'")
T3 = step("Do a step and a state two times", 5,
    ["Run the first line of the box two times. It adds a line with the shell.",
     "Run the second line, and count the lines of the file.",
     "Run the third line two times. It uses a module that knows a state. Read the word `changed` each time.",
     "Run the last line, and count again."],
    "The file `step.txt` has two lines. The file `state.txt` has one line, and the second run says `\"changed\": false`.",
    "ansible web1 -m ansible.builtin.shell -a 'echo \"color=blue\" >> /tmp/step.txt'\nansible web1 -a 'cat /tmp/step.txt'\nansible web1 -m ansible.builtin.lineinfile -a 'path=/tmp/state.txt line=color=blue create=true'\nansible web1 -a 'cat /tmp/state.txt'")
T4 = step("Read the plan", 4,
    ["Open `payments.yml` in your editor, and find the four tasks and the handler.",
     "Run the first line of the box. It only reads the file and looks for errors.",
     "Run the second line. Look for the word `changed`.",
     "Run the last line. It proves that the plan changed nothing."],
    "The plan has `changed: [web3]` two times: at the certificate and at the handler. The last command still shows no `bank-ca.crt`.",
    "ansible-playbook payments.yml --syntax-check\nansible-playbook payments.yml --check --diff\nansible web3 -a 'ls /etc/parcelpost'")
T5 = step("Repair, repeat, and find a change by hand", 7,
    ["Run the first two lines of the box. They are the same command. Compare the two recaps.",
     "Run the third line. Nine labels must come.",
     "Run the fourth line. It changes the time limit on `web2` by hand, from 5 to 50.",
     "Run the last line. Find the line with 50 and the line with 5."],
    "The first recap has `changed=2` for `web3`, and the second one has `changed=0` for all. After the change by hand, the run says `changed: [web2]`, and the time limit is 5 again.",
    "ansible-playbook payments.yml\nansible-playbook payments.yml\n./pay.sh 9\nssh -F ssh_config web2 sudo sed -i s/5/50/ /etc/parcelpost/payments.conf\nansible-playbook payments.yml --diff")
T6 = step("Remove the old certificate", 5,
    ["Run the first line of the box. The old certificate is on all three servers.",
     "Open `payments.yml`. Put the task `The old certificate is gone` from the text above between the certificate task and the service task. Give it the same indent as the other tasks.",
     "Run the last two lines of the box."],
    "The run shows `changed` for the new task on all three servers. After it, the folder has only `bank-ca.crt` and `payments.conf`.",
    "ansible web -a 'ls /etc/parcelpost'\nansible-playbook payments.yml\nansible web -a 'ls /etc/parcelpost'")

FILM = "The film and the lesson diagram show this picture already. The part adds the files, a table and exceptions."
SECTIONS = [
    {"h": "Three servers, one forgotten step", "steps": [1, 5], "still": "2.96", "body": S0, "try": T0, "no_figure": "Three servers with the same four jobs are a table.",
     "q": "Why does each third payment fail when all servers look healthy?",
     "next": "How does one computer reach all three servers?",
     "refs": [{"title": "nginx: how the load balancer gives requests in turn", "url": "https://nginx.org/en/docs/http/load_balancing.html", "kind": "docs"}]},
    {"h": "Your list of servers", "steps": [6, 8], "still": "7.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "How does one computer reach all three servers?",
     "next": "How do you ask all of them one question?",
     "refs": [{"title": "Ansible: how to build your inventory", "url": DOC + "inventory_guide/intro_inventory.html", "kind": "docs"},
              {"title": "Ansible: installation and what a server needs", "url": DOC + "installation_guide/intro_installation.html", "kind": "docs"}]},
    {"h": "One question to all", "steps": [9, 9], "still": "9.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "How do you ask all of them one question?",
     "next": "Why not send the repair to all servers in the same way?",
     "refs": [{"title": "Ansible: ad hoc commands", "url": DOC + "command_guide/intro_adhoc.html", "kind": "docs"}]},
    {"h": "States, not steps", "steps": [10, 11], "still": "11.96", "body": S3, "try": T3, "no_figure": "Four modules with the same properties are a table, and the film shows the step and the state.",
     "q": "Why not send the repair to all servers in the same way?",
     "next": "Where do you write the states, so that a team can use them?",
     "refs": [{"title": "Ansible: the module copy", "url": MOD + "copy_module.html", "kind": "docs"}]},
    {"h": "The first playbook", "steps": [12, 15], "still": "13.96", "body": S4, "figure": LOST, "try": T4,
     "q": "Where do you write the states, so that a team can use them?",
     "next": "What occurs in the real run, and in the run after it?",
     "refs": [{"title": "Ansible: handlers", "url": DOC + "playbook_guide/playbooks_handlers.html", "kind": "docs"},
              {"title": "Ansible: handlers and failure", "url": DOC + "playbook_guide/playbooks_error_handling.html", "kind": "docs"}]},
    {"h": "Run it again", "steps": [16, 20], "still": "17.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "What occurs in the real run, and in the run after it?",
     "next": "Do you need Ansible for each server?",
     "refs": [{"title": "Ansible: check mode and diff mode", "url": DOC + "playbook_guide/playbooks_checkmode.html", "kind": "docs"}]},
    {"h": "When, dos and don\u2019ts", "steps": [21, 23], "still": "22.96", "body": S6, "try": T6, "no_figure": "Five cases with one answer each are a table.",
     "q": "Do you need Ansible for each server?",
     "next": "Each task has one value for all servers. What changes when a test server needs a different time limit? The lesson [Ansible roles: which value wins?](#d37) shows it.",
     "refs": [{"title": "Ansible: introduction to playbooks", "url": DOC + "playbook_guide/playbooks_intro.html", "kind": "docs"}]},
]

L = {
    "id": "d36", "format": 2, "title": "Ansible: one instruction for all servers", "minutes": 80, "film": "d36-concept", "terminal": {"dir": "parcelpost", "branch": ""},
    "lead": "Each third payment of Parcelpost fails, and all three servers look healthy. Grace copied a certificate by hand and forgot one server. Now she writes how each server must be, and Ansible checks all of them.",
    "goal": "By the end, you can list your servers, ask all of them one question, and write a playbook that repairs only what is different. You can also prove it with a second run.",
    "before": [
        {"id": "d07", "idea": "SSH opens a safe login on another computer, with a key and no password."},
        {"id": "d06", "idea": "A service is a program that systemd starts, and only root can change its files."},
        {"id": "d31", "idea": "Terraform makes servers from a file, and you see a plan before each change."}],
    "warmup": {
        "q": "A script adds one line to a settings file: `echo \"color=blue\" >> settings`. It stops in the middle of its work, so you start it again from the top. What is in the file?",
        "options": ["The line, one time, because the shell looks first", "Nothing, because the second run removes the line", "The line, two times", "An error, because the file exists already"],
        "answer": 2,
        "why": "The sign `>>` adds a line each time and does not look into the file. On the practice server, two runs gave two lines. The part \"States, not steps\" shows a module that looks first."},
    "sections": SECTIONS,
    "analogy_part": 1,
    "analogy": "The film compares Ansible with a trainer of three teams. The trainer gives one instruction: all shoes are tied. A helper looks at each player and ties only the open shoes. This picture stops at one place: a trainer sees the teams all day. Ansible looks only when you start it, so it does not see a change between two runs.",
    "in_your_world": "You find Ansible in a repository by its files. Look for a file `inventory` or `hosts`, and for `.yml` files with `hosts:` and `tasks:`. In a pipeline, look for `ansible-playbook` and read the recap at the end of the log. In a code review, look for `shell:` and `command:`. Ask if a module can do the same job.",
    "mistake": "The usual mistake is a playbook full of `shell:` lines, copied from an old script. It runs, but it says `changed` each time, and a second run can do harm. Then nobody can see a real change in the recap. Use a module for each file, package and service. If you need one command, tell Ansible when it is done, for example with `creates: /path/of/the/result`.",
    "compare": {
        "title": "Three ways to change three servers",
        "head": ["Question", "By hand", "A shell script", "A playbook"],
        "rows": [["Where is the list of the steps?", "In one head", "In a file", "In a file"],
                 ["What does a second run do?", "All steps again", "All steps again, if you write no checks", "Only what is different"],
                 ["Who sees a forgotten server?", "The customer", "Nobody, if the script does not say it", "The recap, with one line for each server"],
                 ["What do you see before the change?", "Nothing", "Nothing", "The plan, with `--check --diff`"]],
        "note": "For one server and one change, your hands are good enough. Write down what you did."},
    "worked": {
        "title": "Be Ansible for one minute",
        "steps": [
            {"say": "You read the inventory. The group `web` has three names, so you open three SSH connections."},
            {"say": "Task 1 on `web3`: the package must be there. It is there. You report `ok`."},
            {"say": "Task 2 on `web3`: the setting must have this content. You compare the two files, and they are equal. You report `ok`."},
            {"say": "Task 3 on `web3`: the certificate must be there. The place is empty, so you copy the file. You report `changed`, and you write down the name of the handler.",
             "code": "changed: [web3]", "lang": "text"},
            {"say": "Task 4 on `web3`: the service must run. It runs, so you report `ok`. You do not restart it now."},
            {"say": "The tasks are at their end. On your note stands one handler for `web3`, so you restart the service there. `web1` and `web2` have no note.",
             "code": "RUNNING HANDLER [Restart payments]\nchanged: [web3]", "lang": "text"}]},
    "lab": {
        "title": "A perfect recap, and the payment still fails", "minutes": 15,
        "files": ["labs/parcelpost/broken.yml", "labs/parcelpost/payments.yml"],
        "run": "cd ~/code/devops-from-zero/labs/parcelpost\nansible web3 -b -m ansible.builtin.file -a 'path=/etc/parcelpost/bank-ca.crt state=absent'\nansible web3 -b -m ansible.builtin.service -a 'name=payments state=restarted'\n./pay.sh 3",
        "steps": ["Run the commands above. They take the certificate away from `web3` again, and one payment must fail.",
                  "Run `ansible-playbook broken.yml`. It stops with an error. Write down which task failed, and which task changed something on `web3`.",
                  "Repair the wrong name in `broken.yml`, and run the playbook again. All servers must show `failed=0` and `changed=0`.",
                  "Run `./pay.sh 3`. The payment on `web3` still fails. Say why, before you read the hints.",
                  "Repair `web3` with one ad-hoc command, and run `./pay.sh 3` again."],
        "hints": ["The name of the service is `payments`, with an `s`. The certificate is on `web3` after the first run. But when does the service read it?",
                  "The first run stopped before the handler. In the second run, the certificate is `ok`, so nobody calls the handler. Restart the service with the second command of the box."],
        "done_when": "`./pay.sh 3` gives three labels, and you can say in one sentence why the second run did not restart the service. At the end, `./setup.sh down` removes all servers and keys."},
    "drill": {
        "title": "Write a task and its handler from memory", "minutes": 5,
        "prompt": "Close this page. Write a playbook for the group `web`. It has one task: the file `payments.conf` is in the folder `/etc/parcelpost`. After a change, and only then, the service `payments` restarts. Then compare your lines with the answer.",
        "answer": {"lang": "yaml", "src": "- name: Payment servers\n  hosts: web\n  become: true\n  tasks:\n    - name: The setting is correct\n      ansible.builtin.copy:\n        src: payments.conf\n        dest: /etc/parcelpost/payments.conf\n        mode: \"0644\"\n      notify: Restart payments\n  handlers:\n    - name: Restart payments\n      ansible.builtin.service:\n        name: payments\n        state: restarted"}},
    "recap": ["A forgotten step on one of three servers gives a fault that comes and goes, and the start page does not show it.",
              "Ansible runs on one computer, the control node, and the servers need only SSH and Python.",
              "An ad-hoc command asks many servers one question, and it repairs nothing.",
              "A module looks first: `ok` was right already, and `changed` was repaired now.",
              "A handler runs at the end, only after a change, and a failure before the end can take it away.",
              "The second run must show `changed=0`, and a task that you delete removes nothing."],
    "quiz": [
        {"q": "You run the same playbook two times one after the other. The second recap shows `changed=1` on each server. What is the most probable reason?",
         "options": ["The servers did not save the first change", "One task is a step, for example a `shell` line", "The handler always counts as a change", "The inventory has each server two times"],
         "answer": 1, "why": "A state is already true in the second run, so it reports `ok`. A task with `shell` or `command` does its work each time and always reports `changed`."},
        {"q": "Grace deletes the task for `old-bank-ca.crt` from her playbook and runs it on all servers. Where is the file now?",
         "options": ["Still on each server", "Deleted, because no task names it", "Moved into a backup folder", "Deleted only on the servers with a change"],
         "answer": 0, "why": "Ansible looks only at the things that the playbook names, and it keeps no list of old tasks. To remove the file, write a task with `state: absent`."},
        {"q": "`ansible all -m ansible.builtin.ping` gives `UNREACHABLE!` for one server. What do you look at first?",
         "options": ["The version of the module `ping`", "The rights of `root` on the server", "The login with SSH: address, port, user and key", "The names of the tasks in the playbook"],
         "answer": 2, "why": "`UNREACHABLE!` means that Ansible did not come into the server. If the login works and the task does not, the word is `FAILED!`."},
        {"q": "A task changes a settings file and calls a handler. The next task fails on the same server. You repair the playbook and run it again. What must you check?",
         "options": ["If the settings file is there two times", "If the server is still in the inventory", "If Ansible removed the settings file", "If the service got its restart"],
         "answer": 3, "why": "The failure stopped the first run before the handler. In the second run, the file is `ok`, so nothing calls the handler. The service can still have its old setting."},
        {"q": "A pipeline runs `ansible-playbook payments.yml --check` each night. One server is different. Which color has the step?", "from": "d15",
         "options": ["Red, because `changed` is an error", "Green, because the exit code is 0", "Red, because check mode ends with 2", "Yellow, because it is only a plan"],
         "answer": 1, "why": "A pipeline reads only the exit code. In our run, check mode ended with 0, also with two changes to make. So the job must read the recap and end with its own code."}],
    "terms": [
        {"term": "Control node", "plain": "The computer that runs Ansible, for example your laptop."},
        {"term": "Inventory", "plain": "The file with the names of your servers and their groups."},
        {"term": "Ad-hoc command", "plain": "One command to many servers that you do not save in a file."},
        {"term": "Module", "plain": "A small program of Ansible for one job. It looks first, and then it reports `ok` or `changed`."},
        {"term": "Idempotent", "plain": "Two runs have the same result as one run. The second run changes nothing."},
        {"term": "Playbook", "plain": "A YAML file with tasks for a group of servers. Each task is one state."},
        {"term": "Handler", "plain": "A task that runs at the end, and only when another task changed something."},
        {"term": "Check mode", "plain": "A run that shows what Ansible wants to change, and changes nothing."}],
    "commands": [
        {"cmd": "ansible-inventory --graph", "what": "Show the servers and their groups as a tree."},
        {"cmd": "ansible all -m ansible.builtin.ping", "what": "Test SSH and Python on each server."},
        {"cmd": "ansible web -a 'ls /etc/parcelpost'", "what": "Run one Linux command on each server of a group."},
        {"cmd": "ansible-playbook payments.yml --syntax-check", "what": "Read the playbook and look for errors, with no server."},
        {"cmd": "ansible-playbook payments.yml --check --diff", "what": "Show the plan and the lines that are different. Change nothing."},
        {"cmd": "ansible-playbook payments.yml", "what": "Bring each server into the states of the playbook."},
        {"cmd": "ansible-playbook payments.yml --limit web1", "what": "Run the playbook on one server only."},
        {"cmd": "ansible-doc ansible.builtin.copy", "what": "Show the help page of a module."}],
    "explain_back": {
        "prompt": "A teammate says: \"I ran the playbook three times today. Did I break something?\" Explain what a second and a third run do, and how your teammate can see it.",
        "answer": "Each task says how the server must be, for example \"the certificate is there\". Ansible looks first and changes only what is different. So the second and the third run find nothing to repair, and the recap shows changed=0 for each server. If a number is not zero, I look at this task. Either somebody changed the server by hand between the runs, or the task is a shell line that does its work each time."},
    "interview": [
        {"q": "What does idempotent mean, and why is it important in Ansible?",
         "a": "Two runs have the same result as one run. A module looks at the server first and changes only what is different. So I can start a playbook again after a failure, and I can use it to find drift. The proof is a second run with changed=0."},
        {"q": "What does a server need before Ansible can use it?",
         "a": "For Linux, a login with SSH and Python. Ansible is only on the control node. It sends each module over SSH, runs it there, and reads the answer. Many tasks also need the right to become root."},
        {"q": "What is a handler, and what can go wrong with it?",
         "a": "A handler is a task that runs at the end, and only when another task reports a change. The usual example is a restart after a new settings file. If a later task fails, the handler does not run on this server, and the next run does not call it. So I check the service, or I use force handlers."},
        {"q": "Terraform or Ansible: which one do you use?",
         "a": "Terraform makes the things from outside: servers, networks, databases. It has a state file and can remove them again. Ansible sets up what is in a server: packages, files, services. Many teams use both. When the app is in a container image, Ansible has less to do."}],
    "deeper": {"minutes": 6, "body": """What if a wrong playbook goes to all servers? By default, Ansible does each task on all servers of the group before it starts the next task. So one mistake comes to all of them at almost the same time.

One line in the head of the playbook changes this:

```yaml payments.yml:3
- name: Payment servers
  hosts: web
  serial: 1
  become: true
```

With `serial: 1`, Ansible does the full playbook on `web1`, then on `web2`, and then on `web3`. If all servers of one group fail, it stops, and the others keep their old state. The documentation calls this a rolling update.

Ansible also has a limit for its connections. By default it speaks to five servers at the same time. With fifty servers, a run takes longer, and the option `--forks 20` makes it faster.

What about secrets? The certificate of the bank is public, so it can stand beside the playbook. A password or a private key cannot. Ansible Vault encrypts such a file, and the lesson [Ansible roles: which value wins?](#d37) uses it."""},
    "sources": [
        {"title": "Ansible: introduction to playbooks", "url": DOC + "playbook_guide/playbooks_intro.html"},
        {"title": "Ansible: ad hoc commands", "url": DOC + "command_guide/intro_adhoc.html"},
        {"title": "Ansible: handlers", "url": DOC + "playbook_guide/playbooks_handlers.html"},
        {"title": "Ansible: check mode and diff mode", "url": DOC + "playbook_guide/playbooks_checkmode.html"},
        {"title": "Ansible: playbook strategies, serial and forks", "url": DOC + "playbook_guide/playbooks_strategies.html"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d36.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d36.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "parcelpost"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
