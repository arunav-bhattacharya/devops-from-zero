"""The film script of d44, "One door for all apps". Run: python3 redo/brief/gen/d44_story.py  (writes videos/story/d44/story.json and commands.txt)
The outputs in the pictures come from redo/brief/runs/d44/film.log."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d44"
S = []
def step(title, picture, *lines, more=None, open=None):
    s = {"title": title, "picture": picture}
    if open: s["open"] = open
    if more: s["more"] = {str(k): v for k, v in more.items()}
    s["lines"] = list(lines); S.append(s)


step("The door that nobody renewed",
     "Nora at her kitchen table with opened letters, her phone in her hand (cu7-kitchen). At “letter” one letter comes to the front: “Bookshop. Invoice 1042: 40 euros. Pay by Friday”. The large phone opens the page “Invoice 1042”; at “warns” the red page of a browser: “This connection is not safe”. Sign “Expected: Invoice, 40 euros”, then “Wrong: One door forgotten”. Behind the scene: a long house with fourteen equal front doors in two rows, straight and large. At “certificate” each door gets a small card with a date. At “thirteen” thirteen cards turn green. At “forgot” the last card, at the door “invoices”, turns red: its date is over. At the title the cure: the same house with one wide door in the middle, one green card, and a hall with fourteen signs behind it.",
     "A letter from an online bookshop says: by Friday, Nora must pay forty euros.",
     "She wants to see the invoice. But her phone warns her: this page is not safe.",
     "The shop has fourteen apps, and each one has its own public door. All other pages open.",
     "Each door needs a certificate, an identity card with a last day.",
     "The team renewed thirteen of them, and forgot one: the card at the door of the invoices.",
     "The cure is one door for all apps, with one certificate.",
     "In this video, you build this door, test a new version with a few users, and keep files safe.",
     open={"problem": "The shop has fourteen public doors with fourteen certificates. One was forgotten, so a customer cannot see her invoice.",
           "topic": "One door for all apps",
           "promise": "You build one door for all apps, test a new version with a few users, and keep files safe."})

step("A door that works only inside",
     "Sam at the left with his laptop. In the middle the cluster as one large frame with two servers. In it, at “Pod”, a small box with the invoice app; at “Service” the sign “invoices” in front of it, with its address 10.96.x.x (the number of the notes). At sentence 4 a call goes from another Pod to the sign and to the app, and the answer comes back, green: “Invoice 1042: 40 euros”. At “laptop” the terminal: curl to the same address, and its line “Connection timed out”; the call stops at the frame of the cluster, red. At “room number” a small room door with the number 12. At the last sentence Nora stands outside of the frame, small, with her phone.",
     "Sam is an engineer at the bookshop. All apps of the shop run in a cluster, a group of servers.",
     "The invoice app lives there in a Pod, the thin box around one copy of an app.",
     "In front of it stands a Service, which gives the app a fixed name and a fixed address.",
     "Sam calls this address from another Pod in the cluster, and the invoice comes: forty euros.",
     "Then he calls the same address from his laptop. Nobody answers.",
     "This address is private: it works only in its own network. It is like the number of a hotel room.",
     "And Nora sits at home, outside of this network.")

step("A way in from outside",
     "The same cluster at the right, Nora at the left with her phone. At “public address” a number comes between them: 203.0.113.24, blue. At “servers of the shop” the two servers show only private numbers (10.0.1.5, 10.0.1.6), and a wall stands before them. At “type LoadBalancer” an editor with the file of the Service, only the lines “kind: Service”, “name: invoices”, “type: LoadBalancer”. At “starts” a machine of the cloud comes in the wall: the load balancer, with the public number on it. At “passes” a call goes from Nora through it to a server and to the invoice app, and the answer comes back, green. At the last sentence the row stands large: one Service, one load balancer, one public address.",
     "Nora's phone needs a public address: a number that exists only one time in the world.",
     "The servers of the shop have none, on purpose. So nobody outside can call them directly.",
     "Sam rents these servers from a cloud. So he asks the cloud for a way in.",
     "In the file of the Service, he writes the type LoadBalancer.",
     "The cloud starts a load balancer: a machine with a public address, in front of the shop.",
     "It takes each call from outside, and passes it on to the servers.",
     "This is a good way for one app: one Service, one load balancer, one public address.")

step("Fourteen apps, fourteen doors",
     "The wall of the step before, seen from the front. At sentence 1 one load balancer with the sign “shop”; then “search”, “payments” and “help” come beside it. At sentence 3 the terminal: kubectl get services, with the columns NAME, TYPE, EXTERNAL-IP and five of the fourteen lines (notes), with “...” between them. At “fourteen” the wall is full: fourteen equal doors in two rows, each with its own number. At “two cents” a small bill at one door: “2.25 cents for one hour”; at “sixteen dollars” the bill says “16 dollars for one month”; at “two hundred” fourteen bills fall on one pile: “230 dollars”. The small note “Price of one cloud, December 2026, with no traffic”. At the last sentence Sam with fourteen keys.",
     "At first, the bookshop had one app, the shop itself, and one door. This was fine.",
     "Then came the search, the payments and the help pages. Each team did the same for its app.",
     "Now kubectl get services shows fourteen load balancers, with fourteen public addresses.",
     "In one large cloud, such a door costs a little more than two cents for each hour, day and night.",
     "This is about sixteen dollars in a month. Fourteen doors cost two hundred thirty.",
     "But the money is the smaller problem. Somebody must look after fourteen doors.")

step("Fourteen last days",
     "One door large. At “certificate” a card with a seal: “invoices.bookshop.example”, “last day: 30 November”. At “encrypts” a text goes in clear letters into the door and comes out as signs that nobody can read. At “fourteen last days” a calendar with fourteen marks on different days. At “thirteen lines” the list of the team as a sheet, lines 1 to 13 with small ticks; at “later” an empty line 14 with a yellow frame. At “curl” the terminal: curl https://invoices.bookshop.example/1042 and its line (notes): certificate has expired. At the last sentence the card turns red.",
     "Each public door speaks HTTPS. First, it shows its certificate. Then it encrypts all messages.",
     "To encrypt means to change a text with a secret, so that nobody on the way can read it.",
     "And the certificate is a small signed file. It has the name of the door, and a last day.",
     "So fourteen doors have fourteen last days, and each one comes on a different date.",
     "The list of the team has only thirteen lines. The invoice app came later, and nobody added it.",
     "Sam opens Nora's page with curl, a tool that shows text. It says: certificate has expired.",
     "Its last day was yesterday. The app is healthy, but no browser trusts its door.")

step("One entrance for all rooms",
     "Soft 3D: a museum, open at the front, with an entrance hall and rooms behind it. At “one entrance” the one door to the street; the other walls have no door. At “guard” a guard with an identity card at the jacket. At sentence 3 a visitor comes and speaks: “The paintings, please”. At “signs” a board on the wall with lines: “Paintings: left”, “Coins: right”. The visitor walks to the left room. At sentence 5 a second visitor goes to the right room. At the last sentence a new room is built at the end of the hall, and one new line comes on the board: “Maps: straight on”.",
     "A museum has many rooms. But it does not give each room a door to the street.",
     "It has one entrance. A guard stands there, with an identity card.",
     "A visitor comes and says: the paintings, please.",
     "The guard reads the signs on the wall. Paintings, to the left. So the visitor goes left.",
     "The next visitor wants to see the old coins. It is the same entrance, but a different sign.",
     "Then the museum builds a new room. It needs a new sign, but no new entrance.")

step("The museum and the shop",
     "The museum stays at the left, small. At the right flat, each pair lights up together at its word: the entrance and one public door in the wall of the cluster; the card of the guard and one certificate; a sign and one line “invoices: to the invoice app”; the store in the cellar and a disk that stands under the apps. No technical name stands at the right yet. At “closed” the entrance gets a red bar, and all rooms go dark. At the last sentence a second guard comes to the entrance, green, and at the right a second small box beside the first one at the door.",
     "The entrance is the one public door of the shop, and the rooms are its apps.",
     "One guard needs one card. So one door needs one certificate.",
     "A sign on the wall is a rule: who asks for this app goes there.",
     "While a room is rebuilt, its pictures stay safe in the cellar. An app needs this too.",
     "One thing is a danger. When the only entrance is closed, all rooms are closed.",
     "So the shop will need a second guard. And the guard is a program. How does it know the way?")

step("What a request says",
     "One request as a sheet of paper, large, with two lines: “GET /1042” and “Host: invoices.bookshop.example”. At “path” the word /1042 gets a blue mark, at “host” the name in the second line. At “copies” the address line of Nora's browser, https://invoices.bookshop.example/1042, and both parts fly from it to their places on the sheet. At sentence 6 a second sheet beside it: “GET /” and “Host: shop.bookshop.example”; only the changed words are blue. At the last sentence both sheets go to the same number, 203.0.113.24, and the word after “Host” stays readable on each.",
     "Look at the text that Nora's phone sends. It is a request: a question to a web server.",
     "It has some lines, and two of them are important here.",
     "The first line says GET: give me. Then comes the path, /1042: the invoice that she wants.",
     "The second one has the host: the name invoices.bookshop.example.",
     "The browser takes both from the address of the page, and writes them into each request.",
     "Now a customer opens the start page of the shop. The path is only a slash. The host is different.",
     "Even when both requests go to the same address, their text still says which app they want.",
     more={5: .4})

step("One line for each app",
     "In the middle one door. Beside it a list with two empty lines. At “line one” it gets “invoices.bookshop.example → invoices”, at “line two” “shop.bookshop.example → bookshop”. At sentence 3 the sheet with the host invoices comes to the door, a mark goes down the list and stops at line one, and the sheet goes to the box “invoices”. At sentence 4 the sheet with the host shop goes to the box “bookshop”. At “help” a third sheet comes with “Host: help.bookshop.example”: the mark goes down the list and finds nothing, and the sheet comes back with “404 Not Found”, sand. At sentence 6 a small address book: three names, and behind each the same number 203.0.113.24. At the last sentence a third line comes into the list: “help.bookshop.example → help”.",
     "So the door needs a list. Each line has a host, and the Service for it.",
     "Line one: invoices goes to the Service invoices. Line two: shop goes to the Service bookshop.",
     "Be the door for a moment. A request has the host invoices. Line one fits, so it goes there.",
     "The next one has the host shop. Line two fits.",
     "Then comes the host help. No line fits, so the door answers four hundred four: not found.",
     "In DNS, the address book of the internet, all these names now have the same public address.",
     "And a new app is one more line in the list, and no new door.",
     more={3: .4, 5: .3})

step("Who reads the list?",
     "The list alone, and a request that lies before it: nothing moves. At “program” a small box comes between the request and the apps; at “proxy” its name, blue. It takes the sheet, reads it, goes to the app, and brings the answer back; the three moves come at “takes”, “asks” and “brings”. At sentence 4 fourteen teams (small figures) stand in a row before one single file, sand. At sentence 5 fourteen small files lie beside each other, one for each team, and each goes with “kubectl apply” to the cluster. At the last sentence two empty cards in the cluster: “the door” and “one line of the list”, beside the known cards “Service” and “Deployment”.",
     "A list moves nothing. A program must stand at the door and read each request.",
     "Such a program is a proxy. It takes the request, asks the right app, and brings the answer back.",
     "And who writes the list? Fourteen teams have an app, and each team must change its own line.",
     "If the list is one file, all teams wait for each other, and one mistake hits everybody.",
     "The teams already have a better way: one file for each thing, sent with kubectl apply.",
     "So the door and each line of the list must be objects in the cluster, as a Service is.")

step("Two new words for the cluster",
     "At the left an editor with gateway.yaml, only the line “kind: Gateway”. At “fields” a small card “kind: Service” with its fields “selector” and “ports”. At “refuses” the terminal: kubectl apply -f gateway.yaml and the last words of the answer (notes): no matches for kind \"Gateway\". At “learn” a sheet with the title “Gateway: name, port, certificate” goes into the cluster, and beside the cards “Pod”, “Service”, “Deployment” a new card comes: “Gateway”. At “Gateway API” the name in blue over the new cards. At the last sentence two cards large: “Gateway = the door” and “HTTPRoute = one line of the list”.",
     "An object, a thing that you send to the cluster, has a kind. The kind says which fields it has.",
     "Sam writes a file with the kind Gateway, and sends it to his test cluster.",
     "The cluster refuses it: no matches for kind Gateway. It does not know this word.",
     "But a cluster can learn a new kind. It needs a description, with the name and the fields.",
     "For doors, the Gateway API is such a set of kinds. The Kubernetes project wrote it.",
     "An API is a list of things that you can ask a program for. Here, it is a door.",
     "Two kinds are important: Gateway is the door, and HTTPRoute is one line of the list.",
     more={3: .3})

step("A file opens no door",
     "The cluster with the two new cards, and no program: a request comes to the wall and finds nothing. At “controller” a small worker program with a loop sign: “plan” and “facts”. At “Envoy Gateway” its name on it. At “helm” the terminal. typed: helm install envoy-gateway \\ and its next lines (commands.txt), then the lines NAME and STATUS: deployed. At “kinds” the two cards come into the cluster, at “controller” the box “envoy-gateway” with a green lamp. At the last sentence the wall is still closed, sand, and the box looks at an empty place with the sign “Gateway?”.",
     "When a cluster knows the kinds, it can store the files. But no program works with them yet.",
     "So it needs a controller: a program that compares the plan with the facts, and then acts.",
     "For doors, many companies make such controllers. Sam takes Envoy Gateway, which is free.",
     "The tool helm installs a finished app into the cluster, with all its parts.",
     "One command brings the new kinds and the controller. The answer says: deployed.",
     "The controller runs now. But the wall is still closed, because no file asks for a door.")

step("What is a Gateway?",
     "The editor with gateway.yaml, full file (15 lines, the last three come in the next step). At “kind” line 2, at “bookshop” line 4. At “class” the line gatewayClassName: envoy, and an arrow to the controller of the step before. At “listener” the lines from “listeners” on. At “four hundred forty-three” the lines port and protocol; at “star” the line hostname: \"*.bookshop.example\", and beside it three names that fit, each with a green tick at its word: “invoices”, “shop”, and one with a wrong end, “bookshop.test”, grey. At the last sentence an empty place at the end of the file with a yellow frame: “which certificate?”.",
     "So Sam writes the full file. The kind is Gateway, and the name is bookshop.",
     "The class says which controller builds this door. Here, it is envoy.",
     "Then comes a listener: a place where the door waits for calls.",
     "Its port is four hundred forty-three, the normal port for HTTPS. A port is a numbered entrance.",
     "Its host begins with a star. The star stands for any word at this place.",
     "So the door takes invoices, shop, and each other name that ends with bookshop.example.",
     "One thing is missing. The door speaks HTTPS, so it must show a certificate.")

step("One certificate for all names",
     "At the left fourteen cards with fourteen names and dates, small. At “star” one card in the middle, large: “*.bookshop.example”, “last day: in 90 days”. The fourteen cards go away behind it. At “tests” a stamp on it: “practice authority”. At “Secret” the terminal: kubectl create secret tls bookshop-cert \\ and its next line, and the answer secret/bookshop-cert created. The card and a key go into a small safe with the name bookshop-cert. At sentence 5 the editor of gateway.yaml with its last three lines: tls, certificateRefs, name: bookshop-cert. At “opens” an envelope comes from Nora to the door, the door opens it, reads “Host: invoices...”, and gives the open sheet to the app in the cluster.",
     "A certificate has a name in it. Do fourteen names need fourteen certificates? No.",
     "The star works here too. One certificate is good for each name that ends with bookshop.example.",
     "For his tests, Sam signs it himself. For real customers, a certificate authority signs it.",
     "He stores the file and its private key in a Secret, the place for passwords and keys.",
     "The Gateway names this Secret. So the door can show the certificate.",
     "At the door, the encrypted part of the way ends. The proxy opens the message, and reads the host.",
     "So no app needs a certificate now, and the team has one last day in place of fourteen.")

step("The door opens",
     "The terminal. typed: kubectl apply -f gateway-class.yaml -f gateway.yaml, with its answer (notes). At “two copies” two boxes “bookshop-door” come into the wall. Then kubectl get gateway with its line (notes), and at “true” a green mark on PROGRAMMED. At “cloud” the door gets one load balancer with one public number, pale, with the note “in a cloud”. At “laptop” a tunnel from the laptop to the door: kubectl port-forward -n envoy-gateway-system \\ and its next line. At “door.txt” a small file with the line connect-to. Then curl -K door.txt https://invoices.bookshop.example/1042 with -i, and only its first line: HTTP/2 404 (as in the notes). At the last sentence the list of the door is empty.",
     "Now Sam sends two files: the class with its settings, and the Gateway.",
     "The controller reads them, and starts the proxy. His settings ask for two copies of it.",
     "After some seconds, kubectl get gateway says: programmed, true. The door is open.",
     "In a cloud, this door gets one load balancer, with one public address.",
     "A test cluster on a laptop has no cloud. So kubectl port-forward makes a tunnel to the door.",
     "The test door is in no address book, so the small file door.txt shows curl the way.",
     "Sam asks for the invoice: four hundred four. This is correct, because the list has no line yet.",
     more={3: .4})

step("What is an HTTPRoute?",
     "The editor with route-invoices.yaml, all its lines (notes). At “kind” line 2; at “parent” the lines parentRefs and name: bookshop, with an arrow to the door; at “host” the line hostnames; at “backend” the lines backendRefs, name: invoices, port: 80, with an arrow to the Service. Beside it the list of step 9: its line one comes out of the three marked places. Then the terminal: kubectl apply -f route-invoices.yaml, and curl -K door.txt https://invoices.bookshop.example/1042 with its answer “Invoice 1042: 40 euros”, green.",
     "Now the first line of the list. Its kind is HTTPRoute, and it is a file of the invoice team.",
     "The parent is the door where this line belongs: the Gateway bookshop.",
     "Then comes the host: invoices.bookshop.example.",
     "And then the backend, the app behind the door: the Service invoices, with its port.",
     "So this file says the same as line one: who asks for this host goes to this Service.",
     "Sam sends it and asks again. Invoice ten forty-two: forty euros.",
     more={5: .3})

step("Two names, one door",
     "The door in the middle, two apps at the right. At “shop” a second file route-shop.yaml, small, and its answer: httproute.gateway.networking.k8s.io/shop created. Then the terminal: curl -K door.txt https://shop.bookshop.example/ with “Bookshop 1.5”, and curl -K door.txt https://invoices.bookshop.example/1042 with “Invoice 1042: 40 euros”. For each call a sheet goes through the same door to its app. At “teams” three files with three owners: “gateway.yaml: platform team”, “route-shop.yaml: shop team”, “route-invoices.yaml: invoice team”. At the last sentence the wall of step 4: twelve more lines come into the list, the fourteen doors get pale and go, and one door stays, green.",
     "The team of the shop writes its own route: the host shop, and the Service bookshop.",
     "Now Sam calls both names. The shop answers, and the invoices answer.",
     "Both calls went through the same door, and the door showed the same certificate.",
     "Each team changes only the route of its own app. One team looks after the door.",
     "Twelve more routes follow, one for each other app.",
     "Then thirteen of the fourteen load balancers can go, and thirteen bills with them.")

step("One wrong letter",
     "The editor with one line of the route: name: invoice, with a yellow mark where the s is missing. The terminal: kubectl apply -f route-invoices-wrong.yaml, answer configured. Then curl with -i: only the first line, HTTP/2 500, red. At “describe” the window is clear: kubectl describe httproute invoices, only the lines of the notes: Type: Accepted, Status: True; Type: ResolvedRefs, Status: False, Reason: BackendNotFound. At “first answer” Accepted gets a green mark with “the door knows this line”; at “second” ResolvedRefs gets a red mark with “the Service does not exist”. At the last sentence the s comes back, and the page “Invoice 1042: 40 euros” is green.",
     "What if a team makes a mistake? A colleague writes invoice, and forgets the last letter.",
     "The cluster takes the file, because each word can be a name.",
     "But now the door answers with five hundred: an error behind the door. Is the app broken?",
     "Ask the route itself. The command kubectl describe httproute shows two answers.",
     "Accepted is true: the door knows this route.",
     "Resolved refs is false: backend not found. A Service with the name invoice does not exist.",
     "So read the route before you search in the app. Sam adds the letter, and the invoice is back.")

step("Only one customer in ten",
     "Two boxes behind the door: “invoices 1.0”, orange, and “invoices 1.1”, violet. At “rollout” a small picture: all copies turn violet, one after the other, and behind them many customers. At “few” the picture is taken back. At “ten requests” ten sheets stand in a row before the door: nine go to 1.0, one goes to 1.1. At “weights” the numbers 9 and 1 stand at the two ways, blue. At sentence 6 the numbers become 90 and 10, and under them the same picture as shares: “9 of 10”, “1 of 10”. At the last sentence two short lines: more than one of ten, and fewer.",
     "The invoice team has a new version, and its tests are green. But customers do unusual things.",
     "A normal rollout gives the new version to all customers in a few minutes.",
     "Begin with a few customers: this is safer. If the version has a fault, only a few people see it.",
     "The door sees each request, so it can divide them. Take ten requests.",
     "Nine go to the old version, and one goes to the new one. Nine and one are the weights.",
     "A weight is a share, not a count. Ninety and ten give the same result as nine and one.",
     "Why one in ten? With more, a fault hurts more people. With fewer, you need longer to find it.",
     more={5: .4})

step("One hundred requests, counted",
     "The editor with the end of route-invoices-weight.yaml: two backends, invoices with weight: 9 and invoices-new with weight: 1. The terminal: kubectl apply -f route-invoices-weight.yaml, answer configured. Then the loop, in two lines (commands.txt), and its output: @@W1@@. Beside it one hundred small squares, @@W1A@@ orange and @@W1B@@ violet. At “again” the same command and its second output: @@W2@@. At “dice” a die at the door for each sheet. At the last sentence the small sign “test cluster”.",
     "Sam starts the new version beside the old one, with a Service of its own: invoices-new.",
     "The route gets two backends now, with the weights nine and one.",
     "The start page shows the version. So he calls it one hundred times, and counts the answers.",
     "@@COUNT1@@",
     "He does it again: @@COUNT2@@. The share is only about one in ten.",
     "The door chooses for each request alone, by chance. So with few requests, the numbers jump.",
     "If he wants all customers back on the old version, he writes a weight of zero for the new one.")

step("The invoice that is not there",
     "The terminal: the same loop, now with the path /1042, and its output (notes): @@M1@@. At “no such invoice” this line gets a red mark. Then two boxes, opened: in 1.0 a folder /invoices with one sheet “1042”; in 1.1 the same folder, empty, with a dashed frame. At “file” a sheet goes from the app 1.0 into its own folder. At the last sentence both boxes stand beside each other with a wall between their folders.",
     "Then Sam makes one more test. He asks for Nora's invoice, one hundred times.",
     "Most answers are right: forty euros. But @@MISS@@ of them say: no such invoice.",
     "These answers come from the new version. Its code is good. But its folder is empty.",
     "The app writes each invoice as a file, into the folder invoices.",
     "Nora's file was written by the old version, so it stands in the container of the old version.",
     "And each container has its own files. The new one cannot see them.")

step("The Pod goes, and its files go",
     "The box 1.0 large, opened: at the bottom the image, grey, with the tag “the same at each start”; on it a thin layer with the sheet 1042. The terminal: kubectl delete pod -l app=invoices and its answer, then the new Pod: kubectl get pods with a new name (notes). At “no such invoice” curl and its answer, red. At “image” the grey part of the new box lights up, at “thin layer” an empty layer comes on it. At “before” a line of time with three marks: “new version”, “update of a server”, “fault”. At “copies” the sheets go from the real shop to the laptop of Sam: kubectl cp, green.",
     "It gets worse. In the test cluster, Sam deletes the Pod of the old version.",
     "The Deployment does its job: seconds later, a new Pod is there. He asks for the invoice again.",
     "No such invoice. Now the old version has lost it too.",
     "A container starts from its image, the packed file. What the app writes is a thin layer on top.",
     "When the container goes, this layer goes too. And Pods go often, for example with each update.",
     "In the real shop, the invoices are still there, only because nobody touched this Pod.",
     "So with kubectl cp, Sam first copies all real invoices out of it.")

step("A folder that stays",
     "At the left Docker: one server, a container, and beside it a folder outside, with a line between them: “volume”. At sentence 3 a cluster with two servers: the Pod goes from web-1 and comes back on web-2, and the folder stays behind on web-1, red. At “disk” a disk stands between the two servers, joined to web-1 by a cable; the Pod goes to web-2, and the cable goes to web-2 too, green. At “persistent volume” its name, blue. At “folder” the opened Pod: the place /invoices is a door to the disk, and the sheet 1042 lies on the disk.",
     "The invoices need a place outside of the Pod. In Docker, this is a volume: a folder on the server.",
     "On one server, this is enough. But a cluster has more servers.",
     "The next Pod can start on another server, and then the folder stays behind on the old one.",
     "So the place must be a disk that can follow the Pod, for example a disk of the cloud.",
     "Kubernetes calls it a persistent volume. Persistent means: it stays when the Pod goes.",
     "For the app, nothing changes. It writes into its folder, and the folder now stands on this disk.")

step("Who orders the disk?",
     "Two people: at the left the invoice team with a question “how much?”, at the right the people of the cluster with a shelf of disks “fast”, “cheap”. At “order” a sheet goes between them: “1 gigabyte, for one server at a time”. At “claim” the sheet gets its name PersistentVolumeClaim, and at “P V C” the short form. The editor with invoices-claim.yaml: the lines kind, name: invoice-files, accessModes: [ReadWriteOnce], storage: 1Gi, each at its word. The terminal: kubectl apply -f invoices-claim.yaml, then typed: kubectl get pvc, with only the columns NAME, STATUS and STORAGECLASS (notes): invoice-files, Pending. At the last sentence an empty place beside the sheet, sand.",
     "Who chooses this disk? The invoice team knows what it needs, but not which disks the cloud has.",
     "So the team writes only an order: one gigabyte, for one server at a time.",
     "This order is a kind too: the persistent volume claim. To claim means to say: this is for me.",
     "In the file, the claim has a name, invoice-files, and a size. One Gi is about one gigabyte.",
     "Sam sends the file, and looks at it with kubectl get pvc. These letters are the short form.",
     "The status is pending: the order is there, but it has no disk yet.")

step("Who gives the disk?",
     "The sheet of the order at the left. In the middle a small program with a hand: at “StorageClass” a card “standard” with two lines: “who makes the disk”, “which kind of disk”. At “waits” the program stands still, with a question mark over two servers. At sentence 4 the editor with the new lines of the Deployment: volumeMounts, mountPath: /invoices, and claimName: invoice-files. The terminal: kubectl apply -f invoices-stay.yaml with its answers, then kubectl get pvc: invoice-files, Bound, 1Gi, standard. At “bound” the disk comes and a clip joins it with the sheet, green. At the last sentence two small pictures: “kind: a folder on the server”, “cloud: a real disk”.",
     "Some years ago, a person read such orders and prepared each disk. Now a program does it.",
     "The storage class names this program, and says which kind of disk it makes.",
     "A cluster can have a fast class and a cheap one. This test cluster has only one: standard.",
     "This program waits, because it does not know yet on which server the Pod will stand.",
     "Now Sam changes the Deployment: the folder invoices stands on the claim invoice-files.",
     "The new Pod starts, and the status changes to bound: the order has its disk.",
     "On a laptop, this disk is only a folder. In a cloud, it is a real disk.")

step("The same test again",
     "The terminal: kubectl exec deployment/invoices -- python save.py 1042 40, answer “saved /invoices/1042.txt”. Then kubectl delete pod -l app=invoices, and kubectl get pods with the new name. Beside it the picture: the Pod goes, the disk with the sheet stays, a new Pod comes and is joined to the disk. At “forty euros” curl and its answer, green. At sentence 4 the Pod of version 1.1 gets joined to the same disk. At “one hundred” the loop and its output (notes): 100 Invoice 1042: 40 euros. At “real shop” the terminal goes: the three copies fly from the laptop of Sam onto a disk of the real shop. At the last sentence the weights go from 9 and 1 to 0 and 1, and all sheets go to 1.1.",
     "Sam saves Nora's invoice in the test cluster again, and it goes onto the disk.",
     "Then he deletes the Pod, as before. A new one comes, with a new name.",
     "He asks for the invoice: forty euros. The Pod is new, but the file is the same.",
     "The new version uses the same claim. This works because both Pods stand on the same server.",
     "He asks one hundred times, through the route with the two weights. All answers are right.",
     "Sam makes the same change in the real shop, and copies the saved invoices onto the disk.",
     "Now the new version can get its small share of real customers, and later all of them.",
     more={3: .4})

step("When does the disk go?",
     "The disk with its sheet, joined to the claim. At “claim” a hand takes the claim away, and at “delete” the disk goes too, red. The terminal: kubectl delete pvc invoice-files and its answer. At “Retain” a card with two lines: “Delete: the disk goes with the claim” and “Retain: the disk stays, a person decides”; the second one gets a green frame. At “break” a disk with a red cross. At “second copy” a second disk in another house, with an arrow “each night”, green.",
     "The disk lives longer than the Pod. But when does it go?",
     "Normally, with its claim. Delete the claim, and the program also deletes the disk, with all files.",
     "Nobody asks you: are you sure? So for invoices, one wrong command is too much.",
     "Sam chooses a class with the rule retain. Then the disk stays, and a person decides.",
     "And even a disk that stays can break, or somebody deletes a file on it.",
     "So a persistent volume is not a backup. The invoices also need a second copy in another place.")

step("Enter, route, keep",
     "The full picture, three fields from left to right, each one gets bright at its word. “Enter”: public address, load balancer, Gateway with its certificate and two copies of the proxy. “Route”: HTTPRoute shop, HTTPRoute invoices with the weights, two Services, the Pods. “Keep”: claim, storage class, disk. At “follow” Nora's request goes the full way: address, door, route, Service, Pod, folder, disk, and the answer “Invoice 1042: 40 euros” comes back. Below, at the edge, the controller that looks at the two kinds of files.",
     "This is the full picture. It has three parts: enter, route, keep.",
     "Follow Nora's request. It enters at the one public address, and comes to the Gateway.",
     "The door shows its certificate, opens the message, and reads the host.",
     "The route for this host names the Service of the invoices, and the Service finds a Pod.",
     "The Pod looks into its folder. The folder stands on the disk that the claim keeps.",
     "Then the invoice goes the same way back to her phone.",
     more={6: .5})

step("When the one door is closed",
     "The entrance with two guards: two boxes “bookshop-door” in the wall, and requests that go through both. At “deletes” one box goes, and the requests go through the other one; the counter (notes): @@HA@@. Then a small second picture, “with one copy”: the box goes, and the requests stop, red, until the new one is there. At “old one” the one card turns red, the door closes for all names (“Connection refused”), and all three names at the door get a red mark; the apps behind it stay healthy. At “program” a small program, cert-manager, puts a new card into the safe, and the card at the door turns green; the boxes stay on. At the last sentence a bell with “ends in 14 days”.",
     "One door has one danger: when it is closed, all fourteen apps are closed.",
     "So Sam deletes one of the two proxies, while a program calls the door again and again.",
     "@@HASAY@@",
     "The certificate is the second danger. With an old one, all fourteen names fail now, not only one.",
     "So nobody needs to remember the last day. A program such as cert-manager gets a new one in time.",
     "It puts the new one into the Secret. In a test, the door showed it in @@CERT@@.",
     "And an alarm looks at the last day at the open door, in case the program stops.")

step("When is a simpler thing enough?",
     "Four cases from top to bottom, each with its answer at the right. “One app, one name”: one Service with one load balancer, green. “Some apps, some teams”: one Gateway with routes, green. “A cluster with the older kind Ingress”: a card “Ingress: it stays, but gets nothing new”, sand, and an arrow to “new doors: Gateway”. “A database”: a disk with a person beside it, and at the right the sign of a cloud service, blue.",
     "With one app and one name, one Service with a load balancer is enough. You need no Gateway.",
     "With some apps, or with some teams, take one Gateway and a route for each app.",
     "In many clusters, you find an older kind for this: Ingress. It still works, but gets nothing new.",
     "And the disk? An app that keeps its data in a database needs no volume of its own.",
     "For the database itself, a service of the cloud is often better, because it also makes the copies.")

step("Dos and don’ts",
     "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “Run two copies of the proxy”, “Let a program renew the certificate”, “Read the status of the route first”. Do not: “Keep files in the container”, “Delete a claim before you read its rule”, “Take a small share as proof”. Each line comes at its sentence.",
     "Some rules help you with each door and each disk.",
     "Run at least two copies of the proxy, because all apps are behind it.",
     "Let a program renew the certificate, because a list on paper can miss a line.",
     "When a page fails, read the status of its route first. It names a wrong Service at once.",
     "Do not keep files in a container, because they go with it.",
     "Do not delete a claim before you know its rule, because the disk can go too.",
     "Do not trust a new version after ten requests. A rare fault needs more of them to show.")

step("Nora sees her invoice, and your turn",
     "Nora at her kitchen table again, with the letter. The large phone: the page “Invoice 1042: 40 euros”, with the small lock of a safe page, green. Beside it the house of the opening with its one wide door, one green card, and the hall with fourteen signs. At “one last day” the card lights up. Below, two steps for the viewer: “1. Write down each public address of your apps” and “2. Write the last day of its certificate beside it”.",
     "On Thursday, Nora opens the page again. Now the invoice is there: forty euros. She pays in time.",
     "Behind this page is the same app. But it has no public door of its own any more.",
     "One door has one certificate, and each app has one route.",
     "And her invoice stands on a disk, and not in a container.",
     "Now it is your turn. Write a list of all public addresses of your apps.",
     "Write the last day of each certificate beside it. Is one of them missing from your list?")

LINES = {"claim": "One Gateway takes all visitors and sends each one to the right app, so only one door needs a certificate."}
STORY = {
    "slug": "d44-concept", "lesson": "d44", "title": "One door for all apps", "claim": LINES["claim"],
    "idea": "Nora cannot open an invoice of forty euros, because the shop has fourteen public doors with fourteen certificates, and the team forgot one. A museum with one entrance and a sign for each room shows the cure one time, in steps 6 and 7. After that, the story is only the work of Sam: he builds up what a request says, a list with one line for each app, the Gateway, the certificate with a star and the first route. Then a new version gets one request in ten, and this test shows that the invoices stand in the container. So the second half gives them a disk that stays.",
    "map": [["The Gateway", "The one entrance"], ["The certificate", "The identity card of the guard at the entrance"], ["The HTTPRoute of an app", "The sign: paintings to the left"], ["The two copies of the proxy", "A second guard"], ["The persistent volume", "The store in the cellar, which stays when a room is rebuilt"]],
    "limits": [
        "A guard can answer a question that no sign answers. The proxy knows only its list, and answers 404. Step 9 shows this.",
        "Nora, the letter and the fourteen apps are examples. The lab has two apps, the shop and the invoices. The fourteen addresses in step 4 are written by hand into a test cluster, because it has no cloud. The price is the one of AWS in the region US East, seen on 28 December 2026: 0.0225 dollars for one hour, with no traffic. The public addresses cost extra. 730 hours are one month.",
        "The test cluster runs on a laptop with kind, and it has no public address. So the way to its door is kubectl port-forward. Step 15 says this.",
        "The certificate of the test comes from a practice authority that no browser trusts. Step 14 says this.",
        "The old certificate of step 5 comes from a test with a web server in a container. Its last day is 30 November, and the story plays on 1 December.",
        "Both versions can use the same claim, because both Pods stand on one server. With ReadWriteOnce, a Pod on a second server waits. The page says this.",
        "In step 29, the test puts a certificate into the Secret whose last day is over. Envoy Gateway refuses it and closes the door. We did not test a certificate that ends while the door uses it.",
        "Each terminal line comes from a real run (redo/brief/runs/d44). The shares of step 20 and 21 change from run to run."],
    "poster": "1.96",
    "fine": ["pending", "Pending"], "say": {"kubectl": "cube control", "HTTPRoute": "H T T P route", "HTTPS": "H T T P S", "yaml": "yammel", "PVC": "P V C", "pvc": "P V C", "Envoy": "en-voy", "DNS": "D N S", "invoices-new": "invoices new", "kubectl cp": "cube control C P", "Gi": "gee eye", "GET": "get", "/1042": "slash ten forty-two", "invoices.bookshop.example": "invoices dot bookshop dot example", "bookshop.example": "bookshop dot example", "door.txt": "door dot text"},
    "view": {"open": [1], "analogy": [6, 7], "back": [29], "job": [13, 27], "where": [2, 5, 15, 18, 25, 28], "when": [30], "dos": [31],
             "hard": {"a Service gives no door to the world": [2, 3], "one door can know which app a request wants": [8, 9], "new kinds and their controller": [11, 12], "Gateway and HTTPRoute": [13, 16, 17], "one certificate at the door": [14], "a weight is a share": [19, 20], "a container loses its files": [21, 22], "order, class and disk": [23, 24, 25, 26], "the disk goes with its claim": [27]}},
    "steps": S}
COMMANDS = r"""curl http://10.96.0.0/1042

kubectl get services

curl https://invoices.bookshop.example/1042

kubectl apply -f gateway.yaml

helm install envoy-gateway \
    oci://docker.io/envoyproxy/gateway-helm \
    --version v1.10.1 \
    -n envoy-gateway-system --create-namespace

kubectl create secret tls bookshop-cert \
    --cert=cert/door.crt --key=cert/door.key

kubectl apply -f gateway-class.yaml -f gateway.yaml

kubectl get gateway

kubectl port-forward -n envoy-gateway-system \
    service/bookshop-door 8443:443

curl -K door.txt -i https://invoices.bookshop.example/1042

kubectl apply -f route-invoices.yaml

curl -K door.txt https://invoices.bookshop.example/1042

kubectl apply -f route-shop.yaml

curl -K door.txt https://shop.bookshop.example/

kubectl apply -f route-invoices-wrong.yaml

kubectl describe httproute invoices

kubectl apply -f route-invoices-weight.yaml

for i in $(seq 100); do curl -K door.txt \
    https://invoices.bookshop.example/; done | sort | uniq -c

for i in $(seq 100); do curl -K door.txt \
    https://invoices.bookshop.example/1042; done | sort | uniq -c

kubectl delete pod -l app=invoices

kubectl get pods

kubectl apply -f invoices-claim.yaml

kubectl get pvc

kubectl apply -f invoices-stay.yaml

kubectl exec deployment/invoices \
    -- python save.py 1042 40

kubectl delete pvc invoice-files
"""
from d44_values import V
if __name__ == "__main__":
    t = json.dumps(STORY, ensure_ascii=False, indent=1)
    for k, v in V.items(): t = t.replace(f"@@{k}@@", json.dumps(v, ensure_ascii=False)[1:-1])
    (F / "story.json").write_text(t + "\n"); (F / "commands.txt").write_text(COMMANDS.replace("10.96.0.0", V["IP"]))
    print(len(S), "steps,", sum(len(l.split()) for s in S for l in s["lines"]), "words", "NUMBERS MISSING" if "@@" in t else "")
    for i, s in enumerate(S, 1):
        for l in s["lines"]:
            if len(l) > 98 or len(l.split()) > 20: print(i, len(l), len(l.split()), l)
