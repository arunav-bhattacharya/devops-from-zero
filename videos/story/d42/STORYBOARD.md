# Settings: ConfigMap and Secret: storyboard

**Claim:** An app reads its settings when it starts, so a running copy does not see a changed setting.

**The idea:** The delivery of a book costs four euros, and after the next look it costs six. Two copies of the shop started before Sam changed the price, and one copy started after it. A restaurant with a printed menu and a chalk board shows one time, in steps 4 and 5, which guests see a new price. After that, the story is only the work of Sam: he learns how a setting gets into an app, repairs the shop with new copies, tries the same setting as a file, gives each change a name of its own, and puts a password into a Secret.

| Real thing | In the story |
|---|---|
| The setting in the environment of the app | The menu that is printed in the morning |
| The setting as a file | The chalk board on the wall |
| The ConfigMap | The book of prices in the office |
| The new start of a copy | A new menu from the printer |

## Where the comparison stops

1. A guest can read the chalk board at any time. An app sees a changed file only when it opens the file again, and many apps read it one time. Step 5 says this.
2. Adam, the prices, the two days, the night and the message of the support team are examples. Each terminal line comes from a real run on a laptop with kind and one node (redo/brief/runs/d42). For the night, the run deleted one Pod. In the run, minutes stood for the days, so the film leaves the column AGE out.
3. A phone can keep one connection, and then a second look goes to the same copy. In step 1, Adam's second look goes to another copy. The measured run used a new connection for each request.
4. The seconds in step 16 are from the test Mac. The documentation gives no fixed number.
5. The password blue-teapot-7 is invented. The shop only counts its characters. It calls no real payment service.
6. In the film, the shop has one file for its settings, shop-config.yaml, and one file bookshop.yaml. In the lab, each state is a file of its own.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Four euros, then six |  | 42 s |
| 2 | Sam asks each copy |  | 29 s |
| 3 | Before and after the change |  | 32 s |
| 4 | The menu and the chalk board |  | 24 s |
| 5 | The restaurant and the settings |  | 32 s |
| 6 | Why not in the image? |  | 29 s |
| 7 | What is a ConfigMap? |  | 28 s |
| 8 | What is an environment variable? |  | 22 s |
| 9 | What does envFrom do? |  | 28 s |
| 10 | The way of a setting |  | 29 s |
| 11 | Two days ago: configured |  | 24 s |
| 12 | Why does no copy start again? |  | 25 s |
| 13 | One copy goes, one comes |  | 25 s |
| 14 | The repair: rollout restart |  | 30 s |
| 15 | What is a mounted file? |  | 29 s |
| 16 | The file changes by itself |  | 29 s |
| 17 | A new name for each change |  | 32 s |
| 18 | A name that is not there |  | 30 s |
| 19 | What is a Secret? |  | 26 s |
| 20 | What is base64? |  | 28 s |
| 21 | What protects the password? |  | 28 s |
| 22 | When do you need which one? |  | 28 s |
| 23 | Dos and don’ts |  | 35 s |
| 24 | One price, and your turn |  | 32 s |

Total: about 11:38.

### 1. Four euros, then six

**Picture:** Adam at his kitchen table, his phone in his hand (cu6-table). The large phone is the app of Bookshop: the page of a travel guide with the line “Delivery”. At “four” the amount: 4.00 euros. At “again” the page loads, and at “six” the amount is 6.00 euros, red. Sign “Expected: 6 euros”, then “Wrong: 4 euros, then 6”. At “closes” the page goes away, and no order was made. Behind the scene: a split-flap board as in an old station, seen from the front, straight and large, with the words “Delivery, euros”. Its flap is stuck in the middle: the upper leaf shows the top of a 6, and the lower leaf still shows the foot of a 4 (or left and right half, as the plan says). The stuck flap is red. At “two of its three copies” three small lamps below the board: 4, 4, 6. At the title the cure: the same board with one clear number, 6.00, in green, the three lamps all 6, and the small line “all copies started again”.

1. Adam wants a travel guide from the bookshop. The delivery costs four euros.
2. He loads the page again, and now the delivery costs six.
3. He does not trust this shop, so he closes the page without his book.
4. Two days ago, the shop changed this price from four to six.
5. But two of its three copies still show the old price, and no error came.
6. An app reads its settings only when it starts, and these two started before the change.
7. The settings stand in a ConfigMap. After a change, start all copies again.
8. In this video, you give an app its settings, learn when a change arrives, and what a Secret hides.

### 2. Sam asks each copy

**Picture:** Sam at the left with his laptop. A message of the support team: “Two prices for one delivery: 4 and 6 euros”. The terminal: kubectl get pods -l app=bookshop, and the three lines with the columns NAME, READY and STATUS, all Running (leave AGE out). Then the window is clear, and the three commands with printenv come, each one with its answer: 4, then 6, then 4. The 4 is sand, the 6 is blue. At the last sentence the three copies stand as containers in a row, each one with a price tag: 4, 6, 4.

1. Sam is an engineer at the bookshop. The support team writes to him: two prices for one delivery.
2. The shop has three copies, and all of them are healthy.
3. With kubectl exec, Sam starts a command in each copy: printenv. It prints the settings.
4. The first copy says four, the second one says six, and the third one says four.
5. It is the same app from the same image. But it does not have the same price in each copy.

### 3. Before and after the change

**Picture:** A line of time from the left to the right. At “Monday” the mark of the change in the middle: a sheet with 4 that becomes 6, with the name shop-config. At “before” two containers stand left of the mark, each one with the tag 4 and the word “started last week”. At “night” one container right of the mark goes in: an old one with the tag 4 goes away, and a new one comes at the right with the tag 6. At sentence 5 the row of the three copies, and requests go to them one after the other: 4, 6, 4. At the last sentence the sheet shop-config with 6 in green, and a red question mark between it and the two old copies.

1. Why are they different? Sam looks at the time when each copy started.
2. He changed the price two days ago. Two copies are older than this change.
3. Last night, the third old copy went away, and Kubernetes made a new one. It has the new price.
4. For one day, all customers saw four euros, so nobody saw a fault.
5. Since last night, the price depends on the copy that answers.
6. The new price is in the cluster. But why do the old copies not see it?

### 4. The menu and the chalk board

**Picture:** Soft 3D: a restaurant at noon. On a table a printed menu with “Soup 4”. At the wall a chalk board with “Soup 4”. In a small office at the back an open book of prices. At sentence 2 a printer in the office gives out menus in the morning. At sentence 3 the cook writes 6 into the book, and at “board” a waiter changes the board: 6, green. At sentence 4 the guest at the table looks at the menu: 4, red. At the last sentence a new menu comes from the printer: 6, green.

1. Think of a restaurant. The office has a book with all prices.
2. In the morning, the menus are printed from this book.
3. At noon, the soup gets more expensive. A waiter writes the new price on the chalk board.
4. But the menu on the table still shows the price of the morning.
5. It shows the new price only when somebody prints it again.

### 5. The restaurant and the settings

**Picture:** The restaurant stays at the left, small. At the right flat, one after the other at its word, each pair lights up together: the book of prices and the sheet ConfigMap; the printed menu and a tag in the environment of a container; the chalk board and a file in the container; the printer and a new container. At sentence 5 a guest looks at the board, green, and an app stands with its back to its file, sand. At the last sentence the app turns and opens the file.

1. The book of prices is the ConfigMap. It keeps the settings for all copies.
2. The printed menu is a variable. An app gets it one time, when it starts.
3. The chalk board is a file. It can change while the app runs.
4. And a new menu from the printer is a new copy of the app.
5. One thing is different. A guest looks at the board again and again, but many apps do not.
6. An app sees a changed file only when it opens the file again.

### 6. Why not in the image?

**Picture:** One image as a closed crate with the name bookshop:1.4. At sentence 2 the same crate goes into two frames, “test” and “production”. At sentence 3 a sheet of settings lies beside each frame: test with DELIVERY_PRICE 0 (example), production with DELIVERY_PRICE 4. At sentence 4 the wrong way: the price is painted on the crate, and two different crates stand there, red: “tested” and “not tested”. At the last sentence the good way again, green: one crate, two sheets.

1. An image has the packed files of an app. Why does the price stand outside of it?
2. The bookshop builds one image. It runs in the test cluster first, and then in production.
3. Only the settings are different: the price, or the address of a database.
4. If the price is in the image, each new price needs a new image. Then you run what nobody tested.
5. So the image stays the same, and the settings come from outside.

### 7. What is a ConfigMap?

**Picture:** The big picture of the lesson begins here: at the left a sheet with the title shop-config. At “list” its three rows come one after the other: DELIVERY_PRICE "4", BASKET_HOST basket, PRICES_URL http://prices. At sentence 3 the editor with shop-config.yaml, lines 1 to 8, and kind: ConfigMap large. At sentence 4 the quotes around "4" get a mark. At the last sentence a magnifying glass on the sheet: each person in the team can read it, and a small password on it gets a red cross.

1. A ConfigMap is an object in the cluster. It is a small list of names and values.
2. The ConfigMap of the shop has the name shop-config, and it has three settings.
3. One of them is the price of a delivery. Its name is DELIVERY_PRICE, and its value is four.
4. The four stands in quotes, because each value in a ConfigMap is a text.
5. The list is not secret. So a password does not belong here.

### 8. What is an environment variable?

**Picture:** The big picture: at the right a container with the shop. At sentence 1 a small tag comes onto the container: DELIVERY_PRICE=4. At sentence 2 the app starts, and its hand takes the tag one time; the page shows “Delivery: 4 euros”. At sentence 3 a dark line of code: os.environ.get("DELIVERY_PRICE"). At sentence 4 a lock closes on the tag, and a 6 from outside bounces back, red. At the last sentence the container goes, a new one comes, and it has the tag 6, green.

1. How does the app get this value? The usual way is an environment variable.
2. It is a value with a name that a program gets when it starts.
3. In the code of the shop, one line reads DELIVERY_PRICE.
4. After the start, nobody outside can change this value.
5. Only a new container gets a new value.

### 9. What does envFrom do?

**Picture:** The editor with bookshop.yaml, only the lines 20 to 24. At “one by one” the old form for a moment: env with one name and one value, and more of them below. At “envFrom” the three lines envFrom, configMapRef, name: shop-config come in large. In the big picture three lines go from the three rows of the sheet to three tags on the container. At sentence 4 a fourth row comes onto the sheet, and a fourth tag comes at a new container. At the last sentence the Deployment file has only the name shop-config, and a second cluster has another sheet with the same name.

1. Now the two things need a link. It stands in the Deployment file, the plan for all copies.
2. You can name each setting there, one by one. The shop uses a shorter way: envFrom.
3. It says: take the full list shop-config, and make a variable from each row.
4. If the list gets one more row, the file of the shop does not change.
5. The Deployment file has only the name of the list, and no value.

### 10. The way of a setting

**Picture:** The full picture in three fields from the left to the right, each one with its word. Store: the sheet shop-config in the cluster. Fetch: the kubelet, a small helper on the server. Start: the container with its tags and the app. All signs are the same as in the steps before. The value 4 goes through the fields with the voice, and each field lights up at its word. At sentence 5 the way from the sheet to the container gets a gate, and the gate opens only for a new container. At the last sentence the sheet changes to 6, and the gate stays closed; the app still has 4.

1. Look at the full way of a setting. It has three parts: store, fetch, start.
2. Store: the ConfigMap stands in the cluster, and it waits.
3. Fetch: the kubelet, the helper on each server, reads the list before it makes a container.
4. Start: the container gets its variables, and the app reads them.
5. This way is open only at the start of a container.
6. A change in the store does not go this way by itself.

### 11. Two days ago: configured

**Picture:** A small sign “two days ago”. The editor with shop-config.yaml: at “four” the "4" goes out, red, and "6" comes in, green. Then the terminal: typed: kubectl apply -f shop-config.yaml, answer configmap/shop-config configured. At “configured” the word gets a blue mark. Then kubectl exec deployment/bookshop -- python delivery.py, answer Delivery: 4 euros. Beside it the sheet with 6 and the three containers with 4. At the last sentence between them the word “configured” stands only at the sheet.

1. Two days ago, Sam opened the file of the settings, and he changed the four to a six.
2. Then he sent it, with kubectl apply.
3. Kubernetes answered: configured. Sam read this as: done.
4. But the page of the shop still said four euros, and Sam did not look.
5. Configured means only: the new value is in the store. No copy started again.

### 12. Why does no copy start again?

**Picture:** The big picture. The controller of the Deployment (a small machine that goes in a circle) stands between the Pod template and the three copies. At sentence 2 its eye goes to the template only. At sentence 3 the template: image bookshop:1.4 and the name shop-config, with an equals sign to the one before. At sentence 4 the sheet at the left changes from 4 to 6, and the eye does not go there. At the last sentence a new image 1.5 comes into the template for comparison, and at once new copies come, small.

1. A new version of the shop gives you new copies. Why does a new price not do this?
2. The Deployment watches only its Pod template, the pattern for each copy.
3. In this template stands the name shop-config, but not the value.
4. The value changed, and the name did not. So the template is the same as before.
5. For the Deployment, nothing changed, and it does nothing.

### 13. One copy goes, one comes

**Picture:** The three containers with the tags 4, 4, 4. At “night” a server gets an update (a small sign), and the first container goes away. At “new” a new one comes, the gate of step 10 opens, and the tag 6 goes onto it. At sentence 3 the terminal: kubectl exec deployment/bookshop -- python delivery.py 20, with the answers 13 times Delivery: 4 euros and 7 times Delivery: 6 euros. At the last sentence the phone of Adam, small: 4.00, then 6.00.

1. In the night, a server got an update, so one copy went away.
2. Kubernetes made a new copy, and this one fetched the settings of today: six euros.
3. Now Sam asks the shop twenty times. Thirteen answers say four, and seven say six.
4. A restart of one copy did not make the fault. It only made the fault visible.
5. This is the shop that Adam saw.

### 14. The repair: rollout restart

**Picture:** The terminal: typed: kubectl rollout restart deployment/bookshop, answer deployment.apps/bookshop restarted. At sentence 3 the Pod template gets a small line: restartedAt, with a time. At sentence 4 the three copies change one after the other: a new one with the tag 6 comes, gets ready, and an old one with 4 goes. A counter below: 4 4 6, then 4 6 6, then 6 6 6. Then kubectl exec deployment/bookshop -- python delivery.py 20, answer 20 times Delivery: 6 euros, green. At the last sentence the two commands apply and rollout restart as a pair with a link between them.

1. All copies need a new start. Sam uses one command: kubectl rollout restart.
2. It does not stop the shop. It writes the current time into the Pod template.
3. So the template is different, and the Deployment makes new copies, one after the other.
4. Each new copy fetches the settings, and each one gets six euros.
5. Sam asks twenty times again. Twenty answers, and one price.
6. So these two commands belong together: apply for the list, and restart for the copies.

### 15. What is a mounted file?

**Picture:** The big picture with a small sign “namespace test”, and one test copy. The sheet shop-config at the left. At “folder” a folder /settings opens in the container, and the three rows become three files: DELIVERY_PRICE, BASKET_HOST, PRICES_URL. At sentence 3 the file DELIVERY_PRICE opens: 4. At sentence 4 the editor with bookshop-file.yaml, lines 24 to 30, with volumeMounts, mountPath: /settings and volumes, configMap. At the last sentence the container has both: the tag DELIVERY_PRICE=4 and the file with 4.

1. Is a new start necessary? Sam tests a second way with one copy, in a namespace for tests.
2. This time, the ConfigMap comes as a folder. Each name is a file, and each value is its text.
3. The file DELIVERY_PRICE has one character in it: a four.
4. This is a mounted file: it is in the container, but it comes from outside.
5. For the test, the copy gets the price two times: as a variable and as a file.

### 16. The file changes by itself

**Picture:** At the left the sheet of the namespace test: at “six” 4 becomes 6. In the container the tag 4 and the file 4. At sentence 2 a small clock begins, and the kubelet looks at the sheet from time to time. At “minute” the file becomes 6, green, and the tag stays 4, sand. The same container stands there all the time. Then the terminal: kubectl exec -n test deployment/bookshop-file -- python look.py, with environment: 4, file: 6, page: Delivery: 6 euros. At sentence 4 the app opens the file for each page. At the last sentence a second app read its file one time in the morning, and it still shows 4, red.

1. Sam changes four to six for this copy too, and then he only waits.
2. The kubelet looks at the list from time to time. After about one minute, the file says six.
3. It is the same container, with no new start. The variable still says four.
4. The page shows six, because this app opens the file again for each page.
5. An app that reads its file one time still shows the old price. So look at your app first.

### 17. A new name for each change

**Picture:** The editor. At sentence 2 the file shop-config-2.yaml comes, with the name shop-config-2 and the value "5". The sheet shop-config with 6 stays beside it. At sentence 3 bookshop.yaml: in the line name: shop-config the 2 comes in, green. At sentence 4 the controller looks at the template, sees the new name, and three new copies with 5 come. At sentence 5 the arrow back: the template with the old name, the old sheet is still there, and three copies with 6. At the last sentence below it the other way, red: one sheet, its value is written over, and the arrow back finds only the new value.

1. Next week, the delivery costs five euros, as an offer. Sam uses a safer way for this change.
2. He does not touch the old list. He writes a second one, with the name shop-config-2.
3. Then he writes the new name into the Deployment file.
4. Now the template is different, so new copies come without a restart command.
5. And an undo brings the old name back, and with it the old price.
6. With one list for all changes, an undo finds only the new value.

### 18. A name that is not there

**Picture:** The terminal: kubectl apply -f bookshop.yaml, answer deployment.apps/bookshop configured. Then kubectl get pods -l app=bookshop, four lines: three 1/1 Running, green, and one 0/1 CreateContainerConfigError, red. Beside it an empty container with an arrow to a dashed sheet shop-config-2. Then the window is clear: the last event of kubectl describe pod, with configmap "shop-config-2" not found large. At sentence 5 kubectl apply -f shop-config-2.yaml, answer configmap/shop-config-2 created, the dashed sheet gets full, and the new copies come. At the last sentence, below: kubectl rollout undo deployment/bookshop, and the three copies get the tag 6 again.

1. Sam sends the Deployment file. But he forgets to send the new list.
2. One new copy waits, and its status is CreateContainerConfigError.
3. The three old copies still work, so no customer sees it.
4. Which list is it? The command kubectl describe pod gives the reason: shop-config-2, not found.
5. Sam sends the list, and the copy starts by itself. The delivery costs five euros.
6. The offer starts only next week. So Sam uses undo, and the price is six again.

### 19. What is a Secret?

**Picture:** The big picture: under the sheet shop-config a second sheet comes, with a different edge and a key as its sign: Secret, shop-payment. At sentence 1 a payment service at the right asks: password? At sentence 3 the terminal: kubectl create secret generic shop-payment --from-env-file=payment.env, answer secret/shop-payment created. The file payment.env stands beside it with the note “not in Git”. At sentence 4 the lines envFrom with configMapRef and below it secretRef, name: shop-payment. The tag PAYMENT_PASSWORD comes onto the container, with dots in place of the value. At the last sentence a sheet with the question “Is the password safe now?”.

1. The shop needs one more setting: the password for its payment service.
2. For this, Kubernetes has a second kind of list, the Secret.
3. Sam makes it from a small file on his laptop. This file is not in Git.
4. The shop gets it in the same way: envFrom, and then the name of the Secret.
5. So a Secret works as a ConfigMap does. But how secret is it?

### 20. What is base64?

**Picture:** The terminal: kubectl get secret shop-payment -o yaml, only the lines data: and PAYMENT_PASSWORD: Ymx1ZS10ZWFwb3QtNw==. The value gets large. At sentence 3 typed: echo Ymx1ZS10ZWFwb3QtNw== | base64 --decode, answer blue-teapot-7, red. At sentence 4 two boxes: the text blue-teapot-7 and its base64 form, with an arrow in both directions, and no key at the arrow. At the last sentence a letter in an envelope of glass: the text can be read.

1. Sam reads the Secret back from the cluster. The password looks like a secret code.
2. This form has the name base64. It writes each text with simple letters, numbers and three signs.
3. But one command turns it back: base64, with the option decode. And there stands the password.
4. You need no key for this. So base64 is a way to write, and not a lock.
5. A person who can read the Secret can read the password.

### 21. What protects the password?

**Picture:** Three places from the left to the right, one after the other. First a person of the support team in front of two sheets: the terminal kubectl auth can-i get configmaps --as=support, answer yes, and kubectl auth can-i get secrets --as=support, answer no; a door closes in front of the Secret, green. Second the store of the cluster, etcd, as a disk: at “plain” the password can be read on the disk, red; at “encryption at rest” the disk shows only k8s:enc and noise, green. Third a Git repository: the file payment.env and a Secret file stop at its door, red cross.

1. Three things protect the password, and you must do all three.
2. First, few people can read it. The support team can see the ConfigMaps, but not the Secrets.
3. Second, the store. If nobody locks it, the password lies readable on the disk.
4. Encryption at rest mixes each Secret with a key, before Kubernetes writes it to the disk.
5. Third, Git. Never put a Secret file there, because each reader of the repository can decode it.

### 22. When do you need which one?

**Picture:** Four questions from the top to the bottom, each with its answer at the right. 1 “One short value?”: a variable from a ConfigMap, the tag. 2 “A long file, or a change with no new start?”: a mounted file, the folder. 3 “A password or a key?”: a Secret, the sheet with the key. 4 “One app on one computer?”: an .env file, no Kubernetes, with the note “not in Git”.

1. Which way do you take? Ask what kind of setting it is.
2. One short value, such as a price or an address? Take a variable from a ConfigMap.
3. A long file, or a value that changes while the app runs? Take a mounted file.
4. A password, or a key? Take a Secret, and protect it.
5. One app on one computer needs none of this. An env file is enough: a text file outside of Git.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason.

1. These rules help you with each setting.
2. Restart the copies after each change, because variables come only at the start.
3. Ask more than one copy for the value, because two copies can have two values.
4. Give each important change a new name, because then an undo brings the old value back.
5. Do not read configured as done. It says only that the list is stored.
6. Do not put a password into a ConfigMap, because all people in the team can read it.
7. Do not put a Secret file into Git, because base64 hides nothing.

### 24. One price, and your turn

**Picture:** Adam at his kitchen table again, with his phone. On the large phone the travel guide and “Delivery 6.00 euros”, green. At “again” the page loads, and the amount stays 6.00. At “orders” the button “Ordered”. Then the split-flap board of the opening in green: 6.00, and three lamps with 6. At the end, for the viewer: a list of settings, one row lights up, and beside it three boxes to choose from: restart, wait, new version.

1. In the evening, Adam looks at the travel guide one more time.
2. The delivery costs six euros. He loads the page again, and it still costs six.
3. The price is higher than his first one, but now it is clear. He orders the book.
4. A running copy keeps the settings of its start. So a change is ready only when all copies have it.
5. Now it is your turn. Choose one setting of your app.
6. Find out what must happen before a running copy sees a change.
