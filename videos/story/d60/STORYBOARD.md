# Do you need a service mesh?: storyboard

**Claim:** A mesh costs time, memory and care each week. Take one only when you can name the problem that it solves.

**The idea:** Three healthy programs of the app Rowboat do not reach each other, because the trust anchor of their mesh ended. Max repairs it, and he learns what the chain of certificates is and why it ends. A traffic light in a village and at a large crossing shows the choice one time, in steps 5 and 6. After that, the story is only his work: one route in two meshes, the time of a call, the memory of a proxy, the time of people. Then he fills in four questions, takes the mesh out, and keeps a time limit and a network policy.

| Real thing | In the story |
|---|---|
| The mesh | The traffic light |
| Three programs of one team | The village with one street |
| Many programs and teams | The large crossing |
| Updates, memory, certificates | Power, yearly check, repair service |

## Where the comparison stops

1. The film compares a traffic light with a mesh. A light with no power lets careful drivers pass. A mesh with an ended certificate refuses new connections. Step 6 says this.
2. Nora, the park, the one year and the Sunday are examples. In the lab, the anchor ended after nine and after seven minutes, so the dates in the terminal are the dates of the lab.
3. The terminal lines come from real runs with kind, Kubernetes 1.37, Linkerd 2.20 (edge-26.6.3) and Istio 1.32.2 (redo/brief/runs/d60). Some long lines are shortened.
4. The numbers of the route change from run to run. The five calls of step 23 are an example, and they are easy to calculate.
5. The times of step 24 come from one round of seven on one computer, a Mac with 12 cores (time-mac1.log). A different computer gives different numbers. The memory is what Kubernetes counts for the lab.
6. The memory of one thousand Pods is calculated, not measured.
7. Cilium did not run in this lab. Its row comes from the documentation of Cilium 1.20.
8. The four questions are a help for a decision, not a law. A bank with three programs can need a mesh.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Three programs, and no boat |  | 43 s |
| 2 | Three programs run, and nothing works |  | 35 s |
| 3 | Who stands between the programs? |  | 28 s |
| 4 | One line with a cross |  | 36 s |
| 5 | A traffic light in a village | Village | 22 s |
| 6 | The same light at a large crossing | City | 30 s |
| 7 | What does Linkerd do all day? |  | 33 s |
| 8 | Each program can say: I am the app |  | 30 s |
| 9 | Somebody must be the first |  | 37 s |
| 10 | Why two files, and not one? |  | 43 s |
| 11 | Why does a certificate end? |  | 38 s |
| 12 | Some calls still work. Why? |  | 39 s |
| 13 | A restart makes it worse |  | 29 s |
| 14 | Linkerd knew the date |  | 25 s |
| 15 | New papers for the mesh |  | 28 s |
| 16 | A boat again |  | 31 s |
| 17 | Where can a proxy stand? |  | 37 s |
| 18 | Three meshes, one table |  | 31 s |
| 19 | A new file for each mesh? |  | 33 s |
| 20 | Read the route |  | 30 s |
| 21 | One file, two meshes |  | 33 s |
| 22 | What does one stop cost? |  | 28 s |
| 23 | Which number is true for many calls? |  | 38 s |
| 24 | Two thousand calls, two times |  | 32 s |
| 25 | A proxy that has nothing to do |  | 29 s |
| 26 | The cost that no command shows |  | 30 s |
| 27 | Four questions for Rowboat |  | 34 s |
| 28 | The mesh goes out |  | 28 s |
| 29 | Two small things stay |  | 37 s |
| 30 | When is the answer yes? |  | 28 s |
| 31 | Dos and don’ts |  | 37 s |
| 32 | The next Sunday, and your turn |  | 31 s |

Total: about 17:23.

### 1. Three programs, and no boat

**Picture:** Nora on the bench in the park, the phone in her hand, the pond behind her (cu7-park). The large phone shows the app Rowboat: “Rent a boat”, the button “Rent”, then the line “Sorry, no boats now”. Signs: Expected “Boat rented” (green) at “rent”, Wrong “No boats now” (red) at “sorry”. At “visitor” two more small phones with the same line. Behind the scene, at “three small programs”: a beam balance, straight from the front, large. On the right tray stand three small blocks: app, boats, booking. At “certificate” the left tray comes with a large block “service mesh”, and the left side goes down to the ground. On the large block lie three small weights: at “costs work” the words updates, memory, certificates. The weight “certificates” is red at “ended this morning” (it shows an end date with a cross). The large line above: “3 programs, 1 mesh”. At the title: the same balance, level, the beam green. On the left tray only two small weights: “time limit” and “network policy”. On the right tray the three programs.

1. Nora sits in the park on a Sunday, and she wants to rent a boat with her phone.
2. The app Rowboat answers: sorry, no boats now. Each other visitor gets the same line.
3. But the boats lie at the pier, and the three small programs of the app all run.
4. They do not reach each other, because a signed file with an end date ended this morning.
5. This file, a certificate, belongs to a service mesh: helpers that carry and protect each call.
6. Such a mesh costs work each year, and this small team had no plan for it.
7. In this video, you see what a mesh costs, how one route works in two meshes, and how you decide.

### 2. Three programs run, and nothing works

**Picture:** Max at the left with his laptop. At “programs” three Pods come one after the other in one frame “rowboat”: app, boats, booking (python sign). From the app two arrows: to boats and to booking. Then the black terminal in the folder rowboat. `kubectl get pods` at “list”: three lines, 2/2, Running, green at “Running”. `curl localhost:8600/rent` at “asks for a boat”: a small clock runs to 2 s, then the real line “Sorry, no boats now”, red. `kubectl logs deploy/app -c web --tail=1` at “log”: “no answer from a service: timed out”, red at “no answer”.

1. Max looks after the programs of Rowboat. Kubernetes runs them on a group of machines.
2. He asks for the list of the Pods. A Pod is the small house around one copy of a program.
3. Three Pods are there: the app, boats and booking. Each one says Running, so all looks good.
4. Now Max asks for a boat, as the phone of Nora does.
5. Two seconds go by, and the same line comes back: sorry, no boats now.
6. The log of the app says why. The app asked a service, and no answer came in time.

### 3. Who stands between the programs?

**Picture:** The list of the Pods again, large, only three lines; the column READY is marked at “two of two”. Then one Pod grows: in it the program “app” (orange) and beside it a second box, blue, “proxy”. At “each call” an arrow goes from the program to its proxy, then to the proxy of boats, then to boats. At “leads them” one box “control plane” stands above the three Pods, with thin lines to the three proxies, and a frame “service mesh” goes around the proxies and the control plane. At “each of them can stop it” the arrow stops between the two proxies, red.

1. Look at the list again. Each Pod shows two of two, so two programs live in each house.
2. One is the program of Rowboat. The other one is a proxy.
3. A proxy takes each call of its program and carries it to the other side.
4. Many proxies, and one center that leads them, are a service mesh.
5. So a call from the app to boats goes through two proxies, and each one can stop it.

### 4. One line with a cross

**Picture:** The terminal, large. typed at “starts it”: linkerd check. Real output, shortened: “linkerd-existence” with ticks, “linkerd-config” with ticks, then “linkerd-identity”: “√ certificate config is valid”, “√ trust anchors are using supported crypto algorithm”, “× trust anchors are within their validity period”, “    Invalid anchors:”, “    * 3692... root.linkerd.cluster.local not valid anymore. Expired on ...”, last “Status check results are ×”. The line with × is red at “cross”. At “does not know” the words “trust anchor” stand large beside the terminal with an empty card under them. At the last sentence two cards: “What does it do for us?” and “What does it want from us?”.

1. The mesh of Rowboat has the name Linkerd, and it brings a test command.
2. Max starts it. Linkerd looks at one part after the other, and gives each good part a tick.
3. Then one line gets a cross: the trust anchors are not valid any more. They ended.
4. Max does not know this word. He knows only this: a file had an end date, and it is over.
5. Somebody installed the mesh one year ago, and it always worked. So Max asks two questions.
6. What does this mesh do for us? And what does it want from us?

### 5. A traffic light in a village

**Picture:** A small village in soft 3D: one street, a few houses, one car that comes. At “traffic light” a light goes up at the only junction. At “power, a check” three small things come beside it, one at each word: a power cable, a paper “yearly check”, a van “repair”. At “nobody comes” the paper turns red, and the light stays red. One car waits at the red light, and the crossing road is empty.

1. Think of a village with one street. Only a few cars pass in one hour.
2. Somebody puts a traffic light there. It works, and all people feel safe.
3. But the light needs power, a check each year, and a repair service.
4. After one year, nobody comes for the check. The light stays red, and the road is empty.

### 6. The same light at a large crossing

**Picture:** The same soft 3D look: a large crossing in a city with many roads, buses, cars, people on foot, and the same traffic light, green. At “nobody gets through” for one moment without the light: all cars stand in the middle; then the light comes back and they go. At “the place decides” the village and the crossing stand beside each other, small, with the same light. At “lets them” a dark light in the village: a car goes slowly over the junction. At “refuses” the picture stays calm, only a small closed sign on the road.

1. Now think of a large crossing in a city: many roads, many buses, and people on foot.
2. Nobody gets through here without a light. So its power and its check are worth the money.
3. It is the same light. Only the place decides if it is worth the work.
4. A mesh is such a light, and an app with three programs can be a village.
5. One thing is different. A light with no power lets careful drivers pass. A mesh refuses the call.

### 7. What does Linkerd do all day?

**Picture:** The software again, flat: the frame rowboat with the three Pods, each with its blue proxy. A call goes from the app to boats. At “encrypt” the line between the two proxies becomes a closed pipe, and in the pipe the text “GET /free” becomes random signs. At “names” each proxy shows a small paper: “app”, “boats”. A tick at each paper. At “mutual TLS” the name stands over the pipe. At “no setting” an empty file “settings: 0 lines” at the side.

1. Back to Rowboat. What does Linkerd do there all day?
2. It puts a proxy beside each program, and these proxies protect each call in two ways.
3. First, they encrypt it. Somebody who listens on the way sees only random signs.
4. Second, both sides show a proof of their name. So boats knows that the app calls.
5. The two together have the name mutual TLS. TLS is the lock that your browser uses too.
6. Linkerd does this from the first minute, and nobody at Rowboat wrote a setting for it.

### 8. Each program can say: I am the app

**Picture:** The proxy of boats as a door, from the front. Two callers come: the app (orange) and a grey box “?”. Both have a sign “I am the app”. At “certificate” the app gets a paper with three fields that come at their words: name “app”, end “tomorrow”, signature (a blue seal). At “stranger” the grey box gets a paper with the same name and a seal in another colour. At the last sentence both papers lie beside each other under the question “Which seal is good?”.

1. But how do you prove a name? Each program can say: I am the app.
2. So a proxy shows a certificate: a small file with its name, an end date and a signature.
3. The signature comes from Linkerd. It checks the pass of the Pod from Kubernetes, then it signs.
4. But a stranger can also write such a file, and put a signature of its own under it.
5. So the proxy of boats has a new question: which signatures are good?

### 9. Somebody must be the first

**Picture:** The same door of boats. At “in advance” a paper comes to the inside of the door, before any caller is there: a certificate with a blue seal and no name of a program. The app holds its paper beside it: the seal is the same, tick, the door opens, green. The stranger holds its paper beside it: another seal, the door stays closed, red. At “trust anchor” the paper on the inside gets this name, and under it, small, “also: root certificate”. In the last sentence the paper on the inside gets the red mark “ended”: the app stands before the closed door too.

1. Think of the proof as a chain of questions. At some point, you must believe one answer.
2. So each proxy gets one certificate in advance, when it starts. It believes this one with no proof.
3. It compares each other certificate with this one. The paper of the app fits, so its call goes in.
4. The paper of the stranger does not fit, so the connection ends.
5. This first certificate is called the trust anchor. A different word for it is root certificate.
6. When the trust anchor is not valid, no paper fits any more, not even the paper of the app.

### 10. Why two files, and not one?

**Picture:** Left a cluster frame, right a safe. The trust anchor stands with a key (gold) in the cluster. At “each day” three new proxies come and get their names, the key signs. At “steals” a grey hand takes the key, and grey papers “app”, “boats”, “booking” come out of it, red. Then back: at “only one helper” the anchor signs one paper “issuer” with a small key of its own, and at “safe” the gold key goes into the safe, the door closes, green. The small key signs the names of new proxies. At “chain” three papers stand in a row with two arrows: trust anchor, issuer, name “boats”.

1. Each certificate that signs has a secret key. Only this key can make its signatures.
2. New proxies start on each day. So a key must be in the cluster all the time, and sign.
3. If somebody steals the key of the anchor, this person can sign a paper with any name.
4. So the anchor signs only one helper, and then its key goes into a safe place.
5. The helper stays in the cluster and signs the names. It is called the issuer.
6. A thief can take this key too. But you can change an issuer often: the proxies stay as they are.
7. Now you have a chain: the anchor signs the issuer, and the issuer signs the name of boats.

### 11. Why does a certificate end?

**Picture:** The chain of the last step: three papers. Under each one a line of time. At “one day” the line of the name “boats” is short, and at “renews” a new short line follows it, again and again, with a small circle arrow. At “one year” the lines of issuer and anchor are long, both end at the same mark, and no arrow follows. At “nobody” a red question mark at the end mark. In the last sentence the three lines reach the end mark: anchor red, issuer red, and the short line of “boats” is cut at the same mark, red.

1. Why does such a file have an end at all? Because a thief can steal its secret key.
2. With an end date, a stolen key is good for a short time only, and not for all time.
3. The name of a proxy lives for one day. Linkerd makes a new one before the old one ends.
4. The anchor and the issuer live for one year here. Less is more work, and more helps the thief.
5. Nobody renews these two for you. This is work of the team.
6. And no name lives longer than its anchor. On that day, all of them end at the same second.

### 12. Some calls still work. Why?

**Picture:** Two proxies, app and boats, with a gap between them. At “opens a line” a line comes between them, and at its start the two papers are shown, two ticks. At “many calls” small parts go over the line one after the other, no papers. A calendar page above turns to the end date at “after the end”: the line stays, and the parts go on, green, with a counter “4 minutes”. Then the line goes away (grey, “quiet, closed”). At “new line” a new line tries to start, the papers are shown, red cross. At the last sentence the clock “Sunday, morning” and the phone of Nora.

1. When does a proxy look at the date? Not at each call, because this check needs time.
2. Two proxies first open a line between them, a connection. Then many calls go over this line.
3. They show their papers only at its start. So an open line can go on after the end.
4. In our test, a call each two seconds still arrived, until we stopped, four minutes after the end.
5. But a line with no calls is closed after a short time, and a new line needs a valid paper.
6. In the night nobody rented a boat, so all lines were closed. The first guest got the error.

### 13. A restart makes it worse

**Picture:** The terminal beside the three Pods. `kubectl rollout restart deployment/boats` at “starts boats again”. Then `kubectl get pods` at “list”: the real lines, the new Pod of boats 0/2 Init:1/2 (red at “zero of two”), the old one 2/2 Running (green at “old one”). In the picture the new Pod stands beside the old one, its proxy has an empty paper “name: ?”, and its program is dark. At “control plane” the box of the control plane with the text of the log “certificate has expired”, small.

1. Many people try one thing first: start it again. Max starts boats again.
2. The new Pod asks Linkerd for its name. But the issuer has ended too, so it signs nothing.
3. With no name, the new proxy does not start, and the program behind it waits: zero of two.
4. Kubernetes sees this, and it keeps the old Pod until the new one is ready.
5. So the old programs go on, new lines fail, and new Pods do not start.

### 14. Linkerd knew the date

**Picture:** A line of time of one year, from “install” to “end”. At “sixty days” a yellow mark near the end: a small terminal with the real line “‼ trust anchors are valid for at least 60 days” and “will expire on ...”. Under the line a row of days with no footprints: nobody starts the command. At “no message” a phone with no message on it, grey. At the last sentence a calendar page of the team gets a date with a green ring.

1. Did nobody know the date? Linkerd knew it, and it gives a warning sixty days before the end.
2. But this warning stands only in the output of linkerd check, and nobody started this command.
3. In the lists of Kubernetes, all lights stayed green, because the programs themselves are healthy.
4. So a date in a tool is not enough. Write it down where the team looks each week.

### 15. New papers for the mesh

**Picture:** The terminal, large, two commands. At “new anchor” `./certificates.sh new "1 year"`, answer “ca.crt, issuer.crt, issuer.key: good for 1 year”. At the side the three files come as papers: anchor, issuer, and the small key. typed at “upgrade”: linkerd upgrade --force \ and the lines --identity-trust-anchors-file new/ca.crt \, --identity-issuer-certificate-file new/issuer.crt \, --identity-issuer-key-file new/issuer.key \, | kubectl apply -f -. At “gives” the papers go to the control plane. At “do not fit” the three proxies still hold the old anchor, grey.

1. Max repairs it in three moves. First, a small script makes a new anchor and a new issuer.
2. It takes the tool openssl, and it gives the two files a life of one year.
3. Second, Max gives them to Linkerd with the command upgrade.
4. Linkerd refuses at first: the old proxies do not know the new anchor. This is a good warning.
5. But here nothing works, so nothing can break. Max adds the word force.

### 16. A boat again

**Picture:** The terminal: `kubectl rollout restart deployment` at “third”, three lines “restarted”; the three Pods are replaced one after the other, and each new proxy gets the new anchor, blue. Then `curl localhost:8600/rent`: “Boat rented: boat 7, from version 1”, green. Then `openssl x509 -noout -enddate -in new/ca.crt`: “notAfter=...” with the year 2027. At “calendar” this date goes into a calendar page, and a second ring stands two months before it.

1. Third, he starts the three programs again, because a proxy reads its anchor only at its start.
2. Then he asks for a boat: boat rented. The phone of Nora works again.
3. Max reads the end date of the new anchor. It ends in one year, on the same day.
4. He writes it into the calendar of the team, and a second note two months earlier, to have time.
5. Next year, this work comes again. So now Max asks: do we need this mesh at all?

### 17. Where can a proxy stand?

**Picture:** Two machines, one after the other, in the same place. First machine: three Pods, each with its own small proxy, and the name Linkerd at “Linkerd”; at “Istio” the proxies get the sign of Envoy and the name Istio. Then the second machine: at “the core” a wide layer “kernel” lies under the three Pods, and each arrow goes down through it and up again. At “small programs” three small green parts come into the layer. At “read a web address” one single Envoy box stands on the machine, for all three Pods. The name Cilium.

1. Maybe a different mesh needs less work. Max first asks: where do the proxies stand?
2. Linkerd puts a small proxy into each Pod. Istio does this too, with the larger proxy Envoy.
3. But each call already goes through one place: the kernel, the core of the system on the machine.
4. The mesh Cilium puts small programs into this kernel, and they forward or refuse the calls.
5. The kernel does not read web addresses. For this, Cilium runs one Envoy for the full machine.
6. So fewer proxies run. But Cilium is also the network of the cluster, so the change is large.

### 18. Three meshes, one table

**Picture:** A table with three rows, Linkerd, Istio, Cilium, and three columns: “Proxy”, “Good at”, “You look after”. One row comes at a time. Linkerd: one small one in each Pod | encryption with no settings | two certificates, updates. Istio: Envoy in each Pod, or one for each machine | the most rules | many settings, updates. Cilium: kernel, one Envoy for each machine | network and mesh in one | the network of the cluster. At “test version” a yellow mark at the row Cilium: “proof of names: beta”. At the last sentence the last column is marked, no cell is empty.

1. Linkerd gives you encryption and names at once, with few settings and few choices.
2. Istio has the most rules, for example who may call which address. So you also learn the most.
3. It can also run with one shared proxy on each machine, and then the Pods stay as they are.
4. Cilium is network and mesh in one. Its proof of names between programs is still a test version.
5. Look at the last column. In each row stands work, and no row is empty.

### 19. A new file for each mesh?

**Picture:** Boats at the right in two versions: “boats” and “boats-v2”. The app at the left. Ten small calls in a row: nine go to boats, one goes to boats-v2, at “ten of one hundred”. Then three papers of three colours, one for each mesh, with three forms, and the same wish in each one: “90 / 10”, red at “write it again”. At “one form” the three papers become one paper with the head “kind: HTTPRoute”.

1. Max has one more question. If he takes a mesh today, can he leave it tomorrow?
2. He has one wish: ten of one hundred calls go to a new version of boats, as a careful test.
3. In the past, each mesh had its own form for this wish. A new mesh meant: write it again.
4. So the people of many projects made one form for all. It is a Kubernetes file: an HTTP route.
5. It says for which calls it is good, and which part of them goes to which place.

### 20. Read the route

**Picture:** The editor, large, with the real file httproute-canary.yaml, from “kind: HTTPRoute” on. Three marks, one after the other: at “parent” the lines parentRefs, kind: Service, name: boats; at “ninety” name: boats and weight: 90; at “ten” name: boats-v2 and weight: 10. At the right the picture of the last step: the parent is the Service boats, then two ways with 90 and 10. At “GAMMA” the name stands over the file.

1. This is the file of Max. Read it in two parts.
2. The first part is the parent. Here, it is the service boats: the fixed name of these Pods.
3. So the rule is good for each call to boats, and the proxy of the caller obeys it.
4. The second part has the shares: ninety for the old version, and ten for the new one.
5. A route with a service as its parent is called a GAMMA route. GAMMA is the project behind it.

### 21. One file, two meshes

**Picture:** Two terminals, one after the other in the same place, with the title “Linkerd” and then “Istio, a second test”. typed: kubectl apply -f httproute-canary.yaml, answer “httproute.gateway.networking.k8s.io/boats-canary created”. Then `for i in $(seq 100); do curl localhost:8600/rent; done | sort | uniq -c`. Real answer in Linkerd:   92 Boat rented: boat 7, from version 1 /    8 Boat rented: boat 7, from version 2. Beside it a bar of 100 small boats, 8 of them green. Then the title Istio and its count:   89 Boat rented: boat 7, from version 1 /   11 Boat rented: boat 7, from version 2, and a second bar. The file stands between the two bars, with the words “not changed”.

1. Max applies the file in the cluster with Linkerd, and then he rents one hundred boats.
2. Ninety-two answers come from version one, and eight from version two.
3. The number is not exactly ten, because each call has a chance of its own.
4. Then he takes the same file to a test cluster with Istio, and he changes nothing in it.
5. Here, eighty-nine answers come from version one, and eleven from version two.
6. So a route can move with you. But the route was never the expensive part of a mesh.

### 22. What does one stop cost?

**Picture:** Two ways, one above the other, with the same ends: app at the left, boats at the right. Above: one straight arrow. Below: the arrow stops at two blue proxies. A small clock runs at each proxy at “needs time”. At “hop” the word stands at one stop. At “latency” a line of time from the question to the answer under each way, the lower one is a little longer. At the last sentence five calls of the same way with five clocks that show different times.

1. What is expensive, then? The first cost is time.
2. With no mesh, a call goes straight from the app to boats. With Linkerd, it stops two times.
3. Each stop at a program on the way is a hop, and each hop needs time.
4. The time from the question to the answer has a name too: the latency.
5. How much is it? Max can measure one call. But the next call has a different time.

### 23. Which number is true for many calls?

**Picture:** Five bars side by side, one for each call: 1, 1, 1, 2, 20 (example, milliseconds). At “five” a line for the average at the height 5: it touches no bar, red. Then the bars stand in order, and at “in the middle” the third one turns blue: 1. The name “median” at its word. At “twenty” the last bar turns yellow, and the name “slow end”. The word “Example numbers” at the edge.

1. Take five calls: one, one, one, two and twenty milliseconds. That is thousandths of a second.
2. The average is five. But not one call needed five, because one slow call pulls it up.
3. So put the calls in order, and take the one in the middle: one millisecond.
4. This number is the median. Half of the calls are as fast or faster, so it shows a normal call.
5. But the median hides the twenty, and a person waited for it. So look at the slow end too.
6. The slowest of many can be chance. So he takes this limit: only one of one hundred is slower.

### 24. Two thousand calls, two times

**Picture:** The terminal with the real command in two lines: kubectl exec -i deploy/app -c web -- \ and python - http://boats/free 2000 < measure.py. First with the title “no mesh”: 2000 calls: median 0.52 ms, slowest 1 percent from 1.09 ms. Then with the title “Linkerd”: 2000 calls: median 0.66 ms, slowest 1 percent from 1.61 ms. Under it two pairs of bars: median and slow end, grey for no mesh, blue for Linkerd, with the numbers. At “one second” a wide bar of 1000 ms, and in it the added time as a thin line.

1. Max sends two thousand calls from the app to boats, first with no mesh, then with Linkerd.
2. With no mesh, the median is about half of one millisecond.
3. With Linkerd, it is about two thirds of one millisecond. So two small proxies need little time.
4. The slow end grows too: from one point one milliseconds to one point six.
5. For Nora, this is nothing. A person does not feel a part of one millisecond.
6. It counts when one click needs hundreds of calls, one after the other.

### 25. A proxy that has nothing to do

**Picture:** Night over the frame rowboat: no call moves. Each Pod has two bars of memory: the program and the proxy. At “holds” the numbers come at the proxies: about 5 MB each. The terminal: `docker exec rowboat-control-plane crictl stats`, only the columns NAME and MEM of the lines web and linkerd-proxy. Then the control plane beside it with its own bar: 80 MB. At “one thousand” a grid of small Pods, each with a thin blue bar, and the sum 5 GB, marked “calculated”.

1. The second cost is memory: the place where a program keeps its things while it runs.
2. A proxy holds memory all day, also in the night, when no call comes.
3. One idle proxy of Linkerd holds about five megabytes here. The program beside it holds seventeen.
4. The center of the mesh holds about eighty megabytes, also for only three programs.
5. That is little for one laptop. But each new Pod brings one more proxy, and you pay for each.

### 26. The cost that no command shows

**Picture:** A calendar of one year, twelve fields. At “new version” small blue marks come in many of the fields; at one of them the three Pods start again. At “two dates” two red-ringed days for anchor and issuer. At “fault” one long way of a call with five places, and a question mark at each: app, proxy, proxy, boats, control plane. At “name” an empty name sign “owner of the mesh: ?”, which stays empty.

1. The third cost is the time of people, and for a small team it is the largest one.
2. Linkerd has a new version nearly each week. A proxy gets it only when its Pod starts again.
3. The certificates have their dates, and somebody must know how to change them.
4. And in each fault, two more programs stand on the way. This Sunday showed it.
5. So a mesh needs an owner: a person with a name, and a second one for the holidays.

### 27. Four questions for Rowboat

**Picture:** A paper with four questions, large, and a box at each one. They come one after the other, and each one gets the answer “no” at its word: 1 “Must we encrypt each call inside?”, 2 “Must each program prove its name?”, 3 “Many teams, many languages?”, 4 “Who has time for the mesh?”. Under them at “not yet” the large line “No mesh yet”, green. At “half a year” a small calendar with a date “ask again”.

1. Now Max can decide. A cost is fine when it solves a problem, so he looks for the problem.
2. Does a customer or a law ask for encryption between our programs? No.
3. Must our programs prove their names to each other? No, one team wrote all three.
4. Do many teams with many languages need the same rules? No, we have one language.
5. Is there a person with time for the mesh? No.
6. Four times no. So the answer is: no mesh yet. In half a year, he asks these questions again.

### 28. The mesh goes out

**Picture:** The terminal: `kubectl annotate namespace rowboat linkerd.io/inject-` at “mark”, `kubectl rollout restart deployment` at “starts”, then `kubectl get pods`: three lines 1/1 Running, marked at “one of one”. In the picture the blue proxies go away, one after the other, and the control plane is alone. Clear the window. `linkerd uninstall | kubectl delete -f -` at “removes”: the control plane goes. `curl localhost:8600/rent`: “Boat rented: boat 7, from version 1”, green.

1. Max takes the mesh out in the right order: first the proxies, then the center.
2. The namespace, the folder of these programs, has a mark for Linkerd. Max deletes this mark.
3. He starts the programs again. Now each Pod shows one of one, and no proxy is there.
4. Then he removes Linkerd itself, and asks for a boat: boat rented.
5. In the other order, the proxies stay behind, and nobody gives them names any more.

### 29. Two small things stay

**Picture:** The two weights of the opening come, one after the other, each with its real lines. At “time limit” the editor with two lines of rowboat.py: LIMIT = 2 and return urlopen(url, timeout=LIMIT)... At “network policy” the real file networkpolicy.yaml, shortened: podSelector with values: [boats, booking], from: app: app. Then the terminal: `kubectl apply -f networkpolicy.yaml`, `curl localhost:8600/rent` with “Boat rented: ...” green, then booking asks boats (the command in two lines), and the last real line “urllib.error.URLError: <urlopen error timed out>”, with a closed gate between booking and boats, green, because this is wanted.

1. Is Rowboat open to each fault now? No. Two small things stay, and they have no end date.
2. First, a time limit in the code: a call gives up after two seconds. Good ones need milliseconds.
3. The second is a network policy: a list in Kubernetes that says which Pods may call.
4. Only the app may call boats and booking. Max tests it, and the app still gets its boat.
5. Then booking asks boats. It has no business there, so no answer comes. The list works.
6. The list reads only labels, and it encrypts nothing. For one small team, this is enough.

### 30. When is the answer yes?

**Picture:** The large crossing of step 6, now as software, flat: about forty small programs in five team colours, with many lines between them. Three cards come at their words: “a rule of a customer”, “many teams, many languages”, “the same work in each program”. At “one namespace” one part of the picture gets blue proxies, and the rest waits, grey. At “gets better” two numbers “before” and “after” with an arrow.

1. The answer can also be yes. Think of the large crossing.
2. A customer or a law asks for encryption and a proven name for each call inside.
3. Or many teams write in many languages, and each one builds the same protection again.
4. Then one mesh is less work than forty small solutions, and a person can look after it.
5. Begin with one namespace. Measure before and after, and go on only when your problem gets smaller.

### 31. Dos and don’ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason.

1. Some rules help you with each mesh.
2. Write down the problem first. With no problem, you cannot see if the mesh helps.
3. Put the end dates of the certificates into a calendar, because no list of Pods shows them.
4. Measure on your own machines, because the numbers of others come from other machines.
5. Do not take a mesh because large companies have one. They have the large crossing.
6. Do not start all Pods again when certificates ended. New Pods get no name, and wait.
7. And do not let the install make your anchor, because then its key stays in the cluster.

### 32. The next Sunday, and your turn

**Picture:** Nora in a boat on the pond, the phone shows “Boat rented”, green. Beside her the balance of the end of the opening: level, on the left tray “time limit” and “network policy”, on the right tray the three programs. At “your turn” a calendar page with an empty line “certificate of ..., ends on ...” and a pen. Two steps for the viewer: 1 “find a tool that made its own certificates”, 2 “write its last day into the calendar”.

1. One week later, Nora sits in the park again. She taps on rent, and the app says: boat rented.
2. Three programs talk to each other, with a time limit and a short list of callers.
3. A mesh is a good tool, but it costs time, memory and care. So take it for a real problem.
4. Now it is your turn. Which tool at your work made its own certificates?
5. Find its end dates today, and write the last day of each certificate into your calendar.
