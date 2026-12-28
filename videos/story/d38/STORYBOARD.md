# Why Kubernetes: storyboard

**Claim:** You write one time what must run. Kubernetes compares this plan with the facts again and again, and it repairs the difference.

**The idea:** Sam looks after an online bookshop on one server. At three in the morning the server dies, and nothing starts the shop on the second server. A start command acts one time. A supermarket shows the cure one time, in steps 3 and 4: a plan on the milk shelf, and a worker who compares it with the shelf again and again. After that, the story is only the work of Sam: a real cluster on his laptop, one deleted copy, one stopped server.

| Real thing | In the story |
|---|---|
| The desired state: three copies | The plan on the shelf: six cartons |
| The actual state: the copies that run | The cartons on the shelf |
| The controller | The worker, who compares the two again and again |
| A new Pod in place of a lost one | A new carton from the cold store |

## Where the comparison stops

1. In the supermarket, an empty place is normal, because customers buy milk. In a cluster, a lost copy is a fault. The mechanism is the same: compare and repair.
2. The scheduler, the kubelet, the API server and etcd have no partner in the supermarket. Steps 7 to 16 show them with the signs that the industry knows.
3. The start of the night, the forty minutes, the forty apps and the twenty servers are examples. The terminal lines and the times of steps 2, 8 and 17 to 19 come from real runs on a laptop with kind (redo/brief/runs/d38b), and the build of step 8 is real too (image.log). A small web server, nginx, stands in for the shop.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The shop that nobody started |  | 39 s |
| 2 | One command, one time |  | 33 s |
| 3 | The company grows |  | 42 s |
| 4 | A shelf that must stay full | Supermarket | 24 s |
| 5 | Look, compare, repair | Supermarket | 25 s |
| 6 | The same loop in Kubernetes |  | 29 s |
| 7 | What is an image? |  | 33 s |
| 8 | How do you make an image? |  | 53 s |
| 9 | Where does Docker fit in? |  | 32 s |
| 10 | What is a cluster? |  | 30 s |
| 11 | What is a node? |  | 30 s |
| 12 | What is a Pod? |  | 37 s |
| 13 | What is the control plane? |  | 30 s |
| 14 | What is the kubelet? |  | 37 s |
| 15 | The full cluster in one picture |  | 37 s |
| 16 | Created does not mean that it runs |  | 31 s |
| 17 | Sam tries it on his laptop |  | 40 s |
| 18 | He deletes one copy |  | 26 s |
| 19 | He stops one server |  | 33 s |
| 20 | Do you need Kubernetes? |  | 37 s |
| 21 | Dos and don’ts |  | 39 s |
| 22 | The night again, and your turn |  | 36 s |

Total: about 12:33.

### 1. The shop that nobody started

**Picture:** Sam at his kitchen table at night, the pager app on his phone, and behind the scene a rack with two servers. The shop is in the upper server. The server goes dark, and the lower server has a free place that stays empty. At the title the shop stands in the lower server, in green, and the unit on top says: plan and facts are equal.

1. In the evening, you start your online bookshop on a server, and all is well.
2. At three in the morning, an alarm wakes you: the server is dead, and the shop with it.
3. A second server is free, but nothing starts the shop there.
4. You get up and start it by hand, and the shop is closed for forty minutes.
5. Your start command acted one time, and then nothing checked that the shop still ran.
6. Kubernetes runs your apps on many servers: you write what must run, and it keeps this true.
7. In this video, you see its loop, its parts, and when you need it.

### 2. One command, one time

**Picture:** Sam and his terminal at the left. At the right the server web-1, a metal box, with the bookshop in it as one container. The rule starts the container again. Then the server dies, and the rule with it.

1. This was the night of Sam, an engineer who looks after an online bookshop.
2. The shop runs on a server: a computer that is always on.
3. On the server, the shop runs in a container: a program, packed with all that it needs.
4. One Docker command starts the container, with a rule: when the program stops, start it again.
5. Sam tests the rule. The program stops, and seconds later it runs again.
6. But the rule lives on this one server. When the server dies, the rule dies too.

### 3. The company grows

**Picture:** One server with one container, each with its name. More copies come into it, then each copy moves to a server of its own. A second app comes. Then the picture gets smaller, and the three servers become twenty, with 120 containers.

1. Now watch how the company grows. The metal box is a server.
2. The blue box in it is a container: one running copy of one app.
3. The bookshop gets more customers, so Sam starts two more copies of it.
4. But when all copies stand on one server, they die together.
5. So each copy gets a server of its own.
6. Then a second app comes, for the payments. It needs three copies too.
7. And so it goes on: forty small apps, with three copies of each.
8. These are one hundred and twenty containers, on twenty servers.
9. Each of them can stop at three in the morning. Who looks after them all?

### 4. A shelf that must stay full

**Picture:** A supermarket in soft 3D: the milk shelf with six places, the manager and a worker. The worker puts six cartons there. Two cartons go. Then the manager puts the plan on the shelf: always 6.

1. A supermarket has a similar problem with its milk shelf.
2. In the morning, the manager tells a worker: put six cartons on the shelf.
3. The worker does it, and the job is complete.
4. Customers buy milk. At noon, four cartons are left, and nobody brings new ones.
5. So the manager changes the job. She puts a plan on the shelf: always six cartons.

### 5. Look, compare, repair

**Picture:** The same shelf with its plan. The worker walks to it. Two numbers beside it: plan 6, shelf 4. Two new cartons come from the cold store. The numbers are equal, with a green tick. Then one more round.

1. Now the worker walks past the shelf again and again.
2. The worker reads the plan and counts the cartons: the plan says six, and four are there.
3. So the worker brings two new cartons from the cold store.
4. The worker does not ask who took the old ones. The number is right again.
5. Nobody gives a new order, and the shelf stays full all day.

### 6. The same loop in Kubernetes

**Picture:** At the left the file web.yaml in the editor, with replicas: 3. In the middle the loop: read the plan, count, compare. At the right the copies that run. One copy goes, and a new one comes.

1. Kubernetes works like this shelf.
2. Sam writes his plan in a file: three copies of the shop.
3. This is the desired state: what must be true.
4. The copies that run now are the actual state.
5. A small program compares the two, like the worker. It is called a controller.
6. The plan says three, and two copies run, so it asks for one new copy.
7. Then it compares again, and this loop does not end.

### 7. What is an image?

**Picture:** The last line of the plan, and the container that comes from it. The program, its files and its settings go into one packed file: the image. It goes to a store, the registry, beside the images of other apps. A server gets it and starts a container from it. Then more containers start from the same image.

1. Look at the last line of the plan: image. Each container comes from an image.
2. An image is a file with your app and all that it needs, packed one time.
3. It waits in a store for images, until a server needs it. This store is called a registry.
4. The server gets the image, and starts a container from it.
5. One image can start many containers, and each one starts in the same way.
6. So the image is the packed file, and the container is its running copy.

### 8. How do you make an image?

**Picture:** Sam's two files: the page of the shop and the Dockerfile with two lines. The base comes as a stack of seven layers, and the page lies on top as one new layer. The terminal shows docker build. Then Sam changes the page, and only the top layer is new. At the end docker tag writes the address of the registry in front of the name, and docker push sends the image there.

1. How does Sam make an image? He needs two files: the page of the shop, and a list of steps.
2. The list has the name Dockerfile, and here it has only two lines.
3. The first line takes a finished image with a web server in it. This is the base.
4. The second line copies the page of the shop onto the base.
5. Then one command, docker build, reads the two lines and makes the image.
6. An image is a stack of layers. Seven come from the base, and one is new: the page of Sam.
7. When Sam changes the page, Docker makes only this one layer again. The other seven stay.
8. Now the image goes to the registry, with two commands.
9. First, docker tag puts the address of the registry into the name of the image.
10. Then docker push sends the image to this address.

### 9. Where does Docker fit in?

**Picture:** Three places beside each other. At the left the laptop of Sam with Docker, which makes the image and runs a container. In the middle the registry. At the right the servers of Kubernetes with containerd. The image goes from the left to the right. Below: pack, store, run.

1. So where does Docker fit in? Docker is a tool for one computer, and it has two jobs.
2. First, it makes images. Second, it runs containers from them, here on the laptop of Sam.
3. Kubernetes does not make images. It runs containers, on many servers.
4. These servers do not need Docker. A smaller program, containerd, starts the containers there.
5. Docker and containerd use the same form of image, so the image of Sam runs in both places.
6. In short: Docker packs, the registry stores, and Kubernetes runs.

### 10. What is a cluster?

**Picture:** Three servers that stand alone. Sam must choose one for each copy. Then a frame closes around them: the cluster. Sam gives his plan to it, and the copies find their servers alone. Then the big picture comes: the full cluster, with places that are still free.

1. Sam has many servers now. Each one stands alone, and knows nothing about the others.
2. So Sam must choose a server for each copy, by hand.
3. Kubernetes joins the servers into one group. This group is a cluster.
4. Now Sam gives his plan to the cluster, and the cluster chooses the servers.
5. So a cluster works like one large computer, made of many small ones.
6. This is the big picture. Now we go into it, one part after the other.

### 11. What is a node?

**Picture:** The big picture. The camera goes near to one server, the node. Copies fill it, and its bars fill too. Then the camera goes back out: the next copy goes to the second node. The first node dies, and the second one continues.

1. Go near to one of the servers. In a cluster, a server has a new name: node.
2. A node is one computer: your own machine, or a rented one in a cloud.
3. It gives your apps three things: a processor, memory and a network.
4. Each copy takes a part of them, until the node is full.
5. So we go back out: the next copy goes to the second node.
6. And when one node dies, the other nodes continue.

### 12. What is a Pod?

**Picture:** The big picture. The camera goes into a node, then into a Pod, then into the container, to the app. Then it goes all the way back out: three Pods on two nodes. One node dies, and new Pods with new names come.

1. Now go into a node again. This small box is a Pod.
2. A Pod is a thin box around your container, with a name and a network address of its own.
3. Go in once more: in the Pod is the container, and in the container is your app.
4. Now all the way back out. One Pod is one copy of your app, so three copies are three Pods.
5. Kubernetes tries to put them on different nodes, so one dead node does not take them all.
6. A Pod is easy to replace. When one is lost, a new one comes, with a new name.

### 13. What is the control plane?

**Picture:** The big picture. The camera goes to the control plane. The control plane as a group of four cards around the API server. Each card comes with its name, what it is, and its job. At the end the lines go only to the API server.

1. One part of the cluster makes the decisions: the control plane. It has four main programs.
2. The API server is the door. Each command and each question goes through it.
3. Behind the door is etcd, the database that keeps the plan.
4. The controllers compare the plan with the facts.
5. The scheduler picks a node with free space for each new Pod.
6. The scheduler and the controllers do not call each other. They talk only to the API server.

### 14. What is the kubelet?

**Picture:** The big picture. The camera goes to one node. One node, large, with the kubelet and two Pods. The kubelet asks the API server, gets the image, starts the container and reports back. Then the program in one Pod stops and starts again. At the end the node has no kubelet, and it is only a server.

1. The control plane decides. But who does the work on a node? The kubelet.
2. The kubelet is a small program. One runs on each node, and it talks to the control plane.
3. It asks the API server: which Pods are for my node?
4. Then it tells containerd to get the image, and containerd starts the container.
5. It also reports what runs, and so the API server knows the facts.
6. When only the program in a Pod stops, the kubelet starts it again, on the same node.
7. Without a kubelet, a server is only a server. The cluster cannot use it.

### 15. The full cluster in one picture

**Picture:** One map of the cluster in three parts. At the left Sam with his command, in the middle the control plane with its four programs, at the right two nodes with their kubelet and their Pods. The way of the customers goes below the control plane, to a Pod.

1. This is the full cluster in one picture. It has three parts: ask, decide, work.
2. You ask, at the left. Your command goes to the API server, the one door.
3. The control plane decides, in the middle. etcd keeps the plan, and the controllers compare.
4. The scheduler picks a node for each new Pod.
5. The nodes work, at the right. The kubelet gets the image and starts the containers.
6. Your customers use a different way: network rules on the nodes send their requests to a Pod.
7. So when the control plane stops, nothing is repaired, but the shop stays open.

### 16. Created does not mean that it runs

**Picture:** Sam’s command at the left, the API server in the middle with a table of the Pods: name, node, state. The table fills step by step. At the right the two nodes with the containers.

1. Follow one request. Sam asks for three copies of the shop.
2. The API server stores the plan, and answers: created.
3. At this moment, no copy runs. Only the plan is there.
4. A controller reads three, counts zero, and adds three Pods. They have no node.
5. The scheduler picks a node for each Pod, and writes the name of the node there.
6. The kubelets see their Pods, and start the containers.
7. They report back, and now three copies are ready.

### 17. Sam tries it on his laptop

**Picture:** The black terminal with the real output: kind makes the cluster, kind load copies the image from Docker into each of the three nodes, kubectl asks for three copies, the first look shows none ready, the second look shows three ready.

1. Sam tries this on his laptop first, because it costs nothing.
2. A free tool, kind, makes a small cluster in Docker: one control plane and two nodes for apps.
3. On his laptop, each node is a container that plays a server.
4. But the nodes do not have the image of Sam yet.
5. The command kind load copies it into each node, so this test needs no registry.
6. The command kubectl talks to the cluster. This time it has the plan: three copies.
7. The answer comes at once: created. He looks, and no copy is ready.
8. One second later he looks again, and all three are ready.

### 18. He deletes one copy

**Picture:** The terminal with the real output of the delete, and at the right the count: plan 3, ready 2, then ready 3. The new name is marked.

1. Now Sam tests the promise, and deletes one Pod by hand.
2. The plan still says three, but only two copies run.
3. The controller sees the difference, and in less than one second, three are ready again.
4. One Pod has a new name: Kubernetes did not repair the old Pod, it made a new one.
5. So the loop replaces what you delete. For two copies, change the number in the plan.

### 19. He stops one server

**Picture:** The two trays of glass. One goes dark, with two Pods in it. A line of time under them: the stop, the mark NotReady, the wait of five minutes, three copies again.

1. Now the hard test: Sam stops one node, and two of the three copies are on it.
2. At first Kubernetes does not know it, and most requests get no answer.
3. In less than one minute, the node is marked not ready, and all requests go to the third copy.
4. Then Kubernetes waits five minutes, because a silent server can come back.
5. After almost six minutes, three copies are ready again, all on the other node.
6. The shop lost less than one minute, not forty, and nobody got up.

### 20. Do you need Kubernetes?

**Picture:** Three questions from top to bottom, and what to use for each one at the right.

1. A cluster is also work: somebody must learn it and update it. So ask three questions.
2. Do you have one small app, and is it fine when it is closed for an hour?
3. Then one server and the restart rule of Docker are enough.
4. Do you need copies on more servers, but nobody can look after a cluster?
5. Then use a container service of a cloud, because it hides the servers from you.
6. Do you have many apps, many servers, and a team for them?
7. Then Kubernetes is right, and a cloud can run the control plane for you.

### 21. Dos and don’ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason.

1. Some rules help you from the first cluster on.
2. Keep the plan in a file in Git, because then you see who changed it, and when.
3. Run at least two copies on different nodes, because a replacement needs minutes.
4. Look at the nodes too, because a Pod on a dead node can still show the state running.
5. Do not repair a Pod by hand, because its replacement does not have your repair.
6. Do not delete a Pod to remove an app, because the loop makes a new one. Delete the plan.
7. And do not start with a large cluster. Start with one app on your laptop.

### 22. The night again, and your turn

**Picture:** The two trays of glass with the plan and the count, the controller, the scheduler and the kubelet around them. Under it: two steps for the viewer.

1. Look at the night one more time, now with Kubernetes.
2. A server dies, but a copy on another server keeps the shop open.
3. After some minutes, the controller asks for new copies, and the scheduler picks a good node.
4. The kubelet starts them there, and Sam sleeps.
5. You do not tell Kubernetes each step. You tell it what must stay true.
6. Now take one app that you know, and write its plan: what must run, and how many copies.
7. Then make a cluster with kind, delete one Pod, and see how the loop makes a new one.
