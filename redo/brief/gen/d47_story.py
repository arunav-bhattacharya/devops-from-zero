"""The script of the film of d47, "GitOps with Argo CD". Run: python3 redo/brief/gen/d47_story.py      writes videos/story/d47/story.json
The outputs come from redo/brief/runs/d47/ (weekend.log, film.log, wait.log)."""
import json, pathlib
OUT = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d47/story.json"
S = []


def step(title, picture, lines, **more): S.append({"title": title, "picture": picture, **more, "lines": [l.strip() for l in lines.strip().split("\n")]})


step("The repair that went away", "Miriam in the waiting room of a medical practice, her phone in her hand (cu5-waiting). The large phone is the page of Clinic Booking: “Next visit”, a button “Book”. At “error” the line “Page error: no calendar”, red. Sign “Expected: Visit booked”, then “Wrong: Page error”. Behind the scene: a player piano, seen from the front, straight and large. Its paper roll has the title “files”, and its row of keys has the title “running system”. At “by hand” a hand holds one other key down, with the small word “Friday”. At “new version” the roll turns on, with the word “Monday”; the hand is gone, and this key jumps back to the old note, red. At the title the cure: the same roll with one new hole at this place, green, and the key stands right without a hand.", """
    Miriam sits at the clinic and wants to book her next visit. The page shows only an error.
    On Friday, the page had the same fault. An engineer repaired it by hand, in the running system.
    The page worked all weekend. But nobody wrote the repair into the files.
    On Monday, a colleague sends a new version from these files, and the old value comes back.
    The repair is lost. Nobody deleted it on purpose, and no tool showed an error.
    The answer is GitOps: Git holds what must run, and a program keeps the system equal to it.
    In this video, Argo CD follows Git, removes a manual change, and brings you back safely.""",
    open={"problem": "A repair by hand stood only in the running system. The next deploy from the files took it away.", "topic": "GitOps with Argo CD", "promise": "You let Argo CD follow Git, change something by hand, and go back safely."})
step("What does the page need?", "Grace at the left with her laptop. At the right the small system, one part after the other at its word: a phone, the booking page as two containers (two copies), and the calendar as one container of another team. A question goes from the page to the calendar, “a free time?”, and the answer comes back: “13 January, 09:30”. At sentence 3 a tag comes onto the page: CALENDAR_URL. Then the terminal: kubectl logs deployment/clinic, the two lines of the log. In the second line http://calendar-old gets a red mark. At the last sentence the way from the page ends at an empty place with the name calendar-old, and calendar-new stands beside it.", """
    Grace looks after this page. It runs in a cluster: a group of servers that Kubernetes manages.
    The page has one job: it asks another program, the calendar, for a free time.
    So the page must know the address of the calendar.
    This address is a setting: it comes from a ConfigMap, a list of names and values in the cluster.
    Grace reads the log of the page. It asks for the calendar at the address calendar-old.
    Nobody answers there. On Friday, the calendar moved to a new address: calendar-new.""")
step("Friday and Monday", "A line of time with three marks: Friday, weekend, Monday. Above the line the cluster, below it the files in Git. At “Leo” (glasses, grey hair) a hand changes the value in the cluster: calendar-old becomes calendar-new, green. Below the line, the file still has calendar-old, sand. At “weekend” the two different values stand one above the other. At “Monday” the full folder goes up into the cluster with the new version 1.3, and the value in the cluster becomes calendar-old, red. At the last sentence the file does not change on the full line: the same sheet at all three marks.", """
    Leo, her colleague, remembers. On Friday, he changed the address in the cluster by hand.
    The page worked again. He wanted to change the file in Git too, but it was late, and he forgot.
    So for two days, the cluster had the new address, and the file had the old one.
    On Monday, a colleague sent version one point three, with all files of the folder.
    The new copies started with the old address, and the page broke again.""")
step("What kubectl apply does", "Two sheets beside each other: at the left the file with two rows, version 1.3 and calendar-old; at the right the cluster with version 1.2 and calendar-new. At sentence 2 an arrow for each row, from the left to the right. At “version” 1.2 becomes 1.3, green. At “address” calendar-new becomes calendar-old, red. At sentence 4 the terminal: kubectl apply -f k8s/ with its three lines of answer. The word configured gets a blue mark. At the last sentence the question “Who changed it, and why?” stands beside the cluster, with no answer.", """
    Why did the new version take the repair away? Look at the command: kubectl apply.
    It takes each value in the files and writes it into the cluster.
    The version changes from one point two to one point three. This was the plan.
    The address changes too, from new to old. For the command, this is the same work.
    It answers: configured. It did what the files say, so it shows no error.
    The command cannot know that the value in the cluster was the better one.""")
step("Help the patients first", "The terminal, two commands one after the other: kubectl patch with CALENDAR_URL, then kubectl rollout restart. The answers: configmap/clinic-config patched, deployment.apps/clinic restarted. Then python book.py with Visit booked: 13 January, 09:30, green. At sentence 4 the two sheets of step 4 again: cluster calendar-new, file calendar-old, with a red sign “not equal” between them. At the last sentence a calendar page “next deploy” with a red question mark.", """
    The patients wait, so Grace does the same as Leo.
    She writes the new address into the cluster by hand, with kubectl patch.
    A copy of the page reads a setting only at its start. So she starts all copies again.
    The page books visits again.
    But now she has the state of Friday: the cluster is right, and the file is wrong.
    The next deploy takes this repair away too. Grace wants a way that keeps a repair.""")
step("One timetable, many stations", "Soft 3D: a small railway station with a clock and a sign for the next train. In a second room, the head office, one large timetable on a desk. At sentence 3 a person at the station moves the sign from 10:20 to 10:30, red. At “manager” the station manager walks past with a copy of the timetable, looks at the sign, and sets it back to 10:20, green. At the last sentence the head office writes 10:30 into the timetable, and the manager changes the sign to 10:30.", """
    Think of a railway. The head office has one timetable for all stations.
    At each station, a manager walks past the signs and compares them with this timetable.
    One day, somebody at the station moves a sign from twenty past ten to half past ten.
    The manager sees it on the next round, and sets the sign back.
    Must the train really leave later? Then the head office changes the timetable.
    The manager reads it, and changes the sign.""")
step("The railway and the software", "The station stays at the left, small. At the right flat, each pair at its word: the timetable and a folder in Git; the sign and the cluster; the manager and a program with a loop; the moved sign and a change by hand. At sentence 5 a second small scene: the timetable has a wrong time, 25:10, red, and the manager still writes it onto the sign.", """
    The timetable stands for the files in Git: they say what must run.
    The signs stand for the cluster: it shows what runs now.
    The manager stands for a program that compares the two again and again.
    And a moved sign is a change by hand.
    One thing is different. A manager can think, and stops at a wrong time in the timetable.
    The program does not judge. It also follows a wrong plan.""")
step("See the difference", "The terminal: kubectl diff -f k8s/, and only the two important lines of its answer: the line with - and calendar-new, the line with + and calendar-old. At sentence 3 the minus line gets the label “in the cluster now”, the plus line the label “after the next apply”. At sentence 4 the word DRIFT large above both lines, with its short form: files and cluster are different. At the last sentence a clock beside the terminal: one look on Monday, and nothing on the other days.", """
    First, Grace wants to see the difference between the files and the cluster.
    The command kubectl diff compares the two.
    It changes nothing. It only shows what the next apply will change.
    The minus is the value in the cluster now, and the plus is the value in the file.
    You know the name for such a difference from Terraform: drift.
    With this command, the colleague sees the fault before the deploy.
    But the command looks only when a person types it. On Friday evening, nobody did.""")
step("A program must look, not a person", "The big picture of the lesson begins: at the left a Git repository with the folder k8s, at the right the cluster. At sentence 2 a small machine with a loop stands between them, in the cluster: read, compare, repair. At “one rule” the rule in large words: “A change goes into Git, and nowhere else.” At sentence 4 a person walks with a value to the cluster, a red cross, and then to Git, a green tick. At the last sentence the name GitOps comes in large, and under it the line of the history: who, when, why.", """
    So a program must look, and not a person. Kubernetes already has such programs: the controllers.
    A controller compares a plan with the facts again and again. Here, the plan is a folder in Git.
    For this, the team needs one rule: a change goes into Git, and nowhere else.
    Then Git always says what runs, who changed it, when, and why.
    This way of work is called GitOps: you operate your system through Git.""")
step("Why does it stand in the cluster?", "Two pictures one after the other, with the same things. First “push”: at the left a CI machine outside of the cluster with a key in its hand; it sends the files in. At “key” the key gets a red mark. At “after” the machine goes away, and nobody looks. Then “pull”: the program stands in the cluster, no key outside; it gets the files from Git, green, and its loop goes on. At the last sentence both words stand under their pictures: push and pull.", """
    Where does this program stand? Look at the usual way first.
    A pipeline, a machine with fixed steps, stands outside and sends the files in.
    So the pipeline needs a key for your cluster, and a stolen key opens the cluster.
    And after the deploy, the pipeline ends. Nobody compares any more.
    A program in the cluster turns this around. It gets the files from Git by itself.
    No key leaves the cluster, and the program is there all day.
    The first way is called push, and the second one is called pull.""")
step("Three parts for this work", "The big picture: in the cluster the namespace argocd as a frame with three cards. At “repo server” the first card, with an arrow from Git: gets the files. At “controller” the second card, with the loop: compares and applies. At “server” the third card, with a small web page: shows the state. At the last sentence the four other helpers appear for a moment as small grey boxes with the word “helpers”.", """
    Argo CD is a free program that does this work for Kubernetes. It has three main parts.
    The repo server gets the files from Git. Repo is short for repository.
    The application controller compares them with the cluster, and applies what is different.
    The Argo CD server shows the result on a web page.
    They are normal Pods, thin boxes around containers, in a namespace: a folder for names.""")
step("Grace installs it for a test", "The terminal: kind create cluster --name clinic (only the last line of the answer), then kubectl create namespace argocd, then the install command in two or three lines with the address of the version v3.6.7. At sentence 4 the option --server-side gets a mark, and beside it a small picture: a normal apply puts a copy of the full file on the object as a note, and the note is too large for the frame, red; with --server-side there is no note, green. At the last sentence kubectl -n argocd get pods: seven lines, all Running.", """
    Grace tries it on her laptop first. The tool kind makes a small test cluster in Docker.
    The next command makes a namespace for the three parts, with the name argocd.
    Then she applies one long file of the project. Its version is fixed, so each install is the same.
    The option server-side is important. A normal apply writes a copy of each file onto its object.
    One part of Argo CD is too long for such a copy. With this option, no copy is necessary.
    After some minutes, seven Pods run.""")
step("The files go into Git", "The big picture, the left side: a laptop with the folder booking/k8s and its three files, one after the other at its word: configmap.yaml, deployment.yaml, service.yaml. At sentence 3 a small server with the sign of Git beside the cluster, with the clear label “practice Git server, in place of GitHub”. Then the terminal: git push -u origin main. The commit goes from the laptop to the server. At the last sentence the file configmap.yaml opens: CALENDAR_URL: http://calendar-old, red.", """
    Argo CD needs a repository that it can read. The repository of the clinic has the folder k8s.
    Three files are in it. The first one has the settings.
    The Deployment keeps two copies of the page, and the Service gives them one fixed name.
    At work, this repository is on GitHub. For the test, a small Git server on the laptop stands in.
    Grace pushes her first commit to this server.
    The old address is still in the file. She leaves it there, because she wants to see what happens.""")
step("From where, and to where?", "At sentence 1 Argo CD stands between many repositories and many namespaces, with question marks. Then the editor with application.yaml. Its lines come in blocks at their words: line 2 kind: Application; lines 8 to 11 source, with the label “from where”; lines 12 to 14 destination, with the label “to where”; lines 15 to 19 syncPolicy, with the label “alone or by hand”. In the big picture two arrows go in at the same time: from Git, and to the namespace clinic.", """
    Argo CD does not know yet which files belong in which place. Somebody must write this down.
    Kubernetes knows kinds of objects such as Deployment. Argo CD adds a new kind: Application.
    Grace writes one in a short file.
    The source says from where: this repository, the branch main, the folder k8s.
    The destination says to where: this cluster, the namespace clinic.
    And the sync policy says that Argo CD can apply a new commit by itself.
    Two more options stand there, and both are off. Grace looks at them later, one by one.""")
step("The first sync", "The terminal: typed: kubectl apply -n argocd -f application.yaml, answer application.argoproj.io/clinic created. In the big picture the way goes one time, slow: the repo server gets the files, the controller compares them with the empty namespace, and three objects appear one after the other: ConfigMap, Service, Deployment with its two Pods. At “sync” the word SYNC large. At the last sentence the laptop of Grace has no arrow to the namespace clinic, a green tick.", """
    She applies this one file, and then she does nothing more.
    Argo CD gets the folder from Git. The namespace is empty, so all three objects are missing.
    So it applies them, and two copies of the page start.
    This step has a name: sync. A sync makes the cluster equal to Git.
    Grace never applied the files of the page herself. Argo CD did it.""")
step("First question: is it equal?", "The terminal: kubectl -n argocd get application clinic, with the head line NAME, SYNC STATUS, HEALTH STATUS and the line clinic, Synced, Healthy. Only Synced has a mark; Healthy stays grey. Below, two sheets: Git and cluster, each one with the rows image, copies, address; an equals sign comes for each row, one after the other. At sentence 4 one row in the cluster changes to another value, and the word turns to OutOfSync, sand; then it goes back.", """
    What is the result? Grace asks for the state of the Application, and gets two words.
    The first word is Synced. It answers one question: is the cluster equal to Git?
    Argo CD compares each value in the files with the same value in the cluster.
    If one value is different, the word is OutOfSync.""")
step("Second question: does it run?", "The same line of the terminal, and now Healthy has the mark. Below, the plan “2 copies” and two places. At sentence 2 the two containers fill the places, each one with a green tick “ready”. At sentence 3 one place is empty: the word is Progressing, sand; then a red container stands there for a long time, and the word is Degraded, red. At the last sentence the two questions stand beside each other: “Equal to Git?” and “Do the copies run?”.", """
    The second word is Healthy. It answers another question: do the objects do their work?
    For a Deployment, this means that all copies have the newest version and are ready.
    While copies still start, the state is not Healthy yet. The word says that the work goes on.
    If they are not ready after a time limit, the word is Degraded: something failed.
    So remember two questions: is it equal, and does it run?""")
step("Two good words, one broken page", "At the left the line clinic Synced Healthy, both green. At the right the terminal: kubectl -n clinic exec deployment/clinic -- python book.py, answer Page error: no calendar, red. At sentence 2 the file in Git with calendar-old, and the same value in the cluster, with an equals sign: equal, and wrong. At sentence 3 the readiness check knocks at the page: “Do you answer?”, “Yes”; it does not go to the calendar. At the last sentence the station manager is not shown; only the words “equal is not right”.", """
    Now Grace books a visit as a test. The page shows the error of this morning!
    Is Synced wrong? No. Git has the old address, and the cluster has the old address. They are equal.
    Is Healthy wrong? No. The readiness check asks each copy only: do you answer?
    It never asks for the calendar.
    Argo CD does not know what a patient needs. It only follows the plan.
    So the plan itself must be right, and you still test the page.""")
step("Grace plays Friday again", "The terminal: typed: the kubectl patch command with CALENDAR_URL (in two lines), answer configmap/clinic-config patched. Then kubectl -n argocd get application clinic: OutOfSync, Healthy; the word OutOfSync gets the mark. Then argocd app diff clinic, only the two lines with the address. In the big picture the value in the cluster is calendar-new, and Git has calendar-old, with a sign “not equal”. At the last sentence python book.py: Visit booked: 13 January, 09:30.", """
    She does the work of Friday again. She writes the new address into the cluster by hand.
    Some seconds later, the state is OutOfSync, because Argo CD watches the cluster all the time.
    The command argocd app diff shows the one line that is different.
    Self-heal is off, so Argo CD only reports the change and does not touch it.
    Grace starts the copies again, and the page books a visit.
    So OutOfSync does not mean broken. It means: Git does not know this.""")
step("Does the change stay?", "A line of time. At the left the change by hand, calendar-new, green. Then a colleague makes another commit in Git: a small change in service.yaml, with nothing about the address. At “sync” the controller takes the full folder, all three files go into the cluster, and the address becomes calendar-old, red. At the last sentence two rows below each other: “kubectl apply on Monday” and “sync of Argo CD”, with the same result.", """
    Does this repair stay? Only until the next commit.
    A colleague changes one line in another file, and pushes it.
    Argo CD sees a new commit, and it syncs. A sync takes all files, not only the changed one.
    So the old address comes back, exactly as on Monday.
    Argo CD does not save a repair by hand. But this time, a word warned you before.""")
step("Can it set the value back alone?", "The editor with application.yaml: in line 18, false becomes true at “self-heal”: selfHeal: true. Then the big picture, large: a hand sets calendar-new in the cluster; the controller sees it, waits a short moment, and sets calendar-old, with a small stopwatch: 1 second. The hand does it a second time, and the value goes back again: 5 seconds. At sentence 5 two people pull at the same value: the hand and the controller. At the last sentence an arrow from the hand to Git.", """
    A warning helps only when somebody reads it. Can Argo CD set the value back by itself?
    Yes. This option has the name self-heal, and Grace turns it on.
    Then she writes the new address by hand one more time, and she looks at the clock.
    After about one second, the old address is back.
    She tries it again. This time it takes some seconds longer, but it comes back too.
    The next waits grow to five minutes. So two programs that fight do not fill the cluster with work.
    So a change by hand has no chance any more, good or bad.
    This sounds hard. But now each person sees at once that the repair belongs in Git.""")
step("The repair goes into Git", "The editor with two files, one after the other. configmap.yaml: name: clinic-config becomes clinic-config-2, and calendar-old becomes calendar-new, each with a red line and a green line. deployment.yaml: in configMapRef the name becomes clinic-config-2. At sentence 3 a small picture: the same name gives no new copies; a new name changes the Pod template, and new copies come. Then the terminal: git commit -am \"Calendar has a new address\", git push.", """
    So now Grace does it right. She opens the file with the settings, and writes the new address.
    She also gives the list a new name: clinic-config-2. The Deployment gets this name too.
    Why? A copy reads a setting only at its start.
    The new name changes the pattern for the copies, the Pod template. So new copies come.
    So nobody has to start the copies by hand.
    Then she commits the two files, with a message that says why, and she pushes them.""")
step("How soon does Argo CD see it?", "A line of minutes from 0 to 3. At sentence 2 the controller looks at Git at regular marks; the pushed commit waits on the line until the next mark. At sentence 3 the marks have different distances, from 2 to 3 minutes. Then the terminal: argocd app get clinic --refresh, and the way from Git to the cluster lights up at once. Two new containers with calendar-new come, one after the other. Then python book.py: Visit booked: 13 January, 09:30. Do not show the state here: it is OutOfSync until prune (step 25). At the last sentence the commit in Git: Grace, Monday, “Calendar has a new address”.", """
    She looks at once, and nothing changes. Why?
    The cluster reports each change to Argo CD. Git does not, so Argo CD must ask.
    It asks only every two to three minutes, because each question is work for the Git server.
    The time is not fixed, so that many apps do not ask together.
    It also remembers an answer for up to three minutes. So a commit can wait up to six.
    Grace does not want to wait, so she uses the option refresh: look at Git now.
    The commit arrives, two new copies start, and the page books a visit.
    This repair has a name, a time and a reason in Git. And it stays.""")
step("Can the Git server tell it?", "Two rows. The upper row “ask”: Argo CD goes to Git and back, again and again, with “anything new?” and “no”. The lower row “tell”: Git waits; at “push” one message goes from Git to Argo CD, and the sync starts at once. The word webhook comes at its sentence, large. Beside the rows the measured times: @@PICWAIT@@. At the last sentence a wall around the test cluster with a small door for the message.", """
    Nobody wants to ask by hand after each push. Can the Git server tell Argo CD about it?
    Yes. After each push, it sends a short message to a web address, and Argo CD listens there.
    Then Argo CD looks at the repository at once.
    Such a message from one system to another is called a webhook.
    @@HOOKSAY@@
    Without it, everything works too, only later. GitHub must be able to reach your Argo CD for this.""")
step("The list that nobody needs", "The terminal: kubectl -n clinic get configmap with clinic-config and clinic-config-2 (leave out kube-root-ca.crt or show it grey). In the big picture: Git has one list, the cluster has two; the old one stands alone, sand, with the mark OutOfSync. At sentence 4 application.yaml, line 19: prune: true. The old list goes away, and the state is Synced. At the last sentence an example: a whole file goes out of Git by mistake, and the object in the cluster goes too, red.", """
    One thing is left over: the list with the old name.
    It is not in Git any more, but it is still in the cluster.
    So the first word is still OutOfSync.
    Argo CD does not delete it by itself. A deletion can take an app away, so you must allow it.
    This option is called prune, as a gardener cuts off dead wood. Grace turns it on.
    Soon the old list goes away, and the cluster is equal to Git again.
    But be careful: a person who removes a file from Git now also removes the thing from the cluster.""")
step("A bad release", "The editor with deployment.yaml: the line image: clinic:1.3 becomes image: clinc:1.4; the missing i gets a small red mark only at “letter”. Then the terminal: git push, and after it kubectl -n argocd get application clinic: Synced, Progressing. The three Pods: two old ones Running, green, and one new one ImagePullBackOff, red. A stopwatch: after one minute the word turns to Degraded. At sentence 5 a phone books a visit with an old copy, green.", """
    The next version is one point four. Grace writes it into the file of the Deployment.
    But one letter is missing in the name of the image, the packed files of the program.
    She pushes it, and Argo CD follows. The state is Synced: the cluster has exactly this wrong name.
    But it is not Healthy. No image has this name, so the new copy cannot start.
    The page starts in seconds, so its file sets a limit of one minute. Then the state is Degraded.
    The two old copies still work, because the change of copies stops when a new one is not ready.
    So here the second word tells you the truth.""")
step("Go back in Git", "The history of Git as a line of commits: “Booking page 1.3”, “Calendar has a new address”, “Booking page 1.4” (red). The terminal: typed: git revert --no-edit HEAD; answer with [main ...] Revert \"Booking page 1.4\". The fourth commit comes onto the line, and it has the same content as the second one (same colour). Then git push, and the state: Synced, Healthy. The bad container goes away, and the two old ones stay the same. At the last sentence the command kubectl rollout undo with a red cross, and an arrow from the controller that takes it back.", """
    How does she go back? In Git, because the plan is wrong.
    The command git revert makes a new commit that does the opposite of the last one.
    So the file has the right image again, and the history still shows the mistake.
    She pushes, and Argo CD follows. The bad copy goes away, and the state is Healthy.
    Do not go back with kubectl. Self-heal sees a change by hand, and it brings the bad version back.""")
step("The full picture", "The map with three fields from the left to the right: write, compare, run. Write: Grace, a pull request, the Git repository. Compare: the namespace argocd with the repo server, the application controller, the web page and the Application clinic. Run: the API server of Kubernetes, the Deployment, the ConfigMap, two Pods. Each part lights up at its word. The way of one commit goes through all three. At the last sentence a hand changes the ConfigMap, and the arrow comes back from the compare field.", """
    Look at the full picture. It has three parts: write, compare, run.
    Write: an engineer changes a file, a colleague reads the pull request, and the commit is in Git.
    Compare: the repo server gets the commit, and the controller compares it with the cluster.
    The Application says which folder belongs to which namespace.
    Run: Kubernetes gets the new plan through its door, the API server, and it changes the copies.
    And if somebody changes the cluster by hand, the same loop sets it back.""")
step("Do you need Argo CD?", "Three questions from top to bottom, each with its answer at the right. 1 “One person, one cluster, few changes?”: Git, kubectl diff, kubectl apply. 2 “More people, or more clusters?”: Argo CD. 3 “Do you change the page many times an hour while you build it?”: a test cluster with no Argo CD.", """
    Argo CD is one more system that you must learn and update. So ask first.
    Are you one person with one cluster and few changes? Then keep the files in Git and use kubectl.
    Look with kubectl diff before each apply. This finds the fault of Monday.
    Do more people change the same cluster, or do you have many clusters?
    Then Argo CD is worth the work, because no person can compare all day.
    And while you still try things out, use a test cluster without it.""")
step("Dos and don’ts", "Two columns: three things to do, three things not to do, each with its reason.", """
    These rules keep your cluster and your files equal.
    Write each repair into Git on the same day, because the next deploy knows only Git.
    Look at both words, because Synced does not say that the app works.
    Test your page after a sync, because Argo CD also follows a wrong plan.
    Do not turn on prune before you know what it deletes, because a lost file means a lost app.
    Do not let two programs own one value, because each one sets it back again and again.
    Do not put passwords into this repository, because each reader sees them.""")
step("The visit is booked, and your turn", "Miriam in the waiting room again. On the large phone the line “Visit booked: 13 January, 09:30”, green. Then the player piano of the opening: the roll with the new hole, green, and the key right without a hand. At the end, for the viewer: the command kubectl diff -f with an empty result, green, and beside it one red line with a minus and one with a plus.", """
    On the same day, Grace connects the cluster of the clinic in the same way, with the same commit.
    Miriam tries it again, and she books her visit: the thirteenth of January, half past nine.
    The next deploy can come. The repair is in the files, so it stays.
    Git holds what must run. Argo CD keeps the cluster equal to it.
    Now it is your turn. Take one app of yours, and run kubectl diff on its folder.
    Each line with a minus is a value in the cluster that Git does not have.""")

V = {      # measured: brief/runs/d47/wait.log and after.log
    "PICWAIT": "up to 6 minutes for “ask”, about 1 second for “tell”",
    "HOOKSAY": "In her test, Argo CD knows the commit after about one second.",
}
T = {
    "slug": "d47-concept", "lesson": "d47", "title": "GitOps with Argo CD",
    "claim": "Git holds what must run, and Argo CD keeps the cluster equal to Git, so each repair goes into Git.",
    "idea": "A booking page works again after a repair by hand, and the next deploy takes the repair away, because the files never had it. A railway with one timetable and a manager at each station shows one time, in steps 6 and 7, how a plan and the facts stay equal. After that, the story is only the work of Grace: she makes a test cluster, lets Argo CD follow a repository, plays the change of Friday again, writes the repair into Git, and takes back a bad release.",
    "map": [["The files in Git", "The one timetable in the head office"], ["The cluster", "The signs at the station"], ["Argo CD", "The station manager, who compares the signs with the timetable"], ["A change by hand", "A sign that somebody moved at the station"], ["A new commit", "The head office changes the timetable"]],
    "limits": ["A station manager can think and keep a good change. Argo CD does not judge: it also follows a wrong plan. Step 7 says this.",
               "Miriam, Leo, the weekend and the visit on 13 January are examples. Each terminal line comes from a real run on a Mac with kind and one node (redo/brief/runs/d47). In the runs, seconds stand for the days of the story.",
               "A small Git server on the laptop stands in for GitHub, because the lab needs no account. Step 13 says this. The pull request of step 28 is told and not run.",
               "The cluster of the clinic (steps 2 to 5 and 31) is a kind cluster in the runs too. That Grace connects it to Argo CD in step 31 is told, and it is the same work as in the test.",
               "The times of self-heal, refresh and webhook are from one Mac with 18 cores. The two to three minutes between two questions come from the documentation. The wait of up to six minutes is the sum of two times from the documentation (a question after two to three minutes, an answer that is kept for three), and our waits fit it (wait.log, wait2.log). The line of time in step 23 is an example, and it says so.",
               "The limit of one minute before Degraded stands in the file of the lab (progressDeadlineSeconds: 60). The default of Kubernetes is ten minutes."],
    "poster": "1.96", "fine": ["morning", "evening", "running", "nothing"],
    "say": {"yaml": "yammel", "Argo CD": "Argo C D", "argocd": "argo c d", "GitOps": "git ops", "ConfigMap": "config map", "calendar-old": "calendar old", "calendar-new": "calendar new", "clinic-config-2": "clinic config two", "k8s": "k eight s", "OutOfSync": "out of sync", "GitHub": "git hub"},
    "view": {"open": [1], "analogy": [6, 7], "back": [7], "job": [12, 27], "where": [2, 5, 8, 12, 14, 19, 22, 26, 31], "when": [29], "dos": [30],
             "hard": {"apply writes each value": [3, 4, 5], "a program compares, not a person": [8, 9, 10], "equal is not healthy, and healthy is not right": [16, 17, 18], "a repair by hand goes away": [19, 20, 21], "why a new commit comes later": [23, 24], "go back in Git": [26, 27]}},
    "steps": S}
t = json.dumps(T, indent=1, ensure_ascii=False)
for k, v in V.items(): t = t.replace(f"@@{k}@@", v)
OUT.write_text(t + "\n"); print(len(S), "steps", sum(len(l.split()) for s in S for l in s["lines"]), "words", "MISSING" if '"?"' in t or "@@" in t else "")
