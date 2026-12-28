# Ansible: one instruction for all servers: storyboard

**Claim:** Write how each server must be, and Ansible checks all of them and changes only what differs.

**The idea:** Grace is an engineer at Parcelpost. She changed three payment servers by hand, twelve small jobs, and one certificate is missing on web3. So each third payment fails. A trainer with three teams shows the parts one time, in steps 4 and 5: one instruction, a helper who looks at each player, and a repair only where a shoe is open. After that, the story is only the work of Grace: a list of the servers, one question to all, a playbook with four states, and a second run that changes nothing.

| Real thing | In the story |
|---|---|
| The control node | The trainer |
| The inventory | The list of the teams |
| The task | One instruction: all shoes are tied |
| The module | The helper who goes to each player and looks |
| ok and changed | Was right already, or was repaired now |

## Where the comparison stops

1. A trainer sees the teams all day. Ansible looks only when you start it. Step 5 says this.
2. Parcelpost, Laura, the telephone call of step 2 and the colleague of step 18 are examples. The three servers are containers of Ubuntu 24.04 on one computer (labs/parcelpost), and the bank is a small web server with a certificate of a practice authority.
3. Each terminal line comes from a real run (redo/brief/runs/d36). Some outputs are shorter on the screen: the notes of the lesson say which lines are left out.
4. Each third payment fails exactly in turn because the load balancer, nginx, counts for all its workers together (the line zone in lb.conf) and one person pays at a time. In a real shop, about one third of the payments fail.
5. SSH and Python are enough for Linux servers and for normal modules. Windows servers and network devices are different. The page says this.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Every third payment fails |  | 44 s |
| 2 | Three logins, four steps each |  | 42 s |
| 3 | Why does each server need this file? |  | 48 s |
| 4 | One instruction for three teams | Field | 26 s |
| 5 | The trainer sees all day, Ansible does not | Field | 22 s |
| 6 | What is Ansible? |  | 33 s |
| 7 | What is an inventory? |  | 30 s |
| 8 | The first contact |  | 29 s |
| 9 | One question to all servers |  | 32 s |
| 10 | What is a module? |  | 45 s |
| 11 | A step is not a state |  | 34 s |
| 12 | What is a playbook? |  | 39 s |
| 13 | What is a task? |  | 33 s |
| 14 | What is a handler? |  | 36 s |
| 15 | What is check mode? |  | 35 s |
| 16 | The real run |  | 41 s |
| 17 | The second run changes nothing |  | 30 s |
| 18 | Somebody changes a server by hand |  | 36 s |
| 19 | Ansible does not clean up |  | 39 s |
| 20 | One run in one picture |  | 29 s |
| 21 | When do you need Ansible? |  | 30 s |
| 22 | Dos and don’ts |  | 41 s |
| 23 | Nine payments, and your turn |  | 34 s |

Total: about 13:27.

### 1. Every third payment fails

**Picture:** Laura in the café with a large phone (cu1-cafe). Her phone shows the page of Parcelpost: “Parcel label” and the button “Pay”. At “failed” the red answer “Payment failed”. At “works” the green “Label paid”. A row of nine payments at “third”: 1, 2 green, 3 red, 4, 5 green, 6 red, 7, 8 green, 9 red. Signs: Expected “Label paid” (green), Wrong “Payment failed” (red). Behind the scene, at “servers”: three clipboards on one nail strip, straight and large, with the names web1, web2, web3. Each one has the same four lines with a box: package, setting, certificate, start. All boxes have a tick, only the box beside certificate on the third clipboard is empty and red, at “new certificate”. At “start page” three small green lights with the text “start page: good” stand under the clipboards. At the title the last box gets its green tick: twelve green ticks.

1. Every third payment of a parcel company fails, and all its servers look healthy.
2. Laura sits in a café and buys a parcel label with her phone. Payment failed.
3. She tries it again, and now it works. But many people do not try again.
4. Three servers take the payments in turn, and one has no new certificate of the bank.
5. Somebody copied this file by hand, server after server, and forgot the last one.
6. The start page is good on all three servers, so the monitoring sees no fault.
7. Ansible prevents this. You write how each server must be, and it checks all of them.
8. In this video, you list your servers, ask them one question, and write a playbook.

### 2. Three logins, four steps each

**Picture:** Grace at her desk with a laptop. At the right three racks: web1, web2, web3, and the bank as a building behind them. At “new address” the bank gets a new sign “pay.bank.example”, at “certificate” the paper bank-ca.crt with a seal. At “checks” web1 holds the paper beside the bank and a green tick comes. Then the three clipboards of the opening, small, one above each rack. At “install … start” the four lines get their names, and the ticks come on web1 and web2, one after the other. A counter grows to 12 at “twelve”. On web3: package, setting, then a telephone rings at “rang”, and the tick jumps over certificate to start. The box stays empty and red.

1. The company is Parcelpost, and Grace is its engineer.
2. On Monday, the bank gave its payments a new address and a new certificate.
3. A certificate is a file. With it, a server can check that it really talks to the bank.
4. So Grace logged in to web one, web two and web three. Each server needed the same four steps.
5. Install the package, write the setting, copy the certificate, and start the service again.
6. Three servers and four steps: these are twelve small jobs, and nobody wrote them down.
7. On web three, the telephone rang after the second step, and then she did the last one.
8. Nothing told her that the certificate was missing.

### 3. Why does each server need this file?

**Picture:** Left, from top to bottom: the bank and its card with a seal; the browser with the offices that it knows, and beside them an empty place for this bank, red; the file bank-ca.crt. Right the three servers: web1 and web2 check the card with the file and send the payment, green; web3 has an empty place, red. At the end two labels: the card (at the bank), the file (on each server).

1. Before a server sends a payment, it asks: is this really the bank?
2. The bank shows its identity card, the certificate. As with HTTPS, the card has a signature.
3. Your browser knows the large offices that sign such cards, so it can check them alone.
4. But this bank signs its cards itself, and at the start no computer knows its signature.
5. So the bank gives one file to its customers. With this file, a server can check the signature.
6. Web one and web two have the new file. They check the card, and the payment goes out.
7. Web three does not have it. It cannot check the card, so it sends nothing, and the payment fails.
8. Both have the name certificate: the card is at the bank, and the file is on each server.

### 4. One instruction for three teams

**Picture:** Soft 3D: a sports field with three small teams in three colours, and a trainer in front with a list of the three teams. The trainer speaks one time: a speech mark with a tied shoe. A helper goes from player to player and bends down to the shoes. At “open” one shoe of the third team is open; the helper ties it. At the end three lines on the list: “all right”, “all right”, “repaired”.

1. Think of a trainer with three teams before a game.
2. The trainer has a list of the teams, and gives one instruction: all shoes are tied.
3. A helper goes to each player with this instruction, and looks at the shoes.
4. Tied shoes stay as they are. An open shoe gets a knot.
5. At the end, the trainer hears one answer for each team: all right, or repaired now.

### 5. The trainer sees all day, Ansible does not

**Picture:** The same field. At “two times” the helper goes around again, and no shoe changes: three times “all right”. Then the picture is divided: at the left the trainer with open eyes and the sun; at the right the laptop with Ansible, dark. At “start” the laptop lights up and looks at the teams; between two starts it is dark, and one shoe opens there with nobody who sees it (red).

1. The instruction says how the shoes must be. It does not say what the helper must do.
2. So the trainer can give it two times. The second time, nobody has an open shoe.
3. One thing is different with Ansible. A trainer sees the teams all day.
4. Ansible looks only when you start it. Between two runs, it sees nothing.

### 6. What is Ansible?

**Picture:** Flat again. At the left the laptop of Grace with the name “Ansible”, at the right the three racks. At “control node” the laptop gets this name as a label. At “SSH” three lines go from the laptop to the racks, each with a small lock and the word SSH. At “small program” a small file goes along the first line to web1, runs there (a small gear) and an answer comes back. At “do not need” the word Ansible on the racks gets crossed out in grey, and the two words SSH and Python come with green ticks on each rack.

1. Ansible is a program, and Grace installs it on her laptop.
2. The computer that runs Ansible is called the control node. Here, it is this laptop.
3. Ansible reaches each server through SSH, the same safe login that Grace used on Monday.
4. It sends a small program to the server. The server runs it, and the answer comes back.
5. You do not install Ansible on the servers. A Linux server needs only SSH and Python.
6. So a server that you can log in to is almost ready for Ansible.

### 7. What is an inventory?

**Picture:** The editor with the file inventory.ini, four lines, large: “[web]”, “web1”, “web2”, “web3”. At “brackets” the first line gets a mark, at “three servers” the next three, and three lines go to the three racks. A frame with the name “web” comes around the racks at “group”. At “fourth” a line “web4” comes into the file for a moment, in grey, and a fourth rack in grey beside the others; then both go away.

1. Ansible must know its servers. The list of them is called the inventory.
2. It is a small text file. In brackets stands the name of a group: web.
3. Under it stand the three servers of the group.
4. From now on, the word web means all three servers, and the word all means the full file.
5. When a fourth server comes, Grace adds one line here, and each playbook knows it.
6. Without this list, a person must remember each server.

### 8. The first contact

**Picture:** The black terminal in the folder parcelpost. typed: ansible all -m ansible.builtin.ping. Three answers come as in the notes, in the order web1, web3, web2; the word “pong” is green. Beside it the laptop and the three racks: three questions go out at the same time, three answers come back. At “SSH … Python” two ticks on each rack. At “unreachable” a grey fourth card for one moment: “web4 | UNREACHABLE!”, red.

1. Can Ansible reach all three servers? Grace asks them with one command.
2. The word all means each server of the inventory, and ping is the question.
3. This ping does a login on each server, and starts Python there.
4. Each server answers with pong. So SSH works, and Python works.
5. The order can change, because Ansible asks the servers at the same time.
6. If a server is off, its answer is unreachable, and the other servers still answer.

### 9. One question to all servers

**Picture:** The terminal: ansible web -a 'ls /etc/parcelpost/bank-ca.crt'. The parts of the command get their names: “web: the group”, “-a: what to run”. Then the three answers: web1 and web2 with the path of the file, web3 with “No such file or directory” in red. Beside it the three racks: a paper bank-ca.crt lies in web1 and in web2, and an empty place with a red cross in web3. The third clipboard of the opening comes back small beside web3, with its red box.

1. Now Grace asks what nobody asked on Monday: does each server have the certificate?
2. She writes the group, web, and after it a normal Linux command: ls, with the path of the file.
3. This is an ad-hoc command: one question for many servers, and you do not save it.
4. Web one has the file, and web two has the file.
5. Web three answers: no such file or directory.
6. One question shows which server is the problem, and why.
7. But a question repairs nothing.

### 10. What is a module?

**Picture:** In the middle a small machine with the name “copy”. Around it, small and one after the other, two others: “service” and “apt”. Then two rows with the same machine. Upper row, web1: the machine holds the paper of the laptop beside the paper of the server, they are equal: “ok”, green, and nothing moves. Lower row, web3: the place is empty, the machine puts the paper there: “changed”, in yellow. At the end the two words large beside each other: ok, changed. At “Terraform” two cards: a folder with files, and a small program.

1. Grace can copy the file by hand again. But she wants a helper that looks first.
2. In Ansible, this helper is a module: a small program for one job.
3. Be careful with this word. In Terraform, a module was a folder with files. Here, it is a program.
4. The module copy looks after a file, service after a service, and apt after a package.
5. The module copy gets a file and its place on the server. Then it compares.
6. Is the same file there already? Then it changes nothing, and it reports: ok.
7. Is the file different, or not there? Then it copies the file, and it reports: changed.
8. Ok and changed are the two words that you read most in Ansible.

### 11. A step is not a state

**Picture:** Two columns with the same small file. Left “Step: add the line color=blue”: first run, one line; second run, two lines, the second one red. Right “State: the line color=blue is in the file”: first run, one line, “changed”; second run, still one line, “ok”, green. A counter “run 1”, “run 2” above both. At the end the sentence “copy the certificate” is crossed out, and “the certificate is there, with this content” comes in its place.

1. A step and a state sound almost the same. Grace tries the difference on web one.
2. A step says: add this line to the file. After two runs, the line is there two times.
3. A state says: this line is in the file. After two runs, the line is there one time.
4. The step does its work each time. The state is true already, so the second run does nothing.
5. On Monday, Grace had four steps in her head.
6. Now she writes a state: the certificate is there, with this content.

### 12. What is a playbook?

**Picture:** The editor with payments.yml. First the head: “- name: Payment servers”, “hosts: web”, “become: true”. Each line gets a mark at its words: “hosts” with the frame web around the three racks, “become” with a small key “root”. Then “tasks:” and the four names, one after the other, each beside a line of the clipboard: “The package is installed”, “The setting is correct”, “The certificate of the bank is there”, “The service runs”. The clipboard goes away, the file stays. At “Git” the sign of Git beside the file.

1. Where does Grace write her states? In a playbook: a file with instructions for a group.
2. Her file has the name payments dot yml. YAML is a text form with names and values.
3. The line hosts says for whom: the group web.
4. The line become gives Ansible the rights of root, because only root can write these files.
5. Under tasks stand the four lines of Monday, each one as a state.
6. The package is installed. The setting is correct. The certificate is there. The service runs.
7. Now the list is in a file and not in one head, and the team keeps it in Git.

### 13. What is a task?

**Picture:** The editor zooms into the third task of payments.yml, seven lines, large: “- name: The certificate of the bank is there”, “ansible.builtin.copy:”, “src: bank-ca.crt”, “dest: /etc/parcelpost/bank-ca.crt”, “mode: "0644"”, “notify: Restart payments”. Each line gets a mark and a short name at its word. At “source” the paper lies on the laptop, at “destination” it lies on the server. At “notify” a small bell beside the last line.

1. Look at one of the four. A task is one state: a name, a module and its values.
2. The name is for people. You read it again on the screen, in each run.
3. Then comes the module, copy.
4. S R C is the source: the certificate on the laptop.
5. Dest is the destination: the place of the file on the server.
6. Mode says who can read the file, and who can write it.
7. The last line, notify, rings a bell when this task changes something.

### 14. What is a handler?

**Picture:** At the left the payment service on web3 as an app with its name “payments”; it reads the paper one time, at its start (an eye that opens and closes). A new paper comes, and the service still has the old picture in its head. Then the lines “handlers:” and “- name: Restart payments” in the editor. A line goes from “notify” to the handler, with the bell. Two rows: “changed” → the bell rings → restart (a round arrow); “ok” → the bell is quiet, the handler sleeps.

1. Why does the new certificate need more than a copy?
2. The payment service reads this file only one time: when it starts. So it needs a restart.
3. But nobody wants a restart in each run, because a restart can break a payment.
4. A handler is a task that waits. It runs only after a task that changed something.
5. The certificate task has the line notify, with the name of the handler: restart payments.
6. If the file changed, the handler runs at the end, only on this server.
7. If the file is ok, the handler does nothing.

### 15. What is check mode?

**Picture:** The terminal. typed: ansible-playbook payments.yml --check --diff. The output is shortened as in the notes: the certificate task with “ok: [web1]”, “ok: [web2]”, the line “+-----BEGIN CERTIFICATE-----” in green, and “changed: [web3]” in yellow. Above it a sign “a plan”. At the right the rack web3 with a dotted outline of the paper: it is not there. At “still” an eye looks into web3: the place is empty.

1. A new playbook can also make a mistake, and it makes it on each server.
2. So Grace first runs it in check mode, with the option check.
3. In check mode, Ansible looks at each server and says what it wants to change.
4. The option diff also shows the lines that are different.
5. Web one and web two are ok. Web three gets the word changed, at the certificate.
6. But the file is still not on web three. Check mode changes nothing.
7. Now Grace knows the plan, and it is the plan that she wants.

### 16. The real run

**Picture:** The terminal. typed: ansible-playbook payments.yml. The output comes task by task, and old lines go up: the certificate task with ok, ok, changed; “RUNNING HANDLER [Restart payments]” with “changed: [web3]”; then “PLAY RECAP” with three lines. Beside it a table of three racks and four tasks that fills with green “ok”, and one yellow “changed” at web3 and certificate; under it the handler with a round arrow only at web3. The paper flies from the laptop to web3 at “certificate”. In the recap, changed=2 of web3 gets a mark.

1. Now she runs the same command without the two options. This is the real run.
2. First, Ansible collects facts: it asks each server for its system and its version.
3. Then the tasks run in the order of the file, each one on all three servers.
4. The package is ok, and the setting is ok.
5. The certificate is ok on two servers, and changed on web three.
6. At the end, the handler restarts the payment service, only on web three.
7. The recap has one line for each server. Web three has two changes: the file and the restart.
8. The other two servers have zero changes, and nobody touched their payment service.

### 17. The second run changes nothing

**Picture:** The terminal: ansible-playbook payments.yml again. Only the recap is large: three lines with changed=0, the zeros in green. The table of the last step again, now twelve times “ok”, and the handler sleeps. The word “idempotent” comes large at its place, with “the second run changes nothing” under it. At “lost connection” and “new server” two small pictures: a broken line that comes back, and a grey rack web4.

1. What happens when Grace starts the same playbook one more time?
2. Each task says ok, and changed is zero on all three servers.
3. Ansible looked at everything, and it found nothing to repair.
4. This has a name: idempotent. The first run repairs, and the second run changes nothing.
5. So she can start it again after a lost connection, or when a new server is on the list.
6. With twelve steps by hand, she must first find out where she stopped.

### 18. Somebody changes a server by hand

**Picture:** At the right the rack web2 with a second terminal, its prompt is ubuntu@web2. The file payments.conf stands there, and its line changes from “timeout_seconds = 5” to “timeout_seconds = 50” (red) at “fifty”. The three racks: web2 has another colour than the others, with the word “drift”. Then the terminal of Grace: ansible-playbook payments.yml --diff, with “-timeout_seconds = 50” in red, “+timeout_seconds = 5” in green, “changed: [web2]”. The rack web2 gets the colour of the others again.

1. Some days later, a colleague changes a setting directly on web two.
2. The time limit for the bank goes from five seconds to fifty, and nobody tells Grace.
3. Now web two is different from the other servers. This silent difference is called drift.
4. Grace runs her playbook again, with the option diff.
5. Web two is changed: the line with fifty goes out, and the line with five comes back.
6. Ansible did not see the change on the day it happened. It found it in the next run.
7. So Grace starts the playbook with a timer, each night.

### 19. Ansible does not clean up

**Picture:** The editor with payments.yml: the certificate task goes out (red lines with a minus). Then ansible-playbook payments.yml with three times ok, and the racks: the paper bank-ca.crt is still in all three. At “deletes” a red cross on the thought “the file goes too”. The task comes back into the file. Then the paper old-bank-ca.crt in grey in each rack. The editor gets a new task: “The old certificate is gone”, “ansible.builtin.file:”, “path: /etc/parcelpost/old-bank-ca.crt”, “state: absent”. At “gone” the grey papers go away.

1. What happens when you delete a task from the playbook? Grace tries it with the certificate.
2. She takes the task out and runs the playbook. The file is still on all three servers.
3. A person who deletes a task removes nothing from a server.
4. Ansible looks only at the things that the playbook names. So Grace puts the task back.
5. But the certificate of the old bank also lies on each server, and nobody needs it.
6. For this, she writes a state too: absent. It means that the file must not be there.
7. After the next run, the old file is gone from all three servers.

### 20. One run in one picture

**Picture:** One drawing that builds from the left to the right. Left: the laptop (control node) with three files under it: inventory.ini, payments.yml, bank-ca.crt. Middle: three SSH lines with a small machine (a module) on each. Right: the three racks in the frame “web”. The answers ok, ok, changed come back under the lines. At “handler” the bell and the round arrow at web3. At the last sentence the machines go away, and the racks stand alone.

1. This is one run of Ansible in one picture.
2. On the laptop are the inventory, the playbook, and the files that the servers must get.
3. Ansible reads the list, and opens an SSH connection to each server.
4. For each task, it sends a module. The module compares, and repairs only a difference.
5. The answer comes back: ok or changed. And a change calls the handler.
6. After the run, no part of Ansible stays active on the servers.

### 21. When do you need Ansible?

**Picture:** Four rows from top to bottom, each one with a question at the left and its answer at the right. “Servers that live for a long time” → the sign of Ansible, green. “No server yet” → the sign of Terraform, which makes a rack; then Ansible beside it, which puts files into it. “The app runs in containers” → a shipping container with the files in it, Ansible small and grey. “One server, new in minutes” → a small file start.sh, and Ansible crossed out in grey.

1. When do you need Ansible? Look at your servers.
2. You have some servers that live for a long time. Then Ansible keeps them all in one state.
3. You have no server yet. Then Terraform makes the server, and Ansible sets up what is in it.
4. Your app runs in containers. Then the files are in the image, and Ansible has less to do.
5. You have one server, and you can build it again in minutes. Then a start script is enough.

### 22. Dos and don’ts

**Picture:** Two columns: four things to do (green ticks), three things not to do (red crosses), each with its reason in a short line.

1. Some rules help you with each playbook.
2. Write states, because then you can start the playbook again after each failure.
3. Look with check and diff first, because one wrong line goes to all servers.
4. Use a module before the shell, because the shell does its step in each run.
5. Keep the playbook in Git, because then the team sees each change and its reason.
6. Do not change a server by hand, because the next run takes your change away.
7. Do not write a password into a playbook, because each person with the file can read it.
8. Do not only delete a task, because the thing itself stays on the server.

### 23. Nine payments, and your turn

**Picture:** The three clipboards of the opening, all twelve boxes with a green tick. Under them the row of nine payments: at “nine” all of them get green, one after the other, with web1, web2, web3 under them in turn. Laura with her phone: “Label paid”. Then two steps for the viewer: “1. Write two servers into an inventory” and “2. ansible all -i inventory.ini -a 'ls -l /path/of/a/file'”.

1. Back to Laura. She buys her next parcel label, and this payment goes to web three.
2. Label paid, at the first try.
3. Nine payments one after the other give nine labels, and no payment fails.
4. Write how each server must be. Ansible checks all of them, and changes only what differs.
5. Now write two of your own servers into an inventory, and ask them one question.
6. Does the same file exist on both, with the same size?
7. If the answers are different, you have found your first task.
