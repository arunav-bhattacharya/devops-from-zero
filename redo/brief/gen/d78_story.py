"""The film script of d78, "Update a cluster that is in use". Run: python3 redo/brief/gen/d78_story.py  (writes videos/story/d78/story.json and commands.txt)
The numbers and outputs come from redo/brief/runs/d78 (d78_values.py reads the logs)."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d78"
S = []
def step(title, picture, *lines, more=None, open=None, **kw):
    s = {"title": title, **kw, "picture": picture}
    if open: s["open"] = open
    if more: s["more"] = {str(k): v for k, v in more.items()}
    s["lines"] = list(lines); S.append(s)


step("Six minutes with no order",
     "Laura at a table in a café, with an empty cup and her phone (cu1-cafe). The large phone is the app Tabletop, the clock says 12:04: “Lunch: tomato soup, 7 euros” and a button “Order”. At “error” the page says “Please try again later”. Sign “Expected: Lunch in the break” (green). At “too short” the clock says 12:10, and the sign “Wrong: Six minutes closed” (red). Behind the scene, at “two copies”: a table from the side, straight and large, with two baskets. Two eggs, “order app 1” and “order app 2”, lie in the same basket, and the second basket is empty. At “the same computer” a hand lifts the basket with both eggs away; the lifted basket is red, and the table is empty. At the title the cure: one egg in each basket. One basket is lifted, and the egg in the other one stays on the table, green.",
     "The cup is empty, and Laura orders her lunch in the café app Tabletop.",
     "For six minutes, each try ends with an error, and then her break is too short to eat.",
     "In three hundred other cafés, the kitchens get no orders either.",
     "At noon, the team updated one of its computers. For this case, the order app has two copies.",
     "But both copies stood on the same computer, and nobody saw this.",
     "The cure: put the copies on two computers, and say how many must always run.",
     "In this video, you do both, and then you empty a computer while the guests order.",
     more={2: 0.4, 5: 0.6},
     open={"problem": "Laura cannot order her lunch for six minutes. The team updated one computer, and both copies of the order app stood on it.",
           "topic": "Update a cluster: empty one machine while the others work",
           "promise": "You spread the copies, say how many must always run, and empty a machine with no pause."})

step("Both copies on one machine",
     "Nina at her desk with a laptop. At “cluster” three computers as racks come into one frame with the name “cluster”. At “Pod” one container in its small house, with the name “Pod: one copy of the app”. Terminal, folder tabletop: kubectl get pods -o wide with the columns NAME, READY, STATUS and NODE (notes: “after noon”), two lines, both with tabletop-worker2 in the column NODE. At “the machine” the column NODE gets a blue mark. At “same machine” both words tabletop-worker2 get a red mark. Beside it a small sheet “update at noon: worker” with two names of copies: orders and orders, red.",
     "Nina looks after the cluster of Tabletop: a group of computers that Kubernetes manages as one.",
     "Each copy of the order app lives in a Pod, the small house around its container.",
     "She asks for the Pods, and the option o wide adds a column: the machine on which each one runs.",
     "Both copies are ready. But both stand on the same machine, worker two.",
     "And the record of the update says: before noon, both stood on worker. This machine was updated.",
     "So one update stopped both copies. And the next one can do the same again.",
     more={4: 0.5})

step("Why must a machine stop?",
     "One machine as a rack, large, open from the side: at the bottom “Linux”, on it “kubelet”, and on this three containers “order app”, “menus”, “bills”. At “new versions” the two lower parts get a small arrow up. At “laptop” a laptop comes beside it: it goes dark, and its open windows disappear; then it starts again, empty. At “each copy” the containers on the machine go dark in the same way, red. At the last sentence the same machine with no container, and only then the arrows go through, green.",
     "Why did the team touch this machine at all? It needed an update.",
     "Each machine runs Linux and the kubelet, a program that starts the copies and looks after them.",
     "Both get new versions. Some of them close a hole for attackers, so nobody can wait for years.",
     "You know this from your laptop: it takes the update, and then it starts again.",
     "At this moment, each open program stops. On this machine, that means each copy of each app.",
     "So the machine must be empty before its update.",
     more={5: 0.4})

step("A copy does not move",
     "Two machines side by side, worker and worker2, a copy “order app” on worker. At “carry” a dashed way from one to the other gets a grey line through it. At “stops” the copy on worker goes dark and is gone. Above both a sheet of the Deployment: “wanted: 2”, and a counter “there: 1”, at “counts only one”. At “new Pod” a new container comes on worker2, with another name, still pale. At “ten seconds” a ring around it fills from 0 to 10 s, and then it is green. At “six minutes” a second bar comes below: “In the test: 10 seconds” short, “At noon: 6 minutes” long.",
     "How do you empty a machine? You cannot carry a program to another computer while it runs.",
     "Its memory and its open requests live only here. So Kubernetes does it in a different way.",
     "The old Pod stops. The plan of the app, its Deployment, wants two copies and counts only one.",
     "So it orders a new Pod, and this one starts on a different machine.",
     "The new one needs time, because the order app must first read the menus of all cafés.",
     "Our test needs ten seconds. At noon, it was six minutes: the machine had to download the app.",
     more={3: 0.5, 6: 0.4})

step("The painters come to the hotel",
     "Soft 3D: a hotel, open at the front, with three floors, a lift, and a desk at the entrance with a lamp. At “floor by floor” painters with buckets wait at the door. At “sign” a small sign stands at the lift on floor one: “no new guests”. At “different floor” the guests of floor one go with their bags to rooms on floors two and three. At “painters” the painters go into the empty floor. At “night porters” two porters: one at the desk, one in a room on the same floor. At the last sentence one goes to a new room, and the other one stays at the desk until the first one is back.",
     "Think of a hotel that gets new paint, floor by floor. It stays open all the time.",
     "First, a sign stands at the lift: no new guests on this floor.",
     "Then the guests of this floor get rooms on a different floor.",
     "The painters come only when the floor is empty.",
     "The hotel has two night porters, and it has one house rule: one of them is always at the desk.",
     "So the second porter changes rooms only when the first one is back.",
     more={4: 0.4, 6: 0.5}, beat="MAP", shows="A hotel")

step("The hotel and the cluster",
     "The same picture. The pairs come one by one, each at its word: the floor = a machine, a guest = a copy of an app, the two night porters = the two copies of the order app, the house rule = one must always answer. At “noon” both porters have their rooms on the same floor, both leave at the same time, and the desk is empty: red. At “same guest” a guest walks with a bag; at “new name” a Pod goes dark on one floor, and a new Pod with another name stands on the next one.",
     "A floor is one machine, and the guests are the copies of the apps.",
     "The two night porters are the two copies of the order app. One of them must always answer.",
     "At noon, both had their rooms on the same floor, and both left the desk at the same time.",
     "One thing is different. A guest takes the bags, and stays the same guest.",
     "A Pod does not. The old one ends, and a new one with a new name starts on another machine.",
     more={3: 0.5, 5: 0.5}, beat="SHOW", shows="A hotel")

step("A small cluster for tests",
     "The big picture of this film, flat, which stays until the end: above one wide card “control plane”, below three racks “worker”, “worker2” and “worker3”, with the places for copies. On each machine a small label with its version: 1.37 on the control plane, 1.36 on worker and worker2, 1.37 on worker3. Terminal: kubectl get nodes with its four lines (notes: “nodes”); columns NAME, STATUS, VERSION. Each line lights up with its machine in the picture. At “closed” worker3 gets a grey rope in front of it.",
     "Nina does not try things on the live cluster. She builds a small one like it on her laptop.",
     "The tool kind does this. There, each machine is only a container, a packed program on its own.",
     "With kubectl get nodes, she sees the machines. In Kubernetes, a machine has the name node.",
     "The control plane stores the plans and decides. The three workers carry the apps.",
     "The column version says one point thirty-seven for the control plane.",
     "Worker and worker two are one version older. Their update is the job of this film.",
     "Worker three is a new machine. It is still closed. Its work comes at the end.",
     more={4: 0.4, 7: 0.4})

step("One copy on each machine",
     "The big picture. Terminal: kubectl apply -f orders.yaml with its two lines, then kubectl get pods -o wide (notes: “first”). At “scheduler” a small part of the control plane lights up, looks at worker and worker2, and puts a copy on each one. At “lose one” worker goes pale for a moment, and the copy on worker2 stays green; then worker comes back (“what if”). At “last update” a calendar page “last update” comes beside worker2.",
     "She sends the order app to the test cluster. The file asks for two copies.",
     "For each new Pod, a part of the control plane chooses the machine. This is the scheduler.",
     "The list shows its choice: one copy on worker, and one on worker two.",
     "This is good. If you lose one machine, one copy is left.",
     "The scheduler does this by itself, when both machines are open and have room.",
     "So how did both copies come to one machine? Nina plays the last update again.",
     more={3: 0.4, 6: 0.4})

step("Close the machine first",
     "The big picture. Terminal: kubectl cordon tabletop-worker2, answer node/tabletop-worker2 cordoned; then kubectl get nodes (notes: “cordon”), only the line of worker2 with Ready,SchedulingDisabled gets a blue mark. At “closes” a rope comes in front of worker2, blue. At “new copy” a pale container comes from the scheduler to worker2, stops at the rope and goes away. At “still runs” the copy on worker2 gets a green tick, and an order goes to it and back. At “lift” the small sign of the hotel stands beside the rope (flat).",
     "The last update began with worker two. Before Nina empties it, no new copy may come there.",
     "Why? This machine stops soon, and a new copy there stops with it.",
     "The command kubectl cordon closes the machine. Now its state says: scheduling disabled.",
     "So the scheduler does not choose it for a new Pod.",
     "But look at the copy on worker two. It still runs, and it takes orders.",
     "Cordon is the sign at the lift. It stops new guests, and it sends nobody away.",
     more={3: 0.4, 5: 0.4})

step("The helpers of each machine",
     "The big picture, near worker2: beside the copy two small grey helpers, “kindnet” and “kube-proxy”; the same two stand on worker and worker3 too. Terminal: kubectl drain tabletop-worker2 and its error (notes: “helpers”), shortened. At “DaemonSet-managed” this word gets a blue mark. At “one time on each” the pairs of helpers light up on all machines. At “start it again” one helper goes away and comes back at once on the same machine, two times. At “leave the helpers” the option --ignore-daemonsets comes large.",
     "Now the copy must leave. The command is kubectl drain: the copies leave, as water leaves a bath.",
     "Nina tries it, and it stops with an error. It names two Pods that she never started.",
     "They are helpers. Both look after the network of their machine, so each machine has its own pair.",
     "The rule behind such a helper is a DaemonSet: one Pod on each machine, always.",
     "If drain stops a helper, this rule starts it again at once, on the same machine. This never ends.",
     "So Nina tells drain to leave the helpers alone. The option is ignore daemon sets.",
     more={4: 0.5, 5: 0.4})

step("What is an eviction?",
     "The big picture. Terminal: kubectl drain tabletop-worker2 --ignore-daemonsets and its lines (notes: “first drain”), the warning about the helpers pale. At “request” a small letter goes from the terminal to the control plane: “May this Pod leave?”. At “eviction” the name in blue. At “yes” a green yes comes back, and the copy on worker2 goes dark. A new copy comes on worker, pale, then green. At “drained” the last line of the terminal gets a mark, and worker2 is empty but for its two helpers.",
     "With this option, drain works. It also closes the machine, so cordon is a part of it.",
     "Then it sends one request for each Pod: may this one leave?",
     "Such a request is an eviction. The cluster can say yes or no. Remember this for later.",
     "This time, the answer is yes. The copy gets the order to stop, and it ends.",
     "The Deployment orders a new one. Only worker is open, so it starts there.",
     "The last line says: drained. Worker two is empty, and its update can begin.",
     more={3: 0.6})

step("Nobody comes back",
     "The big picture. Terminal: kubectl uncordon tabletop-worker2, then kubectl get pods -o wide (notes: “last update”), both lines with tabletop-worker. The rope goes away. Both copies stand on worker, worker2 is open and empty; at “stays empty” a clock beside it runs for some hours, and nothing moves. At “one time” the scheduler lights up only at the start of a Pod. At “two copies ready” a card “wanted 2, ready 2” with a green tick; at “danger” a red mark around both copies on worker.",
     "The update is over. With kubectl uncordon, Nina opens the machine again.",
     "Now look at the list. Both copies are on worker, and worker two is empty.",
     "It stays empty, because the scheduler chooses a machine only one time: when a Pod starts.",
     "To change it later, Kubernetes must stop a copy that works. It does not do this by itself.",
     "And all checks are green: two copies wanted, and two copies ready.",
     "This was the state before Laura's lunch. Only the column node shows the danger.",
     more={3: 0.5, 6: 0.5})

step("Noon again, with a counter",
     "Two terminals side by side. Left: python3 guests.py 60, and its line of dots grows, one character for each second. Right: typed: kubectl drain tabletop-worker --ignore-daemonsets, with its two lines “evicting pod default/orders-...”. Below, the big picture, small: at “same moment” both copies on worker go dark together, red; two new ones on worker2 are pale. In the left terminal the dots become X, red, until the new copies are ready. At the last sentence the last line of the counter (notes: “noon”) with a red mark on the lost orders.",
     "Now Nina plays noon again. First, she needs guests, and somebody who counts.",
     "Her small program sends five orders each second for one minute. This makes three hundred orders.",
     "It prints one character for each second: a dot is good, an X means that at least one was lost.",
     "In a second window, she drains worker. Two evictions go out together, and both get a yes.",
     "Now the X comes, again and again, until the first new copy is ready.",
     "In @NOONSEC@ seconds, @NOONLOST@ of the three hundred orders are lost.",
     "With a start of six minutes, as on Laura's day, all orders of these minutes are lost.",
     more={4: 0.4, 5: 0.6})

step("What is a spread rule?",
     "At the left the editor with orders-spread.yaml, only the block topologySpreadConstraints (notes); each line lights up at its word. At the right two machines with copies: at “two here” two copies on the left and none on the right, “difference: 2”, red; at “one and one” one on each, “difference: 0”, green. Between them the number maxSkew: 1. At “anyway” a third picture: only one machine is open, and both copies start on it, sand, with the word “better than no copy”.",
     "Two things went wrong. Both copies stood together, and both were allowed to leave together.",
     "Nina begins with the first one. The scheduler tries to spread, but no file says how strictly.",
     "So she writes a new part into the Deployment: spread the copies.",
     "Topology key says over what: over the machines. Each machine has a label with its host name.",
     "Max skew one says: the difference between two machines is one copy at most.",
     "Two copies here and none there: the difference is two. This is too much. One and one: it is zero.",
     "Schedule anyway: if it does not work, start the copy at any place. This is better than no copy.",
     "The last lines say what to count: the new copies of the order app. The old ones will leave soon.",
     more={6: 0.7, 7: 0.4})

step("The rule works only at the start",
     "The big picture. Terminal: kubectl apply -f orders-spread.yaml, then kubectl get pods -o wide (notes: “spread”): one on worker, one on worker2, green. At “empties worker” the rope, the copy goes, a new one comes on worker2, the rope goes away: two copies on worker2, sand. At “says nothing” the sheet of the rule stays pale. At “kubectl rollout restart” the terminal shows this command, and the copies are replaced one after the other: one on each machine again, green.",
     "She sends the file. The plan of the copies changed, so the Deployment starts two new ones.",
     "One starts on worker, and one on worker two. The rule works.",
     "Then she empties worker one more time, and opens it again. Now both stand on worker two.",
     "The rule says nothing about it. The scheduler reads it only when a copy starts.",
     "So after each update, Nina starts the copies again: kubectl rollout restart, one after the other.",
     "Then they spread. But between two updates, they can still stand together. She needs a second rule.",
     more={3: 0.5, 4: 0.4})

step("One must always be ready",
     "At the top the sentence on a sheet, large: “At least one copy of the order app must be ready.” The desk of the hotel with one porter small beside it (flat). Then the editor with rule-one.yaml, complete (notes), each line at its word: kind: PodDisruptionBudget, minAvailable: 1, the selector app: orders. Lines go from the parts of the sentence to the lines of the file. At “budget” a small purse with one coin: “one may be away”.",
     "The second thing: both copies left at the same moment. Nobody told the cluster that this hurts.",
     "Nina says it as a sentence, like the house rule of the hotel: at least one copy must be ready.",
     "Then she writes it as a small file. Its kind is Pod disruption budget.",
     "A disruption is a break in the work of a copy. A budget is what you can spend, not more.",
     "The line min available has the number one: this many copies must stay ready.",
     "The selector says which copies it means: all Pods with the label app orders.",
     more={2: 0.5, 6: 0.4})

step("How many may leave now?",
     "A calculation, large, with real copies: “ready 2 − must stay 1 = may leave 1”. Terminal: kubectl apply -f rule-one.yaml, then kubectl get pdb and its line (notes: “budget”); the column ALLOWED DISRUPTIONS gets a blue mark at its word. At “leaves” one copy goes dark: “ready 1 − must stay 1 = may leave 0”. At “ten seconds” the new copy turns green, and the first line of the calculation comes back. At “readiness check” a kubelet asks a copy: “can you take orders?”.",
     "She sends the file, and from now on, the cluster calculates.",
     "Two copies are ready, and one must stay. So one may leave.",
     "This number stands in the list of kubectl get pdb, in the column allowed disruptions.",
     "Now one copy leaves. One is ready, and one must stay. So nobody may leave.",
     "After ten seconds, the new copy is ready. There are two again, and one may leave.",
     "Ready comes from the readiness check: the kubelet asks each copy if it can take orders.",
     "Without this check, a copy counts as ready as soon as it starts, and the calculation is wrong.",
     more={2: 0.4, 4: 0.6, 5: 0.4})

step("The cluster says no",
     "Two terminals: at the left the counter runs again. At the right typed: kubectl drain tabletop-worker2 --ignore-daemonsets, and its lines (notes: “with the rule”). The big picture below: both copies on worker2. Two letters go to the control plane; at “yes” the first copy goes, at “no” the second letter comes back with a no: green, because it protects. The line “error when evicting pods ... (will retry after 5s)” gets a mark at “five seconds”, and then at “budget”. Every five seconds the letter goes again. When the new copy on worker is green, the answer is yes, and the last line says drained.",
     "Both copies stand on worker two again. It is Laura's noon, but now with the rule.",
     "Nina starts the guests and drains the machine. Two evictions go out. The first one gets a yes.",
     "The second one gets a no: it breaks the disruption budget.",
     "The line begins with the word error, but nothing broke. It says: will retry after five seconds.",
     "So drain waits, and asks again and again.",
     "Then the new copy on worker is ready. Now the answer is yes, and the second copy leaves too.",
     "After @RULESEC@ seconds, the machine is empty. Most of this time, drain waited for the new copy.",
     more={3: 0.6, 5: 0.5})

step("Not one lost order",
     "The counter large: its line with sixty dots and no X, then “orders: 300   lost: 0”, green. Above it, small and pale, the line of step 13 with its X. Then one copy large with a clock: at “order to stop” a letter “please stop” comes, and at “news” a line goes from the control plane to each machine: “do not send orders to this copy”. The copy answers two more orders, and after five seconds it goes dark. At “no such time” the counter of the second test, with one X (notes: “leaves at once”).",
     "And the guests? The counter ran all the time. Sixty dots, and no X.",
     "Three hundred orders, and zero are lost.",
     "One more thing helps here. The copy gets the order to stop, but it does not end at once.",
     "The news that it leaves must first go to each machine. Until then, orders still come to it.",
     "So the app answers for five more seconds, then it ends. So at noon, not all ten seconds were bad.",
     "Nina tried it three times without these seconds. In one test, @LEAVE0@ orders were lost.",
     more={2: 0.4, 5: 0.4})

step("Drain waits with no end",
     "The editor with rule-two.yaml: only the line minAvailable: 2 lights up. The calculation of step 17: “ready 2 − must stay 2 = may leave 0”, and at “in one hour” the same line stays. Terminal: kubectl drain tabletop-worker --ignore-daemonsets --timeout=60s; the line with “will retry after 5s” comes again and again, and after one minute the error (notes: “trap”). A small ring of one minute fills. Both copies stay green. At the last sentence worker still has its rope, and kubectl uncordon tabletop-worker takes it away.",
     "Now a trap. A colleague says: two are better than one, so write that two must stay.",
     "Calculate it. Two are ready, and two must stay. So nobody may leave, now and also in one hour.",
     "Each eviction gets a no. Drain asks every five seconds, and by itself, it never gives up.",
     "So Nina always adds a time limit, timeout sixty: the good drain needed only @RULESEC@ seconds.",
     "After one minute, drain stops with an error. Now she knows it, and she can look for the reason.",
     "The guests saw nothing, because both copies are still there. But the machine is still closed.",
     "She opens it again with uncordon.",
     more={2: 0.6, 5: 0.4})

step("One copy more than the rule",
     "Three rows with the calculation, one below the other: “2 copies, 1 must stay: 1 may leave”, green; “3 copies, 2 must stay: 1 may leave”, green; “1 copy, 1 must stay: 0 may leave”, red. Each one comes at its sentence with its copies as containers. At “disable eviction” the option --disable-eviction as a door beside the rule, red: both copies go dark at once, and the small line of X of step 13. At the last sentence the first row gets the blue mark, and rule-one.yaml.",
     "There are two ways out. The first one: only one must stay. Then one of the two may leave.",
     "The second one: start a third copy. Three are ready, two must stay, so again one may leave.",
     "So the number of copies must be larger than the number that must stay.",
     "With one copy and the rule that one must stay, you are in the same trap.",
     "Drain also has an option that goes around the rule: disable eviction. It asks nobody.",
     "This is noon again, so Nina does not use it. She goes back to the rule with one.",
     more={2: 0.4, 4: 0.4})

step("A machine that dies does not ask",
     "Two machines of a separate test, “machine 1” and “machine 2”, with one copy on each. At “loses its power” machine 2 goes dark at once, with its copy, red; the sheet of the rule stays there with no letter. At “half” orders come: some go to machine 1 and get an answer, some go to the dark machine and are lost. A line of time grows below: 0 “power off”, then the time of the last lost order (notes: “dead machine”), then “new copy”. At “list” the line to machine 2 goes away, and all orders go to machine 1, green.",
     "The rule has a limit. It answers requests, and a machine that loses its power sends no request.",
     "In a test of its own, each machine has one copy. Nina switches one off, and its copy is gone.",
     "The other copy stands on its own machine, and it works.",
     "But for @DEADSEC@ seconds, about half of the orders are lost.",
     "The cluster only sees a silent machine. A short silence can end, so orders still go there.",
     "Then it takes the lost copy off its list, and all orders go to the copy that lives.",
     "A new copy comes about five minutes later, because until then, the machine can come back.",
     "So the budget helps with planned work. For a machine that dies, the spread helps.",
     more={4: 0.5, 8: 0.4})

step("Why the control plane goes first",
     "The number 1.36.4 large, in three parts; at “last” the 4 gets a mark: “repairs”; at “middle” the 36: “new things come, old things go”. Then the control plane above and a machine below, with questions between them. Case 1: control plane 1.37, machine 1.36: the question gets an answer, green. Case 2: control plane 1.36, machine 1.37: the question “new question?” gets a question mark back, red. At the last sentence the big picture: first the label of the control plane, then the machines, numbered 1, 2, 3.",
     "Now the update itself. A version has three numbers, here one, thirty-six and four.",
     "When only the last one changes, faults were repaired.",
     "When the middle one changes, this is a new minor version. New things come, and old things can go.",
     "Now two versions must talk. Each kubelet asks the control plane: which Pods are mine?",
     "A new control plane still knows the questions of the older versions, because they came before it.",
     "But an old control plane cannot know a question that somebody invented later.",
     "So the control plane gets the update first, and then the machines.",
     more={3: 0.4, 6: 0.6})

step("What is version skew?",
     "A ladder of versions from the bottom to the top: 1.33, 1.34, 1.35, 1.36, 1.37, 1.38. The control plane stands at 1.37. At “three” the rungs 1.36, 1.35 and 1.34 get green, with “machine: allowed”; 1.33 and 1.38 get a red cross at their words. At “one step” the control plane goes from 1.36 to 1.37, one rung, and a dashed way that jumps over a rung gets a cross. At the last sentence the test cluster: control plane 1.37, worker and worker2 1.36, with a green tick.",
     "The distance between the two versions is the version skew. Skew means: not in one line.",
     "Kubernetes gives a rule. A machine may be up to three minor versions older, but never newer.",
     "Our control plane has thirty-seven. So thirty-six, thirty-five and thirty-four are allowed.",
     "Thirty-three is too old, and thirty-eight is newer, so both are not allowed.",
     "The control plane itself goes up one minor version at a time.",
     "Why no jump? Each version can take old things away, and Kubernetes supports only the single step.",
     "Three versions are about one year. So the machines do not hurry, and Nina can take some days.",
     more={3: 0.4, 6: 0.5})

step("What is an API version?",
     "At the left the editor with rule-one.yaml, only its first two lines; at “first line” the line apiVersion: policy/v1 gets a blue mark. At “API server” the file goes to the door of the control plane. Then two sheets of the same form side by side: “policy/v1beta1” with the word “test”, and “policy/v1” with the word “finished”. A line of time below: “only v1beta1”, then “both”, then “only v1”, and the border between the last two has the sign 1.25. At “goes away” the old sheet gets pale.",
     "What can such an update take away? Look at the first line of the file with the rule.",
     "It says apiVersion. An API is the way in which programs ask another program.",
     "Here, this program is the API server, the door of the control plane. Each file goes through it.",
     "The line names the form of the file: which fields it has, and what they mean.",
     "Forms change. The rule first had the form policy/v1beta1. Beta means: not finished.",
     "Then came the finished form, policy/v1. For some versions, the cluster took both.",
     "With one point twenty-five, the old form went away. Now only v1 is left.",
     more={4: 0.4, 6: 0.4, 7: 0.4})

step("An old file gets a no",
     "At the left a folder old-project with two files: receipts.yaml and receipts-rule.yaml, with dust on them. The editor shows the first lines of the second one: apiVersion: policy/v1beta1, kind: PodDisruptionBudget. Terminal: kubectl apply -f old-project/receipts-rule.yaml and its error (notes: “old file”), in two lines. At “knows this kind” the word PodDisruptionBudget, at “not in this form” the word policy/v1beta1 get a mark. At “stores objects” a copy of the rule inside of the cluster goes on, green. At the last sentence a calendar: the update today, green, and a day months later with the red error.",
     "In an old project, Nina finds such a file. It belongs to the receipts app.",
     "She sends it, and the answer is: no matches for this kind in this version.",
     "The cluster knows the kind of this file, but not in the old form.",
     "Rules that are already in the cluster go on, because the cluster gives them out in the new form.",
     "So on the day of the update, nothing breaks, and nobody sees it.",
     "It hurts later, when somebody must send this file in a hurry, and it does not work.",
     more={2: 0.5, 6: 0.4})

step("Find it before the update",
     "The big picture with the word “test cluster, 1.37”. All files of a folder go to its door, one after the other, and come back; nothing is stored. Terminal: kubectl apply --dry-run=server -f old-project/ and its lines (notes: “dry run”): one with “created (server dry run)”, green; one with “no matches”, red. Then the editor: v1beta1 becomes v1, blue mark. The same command again, and two good lines, green.",
     "So Nina asks before the update. Her test cluster already has the new version of the control plane.",
     "She sends all files of all apps to it, with the option dry run server.",
     "It means: check each file as if it were real, but store nothing.",
     "The Deployment of the receipts app is good. The old rule gets the error.",
     "She changes the first line to policy/v1, and asks again. Now both files are good.",
     "Here, one line was enough. Sometimes a field has a new name too, so read the guide of Kubernetes.",
     more={3: 0.4, 5: 0.4})

step("The new machine takes over",
     "Two terminals: the counter at the left. At the right kubectl uncordon tabletop-worker3, then kubectl drain tabletop-worker --ignore-daemonsets --timeout=120s, then kubectl delete node tabletop-worker (notes: “full job”). The big picture: the rope goes away from worker3; the rope comes in front of worker; its copy goes dark, a new one starts on worker3 and turns green; the second copy on worker2 stays green all the time. At “list” the machine worker leaves the picture.",
     "Now the full job. Nina does not update the old machine itself. She replaces it with the new one.",
     "Many clouds do it in the same way, because a new machine has nothing left from before.",
     "The guests order again, five times each second. She opens worker three with uncordon.",
     "Then she drains worker, with a time limit. Its copy leaves, and a new one starts on worker three.",
     "Why there? Worker two has a copy already, and the spread rule looks for the machine with fewer.",
     "At the end, kubectl delete node takes the empty machine off the list. Now it can be switched off.",
     more={4: 0.6})

step("The shop was open all the time",
     "The counter large: its line of dots with no X, and “orders: 450   lost: 0”, green. Terminal: kubectl get nodes with three lines (notes: “after the job”). The big picture: control plane 1.37, worker2 1.36 and worker3 1.37, one copy on each. At “tomorrow” worker2 gets a small sign “next”, with a pale new machine beside it. At “one at a time” two ropes at the same time get a grey line through them, and only one stays.",
     "The counter says: four hundred fifty orders, and zero are lost.",
     "The list has the new machine, and each worker has one copy of the order app.",
     "Worker two is still one version older. This is allowed, so its turn can come tomorrow.",
     "The work is the same: a new machine comes, the old one is emptied, and then it goes.",
     "Do only one machine at a time, because the others must have room for its copies.",
     "At the end, Nina looks at the column node. If copies stand together, she starts the app again.",
     more={1: 0.4, 5: 0.4})

step("When is it enough?",
     "Three rows, each with its answer at the right. “A tool for the team, at night”: one copy and a message “closed from 2:00 until 2:10”, green. “Customers all day”: two copies on two machines, a budget, a readiness check. “A cluster of a cloud”: the cloud empties the machines, and reads your budget; a clock with “one hour” beside it. At the last sentence a test cluster that is thrown away and built again.",
     "Do you need all of this? For a tool of your own team, one copy and a message are enough.",
     "Write: closed from two until ten past two in the morning. Then give it no budget, or drain waits.",
     "Do customers come all day? Then take two copies or more, the spread rule and the budget.",
     "Many clouds do this update for you. They also read your budget, but some wait only a limited time.",
     "Google, for example, waits one hour, and then it stops the copies.",
     "And a test cluster needs no update. Delete it, and build a new one.",
     more={3: 0.4})

step("Dos and don’ts",
     "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “Look at the column NODE”, “Give drain a time limit”, “Check all files with a dry run”. Do not: “Say that all copies must stay”, “Go around the rule”, “Empty two machines at once”. Each line comes at its sentence.",
     "Some rules help you with each update.",
     "Look at the column node before you begin, because green checks do not show where the copies stand.",
     "Give drain a time limit, because a wrong rule lets it wait with no end.",
     "Check all files on the new version, because an old form fails only when you need it.",
     "Do not say that all copies must stay, because then no machine can ever be emptied.",
     "Do not go around the rule in a hurry, because it protects your customers from this hurry.",
     "Do not empty two machines at once, because the others can be too full for all the new copies.",
     more={})

step("Lunch in the break, and your turn",
     "The café again, 12:04 on Laura's phone: “Lunch: tomato soup, 7 euros”, the button, then “Order taken”, green. Beside it the table of the opening: one egg in each basket. At “lifts” one basket goes up, and the egg in the other one stays, green. Then for the viewer: the command kubectl get pods -A -o wide, and a list with the column NODE; two equal app names with the same machine get a mark.",
     "It is noon again, and the next machine gets its update. Laura taps on her soup.",
     "The order is taken. One basket is lifted from the table, and one egg stays there.",
     "She eats in her break, and she never hears about the update.",
     "Two copies are not enough. They must stand on two machines, and one must stay ready.",
     "Now it is your turn. Run kubectl get pods, with the options capital A and o wide.",
     "It shows the Pods of all apps. Look for an app that has all its copies on one machine.",
     more={2: 0.5, 4: 0.5})

STORY = {
    "slug": "d78-concept", "lesson": "d78", "title": "Update a cluster that is in use",
    "claim": "Move the copies away before you touch the machine, and tell the cluster how many copies must always run.",
    "idea": "Laura cannot order her lunch for six minutes, because an update emptied the one machine with both copies of the order app. A hotel with painters and two night porters shows the way one time, in steps 5 and 6. After that, the story is only the work of Nina on a small test cluster: close and empty a machine, count the lost orders, spread the copies, say that one must stay, and find the trap in this rule. At the end she finds an old file before the update, and replaces a machine with no lost order.",
    "map": [["A machine of the cluster (node)", "One floor of the hotel"], ["Cordon: no new copies on this machine", "The sign at the lift: no new guests on this floor"], ["Drain: the copies leave the machine", "The guests get rooms on a different floor"], ["The two copies of the order app", "The two night porters"], ["The budget: one copy must stay ready", "The house rule: one porter is always at the desk"]],
    "limits": [
        "A guest takes the bags and stays the same guest. A Pod does not move: it ends, and a new one starts on a different machine. Step 6 says this.",
        "Tabletop, the three hundred cafés and the six minutes are examples. In the test, the order app needs ten seconds to start, and this is a pause in its code.",
        "kind cannot update a machine in place. So the film replaces an old machine with a new one, and step 28 says it. The new control plane is there from the start.",
        "The live cluster and the test cluster have the same names for their machines, so that the pictures stay the same. The lines of step 2 come from the test of step 13. Step 22 is a test of its own: it ran after the job of step 28, with two machines.",
        "Each terminal line comes from a real run (redo/brief/runs/d78). The numbers of lost orders and the seconds change a little from run to run. The film shows one run.",
        "The old form policy/v1beta1 went away with Kubernetes 1.25, long before the versions of this film. So the cluster of the story refuses the file before and after its update. The way to find such a file is the same for each version.",
        "The step from an old to a new machine is the work of one evening here. A real cluster has many machines and many apps, and each app needs its own rule."],
    "poster": "1.96",
    "fine": ["scheduling"],
    "say": {"kubectl": "cube control", "pdb": "P D B", "API": "A P I", "apiVersion": "A P I version", "policy/v1beta1": "policy, v one beta one", "policy/v1": "policy, v one", "v1": "v one", "uncordon": "un-cordon", "kubelet": "cube let", "kind": "kind"},
    "view": {"open": [1], "analogy": [5, 6], "back": [9, 16], "job": [7, 29], "where": [7, 12, 22, 29], "when": [30], "dos": [31],
             "hard": {"a copy does not move": [4], "why both copies stand together": [8, 12], "cordon against drain": [9, 11], "a budget is a calculation": [16, 17], "drain waits": [18, 20], "the rule cannot stop a dead machine": [22], "control plane first": [23, 24], "the form of a file": [25, 27]}},
    "steps": S}
COMMANDS = r"""kubectl get pods -o wide

kubectl get nodes

kubectl apply -f orders.yaml

kubectl cordon tabletop-worker2

kubectl drain tabletop-worker2

kubectl drain tabletop-worker2 \
    --ignore-daemonsets

kubectl uncordon tabletop-worker2

python3 guests.py 60

kubectl drain tabletop-worker \
    --ignore-daemonsets

kubectl apply -f orders-spread.yaml

kubectl rollout restart deployment/orders

kubectl apply -f rule-one.yaml

kubectl get pdb

kubectl drain tabletop-worker \
    --ignore-daemonsets --timeout=60s

kubectl uncordon tabletop-worker

kubectl apply -f old-project/receipts-rule.yaml

kubectl apply --dry-run=server -f old-project/

python3 guests.py 90

kubectl uncordon tabletop-worker3

kubectl drain tabletop-worker \
    --ignore-daemonsets --timeout=120s

kubectl delete node tabletop-worker

kubectl get pods -A -o wide

kubectl drain tabletop-worker2 --ignore-daemonsets

kubectl drain tabletop-worker --ignore-daemonsets --timeout=60s

kubectl drain tabletop-worker --ignore-daemonsets
"""
if __name__ == "__main__":
    from d78_values import VOICE
    t = json.dumps(STORY, ensure_ascii=False, indent=1)
    for k, v in VOICE.items(): t = t.replace(f"@{k}@", v)
    F.mkdir(parents=True, exist_ok=True); (F / "story.json").write_text(t + "\n"); (F / "commands.txt").write_text(COMMANDS)
    import re
    print(len(S), "steps,", sum(len(l.split()) for s in S for l in s["lines"]), "words", "NUMBERS MISSING" if re.search(r"@[A-Z0-9]+@", t) else "")
    for i, s in enumerate(S, 1):
        for l in s["lines"]:
            if len(l) > 98 or len(max(l.replace("?", ".").replace(": ", ". ").split(". "), key=lambda x: len(x.split())).split()) > 20: print(i, len(l), len(l.split()), l)
