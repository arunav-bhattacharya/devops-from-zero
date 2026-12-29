# Secrets, access and policies: storyboard

**Claim:** A deleted password still works. Change it, give each person few rights, and let the cluster refuse what breaks your rules.

**The idea:** A plant shop deleted its password from the code one year ago, and a stranger still signs in with it. A lost house key shows the idea one time, in steps 7 and 8: to take the key off a list does not help, only a new lock does. After that, the story is only the work of Daniel: he finds the password in the history, ends it, gives the new one to the shop, looks who can read it, sees a helper go around the role with a Pod, and closes this way with a policy, and the way over the disk with a ready rule.

| Real thing | In the story |
|---|---|
| The old password | The lost key |
| Delete it from the code | Take the key off the list |
| Rotate | Put in a new lock |
| RBAC | Each person gets few keys |
| Admission control and a policy | A look into each bag at the front door |

## Where the comparison stops

1. A lost key is one key. A leaked password has as many copies as people want. Step 8 says it.
2. Greenleaf, Oskar, the helper, the twenty-six orders and the time in the log are inventions. The story does not say who used the old password, because the log cannot show it.
3. All lines in the terminal come from runs (redo/brief/runs/d64). The passwords are inventions that a script makes new at each start, so another run has another number. The film shows only the first letters of the random ones.
4. In the lab, Daniel plays the helper with the option --as=helper. A real helper signs in with an own name, and the cluster gives the same answers.
5. The scripts sign-in.sh, set-password.sh and admin.sh belong to the lab. They call psql, the normal program for this database.
6. The secret store in step 14 comes from the documentation. The lab does not start one.
7. The policy stops one way: a Pod that a person starts and that uses a Secret. Pod Security stops a second one: a Pod that reads the disk of its server. In the lab, one server has the store of the cluster and all Pods. In a large cluster, the store is on servers of its own, but each server has the passwords of its own Pods. Step 27 names what stays open, and the page tests each case.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Deleted, and still in use |  | 42 s |
| 2 | A list that opens with a password |  | 40 s |
| 3 | The password was correct |  | 37 s |
| 4 | Git does not forget |  | 37 s |
| 5 | He searches all versions |  | 31 s |
| 6 | Each copy has it too |  | 34 s |
| 7 | A lost house key | House | 33 s |
| 8 | The key and the password | House | 31 s |
| 9 | The old one ends, a new one starts |  | 37 s |
| 10 | Who is inside stays inside |  | 29 s |
| 11 | The proof |  | 29 s |
| 12 | The shop has no prices |  | 34 s |
| 13 | The shop gets the new password |  | 32 s |
| 14 | Ten passwords, five laptops |  | 32 s |
| 15 | Who can open the box? |  | 36 s |
| 16 | A role needs a name on it |  | 37 s |
| 17 | A program has a name too |  | 35 s |
| 18 | A helper with a small role |  | 30 s |
| 19 | The way around the role |  | 36 s |
| 20 | Who starts Pods, reads Secrets |  | 35 s |
| 21 | The last look into the bag |  | 36 s |
| 22 | A rule that a machine can read |  | 35 s |
| 23 | Where, who, and what |  | 24 s |
| 24 | First, a report |  | 30 s |
| 25 | Then the rule refuses |  | 30 s |
| 26 | One more way: the disk |  | 51 s |
| 27 | Three questions in one picture |  | 36 s |
| 28 | When is less enough? |  | 34 s |
| 29 | Dos and don’ts |  | 32 s |
| 30 | The old password opens nothing |  | 31 s |

Total: about 17:05.

### 1. Deleted, and still in use

**Picture:** Oskar in his greenhouse, between the pots, with a phone in his hand. Beside him the phone, large: the page of the web shop Greenleaf with four rows: olive tree 1 euro, lemon tree 1 euro, lavender 1 euro, rosemary 1 euro. The first row is there from the first word. The other three come at "All" in sentence 2, and a small line "26 orders" at "twenty-six". The sign "Expected: Password deleted" (green, tick) at "deleted" in sentence 4, the sign "Wrong: Password still works" (red, cross) at "opened" in sentence 6. At "history" in sentence 5 the panel comes: a note pad, straight, from the front. Its first sheet is torn off and lies away. On the next sheet a pencil makes the pressed letters visible: olive-pot-7703. The letters turn red at "password" in sentence 5. At the title the same pad: a line goes through the letters, with the word "ended", and beside it stands a green key with the word "new".

1. Among his plants, Oskar looks at his web shop. An olive tree costs one euro.
2. All prices are wrong, and twenty-six people already ordered.
3. Somebody signed in with the password of the shop, and changed the prices.
4. The team deleted this password from its code one year ago, so everybody felt safe.
5. But the code has a history, and the old password is still in it.
6. Nobody changed the password itself. So it still opened the database.
7. A secret needs three things: you can end it, few people can read it, and a rule protects it.
8. In this video, you end a leaked password, see who can read a secret, and let a rule help.

### 2. A list that opens with a password

**Picture:** In sentence 1 Daniel at his desk with a laptop; beside him a small list with four plants and their prices: olive tree 89, lemon tree 64, lavender 6, rosemary 4. In sentence 2 three programs come around the list: the shop, the labels, the stock. In sentence 3 the list goes into a cylinder, and it gets the name database. In sentence 4 a question goes in: olive tree?, and the answer comes back: 89. In sentence 5 an order goes in: olive tree = 1, and the number in the list changes, red; then it goes back to 89 (note: what if). In sentence 6 a door comes before the cylinder with two fields: name, password, and the words sign in. In sentence 7 the shop stands at the door with name: shop and six dots.

1. Daniel looks after the web shop of Greenleaf. The shop has a list: four plants with their prices.
2. More than one program needs this list, so it does not lie in a file of the shop.
3. It is in a database: a program that keeps lists and answers questions about them.
4. A small question goes in: what does the olive tree cost? Eighty-nine, says the database.
5. But an order can also change a number. So the database cannot let everybody in.
6. That is why the database first asks for a name and a password. This is the sign-in.
7. The shop has one name there, shop, and one password.

### 3. The password was correct

**Picture:** In sentence 1 the log of the database as a page, line under line. In sentence 2 the time 02:14 (note: Example), and the line: connection authorized: user=shop database=shop. In sentence 3 a green tick stands beside the line, and an alarm bell stays grey. In sentence 4 four small signs point at the same name shop: the web shop, Daniel, a helper, a stranger. In sentence 5 a page of code comes; in sentence 6 one line in it goes away, with the note "one year ago". In sentence 7 the two words deleted and ended stand beside each other, with a "not equal" sign.

1. The database writes a line for each sign-in into its log. Daniel opens this file.
2. In the night, somebody signed in with the name shop.
3. The password was correct. So for the database all was well, and no alarm came.
4. The shop and all its helpers use this one name, so the log cannot say who it was.
5. Where does a stranger get the password? Daniel thinks of the code of the shop.
6. It stood there one time, in one line. A colleague deleted this line one year ago.
7. But a deleted password is not an ended password.

### 4. Git does not forget

**Picture:** The terminal, folder shop-code, branch main. In sentence 1: git grep -n DB_PASSWORD settings.py with settings.py:5:DB_PASSWORD = os.environ["DB_PASSWORD"]. In sentence 2 the part os.environ is marked, green, and an arrow comes to it from outside of the file. In sentence 3 a page of code with one line; the line goes, and a second page without it comes beside the first one. In sentence 4 both pages stay, one behind the other, and become commits in a row. In sentence 5 the row gets four commits with their dates, and the name history. In sentence 6 a question mark moves from the last commit to the first one.

1. First, he searches the code of today for the line with the password. The line is there.
2. But it has no password in it. The program gets the value from outside, when it starts.
3. Now think of a small change. You delete one line, and you save the change in Git.
4. Git does not write over the old page. It keeps the old one, and puts the new one beside it.
5. It must, because one day you want the old version back. All these versions are the history.
6. So the line can be gone today, and still be in an old version.

### 5. He searches all versions

**Picture:** The terminal, folder shop-code, branch main, with the row of four commits above it. In sentence 1 a hand opens one commit after the other, and it is slow. In sentence 2, typed: git log -p --oneline -S'DB_PASSWORD' settings.py; the part -S is marked. In sentence 3 the part -p is marked. In sentence 4 the two commits "First version of the shop" and "Remove the password from the code" light up in the row, and the other two stay grey. In sentence 5 the two lines of the change: -DB_PASSWORD = "olive-pot-7703" (red) and +DB_PASSWORD = os.environ["DB_PASSWORD"]. In sentence 6 the word olive-pot-7703, large, red.

1. Daniel does not open each old version by hand. Git can search them all.
2. With git log and capital S, he finds each change that adds or removes one word.
3. The letter p also shows the changed lines.
4. Two changes come back. The old one brought the password in, and the new one took it out.
5. In the lines, minus means: this was removed. Plus means: this is new.
6. And there it stands, for each reader: olive pot, seven seven zero three.

### 6. Each copy has it too

**Picture:** The repository in the middle, as a row of four commits with one small red dot in the first one. In sentence 1 three laptops come around it, each with the same row of commits. In sentence 2 the red dot lights up in each of them. In sentence 3 one laptop moves away from the group, with the name "helper, last year". In sentence 4 the row in the middle is written again: its dot goes away, green. In sentence 5 the dots on the three laptops stay red. In sentence 6 the password goes from the laptop to a grey person with no face, and a question mark stands there. In sentence 7 the word "secret" gets a line through it.

1. Each person who works on the code has a full copy of it on a laptop.
2. The history comes with each copy, and so does the old password.
3. A helper from last year still has such a copy.
4. Daniel can write his own history again, with no password in it.
5. But this does not change the copies on the other computers.
6. Nobody can say today how many copies exist, and who read them.
7. So a password that was in Git one time is not a secret any more.

### 7. A lost house key

**Picture:** Soft 3D. A house with a front door, and a person in front of it. In sentence 1 a key falls out of the pocket in a street. In sentence 2 a paper list of four keys at the kitchen table, and one line gets a stroke. In sentence 3 a grey person finds the key, and the front door opens with it, red. In sentence 4 a locksmith puts a new lock into the door, green, and the old key does not turn. In sentence 5 a gardener gets one small key for the garden gate, and not the key of the house. In sentence 6 a larger house with a doorman, who looks into a bag at the front door.

1. Think of the key of your house. You lose it, somewhere in the town.
2. You have a list of all your keys, and you take this key off the list.
3. Does it help? No. A person who finds the key can still open the door.
4. Only a new lock helps. Then the old key opens nothing.
5. And you give away fewer keys. The gardener gets the key of the garden, and not of the house.
6. In a large house, a doorman also looks into each bag at the front door.

### 8. The key and the password

**Picture:** The same house. In sentence 1 the lost key gets the name old password. In sentence 2 the paper list gets the name "delete it from the code". In sentence 3 the new lock gets the name "a new password". In sentence 4 the small key of the gardener gets the name role. In sentence 5 the doorman gets the name rule. In sentence 6 the lost key gets many copies beside it, more and more. In sentence 7 the 3D scene goes, and the terminal of Daniel comes.

1. The lost key is the old password.
2. To delete it from the code is only to take it off the list.
3. The new lock is a new password at the database.
4. Few keys for each person are roles. Daniel makes them later, for his helpers.
5. The look into the bag is a rule that reads each order.
6. One thing is different. A lost key is one key, but a password can have a thousand copies.
7. So Daniel begins with the lock.

### 9. The old one ends, a new one starts

**Picture:** In sentence 1 the database with its door; a list beside it has one line: shop, the old password. In sentence 2 this line gets a new password, and the old one goes away; the old password at the door gets a red cross. In sentence 3 the two passwords on one line of time: the old one ends, and at the same place the new one starts; the name rotate. In sentence 4 a row of words that a program tries at a door, very fast, and olive-pot is one of them; then a long row of random signs. In sentence 5 the terminal, folder access: echo "DB_PASSWORD=$(openssl rand -hex 12)" > ~/keys/shop-db.env. In sentence 6 the folder ~/keys stands outside of the folder that has the sign of Git. In sentence 7, typed: ./set-password.sh ~/keys/shop-db.env.

1. The database has its own list: this name, this password. Only this list opens the door.
2. So Daniel must change the password there. Then all copies of the old one are worth nothing.
3. To end an old password and start a new one is to rotate it.
4. The new one must not be a word, because a program can try all words very fast.
5. The program openssl makes a random one, with twenty-four characters.
6. It goes into a file outside of the project folder, so it never goes into Git.
7. Then a small script gives it to the database.

### 10. Who is inside stays inside

**Picture:** The database with its door. In sentence 1 a grey person stands inside of the door already, with an open line to the list. In sentence 2 the password at the door changes from old to new; the person inside stays. In sentence 3 the person inside sends one more question and gets an answer, red. In sentence 4 the time from the sign-in to the end is a bar with the name session. In sentence 5 the line is cut, green, and the person stands outside. In sentence 6 the answer of the script in the terminal: 0 open sessions ended / The user shop has a new password.

1. But what if the stranger is already inside, at this moment?
2. The database asks for the password only at the door. It does not ask again.
3. So a person who is inside can go on, and send the next order.
4. The time from the sign-in to the end is a session.
5. That is why the script also ends each open session of the name shop.
6. Its answer says how many there were. This time, nobody was inside.

### 11. The proof

**Picture:** The terminal, folder access. In sentence 2: ./sign-in.sh ~/keys/shop-db-old.env. In sentence 3 the answer FATAL:  password authentication failed for user "shop"; here the red text is good, so a green tick comes beside it. In sentence 4 the terminal gets clear: ./sign-in.sh ~/keys/shop-db.env, with the four plants, each with 1. In sentence 5: ./admin.sh < prices.sql, and the four numbers change to 89, 64, 6 and 4, green. In sentence 6 the row of commits from step 3, small, with the old password in it; a line goes through it, with the word ended.

1. Did it work? Daniel does not guess. He plays the stranger.
2. He signs in with the old password, from outside.
3. The database says: password authentication failed. This is the answer that he wants.
4. With the new password he comes in, and he sees four plants, each for one euro.
5. So he loads the correct price list. The olive tree costs eighty-nine euros again.
6. The old password still stands in the history. But now it opens nothing.

### 12. The shop has no prices

**Picture:** In sentence 1 the page of the shop: "No price now. Please come back later.", red. In sentence 2 the big picture: a cluster with the namespace shop, and in it two Pods shop; outside of the cluster the database db. A line from the Pods to the database stops at it, red, with the note "old password". In sentence 3 an object comes into the namespace: a small box with the name Secret shop-db. In sentence 4 the value goes from the box into the Pods at their start. In sentence 5 the text in the box is large: T0xJVkU... is not shown; show two boxes with an arrow in both directions and no key, with the word base64. In sentence 6 a list of names stands beside the box, and a question mark.

1. But now the shop has no prices at all. It says: please come back later.
2. The shop runs in a cluster: some computers that Kubernetes manages as one.
3. There, it still signs in with the old password. The database closes the door.
4. The shop gets this password from a small box in the cluster, when it starts: a Secret.
5. The text in it is written with other characters, base sixty-four. But it has no lock.
6. So the box is only as safe as the list of people who can open it.

### 13. The shop gets the new password

**Picture:** The big picture small at the right, the terminal at the left. In sentence 1: kubectl create secret generic shop-db -n shop --from-env-file=... | kubectl apply -f - with secret/shop-db configured; the value in the box turns green. In sentence 2 the page of the shop still says "No price now", and the two Pods still hold the old value. In sentence 3 a sheet Deployment with the words: shop, 2 copies. In sentence 4: kubectl rollout restart deployment/shop -n shop with deployment.apps/shop restarted; two new Pods come, and take the new value from the box; the two old ones go. In sentence 5: curl localhost:8000/price/olive-tree with olive tree: 89 euros, green. In sentence 6 a short grey bar on a line of time, "no prices", between two green ones.

1. Daniel puts the new password from his file into the Secret.
2. The shop still has no prices, because a running program keeps the value from its start.
3. A written order in the cluster, the Deployment, says: run two copies of the shop.
4. So he tells it to start both copies again, with rollout restart.
5. New copies start, and each one reads the box. The olive tree costs eighty-nine euros.
6. After a leak, this short pause is right. The old password had to end at once.

### 14. Ten passwords, five laptops

**Picture:** In sentence 1 the file ~/keys/shop-db.env on the laptop; then ten files and five laptops. In sentence 2 one safe in the middle, with the name secret store, and a list beside it with rows: who, what, when. In sentence 3 the names Vault, OpenBao, and a cloud. In sentence 4 a small program in the cluster fetches a value from the safe and puts it into the box Secret. In sentence 5 a Git repository: a file with the name of the password, and an empty place for its value, green tick. In sentence 6 the value in the safe changes, and the same change goes to the box.

1. One password lies on one laptop. But who has which one of ten passwords, on five laptops?
2. A secret store is one safe place for all of them. It also writes down who read which one.
3. Known stores are Vault, OpenBao, and the stores of the large clouds.
4. A small program in the cluster asks the store, and copies the value into the Secret.
5. Git then has only the name of the password, and never its value.
6. And for the next rotation, he begins at one place.

### 15. Who can open the box?

**Picture:** The cluster as a large room with the box Secret in it. In sentence 1 three people in front of it, and a question mark over the box. In sentence 2 all three open the box, red (note: what if). In sentence 3 a sheet with one line: list, Pods. In sentence 4 a person with this sheet: a list of the Pods opens, green; the box stays closed. In sentence 5 the sheet gets the name role, and more lines: make, list, delete. In sentence 6 the wall of a smaller room, with the name namespace shop; the sheet counts only in it. In sentence 7 an empty sheet, and a closed door.

1. Who can open this box? Many people and programs send orders to the cluster.
2. If each of them can do all things, one wrong person is enough.
3. So Kubernetes begins with nothing. Then you write down one line: list Pods.
4. A Pod is one running copy of a program. This line shows the names of the Pods, and no more.
5. Such a list of permitted actions is a role.
6. It can count for one namespace only. A namespace is a room in the cluster, with its own things.
7. All that no role permits is forbidden.

### 16. A role needs a name on it

**Picture:** In sentence 1 the sheet role lies alone on a table; nobody has it. In sentence 2 a second sheet comes: who = helper, which role = pod-starter. In sentence 3 it gets the name role binding, and a string goes from the helper to the role. In sentence 4 a second person gets a string to the same role. In sentence 5 the first string is cut, and the role stays. In sentence 6 the four letters R B A C with their words: role-based access control. In sentence 7 the terminal: kubectl auth can-i get secrets -n shop with the answer yes; Daniel has a sign "administrator".

1. A role alone gives no right to a person. It says what, but it does not say who.
2. So you need a second line: the helper gets this role.
3. This is a role binding. It ties a role to a person or to a program.
4. Two sheets are better than one, because ten people can get the same role.
5. And when one of them leaves, you cut only this one binding.
6. Roles and bindings together are role-based access control, in short RBAC.
7. Can Daniel read Secrets here? He asks the cluster: yes. He is the administrator, with all rights.

### 17. A program has a name too

**Picture:** In sentence 1 a row of small programs in the cluster, each with a line to the entrance of the cluster. In sentence 2 a name card for a program: service account shop. In sentence 3 the Pod of the shop with this card. In sentence 4 a question mark on the line from the shop to the entrance, then the line goes away. In sentence 5 the card has no role on it, green tick, and the place for a key card in the Pod is empty. In sentence 6 a stranger stands in the Pod and reaches for the entrance, but his hand is empty.

1. Not only people send orders to the cluster. A pipeline does it too, to start a new version.
2. So a program also needs a name there, for its role. This name is a service account.
3. Each Pod runs with one. This is a Pod of the shop, one running copy.
4. Does the shop send orders to the cluster? No. It only sells plants.
5. So its account gets no role, and its Pod gets no token. A token proves the name to the cluster.
6. If a stranger breaks into the shop, he cannot give orders with its name.

### 18. A helper with a small role

**Picture:** In sentence 1 a new helper, a person with a sign "helper", in front of the room shop. In sentence 2 the editor with helper.yaml, the lines resources: [pods, pods/log] and verbs: [get, list, watch, create, delete]; the word secrets is not there. In sentence 3 the terminal: kubectl apply -f helper.yaml with role.rbac.authorization.k8s.io/pod-starter created and rolebinding.rbac.authorization.k8s.io/helper-starts-pods created. In sentence 4: kubectl auth can-i create pods -n shop --as=helper, answer yes. In sentence 5, typed: kubectl auth can-i get secrets -n shop --as=helper, answer no, green. In sentence 6: kubectl get secret shop-db -n shop --as=helper with Error from server (Forbidden): secrets "shop-db" is forbidden: ... In sentence 7 the closed box with a green lock and a small question mark.

1. Greenleaf has a new helper, who must start Pods for some tests.
2. Daniel writes a role: make, list and delete Pods, and read their logs. It names no Secrets.
3. Then he sends the role and its binding to the cluster.
4. He asks again, now as the helper: the option “as” gives a different name. Create Pods? Yes.
5. Get Secrets? No.
6. And when the helper tries it, the cluster refuses: forbidden.
7. So the password looks safe.

### 19. The way around the role

**Picture:** In sentence 1 the helper, the closed box, and an open door with the word Pod. In sentence 2 the editor with look.yaml: secretRef, name: shop-db, marked. In sentence 3 the line command: [printenv, DB_PASSWORD], marked. In sentence 4 the terminal: kubectl create -f look.yaml --as=helper with pod/look created. In sentence 5 the cluster takes the value out of the box and carries it into the Pod look. In sentence 6: kubectl logs look -n shop --as=helper, and the new password stands there, red (only its first letters, then dots). In sentence 7 the role sheet with a green tick, and the open password beside it.

1. The helper cannot open the box. But the helper can start a Pod.
2. The Pod of the shop gets the Secret. So any other Pod can ask for it. This file does it.
3. The Pod has only one command: print the password. What a Pod prints goes into its log.
4. The cluster asks: can the helper start a Pod? Yes. So the Pod starts.
5. The cluster itself brings the password into the Pod.
6. Then the helper reads the log, and the new password stands there.
7. The role worked as Daniel wrote it. It was the wrong question.

### 20. Who starts Pods, reads Secrets

**Picture:** In sentence 1 the rule, large, in two lines: Can start Pods = can read the Secrets of this namespace. In sentence 2 a short list of names with the head "can start Pods". In sentence 3 a second room with the name practice, with no box in it; the helper moves into it. In sentence 4 the Pod look in the room practice waits: Error: secret "shop-db" not found, green tick. In sentence 5 the helper stands in the room shop again, beside the two Pods of the shop. In sentence 6 the log with the password, red, and a clock with "later".

1. So this is the rule. Who can start a Pod in a namespace can read all Secrets in it.
2. That is why the list of these people must be short.
3. The best cure is a second namespace. There the helper can start Pods, and no Secret is near.
4. The same Pod does not start there, because it does not find the Secret.
5. But some people must work in the room of the shop. For them, Daniel needs one more guard.
6. The password in the log must change too. But first, he closes the way.

### 21. The last look into the bag

**Picture:** One order, a sheet with the name Pod look, goes from the left to the right through three gates. In sentence 1 two sheets beside each other, both with the word Pod: one is good, and one has the line secretRef in it. In sentence 2 the first gate, Who are you?, tick. In sentence 3 the second gate, Can you do it?, with the word RBAC; it sees only the closed sheet with the word Pod, tick. In sentence 4 the third gate opens the sheet, and the line secretRef: shop-db lights up. In sentence 5 the third gate gets the name admission control; behind it the memory of the cluster. In sentence 6 a person with an eye goes past the third gate: get, list.

1. A good Pod and this bad Pod have the same name for RBAC: it is a Pod.
2. Each order to the cluster goes through gates. The first one asks: who are you?
3. The second one is RBAC. It asks: can you start a Pod? It does not read what is in it.
4. So the cluster has a third gate. It opens the order, and reads each line: is this good?
5. This is admission control: the last look, before the cluster stores the new thing.
6. It looks only at things that are new or change. Against a reader, only RBAC helps.

### 22. A rule that a machine can read

**Picture:** In sentence 1 a sentence on a wall: Please do not use Secrets in your own Pods; a person goes past it. In sentence 2 the smallest rule as a question with an answer: Pod with a Secret? yes = stop, no = go; two sheets come, one stops and one goes. In sentence 3 this rule becomes a file no-secret-in-own-pod.yaml, with the name policy. In sentence 4 the file goes into Git, with a page of a change and a person who looks. In sentence 5 the name policy as code. In sentence 6 Kyverno with its sign at the third gate; the file goes into it.

1. What does the third gate ask? You must tell it. A sentence on the wall does not stop a program.
2. So the rule is a small question with a yes or a no: does this Pod use a Secret?
3. Such a rule is a policy. Daniel writes it into a file.
4. The file goes into Git. So people can read it, and a colleague looks at each change.
5. Rules in files, as the code of a program: this is policy as code.
6. In this cluster, the tool Kyverno stands at the third gate, and reads these files.

### 23. Where, who, and what

**Picture:** The editor with no-secret-in-own-pod.yaml. In sentence 1 the lines resources: [pods] and the namespace shop, marked. In sentence 2 the web shop: a sheet Deployment, a program of Kubernetes that makes two Pods from it; both Pods need the box. In sentence 3 the line with not-from-a-deployment, marked. In sentence 4 the message "A Pod that you start yourself cannot use a Secret.", marked. In sentence 5 the terminal, typed: kubectl apply -f policy/no-secret-in-own-pod.yaml with validatingpolicy.policies.kyverno.io/no-secret-in-own-pod created.

1. The file of Daniel has three parts. Where: each new Pod in the namespace shop.
2. Part two: who? The shop needs its Secret, but Kubernetes starts its Pods for the Deployment.
3. So this part says: ask only when a person sends the Pod.
4. Part three says what: such a Pod cannot use a Secret.
5. Then he sends the file to the cluster.

### 24. First, a report

**Picture:** In sentence 1 a rule that is too strict: it stops also a good green Pod (note: what if). In sentence 2 the editor: validationActions: [Audit], marked. In sentence 3 the third gate stands open, and writes on a sheet with the name report. In sentence 4 the terminal: kubectl delete pod look (its name must be free), then kubectl create -f look.yaml --as=helper with pod/look created, then kubectl get policyreports -n shop with one line: KIND Pod, NAME look, PASS 0, FAIL 1. In sentence 5: the two Pods of the shop come new; in the report no line for them. In sentence 6 the sheet with one red line and no green Pod on it, tick.

1. A new rule can also stop good work. So how does Daniel test it?
2. His policy begins with the word Audit.
3. Audit lets each Pod in, but it writes a report.
4. The helper deletes the old Pod and starts it again. It runs, and the report says: one fail.
5. Then Daniel starts the shop again. For the shop, the report has no fail.
6. So the rule finds the bad Pod, and it does not hurt the good ones.

### 25. Then the rule refuses

**Picture:** In sentence 1 the editor: Audit becomes Deny, and the third gate closes. In sentence 2 the terminal: kubectl delete pod look, then kubectl create -f look.yaml --as=helper. In sentence 3 the answer in short lines: admission webhook ... denied the request: Policy no-secret-in-own-pod failed: A Pod that you start yourself cannot use a Secret. In sentence 4 a Pod with the name hello, with no box on it, goes through the gate, green. In sentence 5 the two Pods of the shop start new, green. In sentence 6 the closed way gets a green tick, and beside it stands a question: one more way?

1. Now he changes one word in the file. Audit becomes Deny, and he sends it again.
2. The helper deletes the Pod, and starts it one more time.
3. The cluster refuses it, and says why: a Pod that you start yourself cannot use a Secret.
4. A Pod with no Secret still starts, so the helper can do the tests.
5. The shop starts too, with its password.
6. This way is closed. But is it the only way? Daniel looks for one more.

### 26. One more way: the disk

**Picture:** In sentence 1 a server of the cluster with its disk, and a Pod on it; an arrow goes from the Pod to the disk. In sentence 2 a file on the disk opens: all Secrets of the cluster in rows, also shop-db. In sentence 3 the editor with look-node.yaml, the lines hostPath and path: /var/lib/etcd; no secretRef in it; the third gate lets it in. In sentence 4 the terminal: kubectl logs look-node -n shop --as=helper with two lines, DB_PASSWORD: ae38d2, red, and DB_PASSWORD: olive- (the file still has the old value too; the Pod prints only six signs). In sentence 5 the name Pod Security. In sentence 6 the terminal: kubectl label namespace shop pod-security.kubernetes.io/enforce=baseline with namespace/shop labeled. In sentence 7 the terminal: the old Pod look-node is deleted and comes again, with the answer forbidden: violates PodSecurity, green tick, and the two Pods of the shop, green. In sentence 8 three small signs in a row: new password, new value in the box, new start of the shop; the password in the old log gets a line through it, with the word ended.

1. A Pod runs on a server. It can also ask for a folder on the disk of this server.
2. But the cluster keeps all its Secrets in a file, and this file is on the disk of a server.
3. So Daniel tries it as the helper. This Pod names no Secret, and the policy lets it in.
4. The Pod reads the file, and both passwords of the shop stand there: the new one and the old one.
5. The shop does not need this disk, so Daniel can forbid it. The ready rule for it is Pod Security.
6. One label, a small note on the namespace, switches it on. Each namespace needs its own.
7. Now the cluster refuses this Pod too, and the shop still starts.
8. Both ways are closed. So he rotates the password one last time, because it stood in a log.

### 27. Three questions in one picture

**Picture:** One big map with three fields from the left to the right. In sentence 2 the field Who are you? with Person and Service account. In sentence 3 the field Can you do it? with Role and Role binding. In sentence 4 the field Is it good? with Admission control, Kyverno policy, and behind it Secret and Pod. In sentence 5 a light goes from the left to the right through all of it. In sentence 6 a sheet with the name Deployment goes past the policy, sand. In sentence 7 a sign "administrator" goes through all three fields, sand. In sentence 8 the two short lists of names.

1. Look at the complete way of an order. It has three questions.
2. Who are you? A person, or a program with its service account.
3. Can you do it? A role says what, and a role binding says who.
4. Is it good? Admission control asks the policy, and only then comes the Pod.
5. The password is safe only if all three do their work.
6. What stays open? A person who can make a Deployment goes around this policy.
7. And an administrator can still read all of it.
8. So these two lists must stay short.

### 28. When is less enough?

**Picture:** Three cases from top to bottom, each with its answer at the right at its sentence: one person, one server = a password manager and a file outside of Git; a small team = also a scan before each push; many people in one cluster = also small roles and a policy. In sentence 4 a scanner looks at two lines: a long key with a known form gets caught, and olive-pot goes through. In sentence 6 three small places: a repository, a pipeline, a cluster.

1. Do you need all of this? Ask how many people can come near your password.
2. One person and one server? A password manager and a file outside of Git are enough.
3. A small team? Then a scanner also searches each change for passwords, before it leaves the laptop.
4. But it knows only the form of common keys. Simple words such as olive pot can go through.
5. Many people in one cluster? Then also use small roles and a policy.
6. You meet these questions in a repository, in a pipeline, and in a cluster.

### 29. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.

1. Rotate first and clean later, because you cannot reach each copy.
2. Give each program its own user, because then the log can say who it was.
3. Keep a list of the people who can start Pods, because they can read the Secrets there.
4. Do not put a star into a role. It means all, also the things that come later.
5. Do not begin with Deny, because a new rule can stop good work.
6. And do not print a password, because many people can read a log.

### 30. The old password opens nothing

**Picture:** Oskar in his greenhouse again. The phone, large: olive tree 89 euros, lemon tree 64 euros, lavender 6 euros, rosemary 4 euros, green. In sentence 2 the note pad of the opening: the old letters with a line through them and the word "ended", and the green key "new". At the sentences 3 and 4 the claim, large, in two lines. In sentence 5 the terminal, folder my-app: git log -p -S'DB_PASSWORD'. In sentence 6 a light goes over grey lines, and one line gets a question mark and then a new key.

1. Oskar looks at his shop again. The prices are right, and he wrote to the twenty-six people.
2. The old password still stands in the history, and it opens nothing.
3. A deleted password still works until somebody changes it.
4. So change it, give each person few rights, and let the cluster refuse what breaks your rules.
5. Now it is your turn. Search the history of one repository for a password.
6. If you find one, change it today, at the place where it opens something.
