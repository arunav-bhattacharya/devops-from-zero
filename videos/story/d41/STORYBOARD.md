# A fixed name with a Service: storyboard

**Claim:** Pods come and go with new addresses, so other apps call the Service, which keeps its name.

**The idea:** The app of the bookshop shows a cookbook, but no price. The shop calls its price service at the address of one Pod, and this Pod went away in the night. A taxi company with one number shows one time, in steps 5 and 6, why nobody saves the number of a driver. After that, the story is only the work of Sam: he learns the parts of a Service, writes it, gives the shop the name, deletes the Pods for a test, breaks the selector on purpose, and closes the door for strangers.

| Real thing | In the story |
|---|---|
| The Service | The one number of the company |
| The Pods | The drivers, who change each shift |
| The label | The sign of the company on the car |
| The EndpointSlice | The list of the drivers who are free now |
| The name in the DNS | The entry in your phone: taxi |

## Where the comparison stops

1. At a taxi company, a person answers and chooses a driver. A Service has no person and no program in the middle: rules on each node send the connection to a Pod. Step 6 says this.
2. Sarah, the prices, the days, the three weeks and the message of the support team are examples. Each terminal line and each address comes from a real run on a laptop with kind and three nodes (redo/brief/runs/d41). For the night, the run took one node out with kubectl drain, as an update does it.
3. The shop and the price service are two small programs in Python. The basket is a Redis.
4. That a different app can get the old address is a possibility. Step 4 says “can”, and the picture has the note “Example”.
5. The two seconds in step 17 are from the test Mac, with an app that starts at once. The old addresses left the list 1.4 seconds later (3.4 seconds after the delete); the picture takes them out at once. Sam deletes both Pods at one time, as a test only.
6. In the film, the shop has one file, bookshop.yaml. In the lab, its two states are two files.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | No price for the cookbook |  | 42 s |
| 2 | Everything is healthy |  | 38 s |
| 3 | The address of last night |  | 38 s |
| 4 | What is a Pod address? |  | 32 s |
| 5 | One number for the taxi company | Taxi company | 25 s |
| 6 | The taxi company and the Service |  | 35 s |
| 7 | What is a Service? |  | 33 s |
| 8 | What is a selector? |  | 30 s |
| 9 | What is an EndpointSlice? |  | 35 s |
| 10 | What is the ClusterIP? |  | 23 s |
| 11 | What does kube-proxy do? |  | 32 s |
| 12 | What is the cluster DNS? |  | 32 s |
| 13 | What are port and targetPort? |  | 32 s |
| 14 | Name, choose, answer |  | 27 s |
| 15 | Sam writes the Service |  | 27 s |
| 16 | The shop calls the name |  | 25 s |
| 17 | The night again, on purpose |  | 31 s |
| 18 | One wrong letter |  | 34 s |
| 19 | What is a NetworkPolicy? |  | 32 s |
| 20 | Only the shop may call |  | 33 s |
| 21 | Which type do you need? |  | 26 s |
| 22 | Dos and don’ts |  | 37 s |
| 23 | Twenty-two euros, and your turn |  | 32 s |

Total: about 12:08.

### 1. No price for the cookbook

**Picture:** Sarah in a supermarket, a basket on her arm, her phone in her hand (cu3-market). The large phone is the app of Bookshop. From the first word it shows the scanned book: the cover of a cookbook, and under it the shelf price “here: 30 euros”. The picture of the place has no book, so the phone must show it at once. At “no price” the empty line of the price: “No price”. Sign “Expected: Bookshop: 22 euros”, then “Wrong: No price”. Behind the scene: an old telephone switchboard, seen from the front, straight and large. One cable with the name “shop” comes from the left, and its plug is in the socket 10.244.1.3. This socket is dead, and the plug is red. At “new address” a lamp goes on at another socket, 10.244.3.6, with the name “prices”, and nobody is connected to it. At the title the cure: the same switchboard has one wide socket with the name “prices” above it. The cable is in it, and behind it lines go to two copies, all in green.

1. In the supermarket, Sarah sees a cookbook for thirty euros.
2. She scans it with the app of the bookshop, because it often costs less there.
3. The app shows the book, but no price, so she buys it here.
4. The price service of the bookshop runs, and all its copies are healthy.
5. But in the night, one copy got a new address, and the shop still calls the old one.
6. No alarm rang, because a new address is normal in Kubernetes.
7. The cure is a Service: one fixed name in front of all copies.
8. In this video, you put a Service in front of your Pods, call it by name, and choose its callers.

### 2. Everything is healthy

**Picture:** Sam at the left with his laptop. A message of the support team: “Books have no price in the app”. The terminal: kubectl get pods. The answer: one basket, three copies bookshop, two copies prices, all 1/1 Running, green. Then the terminal is clear, and: kubectl exec deployment/bookshop -- python book.py, and the answer: Cookbook: no price, red. At the last sentence two green blocks, “shop” and “prices”, and between them a line that is open in the middle, red.

1. Sam is an engineer at the bookshop. This morning, the support team writes to him.
2. Many customers see books with no price.
3. kubectl get pods lists the Pods. A Pod is the thin box around one copy of an app.
4. The shop has three copies, and the price service has two. All of them are ready.
5. With kubectl exec, he starts a command in one copy. It opens the page of the cookbook.
6. The answer is: no price. But the page comes, so nobody got an error or an alarm.
7. Each part is healthy, but one part does not find the other.

### 3. The address of last night

**Picture:** The terminal: kubectl logs deployment/bookshop --tail=2, and the line: no price from http://10.244.1.3:8000: <urlopen error timed out>. The address gets a red mark at “address”. At sentence 3 the editor with the setting PRICES_URL and the value http://10.244.1.3:8000, beside it a small calendar: three weeks ago. Then the terminal: kubectl get pods -l app=prices -o wide, two lines, the column IP large: 10.244.3.6 and 10.244.3.2. At “none” a red cross between the address of the setting and the two addresses. At sentence 6 two servers as racks: the first one has the sign “update”, its Pod 10.244.1.3 goes away, and a new Pod 10.244.3.6 comes on the second server.

1. What did the shop try? Sam reads its log, with kubectl logs.
2. It has the address of the price service, and then: timed out. Nobody answered.
3. This address stands in the settings of the shop. A colleague wrote it there three weeks ago.
4. Now Sam asks for the addresses of today: kubectl get pods, with minus o wide.
5. Both copies of the price service are there, but none has the address from the settings.
6. The cluster is a group of servers. One got an update, so Kubernetes made a new Pod on another.
7. The shop calls a Pod that does not exist any more.

### 4. What is a Pod address?

**Picture:** One Pod as a container with a tag 10.244.1.3. A line comes from another Pod to this tag, green. At “goes” the Pod and its tag go away together, and the line ends in an empty place, red. A new Pod prices comes beside it with its own tag 10.244.3.6. At sentence 4 three small signs, one after the other: new version, update of a server, fault. At sentence 5 a different app, “newsletter”, comes and gets the tag 10.244.1.3, and the old line now ends at the wrong app, red, with the small note “Example”. At the last sentence a settings file with the address, and a red cross.

1. Each Pod gets a number in the network of the cluster: its address. Other Pods call it there.
2. The address belongs to this one Pod. When the Pod goes, its address goes too.
3. The new Pod does the same job, but it gets another address.
4. And Pods go often: with each new version, each update of a server, and each fault.
5. It can get worse: one day, a different app can get the old address.
6. So never write the address of a Pod into your settings.

### 5. One number for the taxi company

**Picture:** Soft 3D: a street in the evening, three taxis with the same sign on the door, and a small office of the company. A person with a phone at the front. At sentence 1 the drivers change: one goes home, another one gets in. At sentence 2 the phone calls one driver, who sits at home, red cross. At sentence 3 the phone shows one entry: Taxi. At sentence 4 a list in the office with two free drivers, and one of the taxis drives to the person, green.

1. Think of a taxi company in your town. Its drivers change with each shift.
2. If you save the number of one driver, you can call a person who is at home.
3. So you save the number of the company: one entry with the name taxi.
4. The company knows which drivers are free now, and it sends one of them.
5. You never ask who drives tonight.

### 6. The taxi company and the Service

**Picture:** The taxi company stays at the left, small. At the right flat, one after the other at its word: two Pods prices (the drivers), the Service prices (the one number), the label app: prices (the sign on the door), the EndpointSlice (the list of free drivers), the name in the DNS (the entry taxi). Each pair lights up together. At sentence 5 the person in the office. At the last sentence the middle of the Service is empty: only two racks with a small sheet of rules, and a line goes over them directly to a Pod.

1. The drivers are the Pods, and the one number of the company is the Service.
2. The sign on the car shows its company. In Kubernetes, this sign is a label.
3. The list of the free drivers has a name too: the EndpointSlice.
4. The DNS is the address book of the network. A name in it is the entry taxi in your phone.
5. One thing is different. At the company, a person answers and chooses a driver.
6. A Service has no person and no program in the middle. Rules on each server do this job.

### 7. What is a Service?

**Picture:** The big picture of the lesson begins here: at the left the shop (container, name bookshop), at the right two Pods prices. Below, for this sentence only, two cards: “On a Linux server: a service is a program that runs” and “In Kubernetes: a Service is a fixed name, and no program”. At “object” the Service comes between them as a wide sign with the name prices, and under it an address 10.96.192.174. At sentence 3 a call goes from the shop to the name and on to one of the Pods. At sentence 4 one Pod goes and another one comes, and the sign does not move. At sentence 5 below it the same picture, small: the shop, the sign basket, the database basket, green. At the last sentence the sign prices is only a dashed empty place, red.

1. So far, a service was a program that runs. In Kubernetes, a Service is an object, and no program.
2. It gives a group of Pods two things that do not change: a name and an address.
3. Here, the name is prices. The shop calls this name, and one of the Pods answers.
4. Pods can come and go behind the name, and the shop does not see it.
5. The basket of the shop has a Service already, so the shop always finds it.
6. But the price service never got one.

### 8. What is a selector?

**Picture:** The big picture. The sign of the Service gets a question on a card: app: prices? At “label” each Pod shows its label: two Pods with app: prices, one Pod with app: basket. At sentence 3 the two with app: prices get a green mark; beside them, small, the Pod template of the Deployment with the same label. At sentence 4 the basket stays grey, outside of the group. At sentence 5 a third Pod comes with app: prices, and the frame of the group opens for it.

1. How does the Service know its Pods? You do not give it a list of names.
2. You give it a question: which Pods have the label app, prices? This is the selector.
3. Both copies have this label, because it stands in the template of their Deployment.
4. The Pod of the basket has a different label, so it does not belong to the group.
5. And a new Pod brings the label with it, so it belongs to the group from its start.

### 9. What is an EndpointSlice?

**Picture:** The big picture with a sheet beside the sign: the title EndpointSlice, two rows: 10.244.3.6 ready, 10.244.3.2 ready, both green. At sentence 1 a controller (a small machine that goes in a circle) looks at the Pods and writes the rows. At sentence 4 the mark of the second row goes to “not ready”, sand, and a call goes only to the first Pod; then it is ready again. At sentence 5 the first Pod goes, its row goes out, a new Pod comes with the row 10.244.1.7. At the last sentence a magnifying glass on the sheet.

1. Who asks this again and again? A controller: a program that compares and repairs, all the time.
2. It writes the answer into a list, the EndpointSlice. An endpoint is the address of one Pod.
3. Two Pods fit now, so the list has two addresses.
4. Each one has a mark: ready, or not ready. Calls go to those that are ready.
5. A Pod goes, and its address goes off the list. A new Pod comes, and its address comes in.
6. You never write this list. But read it first when a Service does not answer.

### 10. What is the ClusterIP?

**Picture:** The address 10.96.192.174 under the sign prices gets large, with the word ClusterIP. At sentence 2 the Pods behind it change two times, and the address stays. At sentence 3 all racks and all Pods show their own address, and none has this one; a small question mark. At sentence 4 the frame of the cluster: a call from a Pod in it arrives, green; a call from a laptop outside stops at the frame, red. At the last sentence the way from the address to the Pods is only a dashed line with a question mark.

1. The ClusterIP is the address of the Service itself.
2. It stays the same as long as the Service exists.
3. But no server and no Pod has this address, and no program listens there.
4. It works only in the cluster. A laptop outside cannot call it.
5. So how does a call to this address get to a Pod?

### 11. What does kube-proxy do?

**Picture:** Two servers as racks, on each one a small helper with the name kube-proxy. At sentence 2 a sheet goes from the Service and the EndpointSlice to each helper, and each helper writes rules into its rack (Linux). At sentence 3 one rule large: “to 10.96.192.174:80”, an arrow, “10.244.3.6:8000 or 10.244.3.2:8000”. At sentence 4 one address of the list changes, and the rule changes too. At sentence 5 a call goes from the shop over the rule to a Pod, and the helper stands beside the way, not in it. At the last sentence one line stays connected to one Pod while three calls go over it.

1. On each server stands a small helper with the name kube-proxy.
2. It reads the Services and their lists, and it writes rules into Linux, the system of the server.
3. A rule says: a call to this address goes to one of these two Pods.
4. When the list changes, kube-proxy writes the rule again.
5. The call itself goes directly from the shop to a Pod, and not through kube-proxy.
6. A connection is an open line between two programs. Each new one gets a Pod at random.

### 12. What is the cluster DNS?

**Picture:** The big picture. The shop has a card with the name prices. At sentence 2 a DNS server comes into the cluster with the sign CoreDNS. At sentence 3 the question “prices?” goes from the shop to it, and the answer 10.96.192.174 comes back, green. At sentence 4 two frames: default, with the shop and the Service, and test, with one Pod. In default the short name works, green. In test the short name has a red cross, and then prices.default has a green tick. At the last sentence two clusters, “test” and “production”, each one with another address, and the same line http://prices in both files.

1. One thing is missing: the shop calls a name, and not an address.
2. For this, the cluster has a DNS server of its own. In most clusters, CoreDNS does this job.
3. The shop asks for prices, and the ClusterIP comes back.
4. A namespace is a folder for objects. In the same one, the short name is enough for all Pods.
5. From another namespace, you also say where the Service is: prices dot default.
6. And the same name works in each cluster, also when all addresses are different.

### 13. What are port and targetPort?

**Picture:** Three things in a row: the shop, the sign of the Service, one Pod prices. At sentence 1 a card: “A port: the number of one program at an address”. At sentence 2 the door of the Pod gets the number 8000, with the word targetPort. At sentence 3 the sign gets the number 80, with the word port. At sentence 4 the card of the shop: http://prices. A call goes to 80, and from there to 8000. At sentence 5 the door of the Pod changes to 9000, one line in the Service changes with it, and the card of the shop stays. At the last sentence the door is 8000, but the Service says 8080: the list has two green addresses, and the call bounces back, red.

1. A port is the number of one program at an address. A Service has two ports.
2. The app in the Pod listens on port eight thousand. In the Service, this is the targetPort.
3. The Service itself has the port eighty, the normal port for the web.
4. So the shop writes only the name, and no number.
5. When the app gets another port, Sam changes one line in the Service, and no caller.
6. But when the targetPort is wrong, the list looks good, and each call is refused.

### 14. Name, choose, answer

**Picture:** The full picture in three fields from the left to the right, each one with its word. Name: the shop, the cluster DNS (CoreDNS), the Service prices. Choose: the selector, the EndpointSlice, the rules of kube-proxy. Answer: Pod prices 1, Pod prices 2. All signs are the same as in the steps before. A call goes through the fields with the voice, and each field lights up at its word. At the last sentence but one, “22 euros” goes back to the shop. At the last sentence the two Pods change, and the first field stands still.

1. Look at the full way of one call. It has three parts: name, choose, answer.
2. Name: the shop asks the cluster DNS for prices, and it gets the fixed address.
3. Choose: the selector finds the Pods, the list has their addresses, and a rule takes one.
4. Answer: this Pod gets the call, and it sends the price back.
5. The Pods change all the time. But the shop sees only the name.

### 15. Sam writes the Service

**Picture:** The editor with prices-service.yaml, ten lines, they come in groups at their words: kind: Service and name: prices; selector app: prices; port: 80 and targetPort: 8000. Then the terminal: typed: kubectl apply -f prices-service.yaml, answer service/prices created. Then kubectl get service prices, with 10.96.192.174 and 80/TCP. Then the window is clear, and typed: kubectl get endpointslices, only the line of prices: 10.244.3.6,10.244.3.2. Beside it the two Pods with the same addresses, and a green line from each address to its Pod.

1. Now Sam writes the file for the price service. It has only ten lines.
2. The kind is Service, and the name is prices.
3. Then comes the selector, with the label of the Pods, and then the two ports.
4. He sends the file with kubectl apply.
5. The command kubectl get service shows the fixed address.
6. And kubectl get endpointslices shows the list: two addresses, those of the two Pods.

### 16. The shop calls the name

**Picture:** The editor with bookshop.yaml, the setting PRICES_URL. The value http://10.244.1.3:8000 goes out, red, and http://prices comes in, green. The setting BASKET_HOST: basket stands above it, unchanged. Then the terminal: kubectl apply -f bookshop.yaml, answer deployment.apps/bookshop configured. Three copies of the shop change one after the other, small. Then kubectl exec deployment/bookshop -- python book.py, and Cookbook: 22 euros, green.

1. The shop still has the old address, so Sam opens its file: bookshop dot yaml.
2. He takes the address and the port out of the setting, and he writes the name.
3. He sends this file too. The setting stands in the template, so all copies of the shop change.
4. Then he opens the page of the cookbook again.
5. Twenty-two euros. The price is back.

### 17. The night again, on purpose

**Picture:** Sam, and a small sign “yesterday: 22 euros too”. The terminal: typed: kubectl delete pod -l app=prices, with two lines pod ... deleted. Beside it the EndpointSlice as the sheet: at first 10.244.3.6 and 10.244.3.2 ready; at sentence 3 both marks go to not ready; at sentence 4, on a small clock at 2 seconds, two new rows 10.244.1.7 and 10.244.3.9 come and get ready, and the old rows go out. Then kubectl exec deployment/bookshop -- python book.py, and Cookbook: 22 euros, green. At the last sentence the sign prices over the new Pods, and the words “new Pods, new addresses, same name”.

1. But last week, the price was there too. So Sam makes the night again, on purpose.
2. He deletes both Pods of the price service, with kubectl delete pod and the label.
3. At once, the list marks the two old addresses as not ready.
4. After about two seconds, two new Pods are ready, and the list has their addresses.
5. Sam opens the page: twenty-two euros. He changed no setting.
6. The Pods are new, the addresses are new, and the name is the same.

### 18. One wrong letter

**Picture:** The editor with prices-service.yaml, the line app: prices. At “price” the last letter goes out: app: price, no red mark yet. The terminal: kubectl apply -f prices-service.yaml, answer service/prices configured. Beside it the sign prices with its address, all looks well. Then python book.py: Cookbook: no price, red. Then kubectl get endpointslices, the line of prices: <unset> <unset>, red, and the sheet EndpointSlice with no row. The two Pods stand there with app: prices, green and healthy, but no line goes to them. At the last sentence the letter comes back, and two rows come into the list, green.

1. What if one letter in the selector is wrong? Sam tries it: price in place of prices.
2. Kubernetes accepts the file, because a label can be any word.
3. The Service is there, with its name and its address. Nothing looks wrong.
4. But the shop has no price again.
5. The list shows the reason: it is empty, because no Pod has this label.
6. So when a Service does not answer, look at its list before you look at the network.
7. Sam corrects the letter, and the two addresses are back.

### 19. What is a NetworkPolicy?

**Picture:** The big picture: the shop, the sign prices, two Pods. At sentence 2 a new Pod comes, grey, with the name stranger. The terminal: kubectl run stranger --image=bookshop:1.3 --rm -i --restart=Never --quiet -- python calls.py, answer 22 euros. A line goes from the stranger to a Pod prices. At sentence 4 many lines between all Pods of the cluster. At sentence 5 the Pods have the name payments for a moment, and the line of the stranger is red. At the last sentence a door with a list stands in front of the two Pods, and the list is still empty.

1. The name helps the shop. But it helps each other app in the cluster too.
2. Sam starts a test Pod with the name stranger. It has nothing to do with the shop.
3. The stranger asks for the price, and gets it.
4. With no rule, each Pod in the cluster can call each other Pod.
5. For the prices of books, this is not so bad. For payments, it is.
6. The answer is a NetworkPolicy: a list of the allowed callers for a group of Pods.

### 20. Only the shop may call

**Picture:** The editor with prices-callers.yaml. At sentence 2 the lines podSelector, app: prices get large, and in the picture the door in front of the two Pods. At sentence 3 the lines from, app: bookshop, port: 8000, and the name bookshop comes onto the list of the door. The terminal: kubectl apply -f prices-callers.yaml, answer networkpolicy.networking.k8s.io/prices-callers created. Then the stranger again: no answer from prices: timed out, red; its line stops at the door. Then python book.py: Cookbook: 22 euros, green; the line of the shop goes through. At the last sentence a cluster with no guard at the door: the list hangs there, and the stranger goes in, red.

1. Sam writes the file prices-callers dot yaml. It has two labels.
2. The first one says whose door this is: the Pods with the label app, prices.
3. The second one says who can come in: app, bookshop, on port eight thousand.
4. He sends the file, and the door is closed for all others.
5. The stranger asks again, and it gets no answer: timed out.
6. The shop asks, and it gets its price.
7. Kubernetes only stores this list. The cluster network must apply it, so test the closed door.

### 21. Which type do you need?

**Picture:** Four questions from the top to the bottom, each with its answer at the right. 1 “Other apps in the cluster?”: ClusterIP, the normal type, a frame with a line inside it. 2 “You, for a short test?”: NodePort, a door with a number on each rack. 3 “Customers on the internet?”: LoadBalancer, a cloud with an address outside. 4 “Two containers on one computer?”: Docker Compose, the names shop and prices, no Kubernetes.

1. Who must reach your app? The answer gives you the type of the Service.
2. Only other apps in the cluster? Then take ClusterIP. This is the normal type.
3. You, for a short test from outside? NodePort opens one port on each server.
4. Customers on the internet? LoadBalancer asks your cloud for an address outside.
5. And two containers on one computer need none of this. Docker Compose gives them names too.

### 22. Dos and don’ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason.

1. These rules help you with each Service.
2. Call an app by the name of its Service, because its Pods get new addresses.
3. Look at the EndpointSlice first, because an empty list shows a wrong label.
4. Give each app a label of its own, because two apps with one label get mixed calls.
5. Do not copy a Pod address into a setting, because it is right only today.
6. Do not trust a Service only because it exists. Kubernetes does not check its selector.
7. Do not leave an important app open, because each Pod in the cluster can call it.

### 23. Twenty-two euros, and your turn

**Picture:** Sarah in the supermarket again, with her phone. On the large phone the cookbook and “22 euros”, green, and at “orders” the button “Ordered”. Then the switchboard of the opening in green: the wide socket prices with the cable, and behind it the lines go to two Pods; at “new Pods” both Pods change, and the cable stays. At the end, for the viewer: a settings file, a search field with “10.”, one line lights up, and the address becomes a name.

1. On Saturday, Sarah wants the same cookbook as a gift, and she scans it again.
2. The app shows twenty-two euros, so now she orders it at the bookshop.
3. Since then, the price service got new Pods and new addresses. The shop did not see it.
4. Pods come and go. So call the Service, because its name stays.
5. Now it is your turn. Search your settings for an address that begins with ten.
6. Do you find one? Then ask if a name can stand there.
