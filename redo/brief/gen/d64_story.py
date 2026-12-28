"""The script of the film d64, "Secrets, access and policies". Run: python3 redo/brief/gen/d64_story.py (writes videos/story/d64/story.json and commands.txt).

The values come from the run redo/brief/runs/d64/film1.log. OLD and its words are the invented password of that run.
"""
import json, pathlib, re
TOP = pathlib.Path(__file__).resolve().parents[3]; F = TOP / "videos/story/d64"; F.mkdir(exist_ok=True)
LOG = (TOP / "redo/brief/runs/d64/film1.log")
OLD = re.search(r"olive-pot-\d{4}", LOG.read_text())[0] if LOG.exists() else "olive-pot-4711"
W = dict(zip("0123456789", "zero one two three four five six seven eight nine".split()))
SAID = " ".join(W[c] for c in OLD[-4:])

CMDS = r"""git grep -n DB_PASSWORD settings.py

git log -p --oneline -S'DB_PASSWORD' settings.py

echo "DB_PASSWORD=$(openssl rand -hex 12)" > ~/keys/shop-db.env

./set-password.sh ~/keys/shop-db.env

./sign-in.sh ~/keys/shop-db-old.env

./sign-in.sh ~/keys/shop-db.env

./admin.sh < prices.sql

curl localhost:8000/price/olive-tree

kubectl create secret generic shop-db -n shop \
    --from-env-file="$HOME/keys/shop-db.env" \
    --dry-run=client -o yaml | kubectl apply -f -

kubectl rollout restart deployment/shop -n shop

kubectl auth can-i get secrets -n shop

kubectl apply -f helper.yaml

kubectl auth can-i create pods -n shop --as=helper

kubectl auth can-i get secrets -n shop --as=helper

kubectl get secret shop-db -n shop --as=helper

kubectl create -f look.yaml --as=helper

kubectl delete pod look -n shop --as=helper

kubectl create -f look-node.yaml --as=helper

kubectl logs look-node -n shop --as=helper

kubectl label namespace shop \
    pod-security.kubernetes.io/enforce=baseline

kubectl delete pod look-node -n shop --as=helper

kubectl logs look -n shop --as=helper

kubectl apply -f policy/no-secret-in-own-pod.yaml

kubectl get policyreports -n shop

git log -p -S'DB_PASSWORD'
"""

def step(title, picture, *lines, more=None, **k):
    return {"title": title, **k, "picture": picture, "lines": list(lines), **({"more": more} if more else {})}

STEPS = [
 step("Deleted, and still in use",
  f"Oskar in his greenhouse, between the pots, with a phone in his hand. Beside him the phone, large: the page of the web shop Greenleaf with four rows: olive tree 1 euro, lemon tree 1 euro, lavender 1 euro, rosemary 1 euro. The first row is there from the first word. The other three come at \"All\" in sentence 2, and a small line \"26 orders\" at \"twenty-six\". The sign \"Expected: Password deleted\" (green, tick) at \"deleted\" in sentence 4, the sign \"Wrong: Password still works\" (red, cross) at \"opened\" in sentence 6. At \"history\" in sentence 5 the panel comes: a note pad, straight, from the front. Its first sheet is torn off and lies away. On the next sheet a pencil makes the pressed letters visible: {OLD}. The letters turn red at \"password\" in sentence 5. At the title the same pad: a line goes through the letters, with the word \"ended\", and beside it stands a green key with the word \"new\".",
  "Among his plants, Oskar looks at his web shop. An olive tree costs one euro.",
  "All prices are wrong, and twenty-six people already ordered.",
  "Somebody signed in with the password of the shop, and changed the prices.",
  "The team deleted this password from its code one year ago, so everybody felt safe.",
  "But the code has a history, and the old password is still in it.",
  "Nobody changed the password itself. So it still opened the database.",
  "A secret needs three things: you can end it, few people can read it, and a rule protects it.",
  "In this video, you end a leaked password, see who can read a secret, and let a rule help.",
  open={"problem": "The prices of a shop are wrong. Somebody signed in with a password that the team deleted from its code one year ago.",
        "topic": "Secrets and access", "promise": "You end a leaked password, see who can read a secret, and let a rule help."}),
 step("A list that opens with a password",
  "In sentence 1 Daniel at his desk with a laptop; beside him a small list with four plants and their prices: olive tree 89, lemon tree 64, lavender 6, rosemary 4. In sentence 2 three programs come around the list: the shop, the labels, the stock. In sentence 3 the list goes into a cylinder, and it gets the name database. In sentence 4 a question goes in: olive tree?, and the answer comes back: 89. In sentence 5 an order goes in: olive tree = 1, and the number in the list changes, red; then it goes back to 89 (note: what if). In sentence 6 a door comes before the cylinder with two fields: name, password, and the words sign in. In sentence 7 the shop stands at the door with name: shop and six dots.",
  "Daniel looks after the web shop of Greenleaf. The shop has a list: four plants with their prices.",
  "More than one program needs this list, so it does not lie in a file of the shop.",
  "It is in a database: a program that keeps lists and answers questions about them.",
  "A small question goes in: what does the olive tree cost? Eighty-nine, says the database.",
  "But an order can also change a number. So the database cannot let everybody in.",
  "That is why the database first asks for a name and a password. This is the sign-in.",
  "The shop has one name there, shop, and one password.",
  more={"3": 0.5, "6": 0.5}),
 step("The password was correct",
  "In sentence 1 the log of the database as a page, line under line. In sentence 2 the time 02:14 (note: Example), and the line: connection authorized: user=shop database=shop. In sentence 3 a green tick stands beside the line, and an alarm bell stays grey. In sentence 4 four small signs point at the same name shop: the web shop, Daniel, a helper, a stranger. In sentence 5 a page of code comes; in sentence 6 one line in it goes away, with the note \"one year ago\". In sentence 7 the two words deleted and ended stand beside each other, with a \"not equal\" sign.",
  "The database writes a line for each sign-in into its log. Daniel opens this file.",
  "In the night, somebody signed in with the name shop.",
  "The password was correct. So for the database all was well, and no alarm came.",
  "The shop and all its helpers use this one name, so the log cannot say who it was.",
  "Where does a stranger get the password? Daniel thinks of the code of the shop.",
  "It stood there one time, in one line. A colleague deleted this line one year ago.",
  "But a deleted password is not an ended password.",
  more={"3": 0.5, "7": 0.7}),
 step("Git does not forget",
  "The terminal, folder shop-code, branch main. In sentence 1: git grep -n DB_PASSWORD settings.py with settings.py:5:DB_PASSWORD = os.environ[\"DB_PASSWORD\"]. In sentence 2 the part os.environ is marked, green, and an arrow comes to it from outside of the file. In sentence 3 a page of code with one line; the line goes, and a second page without it comes beside the first one. In sentence 4 both pages stay, one behind the other, and become commits in a row. In sentence 5 the row gets four commits with their dates, and the name history. In sentence 6 a question mark moves from the last commit to the first one.",
  "First, he searches the code of today for the line with the password. The line is there.",
  "But it has no password in it. The program gets the value from outside, when it starts.",
  "Now think of a small change. You delete one line, and you save the change in Git.",
  "Git does not write over the old page. It keeps the old one, and puts the new one beside it.",
  "It must, because one day you want the old version back. All these versions are the history.",
  "So the line can be gone today, and still be in an old version.",
  more={"4": 0.5, "5": 0.5}),
 step("He searches all versions",
  f"The terminal, folder shop-code, branch main, with the row of four commits above it. In sentence 1 a hand opens one commit after the other, and it is slow. In sentence 2, typed: git log -p --oneline -S'DB_PASSWORD' settings.py; the part -S is marked. In sentence 3 the part -p is marked. In sentence 4 the two commits \"First version of the shop\" and \"Remove the password from the code\" light up in the row, and the other two stay grey. In sentence 5 the two lines of the change: -DB_PASSWORD = \"{OLD}\" (red) and +DB_PASSWORD = os.environ[\"DB_PASSWORD\"]. In sentence 6 the word {OLD}, large, red.",
  "Daniel does not open each old version by hand. Git can search them all.",
  "With git log and capital S, he finds each change that adds or removes one word.",
  "The letter p also shows the changed lines.",
  "Two changes come back. The old one brought the password in, and the new one took it out.",
  "In the lines, minus means: this was removed. Plus means: this is new.",
  f"And there it stands, for each reader: olive pot, {SAID}.",
  more={"5": 0.5, "6": 0.7}),
 step("Each copy has it too",
  "The repository in the middle, as a row of four commits with one small red dot in the first one. In sentence 1 three laptops come around it, each with the same row of commits. In sentence 2 the red dot lights up in each of them. In sentence 3 one laptop moves away from the group, with the name \"helper, last year\". In sentence 4 the row in the middle is written again: its dot goes away, green. In sentence 5 the dots on the three laptops stay red. In sentence 6 the password goes from the laptop to a grey person with no face, and a question mark stands there. In sentence 7 the word \"secret\" gets a line through it.",
  "Each person who works on the code has a full copy of it on a laptop.",
  "The history comes with each copy, and so does the old password.",
  "A helper from last year still has such a copy.",
  "Daniel can write his own history again, with no password in it.",
  "But this does not change the copies on the other computers.",
  "Nobody can say today how many copies exist, and who read them.",
  "So a password that was in Git one time is not a secret any more.",
  more={"5": 0.5, "7": 0.5}),
 step("A lost house key", 
  "Soft 3D. A house with a front door, and a person in front of it. In sentence 1 a key falls out of the pocket in a street. In sentence 2 a paper list of four keys at the kitchen table, and one line gets a stroke. In sentence 3 a grey person finds the key, and the front door opens with it, red. In sentence 4 a locksmith puts a new lock into the door, green, and the old key does not turn. In sentence 5 a gardener gets one small key for the garden gate, and not the key of the house. In sentence 6 a larger house with a doorman, who looks into a bag at the front door.",
  "Think of the key of your house. You lose it, somewhere in the town.",
  "You have a list of all your keys, and you take this key off the list.",
  "Does it help? No. A person who finds the key can still open the door.",
  "Only a new lock helps. Then the old key opens nothing.",
  "And you give away fewer keys. The gardener gets the key of the garden, and not of the house.",
  "In a large house, a doorman also looks into each bag at the front door.",
  more={"3": 0.5}, beat="MAP", shows="House"),
 step("The key and the password",
  "The same house. In sentence 1 the lost key gets the name old password. In sentence 2 the paper list gets the name \"delete it from the code\". In sentence 3 the new lock gets the name \"a new password\". In sentence 4 the small key of the gardener gets the name role. In sentence 5 the doorman gets the name rule. In sentence 6 the lost key gets many copies beside it, more and more. In sentence 7 the 3D scene goes, and the terminal of Daniel comes.",
  "The lost key is the old password.",
  "To delete it from the code is only to take it off the list.",
  "The new lock is a new password at the database.",
  "Few keys for each person are roles. Daniel makes them later, for his helpers.",
  "The look into the bag is a rule that reads each order.",
  "One thing is different. A lost key is one key, but a password can have a thousand copies.",
  "So Daniel begins with the lock.",
  more={"6": 0.7}, beat="SHOW", shows="House"),
 step("The old one ends, a new one starts",
  "In sentence 1 the database with its door; a list beside it has one line: shop, the old password. In sentence 2 this line gets a new password, and the old one goes away; the old password at the door gets a red cross. In sentence 3 the two passwords on one line of time: the old one ends, and at the same place the new one starts; the name rotate. In sentence 4 a row of words that a program tries at a door, very fast, and olive-pot is one of them; then a long row of random signs. In sentence 5 the terminal, folder access: echo \"DB_PASSWORD=$(openssl rand -hex 12)\" > ~/keys/shop-db.env. In sentence 6 the folder ~/keys stands outside of the folder that has the sign of Git. In sentence 7, typed: ./set-password.sh ~/keys/shop-db.env.",
  "The database has its own list: this name, this password. Only this list opens the door.",
  "So Daniel must change the password there. Then all copies of the old one are worth nothing.",
  "To end an old password and start a new one is to rotate it.",
  "The new one must not be a word, because a program can try all words very fast.",
  "The program openssl makes a random one, with twenty-four characters.",
  "It goes into a file outside of the project folder, so it never goes into Git.",
  "Then a small script gives it to the database.",
  more={"2": 0.5, "3": 0.7}),
 step("Who is inside stays inside",
  "The database with its door. In sentence 1 a grey person stands inside of the door already, with an open line to the list. In sentence 2 the password at the door changes from old to new; the person inside stays. In sentence 3 the person inside sends one more question and gets an answer, red. In sentence 4 the time from the sign-in to the end is a bar with the name session. In sentence 5 the line is cut, green, and the person stands outside. In sentence 6 the answer of the script in the terminal: 0 open sessions ended / The user shop has a new password.",
  "But what if the stranger is already inside, at this moment?",
  "The database asks for the password only at the door. It does not ask again.",
  "So a person who is inside can go on, and send the next order.",
  "The time from the sign-in to the end is a session.",
  "That is why the script also ends each open session of the name shop.",
  "Its answer says how many there were. This time, nobody was inside.",
  more={"3": 0.5, "4": 0.5}),
 step("The proof",
  "The terminal, folder access. In sentence 2: ./sign-in.sh ~/keys/shop-db-old.env. In sentence 3 the answer FATAL:  password authentication failed for user \"shop\"; here the red text is good, so a green tick comes beside it. In sentence 4 the terminal gets clear: ./sign-in.sh ~/keys/shop-db.env, with the four plants, each with 1. In sentence 5: ./admin.sh < prices.sql, and the four numbers change to 89, 64, 6 and 4, green. In sentence 6 the row of commits from step 3, small, with the old password in it; a line goes through it, with the word ended.",
  "Did it work? Daniel does not guess. He plays the stranger.",
  "He signs in with the old password, from outside.",
  "The database says: password authentication failed. This is the answer that he wants.",
  "With the new password he comes in, and he sees four plants, each for one euro.",
  "So he loads the correct price list. The olive tree costs eighty-nine euros again.",
  "The old password still stands in the history. But now it opens nothing.",
  more={"3": 0.7, "6": 0.5}),
 step("The shop has no prices",
  "In sentence 1 the page of the shop: \"No price now. Please come back later.\", red. In sentence 2 the big picture: a cluster with the namespace shop, and in it two Pods shop; outside of the cluster the database db. A line from the Pods to the database stops at it, red, with the note \"old password\". In sentence 3 an object comes into the namespace: a small box with the name Secret shop-db. In sentence 4 the value goes from the box into the Pods at their start. In sentence 5 the text in the box is large: T0xJVkU... is not shown; show two boxes with an arrow in both directions and no key, with the word base64. In sentence 6 a list of names stands beside the box, and a question mark.",
  "But now the shop has no prices at all. It says: please come back later.",
  "The shop runs in a cluster: some computers that Kubernetes manages as one.",
  "There, it still signs in with the old password. The database closes the door.",
  "The shop gets this password from a small box in the cluster, when it starts: a Secret.",
  "The text in it is written with other characters, base sixty-four. But it has no lock.",
  "So the box is only as safe as the list of people who can open it.",
  more={"4": 0.7, "6": 0.5}),
 step("The shop gets the new password",
  "The big picture small at the right, the terminal at the left. In sentence 1: kubectl create secret generic shop-db -n shop --from-env-file=... | kubectl apply -f - with secret/shop-db configured; the value in the box turns green. In sentence 2 the page of the shop still says \"No price now\", and the two Pods still hold the old value. In sentence 3 a sheet Deployment with the words: shop, 2 copies. In sentence 4: kubectl rollout restart deployment/shop -n shop with deployment.apps/shop restarted; two new Pods come, and take the new value from the box; the two old ones go. In sentence 5: curl localhost:8000/price/olive-tree with olive tree: 89 euros, green. In sentence 6 a short grey bar on a line of time, \"no prices\", between two green ones.",
  "Daniel puts the new password from his file into the Secret.",
  "The shop still has no prices, because a running program keeps the value from its start.",
  "A written order in the cluster, the Deployment, says: run two copies of the shop.",
  "So he tells it to start both copies again, with rollout restart.",
  "New copies start, and each one reads the box. The olive tree costs eighty-nine euros.",
  "After a leak, this short pause is right. The old password had to end at once.",
  more={"2": 0.5, "5": 0.5}),
 step("Ten passwords, five laptops",
  "In sentence 1 the file ~/keys/shop-db.env on the laptop; then ten files and five laptops. In sentence 2 one safe in the middle, with the name secret store, and a list beside it with rows: who, what, when. In sentence 3 the names Vault, OpenBao, and a cloud. In sentence 4 a small program in the cluster fetches a value from the safe and puts it into the box Secret. In sentence 5 a Git repository: a file with the name of the password, and an empty place for its value, green tick. In sentence 6 the value in the safe changes, and the same change goes to the box.",
  "One password lies on one laptop. But who has which one of ten passwords, on five laptops?",
  "A secret store is one safe place for all of them. It also writes down who read which one.",
  "Known stores are Vault, OpenBao, and the stores of the large clouds.",
  "A small program in the cluster asks the store, and copies the value into the Secret.",
  "Git then has only the name of the password, and never its value.",
  "And for the next rotation, he begins at one place.",
  more={"2": 0.5, "5": 0.5}),
 step("Who can open the box?",
  "The cluster as a large room with the box Secret in it. In sentence 1 three people in front of it, and a question mark over the box. In sentence 2 all three open the box, red (note: what if). In sentence 3 a sheet with one line: list, Pods. In sentence 4 a person with this sheet: a list of the Pods opens, green; the box stays closed. In sentence 5 the sheet gets the name role, and more lines: make, list, delete. In sentence 6 the wall of a smaller room, with the name namespace shop; the sheet counts only in it. In sentence 7 an empty sheet, and a closed door.",
  "Who can open this box? Many people and programs send orders to the cluster.",
  "If each of them can do all things, one wrong person is enough.",
  "So Kubernetes begins with nothing. Then you write down one line: list Pods.",
  "A Pod is one running copy of a program. This line shows the names of the Pods, and no more.",
  "Such a list of permitted actions is a role.",
  "It can count for one namespace only. A namespace is a room in the cluster, with its own things.",
  "All that no role permits is forbidden.",
  more={"3": 0.5, "5": 0.7}),
 step("A role needs a name on it",
  "In sentence 1 the sheet role lies alone on a table; nobody has it. In sentence 2 a second sheet comes: who = helper, which role = pod-starter. In sentence 3 it gets the name role binding, and a string goes from the helper to the role. In sentence 4 a second person gets a string to the same role. In sentence 5 the first string is cut, and the role stays. In sentence 6 the four letters R B A C with their words: role-based access control. In sentence 7 the terminal: kubectl auth can-i get secrets -n shop with the answer yes; Daniel has a sign \"administrator\".",
  "A role alone gives no right to a person. It says what, but it does not say who.",
  "So you need a second line: the helper gets this role.",
  "This is a role binding. It ties a role to a person or to a program.",
  "Two sheets are better than one, because ten people can get the same role.",
  "And when one of them leaves, you cut only this one binding.",
  "Roles and bindings together are role-based access control, in short RBAC.",
  "Can Daniel read Secrets here? He asks the cluster: yes. He is the administrator, with all rights.",
  more={"3": 0.7, "6": 0.7}),
 step("A program has a name too",
  "In sentence 1 a row of small programs in the cluster, each with a line to the entrance of the cluster. In sentence 2 a name card for a program: service account shop. In sentence 3 the Pod of the shop with this card. In sentence 4 a question mark on the line from the shop to the entrance, then the line goes away. In sentence 5 the card has no role on it, green tick, and the place for a key card in the Pod is empty. In sentence 6 a stranger stands in the Pod and reaches for the entrance, but his hand is empty.",
  "Not only people send orders to the cluster. A pipeline does it too, to start a new version.",
  "So a program also needs a name there, for its role. This name is a service account.",
  "Each Pod runs with one. This is a Pod of the shop, one running copy.",
  "Does the shop send orders to the cluster? No. It only sells plants.",
  "So its account gets no role, and its Pod gets no token. A token proves the name to the cluster.",
  "If a stranger breaks into the shop, he cannot give orders with its name.",
  more={"2": 0.5, "5": 0.5}),
 step("A helper with a small role",
  "In sentence 1 a new helper, a person with a sign \"helper\", in front of the room shop. In sentence 2 the editor with helper.yaml, the lines resources: [pods, pods/log] and verbs: [get, list, watch, create, delete]; the word secrets is not there. In sentence 3 the terminal: kubectl apply -f helper.yaml with role.rbac.authorization.k8s.io/pod-starter created and rolebinding.rbac.authorization.k8s.io/helper-starts-pods created. In sentence 4: kubectl auth can-i create pods -n shop --as=helper, answer yes. In sentence 5, typed: kubectl auth can-i get secrets -n shop --as=helper, answer no, green. In sentence 6: kubectl get secret shop-db -n shop --as=helper with Error from server (Forbidden): secrets \"shop-db\" is forbidden: ... In sentence 7 the closed box with a green lock and a small question mark.",
  "Greenleaf has a new helper, who must start Pods for some tests.",
  "Daniel writes a role: make, list and delete Pods, and read their logs. It names no Secrets.",
  "Then he sends the role and its binding to the cluster.",
  "He asks again, now as the helper: the option “as” gives a different name. Create Pods? Yes.",
  "Get Secrets? No.",
  "And when the helper tries it, the cluster refuses: forbidden.",
  "So the password looks safe.",
  more={"5": 0.5, "7": 0.7}),
 step("The way around the role",
  "In sentence 1 the helper, the closed box, and an open door with the word Pod. In sentence 2 the editor with look.yaml: secretRef, name: shop-db, marked. In sentence 3 the line command: [printenv, DB_PASSWORD], marked. In sentence 4 the terminal: kubectl create -f look.yaml --as=helper with pod/look created. In sentence 5 the cluster takes the value out of the box and carries it into the Pod look. In sentence 6: kubectl logs look -n shop --as=helper, and the new password stands there, red (only its first letters, then dots). In sentence 7 the role sheet with a green tick, and the open password beside it.",
  "The helper cannot open the box. But the helper can start a Pod.",
  "The Pod of the shop gets the Secret. So any other Pod can ask for it. This file does it.",
  "The Pod has only one command: print the password. What a Pod prints goes into its log.",
  "The cluster asks: can the helper start a Pod? Yes. So the Pod starts.",
  "The cluster itself brings the password into the Pod.",
  "Then the helper reads the log, and the new password stands there.",
  "The role worked as Daniel wrote it. It was the wrong question.",
  more={"5": 0.5, "6": 0.7}),
 step("Who starts Pods, reads Secrets",
  "In sentence 1 the rule, large, in two lines: Can start Pods = can read the Secrets of this namespace. In sentence 2 a short list of names with the head \"can start Pods\". In sentence 3 a second room with the name practice, with no box in it; the helper moves into it. In sentence 4 the Pod look in the room practice waits: Error: secret \"shop-db\" not found, green tick. In sentence 5 the helper stands in the room shop again, beside the two Pods of the shop. In sentence 6 the log with the password, red, and a clock with \"later\".",
  "So this is the rule. Who can start a Pod in a namespace can read all Secrets in it.",
  "That is why the list of these people must be short.",
  "The best cure is a second namespace. There the helper can start Pods, and no Secret is near.",
  "The same Pod does not start there, because it does not find the Secret.",
  "But some people must work in the room of the shop. For them, Daniel needs one more guard.",
  "The password in the log must change too. But first, he closes the way.",
  more={"1": 0.7, "4": 0.5}),
 step("The last look into the bag",
  "One order, a sheet with the name Pod look, goes from the left to the right through three gates. In sentence 1 two sheets beside each other, both with the word Pod: one is good, and one has the line secretRef in it. In sentence 2 the first gate, Who are you?, tick. In sentence 3 the second gate, Can you do it?, with the word RBAC; it sees only the closed sheet with the word Pod, tick. In sentence 4 the third gate opens the sheet, and the line secretRef: shop-db lights up. In sentence 5 the third gate gets the name admission control; behind it the memory of the cluster. In sentence 6 a person with an eye goes past the third gate: get, list.",
  "A good Pod and this bad Pod have the same name for RBAC: it is a Pod.",
  "Each order to the cluster goes through gates. The first one asks: who are you?",
  "The second one is RBAC. It asks: can you start a Pod? It does not read what is in it.",
  "So the cluster has a third gate. It opens the order, and reads each line: is this good?",
  "This is admission control: the last look, before the cluster stores the new thing.",
  "It looks only at things that are new or change. Against a reader, only RBAC helps.",
  more={"4": 0.5, "5": 0.7}),
 step("A rule that a machine can read",
  "In sentence 1 a sentence on a wall: Please do not use Secrets in your own Pods; a person goes past it. In sentence 2 the smallest rule as a question with an answer: Pod with a Secret? yes = stop, no = go; two sheets come, one stops and one goes. In sentence 3 this rule becomes a file no-secret-in-own-pod.yaml, with the name policy. In sentence 4 the file goes into Git, with a page of a change and a person who looks. In sentence 5 the name policy as code. In sentence 6 Kyverno with its sign at the third gate; the file goes into it.",
  "What does the third gate ask? You must tell it. A sentence on the wall does not stop a program.",
  "So the rule is a small question with a yes or a no: does this Pod use a Secret?",
  "Such a rule is a policy. Daniel writes it into a file.",
  "The file goes into Git. So people can read it, and a colleague looks at each change.",
  "Rules in files, as the code of a program: this is policy as code.",
  "In this cluster, the tool Kyverno stands at the third gate, and reads these files.",
  more={"2": 0.5, "5": 0.5}),
 step("Where, who, and what",
  "The editor with no-secret-in-own-pod.yaml. In sentence 1 the lines resources: [pods] and the namespace shop, marked. In sentence 2 the web shop: a sheet Deployment, a program of Kubernetes that makes two Pods from it; both Pods need the box. In sentence 3 the line with not-from-a-deployment, marked. In sentence 4 the message \"A Pod that you start yourself cannot use a Secret.\", marked. In sentence 5 the terminal, typed: kubectl apply -f policy/no-secret-in-own-pod.yaml with validatingpolicy.policies.kyverno.io/no-secret-in-own-pod created.",
  "The file of Daniel has three parts. Where: each new Pod in the namespace shop.",
  "Part two: who? The shop needs its Secret, but Kubernetes starts its Pods for the Deployment.",
  "So this part says: ask only when a person sends the Pod.",
  "Part three says what: such a Pod cannot use a Secret.",
  "Then he sends the file to the cluster.",
  more={"2": 0.7, "4": 0.5}),
 step("First, a report",
  "In sentence 1 a rule that is too strict: it stops also a good green Pod (note: what if). In sentence 2 the editor: validationActions: [Audit], marked. In sentence 3 the third gate stands open, and writes on a sheet with the name report. In sentence 4 the terminal: kubectl delete pod look (its name must be free), then kubectl create -f look.yaml --as=helper with pod/look created, then kubectl get policyreports -n shop with one line: KIND Pod, NAME look, PASS 0, FAIL 1. In sentence 5: the two Pods of the shop come new; in the report no line for them. In sentence 6 the sheet with one red line and no green Pod on it, tick.",
  "A new rule can also stop good work. So how does Daniel test it?",
  "His policy begins with the word Audit.",
  "Audit lets each Pod in, but it writes a report.",
  "The helper deletes the old Pod and starts it again. It runs, and the report says: one fail.",
  "Then Daniel starts the shop again. For the shop, the report has no fail.",
  "So the rule finds the bad Pod, and it does not hurt the good ones.",
  more={"3": 0.5, "4": 0.7}),
 step("Then the rule refuses",
  "In sentence 1 the editor: Audit becomes Deny, and the third gate closes. In sentence 2 the terminal: kubectl delete pod look, then kubectl create -f look.yaml --as=helper. In sentence 3 the answer in short lines: admission webhook ... denied the request: Policy no-secret-in-own-pod failed: A Pod that you start yourself cannot use a Secret. In sentence 4 a Pod with the name hello, with no box on it, goes through the gate, green. In sentence 5 the two Pods of the shop start new, green. In sentence 6 the closed way gets a green tick, and beside it stands a question: one more way?",
  "Now he changes one word in the file. Audit becomes Deny, and he sends it again.",
  "The helper deletes the Pod, and starts it one more time.",
  "The cluster refuses it, and says why: a Pod that you start yourself cannot use a Secret.",
  "A Pod with no Secret still starts, so the helper can do the tests.",
  "The shop starts too, with its password.",
  "This way is closed. But is it the only way? Daniel looks for one more.",
  more={"3": 0.7, "6": 0.5}),
 step("One more way: the disk",
  "In sentence 1 a server of the cluster with its disk, and a Pod on it; an arrow goes from the Pod to the disk. In sentence 2 a file on the disk opens: all Secrets of the cluster in rows, also shop-db. In sentence 3 the editor with look-node.yaml, the lines hostPath and path: /var/lib/etcd; no secretRef in it; the third gate lets it in. In sentence 4 the terminal: kubectl logs look-node -n shop --as=helper with two lines, DB_PASSWORD: ae38d2, red, and DB_PASSWORD: olive- (the file still has the old value too; the Pod prints only six signs). In sentence 5 the name Pod Security. In sentence 6 the terminal: kubectl label namespace shop pod-security.kubernetes.io/enforce=baseline with namespace/shop labeled. In sentence 7 the terminal: the old Pod look-node is deleted and comes again, with the answer forbidden: violates PodSecurity, green tick, and the two Pods of the shop, green. In sentence 8 three small signs in a row: new password, new value in the box, new start of the shop; the password in the old log gets a line through it, with the word ended.",
  "A Pod runs on a server. It can also ask for a folder on the disk of this server.",
  "But the cluster keeps all its Secrets in a file, and this file is on the disk of a server.",
  "So Daniel tries it as the helper. This Pod names no Secret, and the policy lets it in.",
  "The Pod reads the file, and both passwords of the shop stand there: the new one and the old one.",
  "The shop does not need this disk, so Daniel can forbid it. The ready rule for it is Pod Security.",
  "One label, a small note on the namespace, switches it on. Each namespace needs its own.",
  "Now the cluster refuses this Pod too, and the shop still starts.",
  "Both ways are closed. So he rotates the password one last time, because it stood in a log.",
  more={"2": 0.5, "4": 0.7, "7": 0.5}),
 step("Three questions in one picture",
  "One big map with three fields from the left to the right. In sentence 2 the field Who are you? with Person and Service account. In sentence 3 the field Can you do it? with Role and Role binding. In sentence 4 the field Is it good? with Admission control, Kyverno policy, and behind it Secret and Pod. In sentence 5 a light goes from the left to the right through all of it. In sentence 6 a sheet with the name Deployment goes past the policy, sand. In sentence 7 a sign \"administrator\" goes through all three fields, sand. In sentence 8 the two short lists of names.",
  "Look at the complete way of an order. It has three questions.",
  "Who are you? A person, or a program with its service account.",
  "Can you do it? A role says what, and a role binding says who.",
  "Is it good? Admission control asks the policy, and only then comes the Pod.",
  "The password is safe only if all three do their work.",
  "What stays open? A person who can make a Deployment goes around this policy.",
  "And an administrator can still read all of it.",
  "So these two lists must stay short.",
  more={"4": 0.5, "6": 0.5}),
 step("When is less enough?",
  "Three cases from top to bottom, each with its answer at the right at its sentence: one person, one server = a password manager and a file outside of Git; a small team = also a scan before each push; many people in one cluster = also small roles and a policy. In sentence 4 a scanner looks at two lines: a long key with a known form gets caught, and olive-pot goes through. In sentence 6 three small places: a repository, a pipeline, a cluster.",
  "Do you need all of this? Ask how many people can come near your password.",
  "One person and one server? A password manager and a file outside of Git are enough.",
  "A small team? Then a scanner also searches each change for passwords, before it leaves the laptop.",
  "But it knows only the form of common keys. Simple words such as olive pot can go through.",
  "Many people in one cluster? Then also use small roles and a policy.",
  "You meet these questions in a repository, in a pipeline, and in a cluster.",
  more={"4": 0.5}),
 step("Dos and don’ts",
  "Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.",
  "Rotate first and clean later, because you cannot reach each copy.",
  "Give each program its own user, because then the log can say who it was.",
  "Keep a list of the people who can start Pods, because they can read the Secrets there.",
  "Do not put a star into a role. It means all, also the things that come later.",
  "Do not begin with Deny, because a new rule can stop good work.",
  "And do not print a password, because many people can read a log."),
 step("The old password opens nothing",
  "Oskar in his greenhouse again. The phone, large: olive tree 89 euros, lemon tree 64 euros, lavender 6 euros, rosemary 4 euros, green. In sentence 2 the note pad of the opening: the old letters with a line through them and the word \"ended\", and the green key \"new\". At the sentences 3 and 4 the claim, large, in two lines. In sentence 5 the terminal, folder my-app: git log -p -S'DB_PASSWORD'. In sentence 6 a light goes over grey lines, and one line gets a question mark and then a new key.",
  "Oskar looks at his shop again. The prices are right, and he wrote to the twenty-six people.",
  "The old password still stands in the history, and it opens nothing.",
  "A deleted password still works until somebody changes it.",
  "So change it, give each person few rights, and let the cluster refuse what breaks your rules.",
  "Now it is your turn. Search the history of one repository for a password.",
  "If you find one, change it today, at the place where it opens something.",
  more={"3": 0.5, "4": 0.7}),
]

S = {
 "slug": "d64-concept", "lesson": "d64", "title": "Secrets, access and policies",
 "claim": "A deleted password still works. Change it, give each person few rights, and let the cluster refuse what breaks your rules.",
 "idea": "A plant shop deleted its password from the code one year ago, and a stranger still signs in with it. A lost house key shows the idea one time, in steps 7 and 8: to take the key off a list does not help, only a new lock does. After that, the story is only the work of Daniel: he finds the password in the history, ends it, gives the new one to the shop, looks who can read it, sees a helper go around the role with a Pod, and closes this way with a policy, and the way over the disk with a ready rule.",
 "map": [["The old password", "The lost key"], ["Delete it from the code", "Take the key off the list"], ["Rotate", "Put in a new lock"], ["RBAC", "Each person gets few keys"], ["Admission control and a policy", "A look into each bag at the front door"]],
 "limits": [
  "A lost key is one key. A leaked password has as many copies as people want. Step 8 says it.",
  "Greenleaf, Oskar, the helper, the twenty-six orders and the time in the log are inventions. The story does not say who used the old password, because the log cannot show it.",
  "All lines in the terminal come from runs (redo/brief/runs/d64). The passwords are inventions that a script makes new at each start, so another run has another number. The film shows only the first letters of the random ones.",
  "In the lab, Daniel plays the helper with the option --as=helper. A real helper signs in with an own name, and the cluster gives the same answers.",
  "The scripts sign-in.sh, set-password.sh and admin.sh belong to the lab. They call psql, the normal program for this database.",
  "The secret store in step 14 comes from the documentation. The lab does not start one.",
  "The policy stops one way: a Pod that a person starts and that uses a Secret. Pod Security stops a second one: a Pod that reads the disk of its server. In the lab, one server has the store of the cluster and all Pods. In a large cluster, the store is on servers of its own, but each server has the passwords of its own Pods. Step 27 names what stays open, and the page tests each case."],
 "poster": "1.96",
 "fine": ["nothing", "binding", "running"],
 "say": {"RBAC": "R back", "Kyverno": "kai-verno", "kubectl": "cube control", "openssl": "open S S L", "OpenBao": "open bow", "Oskar": "Oscar"},
 "view": {"open": [1], "analogy": [7, 8], "back": [8], "job": [2, 26], "where": [4, 12, 28], "when": [28], "dos": [29],
  "hard": {"deleted is not ended": [3, 4, 5, 6], "an open session goes on": [10], "a running program keeps the old value": [12, 13], "a role is a list, and a binding gives it": [15, 16, 18], "who starts a Pod reads the Secret": [19, 20], "the third gate reads the object": [21, 22, 23], "report first, then refuse": [24, 25], "a second way over the disk": [26]}},
 "steps": STEPS}
(F / "story.json").write_text(json.dumps(S, indent=1, ensure_ascii=False) + "\n"); (F / "commands.txt").write_text(CMDS)
print(OLD, "|", len(STEPS), "steps")
