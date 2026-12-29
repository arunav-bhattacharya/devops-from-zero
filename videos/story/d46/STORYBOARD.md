# Find the fault in Kubernetes: storyboard

**Claim:** Ask the same questions in the same order, and change one thing only when you know the cause.

**The idea:** For two hours, Daniel starts things again, and the cause stood in one line that he never read. An emergency room shows one time, in steps 4 and 5, why a fixed order of questions comes before the medicine. Then the film follows one new copy through six stations: server, image, settings, start, ready, call. From this way come the order of the questions and the meaning of each status word, so nobody must learn a list by heart. Daniel tries it with one small broken app that the viewer can solve alone, and then with four: a wrong image, a missing list, too little memory, and a Service that finds nobody. At the end, the film says when to go back first, and when a restart is right.

| Real thing | In the story |
|---|---|
| The state of a Pod | Does the patient breathe? |
| The events | What happened, and when? |
| The log | Where does it hurt? |
| The way of a call: the Service and its list | The pulse in the foot |
| One change, then a new look | One medicine, then a new check |

## Where the comparison stops

1. A doctor cannot replace the patient. Kubernetes replaces a Pod in seconds, and the old Pod takes its log and its last state with it. Step 5 says this.
2. Daniel, the café, the times of the day, the two hours and the four hundred orders are examples. The fault of Saturday is real: we gave the list a new name under three running copies, waited, and then emptied the servers one after the other (redo/brief/runs/d46).
3. Each terminal line comes from a real run in a kind cluster with one control plane and two servers for apps (redo/brief/runs/d46).
4. The six stations are a simple picture. Between them are smaller steps, for example the network and the volumes of a Pod. A missing list that is mounted as a folder stops a Pod before the image. The page says this.
5. The numbers of the memory are for the small app of the lab. A real app has other numbers.
6. The bookshop runs one image for all its apps in the lab, so that the reader builds only one.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Two hours, and one line |  | 45 s |
| 2 | Three orders, and no question |  | 37 s |
| 3 | What does a restart take away? |  | 49 s |
| 4 | The emergency room |  | 40 s |
| 5 | The hospital and the cluster |  | 37 s |
| 6 | The way of a new copy |  | 39 s |
| 7 | Who knows the answer? |  | 37 s |
| 8 | Four looks, then one change |  | 37 s |
| 9 | The first broken copy |  | 37 s |
| 10 | Can you find the cause? |  | 42 s |
| 11 | Four broken apps |  | 35 s |
| 12 | Read the station in the word |  | 34 s |
| 13 | What is ImagePullBackOff? |  | 34 s |
| 14 | An image that does not exist |  | 38 s |
| 15 | What is CreateContainerConfigError? |  | 31 s |
| 16 | One line in the events |  | 34 s |
| 17 | Why was it quiet for four days? |  | 37 s |
| 18 | An app that stops again and again |  | 37 s |
| 19 | Stopped from outside |  | 46 s |
| 20 | How much memory is enough? |  | 41 s |
| 21 | All is healthy, and nobody gets an answer |  | 32 s |
| 22 | A list with nobody on it |  | 40 s |
| 23 | Why only one change? |  | 40 s |
| 24 | All the words on one map |  | 34 s |
| 25 | A container with no tools |  | 42 s |
| 26 | What is Forbidden? |  | 36 s |
| 27 | Many Pods at the same time |  | 41 s |
| 28 | When do you act first? |  | 35 s |
| 29 | When is a restart right? |  | 39 s |
| 30 | Dos and don’ts |  | 38 s |
| 31 | Saturday again, and your turn |  | 50 s |

Total: about 19:52.

### 1. Two hours, and one line

**Picture:** Daniel at the counter of a café (daniel-phone). The large phone shows an alarm, 10:12: “Bookshop: payment fails”. Signs: Expected “Cause in two minutes” (green), Wrong “Two hours, no cause” (red). Behind the scene a ladder, straight and large, with five steps from the bottom to the top: state, events, log, way, change. At “starts” Daniel's mark stands at the fifth step, change, red; the four steps below it are empty, dashed. The change says “restart” three times: payment app, database, server; the clock runs to 12:12. At “one line” a small paper with one line lies at the empty step events. At “new name” the two names come on it: checkout-config (red), checkout-settings. At the title the cure: the same ladder with green ticks on the four lower steps, and one single green change on the fifth.

1. Daniel buys bread in a café when the alarm comes: nobody can pay in the bookshop.
2. He runs to his laptop and starts things again: the payment app, the database, a whole server.
3. After two hours, nothing works better, and the shop has lost four hundred orders.
4. The cause stood in one line all the time, and Daniel never read it.
5. The payment app looks for a list of settings. Since Tuesday, this list has a new name.
6. The shop runs on Kubernetes, and there, many faults look the same from outside.
7. The cure: look at four places first, always in the same order. Then change one thing.
8. In this video, you learn this order, and you repair four broken apps with it.

### 2. Three orders, and no question

**Picture:** Daniel at the left with his laptop, now in the office, a clock 10:20. At “cluster” a frame with two servers and the name “cluster”: web-1 has two copies, web-2 has one, as in step 17. At “Pod” one copy of the payment app gets a thin box around its container, with the name “Pod”. At “kubectl” a line goes from the laptop to the cluster. At “start again” three arrows go out, one after the other: “payment app: start again”, “database: start again”, “server: start again”. At “same fault” a new Pod comes in the place of the old one, with the same red cross. At the last sentence a large question mark stands over the cluster, and an empty sheet with the title “What is wrong?”.

1. Daniel is an engineer at this bookshop. Today, he is on call: the alarms come to his phone.
2. The shop runs in a cluster, a group of servers that Kubernetes manages.
3. Each copy of an app lives in a Pod, a small box around the container with the program.
4. With the command kubectl, Daniel talks to the cluster. And each time, he only said: start again.
5. A new copy of the payment app came, and it had the same fault. So he tried the next thing.
6. He gave three orders, and he asked no question. So each order was a guess.

### 3. What does a restart take away?

**Picture:** A Pod with the name letters, large, and beside it an open diary: the log. At “order” the page has two lines: “order 1042”, “letters stops: order 1042 has no address”. At “started its container again” the diary closes, a counter RESTARTS goes from 0 to 1, and a new, empty diary comes in front of the old one. Then the terminal: kubectl logs with the name of the Pod and --previous, and the last line (notes), with a blue mark. At “delete” the full Pod box goes away with both diaries; a new Pod comes, green, RESTARTS 0, with one new diary. The terminal: the same command for the new Pod, and its answer (notes), red mark at “not found”. At the last sentence order 1042 stands alone, with a question mark.

1. But is a restart not a good first try? Take the small app with the name letters. It prints labels.
2. In the night, its program stopped one time. Kubernetes started the container again, and it runs.
3. Why did it stop? The log, the diary of the program, still has the answer.
4. Kubectl logs, with the option previous, shows the diary from before the stop.
5. The last line says: order ten forty-two has no address. So now, somebody can repair this order.
6. But what if you delete the Pod first? A new Pod comes, and it looks healthy.
7. Ask it for the diary from before, and the answer is: not found. It went away with the old Pod.
8. And the bad order still waits there. So the next stop will come, and you know nothing about it.

### 4. The emergency room

**Picture:** Soft 3D: an emergency room with some full beds, a doctor in a white coat at one bed with a man on it. At each question a small sign comes over the bed: at “breathe” lungs, at “happened” a clock, at “hurt” a hand on the stomach, at “pulse” an arm and a foot. The four signs stand in one row, in this order. At “cannot tell” a second bed: a man with closed eyes, and an empty speech bubble. At “one medicine” one small bottle, green, comes behind the four signs. At the last sentence the other beds light up one after the other, and the doctor goes to the next one with the same four signs.

1. Think of the emergency room of a hospital. A man comes in, and he feels very bad.
2. The doctor does not begin with a medicine. The doctor asks, and always in the same order.
3. Does he breathe? What happened, and when? Where does it hurt? Is there a pulse in his foot?
4. The first answer needs one second, and it decides about the next question.
5. A person who does not breathe cannot tell you where it hurts.
6. Only then does the man get one medicine. And the doctor looks at him again.
7. In a full room, this order helps even more: nobody has to think about what comes next.

### 5. The hospital and the cluster

**Picture:** The emergency room stays at the left, small, 3D. At the right flat, one pair after the other at its word: lungs and “state: does the app run?”; clock and “events: the notes of the cluster”; hand and “log: the words of the program”; pulse in the foot and “way: does a call arrive?”; bottle and “change: one, then look again”. At “replace” a Pod goes away and a new one comes at once. At the last sentence the old Pod takes a small paper “log” with it.

1. For an app, the questions are nearly the same. Does it breathe? This is its state.
2. What happened, and when? The cluster writes notes about this. They are called events.
3. Where does it hurt? The program says this itself, in its log.
4. The pulse in the foot: does a call from outside really reach the app?
5. And one medicine is one change, with a new look after it.
6. One thing is different. A doctor cannot replace the patient. Kubernetes replaces a Pod in seconds.
7. So a restart is very easy here, and the traces are gone very quickly.

### 6. The way of a new copy

**Picture:** One long way from the left to the right, with six stations as flat platforms, empty and pale at first. At the left a sheet “plan: 1 copy”. At “chooses a server” station 1 “Server” lights up, and an empty Pod box stands there beside a rack. At “image” station 2 “Image”: a package comes from the registry. At “settings” station 3 “Settings”: a small list with “PAY_HOST”. At “starts” station 4 “Start”: the container in the Pod gets a light. At “ready” station 5 “Ready”: a green sign “1/1”. At “call” station 6 “Call”: a line from another app arrives at the Pod. At the last sentence a red cross jumps from station to station and stays at one, and all stations behind it get pale.

1. Why do these questions fit each fault? Follow one new copy, from the plan to the first call.
2. Daniel sends a plan to the cluster: one copy of an app. At this moment, nothing runs.
3. First, the cluster chooses a server. Second, this server gets the image, the packed program.
4. Third, the settings come in, for example the address of the bank.
5. Fourth, the program starts. Fifth, it is ready: it says that it can take work.
6. Sixth, a call from a different app reaches it.
7. The copy cannot leave out a station. So when something is wrong, it stands at one of these six.

### 7. Who knows the answer?

**Picture:** The way of step 6. At “cluster does the work” a blue frame closes around stations 1 to 3, with the sign “events”: a hand of the cluster writes a short note at each one. At “program” a second frame closes around station 4, with the sign “log”: an open diary. At “looks from outside” station 5 stands in both frames: the kubelet asks “ready?”, and the program answers. At “nobody writes” station 6 gets an empty sheet, and at “follow” a dotted line goes along the way of the call, with the sign “way”. At the last sentence a magnifier stands over the full way: “state: at which station?”.

1. At each station, somebody works. So ask the one who did this work.
2. The first three stations are work of the cluster. It writes a note about each step: the events.
3. Then the program starts. The cluster sees that it runs, but not what it does inside.
4. Only the program can say, in its log, what happens inside.
5. At the last station, nobody writes a note. The app waits, and no call comes.
6. Then you must follow the way of the call yourself.
7. But first, you must know the station. So the first question of all is the state.

### 8. Four looks, then one change

**Picture:** The ladder of the opening, large, all steps empty. At its word each step gets its name and one short line, from the bottom to the top: 1 state “at which station?”, 2 events “what did the cluster try?”, 3 log “what did the program say?”, 4 way “does a call arrive?”, 5 change “one, then look again”. At “only look” an eye stands beside the steps 1 to 4, green. At “Saturday” the small mark of Daniel stands on step 5, red, and the steps below it are dashed again. At the last sentence a card with the five lines goes to the laptop of Daniel.

1. So the order comes from the way itself: state, events, log, way.
2. The state names the station. The events tell you about the work before the start.
3. The log tells you about the program, and the way about the calls.
4. These four questions only look. They change nothing, so you can ask them in the live shop too.
5. The fifth step is the change. It is the only one that can take something away, so it comes last.
6. On Saturday, Daniel began with this fifth step.
7. On Monday, he writes the five words on a card, and he tries them.

### 9. The first broken copy

**Picture:** A sign “test cluster, no customers”. Sam sits beside Daniel. The terminal: kubectl apply -f gift.yaml, and its answer (notes). A small sheet “plan stored”. Then typed: kubectl get pods, and its two lines (notes; the column AGE can stay away). At “zero of one” 0/1 gets a blue mark: “ready: 0, wanted: 1”. At “Pending” the word gets a mark. Below, the way of step 6 in small: the Pod box stands before station 1, and no server has it.

1. Sam, a teammate, sits beside him. He breaks some apps in a test cluster, where no customers are.
2. The first one is a small app with the name gift. Sam sends its file with kubectl apply.
3. The answer is: created. You know this word already: the plan is stored, no more.
4. Question one, the state. Daniel types: kubectl get pods.
5. Under ready, he reads zero of one. One container belongs to this Pod, and none of them is ready.
6. Under status, he reads Pending. The Pod waits, and no server has it yet.
7. So it stands at station one.

### 10. Can you find the cause?

**Picture:** The terminal, empty: kubectl describe pod with the name, then “...” and only the part Events (notes): one line with FailedScheduling, and its message. At “insufficient memory” these words get a mark. At the right three servers of the test cluster, each with a bar “8 GiB”; at “five hundred” the bar of the Pod, 500 GiB, comes beside them, far too long, red. At “Stop” the picture stands still, with the question “What do you change?”. At “The number” the editor with gift.yaml: memory: 500Gi becomes memory: 50Mi, green. kubectl apply, then the line of get pods with 1/1 Running. The Pod goes through all stations.

1. Question two, the events. The command is kubectl describe pod, with the name of the Pod.
2. The answer is long. The events stand at its end, and this Pod has only one.
3. It says: failed scheduling. The cluster looked for a server, and it found none.
4. And it gives the reason: insufficient memory. Memory is the work space of a program.
5. This Pod orders five hundred gibibytes. Each server here has about eight.
6. Stop here for a moment. What do you change?
7. The number is wrong. Fifty mebibytes are enough for this small app: ten thousand times less.
8. Daniel corrects the line and sends the file. The copy goes through all stations, and it runs.

### 11. Four broken apps

**Picture:** Sam at his keyboard; the terminal: kubectl delete -f gift.yaml and its line, then kubectl apply -f broken/, and its six lines (notes) in a small window at the left. A clock: two minutes go by. Then the window is clear, typed: kubectl get pods, and the five lines (notes, without AGE): catalog ImagePullBackOff, checkout CreateContainerConfigError, reports CrashLoopBackOff with its number of restarts, search two times Running 1/1. Each line comes at its word. At the last sentence the four words stand large, one below the other, and each one is grey.

1. Did he need the log? No. A program that never started has no diary.
2. Now Sam makes it harder. He removes gift and starts four apps, each one with a different fault.
3. Daniel waits two minutes, because some faults show only after some tries. Then question one again.
4. The catalog says: ImagePullBackOff. The checkout says: CreateContainerConfigError.
5. The reports app says: CrashLoopBackOff, and it was started again four times.
6. The search app has two copies. Both are running, and both are ready.
7. These are long words. Do you have to learn them by heart?

### 12. Read the station in the word

**Picture:** The way with its six stations, large. The four words of step 11 come as tags. At “Image” the tag ImagePullBackOff, with its first part in blue, goes to station 2. At “Config” the tag CreateContainerConfigError, with “Config” in blue, goes to station 3. At “Crash” the tag CrashLoopBackOff, with “Crash” in blue, goes to station 4. At “Running” the tag Running 1/1 goes behind station 5, before station 6. At “where to ask” the signs of step 7 come below: events, events, log, way.

1. No, because each word has its station in it. Put them on the way of the Pod.
2. Image: this is station two. The server does not get the package with the program.
3. Config: this is station three. The settings are not there.
4. Crash: the program did start, and then it stopped. This is station four.
5. Running, and one of one ready: this Pod is good up to station five. So only the call is left.
6. Daniel does not know one cause yet. But he knows for each app where he must ask.

### 13. What is ImagePullBackOff?

**Picture:** Station 2, large: a server with an empty shelf, and at the right a registry with packages. At “pull” an arrow goes from the server to the registry: “pull bookshop:3.1”, and it comes back empty, sand. At “back off” the word is cut into its three parts: Image, Pull, BackOff; at each part its meaning in small words: “package”, “get it”, “wait”. At “waits longer” three tries on a line of time, with pauses that get longer. At the last sentence the word ErrImagePull stands beside it: “the moment of the try”.

1. Begin with the catalog. Its server needs the image, the package with the program.
2. If the server does not have it, it gets it from a store for images. This is called a pull.
3. Here, the pull failed. The server tries again and again, and it waits longer each time.
4. Back off means: this pause before the next try.
5. So the full word says: I did not get the image, and I wait before I try again.
6. At the moment of a try, you can also read ErrImagePull. It is the same fault.

### 14. An image that does not exist

**Picture:** The terminal: kubectl describe pod with the name of the catalog, “...”, and the event Failed to pull image “bookshop:3.1” with the shortened message (notes). At “three point one” this part gets a mark. At the right the shelf of the server has one package: bookshop:3.0, and the store has none with this name. At “also says” the words “may require authorization” get a sand mark. At “asks Sam” Sam shakes his head: “3.1 is not built yet”. The editor: image: bookshop:3.1 becomes bookshop:3.0, green. kubectl apply -f broken/catalog.yaml, then the line of the catalog: 1/1 Running.

1. This is work of the cluster, so question two is right: the events.
2. They say: failed to pull image, bookshop, three point one. Not found, or you have no right to it.
3. Why two reasons? The store does not tell a stranger which images it has.
4. So Daniel compares the name first, letter by letter. The server has version three point zero.
5. He asks Sam, and three point one is not built yet. Somebody was too early with this line.
6. Daniel writes three point zero, and he sends this one file. Then he looks again.
7. One of one, running. The first app is good.

### 15. What is CreateContainerConfigError?

**Picture:** The word, very large, comes in pieces: CreateContainer, Config, Error; at each piece its meaning: “build the container”, “its settings”, “not possible”. Station 3: the Pod box with an empty container, dashed, and beside it an empty place for a list. At “tries the log” the terminal: kubectl logs with the name of the checkout, and its answer (notes): ... is waiting to start: CreateContainerConfigError. At “no diary” a closed book with no page, grey. At the last sentence the sign “events” lights up in blue, and the sign “log” gets pale.

1. Next, the checkout, the app that takes the money. Read its long word in pieces.
2. Create container: the server wants to build it. Config: it needs the settings for this. Error.
3. What happens when Daniel asks the log first? He tries it.
4. The answer is: the container is waiting to start. It has no diary, because no program ran.
5. This is the reason for the order. The state says which question can have an answer.
6. Here, only the cluster knows more.

### 16. One line in the events

**Picture:** The terminal, empty: kubectl describe pod with the name of the checkout, “...”, and the event: Error: configmap “checkout-config” not found. The line gets a blue mark; the small paper of the opening flies to it. Then kubectl get configmaps with the line checkout-settings (notes; the line kube-root-ca.crt can stay away). The two names stand large, one below the other, and the different ends get a mark: -config red, -settings green. The editor with broken/checkout.yaml: the last line of envFrom changes. kubectl apply -f broken/checkout.yaml, then 1/1 Running. At the last sentence the list goes into the Pod.

1. Daniel asks for the events of the checkout. One line comes again and again.
2. ConfigMap checkout-config, not found. A ConfigMap is a list with settings in the cluster.
3. So which lists are there? He asks: kubectl get configmaps.
4. He finds one with the name checkout-settings. Somebody gave the list a new name.
5. But the file of the app still asks for the old one.
6. Daniel corrects this one name, and he sends the file.
7. The settings come in, the program starts, and the checkout is ready. It was one line.

### 17. Why was it quiet for four days?

**Picture:** A line of time from Tuesday to Saturday. Above it three Pods of the checkout, green, each with a small copy of the list in it. At “Tuesday” the list in the cluster changes its name from checkout-config to checkout-settings; the Pods stay green. At “at its start” one Pod opens: the values are inside. The days go by, all green. At “update” on Saturday the servers get empty one after the other; each Pod goes, and a new Pod comes and looks for “checkout-config”: an empty place, red, station 3. At “his restarts” an arrow “start again” and one more red Pod.

1. You know this line: it was the line of Saturday. But the list got its new name on Tuesday.
2. Why did the shop work for four days? A program reads these settings one time, at its start.
3. The copies of the shop started long before that. They had their values already.
4. On Saturday, the servers got an update. For this, each server must be empty for a short time.
5. So all copies were replaced, and each new copy looked for the old name.
6. Now you also see why a restart does not help. It makes one more copy with the same question.

### 18. An app that stops again and again

**Picture:** The terminal: the line of the reports app from kubectl get pods (notes): 0/1 CrashLoopBackOff and its restarts. Below it the way: the Pod goes into station 4, a light, then dark, back to the start of station 4, some times. At “events” the end of kubectl describe pod (notes): Pulled, Created, Started, each with a green tick, then BackOff. At “question three” the window is clear, typed: kubectl logs with the name and --previous, and its lines: “reports 3.0 starts”, “reads the orders of this year”, and nothing after them. At “ready” a pale dashed line “ready on port 8000” stands below, with the note “a healthy start”.

1. The third app is reports. It counts the books that the shop sold.
2. CrashLoopBackOff: the program stops again and again, and the cluster waits between two starts.
3. The word names the station, the start. But it does not name the cause.
4. The events say: image is there, container created, container started. So the cluster did its work.
5. Then question three, the log. With the option previous, Daniel gets the run that stopped.
6. It starts, and it reads the orders of this year. Then nothing.
7. After a healthy start, the next line is: ready. Here, no ready comes, and no error either.

### 19. Stopped from outside

**Picture:** The Pod of the reports app. At “no word” the diary with its two lines and an empty rest. The terminal: kubectl describe pod, the part Last State (notes): Terminated, Reason: OOMKilled, Exit Code: 137. At “record” the part gets a blue frame. At “exit code” the number 137 comes large, and at “signal nine” the sum 128 + 9. At “out of memory” the letters O O M become the three words. At “also” the line of the reports app from kubectl get pods, with OOMKilled in the column STATUS. At the last sentence a box “limit 40 MiB” with a level that rises over its edge, red, and Linux as a hand that takes the plug out.

1. A program that finds an error can write it down. When does it stop with no word?
2. When somebody stops it from outside, at once. Then it has no time to write.
3. The cluster keeps a record of the last stop. In kubectl describe pod, its name is last state.
4. It gives a reason, OOMKilled, and an exit code, one hundred thirty-seven.
5. An exit code is the number that a program leaves at its end. Zero is good.
6. One hundred twenty-eight is the sign for an order from Linux. And order nine is: stop at once.
7. O O M means out of memory: the program needed more than its limit, and Linux stopped it.
8. Between two starts, the state can also show this word. So look two times.

### 20. How much memory is enough?

**Picture:** The editor with broken/reports.yaml: limits: { memory: 40Mi }, red mark. At “guess” 80, 100, 200 come as pale numbers with question marks. At “five hundred” the value becomes 512Mi, with the sign “only in the test cluster”; the app gets ready. The terminal: kubectl exec deployment/reports -- python peak.py -> highest use: 116 MiB. A bar grows to 116, the old limit 40 far below its top, red. At “two hundred fifty-six” a line at 256, green, with the free space above the bar: “room for more orders”. At “ten times” a pale line far up, sand, and the neighbours on the server in small. At the last sentence 1/1 Running.

1. In the file, the limit is forty mebibytes. So a larger number helps. But which one?
2. Daniel does not guess. In the test cluster, he gives the app far too much: five hundred twelve.
3. It starts, and it is ready. Kubectl exec runs a small command in this container.
4. It asks Linux for the highest use since the start. The answer: one hundred sixteen mebibytes.
5. So he sets the limit to two hundred fifty-six, a little more than two times as much.
6. Why not exactly the highest use? Next month, the shop has more orders to read.
7. Why not ten times? Then a fault in this program can take the memory of its neighbours.

### 21. All is healthy, and nobody gets an answer

**Picture:** The way, large, with the two copies of search. The terminal: the two lines of search, 1/1 Running, 0 restarts. At “events” and “log” two small pieces: the last event “Started”, and the log line “ready on port 8000”; the stations 1 to 5 get their green ticks one after the other. At “asks” a call goes from the catalog to http://search; the terminal: kubectl exec deployment/catalog -- python ask.py http://search -> no answer from http://search: Connection refused, red. At the last sentence only station 6 is left, with a blue mark and the sign “way”.

1. The last app is search. Two copies run, both are ready, and none of them was started again.
2. The events show a normal start. The log says: ready.
3. And still, the page with the search is empty. So Daniel tries a call himself.
4. Again with kubectl exec: in the container of the catalog, he starts a call to the search app.
5. The answer is: connection refused.
6. Five stations are good, and the call does not arrive. So only question four is left: the way.

### 22. A list with nobody on it

**Picture:** At the left the catalog, in the middle the sign of the Service search with an empty list, at the right the two Pods of search, green, each with the label app: search. At “fixed name” the sign lights up. At “asks for a label” its question stands on it: app: search-api. The terminal, typed: kubectl get endpointslices, and the line of search with <unset> (notes; leave out the other lines). At “empty” the list gets a red mark. At “search-api” and “search” the two words stand large, one below the other. The editor with broken/search-service.yaml: app: search-api becomes app: search. kubectl apply, then the same command: two addresses on the list, green. The call goes through: 200 search: 2 books found.

1. How does a call find a Pod? It goes to a Service, a fixed name in front of all copies.
2. The Service has a question: which Pods have this label? A label is a small sign on a Pod.
3. The addresses of all Pods that fit go on a list. Kubectl get endpointslices shows it.
4. For search, the list is empty. Nobody is on it.
5. The Service looks for the label search-api. The Pods have the label search.
6. Nobody reported an error, because an empty list is allowed. It can fill one minute later.
7. Daniel corrects the question. Now two addresses are on the list, and the call gets its answer.

### 23. Why only one change?

**Picture:** The terminal: kubectl get pods with all lines 1/1 Running, green. Then a sheet with three changes at one time: image, limit, label, each blue; an app that runs, and a question mark: “Which one was it?”. At “stay in the file” two of them get a sand mark. At “second fault” the way with one Pod: a red cross at station 2, and a second one at station 3, pale and hidden behind it. At “repair the first” the first cross becomes a tick, the Pod goes on, and the second cross gets red. At the last sentence the ladder: an arrow goes from step 5 back to step 1.

1. All four apps run. And for each one, Daniel changed exactly one thing. Why?
2. Think of three changes at one time, and then the app works. Which one was the cause?
3. You do not know it. And the other two stay in the file, where they can do harm later.
4. And a second reason: a Pod shows only one fault, the one at its station.
5. A second fault can wait behind it, at a later station.
6. So repair the first one, and the word in the state can change. This is not a failure.
7. It is the next station. So after each change, go back to question one.

### 24. All the words on one map

**Picture:** The big map of the lesson: the way with its six stations, filling the page. Under each station its words, one after the other at the voice: 1 Pending; 2 ErrImagePull, ImagePullBackOff; 3 CreateContainerConfigError; 4 CrashLoopBackOff, OOMKilled, Error; 5 Running 0/1; 6 Running 1/1, no answer. A second row below: who knows it: events, events, events, log + last state, events + log, the list of the Service. At “left” Running 0/1 gets a blue mark. At the last sentence an unknown word “?” comes, and an arrow points to the station map.

1. Now look at the full way with all its words.
2. Pending: no server. ImagePull: no image. ConfigError: no settings.
3. CrashLoopBackOff, Error, or OOMKilled: the program started, and it stopped.
4. One case is left. Running, but zero of one: it runs, and to the question “ready?” it says no.
5. Then the events show this question, and the log often says why.
6. Running, one of one, and no answer: look at the list of the Service.
7. And if you meet a word that you do not know? Ask how far the Pod came.

### 25. A container with no tools

**Picture:** A Pod with the name covers; its container is a small box with one thing in it: the program httpd. The terminal: kubectl exec covers -- sh, and its error (notes; only the end: "sh": executable file not found in $PATH), red. At “on purpose” a stranger at the door of this box finds no tools, green. At “beside it” a second container comes into the same Pod, blue, with a small tool box: “busybox”. The terminal: kubectl debug covers -c helper --image=busybox:1.37 --target=covers -- wget -qO- http://localhost:8000 (in some lines), then kubectl logs covers -c helper, and the answer: covers: 3 pictures. At “same Pod” a line goes from the tool to the program, inside of the box. At the last sentence the helper has a grey sign “stays until the Pod goes”.

1. Sometimes you must look inside a container. But some images have only the program in them.
2. The app with the name covers is like this. No shell, no tool: the command is not found.
3. This is on purpose. A stranger who gets in finds nothing to work with.
4. So how do you look inside? Kubectl debug puts a second container beside the first one.
5. It has small tools with it. And it is in the same Pod, so it uses the same network.
6. From there, Daniel calls the program. The helper has the answer in its log: the program is good.
7. Such a helper is called a debug container. The app goes on, and nobody restarts it.

### 26. What is Forbidden?

**Picture:** The live shop. The terminal: kubectl get secrets, and its answer (notes, in short lines): Error from server (Forbidden): secrets is forbidden: User "daniel" cannot list resource "secrets" ... At “person” the name “daniel” gets a mark, at “action” the word list, at “thing” the word secrets. A closed door with a nameplate “Secrets”; behind it the apps are green and run. Then the terminal: kubectl auth can-i get secrets -> no; kubectl auth can-i get pods -> yes. At “not a fault” a green tick on the lock. At the last sentence Daniel writes a message to the team that has the key.

1. Back in the live shop, one more word. Daniel asks for the Secrets, the passwords of the apps.
2. The answer is: Forbidden. Read the line like a sentence: who may not do what, with which thing.
3. Daniel cannot list Secrets. The app is not broken. A door is closed, and it protects the shop.
4. What may he do? He asks: kubectl auth can-i. For Secrets, the answer is no.
5. For the Pods, it is yes. So he can still ask his questions.
6. Do not look for a way around the door. Ask the person who has the key.

### 27. Many Pods at the same time

**Picture:** Three servers with many Pods of many apps. At “ten apps” Pods of different colours get red signs, all on one server, web-2. At “In common” a frame closes around this server. The terminal, typed: kubectl get nodes, and its lines (notes; names web-1 and web-2 in the picture): one has NotReady, red. At “still says Running” the terminal: the lines of kubectl get pods -o wide, NAME, STATUS, NODE; the Pods on the dead server still say Running (notes), sand. At “the reporter” the kubelet of this server, grey, with an old report in its hand. At the last sentence the way of the Pod with one more arrow below station 1: “the server itself”.

1. All this was for one app. But what if ten different apps fail in the same minute?
2. Ten new faults at one time are not likely. So look for the thing that they have in common.
3. Often, it is the server. So begin with kubectl get nodes. A node is a server of the cluster.
4. In a test, we stopped one of them. Some time later, the list says: not ready.
5. And its Pods? They still say Running. How can this be?
6. The kubelet, a small program on each server, reports about its Pods. A dead server sends none.
7. So you read the last report. For many Pods, ask for the servers first.

### 28. When do you act first?

**Picture:** A scale or two rows. Row 1: “10:00 new version 2.2”, then “10:03 payment fails”, on a line of time; at “go back” an arrow kubectl rollout undo to 2.1, green, customers can pay. Before it, at “save”, two small papers go into a folder: “events”, “log”, green: “half a minute”. Row 2: Saturday, no new version of the app; the arrow back is grey with a question mark: “back to what?”. At the last sentence the folder with the two papers opens, and Daniel reads with a cup of tea, clock 11:00.

1. Must the customers always wait until you know the cause? No.
2. Did a new version of the app come just before the fault? Then go back first: kubectl rollout undo.
3. The old version worked until ten o’clock, so this step is no guess.
4. But save the events and the log before it, because the bad Pods go away. This takes half a minute.
5. Then the shop is open, and you can look for the cause in peace.
6. On Saturday, this was not possible. The app had no new version, so Daniel had no way back.

### 29. When is a restart right?

**Picture:** Two cards side by side. Card 1, green: “stuck”: a program with a turning ring that waits; first the papers “events, log” go into the folder, then a restart, and it works. Card 2, green: “old settings”: a Pod with the old list in it, the list outside is new; a restart, and the new values are in. Then the two cards get small, and a third one comes: “missing list”, “wrong image”, “small limit”: an arrow “restart” goes in a circle back to the same red sign. At the last sentence a card with one question: “What will be different after it?”.

1. And is a restart always wrong? No. It is right when you know what it changes.
2. A program can be stuck: it runs, but it waits for something that never comes. A new start helps.
3. Save the log first, because the next team needs it to repair the program.
4. Or the settings are new, and the running copy still has the old ones. A new start reads them.
5. But a wrong name, image or limit is in the plan. A restart reads the same plan again.
6. So ask before each restart: what will be different after it?
7. If you have no answer, it is a guess.

### 30. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “State, events, log, way”, “One change, then look again”, “Write the time beside each step”. Do not: “Delete the Pod first”, “Three changes at one time”, “A larger limit with no measurement”. Each line comes at its sentence.

1. Some rules help you when the next alarm comes.
2. Ask the questions in their order, because each answer says where you look next.
3. Make one change and look again, because only then do you know what helped.
4. Write the time beside each step, because the next person must see what you did, and when.
5. Do not delete the Pod first, because its log and its last state go with it.
6. Do not change three things at one time, because you cannot tell which one was right.
7. Do not raise a limit without a measurement, because the next number is a guess too.

### 31. Saturday again, and your turn

**Picture:** Daniel in the café again, 10:12, with the same alarm; then his laptop on the table of the office, 10:20. The ladder of the opening: at each word a step gets its green tick: state “CreateContainerConfigError”, events “checkout-config not found”. The two steps log and way get a grey sign “not needed”. At “two minutes” the clock says 10:22. At “right name” the fifth step gets one green change: checkout-settings. At “pay again” the clock says 10:23, and the phone “Payment works”, green. At “your turn” a card “profile”: Running, 1/1, RESTARTS goes up, and its log looks good. At the last sentence the five words of the ladder as a small card, ready to copy.

1. Saturday again. The alarm comes, and Daniel goes to his laptop. This time, he has his card.
2. Question one: CreateContainerConfigError, station three. So the settings are not there.
3. Question two: ConfigMap checkout-config, not found.
4. Two commands, one line, one name. After two minutes, he knows the cause.
5. So he writes the right name, checkout-settings, into the file of the app, and he sends it.
6. Each new copy finds its list, and the customers can pay again.
7. The log and the way were not necessary, because the Pod never came that far.
8. Now it is your turn. The lab has a fifth app, profile. It runs, but it starts again and again.
9. Its log looks healthy. Which question gives you the answer?
10. And write the five words on a card: state, events, log, way, change.
