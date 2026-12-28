# Ansible roles: which value wins?: storyboard

**Claim:** Give each setting one home, because Ansible takes the strongest value and does not tell you about the others.

**The idea:** Grace changes the address of the mail server, Ansible says changed=0, and no customer gets an email. An office shows the reason one time, in steps 3 and 4: a new rule of the team leader loses against an old rule of the director, because the rank counts and not the date. After that, the story is only the work of Grace: the places where a value can live, their order of strength, a search for the name, a role with weak defaults and strong vars, the repair, and a password that Vault locks.

| Real thing | In the story |
|---|---|
| group_vars | The rule of the team leader |
| The vars of a role | The rule of the director |
| -e in the command | The owner, who is in the room now |
| The defaults of a role | The printed standard rules, the weakest |

## Where the comparison stops

1. In an office, a person asks when two rules do not agree. Ansible does not ask. Step 4 says this.
2. Parcelpost, Ingrid and the eighty euros are examples. The three servers are containers of Ubuntu 24.04 on one computer (labs/parcelpost/emails), and the new mail server is a small practice program that keeps the emails in its memory.
3. Each terminal line comes from a real run (redo/brief/runs/d37). Some outputs are shorter on the screen: the notes of the lesson say which lines are left out.
4. The documentation has 22 levels of strength. The film shows six. The page has a longer table and a link to the full list.
5. The passwords are invented practice texts. ansible-core 2.22 hides values from Vault on the screen, and 2.21 does not. Real emails need an encrypted connection to the mail server; the practice has none.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Nobody gets an email |  | 39 s |
| 2 | Changed, and nothing changed |  | 44 s |
| 3 | Two rules in one office |  | 40 s |
| 4 | The rank counts, not the date |  | 28 s |
| 5 | What is a variable? |  | 29 s |
| 6 | What is a template? |  | 32 s |
| 7 | What is a fact? |  | 27 s |
| 8 | Where can a value live? |  | 37 s |
| 9 | What is precedence? |  | 36 s |
| 10 | The command that looks good |  | 33 s |
| 11 | Search for the name |  | 33 s |
| 12 | What is a role? |  | 46 s |
| 13 | Defaults are weak, vars are strong |  | 34 s |
| 14 | One home for the value |  | 31 s |
| 15 | Look before the run |  | 30 s |
| 16 | The emails go out |  | 28 s |
| 17 | What is Vault? |  | 43 s |
| 18 | The run opens the lock |  | 30 s |
| 19 | What is a lint? |  | 42 s |
| 20 | When do you need a role? |  | 26 s |
| 21 | Dos and don’ts |  | 44 s |
| 22 | The email comes, and your turn |  | 30 s |

Total: about 12:41.

### 1. Nobody gets an email

**Picture:** Ingrid at the counter of the post office (cu11-post), the next parcel under her arm, with a large phone. The phone shows her mail app: “Inbox”, no new email, and above it the line “Coat returned: 80 euros, waiting”. Signs: Expected “Email with number” (green, at “tracking number”), Wrong “No email” (red, at “no email comes”). Behind the scene, at “Grace”: a door, straight and large, with the title “mail_host”. On it first a note “mail-old”. At “new mail server” Grace sticks the note “mail-new” on the door, in blue, but it slides under the first note, and only its edge can be seen. At “second place” the top note “mail-old” gets red. At “wins” a small red cross and the words “everybody reads this one”. At the title: the top note is gone, its place is empty (a thin dashed outline), and one single note “mail-new” hangs there in green.

1. The setup tool says that all is well, but since Tuesday no customer gets an email.
2. Ingrid sent a coat back, and the shop pays her eighty euros only with the tracking number.
3. This number comes by email, and no email comes.
4. On Tuesday, Grace wrote the address of the new mail server into the settings.
5. But the old address also stands in a second place, and there it wins.
6. The tool, Ansible, takes the strongest value and does not tell you about the other one.
7. In this video, you see which value wins, what a role is, and how a password stays secret in Git.

### 2. Changed, and nothing changed

**Picture:** Grace at her desk with a laptop. At the right three racks: web1, web2, web3, and behind them two mail servers. At “switched off” the server mail-old gets dark and grey, and mail-new gets a green light. Then the editor with group_vars/web.yml: the line “mail_host: mail-old.parcelpost.example” goes out and “mail_host: mail-new.parcelpost.example” comes in, at “mail new”. Then the terminal in the folder emails: ansible-playbook site.yml (it comes at once), and only its recap: three lines with changed=0. At “changed zero” the three zeros get a mark. At the last sentence one envelope lies in each rack, in a small queue; an envelope flies in the direction of the dark mail-old and comes back, two times.

1. Grace is an engineer at the parcel company Parcelpost.
2. Three servers take the parcels: web one, web two and web three. Each one also sends the emails.
3. On Tuesday, a new mail server came, and the old one was switched off.
4. So Grace opened the settings of Ansible and changed one line: mail host is now mail new.
5. Then she ran the playbook, the file that says how each server must be.
6. The recap says: changed zero, on all three servers, and no error.
7. She changed a value, and no server changed. This is the first sign, and she did not see it.
8. The emails wait in a queue on each server. The app tries again and again, and tells nobody.

### 3. Two rules in one office

**Picture:** Soft 3D: an office with a wall for papers. At “director” an older person in a suit, at “team leader” a younger person beside a desk with letters. At “last year” the director hangs a paper high on the wall: “Letters: old post company”. At “today” the team leader hangs a paper lower: “Letters: new post company”. At “closes” the sign of the old post company gets dark. At “newer” the lower paper gets a small sign “today”. At “still” a hand takes a letter from the desk, and it goes out through the door with the sign “old post company” (red). At “closed door” some letters lie in front of this dark office.

1. Think of an office with a director and a team leader.
2. Last year, the director made a rule: all letters go out with the old post company.
3. Today, the team leader writes a new rule: all letters go out with the new post company.
4. The team leader has a good reason: the old company closes its office today.
5. Both papers hang on the same wall, and the paper of the team leader is newer.
6. But the letters still go to the old company, because the rule of the director is stronger.
7. So the letters lie in front of a closed door, and nobody in the office knows it.

### 4. The rank counts, not the date

**Picture:** The same office. At “rank” a ladder of three steps stands beside the wall, the paper of the team leader on the lower step, the paper of the director above it. At “standard rules” a printed booklet “Standard rules” lies on the floor under both. At “owner” a third person comes in through the door and stands above all papers, with a speech mark. At “asks” the picture is divided: at the left a person holds both papers and asks, with a question mark; at the right the laptop with Ansible takes the upper paper and goes on, with no question mark.

1. In this office, the rank counts, and not the date. The director stands above the team leader.
2. Under the two papers lie the printed standard rules. They count only when nobody wrote a rule.
3. And when the owner comes into the room and says something, this beats all papers.
4. One thing is different with Ansible. A person asks when two rules do not agree.
5. Ansible does not ask. It takes the stronger rule and goes on.

### 5. What is a variable?

**Picture:** Flat again. The line “mail_host: mail-new.parcelpost.example” stands large in the middle. At “name” the part “mail_host” gets a mark in blue, at “value” the address gets one. Then below it the instruction side: a card “The settings are correct” with only the word mail_host in it, and a thin line from there to the value. At “new value” the value changes one time, and the card follows. At “without” three file cards appear with the address typed in each one: two say mail-new, the third one says mail-old, in red.

1. Back to Grace. Her servers need an address, a port and a password for the emails.
2. A variable is a name for such a value. Mail host is the name, and the address is the value.
3. One line in a file is enough: the name, a colon, and the value.
4. The instructions use only the name. So a new value needs a change in one place only.
5. Without variables, the same address stands in many files, and somebody forgets one.

### 6. What is a template?

**Picture:** At the left the file mail.env.j2, five lines, large: “MAIL_HOST={{ mail_host }}”, “MAIL_PASSWORD={{ mail_password }}”, “MAIL_PORT={{ mail_port }}”, “MAIL_TIMEOUT={{ mail_timeout }}”, “MAIL_SENDER={{ ansible_facts['hostname'] }}”. At “curly brackets” the brackets of the first field get a mark. At “puts the values” the fields fill one after the other, and the finished file mail.env moves to the rack web1: port 25, time limit 5, sender web1; the password is only dots. At “web three” a second finished file at the rack web3, equal, only “MAIL_TIMEOUT=20” has a mark. Do not show the address as a problem yet: the first line may stand there as “mail-old...” in grey.

1. The mail service reads its settings from a file on each server: mail dot env.
2. Grace does not write this file three times. She writes one template.
3. A template is a file with empty fields. A field has curly brackets, with a name between them.
4. For each server, Ansible puts the values into the fields, and writes the finished file there.
5. Web one gets a time limit of five seconds.
6. Web three tests a longer one, so its file says twenty. Same template, different value.

### 7. What is a fact?

**Picture:** The last line of the template, large: “MAIL_SENDER={{ ansible_facts['hostname'] }}”. At “asked” a question goes from the laptop to the rack web1, and the answer “web1” comes back. At “facts” a small card at the rack grows with four rows: name web1, system Ubuntu 24.04, memory, addresses (the last two with dots only). At “web two” the same line stands three times under the three racks: web1, web2, web3.

1. The last line of the file is the name of the server. Who knows this name?
2. Grace did not write it down. Ansible asked the server.
3. At the start of each run, it collects facts: the name, the system, the memory, the addresses.
4. A fact is a value that comes from the server itself.
5. The template can use a fact like each other value. So each server gets its own name.

### 8. Where can a value live?

**Picture:** The tree of the folder emails, large, as the big picture for the next steps: group_vars/web.yml, host_vars/web3.yml, site.yml, roles/mail/ (still closed). At “group vars” the first file opens beside it: “mail_host: mail-new...”, and a frame “web” comes around the three racks. At “host vars” the second file opens: “mail_timeout: 20”, and a line goes only to web3. At “role” the closed folder roles/mail lights up for a moment. At “command” a small terminal line “-e mail_host=...”. At “two of them” the name mail_host stands on two places at the same time, with a question mark.

1. Where do the other values come from? They can live in several places.
2. The folder group vars has one file for each group. The file web is for all web servers.
3. The folder host vars has one file for one server. Here stands the longer time limit of web three.
4. A role has values too. A role is a folder for one job, and it comes in a moment.
5. And you can give a value directly in the command, with the option dash E.
6. Each place is useful. The problem starts when one name gets a value in two of them.

### 9. What is precedence?

**Picture:** A tower of six flat steps that grows from the bottom to the top, one step at its word: “role defaults”, “group_vars”, “host_vars”, “vars in the playbook”, “role vars”, “-e in the command”. An arrow at the side: “weakest” below, “strongest” above. At “web three” two values light up on two steps: mail_timeout 5 on role defaults (grey) and 20 on host_vars (green), and an eye at the top looks down and stops at the 20. At “highest” the same eye with mail_host: it stops at the first note that it meets; the lower note gets grey, with no sound and no sign.

1. Precedence is the order of strength. The documentation has twenty-two levels, and you need six.
2. At the bottom are the defaults of a role, the weakest place.
3. Above them comes the group, and above the group the single server.
4. So web three gets twenty seconds: its own value beats the default of five.
5. Then come the variables in the playbook, and above them the vars of a role.
6. At the top is the option dash E. It beats all others.
7. Ansible takes the highest value that it finds, and it says nothing about the others.

### 10. The command that looks good

**Picture:** The terminal in the folder emails. First: ansible web -a 'grep MAIL_HOST /etc/parcelpost/mail.env', and three answers with “MAIL_HOST=mail-old.parcelpost.example”, the word mail-old in red. Then the old lines go away, and the second command comes: ansible web -m ansible.builtin.debug -a var=mail_host, with “"mail_host": "mail-new.parcelpost.example"” three times, in green. At “trap” an orange sign. At “does not read” the tower of the last step comes small at the right: the steps group_vars and host_vars are lit, the step role vars is dark, with a crossed-out eye. At “stronger” a red note mail-old lights up on this dark step.

1. Now Grace looks for her fault. First, she asks each server for the line in its file.
2. All three answer: mail old. So the old address is still there.
3. Then she asks Ansible for the value of mail host, with the module debug.
4. The answer is mail new, three times. This looks good, and it is a trap.
5. This command reads the values of the group and of the server. It does not read the role.
6. But the playbook uses the role, and there a stronger value waits.

### 11. Search for the name

**Picture:** The terminal. typed: grep -rn mail_host . Three lines come: the lines of the notes, in the order of the notes. At “r and n” the options get their names. At “template” the line of the template gets a grey tick “uses it”. At “mail new” the line of group_vars gets a mark in blue, at “mail old” the line of vars gets red. At the end the door of the opening, small: the lower note has the name group_vars, the top note has the name “vars of the role”.

1. A value that you cannot see needs a search. Grace looks for the name in all files.
2. Grep is the search command. The options R and N mean: all folders, with the line numbers.
3. Three lines come. The template only uses the name, so this line is right.
4. The file of the group gives the name a value: mail new.
5. And in the role, the file main in the folder vars gives it a value too: mail old.
6. One name has two values. This is the second place.

### 12. What is a role?

**Picture:** The folder roles/mail opens in the tree, large. One folder after the other lights up at its word, with its content beside it: tasks (“The mail settings are correct”, “The mail service runs”), templates (mail.env.j2), handlers (“Restart the mail service”), defaults and vars (two small lists of values, vars has the red line mail_host). At “short” the file site.yml with five lines: “hosts: web”, “roles:”, “- mail” get marks. At “other team” the folder is copied to a second laptop with its own group_vars. At “without” three long playbooks with the same block of tasks, in grey. At “cloud” a grey card below: in the cloud, a name with rights.

1. What is this folder? A role is a folder for one job. This one looks after the emails.
2. Be careful with this word. In the cloud, a role is a name with rights. Here, it is a folder.
3. Its tasks say what must be true: the settings are correct, and the mail service runs.
4. Its templates folder has the file with the empty fields.
5. Its handler starts the mail service again, but only after a change.
6. And two of its folders have values: defaults and vars.
7. So the playbook gets short: the group web, and the name of the role.
8. Another team can take the same folder, and give it other values.
9. Without a role, each playbook has its own copy of these tasks.

### 13. Defaults are weak, vars are strong

**Picture:** The tower again, large, with all six steps. At the left the file roles/mail/defaults/main.yml (“mail_port: 25”, “mail_timeout: 5”) with a line to the lowest step. At the right roles/mail/vars/main.yml (“mail_service: mailer”, “mail_host: mail-old.parcelpost.example”) with a line to the second step from the top. Between the two lines stand group_vars and host_vars. At “another port” a value on group_vars covers the 25. At “name of its service” the line mail_service gets a green tick. At “somebody” the line mail_host gets red. At “both places” the notes group_vars and role vars both say mail-old, in grey; then the lower one changes to mail-new, and the top one stays.

1. Why does a role have two folders for values? They have different jobs.
2. Defaults has the normal values, for example port twenty-five.
3. Each other place is stronger, so a group can take another port.
4. Vars has the values that belong to the role itself, for example the name of its service.
5. They beat the group and the single server, so nobody changes them there.
6. But an address changes. Somebody wrote it into vars, one of the strongest places.
7. While both places said mail old, nobody saw a problem.

### 14. One home for the value

**Picture:** The editor with roles/mail/vars/main.yml: the line “mail_host: mail-old.parcelpost.example” goes out (red, with a minus). On the tower the top note falls off, and mail-new on group_vars is free and green. At “normal value” the file defaults/main.yml: mail_port: 25 with a tick; below it an empty dashed line for mail_host, and it stays empty at “none”. At “undefined” a red line of a terminal: “'mail_host' is undefined” (the real text). At “loud” beside it, in grey, the silent recap with changed=0. At “searches again” the two lines of grep: group_vars/web.yml:2 (gives) and templates/mail.env.j2:1 (uses).

1. Grace deletes the line in vars. Now mail host has one home: the file of the group.
2. Does the role need a normal value too? The port has one, because it is almost always right.
3. An address has no normal value, so she writes none.
4. If somebody forgets the address, the run stops with an error: mail host is undefined.
5. A loud error is better than a silent old value.
6. She searches again. One line gives the value, and one line uses it.

### 15. Look before the run

**Picture:** The terminal. typed: ansible-playbook site.yml --check --diff. The output for web1, shortened as in the notes: “-MAIL_HOST=mail-old.parcelpost.example” in red, “+MAIL_HOST=mail-new.parcelpost.example” in green, “ MAIL_PASSWORD=practice-mail-one”, “ MAIL_PORT=25”, “ MAIL_TIMEOUT=5”, “changed: [web1]”. At “each of the three” the lines “changed: [web2]” and “changed: [web3]”. At “password” the line with the password gets an orange mark, and everything else gets pale.

1. Before a server changes, she asks for the plan, with the options check and diff.
2. The line with a minus says mail old, and the line with a plus says mail new.
3. The same two lines come for each of the three servers.
4. On Tuesday, this plan was empty. Now the new value is really in it.
5. But look at the next line. The password of the mail server stands there, in open text.
6. First the emails, then the password.

### 16. The emails go out

**Picture:** The terminal: ansible-playbook site.yml, shortened: “TASK [mail : The mail settings are correct] ***” with three times changed, “RUNNING HANDLER [mail : Restart the mail service] ***” with three times changed, and the recap with changed=2 for all. At the right the three racks with an envelope in each queue, and the server mail-new with a green light. At “queues” the three envelopes fly to mail-new. Then the command ./inbox.sh with three lines: ingrid ... PP-4821, oscar ... PP-4822, lena ... PP-4823. At “Ingrid” her line gets a mark.

1. Now the real run. The settings change on all three servers.
2. The handler starts the mail service again, because it reads its file only at the start.
3. So each server has two changes: the file and the restart.
4. Some seconds later, the queues are empty.
5. The new mail server has three emails: for Ingrid, for Oscar and for Lena.
6. Nobody wrote them a second time. They waited on the servers since Tuesday.

### 17. What is Vault?

**Picture:** The file group_vars/web.yml with the line “mail_password: practice-mail-one” in orange, beside it the sign of Git. At “each person” three people look at the repository, and the word can be read. At “old versions” a row of three commits, the password in each one. At “new password” the text changes to dots. Then the terminal. typed: ansible-vault encrypt_string --prompt. Its questions: “Variable name (enter for no name): mail_password”, “String to encrypt (hidden):” (nothing more is seen), “Encryption successful”, “mail_password: !vault |”, “$ANSIBLE_VAULT;1.1;AES256”, and two lines of numbers. At “puts the result” this block moves into the editor in the place of the open line, with a closed lock. At “still there” the name mail_password gets a mark.

1. The password stands in the file of the group, and this file is in Git.
2. Each person who can read the repository can read it. And Git keeps the old versions too.
3. So Grace first gets a new password for the mail server. Then she locks it with Ansible Vault.
4. Vault turns a value into a text that nobody can read without the password of the Vault.
5. The command asks for the name of the variable and for the secret. The secret is not on the screen.
6. She puts the result in the place of the open password. This text can go into Git.
7. The name of the variable is still there, so a search still finds it.

### 18. The run opens the lock

**Picture:** At the left the laptop with a small key, the file .vault_pass; beside it the sign of Git with the file crossed out (“in .gitignore”). At “run” the locked block of group_vars goes through the key, and the open value lands in mail.env on the rack web1. Then two lines of a diff: “-MAIL_PASSWORD=practice-mail-one” in red, “+MAIL_PASSWORD=$REDACTED$”. At “diff false” the task in the editor gets the line “diff: false”, and the terminal with ansible-playbook site.yml --diff shows only three times “changed” at this task. At the last sentence: the file in Git with a closed lock, the file on the server with an open one.

1. The password of the Vault is in a file on her laptop, and Git ignores this file.
2. In the run, Ansible opens the locked value and writes it into the file on the server.
3. This version of Ansible hides the new password on the screen, but not the old one.
4. So the task gets one more line: diff false. Now the screen shows only the word changed.
5. Vault protects the value in Git. On the server, the password stands in open text.

### 19. What is a lint?

**Picture:** The rack web1 with the open file mail.env, and two users beside it who look at it. Then a card “lint”: a magnifying glass goes over the files of the folder, and no server is in the picture. The terminal: ansible-lint, with the two lines “risky-file-permissions: File permissions unset or incorrect.” and “roles/mail/tasks/main.yml:1”. At “mode” the task in the editor gets the line “mode: "0600"”; on the rack a lock comes on the file, and only root can look into it. At “pipeline” a pull request with a green tick at “ansible-lint”. At the last sentence the door with the two notes: the magnifying glass passes it and says nothing.

1. Who can read this file on the server? Grace did not think about it, but a program does.
2. A lint is a program that reads your files and looks for known mistakes. It needs no server.
3. She starts Ansible lint, and it finds one problem: no file permissions.
4. Her task does not say who can read the file. So each user of the server can read the password.
5. She adds the mode zero six zero zero. After the next run, only root can read the file.
6. From now on, the pipeline runs this check for each pull request.
7. But the lint did not find the two values. For them, you need the search and the plan.

### 20. When do you need a role?

**Picture:** Four rows from top to bottom, each one with a question at the left and its answer at the right. “One playbook, three values” → the file site.yml with a short block vars, green. “Some servers need other values” → the folders group_vars and host_vars. “Two playbooks, the same job” → the folder roles/mail. “A secret value” → a line with a lock, Vault; beside it, small, a server with the name “secret store”.

1. When do you need all this? Look at your values.
2. You have one playbook with three values. Then write them into the playbook, and make no role.
3. Some servers need other values. Then use group vars and host vars.
4. Two playbooks do the same job. Then put this job into a role.
5. One value is secret. Then lock it before it goes into Git, or use a store for secrets.

### 21. Dos and don’ts

**Picture:** Two columns: four things to do (green ticks), three things not to do (red crosses), each with its reason in a short line.

1. Some rules keep your values clear.
2. Give each value one home, because Ansible does not tell you about a second one.
3. Write normal values into defaults, because each other place can replace them.
4. Search for the name before you change a value, because a stronger place can have it too.
5. Look at the plan after each change, because an empty plan means that your value lost.
6. Do not write a value that changes into the vars of a role, because the group cannot replace it.
7. Do not repair a value only with dash E, because the next run without it brings the old one back.
8. Do not put an open password into Git, because it stays there when you delete it.

### 22. The email comes, and your turn

**Picture:** The door of the opening with one single green note: mail-new. Ingrid at the counter with her phone: a new email “Your tracking number is PP-4821”, and at “pays” the line “80 euros paid” in green. At “strongest” the tower, small, with one note on it. Then two steps for the viewer: “1. Pick one important variable” and “2. grep -rn its_name .”.

1. Back to Ingrid. On her phone is the email with the tracking number.
2. The shop gets the number and pays her eighty euros.
3. Ansible takes the strongest value and says nothing about the others. So give each value one home.
4. Now open your own Ansible folder, and pick one important variable.
5. Search for its name with grep, and count the places where it gets a value.
6. If you find two places, find out which one wins before you change anything.
