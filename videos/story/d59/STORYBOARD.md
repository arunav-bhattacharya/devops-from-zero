# Istio: who may call whom: storyboard

**Claim:** Mutual TLS proves who calls and hides the text on the way. Only an authorization policy decides who may call.

**The idea:** A stranger in the newsletter program of the shop Wheelhouse calls the payment service, and the service takes the money, because it does not ask who calls. A company with badges and lists at its doors shows the cure one time, in steps 6 and 7: the badge proves the name, and the list says who may go in. After that, the story is only the work of Alice in a test cluster: she installs Istio, sees the names, encrypts the calls, and finds that the same call still takes the money. Only the policy stops it. One call goes through the full film: 200, then 200 with a certificate, then 403.

| Real thing | In the story |
|---|---|
| Service account and certificate | The badge with the name |
| Certificate authority in istiod | The badge office |
| The proxy at the service | The reader at the door |
| Authorization policy | The list at the door |

## Where the comparison stops

1. A badge does not hide what people say in the corridor. Mutual TLS also hides the text on the way. Step 7 says this.
2. Istiod also sends the rules to the proxies. A badge office does not do this. Step 8 says it flat.
3. Wheelhouse, Edith, the stranger, the letter and the 480 euros are examples. The payment service of the lab moves no money.
4. A real shop frequently keeps saved cards at a payment company. The story needs only a service that can charge a saved card.
5. The terminal lines come from a real run with kind, Kubernetes 1.37 and Istio 1.32.2 (redo/brief/runs/d59: film.log, ground.log, idle.log). The numbers of the canary change from run to run.
6. The programs checkout, newsletter and report of the lab are only web servers with curl in their image.
7. The film shows Istio with sidecars. Istio also has a mode with no sidecar (ambient); the page says it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Nobody asks who calls |  | 43 s |
| 2 | One call, and the money is gone |  | 45 s |
| 3 | Two holes, not one |  | 26 s |
| 4 | The text is open on the way |  | 40 s |
| 5 | An address is not a name |  | 38 s |
| 6 | A badge for each worker | Office | 22 s |
| 7 | A list at the door | Office | 31 s |
| 8 | One proxy beside each app |  | 41 s |
| 9 | Alice installs Istio |  | 26 s |
| 10 | An old Pod gets no proxy |  | 36 s |
| 11 | Each app gets a name |  | 32 s |
| 12 | Who says that the name is true? |  | 44 s |
| 13 | A badge for one day |  | 43 s |
| 14 | Both sides show their badge |  | 42 s |
| 15 | A caller with no certificate |  | 34 s |
| 16 | Kubernetes learns a new word |  | 36 s |
| 17 | No certificate, no connection |  | 35 s |
| 18 | A true name, and still two hundred |  | 41 s |
| 19 | A list for the payments |  | 42 s |
| 20 | The same call, refused |  | 38 s |
| 21 | The good caller still pays |  | 31 s |
| 22 | Why Alice waited one minute |  | 38 s |
| 23 | Decide, prove, check |  | 26 s |
| 24 | What stays open? |  | 34 s |
| 25 | First a small share |  | 45 s |
| 26 | Ten of one hundred calls |  | 40 s |
| 27 | Do you need Istio? |  | 42 s |
| 28 | Dos and don’ts |  | 37 s |
| 29 | The letter again, and your turn |  | 33 s |

Total: about 17:40.

### 1. Nobody asks who calls

**Picture:** Edith at her writing desk at home, a paper letter in her hand (cu5-letters). The large screen beside her is the letter, straight: “Your bank”, “Did you make this payment?”, “Wheelhouse, 480.00 euros”, two boxes “Yes” and “No”. At “did not” a pen mark at “No”. Signs: Expected “Only checkout may pay” (green) at “bicycle shop”, Wrong “Anyone inside may pay” (red) at “took the money”. Behind the scene, at “newsletter”: a door with a letter slot, from the front, straight and large, with the sign “payments”. The large line above it: “From: nobody knows”. Letters go into the slot one after the other. Each letter has the line “From:” and nothing after it. At “From there” a letter comes with a newspaper picture and the word “newsletter” at its corner, and at “took the money” it goes in, red. At “who calls” the empty lines “From:” turn red. At the title: the same slot with a small reader above it. A sealed letter with the stamp “checkout” goes in, green. The letter with the stamp “newsletter” lies on the floor in front of the door. The large line is then “From: checkout”, not red.

1. Edith opens a letter from her bank: did you pay four hundred and eighty euros to Wheelhouse?
2. She did not. A stranger used the card that she saved in your bicycle shop.
3. The stranger got into a small program of the shop: the one that sends the newsletter.
4. From there, one call went to the payment service, and the service took the money.
5. It did not ask who calls, so this call looked like all other calls, and no error came.
6. Istio gives each program a name that it must prove, and each service a list of callers.
7. In this video, you see how to prove the name, hide the text, and say who may call the payments.

### 2. One call, and the money is gone

**Picture:** Alice at the left with her laptop. At “three programs” three Pods come one after the other, in one large frame with the name shop: checkout, newsletter, payments (python sign). Then the black terminal in the folder wheelhouse-mesh. At “starts” `kubectl apply -f shop.yaml`; show only the last three lines, deployment.apps/payments created, deployment.apps/checkout created, deployment.apps/newsletter created. At “namespace” `kubectl config set-context --current --namespace shop`, and the answer line (it makes shop the normal namespace of her commands). Clear the window at “Now”. typed at “sends one”: kubectl exec deploy/newsletter -- curl -sS \ then -w '\n%{http_code}\n' -d 'customer=edith&euros=480' payments/charge. At the same time an arrow goes from the Pod newsletter to the Pod payments. Real answer at “answers”: paid 480 euros, then 200. The arrow and the 200 are red at “newsletter”.

1. Alice looks after the cluster of Wheelhouse: the servers on which Kubernetes runs the shop.
2. She repeats the call in a small test cluster on her laptop.
3. Three programs are enough: the checkout, the newsletter, and the payments.
4. Each one runs in a Pod, the small house around a container.
5. One file starts them, all in the namespace shop. In this test, no real money moves.
6. Now she runs a command inside the Pod of the newsletter, as the stranger did.
7. With the tool curl, she sends one call: take four hundred and eighty euros from Edith.
8. The payment service answers: paid, with status two hundred. This number means: all is good.
9. But a newsletter never has a reason to take money.

### 3. Two holes, not one

**Picture:** Left: the terminal with `kubectl logs deploy/payments` and the real line: paid 480 euros, card of edith. Beside the line an empty box “From: ?” in red at “who”. Right, the way of the call: newsletter, a line, payments. At “first hole” a red mark 1 at the door of payments, with the words “no name asked”. At “second hole” a red mark 2 on the line in the middle, with the words “open text”. At the last sentence two empty green places below: “hide the text” and “ask for the name”.

1. What does the payment service know about this call? Alice reads its log.
2. It has the amount and the customer. It does not say who sent the call.
3. So the first hole is at the door: nobody asks the caller for a name.
4. The second hole is on the way: the text of the call is open.
5. These are two different faults, and each one needs its own cure.

### 4. The text is open on the way

**Picture:** The node as a large flat frame, with the Pods checkout and payments in it and the line between them. A normal call goes over it: at “Two Pods” small parts of the call move along the line. At “normal Pod” the Pod newsletter stands beside the line with a wall between, and it sees nothing (grey). At “node” a person with a headset sits at the frame of the node, not in a Pod. Then the terminal: `./listen.sh` at “listens”, `listening ...`, and at “one line” the real line: POST /charge HTTP/1.1 ... customer=edith&euros=480. The part customer=edith&euros=480 is marked red at “Edith”.

1. Two Pods talk over the network of the node: the server on which they run.
2. A call is text. The text goes in small pieces from the one Pod to the other.
3. A normal Pod does not see the calls of other Pods.
4. But somebody who controls the node, or a part of the network, can read each call.
5. Alice tests this. Her small script listens on the node, and then the checkout sends a call.
6. One line comes, and it is easy to read: the customer is Edith, and the amount is there too.
7. This is open text: a message that each reader on the way can read.

### 5. An address is not a name

**Picture:** Left the log line of the payments, and beside it an empty place “from: ?”. At “address” the real address of the Pod newsletter comes into this place: 10.244.0.7. Then the terminal: `kubectl rollout restart deployment/newsletter` at “starts it again”; the old Pod goes, a new one comes, and its address is 10.244.0.8. The old address in the empty place turns grey, with a red cross. At “label” two Pods side by side, each with the small sign app=checkout: the real checkout, and a Pod with the name copy, red. At the last sentence three cards: “address: changes”, “label: can be copied”, both with a red cross, and an empty third card with a blue edge: “a name that nobody can copy”.

1. The first hole needs a name for the caller. What can the payment service look at?
2. Each call comes from an address. Can this be the name of the newsletter?
3. Alice starts the newsletter again. The new Pod has a different address.
4. Each Pod also has a label, a small sign such as app, checkout.
5. But each person who writes a file can write this label. Alice starts a copy with the same sign.
6. So an address changes, and a label can be copied. Alice deletes the copy again.
7. The payments need a name that stays the same, and that nobody else can show.

### 6. A badge for each worker

**Picture:** An office building in soft 3D, one corridor with doors. At the entrance a badge office with one clerk. A worker gives her name, the clerk looks into a book, prints a badge with a name and a picture, and gives it to her. A sign “valid today” on the badge at “one day”. Then she stands at a door with a small reader, holds the badge at it, and the reader shows her name, green, at “proves”. Label under the clerk: badge office. Label at the door: reader.

1. Think of a company with many offices.
2. In the morning, each worker goes to the badge office, and the clerk checks who the person is.
3. Then the worker gets a badge with a name. It is good for one day.
4. Each office door has a reader. The badge proves the name of the person at the door.

### 7. A list at the door

**Picture:** The same corridor. At the door with the sign “Cash office” a sheet of paper hangs beside the reader: a list with one name, “Checkout”. A worker of the newsletter with a true badge comes: the reader shows the name “Newsletter” with a green tick for the name; then a line goes to the list, the name is not there, and the door stays closed: a cross at the door, and a green sign at “stays closed”, because the list works. Then the worker with the badge “Checkout”: the door opens, green. In the last sentence two workers in the corridor speak, and a third one hears it; at “hides” a sealed letter comes in the middle of the picture.

1. Now a worker of the newsletter stands at the door of the cash office, with a true badge.
2. The reader knows the name now. But may this person go in? The badge does not say it.
3. A list at the door says it. The name is not on the list, so the door stays closed.
4. The worker of the checkout is on the list, and the door opens.
5. A badge does not hide what people say in the corridor. Our cure also hides the text.

### 8. One proxy beside each app

**Picture:** The software again, flat. The frame shop with three Pods. At “takes each call first” a blue box “proxy” with the sign of Envoy comes into each Pod, one after the other. At “through” a call goes app, proxy, proxy, app. At “istiod” one box above the frame with the sign of Istio and the name istiod. At “sends” small papers go from it to all three proxies at one moment. At “like the reader” the proxy at payments is marked, at “badge office” istiod is marked.

1. The reader at the door must stand beside each app, and the code of the apps must not change.
2. So a second program takes each call first. It is a proxy: it stands between caller and service.
3. Many proxies with one program that looks after them are a service mesh. Istio is a free one.
4. So a call goes from the app to its proxy, to the other proxy, and then to the other app.
5. The proxy at the payments is like the reader at the door.
6. The program that looks after all of them has the name istiod.
7. It is like the badge office, and it also sends the rules to each proxy.

### 9. Alice installs Istio

**Picture:** The terminal, large. typed at “command”: istioctl install --set profile=minimal -y. Real output, only three lines: ✔ Istio core installed, ✔ Istiod installed, ✔ Installation complete (without the small pictures behind the words). Then `kubectl get pods -n istio-system` at “one Pod”: the line istiod-... 1/1 Running. Beside it the cluster: a second frame istio-system comes with the one Pod istiod, green. The frame shop is there with its three Pods, and no proxy is in them.

1. Alice has the tool istioctl on her laptop. The project Istio makes this tool.
2. One command installs the mesh in the cluster. A profile is a named set of parts.
3. The profile minimal has one part, istiod. This is enough for the job.
4. After a few seconds, istiod runs as one Pod in a namespace of its own.
5. The shop does not change yet, because no app has a proxy.

### 10. An old Pod gets no proxy

**Picture:** The terminal and the frame shop beside each other. `kubectl label namespace shop istio-injection=enabled` at “label”, answer namespace/shop labeled; the frame shop gets the small sign “istio-injection=enabled”. `kubectl get pods` at “still one”: three lines with 1/1, the column READY is marked. At “new Pod” a small gate at the edge of the frame: a new Pod goes through it and gets its blue proxy. `kubectl rollout restart deployment` at “again”, three lines “restarted”; the old Pods go, three new ones come through the gate. `kubectl get pods` at “two of two”: three lines with 2/2, green. Clear the window before the restart.

1. Which apps get a proxy? Alice marks the full namespace shop with a label.
2. She looks at the Pods. Each one still has one container, and no proxy came.
3. Why? Before Kubernetes makes a Pod, it shows the plan to istiod, and istiod adds the proxy.
4. But a Pod that runs already has no plan any more. It stays as it is.
5. So she starts all apps again.
6. Now each Pod shows two of two: the app, and its proxy.
7. Such a second container is a sidecar. The files of the apps did not change.

### 11. Each app gets a name

**Picture:** The editor with real lines of shop.yaml, two parts: `kind: ServiceAccount`, `metadata: { name: newsletter, namespace: shop }`, and from the Deployment `serviceAccountName: newsletter`. The name newsletter is marked in the two places at “name”. At the right the three Pods, and at “each app” each one gets a small name sign: checkout, newsletter, payments. At “without this line” a fourth Pod, grey, with the name sign “default”, and a fifth one beside it with the same sign “default”, red at “same name”.

1. Now the name. It must stay the same when a Pod starts again, so it cannot be in the Pod.
2. Alice writes it into the cluster, as a thing of its own: newsletter.
3. Then the app gets one line in its file: run with the name newsletter.
4. Kubernetes calls this a service account: a name for a program, not for a person.
5. The checkout has its own, and the payments too.
6. Without this line, a Pod gets the account default. Then many apps have the same name.

### 12. Who says that the name is true?

**Picture:** The Pod newsletter, large. At “says” a speech sign from its proxy: “I am the checkout”, red at “write”. Then Kubernetes (the wheel sign) puts a small paper into the Pod, the pass. The paper is open and shows the real line sub: system:serviceaccount:shop:newsletter, and a stamp under it. At “stamp” the stamp is marked, with the word “calculated from the text”. At “one letter” the text changes to newslettex, and the stamp gets a red cross: “does not fit”. At “istiod” the good pass goes to istiod, istiod shows it to Kubernetes, and a green tick comes back.

1. A name in a file is only a word. The newsletter can also say: I am the checkout.
2. So Kubernetes puts a small pass into each Pod. The name of its service account is in it.
3. Under the text stands a signature. Kubernetes calculates it from the text, with a secret key.
4. Alice changes one letter of the name, and shows the pass to Kubernetes. The answer is no.
5. The signature fits only the old text, and nobody else has the key to make a new one.
6. This is a token. Anybody who reads it can act as the newsletter, so it stays in the Pod.
7. The proxy shows its token to istiod, and so istiod knows that the name is true.

### 13. A badge for one day

**Picture:** Three things in a row: the Pod newsletter with its proxy, istiod, and a paper. At “private key” a small key comes at the proxy, and it stays there. At “signs” a certificate comes from istiod: a paper with a seal, with the real text spiffe://cluster.local/ns/shop/sa/newsletter, and the last part ns/shop/sa/newsletter is marked at “name”. At “one day” a clock with 24 hours on it. Then the terminal: `istioctl proxy-config secret deploy/newsletter`, and the real line of the resource default, shortened: default, Cert Chain, ACTIVE, true, NOT AFTER 2026-12-29T..., NOT BEFORE 2026-12-28T.... The two dates are marked at “one day later”.

1. The token is only for istiod. For its calls, the newsletter needs a badge to show to everybody.
2. You know such a badge from a web server: a certificate, a small signed file with a name.
3. A certificate can be public, because only its owner has the private key that belongs to it.
4. Istiod is the office here. It signs a certificate for each proxy, with the name of its app.
5. Alice looks at the certificate of the newsletter. The name in it is the service account.
6. It is good for about one day. The proxy gets a new one before the old one ends.
7. Why so short? If somebody steals the key, it is of use only for this time.

### 14. Both sides show their badge

**Picture:** Two Pods, large: checkout at the left, payments at the right, each with its app and its blue proxy. At “browser” a small picture above: a browser and a web server, and only the server shows a certificate. At “both sides” the two proxies show their certificates to each other, with one tick for each. At “knows the payments” the line between the proxies becomes a closed pipe. Then the terminal: `./listen.sh` at “listens”, `listening ...`, and at “cannot read” the real line of the log with dots and random signs. The line of step 4 stands above it, small and grey. At the last sentence the two apps are marked: no change in them.

1. Your browser uses TLS: a sealed envelope for the text, and a certificate from the web server.
2. But the web server does not ask who you are. The payments must ask.
3. So here both sides show a certificate: the caller, and the service.
4. This is mutual TLS. Mutual means: each side to the other one.
5. So the payments know the name of the caller, and the caller knows the payments.
6. Alice listens on the node again, and the checkout sends the same call.
7. Now nobody on the way can read the customer or the amount. The second hole is closed.
8. The apps know nothing of this. Their proxies do all of the work.

### 15. A caller with no certificate

**Picture:** A second frame at the left with the name office, and one Pod “report” in it, with no proxy. The frame shop at the right. `kubectl get pods -n office` at “one container”: the real line report-... 1/1 Running, 1/1 is marked. Then `kubectl exec -n office deploy/report -- curl -sS \` with `-w '\n%{http_code}\n' payments.shop/version` at “asks”: version 1, then 200. The call goes as an open, grey line from report to the proxy at payments, and the proxy lets it in. At “permissive” a sign at this proxy: “permissive: with or without a certificate”.

1. But not every program is in the mesh. The office of Wheelhouse has an old report program.
2. It runs in a different namespace. Its Pod has one container, so it has no proxy.
3. The report asks the payments for their version, and it still gets an answer.
4. The proxy at the payments takes calls with a certificate, and also calls with none.
5. Istio begins in this mode. Its name is permissive, because it permits both.
6. That is good for the first days, because no old caller breaks. But it leaves a door open.

### 16. Kubernetes learns a new word

**Picture:** The terminal, and beside it the cluster as a frame with a small book in it. The book has the words Pod, Deployment, Service. At “asks” a grey line, small: the answer that a cluster with no Istio gives to `kubectl get peerauthentication`: error: the server doesn't have a resource type "peerauthentication", with the sign “before Istio”. At “installation” three new words come into the book, in blue: PeerAuthentication, AuthorizationPolicy, VirtualService. Then the same command in the cluster of today, and the real answer: No resources found in shop namespace. At “reads” istiod reads a file of the new kind, and a small paper goes to each proxy.

1. Alice wants to close this door. Where does she write such a rule?
2. Kubernetes keeps files of some kinds: a Pod, a Deployment, a Service.
3. With no Istio, she asks for a rule about certificates. Kubernetes does not know this kind.
4. The installation of Istio taught new kinds to the cluster. The answer now is: no rule found.
5. So the word is known, and the list is empty.
6. Istiod reads each file of these kinds, and tells the proxies what to do.
7. So Alice writes one file, and she does not go to each proxy.

### 17. No certificate, no connection

**Picture:** The editor with the real file peerauthentication.yaml: kind: PeerAuthentication, name: default, namespace: shop, mtls:, mode: STRICT. The line mode: STRICT is marked at “strict”. typed at “applies”: kubectl apply -f peerauthentication.yaml, with its real answer. Then the call of the report again, with the real lines: curl: (56) Recv failure: Connection reset by peer, then 000. The grey line now stops at the proxy of payments, red cross. The sign at the proxy says “strict: only with a certificate”. At the last sentence the three Pods of the shop get a green tick, and the certificates between them are there.

1. The new kind has the name peer authentication. A peer is the program at the other side.
2. One line is important: mode, strict. It means: only calls with a certificate.
3. The file is for the full namespace shop. Alice applies it.
4. The report asks again. Now the connection ends at once, and no answer comes.
5. No status comes, because the proxy stops before it reads the call.
6. So first find each caller that has no proxy. Then change to strict.
7. Each call to the shop has a proven name now. Is Edith safe?

### 18. A true name, and still two hundred

**Picture:** The same picture as in step 2, now with a proxy in each Pod and the closed pipe between them. The terminal: the same curl from the newsletter, not typed. The real answer at “takes the money”: paid 480 euros, 200, in red. Over the pipe the certificate newsletter with a green tick at “true certificate”. At “who are you” the first card: “Who are you?”, with a green tick at “answers” and the word authentication under it. At “may you” the second card: “May you do this?”, with an empty red place for its tick, and the word authorization under it.

1. Alice goes into the newsletter again, and she sends the same call as at the start.
2. The payment service takes the money again. The status is two hundred.
3. How can this be? The newsletter is in the mesh, and it has a true certificate.
4. The stranger sits inside this program, so each call has its good name.
5. Two questions look the same, but they are different. The first one is: who are you?
6. Mutual TLS answers it. This is called authentication.
7. The second one is: may you do this? This is called authorization, and nobody asks it yet.
8. The reader at the door works. Only the list is missing.

### 19. A list for the payments

**Picture:** The editor, large, with the real file authorizationpolicy.yaml. Three marks, one after the other: at “for” the lines matchLabels: and app: payments, at “allow” the line action: ALLOW, at “from” the line - cluster.local/ns/shop/sa/checkout. At the right the door of payments with its proxy, and a list comes beside it: one row “checkout”. At “same name” a thin line goes from the file to the certificate of the checkout, with the same text. At “each caller” the rest of the list is an empty box, closed.

1. The list is a file too, of the kind authorization policy. A policy is a set of rules.
2. It has three parts. For whom is it? For all Pods with the label app payments.
3. What does it do? It allows calls.
4. From whom? From one name: the service account checkout in the namespace shop.
5. This is the same name that stands in the certificate of the checkout.
6. The file has no line against the newsletter. Does it need one?
7. No. When a service has an allow list, each caller that is not on it gets a no.
8. This is safer than a list of bad names, because nobody knows the next stranger.

### 20. The same call, refused

**Picture:** The terminal, large, and above it the way: newsletter at the left, payments at the right with its list. typed at “applies”: kubectl apply -f authorizationpolicy.yaml, with its real answer. At “one minute” a small clock goes round one time. Then the same curl from newsletter: RBAC: access denied, 403. The call stops at the proxy of payments, red cross, and the app payments stays dark. At “begins with four” the 4 is marked. At “strict mode” a small grey row: “report: 000, no answer”. At “log” `kubectl logs deploy/payments`: the counter beside it stays at 3.

1. Alice applies the policy, and she waits one minute. You see the reason soon.
2. Then the newsletter sends its call one more time: access denied, four hundred and three.
3. A status that begins with four means: the fault is in the question.
4. Four hundred and three says it exactly: I understood you, but you may not do this.
5. In strict mode, the report got no number at all, because nobody read its call.
6. Here the proxy read the call, looked at the list, and said no.
7. So the call never came to the payment program, and its log has no line for it.

### 21. The good caller still pays

**Picture:** The terminal: the same curl from checkout: paid 480 euros, 200, green. Above it the way: the call goes through the proxy of payments to the app, and the app lights up. `kubectl logs deploy/payments` at “log”; only the number of lines matters: a counter beside it goes from 3 to 4. At “one call” three rows, one after the other: “no mesh: 200”, “with a certificate: 200”, both red, and “with the list: 403”, green.

1. A rule that stops all callers is easy. The good caller must still work, so Alice tests it too.
2. The checkout sends the same call: paid, with status two hundred.
3. The log of the payments has one new line. It is the call of the checkout.
4. Nobody changed the code of the payments, and nobody built it again.
5. So the call of the newsletter had three answers: first two hundred.
6. Then two hundred with a true name. And now a no.

### 22. Why Alice waited one minute

**Picture:** Two proxies, checkout side left, payments right, and between them a closed pipe. At “both certificates” two small certificates go over the pipe, with a clock. At “open” the pipe stays, and two small calls go through it with no new certificate. Then the real test as a row of ten answers. At “twenty seconds” the sign “20 seconds later”: 200, 200 in red, then eight times 403 in green. At “sixty” a second row under it, “60 seconds later”: ten times 403, green. Over the pipe at “old rule” a small sign “rule from before”.

1. Why the minute? Each new connection costs work: both certificates go over, and both sides check.
2. So two proxies keep a connection open, and they use it for the next calls.
3. But a connection that was open before the change can still have the old rule.
4. Alice tests this. She applies the list, waits twenty seconds, and sends ten calls.
5. The first two still take the money, and the other eight get a no.
6. She does it again, and waits sixty seconds. Now all ten get a no.
7. Old connections end about forty-five seconds after a change. So wait one minute, then test.

### 23. Decide, prove, check

**Picture:** One map in three fields: Decide, Prove, Check. Decide: the two policy files and istiod. Prove: the service account, the certificate, mutual TLS. Check: the proxy at the caller, the proxy at payments, the list. Each part lights up at its word, and the old parts stay. In the last sentence one call from the checkout goes through all of it, and one call from the newsletter stops at the list.

1. These are all the parts in one picture: decide, prove, check.
2. Decide: Alice writes the files, and istiod sends them to the proxies.
3. Prove: the service account is the name, and in mutual TLS the certificate proves it.
4. Check: the proxy at the payments takes the name of the caller, and it reads the list.
5. The checkout goes through all three. The newsletter stops at the last one.

### 24. What stays open?

**Picture:** The way again. The person of the stranger (a grey figure with no face) now sits in the Pod checkout. The call goes to payments, and the list says yes, red at “still open”. Then two Pods with one name sign “shop” for both at “one account”: checkout and newsletter have the same sign, and the list cannot see a difference, red. Then the two Pods with two signs, green at “its own”. At “limit” a small paper in the payment program: “480 euros is much for this customer”, with the word example.

1. Is all safe now? No. Think of a stranger who gets into the checkout.
2. Then the call has the name checkout, and the list says yes. This way is still open.
3. The policy does not make a program safe. It makes the number of ways small.
4. This works only when each app has its own service account.
5. If the newsletter and the checkout share one account, they have one name, and the list is no help.
6. And the payment program must still check the call: the amount, the order, and the customer.

### 25. First a small share

**Picture:** The software: checkout at the left, a proxy with two ways to the right: payments version 1 and payments version 2 (a second Pod, new). At “route” the editor with real lines of canary.yaml: - destination: { host: payments, subset: v1 }, weight: 100, - destination: { host: payments, subset: v2 }, weight: 0. The terminal: `kubectl apply -f canary.yaml` and then `kubectl apply -f payments-v2.yaml`, in this order. A hundred small calls all go to version 1. At “half” a small grey picture: the same two Pods with no route, and the calls go to both. At “miners” a small picture for one sentence: a miner with a bird in a cage, calm, from the side.

1. The next day, Alice has a new version of the payments. Her tests are green.
2. But a test never knows all real customers. If the version has a fault, all of them feel it.
3. Can only some customers try it first? The proxies see each call, so they can share the calls.
4. First she tells the proxies: all calls go to version one. This rule is a route.
5. Then she starts version two, and no call goes there.
6. Without the route, the two Pods share all calls, so the new version gets about half at once.
7. A new version with a small share is called a canary.
8. The name comes from the bird that miners took with them. It showed bad air early.

### 26. Ten of one hundred calls

**Picture:** The editor: the two weights change at “ninety” from 100 to 90 and at “ten” from 0 to 10. `kubectl apply -f canary.yaml` in the terminal. Then the count, in two lines: kubectl exec deploy/checkout -- sh -c \ and 'for i in $(seq 100); do curl -s payments/version; echo; done' | sort | uniq -c. Real answer at “ninety-one”: 91 version 1, 9 version 2. The picture of step 25 with the calls: most go to version 1, some to version 2. At “list” the list of payments stands at both versions. In the last sentence the weight goes back to 0, and version 2 is empty.

1. Now Alice changes two numbers in the file: ninety for version one, and ten for version two.
2. Such a number is a weight: the share of one hundred calls. A fault then hits about ten of them.
3. She counts one hundred calls: ninety-one go to version one, and nine to version two.
4. The number is not exactly ten, because each call has its own chance.
5. The list protects version two as well, because it has the same label: app payments.
6. If version two makes errors, she sets its weight to zero, and all calls go to version one.
7. If it is good, she gives it more, step by step.

### 27. Do you need Istio?

**Picture:** Three questions from top to bottom, and the answer at the right of each one. 1: three apps and a network policy, a paper with “from: app=checkout, port 8000”. At “label” a small tag, not a certificate. 2: the certificate and the list of the film. 3: the canary with its two ways. At “memory” a small bar at each proxy. Each answer gets its tick at its word.

1. A mesh is work, and each proxy needs memory. So ask three questions.
2. Do you only want to say which Pods may connect?
3. Then a network policy of Kubernetes can be enough: a list of labels for a group of Pods.
4. It works only if the network of your cluster reads such files. Not every one does.
5. It looks at labels, and it does not encrypt. A Pod with a copied label gets in.
6. Do you need a proven name, and encrypted calls between many services?
7. Then use a mesh such as Istio, and plan a team that looks after it.
8. Do you want only a canary? For this alone, a simpler tool is enough.

### 28. Dos and don’ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason and a small picture: permissive then strict as two switches; two apps with two name signs; the door of payments with its list. Then: a badge with no list; a list with a wrong name and a closed door for all; a call that goes into a Pod with no proxy.

1. Some rules help you with each mesh.
2. Begin with permissive mode, and change to strict later, because old callers have no certificate.
3. Give each app its own service account, because the account is its name.
4. Write the first list for the service with the largest damage, for example the payments.
5. Do not stop after mutual TLS, because a name alone refuses nobody in the mesh.
6. Do not write the names from memory. With one wrong letter, the list shuts out the good caller too.
7. And do not forget the restart, because a Pod with no proxy has no door that checks.

### 29. The letter again, and your turn

**Picture:** Edith at her desk with a new letter of the bank: “Your account in December”, rows, and no row “Wheelhouse 480.00” (green tick). Beside her the letter slot of the end of the opening: the sealed letter from checkout goes in, the letter from newsletter lies on the floor. Under it two steps for the viewer: 1 “choose one service”, 2 “list its callers”. A small paper with the head “payments, called by” and one row “checkout”, and an empty second row with a pen.

1. The stranger is in the newsletter again, and calls the payments of Wheelhouse.
2. The proxy reads the name in the certificate, and the name is not on the list.
3. The call is refused, and no money moves. The next letter for Edith has no strange payment.
4. Mutual TLS proves who calls and hides the text. The policy decides who may call.
5. Now choose the service in your company that needs the most protection.
6. Write a list of the programs that must call it. This list is your first policy.
