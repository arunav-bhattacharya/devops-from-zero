"""The film of lesson d67, "Golden paths and the cost of each team": writes videos/story/d67/story.json and commands.txt.
The outputs that the pictures name are measured: redo/brief/runs/d67 (template.log, cluster.log)."""
import json, pathlib
TOP = pathlib.Path(__file__).resolve().parents[3]; F = TOP / "videos/story/d67"
STEPS = []


def step(title, picture, *lines, more=None, **k):
    STEPS.append({"title": title, "picture": picture, **k, "lines": list(lines), **({"more": more} if more else {})})


step("A bill with no names",
     "Picture cu12-bank: Henry on a bench at the river, with his phone. Large phone: the page of the cloud bill, one number, $31,000. Panel: a long restaurant bill, straight from the front, many rows with an amount and an empty line where a name belongs. One large row in the middle: 9,000, with no words. At the end one sum: 31,000. Red: the empty name lines. Sign green \"Costs have a name\" at sentence 2, sign red \"Nobody knows\" at sentence 3. The large row gets its words \"test system\" only in sentence 4. At the title: the same bill, each row has the name of a team in green, the row test system has a line through it.",
     "Thirty-one thousand dollars: Henry, the head of finance, reads the cloud bill of this month.",
     "It is one large number with no names. So he asks the twelve teams of his company who spends it.",
     "Each team makes a list of what it uses. But nine thousand dollars are missing from the lists.",
     "After nine days, they find it: a test system for a project that ended in spring.",
     "The bill was correct, and a forgotten system makes no error. It had no name on it.",
     "So nobody missed it, and nobody switched it off.",
     "A golden path helps: a ready start for each new service, with its checks and its team name.",
     "In this video, you see how to make one, and how each team sees its own cost.",
     open={"problem": "A cloud bill has no names, so nobody sees that nine thousand dollars belong to a test system that nobody needs.", "topic": "A golden path", "promise": "You see how to make a ready start for new services, and how each team sees its own cost."})

step("Why does a forgotten computer cost money?",
     "Sentence 1: a building with many computers (the cloud, name of the picture: a cloud company), and one computer gets a sign \"rented\". Sentence 2: a clock beside this computer, each hour adds a coin of 10 cents. Sentence 3: small sum in steps: 24 hours x 10 cents = 2.40 dollars; 30 days = 72 dollars, with the note Example price. Sentence 4: the same computer sleeps (screen dark, a z), and the coins still come, red. Sentence 5: one switch off: the coins stop, green. Sentence 6: many coins fall into one large number, and the names of the computers fade.",
     "Start with the bill. A cloud company has many computers, and you rent some of them.",
     "Say that one computer costs ten cents for one hour.",
     "This is two dollars and forty cents for a day, and seventy-two dollars for thirty days.",
     "The meter does not ask if somebody uses the computer. A computer that waits costs the same.",
     "The cost ends only when a person, or a program, switches the computer off.",
     "And the bill adds all of them up. It knows each computer, but it does not know who needs it.",
     more={"2": 0.4, "3": 0.8, "4": 0.6, "5": 0.4})

step("Olivia asks: whose is this?",
     "Olivia at her desk with a laptop. Sentence 1: the sign of Cargobird (a parcel with a wing) and her name. Sentence 2: three servers with a frame around them, name: cluster. Sentence 3: the small practice cluster on her laptop with six apps as boxes. Sentence 4, the terminal, folder cargobird: typed: kubectl get pods -n cargo -L team. Sentence 5: -n cargo is marked, with the word namespace. Sentence 6: -L team is marked. Sentence 7: the table of the log, first run (seven Pods); the two Pods of parcel-track are marked at \"copies\", then the column TEAM, three names are green. Sentence 8: the four empty fields are red.",
     "Henry works at Cargobird, a parcel company. Olivia is an engineer there.",
     "The apps of all teams run in one cluster: a group of servers that Kubernetes manages as one.",
     "Olivia starts with a small practice cluster on her laptop. It has six of the apps.",
     "She asks for the Pods. A Pod is one copy of an app that runs in the cluster.",
     "The small n names the namespace: the folder in the cluster where these apps are.",
     "The option with the big L adds one more column: the name of the team.",
     "Seven Pods come back, because parcel-track runs two copies. Three of them have a team.",
     "The other four have an empty field. They run and they cost money, but whose are they?",
     more={"4": 0.7, "7": 0.6})

step("Twelve teams, each one alone",
     "Twelve small desks in a grid, each with its own project. Sentence 3: beside one desk a list with four empty boxes: image, checks, cluster files, team name; each gets its short words at its sentence. Sentence 5: the same list at all twelve desks. Sentence 6: two desks large: one with a tick at checks and an empty team name, one the other way round. Sentence 7: a sheet \"Rule: write your team name\" falls on each desk, and most desks stay as they are.",
     "How does this happen? Nobody does it on purpose.",
     "Twelve teams work at Cargobird. Each one writes services: programs that do one job for others.",
     "Each service needs the same four things. First an image, the packed file with the program.",
     "Then checks that find faults, files that tell the cluster what to run, and the name of its team.",
     "Each team makes these four things alone. So the company does the same job twelve times.",
     "One team has good checks and no name. Another team has a name and no checks.",
     "Olivia can write a rule for all. But a rule is more work, and tired people forget it.",
     more={"3": 0.5, "4": 0.7, "5": 0.5})

step("The box with no name",
     "A soft 3D kitchen at work, with an open fridge. Sentence 2: a box with the name Tom, and Tom takes it. Sentence 3 and 4: a box with no name stays, the light in the window changes from day to night some times. Sentence 5: a pile of empty boxes beside the fridge, each with a line for a name. Sentence 7: a sheet on the door: \"No name: 3 boxes\".",
     "Think of the fridge at work that everybody fills.",
     "A box with a name has an owner. In the evening, Tom takes his box home.",
     "A box with no name stays there. Each person thinks that it belongs to somebody else.",
     "So it stands in the fridge for months.",
     "Then somebody puts empty boxes beside the fridge. Each one has a field for a name.",
     "Now a name is almost no work, because the box already asks for it.",
     "And on Friday, a short list hangs on the door: these boxes have no name.",
     beat="MAP", shows="Fridge at work")

step("The fridge and the bill",
     "The same fridge at the left. At the right, one card after the other, each at its sentence: the cloud bill, the name of the team on an app, the forgotten test system, the ready start for a new service, the report of the cluster. A line goes from each card to its thing in the fridge. Sentence 5 and 6: the old box beside a server with a counter of dollars that goes up each hour (red).",
     "The fridge is the cloud bill that all teams fill.",
     "The name on the box is the name of a team on an app.",
     "The box with no name is the forgotten test system.",
     "The ready boxes are a ready start for a new service, and the list on the door is a report.",
     "One thing is different. An old box costs nothing more.",
     "A computer with no owner costs money each hour, until somebody switches it off.",
     beat="SHOW", shows="Fridge at work")

step("Who makes the ready boxes?",
     "Sentence 1: the four things of step 4 with an empty chair behind them. Sentence 2 and 3: at the left a team writes a letter to a support team, the letter waits in a pile, a clock turns three days. Sentence 4: one change: at the right a table with ready tools; a team takes one by itself, no pile. Sentence 5: Olivia and two colleagues behind the table, name: platform team. Sentence 6: Olivia sits with two people of a team and writes down what they say. Sentence 7: a tool on the table that nobody takes, grey.",
     "Twelve teams need the same four things. So who makes them one time for all?",
     "One way is a support team. You write to it: please prepare a new service for me.",
     "But then you wait, maybe three days, because eleven other teams write to it too.",
     "So Cargobird does it in another way. A small team makes ready tools, and you use them alone.",
     "Such a team is called a platform team. Its customers are the other teams. Olivia works in it.",
     "It does not do your job. It makes your job shorter.",
     "The danger: it builds tools that nobody needs. So Olivia first asks the teams what takes long.",
     more={"3": 0.5, "4": 0.5, "5": 0.7})

step("The easy way must be the good way",
     "A flat map. At the left \"new service\", at the right \"runs in the cluster\". Sentence 2: a grey line with many turns between them, with holes: no check, no team name. Sentence 3 and 4: one straight golden line with four stations: image, checks, cluster files, team name; the name golden path comes at its word. Sentence 6: one small side way leaves the line, blue. Sentence 7: many side ways at one place, a mark there.",
     "The teams tell Olivia what they do again and again: they start a new service.",
     "Today, a team copies an old project, and it copies the holes too: no check, no team name.",
     "So Olivia makes one ready way for this job, and all four things are there from the start.",
     "Such a way is called a golden path: a ready and tested way to do a common job.",
     "Why does it help more than a rule? Because now the quick way is also the good way.",
     "A path is an offer. A team can leave it for a good reason.",
     "But when many teams leave it at the same place, the path is wrong, and Olivia repairs it.",
     more={"2": 0.4, "4": 0.8, "5": 0.5})

step("One good service to copy",
     "Sentence 1: an empty folder and a question mark. Sentence 2: the old service parcel-track runs, and its files go into a folder service-template (the tree of the notes). Sentence 3: app.py, test_app.py and Dockerfile are marked. Sentence 4: check.sh is marked. Sentence 5: the folder chart/ is marked. Sentence 6: two copies come out of the folder, each with all files. Sentence 7: beside it the real words of the GitHub setting: Template repository, with a tick.",
     "Where does the path begin? A new service needs its first files.",
     "Olivia does not invent them. She takes a good service that runs already: parcel-track.",
     "It has a small web server with a test, and a Dockerfile, the list of steps for the image.",
     "It has one script, check.sh. One command, and all checks run.",
     "And it has a Helm chart: the files for the cluster, with fields that you can fill.",
     "She puts all this into one project that each new service copies. It is called a template.",
     "Its home is GitHub, the site for shared code. One setting there says: this is a template.",
     more={"3": 0.4, "5": 0.5, "6": 0.7})

step("An empty field that nobody can forget",
     "The editor with chart/parcel-track/values.yaml of the notes. Sentence 1: the line team: tracking is marked red. Sentence 2: a copy with a service of another team, still with the word tracking, red. Sentence 3: the word changes to my-team, blue. Sentence 4: a small label comes out of the line and goes onto a Pod. Sentence 5 and 6: check.sh as a magnifying glass over the files: it stops at my-team, red line FAIL team name. Sentence 7: the two words side by side: tracking = looks right, and is wrong; my-team = is seen at once.",
     "One line of this service is dangerous for a copy: team, and then the word tracking.",
     "A new team copies the line, forgets to change it, and tracking gets the cost of a stranger.",
     "So Olivia changes the word to my-team. No team has this name.",
     "The chart puts this word on each Pod of the service. We come back to this soon.",
     "Then she adds one more check to the script: is the word my-team still in the files?",
     "If it is there, the check fails.",
     "So a wrong name is not quiet any more. The first run of the checks shows it.",
     more={"2": 0.5, "3": 0.5, "6": 0.5})

step("A new team takes the path",
     "Sentence 2: a card: service parcel-print, team print, with a picture of a printed sticker on a parcel. Sentence 3, the terminal, folder ~: typed: gh repo create cargobird/parcel-print \\ --template cargobird/service-template \\ --private --clone (no output, because it is not measured). Sentence 4: the files go from the template into a new repository parcel-print, with its history: one commit; then onto the laptop. Sentence 5, the prompt is now parcel-print: typed: ./check.sh, output of the notes: four PASS, one FAIL team name. Sentence 6: the two lines with my-team are marked.",
     "Now Olivia tests her path. She plays a team that needs a new service.",
     "The team is print. Its service, parcel-print, prints the sticker that you see on each parcel.",
     "The command gh talks to GitHub. It makes a new repository from the template.",
     "A repository is a folder with a history. This one is new, so its history has only one entry.",
     "In the new folder, she starts the checks. Four are good, and one fails: the team name.",
     "This is right. The check found the word my-team, and it shows the two files.",
     more={"3": 0.7, "4": 0.5, "5": 0.7})

step("One check finds a folder",
     "The terminal, folder parcel-print. Sentence 2: the perl command of the notes. Sentence 3: ./check.sh, four PASS, FAIL chart with its lines. Sentence 4: chart/parcel-print in the message is marked. Sentence 5: beside it the tree: chart/parcel-track, red, and in the files the new name, green. Sentence 6: mv chart/parcel-track chart/parcel-print, then ./check.sh with five PASS.",
     "The files still have two old words: parcel-track, the name of the first service, and my-team.",
     "The instructions of the template say: change both, in all files. One command does this.",
     "She starts the checks again. The team name is good now, but the check of the chart fails.",
     "It looks for a folder with the name parcel-print, and this folder is not there.",
     "Why? The command changed the words in the files. A folder has its name outside of the files.",
     "Olivia gives the folder its new name, and all five checks pass.",
     more={"2": 0.6, "3": 0.7, "5": 0.7})

step("She repairs the template too",
     "At the left her copy parcel-print, green. In the middle the template with the fault, red, and two later services behind it that get the same fault. Sentence 3: a new file start.sh comes into the template, and the template and the later services get green. Sentence 5 and 6: the terminal, folder parcel-photo: ./start.sh parcel-photo delivery with its line, then ./check.sh with five PASS.",
     "Her new service is good now. But the template still has the old instructions.",
     "So the next team meets the same fault, and the team after it too.",
     "Olivia repairs the template. She adds a script with the name start.sh to it.",
     "It needs two words, the service and the team, and it changes the files and the folder.",
     "She tests it with one more service: parcel-photo of the team delivery.",
     "One command, and all five checks pass.",
     "A copy does not follow its template. So the repair helps new services, and not the old ones.",
     more={"4": 0.4, "6": 0.7, "7": 0.5})

step("Fifty services, and one page",
     "Sentence 1: Nina from another team with a phone: an alarm names parcel-print. Sentence 2: many boxes with service names and a question mark for the owner. Sentence 3: a plain page with a table: service, owner (title \"Example\"; not a copy of a real screen), the name catalog comes at its word. Sentence 4: the sign of Backstage; a small file goes from each repository to the page. Sentence 5: the editor with catalog-info.yaml of parcel-print, the lines type, lifecycle, owner are marked. Sentence 6: the row parcel-print, print comes into the table. Sentence 7: an old row with the owner crossed out.",
     "Think of a later day: parcel-print does not answer. Whom does Nina from another team call?",
     "Three services are easy to remember. But soon Cargobird has fifty.",
     "So the company keeps one page with each service and its owner. This is called a catalog.",
     "A known tool for it is Backstage. It reads one small file from each repository.",
     "The file of parcel-print says: this is a service, customers use it, and print owns it.",
     "The template has this file already, so each new service brings its own row.",
     "The page is only as good as these files. When a team changes, somebody must change the file.",
     more={"3": 0.7, "5": 0.7})

step("The name goes into the cluster",
     "Sentence 1: the catalog page at the left, the cluster at the right, no line between them. Sentence 2: a Pod, large, with a small note on it, the word label; the key and the value are named. Sentence 3: team: print stands on the note. Sentence 4: the terminal, folder cargobird, two commands of the notes with short output: docker build, kind load. Sentence 5: helm install. Sentence 6: kubectl get pods -n cargo -L team; the two rows parcel-print with print are green. Sentence 7: the chart line team: print beside the two Pods, a line between them.",
     "The catalog knows the owner. But the bill comes from computers, and they do not read this page.",
     "So the name must stand on the Pod too. Kubernetes has labels for this: small notes on a thing.",
     "A label has two parts, a key and a value. Here they are: team, and print.",
     "Olivia builds the image of the new service and copies it into the practice cluster.",
     "Then Helm fills the chart and sends it to the cluster.",
     "She asks for the Pods again. The service has two Pods, and both say: print.",
     "She did not write a label by hand. It came with the template. We call it the team label.",
     more={"2": 0.4, "3": 0.8, "6": 0.7})

step("The right place for the label",
     "The editor with the start of the Deployment route-plan (as in the notes). Sentence 2: the lines labels: team: routes at the top are marked. Sentence 3: a bracket around the top part: \"the Deployment\". Sentence 4: a bracket around the lower part: \"makes each Pod\". Sentence 5: a Pod comes out of the lower part with no note, the empty place is red. Sentence 7: the line team: routes stands in the lower part, green, and the new Pod has its note.",
     "But one old app is strange. The team routes says: route-plan has our label.",
     "Olivia opens its file. It is true: the label stands at the top.",
     "The top belongs to the Deployment. This is the object that keeps the right number of Pods.",
     "The lower part of the file describes the Pod, and Kubernetes makes each Pod from it.",
     "There the label is missing. So the new Pod has no label, and no error comes.",
     "The cost comes from the Pods, because only they use a server.",
     "So the label must stand in the lower part, the part that makes the Pods.",
     more={"3": 0.5, "5": 0.7, "7": 0.5})

step("The cluster looks for the name",
     "Sentence 1: the six old apps, four with an empty place, and more boxes come behind them until the page is full. Sentence 2: Olivia with a pile of files. Sentence 3: the entrance of the cluster; an app goes in, and a check stands there. Sentence 4: the sign of Kyverno and its name, one Pod in the cluster. Sentence 5: the editor with team-label.yaml: the part resourceRules is marked. Sentence 6: the last line, expression, is marked, and in words beside it: the team is not empty.",
     "The template helps new services. But four old apps have no label, and more can come tomorrow.",
     "Olivia does not want to read each file, again and again. A program must do it.",
     "Each app comes into the cluster through one entrance. So this is the place for a check.",
     "The free tool Kyverno can stand there. It needs a rule from Olivia: a policy.",
     "The first part of the rule says what it looks at: all apps in this part of the cluster.",
     "The second part says what must be true: in the part that makes the Pods, team is not empty.",
     more={"3": 0.5, "4": 0.6, "6": 0.6})

step("First a report, then a no",
     "Sentence 1: the entrance, an app with no label stands before it. Sentence 2 and 3: a picture \"What if\", with these words on it: the check says no, and an urgent repair of address-check stops at the entrance, red; then it is taken back. Sentence 4: the editor: validationActions: [Audit] is marked blue. Sentence 5: the terminal: kubectl apply -f team-label.yaml, then kubectl get policyreports -n cargo. Sentence 6: the table of the notes: three rows PASS 1, four rows FAIL 1, the four are marked. Sentence 7: the sign of Kyverno at the entrance is off, red, and a repair stands there with no answer. Sentence 8: the editor: failurePolicy: Ignore is marked, and the repair goes in.",
     "What must the check do with an app that has no team? It can refuse it.",
     "But think of an old app with a fault. Its team sends an urgent repair.",
     "The check says no, because of a label. The repair waits outside, and the customers wait too.",
     "So Olivia writes the word Audit into the rule. It means: let it in, and write a report.",
     "She sends the policy. Kyverno also looks at the apps that run already.",
     "Soon the report is there. Three apps pass, and four fail.",
     "Kyverno is a program too, so it can stop. Then nobody answers at the entrance.",
     "Here the word Ignore helps: let each app in, because a missing name must not stop a repair.",
     more={"3": 0.6, "4": 0.7, "6": 0.8, "8": 0.6})

step("Four teams write their name",
     "Sentence 1: the list with the four names goes to all teams; four teams raise a hand, one for each app. Sentence 2: the editor of address-check with one new line, green: team: addresses. Sentence 3: an old Pod goes only when the new one with its note is ready. Sentence 4: the terminal: kubectl apply -f apps-named.yaml, then kubectl get policyreports -n cargo. Sentence 5: all rows PASS 1, FAIL 0. Sentence 6: in the file the word Audit becomes Deny. Sentence 7: a new app with no team stops at the entrance, green sign on the policy. Sentence 9: Kyverno is off, the same app goes in, red, and the report names it.",
     "Olivia sends the four names to all teams, and each app finds its owner.",
     "Each of these teams writes one line into the part that makes the Pods.",
     "This starts new Pods in place of the old ones. So the teams do it in a calm hour.",
     "The files go to the cluster, and Olivia asks for the report again.",
     "Seven apps pass, and none fails. Now each Pod has a team.",
     "Only now she changes one word in the rule: Audit becomes Deny.",
     "From now on, the cluster refuses an app with no team.",
     "An old app can still send its repairs, because it has a name now.",
     "One gap is left: when Kyverno stops, an app with no name comes in. So she keeps the report.",
     more={"2": 0.5, "5": 0.6, "7": 0.6})

step("What does one Pod cost?",
     "Sentence 1: one server, its price on it: 400 dollars, one month, note Example price. Sentence 2: the server opens as a bar with ten equal fields, the processors; each field gets 40 dollars. Sentence 3: a Pod comes and takes one half of a field; its request 0.5 stands on it. Sentence 4: the half field closes with a small lock for other Pods. Sentence 5: the app in the Pod sleeps, and the field stays closed. Sentence 6: 0.5 x 40 = 20 dollars. Sentence 7: a second, grey bar with the name memory comes under the first one, and the note: not in this sum.",
     "Now the money. The provider sends a price for a server, and not for a Pod.",
     "Say that a server costs four hundred dollars a month, and it has ten processors. One is forty.",
     "A Pod says how much of a processor it needs, for example one half. This is its request.",
     "Kubernetes keeps this half free for the Pod. No other Pod can reserve it.",
     "It stays reserved also when the app sleeps. So the reserved part is the part that costs.",
     "One half of forty is twenty. This Pod costs twenty dollars a month.",
     "A server has memory too. To keep the sum small, Olivia counts only the processors here.",
     more={"2": 0.8, "3": 0.6, "5": 0.6, "6": 0.7})

step("The sum of each team",
     "The terminal, folder cargobird. Sentence 1: the Pods as small cards, each with its team and its request; they slide into piles, one for each team. Sentence 3: typed: kubectl get pods -n cargo -o json \\ | jq -r -f cost.jq. Sentence 4: the table of the notes. Sentence 5: the row routes is marked. Sentence 6: the two Pods of print, 0.1 and 0.1, then the row print. Sentence 7: the last row, all.",
     "Now the label does its work. All Pods with the same team go onto one pile.",
     "Then Olivia adds up the requests in each pile, and multiplies the sum by forty.",
     "Kubectl reads the Pods, and jq, a small tool for such data, does the sums.",
     "Seven teams, and seven rows.",
     "Routes reserves one full processor, so it costs forty dollars.",
     "Print has two Pods, each with one tenth. This is zero point two, so eight dollars.",
     "All teams together reserve two point eight processors, for one hundred and twelve dollars.",
     more={"3": 0.8, "5": 0.4, "6": 0.7})

step("Each team sees its part",
     "The table of step 21 as bars, one for each team, sorted. Sentence 1: only Olivia sees it, the teams at their desks see nothing. Sentence 2: each team gets a sheet with its own row. Sentence 3: a person of the team routes looks at the row 40 with a question mark. Sentence 4: a small line chart of use far below the line of the request, note Example. Sentence 5: the name showback comes. Sentence 6: one purse in the middle stays closed: one budget.",
     "Olivia has the list now. But she cannot say if routes needs a full processor.",
     "Only the team routes knows its app. So each week, each team gets its own row.",
     "Routes sees forty dollars and asks: do we need all of this?",
     "The team compares its request with the real use. If the request is too high, it makes it lower.",
     "This is called showback: you show each team its own cost.",
     "No team pays from its own purse. The money stays in one budget, and only the view changes.",
     more={"3": 0.5, "5": 0.7})

step("Who pays for the empty part?",
     "The server of step 20 with ten fields and its price, 400 dollars. Sentence 2: 2.8 fields fill in the colours of the teams, 112 dollars. Sentence 3: @@SYS@@ fields fill in grey: Kubernetes and its tools. Sentence 4: the rest is empty with its dollars, @@IDLE@@. Sentence 5: the name idle cost comes. Sentence 6: a new copy comes and finds a place at once, green. Sentence 7: the name platform on the empty part.",
     "Now compare the sum with the price. The server costs four hundred dollars.",
     "The teams have one hundred and twelve of them. Where is the rest?",
     "@@SYSLINE@@",
     "Two hundred and forty-two dollars are left. Nobody reserved this part, but you pay for it.",
     "This is called idle cost: the price of the empty part.",
     "Some of it is good. When a crowd comes, a new copy finds a place at once.",
     "Too much of it is waste. The platform team picks the servers, so it owns this row.",
     more={"2": 0.5, "3": 0.5, "5": 0.6, "7": 0.5})

step("A name for all other machines",
     "The bill of Henry as one tall block. Sentence 1: it opens into cluster, databases, storage, test machines (no amounts). Sentence 2: the team labels stand only on the part cluster. Sentence 3: a small note comes onto a database: team = tracking; the name tag at its word. Sentence 4: the block test system, 9,000, with no tag, red. Sentence 5: one switch in the billing settings of AWS, name \"Cost allocation tags\", note: up to 24 hours. Sentence 6: one row for the team tracking with two parts: cluster and cloud.",
     "The cluster is only one part of the bill. Databases, storage and test machines are there too.",
     "These things are not in the cluster, so a label of Kubernetes does not reach them.",
     "The cloud has the same idea with another name. A note on a rented thing is called a tag.",
     "The forgotten test system was in this part of the bill, and it had no tag.",
     "On AWS, somebody must also switch on the tag for the bill. Then it can take a day to appear.",
     "Use the same team names in both places. Then one list shows the full cost of a team.",
     more={"3": 0.7, "5": 0.5})

step("And if nobody answers?",
     "Sentence 1: a machine with the note \"no team\" and a letter to all teams, no answer. Sentence 2: a red picture What if: the machine is deleted, and a yearly report of finance breaks. Sentence 3: a switch: off; the disk stays beside it, green. Sentence 4: the coins for the computer stop, small coins for the disk go on. Sentence 5: a calendar with one full month, a phone that does not ring. Sentence 6: the disk goes too, with a saved copy.",
     "What does Olivia do with a machine that has no name, when no team answers?",
     "She does not delete it. Maybe it does one job each month, and nobody thinks of it today.",
     "She switches it off, and keeps its disk. This step has a way back: switch it on again.",
     "The hours of the computer stop on the bill. The disk still costs a little.",
     "Then she waits for a full month. If somebody needs the machine, it gets a name.",
     "If nobody calls, she saves a copy of the data and deletes the machine.",
     more={"3": 0.6, "5": 0.5})

step("When is less enough?",
     "Three cases from top to bottom, each with its answer at the right at its sentence: one team, one cluster = a template and a label; some teams, one cluster = also the policy and the weekly list; many teams = also a platform team and a catalog. Sentence 5: an empty page of a catalog with nothing behind it, grey. Sentence 6: three small places: a repository, the file of a Deployment, a cloud bill.",
     "Do you need all of this? Count your teams.",
     "One team with one cluster? One template and one label are enough, because you all know each other.",
     "Some teams in one cluster? Then add the policy and the cost list, because nobody sees all apps.",
     "Many teams that do not know each other? Then a platform team and a catalog help.",
     "Do not start with the catalog. A page with no good template behind it saves nobody any work.",
     "You meet these things in a repository, in the file of a Deployment, and in a cloud bill.")

step("Dos and don’ts",
     "Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.",
     "Some rules help you with each golden path.",
     "Ask the teams first, because nobody takes a path to a place where nobody goes.",
     "Test the template after each change, because each fault in it goes into each new service.",
     "Show the cost each week, because a day shows too little, and after a month nobody remembers.",
     "Do not refuse on the first day. Report first, because old apps have no label yet.",
     "Do not write the label only at the top of the file, because the Pods do not get it.",
     "And do not use the list to blame people, because then they hide their costs.")

step("The bill again, and your turn",
     "Henry on his bench with the phone. Sentence 2: the restaurant bill of the opening, each row with the name of a team in green, twelve names. Sentence 3: the row test system 9,000 has a line through it, the sum is 22,000. Sentence 4: the small row print, parcel-print is marked. Sentence 5 and 6: the claim, large, in two lines. Sentence 7 and 8: the terminal: kubectl get pods -A -L team, and one empty field gets a name.",
     "Henry reads the next bill on his bench by the river.",
     "Now each row has the name of a team, and each team knows its part.",
     "The test system is off, so the bill is nine thousand dollars smaller.",
     "The small service parcel-print is in the list too, from its first day.",
     "A good template gives each new service its checks and its team name.",
     "So each cost has an owner.",
     "Now it is your turn. Show all your Pods, or all your cloud machines, with their owner.",
     "Then write a name on the first one that has none.",
     more={"5": 0.5, "6": 0.7})

SYS = {"@@SYS@@": "1.15", "@@SYSLINE@@": "Kubernetes itself and its tools reserve a bit more than one processor. This is forty-six.", "@@IDLE@@": "6.05 processors, 242 dollars"}
STORY = {
    "slug": "d67-concept", "lesson": "d67", "title": "Golden paths and the cost of each team",
    "claim": "A good template gives each new service its checks and its team name. So each cost has an owner.",
    "idea": "A parcel company gets a cloud bill with no names, and nine thousand dollars of it belong to a test system that nobody needs. A shared fridge at work shows the idea one time, in steps 5 and 6: a box with a name has an owner, and a box with no name stays for months. After that, the story is only the work of Olivia: she makes a template from a good service, starts the new service parcel-print with it, repairs the template, gives each old app the label of its team, calculates the cost of a Pod from the price of a server, and shows each team its part.",
    "map": [["The cloud bill", "The fridge that everybody fills"], ["The team label", "The name on the box"], ["The forgotten test system", "The box with no name"], ["The template, the start of the golden path", "The ready boxes beside the fridge, with a field for the name"], ["The policy that reports", "The list on Friday: these boxes have no name"]],
    "limits": ["An old box in the fridge costs nothing more. A system with no owner costs money each hour. Step 6 says it.",
               "Cargobird, Henry, the bill of 31,000 dollars, the 9,000 dollars, the twelve teams, the nine days and the fifty services are inventions. The prices are examples too: 10 cents for one hour of a computer, and 400 dollars for a server with ten processors in one month.",
               "The terminal lines come from real runs (redo/brief/runs/d67). The cluster is a practice cluster in kind on two Macs. The ten processors are from the Mac whose Docker has ten, and the lists of the teams are the same on both. The six old apps are stand-ins that only wait: their names and their requests are real for Kubernetes, but they do no work. The service parcel-print answers only with its name.",
               "The command gh repo create needs an account on GitHub, so it did not run. Its words come from the help text of gh, and what it copies comes from the documentation of GitHub. In the lab, cp -R does its job.",
               "The list counts only processors. A real cost tool also counts memory, storage and the real use. The page says it.",
               "Backstage did not run for this lesson. The page of the catalog is a drawing, and not a real screen. The switch for tags on AWS comes from the documentation. The machine of step 25 is an example with no run."],
    "poster": "1.96", "fine": ["nothing", "tracking"],
    "say": {"kubectl": "cube control", "Kubectl": "cube control", "jq": "J Q", "gh": "G H", "Kyverno": "kai-verno", "AWS": "A W S", "check.sh": "check dot S H", "start.sh": "start dot S H"},
    "view": {"open": [1], "analogy": [5, 6], "back": [6], "job": [3, 21], "where": [9, 15, 24, 26], "when": [26], "dos": [27],
             "hard": {"a computer that waits costs money": [2], "a template is a thing that needs repairs": [9, 10, 11, 12, 13], "the label must be on the Pod": [15, 16], "a policy can report and refuse nothing": [17, 18, 19], "a Pod costs what it reserves": [20, 21], "idle cost": [23]}},
    "steps": STEPS}

COMMANDS = r"""kubectl get pods -n cargo -L team

gh repo create cargobird/parcel-print \
    --template cargobird/service-template \
    --private --clone

./check.sh

perl -pi -e 's/parcel-track/parcel-print/g;' \
    -e 's/my-team/print/g' \
    $(grep -rl --exclude-dir=.git parcel-track .)

mv chart/parcel-track chart/parcel-print

./start.sh parcel-photo delivery

docker build -t parcel-print:1.0 parcel-print

kind load docker-image parcel-print:1.0 --name cargobird

helm install parcel-print \
    parcel-print/chart/parcel-print -n cargo

kubectl apply -f team-label.yaml

kubectl get policyreports -n cargo

kubectl apply -f apps-named.yaml

kubectl get pods -n cargo -o json \
    | jq -r -f cost.jq

kubectl get pods -A -L team
"""
if __name__ == "__main__":
    F.mkdir(exist_ok=True)
    t = json.dumps(STORY, indent=1, ensure_ascii=False)
    for a, b in SYS.items(): t = t.replace(a, b)
    (F / "story.json").write_text(t + "\n"); (F / "commands.txt").write_text(COMMANDS)
    print(len(STEPS), "steps,", sum(len(l.split()) for s in STEPS for l in s["lines"]), "words")
