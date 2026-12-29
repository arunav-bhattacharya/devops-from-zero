# New versions with a Deployment: storyboard

**Claim:** A Deployment waits until a new copy is ready, but only you can tell it what ready means.

**The idea:** At nine, Sam sends version 1.2 of the bookshop. The rollout ends with success, but nobody can pay, because one setting has the name of the basket from the test cluster. A bridge that gets a new surface lane by lane shows one time, in steps 3 and 4, how a Deployment changes copies and what the test drive is for. After that, the story is only the work of Sam: he reads the plan, goes back with one command, writes a readiness check, sends the same bad version again, and sees that it stops at the first copy.

| Real thing | In the story |
|---|---|
| The copies of the app | The lanes of the bridge |
| The Deployment | The manager with the plan |
| The readiness check | The test drive before a lane opens |
| maxUnavailable | How many lanes can be closed at one time |
| Go back to the old version | Open the old lane again (not said in the film) |

## Where the comparison stops

1. On a bridge, an old lane is repaired. In Kubernetes, an old copy is not changed: a new copy comes, and the old one goes. Step 4 says this.
2. A bridge has no extra lane. Kubernetes can start one copy more before it takes an old one away (maxSurge). Step 4 says this too.
3. How the customers get to the copies is the subject of the lesson about Services. The film draws them at the copies and does not explain the way.
4. Robert, the messages of the customers, the clock times and the test cluster are examples. Each terminal line comes from a real run on a laptop with kind (redo/brief/runs/d40). The shop is a small program in Python with Redis as its basket. Version 1.2 has the same code as 1.1 and shows another number.
5. The seconds are the times of the test Mac: 1 to 11 for the undo with no check, 12 to 32 for a rollout with the check, 4 to 7 for the gap of Recreate. With the check, 3 of 1,199 payments in six rollouts got no answer, so the film does not say that none is ever lost. They depend on the start time of the app, here three seconds.
6. A readiness check finds only what it asks. Step 20 says this. When all copies ask for the same basket and the basket stops, all copies are not ready. The page shows this case.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Success, and nobody can pay |  | 45 s |
| 2 | The report says success |  | 34 s |
| 3 | A bridge gets a new surface |  | 28 s |
| 4 | The bridge and the Deployment |  | 26 s |
| 5 | What is a Deployment? |  | 30 s |
| 6 | What is the Pod template? |  | 34 s |
| 7 | What is a ReplicaSet? |  | 35 s |
| 8 | Sam changes two lines |  | 33 s |
| 9 | What is a rollout? |  | 32 s |
| 10 | maxSurge and maxUnavailable |  | 29 s |
| 11 | What does ready mean? |  | 30 s |
| 12 | First, go back |  | 33 s |
| 13 | Each version has a number |  | 32 s |
| 14 | What is a readiness check? |  | 34 s |
| 15 | The bad version again |  | 33 s |
| 16 | The report ends with an error |  | 28 s |
| 17 | The log names the cause |  | 32 s |
| 18 | Two versions at the same time |  | 28 s |
| 19 | The other way: Recreate |  | 28 s |
| 20 | When is this too much? |  | 27 s |
| 21 | Dos and don’ts |  | 36 s |
| 22 | Travel guide paid, and your turn |  | 39 s |

Total: about 11:45.

### 1. Success, and nobody can pay

**Picture:** Robert in his hotel room in the morning, with his phone. On the phone the page of Bookshop: a travel guide, 12 dollars, the button Pay. Sign “Expected: Travel guide paid”, then “Wrong: Payment not possible”. Behind the scene: a chain of three lamps, all on, green. At sentence 4 the lamps are changed one after the other. Each new lamp sits in its socket, but it stays dark and turns red. Under the chain a small report: “success”. At the title the cure: one new lamp is dark and hangs beside the chain, and the three old lamps are on, in green. The change waits.

1. The train leaves at ten, and before that, Robert wants to buy a travel guide.
2. The page of the bookshop loads, but he cannot pay.
3. Ten minutes before, the shop got a new version, and the report said: success.
4. Kubernetes changed the three copies one after the other, like the lamps in a chain.
5. Each new copy starts, but none of them finds the basket, so nobody can pay.
6. And Kubernetes did not see it, because it never asked a new copy: can you do your work?
7. The plan for such a change is a Deployment: it replaces old copies with new ones, step by step.
8. In this video, you tell it what ready means, stop a bad version, and go back with one command.

### 2. The report says success

**Picture:** Sam at the left with his laptop. A small clock: 9:00. The terminal: typed: kubectl rollout status deployment/bookshop, and the answer: deployment "bookshop" successfully rolled out, green. Then the clock goes to 9:10, and three messages of customers come: “I cannot pay”. The terminal: kubectl exec deployment/bookshop -- python pay.py, and the answer: 500 Payment not possible, red. At the last sentence both answers stand one above the other: the green one and the red one.

1. Sam is an engineer at the bookshop. At nine, he sent the new version: one point two.
2. Then he asked for a report, with kubectl rollout status.
3. The answer was: successfully rolled out. So he went on with other work.
4. At ten past nine, the first customers write that they cannot pay.
5. Sam starts a test payment in one of the new copies, with kubectl exec.
6. The shop answers with the error five hundred: payment not possible.
7. So the rollout is complete, and the shop is broken. Both are true.

### 3. A bridge gets a new surface

**Picture:** A bridge in soft 3D with three lanes and cars. The surface is old and grey. A manager with a plan stands beside it. One lane closes with a barrier, workers put a new surface on it, one test car drives over it, a green tick, the lane opens. Then the next lane closes. At the last sentence a small second picture: three new lanes with holes, red, and no test car.

1. Think of a bridge with three lanes. Its surface is old, and each lane must get a new one.
2. The manager does not close the full bridge. He closes one lane, and the cars use the others.
3. The workers repair this lane. Then comes a test drive.
4. Only after a good test does the lane open, and the next one closes.
5. With no test drive, all three lanes can get the same bad surface.

### 4. The bridge and the Deployment

**Picture:** The bridge stays at the left, small. At the right flat: three copies of the shop as containers, and above them a card Deployment. Each pair lights up at its word: lanes and copies, manager and Deployment, test drive and readiness check. The check is an empty, dashed place, red. At sentence 4 an old copy goes away, and a new one with another name comes to its place. At sentence 5 a fourth copy comes first, and three copies stay all the time.

1. The lanes are the copies of the shop, and the manager with the plan is the Deployment.
2. The test drive has a name too: the readiness check.
3. This morning, the shop had no such check.
4. One thing is different: an old lane is repaired, but an old copy goes away, and a new one comes.
5. And Kubernetes can add an extra lane first, so no lane is missing.

### 5. What is a Deployment?

**Picture:** The editor with bookshop.yaml, the version of before nine: labs/bookshop-shop/bookshop-1.1.yaml, lines 1 to 6 large: kind: Deployment, name: bookshop, replicas: 3. Beside it a card: which image, which settings, how many copies. Then the terminal: kubectl apply -f bookshop.yaml. Then the cluster with three copies of version 1.1, orange. At sentence 5 one copy goes out, and a new one comes to its place.

1. A Deployment is the plan for one app: which image, which settings, and how many copies.
2. Sam has this plan in a file: bookshop.yaml. The number of copies is three.
3. He sends the file with kubectl apply, and the cluster stores the plan.
4. From now on, a controller compares the plan with the facts.
5. When one copy is lost, it makes a new one.
6. Before nine, three copies of version one point one were there, and each payment was good.

### 6. What is the Pod template?

**Picture:** The same editor, lines 14 to 24 large: template, labels, containers, image: bookshop:1.1, env, BASKET_HOST, value: basket. The block has a frame with the name “Pod template”. Beside it a stamp or a form that makes three equal copies. A small database “basket” (Redis) with a line from each copy. At sentence 5 the image line changes: a card “new version”. At sentence 6 replicas goes from 3 to 4: a fourth copy, and the card “same version”.

1. In the same file stands a second part: the Pod template. It is the form for each copy.
2. You know its lines from a Pod: labels, a container, an image, and settings.
3. One setting is the name of the basket: a small database that the shop needs for each payment.
4. All three copies come from this one form, so all three are the same.
5. A change in the template makes a new version of the app.
6. A new number of copies does not. Four in place of three is only one copy more.

### 7. What is a ReplicaSet?

**Picture:** Three levels from top to bottom: the Deployment bookshop, under it a ReplicaSet with the sign 1.1 and the number 3, under it three Pods. The terminal: kubectl get replicasets -l app=bookshop, one line: bookshop-6f66667cd7, 3, 3, 3. The code 6f66667cd7 lights up in the name of the ReplicaSet and in the name of a Pod: bookshop-6f66667cd7-7jrr2. At sentence 5 a second ReplicaSet with the sign 1.2 comes beside the first one, still empty. At the last sentence the first one gets the number 0, and it stays.

1. The Deployment does not make the Pods itself. It makes a ReplicaSet, and this one makes the Pods.
2. A ReplicaSet has one template and one number, and it keeps this number of Pods.
3. Sam sees it with kubectl get replicasets: three wanted, and three ready.
4. Its name ends with a code for the template. The name of each Pod has the same code.
5. For a new version, the Deployment makes a second ReplicaSet beside the first one.
6. The old one stays, with the number zero. You need it when you want to go back.

### 8. Sam changes two lines

**Picture:** The editor with bookshop.yaml. Line 21 changes from bookshop:1.1 to bookshop:1.2. Line 24 changes from basket to basket-test, no red mark at first. Above it two small clusters: at the left “test” with a database “basket-test” and a green tick, at the right “production” with a database “basket”. At sentence 5 a line from the shop in production goes to the name basket-test and ends in an empty place, red. Then the terminal: kubectl apply -f bookshop.yaml, and deployment.apps/bookshop configured.

1. At nine, Sam changes two lines in the template. The first one is the image: version one point two.
2. The second one is the name of the basket. He copies it from the file for the test cluster.
3. There, the database has the name basket-test, and each test payment was good.
4. In the cluster for the customers, it has the name basket.
5. Nobody there has the name basket-test. Sam does not see this.
6. He sends the file, and Kubernetes accepts it, because a setting can be any text.

### 9. What is a rollout?

**Picture:** The big picture of the lesson: at the left the ReplicaSet 1.1 with three orange Pods, at the right the ReplicaSet 1.2 with three empty places, the Deployment above them. The numbers go at each word: 3 and 0, 3 and 1, 2 and 1, 2 and 2, 1 and 2, 1 and 3, 0 and 3. A new Pod is green when it comes. At the last sentence the new Pods have a small red sign: no basket.

1. The template is different now, so the Deployment starts to change the copies. This is a rollout.
2. The new ReplicaSet gets the number one, and the first new Pod starts.
3. When this Pod is ready, the old ReplicaSet goes down from three to two.
4. Then the same again: one new Pod comes, and one old Pod goes.
5. At the end, the new set has three Pods, and the old set has none.
6. This way is correct. But this morning, it carried a fault into all three copies.

### 10. maxSurge and maxUnavailable

**Picture:** The editor, lines 7 to 10 large: strategy, rollingUpdate, maxSurge: 1, maxUnavailable: 0. Beside it a scale of copies from 0 to 5: the wanted number 3 is a line, maxSurge puts a border at 4, maxUnavailable puts a border at 3. The number of Pods moves only between the two borders. At the last sentence the word “ready” gets a large blue mark.

1. Two numbers in the file control the speed of a rollout.
2. maxSurge says how many extra copies are allowed. Here it is one.
3. maxUnavailable says how many copies can be missing. Here it is zero.
4. So there are four copies at most, and always three that are ready.
5. The price is free space: a node must have room for the extra copy.
6. Now look at one small word, because the full plan depends on it: ready.

### 11. What does ready mean?

**Picture:** A new copy of the shop, large, on a line of time in seconds: 0 the container starts, 3 the shop listens. The sign READY 1/1 comes at 0, green. A customer comes at second 1, and nobody answers. At sentence 4 the empty name basket-test. At sentence 5 the picture of the rollout, small: a bad copy says ready at once, a good old copy goes, three times. At the last sentence two words: “started” and “can work”, and between them a sign “not the same”.

1. If you say nothing, Kubernetes takes the simple answer: a Pod is ready when its container starts.
2. But the shop needs three seconds before it can answer the first customer.
3. Kubernetes does not know this.
4. It also does not know that the shop needs its basket.
5. So this morning, each bad copy was ready at once, and each time a good old copy went away.
6. Started is not the same as ready. This is the hole in the plan.

### 12. First, go back

**Picture:** The terminal: typed: kubectl rollout undo deployment/bookshop, and deployment.apps/bookshop rolled back. The big picture: the new set shrinks, the old set 1.1 grows from 0 to 3. The form with the two lines comes back: bookshop:1.1 and basket, green. A clock counts some seconds. Then kubectl exec deployment/bookshop -- python pay.py, and 200 Travel guide paid. At the last sentence the file bookshop.yaml beside the cluster: the file says 1.2, the cluster says 1.1.

1. The customers wait, so Sam does not look for the fault now. First, he goes back.
2. The command is kubectl rollout undo.
3. The Deployment takes the template of the version before, and starts a rollout with it.
4. The image and the setting come back together, because both stand in the template.
5. This rollout is complete after a few seconds.
6. Sam starts the test payment again: travel guide paid. The shop works.
7. But his file still has the bad version. The undo changed only the cluster.

### 13. Each version has a number

**Picture:** The terminal: kubectl rollout history deployment/bookshop, with the lines 2 and 3. Beside it a row of cards: 1 (version 1.1), 2 (version 1.2, red). At sentence 4 the card 1 goes to the end of the row and gets the number 3. The empty place of 1 stays for a moment, then it closes. At the last sentence a row of ten cards, and an eleventh one falls out.

1. How does the Deployment know the version before? It kept the old ReplicaSet.
2. Each version has a number. It is called a revision, and kubectl rollout history shows the list.
3. Version one point one was revision one, and the bad version is revision two.
4. After the undo, the list shows two and three. Where is number one?
5. It is the same template, but it got a new number: three.
6. A Deployment keeps ten old versions, so you can also go back to an older one.

### 14. What is a readiness check?

**Picture:** The editor, lines 25 to 27 come one at a time: readinessProbe, httpGet with path /readyz and port 8000, periodSeconds: 3. Then the way of a question: kubelet, then the shop at /readyz, then the basket. The basket answers: the shop says 200, and the Pod gets READY 1/1, green. Then the same way with an empty place for the basket: 503, and READY 0/1, red. At the last sentence the function in shop.py with the line basket("PING").

1. Now Sam closes the hole. He writes three new lines into the template: a readiness check.
2. Every three seconds, the kubelet asks the shop at the path readyz: can you work?
3. The shop does not only say yes. It first asks its basket.
4. When the basket answers, the shop says two hundred, and the Pod is ready.
5. When the basket does not answer, it says five hundred and three, and the Pod is not ready.
6. Kubernetes only asks. The code for the answer is in your app, because only you know its needs.

### 15. The bad version again

**Picture:** The terminal: typed: kubectl apply -f bookshop.yaml. The big picture: the new set gets one Pod with 0/1, and the three old Pods stay green. The kubelet asks the new Pod, and 503 comes back, three times. Then kubectl get pods -l app=bookshop with four lines: one 0/1 Running, three 1/1 Running. The numbers stay at 3 and 1. At the last sentence customers go to the three old Pods, and none goes to the new one.

1. The wrong name is still in the file, and Sam did not find it yet. He sends the version again.
2. One new Pod starts beside the three old ones.
3. The kubelet asks, the shop looks for its basket, and the answer is five hundred and three.
4. Sam looks at the list of Pods. The container of the new one runs, but ready says zero of one.
5. So the Deployment waits. It does not take an old copy away.
6. The three old copies go on, and the customers can pay.

### 16. The report ends with an error

**Picture:** The terminal: kubectl rollout status deployment/bookshop --timeout=60s, and after a clock of 60 seconds: error: timed out waiting for the condition, red. Beside it a pipeline with three steps: build, apply, status. The last one is red, and the pipeline stops. At sentence 4 the big picture stays as it is: 3 old, 1 bad. A sign “goes back alone” with a cross. At the last sentence two ways: “repair” and “undo”.

1. How does Sam hear about it? He asks for the report again, now with a limit of sixty seconds.
2. This time, the report ends with an error: timed out.
3. This error is good news. A pipeline sees it, and it stops with a red sign.
4. But Kubernetes does not go back by itself. The bad Pod stays, and the old ones do the work.
5. You decide what comes next: repair the version, or undo it.

### 17. The log names the cause

**Picture:** The terminal: kubectl logs with the name of the new Pod, and the line: no basket at basket-test: Name or service not known, red. Then the editor: line 24 goes from basket-test to basket, green. Then kubectl apply -f bookshop.yaml, and the big picture: each new Pod gets a yes from the basket, then an old one goes: 3 and 1, 2 and 2, 1 and 3, 0 and 3. kubectl rollout status: successfully rolled out. pay.py: 200 Travel guide paid.

1. The new Pod is still there, so Sam can read its log.
2. It says: no basket at basket-test. This is the name from the test cluster.
3. Sam corrects this one line in the file, and he sends the file again.
4. Now each new copy gets an answer from the basket, and only then does an old copy go.
5. The report says success, and this time, a test payment is good too.
6. Version one point two is there, and the shop was open all the time.

### 18. Two versions at the same time

**Picture:** A line of time, from the first new Pod to the last old one: the old Pods as orange bars, the new ones as green bars, and in the middle both. Two customers beside each other: one gets 1.1, the other one 1.2. Then a table of a database with the column “price”: version 1.2 gives it the name “amount”, and the old copy has a cross. At the last sentence three small steps: add the new column, roll out, remove the old column later.

1. During a rollout, old and new copies work at the same time. Here, for about half a minute.
2. So one customer can get the old version, and the next customer the new one.
3. Both use the same database, and this can hurt.
4. For example, the new version gives a column a new name, and each old copy fails at once.
5. So add the new column first. Remove the old one in a later version.

### 19. The other way: Recreate

**Picture:** Two lines of time, one above the other. RollingUpdate: always three ready Pods, green. Recreate: three old bars end, then an empty place of up to seven seconds, red, then three new bars. At sentence 4 a file with a lock, and one key: only one version can hold it.

1. Sometimes two versions must never work at the same time.
2. For this case, a Deployment has a second way, with the name Recreate.
3. It stops all old copies first, and only then does it start the new ones.
4. This is correct for an app that locks its file, or for a disk that only one Pod can use.
5. The price is a gap. In our tests, nobody got an answer for up to seven seconds.

### 20. When is this too much?

**Picture:** Three questions from top to bottom, each with its answer at the right. 1 “A short break hurts nobody?”: docker compose with a new image. 2 “Customers all day?”: a Deployment with two or more copies and a readiness check. 3 “Is the check good?”: the check of the shop asks the basket, green; a second check asks only the start page, and the bad version goes through it, red.

1. Does a short break in the night hurt nobody? Then one copy is enough.
2. Docker Compose with a new image does this job.
3. Do customers need your app all day? Then use a Deployment with two copies or more.
4. And give it a readiness check. But remember that a check finds only what it asks.
5. A check that opens only the start page is green, and the bad version goes through again.

### 21. Dos and don’ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason.

1. These rules help you with each new version.
2. Write the readiness check before the first rollout, because with no check, started means ready.
3. Give each version a new image name, because with the same name, the template does not change.
4. Put rollout status with a time limit into your pipeline, because apply does not wait.
5. Do not search for the fault while customers wait. Go back first.
6. Do not change the image only in the cluster, because the next apply brings the old one back.
7. Do not trust the word success before one real payment is good.

### 22. Travel guide paid, and your turn

**Picture:** Robert in his hotel room, the clock says 9:20. On his phone: Travel guide paid, green. Then the chain of three lamps from the opening: the new lamp is dark and waits, the three old lamps are on. Beside it the two mornings as two rows: “ready = started”, red, and “ready = the basket answers”, green. Under it for the viewer: a file, and the word readinessProbe.

1. At twenty past nine, after the undo, Robert tries again. He pays, and he is on time for his train.
2. The same wrong name went out two times this morning.
3. The first time, ready meant started, and the shop was broken.
4. The second time, ready meant that the basket answers. The rollout waited, and the shop was open.
5. A Deployment waits until a copy is ready. But only you can tell it what ready means.
6. Now it is your turn. Open the file of one Deployment, and look for the word readinessProbe.
7. Is it not there? Then write down what your app needs before it can work.
