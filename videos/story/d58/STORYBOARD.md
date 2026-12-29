# Why a service mesh: storyboard

**Claim:** Put a proxy beside each service. It sets a time limit, tries again, and takes a sick copy out, and the app does not change.

**The idea:** Tom looks after Wheelhouse, an online shop for bicycle parts. One copy of a small service hangs, the shop waits with no time limit, and all pages stand still. An assistant who makes the phone calls of an office worker shows the cure one time, in steps 6 and 7: hang up, call the next person, leave out the silent one. After that, the story is only the work of Tom: he puts the proxy Envoy in front of the two copies, reads its file word by word, stops one timetable, and sees the retry and the flag. At the end, one proxy becomes many: sidecar, control plane, mesh.

| Real thing | In the story |
|---|---|
| The service (the shop) | The worker, who only says what is needed |
| The proxy Envoy | The assistant, who makes the call |
| Time limit | The assistant hangs up after one minute |
| Retry on a different copy | The assistant calls the next person of the team |
| Outlier detection | A person who fails three times gets no calls for some time |

## Where the comparison stops

1. The assistant understands the talk. The proxy reads only the outside of a request: address, method, status and time. Step 7 says this.
2. Listener, route and cluster have no partner in the office. Steps 9 to 11 show them flat.
3. Wheelhouse, Ben, the four workers, the 32 euros and the forty services are examples. The minutes that Ben waits are an example too: in the lab, each customer stops after ten seconds.
4. The terminal lines come from a real run on a laptop with Docker Compose and Envoy 1.38.9 (redo/brief/runs/d58/film.log). In step 3, five of twenty orders are sent. This number changes from run to run, because Docker gives the copies in no fixed order. The front page gave no answer in each run.
5. Envoy runs with one worker thread in this lab, so the two copies take turns exactly. With more threads, each thread counts for itself.
6. The sidecar and the mesh of steps 20 and 21 are from the documentation of Istio and Kubernetes. They do not run in this lab. A mesh can also work without a sidecar, with one proxy for each node; the page says it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One slow service, and a full shop stands still |  | 44 s |
| 2 | One request, and no answer |  | 47 s |
| 3 | Why do all pages stop? |  | 37 s |
| 4 | What is a time limit? |  | 31 s |
| 5 | Two places for the cure |  | 29 s |
| 6 | An assistant makes the calls | Office | 22 s |
| 7 | Hang up, call the next person | Office | 29 s |
| 8 | What is a proxy? |  | 31 s |
| 9 | What is a listener? |  | 23 s |
| 10 | What is a route? |  | 27 s |
| 11 | What is a cluster in Envoy? |  | 27 s |
| 12 | Tom starts the proxy |  | 29 s |
| 13 | Two limits in the file |  | 26 s |
| 14 | What is a retry? |  | 34 s |
| 15 | A retry has a price |  | 40 s |
| 16 | What is outlier detection? |  | 32 s |
| 17 | Tom reads the flag |  | 27 s |
| 18 | Twenty orders again |  | 27 s |
| 19 | The way of one request |  | 28 s |
| 20 | What is a sidecar? |  | 34 s |
| 21 | What is a service mesh? |  | 37 s |
| 22 | Do you need a service mesh? |  | 37 s |
| 23 | Dos and don’ts |  | 40 s |
| 24 | The order of Ben again, and your turn |  | 35 s |

Total: about 12:50.

### 1. One slow service, and a full shop stands still

**Picture:** Ben in his workshop beside the bicycle on the repair stand, a phone in his hand (cu4-workshop). The large phone shows the page of the shop Wheelhouse: “Bicycle chain”, the button “Order”, then a wheel that turns and turns. Signs: Expected “Order sent” (green) at “chain”, Wrong “Page stands still” (red) at “No error”. Behind the scene, at “small service”: a toll station from the front with four lanes, straight and large. The large line above it: “4 workers of the shop”. One barrier does not open; its sign says “delivery day”. At “no time limit” a clock over this barrier with a hand that turns with no end, in red. At “four workers” the queue fills all four lanes. At “green” a small green light on the closed barrier. At the title: the same station. The bad lane has a closed sign and is empty, the cars use the other lanes, the barriers are green, and each lane has a clock that shows “1 s”.

1. Ben, a bicycle mechanic, orders a chain in your online shop, and the page loads and loads.
2. No error comes. After a few minutes, Ben buys the chain in a different shop.
3. One small service is slow. It only tells the delivery day.
4. Your shop waits for this answer with no time limit, so the order holds one worker.
5. Soon all four workers wait, and each page of the shop stands still.
6. Each light stays green, because a service that only waits reports no error.
7. A service mesh puts a helper beside each service, and the helper makes the calls.
8. In this video, you see how it sets a time limit, tries again, and takes a sick copy out.

### 2. One request, and no answer

**Picture:** Tom at the left. At “shop” the three programs come one after the other: the shop Wheelhouse, then behind it the delivery service in two containers, delivery-a and delivery-b (python sign), then behind each copy its own timetable (a small table with “Thursday”). Then the black terminal in the folder wheelhouse. `docker compose up -d --wait` at “starts”. `docker compose pause timetable-b` at “stops”: the timetable of copy B gets a blue pause sign. typed: curl -m 10 localhost:8002/day at “asks”. A clock beside it runs to 10 s, then the real line “curl: (28) Operation timed out after 10010 milliseconds with 0 bytes received”, red at “not one byte”. At “health” `curl localhost:8002/health`, answer “ok”, a green light on copy B; at the last sentence the light and the clock stand beside each other.

1. Tom looks after this shop. Its name is Wheelhouse, and it sells bicycle parts.
2. The shop asks a second program for the delivery day: the delivery service.
3. This service runs two times, as copy A and copy B. Each copy reads the day from a timetable.
4. Tom starts all of this on his laptop. Then he stops the timetable of copy B, with pause.
5. Now he asks copy B for a day, and he gives curl a limit of ten seconds.
6. Ten seconds later, not one byte is there, and copy B did not say that it has a problem.
7. Then Tom asks for its health page. Copy B answers at once: ok.
8. The health page does not read the timetable, so the light of copy B stays green.

### 3. Why do all pages stop?

**Picture:** The shop, large, from the front: four workers as four places at a counter (the same number as the four lanes). Orders come in as small papers. An order goes to a worker, then a line to copy A or copy B. A line to copy A comes back at once. A line to copy B stays, and its worker turns grey with a small clock. One, two, three, four. At “front page” a visitor who only wants the front page stands outside. Below, the terminal: `python3 orders.py 20` at “twenty”, with the real three lines: “20 orders, 5 sent, 15 with no good answer”, “time: 10.1 seconds”, “front page: no answer in 5 seconds”. The last line gets a red cross at “front page”.

1. But why does one slow copy stop the full shop? It has four workers, for four pages at a time.
2. Each page needs one worker, from the first moment to the last one.
3. An order goes to copy A or to copy B. From copy A, the answer comes at once.
4. With copy B, the worker waits. The next order can take the next worker, and so on.
5. Tom sends twenty orders at the same moment. Five are sent, and then all four workers wait.
6. Even the front page gives no answer now, and it does not need a delivery day.

### 4. What is a time limit?

**Picture:** The editor with one real line of shop.py: `answer = json.load(urlopen(DELIVERY + "/day"))    # no time limit`. The call urlopen is marked at “asks”. Under it a line of time that grows to the right and never ends, with a worker at its start, red at “for hours”. Then a second line of time below it: at “one second” a small gate closes at 1 s, green, and the worker is free again and takes the next paper. At “error” a small sign “too late” at the gate.

1. Look at the line in the shop that asks for the day. It says what to ask, and no more.
2. It does not say how long to wait. So a worker can wait for hours.
3. A time limit is this missing part: the longest time that a caller waits for an answer.
4. With a limit of one second, the worker stops the call after one second.
5. The worker gets an error in place of a day, but the next customer can have this worker.

### 5. Two places for the cure

**Picture:** Two halves, one after the other in the same places. Left: three apps as containers with their known signs, Python (shop), Java (payments), Node.js (newsletter); in each app a small box “library” in its own colour. At “new build” each app gets the sign of a build, one after the other. Right: the same three apps with no box in them. Beside each app stands one helper, three times the same shape and colour (blue). At “settings” one small paper lies at each helper and none in the apps.

1. Where do you put this limit? Tom sees two places.
2. The first place is a library in each app: ready code that adds limits to the calls.
3. But each language needs a different library, and each change needs a new build of the app.
4. The second place is outside the app: one helper beside each app, which makes its calls.
5. The helper is the same for all languages, and its settings are in a file, not in the app.

### 6. An assistant makes the calls

**Picture:** An office in soft 3D: a worker at a desk with papers, and beside the worker an assistant with a telephone. At “asks” a speech sign from the worker: “Which day can we deliver?”. The assistant takes the telephone and calls. Far right the transport company with two people at two telephones. Nobody takes the first telephone: it rings, and a clock on the desk of the assistant runs. The worker goes on with the papers.

1. In an office, a worker needs a delivery day from a transport company.
2. The worker does not call. An assistant sits beside the worker and makes all the calls.
3. The worker only says what is needed: ask them for the day.
4. The assistant calls the first person of the company. It rings and rings, and nobody answers.

### 7. Hang up, call the next person

**Picture:** The same office. The clock of the assistant comes to one minute: the assistant puts the telephone down. The second person of the company takes the call at once, and the day goes to the worker, green. Then a list of names on the desk of the assistant: beside the first name one, two, three small red marks, one at each number of the voice. At “no calls” a line goes through the first name, with a small clock beside it.

1. After one minute, the assistant hangs up and calls a different person of the same team.
2. This person answers, and the worker gets the day. The worker does not know of the first call.
3. After three failed calls to the first person, the assistant stops for some time.
4. All calls go to the others now. Later, the assistant tries the first person again.
5. An assistant understands the talk. The helper of an app sees less: address, status and time.

### 8. What is a proxy?

**Picture:** The software again, flat. At the left the shop, at the right the two copies of the delivery service. A direct line from the shop to the copies. At “between” the line opens, and a box comes into it with the known sign of Envoy and the words “proxy”. The request goes shop, proxy, copy, and the answer comes back the same way. At “assistant” the small words “makes the call” under the proxy.

1. For an app, this assistant is a proxy.
2. A proxy is a program that stands between a caller and a service.
3. It takes the request, makes the real call, and brings the answer back.
4. So the time limit can live in the proxy, and the shop stays as it is.
5. Tom takes the proxy Envoy, because it is free, and because many service meshes use it.
6. Envoy does what one file says. We read this file from the top to the bottom.

### 9. What is a listener?

**Picture:** The start of the big picture that grows in the next three steps: a large frame “Envoy”. At its left edge a door with the number 10000. The editor shows three real lines of envoy.yaml: `listeners:`, `- name: door`, `socket_address: { address: 0.0.0.0, port_value: 10000 }`. At “port” the 10000 is marked in the file and at the door at the same moment. A request comes to the door and goes in. At “Without” the door goes away and the request stops at the wall, red.

1. The first word in the file is listener.
2. A listener is the door of Envoy: the address and the port where requests come in.
3. Tom has one listener, on port ten thousand.
4. Behind the door, a filter reads the request as HTTP: its address and its method.
5. Without a listener, Envoy runs, but no request can come in.

### 10. What is a route?

**Picture:** The same frame. Behind the door comes a sign post, the route. The editor shows `- match: { prefix: "/" }`, `route:`, `cluster: delivery`. The request stops at the sign post, its address /day lights up at “address”, the sign “/ goes to delivery” lights up at “rule”. At “more routes” two more signs come, grey: “/pay goes to payments”, “/stock goes to stock”, with the word “example”.

1. Now the request is in. Where does it go? The route decides this.
2. A route is a rule: when the address of a request fits, send it to this group.
3. The rule of Tom fits each address, because each address begins with a slash.
4. So all requests go to the group with the name delivery.
5. A larger shop has more routes, for example one for payments and one for the stock.

### 11. What is a cluster in Envoy?

**Picture:** The same frame. At the right end comes a group “delivery” with two entries: delivery-a:8000 and delivery-b:8000. The editor shows `clusters:`, `- name: delivery`, and the two endpoint lines (shortened: address: delivery-a, address: delivery-b). At “takes turns” four small requests go out: a, b, a, b. At “Kubernetes” a small picture of a Kubernetes cluster (the wheel sign and three racks) beside it, with a sign that says “not this”.

1. This group is called a cluster. In Envoy, a cluster is a list of copies of one service.
2. The cluster delivery has two addresses: copy A and copy B.
3. Envoy takes turns: one request goes to copy A, and the next one goes to copy B.
4. Be careful with this word. A cluster in Kubernetes is a group of servers.
5. So a request has a short way now: listener, route, cluster, copy.

### 12. Tom starts the proxy

**Picture:** The terminal in the folder wheelhouse. First `docker compose unpause timetable-b`, and the pause sign at copy B goes away. typed: docker compose -f compose.yaml -f compose.proxy.yaml up -d (in two lines). Then two times `curl localhost:10000/day` with the real answers {"copy": "a", "day": "Thursday"} and {"copy": "b", "day": "Thursday"}; the letters a and b are marked. Beside the terminal the small editor with the one changed line: `DELIVERY_URL: http://envoy:10000`. Above it shop.py with a lock and the words “not changed”.

1. Tom lets the timetable of copy B run again, so both copies are good.
2. Then he starts the proxy. A second file for Docker Compose adds Envoy to the shop.
3. He sends two requests to port ten thousand. Copy A answers, and then copy B answers.
4. One line changed for the shop: it calls the address of Envoy, not the address of the service.
5. The code of the shop is the same, and nobody built it again.

### 13. Two limits in the file

**Picture:** The editor with the real lines of the route: `timeout: 3s`, `retry_policy:`, `num_retries: 2`, `per_try_timeout: 1s`. Under it a line of time from 0 to 3 s. At “three seconds” a long green bar over the full line, “the full request”. At “one second” three short blue bars in it: try 1, try 2, try 3. At “fifteen” the line gets longer to 15 s, with a grey bar, and goes back.

1. Now the time limit. Tom has two numbers in the file.
2. The full request has three seconds. After this time, the shop gets an error.
3. But one try has only one second. So time is left for a second try.
4. Without these lines, Envoy still has a limit: it waits fifteen seconds.
5. For a page of a shop, this is too long, so write your own number.

### 14. What is a retry?

**Picture:** At the left the terminal, at the right the way: Envoy, copy A, copy B. `docker compose pause timetable-b` (typed), and the pause sign comes back to the timetable of copy B. First `curl -w '%{time_total} s\n' localhost:10000/day`: answer from copy a, `0.038220 s`. Then the same command: the request goes to copy B, a clock runs to 1 s, red cross at “one second”, then the request goes to copy A, green, and the terminal shows {"copy": "a", "day": "Thursday"} and `1.056649 s`. The number is marked at “about one second”.

1. Tom stops the timetable of copy B again, and he measures the time of each request.
2. The first request goes to copy A, and the answer is there at once.
3. The second request goes to copy B. One second goes by, and no answer comes.
4. Now Envoy makes a retry: it sends the same request one more time, to the other copy.
5. Copy A answers. The full request took about one second, and it is a success.
6. Without the retry, this customer gets an error. With it, the customer only waits a little.

### 15. A retry has a price

**Picture:** Two pictures, one after the other. First: one click at the left, then three services in a row, each with three arrows to the next one. The counter at each service grows: 3, 9, 27, red at “twenty-seven”. Second: two cards. “Which day?” (GET /day) with a circle arrow and a green tick at “safe”. “Pay 32 euros” with the same circle arrow: the first try ends as “paid”, only its answer is late; the second try ends as “paid” too, red at “pays two times”. Small note: example. At “key” a green row below: try 2 with the same key takes no money.

1. A retry looks free, but it has a price: more work for a service that is slow already.
2. Think of three calls in a row, and each one makes three tries.
3. Then one click can become twenty-seven calls to the last service.
4. And a retry must be safe. The question for a delivery day only reads, so it is safe.
5. A payment is different. Maybe the first try took the money, and only its answer is late.
6. Then a retry pays two times. So do not repeat a payment without a protection against this.
7. This protection is a key: one number for each payment. The service then knows the second try.

### 16. What is outlier detection?

**Picture:** The way again: Envoy, copy A, copy B. The editor with the real lines `outlier_detection:`, `consecutive_5xx: 3`, `base_ejection_time: 30s`. At “counts” a counter beside copy B: 1, 2, 3, each with a request that comes back after one second. At three, a closed sign comes in front of copy B (the sign of the opening), and a clock of 30 s beside it. The next requests all go to copy A, with no wait, green.

1. But the next requests also wait for one second. Envoy can do better.
2. It counts the failed answers of each copy. A silent try counts as a failure too.
3. After three failures, one after the other, Envoy takes copy B out for thirty seconds.
4. This is outlier detection: it finds the copy that is not like the others.
5. All requests go to copy A now, and nobody waits.
6. After this time, Envoy tries copy B again. If it still fails, it stays out for longer.

### 17. Tom reads the flag

**Picture:** The terminal alone, large. The same curl two more times: `1.039513 s`, `1.031306 s`, then one more: `0.019942 s`, with a counter 3 of 3 beside it. Then typed, in two lines: curl -s localhost:9901/clusters | grep -E 'hostname|health_flags'. The four real lines: hostname::delivery-a, health_flags::healthy (green), hostname::delivery-b, health_flags::/failed_outlier_check (red at “failed”). In the last sentence two cards stand beside each other: “health page: ok” and “real requests: 3 failed”.

1. Tom sends more requests. Two more are slow, and then each answer comes at once.
2. What does Envoy think now? It has an admin page on port ninety-nine oh one.
3. Tom asks this page for its clusters, and he keeps only the names and the flags.
4. Copy A is healthy. Copy B has the flag: failed outlier check.
5. Remember its health page. It still says ok, but Envoy looks at the real answers.

### 18. Twenty orders again

**Picture:** The same picture as in step 3: the counter with four workers, now with Envoy between the workers and the two copies, and the closed sign at copy B. The terminal: `python3 orders.py 20` with the real three lines: “20 orders, 20 sent, 0 with no good answer”, “time: 0.1 seconds”, “front page: open”, all green. Beside it, small and grey, the three lines of step 3.

1. Now the test from the start: twenty orders at the same moment, with copy B still sick.
2. All twenty are sent, and this took a small part of one second.
3. The front page is open too, because no worker waits for copy B now.
4. The timetable of copy B is still stopped. Tom repaired nothing there.
5. The proxy only keeps the fault small, so Tom has time to look for the cause.

### 19. The way of one request

**Picture:** One map in three fields: Receive, Choose, Send. Receive: the listener on port 10000, the filter for HTTP. Choose: the route, the time limit and the retry. Send: the cluster delivery, copy A, copy B, the flag of copy B. One request goes through all of it: door, sign post, copy B, clock, copy A, and back. Each part lights up at its word, and the old parts stay.

1. This is the way of one request in one picture: receive, choose, send.
2. Receive: the listener takes the request at its port, and the HTTP filter reads its address.
3. Choose: the route finds the group, and it gives the request its limits.
4. Send: the cluster picks a copy. When a try fails, the next one goes to another copy.
5. Outlier detection watches all answers, and it takes a sick copy out of the list.

### 20. What is a sidecar?

**Picture:** A Pod, large, as a thin box (the same look as in the lessons on Kubernetes) with the container of the shop in it. At “second container” the container of Envoy comes into the same Pod, beside the shop, with its sign. A call leaves the shop for the address http://delivery:8000. At “network rules” small arrows on the floor of the Pod turn the call to Envoy, and then it goes out. At “same address” the address at the shop is marked, unchanged. A small picture of a motorcycle with a sidecar stands beside the name for one sentence.

1. So far, one proxy stands in front of one service, and Tom changed one address by hand.
2. In Kubernetes, the shop runs in a Pod: a small box around its container.
3. A mesh can put a second container into this Pod: the proxy. This is a sidecar.
4. The name comes from the small seat at the side of a motorcycle.
5. Network rules in the Pod send each call of the shop through the proxy first.
6. So the shop keeps its old address, and it does not know that a proxy is there.

### 21. What is a service mesh?

**Picture:** Six Pods, each with an app (shop, delivery two times, payments, stock, newsletter) and the same blue proxy beside it. Lines go only from proxy to proxy, and they make a net at “together”. Above them comes one box, the control plane. At “sends” small papers with settings go from it to all proxies at the same moment. A new Pod comes, and its proxy gets its paper at once. At “Istio and Linkerd” the two known signs.

1. Now each service gets such a proxy: the shop, the payments, the stock.
2. Forty services with some copies each have more than one hundred proxies.
3. Nobody writes a file for each of them by hand. One program does it: the control plane.
4. Tom gives his rules to the control plane, and it sends the settings to all proxies.
5. All the proxies together with their control plane are a service mesh.
6. All calls go through the proxies. So they can also encrypt them against strangers, and count them.
7. Istio and Linkerd are two service meshes that you meet frequently in companies.

### 22. Do you need a service mesh?

**Picture:** Three questions from top to bottom, and the answer for each one at the right. 1: one app and one line of code, `urlopen(url, timeout=2)`. 2: three apps with the same Python sign and one library box. 3: the net of proxies of the step before. At “memory” a small bar at each proxy. Each answer gets its green tick at its word.

1. A mesh is also work, and each proxy needs memory and some time. So ask three questions.
2. Do you have one app that calls one or two services?
3. Then write a time limit into the code. This is one short setting for each call.
4. Do you have a few services, all in one language?
5. Then one shared library is enough. It sets the limits for all of them.
6. Do you have many services, more than one language, and a team that can look after a mesh?
7. Then a service mesh is right, because one place has the rules for all calls.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason and a small picture: the clock, the three short bars in the long bar, three copies with one closed; the payment with the circle arrow, many arrows on one slow service, the admin page with an open door to the network.

1. Some rules help you with each proxy, and also without one.
2. Set a time limit for each call, because a call with no limit can hold your workers.
3. Give one try less time than the full request, because the retry needs time too.
4. Run three copies or more, because the good copies must do the work of the sick one.
5. Do not repeat a payment without protection, because the customer can pay two times.
6. Do not set many retries, because they give more work to a slow service.
7. And do not open the admin page to the network. It has no login, and it can stop the proxy.

### 24. The order of Ben again, and your turn

**Picture:** Ben with his phone: the page of the shop shows “Order sent. Delivery: Thursday”, green. The shop stands between his phone and Envoy, because the proxy repeats only the question for the day, not the order. Then the toll station of the opening: the four workers, all four lanes open, 1 s on each clock; under it the limit, the second try, and copy B with its closed sign. Under it two steps for the viewer: 1 “find one call to a different service”, 2 “look for its time limit”. The words timeout = ? in a small editor get a green number at “set one”.

1. Ben orders his chain again, and copy B of the delivery service is still sick.
2. The proxy waits for one second, and then it asks copy A.
3. Ben reads: order sent, delivery on Thursday. He does not know that a copy is sick.
4. Each call has a limit, a second try, and a way around the sick copy.
5. Now find one call from your own app to a different service, and look for its time limit.
6. If it has none, set one today. This one number keeps the other pages of your app open.
