# Health, limits and more copies: storyboard

**Claim:** Tell Kubernetes how much one copy needs, how to see that it works, and when more copies must come.

**The idea:** Five hundred signed novels go on sale at ten in the evening, and the crowd stops all three copies of the shop. The first copy goes over its memory limit, its customers go to the two others, and these stop too. A supermarket with three open checkouts shows one time, in steps 3 and 4, why the next checkout must open in time. After that, the story is only the work of Sam: he builds up memory, processor time, the request and the three checks from the ground, makes the crowd again in a test, sets the numbers that he measured, and lets the shop grow from three to six copies.

| Real thing | In the story |
|---|---|
| A copy of the app | An open checkout |
| The memory limit | The most that one checkout can hold on its belt |
| The readiness check | The sign: this checkout is open |
| The liveness check | The manager looks if the cashier still works |
| The autoscaler | The manager opens one more checkout when the queues grow |

## Where the comparison stops

1. A cashier with a full belt works slowly, but continues. A container over its memory limit is killed at once, with all requests in it. Step 4 says this.
2. David, the five hundred novels, the sale at ten and the price of 40 euros are examples. The crowd of the test has 150 customers, and each one loads the page again and again. Each terminal line comes from a real run on a laptop with kind (redo/brief/runs/d43).
3. The shop of the lab is made for this lesson: one open page holds a picture of 4 megabytes for one second. A real app needs other numbers. The mechanism is the same.
4. The order of the three copies and the seconds between them change from run to run. The step says what came in each run.
5. In the film, the shop has one file bookshop.yaml. In the lab, each state is a file of its own.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | White page at ten |  | 46 s |
| 2 | Sam finds the proof |  | 42 s |
| 3 | Three checkouts in a supermarket |  | 26 s |
| 4 | The supermarket and the shop |  | 36 s |
| 5 | The work space of a program |  | 34 s |
| 6 | A border for each copy |  | 39 s |
| 7 | Normal evening, sale evening |  | 33 s |
| 8 | One dies, and then all |  | 35 s |
| 9 | One processor, many programs |  | 37 s |
| 10 | A turn can wait |  | 33 s |
| 11 | A reserved place |  | 43 s |
| 12 | A copy that is closed |  | 34 s |
| 13 | A copy that is stuck |  | 39 s |
| 14 | How often, how long, how many times |  | 31 s |
| 15 | A copy that starts slowly |  | 34 s |
| 16 | The check that kills |  | 36 s |
| 17 | A crowd that is not real |  | 41 s |
| 18 | What one copy uses |  | 33 s |
| 19 | The new numbers |  | 35 s |
| 20 | How busy is a copy? |  | 35 s |
| 21 | The number of copies follows the crowd |  | 40 s |
| 22 | Three become six |  | 32 s |
| 23 | The autoscaler comes late |  | 32 s |
| 24 | A server needs an update |  | 41 s |
| 25 | What does your app need? |  | 26 s |
| 26 | Dos and don’ts |  | 37 s |
| 27 | Ten in the evening again |  | 32 s |

Total: about 16:00.

### 1. White page at ten

**Picture:** David at the desk in his room at night, his phone in his hand (cu8-room). The phone clock says 22:00. The large phone is the app of Bookshop: the page “Signed novel, 40 euros” with a line “Sale starts at 22:00”. At “white” the page is empty, white, with a small loading sign. Sign “Expected: Book in the basket”, then “Wrong: White page”. Behind the scene: a lift with its cable, seen from the front, straight and large. On the lift a plate: “at most 256 Mi”. Over the door a dial with a needle. At “crowd” people fill the cabin, and the needle goes behind the last mark: needle and plate are red. At “first copy” the cable is cut and the cabin goes dark. At “other two” two smaller lifts beside it fill up and go dark, one after the other. At “normal evening” a small line under the dial: “normal evening: less than half”. At the title the cure: six lifts beside each other, each one about one quarter full, all needles left of the middle, green.

1. At ten in the evening, a bookshop starts to sell five hundred signed novels.
2. David is ready for his copy. But at ten, his page is white.
3. The shop runs in three copies. Each one gets a fixed part of the memory, its work space.
4. The crowd comes, the first copy needs more than its part, and the system stops it at once.
5. Now its customers go to the other two copies, and these die too.
6. On a normal evening, a copy uses less than half of its part, so nobody saw the danger.
7. The cure has three parts: questions about the health, the right limits, and more copies.
8. In this video, you build all three, and you let the number of copies grow with the crowd.

### 2. Sam finds the proof

**Picture:** Sam at the left with his laptop, a clock: 22:05. The terminal: typed: kubectl get pods -l app=bookshop, and the three lines with NAME, READY, STATUS, RESTARTS; at “none” the column READY gets red. At “describe” the window is clear: kubectl describe pod with the name of the first copy, and only the lines Last State: Terminated, Reason: OOMKilled, Exit Code: 137. At sentence 5 OOMKilled opens into three words: out of memory, killed. At sentence 6 “137” opens into “128 + 9”, and 9 is a hand from outside that pulls the plug of the container. At sentence 7 the window is clear again: kubectl logs with --previous, with the two normal lines, and under them an empty place with the note “no error”.

1. Sam is an engineer at the bookshop. The shop runs in a cluster, a group of servers.
2. With the command kubectl, he asks the cluster for the copies. Each copy lives in a Pod.
3. None of the three is ready, and each one was started again two or three times. Why?
4. kubectl describe pod shows the last stop: OOMKilled, and the number one hundred thirty-seven.
5. The first letters mean out of memory: the copy needed more work space than it was allowed.
6. The number is an exit code. This one says: somebody stopped the program from outside.
7. So the log, the diary of the program, has no error. The program had no time to write one.

### 3. Three checkouts in a supermarket

**Picture:** Soft 3D: a supermarket with three open checkouts, a cashier at each one, and queues of the same length. The belts are half full. At sentence 2 a bus stops outside, and many customers come in. The belts get full. At sentence 3 the belt of the first checkout is over its edge, goods fall, and the light over this checkout goes out. At sentence 4 its queue walks to the other two. At sentence 5 the manager stands at a fourth checkout that is closed; the light goes on only after the second checkout went dark, red. Then one time in the right order: the fourth one opens while the queues still grow, green.

1. Think of a supermarket with three open checkouts.
2. A bus stops in front of the door, and many customers come at one time.
3. The first checkout gets too much on its belt, and it must close.
4. But its customers do not go home. They go to the other two checkouts.
5. So these get too much even faster. A new checkout must open before the first one closes.

### 4. The supermarket and the shop

**Picture:** The supermarket stays at the left, small. At the right flat, each pair lights up together at its word: an open checkout and a container of the shop; the belt and a tall bar with the word “work space”; the sign “open” over a checkout and a small lamp at the container; the manager who looks at a cashier, and a small helper that looks at a container; the manager who opens a new checkout, and a new container. No technical name stands on the right side yet. At sentence 5: a cashier with a full belt works on, slowly, sand; the container with a full bar goes dark at once, red.

1. Each checkout is one copy of the shop. Its belt is the work space of this copy.
2. The sign over the checkout says: open. A copy of the shop can say this too.
3. The manager checks if each cashier still works, and opens one more checkout when the queues grow.
4. The cluster can do both for the shop. But somebody must tell it how, and with which numbers.
5. One thing is different. A cashier with a full belt works slowly, but goes on.
6. A copy that needs too much work space is stopped at once, with all its customers.

### 5. The work space of a program

**Picture:** One server as a rack, and beside it a desk, seen from the front: the memory. At sentence 1 the program of the shop takes a picture of a book from the disk (a drawer) and lays it on the desk. At “four megabytes” the picture gets the tag 4. At sentence 3 three customers, small: three pictures lie on the desk, and the sum 3 x 4 = 12 comes. At sentence 4 one customer has the page, and one picture goes away: 8. At sentence 5 the desk gets the name “memory”, blue. At the last sentence a second program comes to the same desk: the desk does not grow.

1. What is this work space? A program puts there what it needs at this moment.
2. For one open page, this shop puts there a large picture of the book: four megabytes.
3. Three customers open the page at the same time. So the shop needs three times four: twelve.
4. After one second, a page is complete, and its picture goes away. Then eight are left.
5. This work space is called memory. More open pages need more memory.
6. Each server has a fixed amount of it, and all programs on the server share it.

### 6. A border for each copy

**Picture:** The same desk with two programs: the shop, blue, and the basket, grey. At sentence 1 the pictures of the shop cover the full desk, and the basket has no place, red. At sentence 2 a line comes on the desk: the part of the shop ends here. At “memory limit” its name. At sentence 3 the editor with bookshop.yaml, only the lines limits, memory: 256Mi. The small text “1 mebibyte = a little more than 1 megabyte”. At sentence 5 the desk becomes the picture of the next steps: one container with a tall bar, 16 at its foot, and a line at the top: 256. At sentence 6 the bar grows over the line, the sign of Linux comes, and the container is dark. At the last sentence the word OOMKilled at the dark container.

1. What if one program takes all of the memory? Then the other programs on this server have none.
2. So each copy gets a border: the most that it may use. This is its memory limit.
3. For the shop, the file says two hundred fifty-six mebibytes. A mebibyte is about one megabyte.
4. A copy with no customer needs only sixteen, so there is much room.
5. But memory cannot wait. A program that needs a place for a picture needs it now.
6. So when a copy goes over its limit, Linux, the system of the server, kills it.
7. This is the reason that Sam read: out of memory, killed.

### 7. Normal evening, sale evening

**Picture:** The container with its memory bar and the line 256 Mi. At the left a counter “open pages in this copy”. At sentence 1 the counter goes to 15, and the blocks grow in the bar to about 70 Mi. At “highest” a thin mark at 110 Mi. At sentence 3 the counter grows to 50, one block after the other, and the bar gets to about 210 Mi, sand. At sentence 4 the number moves a little up and down: 47, 52, 49, 56. At 56 and more the bar touches the line, red.

1. Count it. On a normal evening, forty-five customers read at one time, so fifteen for each copy.
2. One copy then uses fifty to eighty mebibytes, and about one hundred ten at the highest moment.
3. At the sale, one hundred fifty come, so fifty for each copy. Now each one needs about two hundred.
4. This is still under the limit. But the Service, the fixed door of the shop, does not count.
5. It sends each customer to a copy by chance. One copy gets some more, and goes over the line.

### 8. One dies, and then all

**Picture:** The chain in one picture. Three containers beside each other with their bars, above them a sign “150 customers”, and three streams of dots: 50, 50, 50. At “first” the left one goes over the line and goes dark. Its 50 dots divide: the other two show 75 and 75, and both bars go over the line at once, red, dark. At sentence 3 a line of time under the picture: 0 s, 1.1 s, 1.3 s, with three small marks. At sentence 4 one container comes back alone, and all 150 dots go to it: dark again. At sentence 5 a second small picture, “the same test with 120 customers”: three containers, 60 seconds, all green. At sentence 6 one of them is taken away, and the two others go dark.

1. The first copy dies, and its fifty customers load the page again.
2. The Service sends them to the other two. Now each one has seventy-five, and that is too much.
3. In a test, the second copy died about one second after the first one, and then the third one.
4. Each copy that comes back stands there alone, gets the full crowd, and dies again.
5. Is the lost copy the cause? In a second test, three copies carry one hundred twenty customers.
6. Nothing falls. Then one copy is taken away, and seconds later, the other two are dead.

### 9. One processor, many programs

**Picture:** One processor as a small chip with a clock hand that goes round one time in a second. At sentence 2 two programs, blue and grey, stand in a line before it: only one is on the chip at a time. The second is a ring that is cut into parts: blue, grey, blue, grey. At sentence 3 the blue parts together are one quarter of the ring. At “one thousand” the ring gets the numbers 0 to 1000, and the blue part gets the tag 250m. At sentence 5 a second copy of the picture with more customers: the blue part grows from 250 to 500. At the last sentence the word CPU stands at the chip.

1. Memory is one thing that a copy needs. The second one is the processor, the part that calculates.
2. One processor does one thing at a time. If two programs want it, they take turns.
3. Look at one second. The shop calculates for one quarter of it, and then others have their turn.
4. Kubernetes cuts a processor into one thousand parts. So the shop uses two hundred fifty of them.
5. More customers mean more to calculate. With two times as many, it uses about five hundred.
6. In the files, the processor has the short name CPU, and the letter m stands for one part.

### 10. A turn can wait

**Picture:** Two containers beside each other. Left “memory”: the bar goes over the line, dark, red. Right “processor”: the ring of one second from the step before, with a gate. At “one hundred” the blue part is only one tenth of the ring, and the gate closes after it. At sentence 3 the pages wait before the gate until the next round. At sentence 5 the number beside it grows from 1.0 s to 2 and 3 s, sand. The container stays on. At the last sentence the two results stand there: “killed” and “slow”.

1. The processor can have a limit too. But this one works in another way.
2. For a test, Sam gives each copy at most one hundred parts, one tenth of a processor.
3. When a copy has used them, Linux lets it wait until its next turn.
4. A turn can wait. A picture that needs its place cannot. So no copy dies of this.
5. But with the crowd, a page that took one second now takes two or three.
6. Too much memory means killed, and too much processor time means slow.

### 11. A reserved place

**Picture:** Two servers, seen from the front as shelves, each with the number 1000 on top. At sentence 3 a copy comes and reserves 400 on the first shelf, then a second one: 800 are taken, and 200 are free. At sentence 4 the third copy stands before it, does not fit, and goes to the second shelf. At “request” the editor with bookshop.yaml, lines requests, cpu and memory. At “scheduler” a small person with a plan who writes the names on the shelves. At sentence 7 a very large copy fits on no shelf and waits, sand, with the word Pending. At the last sentence two rows: “request: kept free” and “limit: the most”.

1. A new copy must stand on a server. But which one has room?
2. The cluster must know how much the copy needs, before it starts.
3. Take a server with one thousand mebibytes, and copies that need four hundred each.
4. Two of them fit. For the third one, only two hundred are free, so it goes to another server.
5. This number is the request: the part that a server keeps free for one copy.
6. The scheduler, the part of the cluster that chooses the server, reads only this number.
7. If no server has this much free, the copy waits. Its status is then Pending.
8. So the request is a reserved place, and the limit is a border.

### 12. A copy that is closed

**Picture:** The big picture: the Service as the door of the shop with three containers behind it, each one with a small lamp. At sentence 2 the kubelet, a small helper on the server, asks the first copy: “/readyz?”, and the answer “yes” makes the lamp green. At sentence 3 the terminal: kubectl exec bookshop-69d854cff5-j79bm -- python close.py. The helper asks again: “no”. The lamp goes out, sand, and the stream of customers goes to the other two. The terminal: kubectl get pods -l app=bookshop with 0/1 for this copy, and RESTARTS 0. At sentence 6 the lamp is green again, and customers come back. At the last sentence the sign “open” of a checkout, small, for one moment.

1. A copy can run and still not serve, for example when its basket is away.
2. So the kubelet, the helper on each server, asks each copy again and again: can you take customers?
3. This is the readiness check. For a test, Sam closes one copy for a moment. It answers no.
4. Now the Service sends nobody to it. No customer sees a fault.
5. The copy is not ready, but it lives. Nobody starts it again.
6. Then it answers yes, and its customers come back. It is like the sign over a checkout.

### 13. A copy that is stuck

**Picture:** The same picture. At sentence 1 the terminal: kubectl exec bookshop-69d854cff5-zhdjv -- python stuck.py; the container of this copy is on, but its wheel stands still. At sentence 2 a customer waits before it, and the page does not come. At sentence 3 a line “program: runs”, green, and under it “answers: nobody”, red. At sentence 4 the helper asks “/healthz?”: are you stuck? Three red crosses, one after the other. Then the helper takes the container out and puts a new one into the same Pod, green. The terminal: kubectl get pods -l app=bookshop, with RESTARTS 1 for this copy. At the last sentence two rows: “ready? no: no customers” and “alive? no: a new start”.

1. Now Sam makes one copy stuck. Its program runs, but it waits for a thing that never comes.
2. It will never answer again. A sign that says closed does not help, because nobody opens it.
3. And the cluster sees a program that runs, so for the cluster, all is well.
4. So the kubelet needs a second question: are you still alive? This is the liveness check.
5. The copy does not answer. After three failures, the kubelet starts its container again.
6. Less than one minute after the fault, the copy works, and nobody got up.
7. The first check stops the customers. The second one stops the container.

### 14. How often, how long, how many times

**Picture:** A line of time from 0 to 30 seconds with three marks at 10, 20 and 30. At “every ten seconds” the marks come. At “one second” a small clock at the first mark: the answer must come before its hand goes round. At “three” the three marks get red crosses, and at the third one the container starts again. At sentence 5 below it a second line: one cross, then a tick, and nothing happens. At the last sentence the editor with the names periodSeconds, timeoutSeconds, failureThreshold, each one beside its number 10, 1, 3.

1. When does the kubelet start a copy again? Three numbers decide this.
2. How often does it ask? Every ten seconds, if you write nothing else.
3. How long does it wait for the answer? One second.
4. How many failures in a row does it accept? The third one is too many.
5. Calculate it: three times ten seconds. So a stuck copy starts again after about thirty seconds.
6. One late answer does no harm, because the next good answer sets the count back to zero.

### 15. A copy that starts slowly

**Picture:** A line of time from 0 to 60 seconds. A container that needs 40 seconds for its start: a bar that fills slowly. At sentence 2 the question comes at 5, 10 and 15 seconds: three crosses, and the container starts again from zero; the same one more time. The terminal: kubectl get pods -l app=bookshop-slow with CrashLoopBackOff and RESTARTS 3, red. At “third question” a fence comes before the two other questions. At sentence 5 the question “is your start complete?” comes every 2 seconds, and “no” does no harm. At 40 seconds comes the first yes, the fence opens, and the other two questions begin, green.

1. Some programs need a long time before they can answer. Sam tries a copy that needs forty seconds.
2. Here the kubelet asks every five seconds. After three failures, at fifteen, it kills the copy.
3. The copy starts again, and gets killed again. So it never opens.
4. A longer wait for each question is no good cure, because then a stuck copy waits longer too.
5. So there is a third question, only for the start: is your start complete?
6. This is the startup check. Until its first yes, the other two checks wait.

### 16. The check that kills

**Picture:** Three healthy containers with the crowd of 150. The editor lines: livenessProbe, path: /healthz, timeoutSeconds: 1, and the CPU limit 60m. At sentence 2 the answers come late: a clock beside the question goes over one second. At “three” three crosses. At sentence 4 the first container goes out, although its memory bar is far under the line. Its customers go to the others, which get slower, and one of them goes too. The terminal: kubectl describe pod, only the event: Container shop failed liveness probe, will be restarted. At the last sentence two rows: “ready? may ask the basket” and “alive? asks only the app itself, and has time”.

1. Can a check do harm? Sam sends the crowd again, but each copy gets very little processor time.
2. The copies are healthy, but slow. An answer to the liveness check needs more than one second.
3. After three late answers, the kubelet kills a copy that did nothing wrong.
4. Its customers go to the others, these get slower, and the next check fails.
5. The events, the notes of the cluster, give the reason: failed liveness probe. A probe is a check.
6. So give this check time. And let it ask only the app: a new start does not repair a database.

### 17. A crowd that is not real

**Picture:** The clock goes from the sale to the next morning. At sentence 2 a sign “test cluster” over a small copy of the shop, and the real shop beside it with a lock. At sentence 3 a program as a terminal: kubectl exec crowd -- python crowd.py 45. At “forty-five” 45 small figures come out of it and open the page again and again. At sentence 5 the name “load test”. At the last sentence two crowds beside each other: 45, “normal evening”, and 150, “sale”. Sentence 7: in the test cluster the line “Memory limit here: high, so that no copy dies”.

1. Now Sam can repair the shop. But which numbers are right? He does not guess, he measures.
2. He cannot wait for the next sale, and he must not try things on real customers.
3. So he uses a second cluster with the same shop, and a small program that plays the customers.
4. It opens the page for forty-five customers at one time, again and again.
5. This is a load test: you make the crowd yourself, on a day when it can do no harm.
6. Sam makes two crowds: one of a normal evening, and one of the sale.
7. In the test, the memory limit is high, because a dead copy cannot show what it needs.

### 18. What one copy uses

**Picture:** The terminal, with the small sign “test cluster”. At sentence 1 a small collector goes from container to container and writes down two numbers. Then typed: kubectl top pods -l app=bookshop, with the columns NAME, CPU(cores), MEMORY(bytes) and three lines (normal evening: 67, 48, 59 Mi). At sentence 3 the crowd grows to 150: kubectl exec crowd -- python crowd.py 150, the command comes again, and the numbers are higher (219, 203, 219 Mi; 223m, 199m, 205m). At the last two sentences a scale from 0 to 512 with marks: quiet 16, normal evening about 60, sale about 210, and at “highest” a thin mark 287, over the old limit 256.

1. A small helper, the metrics server, collects from each copy how much it uses now.
2. The command kubectl top pods shows it. On the normal evening, a copy uses about sixty mebibytes.
3. Then the crowd of the sale comes, one hundred fifty customers.
4. Now each copy uses more than two hundred, and about two hundred parts of a processor.
5. But this is one moment. Between two looks, the use goes up and down.
6. The highest value was two hundred eighty-seven. The old limit, two hundred fifty-six, was too low.

### 19. The new numbers

**Picture:** The editor with bookshop.yaml: at “request” the lines requests, cpu: 250m, memory: 256Mi come in. At sentence 2 beside it three containers with the crowd of 150; one is taken away in grey, and the bars of the two others go up to a thin mark: 376 Mi. At “five hundred twelve” the line limits: the old 256Mi goes out, red, and 512Mi comes in, green; the line over the two bars moves up to 512. At sentence 4 the words “cpu limit” stand at the side, crossed out in grey. At sentence 5 the three checks as three short blocks: readinessProbe /readyz, livenessProbe /healthz with timeoutSeconds: 3, startupProbe /healthz; then the terminal: kubectl apply -f bookshop.yaml, answer deployment.apps/bookshop configured. At the last sentence the crowd of 150: three containers with bars at about 210 of 512 Mi, no one dark, green.

1. The request is a little more than a copy uses with the crowd, so that the server keeps enough.
2. For the limit, Sam takes one copy away in the test. The others go up to three hundred seventy-six.
3. So the new limit is five hundred twelve. Now two copies can carry the crowd, with some room.
4. He sets no limit for the processor, because a slow shop loses customers too.
5. The three checks come into the same file. Then he sends it with kubectl apply.
6. The crowd comes again, and this time, all three copies live.

### 20. How busy is a copy?

**Picture:** One container with its reserved place for the processor: a frame with the tag “request 250”. At sentence 2 the used part fills one half: 125, and “50 %” comes beside it. At sentence 3 more customers come, and the part fills the full frame: 250, “100 %”. At sentence 4 it goes over the frame: 500, “200 %”, sand. At the last sentence a second container with an empty frame and a question mark: “of what?”.

1. Three copies carry this crowd now. But they are quite busy. How do you say how busy?
2. Compare what a copy uses with its request. It reserved two hundred fifty parts of the processor.
3. If it uses one hundred twenty-five, that is fifty percent. If it uses all, that is one hundred.
4. A copy can also go over its request, when the server has free time. The request is not a border.
5. A copy at fifty percent has room for more customers. This is what Sam wants.
6. But without a request, nobody can calculate this number.

### 21. The number of copies follows the crowd

**Picture:** Three containers, each one with a dial at 100 %. At sentence 2 the calculation, one part after the other: 3 copies, 100 % each, that is 300 in all. At “fifty” 300 : 50 = 6, and three more containers come: six dials at 50 %. At sentence 4 a small machine that goes in a circle takes the pen out of the hand of Sam: it reads the dials, calculates, and writes the number into the Deployment. At “autoscaler” its name and the letters HPA. At sentence 6 the editor with bookshop-hpa.yaml, lines minReplicas: 3, maxReplicas: 6, averageUtilization: 50; two fences at 3 and 6. At sentence 7 the reason of each border: one can be lost, each copy costs money.

1. Say that three copies are at one hundred percent. How many copies do you need for fifty?
2. Three times one hundred is three hundred. Divide it by fifty: six copies.
3. Sam can calculate this and change the number by hand. But he does not look at it all day.
4. So the cluster has a small program for it. Every fifteen seconds, it calculates again.
5. It is called an autoscaler. Kubernetes writes HPA, for Horizontal Pod Autoscaler.
6. Sam gives it two borders: never less than three copies, and never more than six.
7. With three, one copy can be lost. And not more than six, because each copy costs money.

### 22. Three become six

**Picture:** The terminal: kubectl apply -f bookshop-hpa.yaml, answer horizontalpodautoscaler.autoscaling/bookshop created. Then the crowd of 150 comes. Typed: kubectl get hpa -w, and the real lines come one after the other, with the columns TARGETS and REPLICAS: cpu: 0%/50% and 3; 61% and 3; 123% and 4; 152% and 6. Beside the terminal the containers: three, then the new ones come in, until six. The bars of memory go down from about 210 to about 100 Mi. At the last sentence a clock: five minutes, and the containers go back to three.

1. Sam sends the autoscaler to the cluster, and then the crowd.
2. With the option w, the command kubectl get hpa shows each change.
3. The use goes up, and the autoscaler asks for more copies, up to its border of six.
4. After about fifty seconds, six copies are ready, and they share the crowd.
5. Now each copy has about twenty-five customers, and its memory is about one quarter full.
6. When the crowd goes, the autoscaler waits five minutes, and then it takes copies away again.

### 23. The autoscaler comes late

**Picture:** A line of time: “22:00 the crowd is there” at the left, “measure”, “decide”, “start”, and at the right “six copies ready”. The gap between them is red: about 50 s. At sentence 3 the old shop with the limit of 256 Mi and the autoscaler: three dark containers, and no fourth one ever comes, red. At sentence 4 the calendar of the sale: 21:00. The terminal: kubectl patch hpa bookshop -p '{"spec":{"minReplicas":6}}', answer horizontalpodautoscaler.autoscaling/bookshop patched. Six containers stand there with an empty stage, then at 22:00 the crowd comes and finds six, green.

1. But look at the time. The crowd was there at once, and the new copies came later.
2. The autoscaler must measure first, then decide, and then the new copies must start.
3. With the old limit, it does not help. All three copies die before it asks for one new copy.
4. The bookshop knows the time of its sale. So Sam does not wait for the autoscaler.
5. One hour before the sale, he sets the lower border to six.
6. Now the crowd comes to six open copies.

### 24. A server needs an update

**Picture:** Two servers, web-1 and web-2. All three containers of the shop stand on web-1. At “update” a sign “update” on web-1. At sentence 2 the terminal: kubectl drain web-1 --ignore-daemonsets. At sentence 3 the red way: all three containers go at the same time, and a counter “ready” falls to 0; then three new ones come on web-2. At sentence 5 a small sheet: “at least 2 must stay”; at its name PodDisruptionBudget, minAvailable: 2, and the terminal: kubectl apply -f bookshop-pdb.yaml. At sentence 6 one container goes, a new one comes on web-2, then the next one. The counter goes 3, 2, 3, 2 and never under 2, green. At the last sentence a server that goes dark at once: the sheet cannot stop this, sand.

1. One danger is left, and it comes from the team itself. A server needs an update.
2. Before it, somebody empties the server, with kubectl drain. Its copies must go to another server.
3. In a test, all three copies stood on one server. They went at one moment, and the shop was closed.
4. Nobody told the command how many copies the shop needs.
5. So Sam writes: at least two must stay, because two carry the crowd. This is a disruption budget.
6. Now the command takes away one copy, and waits for its replacement before it takes the next one.
7. The budget is only for planned work. A server that breaks does not ask.

### 25. What does your app need?

**Picture:** Three questions from the top to the bottom, each with its answer at the right. 1 “Ten people in the office?”: two copies, a request, a memory limit, a readiness check. 2 “Does it get stuck, or does it start slowly?”: a liveness check with time, a startup check. 3 “Does the crowd change?”: an autoscaler, and more copies before a known time. The rows come at their sentences.

1. Do you need all of this? Start small.
2. An app for ten people needs two copies, a request, a memory limit and a readiness check.
3. Can your app get stuck, or does it start slowly? Then add the other two checks.
4. Does the number of customers change during the day? Then add the autoscaler.
5. Do you know the time of the crowd? Then set more copies before it comes.

### 26. Dos and don’ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason.

1. These rules help you with each app.
2. Measure with a crowd before you set a limit, because a quiet app shows you a wrong number.
3. Always set a request, because the scheduler and the autoscaler need it.
4. Test the loss of one copy too, because the others must carry its customers.
5. Do not ask a database in the liveness check, because then one slow database kills all copies.
6. Do not trust the autoscaler with a sudden crowd, because it comes later than the crowd.
7. Do not read OOMKilled as a small thing. The next copy gets the same customers.

### 27. Ten in the evening again

**Picture:** David at his desk again, 22:00 on the phone. The large phone: “Signed novel, 40 euros”, the button, and then “Book in the basket”, green. Then the six lifts of the opening, side by side, each one about one quarter full, all needles green, and below them the numbers: 6 copies, about 100 of 512 Mi. At the end, for the viewer: one bar “busiest hour” beside one line “limit”, with a question mark between them.

1. It is ten in the evening again, and the next sale begins.
2. The crowd is as large as before. But now six copies are open, each one about one quarter full.
3. David loads the page, and his signed novel is in the basket.
4. One full copy stops the next one. So give each copy room, and open more before the crowd comes.
5. Now it is your turn. Look at the memory of one app in its busiest hour.
6. Then compare it with its limit.
