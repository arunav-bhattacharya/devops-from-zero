"""The film script of d82, "Machines that come and go". Run: python3 redo/brief/gen/d82_story.py  (writes videos/story/d82/story.json and commands.txt)
The numbers and outputs come from redo/brief/runs/d82 (d82_values.py reads the logs)."""
import json, pathlib, re
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d82"
S = []
def step(title, picture, *lines, more=None, open=None, **kw):
    s = {"title": title, **kw, "picture": picture}
    if open: s["open"] = open
    if more: s["more"] = {str(k): v for k, v in more.items()}
    s["lines"] = list(lines); S.append(s)


step("The recipe does not load",
     "Sarah in a supermarket with a basket and her phone (cu3-market). A small loudspeaker at the ceiling. The large phone is the app Bookshop, the clock says 20:00: “Tonight: tomato tart”, and below it a gray page that does not come. Sign “Expected: The recipe opens” (green). At “four minutes” the clock says 20:04, and the sign “Wrong: No free machine” (red). Behind the scene, at “twenty more”: a car park from the side, straight and large, with five levels, all full, four cars on each level. Twenty cars come and wait at the barrier; at “wait” they are red. Above the fifth level stands only a frame, with a sign “ready in four minutes”. At the title the cure: the same car park with the new levels ready, the twenty cars drive in, green, and some places stay free with a green line around them.",
     "A cook on the radio says: the recipe for tonight is in the app of Bookshop.",
     "Sarah opens the app between two shelves, like thousands of others. But the recipe does not load.",
     "The shop saw the crowd, and it ordered twenty more copies of its app.",
     "But all its machines are full. The twenty copies wait four minutes for new machines.",
     "Then the app works again. But Sarah has a different dinner in her basket, and most people left.",
     "The cure: let machines come and go with the need, and always keep some places free.",
     "In this video, you do both on a laptop, and you learn why an unused machine stays on.",
     more={2: 0.3, 4: 0.5},
     open={"problem": "Sarah cannot open a recipe for four minutes. The shop ordered twenty more copies of its app, but all machines were full.",
           "topic": "Machines that come when copies wait, and go when they are empty",
           "promise": "You let machines come and go, keep a small reserve, and find the rule that keeps a machine that nobody needs."})

step("Twenty copies wait",
     "Sam at his desk in the morning, with a laptop. At “cluster” five machines as racks come into one frame with the name “cluster”. At “Pod” one container in its small house, with the name “Pod: one copy of the app”. At “twenty copies” each machine gets four of them. At “autoscaler” a small dial with the name “autoscaler” and the number 20, which goes to 40. Twenty pale containers come below the machines and find no place: their word “Pending”, red. A line of time from 20:00 to 20:04 over them. At “no error” a list of alarms, empty: “no alarm”.",
     "The next morning, Sam wants to know why. He looks after the cluster of the shop.",
     "A cluster is a group of machines that Kubernetes manages as one.",
     "Each copy of the app lives in a Pod, the small house around its program.",
     "On a normal evening, twenty copies run on five machines.",
     "At eight, the autoscaler, which sets the number of copies, saw the crowd and asked for forty.",
     "The twenty new ones got the state Pending. This means: they wait. They did so for four minutes.",
     "And no alarm came, because for Kubernetes, a copy that waits is not an error.",
     more={6: 0.4})

step("The bus company",
     "Soft 3D: a bus stop at a street with a queue of people, and a bus with seats, open at the side so that one sees them. At the far end of the street a depot, a yard with parked buses, and a small office with a window. At “seat” the seats fill, one person each. At “stay” the rest of the queue stands at the stop, sand. At “office” a person in the office picks up a telephone, and a bus leaves the depot. At “twenty minutes” a clock on the way. At “near the stop” an empty bus stands around the corner; at its word the queue gets in at once, green. At the last sentence it is dark, and the buses drive back into the depot.",
     "Think of a bus company. In its buses, each passenger must have a seat.",
     "One evening, a bus is full, and many people stay at the stop.",
     "The office sees the queue and sends one more bus. But its way from the depot takes twenty minutes.",
     "So a good office does one more thing: one empty bus always waits near the stop.",
     "When a crowd comes, it gets in at once, and the office sends the next bus from the depot.",
     "At night, nobody waits, and the buses go back.",
     more={3: 0.4, 5: 0.5}, beat="MAP", shows="A bus stop")

step("The bus and the cluster",
     "The same picture. The pairs come one by one, each at its word: a passenger = a copy of the app, a bus = a machine, the office = a program that orders machines (no name yet), the bus around the corner = the reserve, the depot = the cloud. At “stand” one passenger stands in the full bus, sand; beside it a machine with four copies and a fifth one before its door: it stays outside, red. At the last sentence a question mark on a seat with nobody on it.",
     "A passenger is a copy of the app, and a bus is a machine.",
     "The office is a program that orders machines, and the depot is the cloud, where you rent them.",
     "The empty bus near the stop is the reserve. The shop did not have one.",
     "One thing is different. In a real bus, a person can stand for a short way.",
     "A copy never gets into a full machine. But what is a seat on a computer? This comes first.",
     more={3: 0.4}, beat="SHOW", shows="A bus stop")

step("What does a copy ask for?",
     "One machine as an open shelf, empty, with one long bar at its side: “one processor”. At “one thousand” the bar gets marks from 0 to 1000. At “asks” a copy stands before the shelf with a small paper. At “request” the editor with bookshop.yaml, only the lines resources, requests, cpu: 250m; the last one gets a blue mark. At “one quarter” the first quarter of the bar turns blue, from 0 to 250. At “one place” this quarter gets a frame and the name “one place = 250”.",
     "A copy needs the processor of a machine, the part that calculates.",
     "Kubernetes cuts one processor into one thousand parts, so that many copies can share it.",
     "Before a copy starts, it asks for its share. This is the request, a line in the app's file.",
     "Here it says two hundred fifty m, and m means one thousandth. So one quarter of a processor.",
     "The machine that takes the copy keeps this share for it, as long as the copy lives.",
     "In this video, we call such a share one place. It is the seat in the bus.",
     more={4: 0.4})

step("How many copies fit?",
     "The same shelf with the bar 0 to 1000, now with four empty frames of 250. The copies come one by one, each at its word, and the sum grows: 250, 500, 750, 1000. At “four times” the line “4 x 250 = 1000”. At “fifth” one more copy comes, “asks 250, free 0”: it stays outside, red. At “full” the word “full” at the shelf. At the last sentence a thin gray part stands beside the bar: “Linux and helpers”.",
     "Take a small machine with one processor for the copies. How many of them fit?",
     "The first copy takes one place. The second, the third and the fourth do the same.",
     "Four times two hundred fifty is one thousand. Now each part has an owner.",
     "A fifth copy comes. It asks for two hundred fifty, and nothing is free. So it cannot start here.",
     "This machine is full.",
     "Linux and the helpers of the machine need a little too. This part is extra, and we leave it out.",
     more={3: 0.4, 4: 0.4})

step("Full, and almost asleep",
     "The full shelf with its four copies. Beside it a second bar, “used now”, almost empty. Terminal, folder bookshop-recipes: docker stats --no-stream recipes-worker, with the columns NAME and CPU % (notes: “idle”); the number gets a blue mark. At “both” the two bars stand side by side: “reserved 1000 of 1000” and “used now”, small. At “fifth copy” a “what if”: five copies on one machine, each bar only 200 long, with the promise 250 as a dashed line over it, red. At “scheduler” its name, and an eye that looks only at the papers with 250.",
     "Now it is a quiet moment, and nobody asks for a recipe. What does this machine do?",
     "With docker stats, Sam measures a test machine on his laptop: about @IDLEV@ percent of a processor.",
     "So it is full, and it has almost nothing to do. How can both be true?",
     "A request is a promise, not a measurement. The place is kept, even when the copy sleeps.",
     "Why not give the free time to a fifth copy? Because the crowd can come in the next minute.",
     "Then five copies share one thousand parts. Each one gets two hundred, less than its promise.",
     "So the scheduler, the part that chooses a machine for each copy, counts only the requests.",
     more={3: 0.6, 6: 0.4})

step("More copies, or more machines?",
     "Two pictures side by side. At the left “more copies”: a dial goes from 8 to 12, and four new pale containers come. At the right “more machines”: a third machine comes into the frame of the cluster. First only the left side: two full machines, and the four new containers stay outside, red; at “no place” the dial goes higher, to 16, and only the row outside grows. Then the right side: the third machine with four empty places, and the four containers go in, green. At the last sentence two rows: “a copy: seconds” and “a machine: minutes”.",
     "The autoscaler of the shop did its work: it asked for more copies.",
     "But a copy is only a wish until it has a place. Two full machines, four new copies: four wait.",
     "Ask for even more copies, and nothing gets better. Only the queue gets longer.",
     "The shop needed a different kind of growth: more machines.",
     "So two things can grow: the number of copies, and the number of machines.",
     "A new copy starts in seconds. A new machine needs minutes, because a computer must start.",
     more={3: 0.4, 5: 0.4})

step("Who orders the machine?",
     "A circle with four stations, each at its word: “look: does a copy wait?”, “calculate: would a new machine have a place for it?”, “order: one machine, please”, “wait until it is there”. At “cloud” a cloud with a row of pale machines and the sign “for rent”. A small program with a wheel goes round the circle. At “node autoscaler” its name in blue, and small beside it “node = machine of a cluster”. At “ten seconds” a small clock at the first station. At the last sentence the office of the bus company, small and flat.",
     "Sam cannot sit there and order machines by hand. So a program must do it.",
     "In a cloud, you rent machines, and a program can order one, as you order a book.",
     "The program looks: does a copy wait because no machine has a place?",
     "Then it calculates: does this copy fit on a new, empty machine? If yes, it orders one.",
     "This program is a node autoscaler. Node is the name of a machine in a cluster.",
     "The well-known Cluster Autoscaler looks every ten seconds. Next to minutes, this is little.",
     "It is the office of the bus company: it does not count the crowd, it sees who waits.",
     more={5: 0.4})

step("How many, and how many at most?",
     "At the left twenty pale containers in five groups of four; at “five” a line “20 : 4 = 5”, and five new machines come. At “fault” a file with “copies: 10000”: a very long row of machines and a bill that grows, red. At “highest number” a fence with the number 12. Below it, each part at its word: “5 for a normal evening”, “5 for the cook”, “2 for the reserve”, together 12.",
     "How many machines does it order? On the evening of the cook, twenty copies waited.",
     "Four fit on each machine. Twenty divided by four is five new machines.",
     "But think of a mistake in a file that asks for ten thousand copies.",
     "The program orders machine after machine, and the shop pays for each one.",
     "So Sam sets a highest number: twelve. Five for a normal evening, and five for the cook.",
     "The last two are for a reserve. Later, you see why it needs two.",
     more={2: 0.4, 4: 0.4})

step("A small cluster with a stand-in",
     "The big picture of this film, flat, which stays until the end: above one wide card “control plane”, below four racks “worker”, “worker2”, “worker3” and “worker4”, each with four places. worker3 and worker4 are pale: “switched off”. At the right a small card “cloud.py: the stand-in” with the wheel of the step before. Terminal: kubectl get nodes with its lines (notes: “nodes”). At “plays” the card gets the sign “plays the autoscaler and the cloud”. At “one minute” two bars: “test: 1 minute” and “real cloud: minutes”. Small note, which stays in all later terminals of cloud.py: “stand-in, no real autoscaler”.",
     "Sam does not try this in the live shop. The tool kind builds a small cluster on his laptop.",
     "In kind, each machine is only a container, a packed program that runs apart. So no cloud is here.",
     "Two machines are on, each with four places. Two more are switched off, like buses in the depot.",
     "The control plane, the part that decides, runs on a machine of its own and takes no copies.",
     "A small script plays the node autoscaler and the cloud. It is a stand-in, not a real one.",
     "It switches a machine on when copies wait. Before that, it waits one minute on purpose.",
     "Why? A real computer needs minutes to start, a container only seconds. One minute is enough here.",
     more={5: 0.5})

step("The reason stands in the event",
     "The big picture, worker and worker2 with four copies each. Terminal: kubectl scale deployment/bookshop --replicas=12, its answer, then typed: kubectl get pods --field-selector status.phase=Pending, with four lines (notes: “pending”). Four pale containers stand below the machines. At “event” the terminal is clear: kubectl describe pod with the name of the first one, only the line of the event (notes: “event”), broken into three lines. At “control plane” the first part gets a gray mark and the control plane lights up, at “insufficient CPU” the second part gets a red mark, and worker and worker2 show “free 0”.",
     "First, Sam looks at the problem with no help. The stand-in is still off.",
     "Eight copies run, so both machines are full. Now he plays a crowd and asks for twelve.",
     "He asks for the Pods that wait. The option --field-selector shows only the state Pending.",
     "Four lines, and they stay. The command kubectl describe pod shows the reason, as an event.",
     "Zero of three machines are available. One is the control plane, which takes no copies.",
     "The other two say: insufficient CPU. This means that too few parts of the processor are free.",
     "This one word, insufficient, tells you that you need a machine and not more copies.",
     more={5: 0.4, 6: 0.4})

step("A machine comes",
     "Two terminals side by side, and the big picture below. Left, with the title “stand-in”: python3 cloud.py and its lines (notes: “first machine”), one after the other. Right: typed: python3 crowd.py 12, and its lines (notes: “without a reserve”). At “sees” the wheel of the stand-in lights up, and four pale containers stand below. At “switches” worker3 gets its color, still with a small ring; at “ready” the ring is green, and the four containers go in. The line with the seconds of the last copy gets a red mark.",
     "He takes the four copies back, and starts the stand-in in one window.",
     "In the other window, a small script plays the crowd. It orders twelve copies and shows the time.",
     "Eight are ready, and four have no place. The stand-in sees them, and orders one machine.",
     "Then nothing happens for one minute. This is the time that a real computer needs, only shorter.",
     "Worker three is switched on, and it reports to the control plane: I am ready.",
     "The scheduler sees four free places, and the four copies start there.",
     "It works, and nobody did it by hand. But the crowd waited @W1V@ seconds.",
     more={4: 0.6, 7: 0.4})

step("Where do the minutes go?",
     "One long bar of time, for a real cloud. The pieces come one by one, each at its word: “see the waiting copy: up to 10 s” (very short), “start the machine: 3 to 4 minutes” (very long, sand), “load the app: seconds”, “start the app: 2 s”. In the long piece four small words come: “find a free computer”, “start Linux”, “join the cluster”, “start the helpers”. A small note “Google Cloud, from the documentation of the Cluster Autoscaler”. At the last sentence the long piece gets the blue mark.",
     "In a real cloud, where do the minutes go? Cut the time into pieces.",
     "The autoscaler sees after ten seconds at most that a copy waits. This is not the problem.",
     "Then the cloud finds a free computer. Linux starts there, and the machine joins the cluster.",
     "For Google's cloud, the documentation of the autoscaler says: three to four minutes.",
     "Then the new machine loads the app, because it has nothing yet, and the app starts.",
     "So the longest piece is the machine. Other clouds have other times, so measure your own.",
     more={4: 0.5})

step("A small app helps a little",
     "Two rows, one below the other, each with a machine and the way of a packed app into it. At “two thousand” a large box “2,000 megabytes”, and the line “2000 : 100 = 20 seconds”. At “one hundred fifty” a small box “150 megabytes”, and “1.5 seconds”, green. Note: “Example: 100 megabytes in each second”. At “eighteen” the bar of the step before comes back below: only its short piece gets shorter, the long one stays. At the last sentence a question mark over the long piece.",
     "Can Sam make a piece shorter? The app goes to the machine as an image, its packed files.",
     "Say the image has two thousand megabytes, and the network brings one hundred in each second.",
     "Then the load takes twenty seconds. With one hundred fifty megabytes, it takes less than two.",
     "So a small image saves about eighteen seconds every time, and this is good.",
     "But the machine itself still needs its minutes, and Sam cannot make a computer start faster.",
     "What else can he do? The machine must be there before the crowd comes.",
     more={3: 0.4, 5: 0.4})

step("Why not one empty machine?",
     "The big picture: worker and worker2 full, worker3 on and empty, green lights. At “four copies” a “what if”: four copies go in at once, green; then they are taken back. At “nobody needs” the stand-in with its wheel looks at worker3, and worker3 goes dark again. At “too well” the two signs “no copy waits” and “machine empty” stand beside the wheel. At the last sentence an outline of a Pod with a question mark comes into one place of worker3.",
     "The first idea is easy. Let one empty machine run all the time, like the bus near the stop.",
     "Then four new copies find four free places, and they start at once.",
     "But look at the node autoscaler. It sees a machine that nobody needs, and it takes it away.",
     "It does its work too well. It knows only Pods: the ones that wait, and the ones that run.",
     "So a free place must look like work. Something must sit there and keep it.",
     more={3: 0.6})

step("A Pod that only keeps a place",
     "One place of a machine, large, with the frame “250”. At “program” a small sand-colored Pod with the name “pause” goes in; its wheel stands still. At “asks” its paper says 250, the same as the paper of a copy of the shop beside it. At “uses” the bar “used now” stays at zero. At “placeholder” the name in blue. At “four” three more come, and worker3 is full: “reserved 1000”, “used 0”. The scheduler and the wheel of the stand-in look at the machine, and both say “full”.",
     "Sam starts a Pod with a program that does nothing. Its name is pause.",
     "It sleeps, so it uses almost no processor and almost no memory.",
     "But it asks for two hundred fifty parts, as a copy of the shop does. So it takes one place.",
     "Why the same? When it leaves, one copy of the shop must fit into the hole.",
     "Such a Pod is a placeholder. Four of them keep one machine for the next crowd.",
     "Now the machine is full on paper, so the autoscaler leaves it alone.",
     "But a placeholder that stays is no help. When the shop needs the place, it must go.",
     more={3: 0.4, 7: 0.4})

step("Who must leave?",
     "One single place, and two Pods before it: the shop, blue, and a placeholder, sand. At “number” each one gets a round sign: 0 at the shop, -10 at the placeholder. Between them a scale of numbers from -10 to 0. At “larger” the shop goes in. Then the other order: the placeholder sits in the place, the shop comes; at “stops” the placeholder goes away, and the shop goes in, green. At “preemption” the name in blue. At the last sentence two Pods of the shop, 0 and 0: the second one waits, and nobody leaves.",
     "Take one place, and two Pods that want it: a copy of the shop, and a placeholder. Who gets it?",
     "Kubernetes cannot know what is important to you. So you give each Pod a number.",
     "This number is the priority, and the larger one wins. The shop names none, so it has zero.",
     "The placeholder gets minus ten, so it is weaker. Later, you see why it is ten.",
     "Now the placeholder sits there, and the shop comes and finds no free place.",
     "The scheduler stops the weaker Pod, and the shop gets its place. This is called preemption.",
     "Between equal numbers, nobody must leave. A second copy of the shop waits.",
     more={4: 0.3, 6: 0.5})

step("The reserve as two files",
     "The editor, first with priority.yaml, complete but without the last line (notes): kind: PriorityClass, name: placeholder, value: -10, globalDefault: false; the lines light up at their words. Then reserve.yaml, only these lines (notes): replicas: 4, priorityClassName: placeholder, terminationGracePeriodSeconds: 1, image: registry.k8s.io/pause:3.10, cpu: 250m. A line goes from the name “placeholder” in the first file to the same word in the second one. At “one second” a small clock beside the line with 1.",
     "Sam writes this into two files. The first one gives the number a name.",
     "Its kind is PriorityClass, the name is placeholder, and the value is minus ten.",
     "globalDefault: false means that only Pods with this name get the number.",
     "The second file is a Deployment, the plan of an app. It wants four copies of pause.",
     "The line priorityClassName says which number they have. Each one asks for one place.",
     "The grace period is the time to finish the work. Pause has no work, so one second is enough.",
     "So a place is free almost at once.",
     more={2: 0.3, 5: 0.3})

step("The reserve orders its own machine",
     "Terminal: kubectl apply -f priority.yaml, kubectl apply -f reserve.yaml with their answers, then kubectl get pods -l app=reserve with four lines Pending (notes: “reserve waits”). The big picture: worker and worker2 full, worker3 switched off again. Four sand Pods stand below. The stand-in, its terminal at the right (notes: “reserve”): the wheel turns, worker3 comes, the four sand Pods go in. At “no customer” a small clock with a calm evening. At the last sentence the four sand places light up: “free for the next crowd”.",
     "The crowd is gone, the shop has eight copies again, and worker three is switched off.",
     "Sam sends both files. Four placeholders start, and they find no place.",
     "So they wait as Pending, like the copies before. The stand-in sees them, and orders a machine.",
     "One minute later, worker three is there, and the four placeholders sit in it.",
     "This minute hurt no customer, because no crowd was there.",
     "Now the shop pays for three machines, and it uses two. The third one is the bus near the stop.",
     more={3: 0.3, 5: 0.4})

step("The same crowd again",
     "Two terminals as in step 13. Right: typed: python3 crowd.py 12, and its lines (notes: “with a reserve”). The big picture below: four copies of the shop come to worker3; at “stops” the four sand Pods go away, and the shop copies go in, first pale, then green. Below, two bars with the seconds of both tests, one above the other: the long one from step 13, red, and the short one, green.",
     "Now the test counts. Sam plays the same crowd: twelve copies.",
     "The scheduler finds no free place, but it finds four weaker Pods on worker three.",
     "It stops them, and four copies of the shop start in their places.",
     "After @W2V@ seconds, all twelve copies are ready. Without the reserve, it was @W1V@.",
     "The new copies wait only for their own start, and not for a computer.",
     "On a real cloud, the difference is larger: seconds in place of minutes.",
     more={1: 0.3, 4: 0.6})

step("The reserve fills itself again",
     "The big picture: worker, worker2 and worker3 with four shop copies each, all green. Four sand Pods stand below. Terminal: kubectl get pods -l app=reserve, four lines Pending. The stand-in at the right with its next lines (notes: “fourth machine”): worker4 comes, and the four sand Pods go in. At “customers” small dots go to the twelve copies and back, green, all the time.",
     "And the four placeholders? Their Deployment still wants four, so it makes four new ones.",
     "These find no place, and they wait as Pending. This is good: it is the signal for a new machine.",
     "The stand-in sees them, and orders one more machine.",
     "While worker four starts, the customers read their recipes on the twelve copies.",
     "One minute later, the reserve is full again, ready for the next crowd.",
     "So the wait is still there. But the placeholders wait now, and no person does.",
     more={2: 0.4, 6: 0.5})

step("One number switches the order off",
     "A scale of numbers, from -1000 at the left to 0 at the right, with a break line in it; at 0 the shop, at -10 a clear border line “the Cluster Autoscaler orders a machine only from here”. At “minus one thousand” a sand Pod goes to -1000, left of the border. The editor with the line value: -1000. Terminal: kubectl get pods -l app=reserve with four lines Pending (notes: “minus one thousand”), and the window of the stand-in stays without a new line. worker3 stays dark, red mark “no order”. At the last sentence the Pod goes back to -10, green.",
     "Why minus ten, and not less? An example in the Kubernetes documentation has minus one thousand.",
     "Sam tries it. The placeholders wait, and no machine comes. No error tells him the reason.",
     "The Cluster Autoscaler has a border at minus ten. It orders nothing for a Pod below this border.",
     "This helps with work that is not urgent, for example a report for next month.",
     "Such work can wait for a free place, and nobody pays for a new machine.",
     "But a reserve needs its machine. So it gets minus ten, exactly at the border.",
     "The stand-in follows this rule too. For a different autoscaler, look into its documentation.",
     more={2: 0.4, 6: 0.4})

step("How large is the reserve?",
     "A row of empty places. At “each minute” two new shop copies come per minute; four minutes on a line of time, 2, 4, 6, 8. At “eight” the sum “2 x 4 = 8 places”, and two machines with four sand places each: “2 machines”. At “too small” only four places: four copies stay outside, red. At “too large” ten machines of sand places and a bill, red. At “each month” the calendar.",
     "How many placeholders does the live shop need? Four were only for the small test.",
     "The reserve must last until the new machines are there. So Sam needs two numbers.",
     "The graphs show it: on a very busy evening, the shop needs two more copies each minute.",
     "A new machine needs four minutes. Two times four is eight copies, so eight places.",
     "Four fit on a machine. This makes two machines, the two in his highest number of twelve.",
     "With a smaller reserve, copies wait again. With a larger one, he pays for places that nobody uses.",
     more={4: 0.5})

step("The cook has a fixed time",
     "A calendar with four Fridays, each with a small radio at 20:00. At “twenty at one moment” twenty copies come at once and eight sand places: 12 stay outside, red. At “half past seven” a line of time: 19:30 “order 40 copies”, then “machines come”, about 19:35 “40 copies ready”, green, 20:00 “the cook speaks”. At “thirty minutes” the part between 19:35 and 20:00 gets the name “time for repairs”. At the last sentence 21:00 “back to 20”.",
     "Do eight places help when the cook speaks? No. His crowd needs twenty copies at one moment.",
     "But he speaks every Friday at eight, and the shop knows this now.",
     "So Sam does not wait. At half past seven, he sets the lowest number of copies to forty.",
     "The new copies wait for a few minutes, and nobody sees it. At eight, all forty are ready.",
     "Why so early? If a machine does not come, Sam still has time to repair it.",
     "So the reserve is for the crowd that nobody knows. For a known hour, order before it.",
     more={1: 0.4, 4: 0.3})

step("What does an empty machine cost?",
     "One machine with no copy and a meter as in a taxi. At “twelve cents” the meter shows 0.12 dollars after one hour. The sum grows line by line: “0.12 x 24 hours = 2.88 dollars a day”, “x 30 days = about 86 dollars a month”. At “night” the evening with seven machines and the night with three: four empty ones, sand. At “eight hours” the line “4 machines x 8 hours x 0.12 = 3.84 dollars a night”, then “about 115 dollars a month”, red. Small note “Price of one large cloud in Frankfurt, December 2026, 2 processors”.",
     "More machines are good at eight in the evening. But what about the night?",
     "A rented machine costs money for every hour, even when it does nothing. Calculate it.",
     "In one large cloud, a small machine costs about twelve cents an hour.",
     "Times twenty-four hours and thirty days, this is about eighty-six dollars a month.",
     "The evening needs seven machines, with the reserve. The night needs three, so four are too many.",
     "Four machines, eight hours, twelve cents: almost four dollars a night, and 115 dollars a month.",
     "For ten such apps, this is real money. So machines must also go.",
     more={4: 0.4, 6: 0.4})

step("When may a machine go?",
     "Three machines with places: the first has 4 of 4 taken, the second 3 of 4, the third 1 of 4. At “one free place” the free place of the second one gets a blue frame, and the copy of the third one gets a dashed line to it: fits, green. At “ten minutes” a clock from 0 to 10 beside the third machine; at “comes back” a crowd at minute 5, and the clock goes back to 0. Two short rows at the end: “shorter: you wait for a machine again” and “longer: you pay for nothing”.",
     "The crowd goes, and the autoscaler takes copies away. But the rest stands on all machines.",
     "So a machine is often half empty, and not empty. The node autoscaler must calculate again.",
     "This machine has only one copy. And one of the other machines has one free place.",
     "One copy, one place: it fits. So the first machine is not needed.",
     "The Cluster Autoscaler does not act at once. It waits until this is true for ten minutes.",
     "Why wait? If the crowd comes back after five minutes, the shop needs the machine again.",
     "And why not one hour? Because every minute with no need costs money.",
     more={4: 0.4, 5: 0.3})

step("The empty machine goes",
     "The big picture with four machines on: worker, worker2 and worker3 with four shop copies each, worker4 with the four sand Pods. At “newest” the counter of the shop goes from 12 to 8, and the four copies on worker3 go dark; it is empty. The stand-in at the right with its lines (notes: “evening”). At “one minute” a ring beside worker3 fills, with the note “real: 10 minutes”. At “switches it off” worker3 goes dark, and the counter “machines” goes from 4 to 3, green. At “exactly” the line “8 + 4 = 12 places = 3 machines”. Then the night: a dark sky at the edge. Terminal: kubectl scale deployment/reserve --replicas=0; the sand Pods go, and worker4 goes dark (notes: “no reserve”): 2.",
     "Back to the test cluster. The crowd goes home, and the shop goes from twelve copies to eight.",
     "Kubernetes takes the newest copies away first. They all stand on worker three, so it is empty now.",
     "The stand-in waits for one minute. Nobody needs the machine, so it switches it off.",
     "Eight copies and four placeholders are left: twelve places, exactly three machines.",
     "Then it is night. No crowd comes at this time, so Sam also sets the reserve to zero.",
     "One minute later, worker four goes too. Now two machines are left, for eight copies.",
     more={3: 0.4, 4: 0.3, 6: 0.4})

step("The rule that keeps the machine",
     "The big picture at night. The shop goes from 8 to 4 copies: @NW@ on worker, @NW2@ on worker2 (notes: “night”). The sum “4 copies = 4 places = 1 machine”, but two machines are on. The stand-in with its line (notes: “night”), red mark at “lets nobody leave”. The editor with budget-eight.yaml, only the line minAvailable: 8, and the calculation, large: “ready 4 - must stay 8: nobody may leave”, red. Then the editor with budget-one-away.yaml, the line maxUnavailable: 1, green; terminal: kubectl apply -f budget-one-away.yaml. At “asks” a rope comes in front of worker2; its copy goes dark, and a new one starts on worker; worker2 goes dark: 1.",
     "Deep in the night, four copies are enough: @NW@ on worker, and @NW2@ on worker two.",
     "One machine has room for all four. But both stay on, and the stand-in says why.",
     "It wants to empty worker two, but a budget lets nobody leave.",
     "The disruption budget is the rule that says how many copies must stay ready.",
     "Somebody wrote eight, because eight copies run in the evening. At night, only four run.",
     "Four are ready, and eight must stay. So no copy may leave, and the machine stays on.",
     "Sam writes the rule differently: at most one copy may be away. This fits every number of copies.",
     "Now the stand-in closes worker two, and asks its copy to leave, as before an update.",
     "It stops, and a new one starts on worker. Then worker two is empty, and it goes.",
     more={3: 0.3, 6: 0.5, 9: 0.4})

step("When is it enough?",
     "Two lines of load over one week. At “same” the first one, almost flat, and under it five machines, always the same, green. At “two more” two machines beside them with the sign “one can break, one is for growth”. At “jumps” the second line with high tops, and machines that come and go under it. At “own hardware” racks in a cellar with no cloud. At the last sentence a card: “difference per month” against “work to look after it”.",
     "Do you always need machines that come and go? No. Look at the load of one week first.",
     "Is it almost the same every day? Then a fixed number of machines is simpler, and nothing can wait.",
     "Take two more than you need: one for a machine that breaks, and one for slow growth.",
     "Are the computers your own, in a cellar? They cost about the same, on or off, so let them run.",
     "Does the load jump, and do you rent? Then let the machines come and go.",
     "And calculate: if you save thirty dollars a month, the work with the rules costs more.",
     more={2: 0.4, 5: 0.4})

step("Dos and don’ts",
     "Two columns, green “Do” and red “Do not”, each line comes at its sentence. Do: a true request for each app; a highest number of machines; an alarm when a copy waits for five minutes. Do not: a reserve with a number below the border; a budget with a fixed number when the copies change; an app with no request.",
     "Do give each app a true request. The scheduler and the autoscaler see nothing else.",
     "Do set a highest number of machines, because a mistake in one file can order hundreds.",
     "Do set an alarm for a copy that is Pending for five minutes. A new machine needs only four.",
     "Do not run an app with no request. It counts as zero, so it even goes onto a full machine.",
     "Do not write a fixed number into a budget when the number of copies changes.",
     "Do not trust a reserve before you play a crowd one time.",
     more={3: 0.3, 6: 0.3})

step("Eight o'clock again, and your turn",
     "The large phone of step 1, the clock 20:00: the page “Tonight: tomato tart” is there at once, green. The car park of step 1 behind it, green: the twenty cars drive in, and some places stay free. Then the big picture as a small map: “known hour: order before”, “unknown crowd: reserve”, “night: empty machines go”. At the last two sentences the terminal: kubectl get pods -A, and the word Pending in a sieve.",
     "It is Friday, eight o'clock, and the cook speaks again. Sarah opens the app.",
     "Forty copies are ready, because Sam ordered them at half past seven. The recipe is there at once.",
     "If a crowd comes that nobody knows, the placeholders give it their places in seconds.",
     "And after midnight, the empty machines go, because no rule holds them.",
     "Your turn: run kubectl get pods -A, where -A means all parts of your cluster.",
     "Look for the word Pending. Then ask: does this copy wait for a machine that never comes?",
     more={2: 0.4, 4: 0.4})

STORY = {
    "slug": "d82-concept", "lesson": "d82", "title": "Machines that come and go",
    "claim": "More copies need more machines, and a machine needs minutes, so keep a little free space ready.",
    "idea": "Sarah cannot open a recipe for four minutes, because twenty new copies of the bookshop app find no place on the full machines. A bus company shows the way one time, in steps 3 and 4: a new bus needs its time, so one empty bus waits near the stop. After that, the story is only the work of Sam on a small test cluster: count the places, let a machine come, keep a reserve with placeholders, play the same crowd again, and find the rule that keeps a machine on at night.",
    "map": [["A machine of the cluster (node)", "A bus"], ["A copy of the app (Pod)", "A passenger who needs a seat"], ["The request of a copy: one place", "A seat"],
            ["The node autoscaler", "The office that sends a bus when people wait"], ["The reserve", "An empty bus that waits near the stop"], ["The cloud", "The depot"]],
    "limits": [
        "A person can stand in a bus. A Pod never gets a place on a machine that has too few free parts. Step 4 says this.",
        "kind has no cloud and no node autoscaler. The script cloud.py plays both: it starts and stops containers that are the machines. It follows the rules of the Cluster Autoscaler, but it waits 60 seconds for a machine and 60 seconds before one goes. Steps 11, 13 and 28 say this.",
        "Bookshop, its crowd, its copies and the four minutes are examples. The documentation of the Cluster Autoscaler says three to four minutes for a machine on Google Cloud, and about five minutes for the complete way. Other clouds have other times.",
        "The test is a small copy of the live shop: eight and twelve copies in place of twenty and forty. A test machine has one processor for its copies. A live machine has two processors, and there a copy asks for more. Four places on a machine are true for both.",
        "The film counts only the processor. A copy also asks for memory, and a machine is full when one of the two is gone. The page says this.",
        "The price is the list price of one cloud (m7i.large, Frankfurt, 28 December 2026: 0.12075 dollars an hour), with no disk, no traffic and no discount. The image of 2,000 megabytes and the 100 megabytes a second are examples.",
        "Each terminal line comes from a real run (redo/brief/runs/d82). The seconds change a little from run to run."],
    "poster": "1.96",
    "fine": ["pending"],
    "say": {"kubectl": "cube control", "CPU": "C P U", "kind": "kind", "-A": "minus capital A", "--field-selector": "minus minus field selector", "globalDefault: false": "global default false", "priorityClassName": "priority class name", "PriorityClass": "priority class", "115": "one hundred fifteen"},
    "view": {"open": [1], "analogy": [3, 4], "back": [9, 16, 20], "job": [5, 29], "where": [2, 12, 20, 29], "when": [30], "dos": [31],
             "hard": {"a machine is full and has nothing to do": [5, 7], "more copies are not more machines": [8], "a placeholder keeps a place": [16, 17], "who must leave": [18, 19], "why minus ten": [23], "when a machine may go": [27, 29]}},
    "steps": S}
COMMANDS = r"""docker stats --no-stream recipes-worker

kubectl get nodes

kubectl scale deployment/bookshop --replicas=12

kubectl get pods --field-selector status.phase=Pending

kubectl describe pod @PODNAME@

python3 cloud.py

python3 crowd.py 12

kubectl apply -f priority.yaml

kubectl apply -f reserve.yaml

kubectl get pods -l app=reserve

kubectl scale deployment/reserve --replicas=0

kubectl apply -f budget-one-away.yaml

kubectl get pods -A
"""
if __name__ == "__main__":
    try: from d82_values import VOICE
    except Exception as e: print("no values yet:", e); VOICE = {"IDLEV": "three", "W1V": "seventy-five", "W2V": "four", "PODNAME": "bookshop-x", "NW": "two", "NW2": "two"}
    t, c = json.dumps(STORY, ensure_ascii=False, indent=1), COMMANDS
    for k, v in VOICE.items(): t, c = t.replace(f"@{k}@", v), c.replace(f"@{k}@", v)
    F.mkdir(parents=True, exist_ok=True); (F / "story.json").write_text(t + "\n"); (F / "commands.txt").write_text(c)
    print(len(S), "steps,", sum(len(l.split()) for s in S for l in s["lines"]), "words", "NUMBERS MISSING" if re.search(r"@[A-Z0-9]+@", t + c) else "")
    for i, s in enumerate(S, 1):
        for l in s["lines"]:
            if len(l) > 98 or max(len(x.split()) for x in re.split(r"[.?:] ", l)) > 20: print(i, len(l), len(l.split()), l)
