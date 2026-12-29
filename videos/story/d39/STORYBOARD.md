# Your first Pod: storyboard

**Claim:** A Pod file is a plan for one copy, and its state, events and log tell you why it stops.

**The idea:** Sam starts a new reader app for the bookshop as one Pod. He looks one time, sees Running and goes on. But the app stops after five seconds, starts again and stops again, because one setting in the file has two letters in the wrong order. A tent on a camping site shows one time, in steps 3 and 4, what the containers of a Pod share. After that, the story is only the work of Sam: he writes the file, reads the state, the events and the log, and replaces the Pod.

| Real thing | In the story |
|---|---|
| The Pod | The tent |
| The containers in it | The people in the tent |
| The one network address | The number of the place on the site |
| The shared volume | The one lamp that all use |
| The node | The field where the tent stands |

## Where the comparison stops

1. People can go to another tent. A container never leaves its Pod, and a Pod never goes to another node: Kubernetes makes a new one. Step 4 says this.
2. The people in a tent see what the others do. Containers in one Pod have their own files, and they share only a volume that the file names.
3. No good team runs an app for customers as one Pod alone. So the film says that the reader is new, small and only a first test. How the customers get to the Pod is the subject of the lesson about Services, and the film does not show it.
4. The names, the customers and the ten seconds of step 11 are examples. Each terminal line comes from a real run on a laptop with kind (redo/brief/runs/d39). The app is a small program in Python: it waits five seconds, reads LIBRARY_HOST and shows one page. It does not call a library.
5. The pauses 10, 20, 40, 80 and 300 seconds are the values of the documentation. The measured pauses were some seconds longer. An administrator can set a lower maximum for a node.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The app that starts again and again |  | 42 s |
| 2 | Sam looked too early |  | 40 s |
| 3 | A tent on a camping site | Camping site | 23 s |
| 4 | The tent and the Pod | Camping site and Pod | 31 s |
| 5 | What is a manifest? |  | 42 s |
| 6 | The four parts of the file |  | 30 s |
| 7 | What are spec and status? |  | 27 s |
| 8 | What is a label? |  | 27 s |
| 9 | What is a namespace? |  | 32 s |
| 10 | Sam adds one setting |  | 28 s |
| 11 | Kubernetes checks its own words |  | 40 s |
| 12 | Created, Running, Error |  | 33 s |
| 13 | The phases of a Pod |  | 32 s |
| 14 | What is CrashLoopBackOff? |  | 34 s |
| 15 | What are events? |  | 35 s |
| 16 | The log of the run that stopped |  | 33 s |
| 17 | A Pod is replaced, not changed |  | 31 s |
| 18 | A way from the laptop to the Pod |  | 30 s |
| 19 | What is an init container? |  | 33 s |
| 20 | What is a sidecar? |  | 36 s |
| 21 | Nobody brings this Pod back |  | 31 s |
| 22 | When do you write a Pod by hand? |  | 29 s |
| 23 | Dos and don’ts |  | 35 s |
| 24 | Chapter one, and your turn |  | 35 s |

Total: about 13:08.

### 1. The app that starts again and again

**Picture:** Felix at a bus stop in the rain, with his phone. On the phone the reader app of Bookshop: the cover of his e-book, then “Page does not load”. Sign “Expected: Chapter one”, then “Wrong: Page does not load”. Behind the scene: a revolving door that never stands still. The app goes in at one side and comes out at the other, red. Beside the door a row of pauses grows: 10, 20, 40, 80 seconds. The app that comes out has a tag: LIBRARY_HOTS. At the title the door stands still, the app stays in the room behind it, in green, the tag says LIBRARY_HOST, and the row of pauses is empty.

1. The bus is late, so Felix opens the e-book that he bought yesterday.
2. The page does not load, and he tries again and again.
3. Behind this page, a new app starts, runs for five seconds, stops, and starts again.
4. Each pause is longer than the last one, up to five minutes.
5. The cause is one setting: two letters changed places, and the app cannot find the library.
6. Nobody saw it, because Kubernetes accepted the file, and for five seconds all looked well.
7. The app is in a Pod: the smallest thing that Kubernetes runs.
8. In this video, you write a Pod as a file, read its state and its log, and repair it.

### 2. Sam looked too early

**Picture:** Sam at the left with his laptop. At the right the terminal. First a small earlier picture: “8 minutes ago”, and one line with Running in green. Then the terminal of now: kubectl get pods, and one line: reader, 0/1, CrashLoopBackOff, 6, 8m. The voice goes from column to column: READY, RESTARTS, STATUS, each one marked at its word. STATUS is red.

1. Sam is an engineer at the bookshop. Eight minutes ago, he started a new, small app: the reader.
2. It is only a first test, and some customers have the link. Felix is one of them.
3. After the start, Sam looked one time. The state was Running, so he did other work.
4. Now a customer complains, and Sam asks again: kubectl get pods.
5. He sees one Pod, with the name reader. Ready: zero of one.
6. Restarts: six. So the app started again six times in eight minutes.
7. And the state is a strange word: CrashLoopBackOff.
8. To understand it, follow this Pod from the first line of its file.

### 3. A tent on a camping site

**Picture:** A camping site in soft 3D: a green field, one tent with a sign that has the place number 12. Two people come together and go into the tent. One lamp hangs in it, and both use its light. At the last sentence both leave together, and the tent goes with them.

1. A Pod is a thin box around one container, or around some that belong together.
2. Think of a tent on a camping site. It has a place number: twelve.
3. The people in the tent share this number, so a visitor finds all of them there.
4. They also share one lamp.
5. They arrive together, and they leave together.

### 4. The tent and the Pod

**Picture:** The tent at the left stays, small. At the right the same thing flat: a node, in it a Pod, in the Pod two containers, one address and one folder. Each pair lights up at its word: tent and Pod, people and containers, number and address, lamp and folder, field and node. At sentence 5 a person walks to another tent, and the container beside it has a cross on the same way. At sentence 6 the Pod does not move: it goes, and a new Pod with a new address stands on the second node.

1. The tent is the Pod, and the people in it are the containers.
2. The place number is the network address: one for the full Pod.
3. The lamp is a volume: a folder that the containers can share.
4. And the field is the node, the server on which the Pod stands.
5. One thing is different: people can go to another tent, but a container never leaves its Pod.
6. And a Pod never goes to another node. Kubernetes makes a new one there.

### 5. What is a manifest?

**Picture:** Sam at his terminal. Beside it an empty file with the name reader.yaml. The command comes in parts, each part at its word: run reader, the image, the label, dry run, the file. Then the file reader.yaml fills with its lines. At the last sentence a small cluster with zero Pods: only a file, no Pod.

1. Sam describes his Pod in a file. Such a file is called a manifest.
2. Few people know all its lines by heart, so kubectl writes the first version for him.
3. The command says: run a Pod with the name reader, from the image reader, version one.
4. It also gets a small sign, a label. We come back to it.
5. The image is ready: Sam made it with Docker, and the cluster can get it.
6. The words dry run mean: do not make the Pod, only show its text.
7. The last part puts this text into a file: reader.yaml.
8. No Pod runs now. Sam has a file, and he can read it and change it.

### 6. The four parts of the file

**Picture:** The editor with reader.yaml, large, eleven lines: apiVersion, kind, metadata with name and labels, spec with the container and its image. One part after the other gets its frame and a short card beside it: 1 the rules, 2 the kind, 3 the name, 4 what must run. At the last sentence all four frames.

1. A manifest has four parts, and most kinds of object in Kubernetes have the same four.
2. The first one is apiVersion: the version of the rules for this file.
3. The second one is kind: what is this thing? Here it is a Pod.
4. The third one is metadata: the name of the thing, and some signs on it.
5. The fourth one is spec: what must run.
6. In the spec of Sam stands one container, with its name and its image.

### 7. What are spec and status?

**Picture:** Two halves beside each other. At the left spec, written by Sam: one container, image reader:1.0. At the right status, empty at first. The kubelet stands at the right and writes into it: Running, address 10.244.0.6, 0 restarts. Then the two halves, with the names of their writers: “You write” and “Kubernetes writes”. At sentence 5 a pen of Sam goes to the right half and gets a cross.

1. In the cluster, the Pod gets one more part: status.
2. The two halves have two writers. You write the spec: what you want.
3. Kubernetes writes the status: what is there now.
4. Does the container run? How many restarts? Which address? All of this is in the status.
5. You never write the status yourself. You only read it.
6. And when a Pod has a problem, the answer stands in this half.

### 8. What is a label?

**Picture:** The Pod reader as a small box, with a tag that comes at its word: app: reader. Then five more Pods come, with the tags app: shop and app: payments. The command kubectl get pods -l app=reader goes over them, and only the reader stays bright. At the last sentence the Pod is replaced: the new one has the same tag, and it lights up too.

1. Look at the signs in the metadata. Such a sign is called a label.
2. A label has two halves, a key and a value: app, and reader.
3. A cluster soon has many Pods, so you ask for a label: show only the Pods of the reader.
4. Other parts of Kubernetes find Pods in the same way.
5. A new Pod with the same label is found at once, so nobody must know its name.

### 9. What is a namespace?

**Picture:** The cluster as one large frame with two drawers: default and test. In default stands the Pod reader. A second Pod reader wants to come into default and gets a cross. It goes into test, with a tick. Then the command kubectl get pods lights up only the drawer default. With -A both drawers light up.

1. Each Pod has a name. Can two Pods have the same name?
2. Not in the same namespace. A namespace is like a folder in the cluster, but for objects.
3. When you name no folder, your Pod goes into the namespace with the name default.
4. The same reader can also stand in a second folder, for example in test.
5. And kubectl get pods shows only one folder.
6. Is a Pod not in your list? Add a large A, and you see the Pods of all folders.

### 10. Sam adds one setting

**Picture:** Left the reader app, right a card “library.bookshop.example”, the service with the books. Between them a question mark. Then the editor with reader.yaml: three new lines come under the image, one at a time: env, name, value. The name line gets no mark at all, it only stands there: LIBRARY_HOTS. At the last sentence the file closes.

1. One thing is not in the file yet. The reader gets its books from a different service, the library.
2. So the app needs the address of this library.
3. It reads the address from a setting, an environment variable, with the name LIBRARY_HOST.
4. Sam writes three lines by hand: the word env, the name, and the value.
5. He reads the address two times. It is correct.
6. He does not read the name again.

### 11. Kubernetes checks its own words

**Picture:** The editor with two wrong words, each marked at its sentence: imgae in line 10, LIBRARY_HOTS in line 12. Terminal: kubectl apply -f reader.yaml, and the error with unknown field "spec.containers[0].imgae" in red. Sam corrects the word: image, green. Then a list of words that Kubernetes knows: name, image, env, value. imgae is not in it: cross. Beside it LIBRARY_HOTS goes through the gate, because it stands in the place for any text.

1. In fact, Sam made two errors. First: when he typed the new lines, he also changed the word image.
2. He sends the file with kubectl apply, and Kubernetes says no: unknown field.
3. Nothing was stored. Sam corrects the word, and this error costs him ten seconds.
4. The second error is in the name of the setting, and Kubernetes does not say a word about it.
5. Why? Kubernetes knows the fields of a Pod. It has a list of them.
6. But the name of a setting can be any text. Only your app knows which name it needs.
7. So a wrong field is refused, and a wrong setting is stored.

### 12. Created, Running, Error

**Picture:** The terminal alone, large. Typed: kubectl apply -f reader.yaml. Answer: pod/reader created. Then kubectl get pods -w (typed is not necessary), and the lines come one after the other as in the log: ContainerCreating, Running, Error, Running with 1 restart, Error, CrashLoopBackOff. A small clock at the right goes from 0 to 31 seconds. At “five seconds” the first Running line has a green mark, then a small Sam looks away.

1. Sam sends the corrected file again.
2. The answer is: created. Remember what this word means: the plan is stored, no more.
3. With one more letter, w for watch, kubectl shows each change.
4. First the node prepares the container. Then the state is Running.
5. At this moment Sam looked, and he saw a good Pod.
6. After five seconds the app stops, and the state is Error.
7. The kubelet starts it again at once. It stops again.
8. And after the second stop comes the strange word.

### 13. The phases of a Pod

**Picture:** A line with four stations from left to right: Pending, Running, and then two ends: Succeeded (green) and Failed (red). A Pod goes along the line, at each word. The reader stands at Running and stays there, while its container goes out and on again in the Pod. Under the line the column STATUS of kubectl with the word CrashLoopBackOff, and an arrow to the container, not to the Pod.

1. A Pod has a life with some phases. The first one is Pending: no container runs yet.
2. Then comes Running: the Pod is on its node, and its containers started.
3. A Pod with a job that ends has a last phase: Succeeded, or Failed.
4. An app that must always run stays in the phase Running.
5. This is also true for our reader, even when its container is stopped at this moment.
6. The word in the list, the status, tells you more: it also looks at the container.

### 14. What is CrashLoopBackOff?

**Picture:** The word large, cut in three pieces: Crash, Loop, BackOff. Each piece gets its meaning at its sentence. Then a line of time with the runs of the reader as short blue bars of five seconds, and the pauses between them, which grow in front of the viewer: at once, 10, 20, 40, 80 seconds, at last 300. A hand of a clock runs over them. At sentence 6 a second line in green: one bar of ten minutes, and the pause goes back to 10.

1. Read the word in three parts. Crash: the app stopped. Loop: it happens again and again.
2. Back off means: the kubelet waits before the next start.
3. So this word is not a new fault. It is only a pause.
4. The first new start comes at once. Then the kubelet waits about ten seconds.
5. Then twenty, forty, eighty: each pause is double, and it ends at five minutes.
6. This protects the server from an app that stops all the time.
7. When the app runs for ten good minutes, the count begins again.

### 15. What are events?

**Picture:** The terminal: kubectl describe pod reader. The long output runs up quickly, and its end stays: the list Events with five lines. The lines light up one after the other, with the writer in the column From: scheduler, kubelet. The number x7 is marked. At the last sentence an empty place in the list with the question: why?

1. Now Sam looks for the cause. His first command is kubectl describe pod.
2. The output is long. Read its end first: the events.
3. An event is a short note: what happened to this Pod, when, and who says it.
4. The scheduler chose a node. The kubelet created the container, and started it.
5. Then comes the warning: back off, the container stopped again.
6. So the node is good, and the image is there. The app stops by itself.
7. The events do not say why the app stops. Only the app can say this.

### 16. The log of the run that stopped

**Picture:** The terminal. Typed: kubectl logs reader --previous. Two lines come: reader 1.0 starts, and reader stops: LIBRARY_HOST is not set, red. Beside the terminal two small containers: the last run (stopped, grey) and the run of now (new, with an almost empty log); the word previous points at the first one. Then the editor with line 12, and the two names one above the other: LIBRARY_HOST and LIBRARY_HOTS, with S and T in red and two crossed arrows.

1. All that an app prints goes into its log. The command is kubectl logs.
2. But each new start has a new log, and the reason stands in the old one.
3. So Sam asks for the previous run, the one that stopped.
4. The last line tells it: LIBRARY_HOST is not set.
5. Not set? Sam opens his file, because he wrote this setting there.
6. The app wants LIBRARY_HOST. The file says LIBRARY_HOTS. Two letters changed places.
7. The app looks for a name that is not there, and it stops.

### 17. A Pod is replaced, not changed

**Picture:** The editor: line 12 turns from LIBRARY_HOTS to LIBRARY_HOST, green. The terminal: kubectl apply -f reader.yaml, and the refusal: Forbidden: pod updates may not change fields other than ... (cut here), red. The Pod with a lock on its spec. Then typed: kubectl replace --force -f reader.yaml. The old Pod goes, a new one comes, with a new address. kubectl get pods: 1/1, Running, 0 restarts, green.

1. Sam corrects the name in the file, and sends the file again.
2. This time Kubernetes says no. Most fields of a Pod cannot change after its start.
3. So he does not change the Pod. He replaces it.
4. The command kubectl replace, with the word force, deletes the old Pod and makes a new one.
5. The new Pod has the same name, but a new address and a new life.
6. Sam waits longer than five seconds this time. Running, and no restart.

### 18. A way from the laptop to the Pod

**Picture:** Left the laptop of Sam with a browser, right the cluster as a frame, in it the Pod reader with its address 10.244.0.7. A line from the laptop to the address ends at the frame with a cross. Then the terminal: kubectl port-forward pod/reader 8000:8000, and a tunnel opens from port 8000 of the laptop to port 8000 of the Pod. The browser shows: Chapter one. The rain stopped, and the bus came. Green.

1. Is the page good now? Sam wants to see it in his own browser.
2. But the address of a Pod works only inside the cluster.
3. So he opens a connection: kubectl port-forward, from port eight thousand to port eight thousand.
4. The first number is the port on his laptop, and the second one is the port of the Pod.
5. The browser shows chapter one.
6. This connection is only for a test. It closes when he stops the command.

### 19. What is an init container?

**Picture:** The Pod reader-helpers, large, as an open box. At the left in it the helper get-book. It works for three seconds and puts one page into a folder in the middle, the volume books. It gets a tick, and its light goes out. Only then the app reader starts at the right, and reads the page from the folder. The state of the Pod above: Init:0/2, then 2/2 Running. At the last sentence a small copy: the helper with a cross, and the app stays grey.

1. The reader now runs with one container. But some apps need a helper.
2. For example: before the reader starts, its first page must be there.
3. An init container does this job. It runs first, and it must finish without an error.
4. It writes the page into a volume, the folder that the two containers share.
5. Then it stops, and only now does the reader start. The page is there.
6. When the helper fails, the app does not start, so the app never runs with half of its files.

### 20. What is a sidecar?

**Picture:** The same open box. A second helper comes: visits. It starts before the reader and stays. The reader writes one line for each visit into the second folder, and the sidecar reads the line: visit /. A line of time under it: get-book short, visits long, reader inside the time of visits. The terminal: kubectl apply -f reader-helpers.yaml, kubectl get pods, reader-helpers 2/2 Running.

1. A second kind of helper does not stop. It stays beside the app for its full life.
2. It is called a sidecar, like the small car at the side of a motorcycle.
3. Here it reads the list of visits, for each page that the reader sends.
4. The sidecar starts before the app, and it stops after it. So it does not miss a visit.
5. Sam sends this file, and the list says: ready, two of two. These are the reader and its sidecar.
6. Most Pods need no helper. Do not put the shop and its database in one Pod.

### 21. Nobody brings this Pod back

**Picture:** The terminal: kubectl delete pod reader, then kubectl get pods: No resources found in default namespace. Beside it the node with the empty place of the Pod. The kubelet stands there and does nothing. An empty chair for the controller, with a question mark. At the last sentence the controller comes with a plan: 3 copies.

1. Now the hard test. Sam deletes the Pod.
2. He waits, and he looks again. The list is empty.
3. The kubelet starts a container again, but only in a Pod that exists.
4. For a new Pod, a controller must compare the plan with the facts, and this Pod has no controller.
5. The same is true when the node dies: a Pod that stands alone is lost.
6. A real app needs a Deployment. It has a controller, and it makes the Pods for you.

### 22. When do you write a Pod by hand?

**Picture:** Three questions from top to bottom, and at the right what to use: docker run, a Pod, a Deployment. Then the file of a Deployment, with the lines of the Pod marked inside it.

1. Do you only want to try one container on your laptop? Then docker run is enough.
2. Do you want to learn, or to test an image in the cluster? Then write a Pod.
3. Do customers need the app? Then write a Deployment, not a Pod.
4. But nothing is lost: in the file of a Deployment, you find the same lines of the Pod again.
5. And its Pods have the same states, the same events and the same logs.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason.

1. These rules help you with each Pod.
2. Look again after one minute, because a bad app can also look good for five seconds.
3. Read the events first and then the previous log, because together they name the cause.
4. Give the image a fixed version, because then you know what runs.
5. Do not trust the word created. It only means that the file is stored.
6. Do not delete a Pod before you read its log, because the log goes with it.
7. And do not delete anything before you check the cluster: kubectl config current-context.

### 24. Chapter one, and your turn

**Picture:** Felix at the bus stop. On his phone: Chapter one. The rain stopped, and the bus came. Beside it the way of Sam as four small cards: state, events, log, file, with the tag LIBRARY_HOST in green. Under it: the command for the viewer, with the column RESTARTS marked.

1. Sam puts the corrected reader back, and Felix reads chapter one on the bus.
2. The fault was only two letters, and nothing refused them.
3. But the Pod told Sam where to look, step by step.
4. The state said: it stops again and again. The events said: the node is good.
5. And the log said the name of the setting.
6. Now it is your turn. In a cluster that you can read, run kubectl get pods, with a large A.
7. Look at the column with the restarts, and begin with the highest number.
