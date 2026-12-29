"""The script of the film of d48, "From test to production with GitOps". Run: python3 redo/brief/gen/d48_story.py      writes videos/story/d48/story.json and commands.txt
The outputs come from redo/brief/runs/d48/film.log."""
import json, pathlib
from d48_values import V
OUT = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d48"
S = []


def step(title, picture, lines, **more): S.append({"title": title, "picture": picture, **more, "lines": [l.strip() for l in lines.strip().split("\n")]})


step("One name, two programs", "Henry in a shop for old books, his phone in his hand (cu12-books). The large phone shows the app Bookshop: one book, 20 euros, voucher BOOK10. At “full price” the line “Full price paid: 20 euros”, red. Signs: Expected “Voucher counted”, then Wrong “Full price paid”. Behind the scene the panel: a customs gate with one parcel on a scale, straight and large. A paper hangs at the gate: “1.4.2”. The label of the parcel says “1.4.2” too. At “the same name” both labels light up. At “wrong content” the seal of the parcel gets its number, @@B4@@, red, and the seal number on the paper is @@A4@@. At “the cure” the parcel with the seal @@A4@@ stands on the scale, the paper and the parcel show the same number in green, and the gate opens.", """
    Henry orders a book in the Bookshop app. His voucher takes two euros off the price.
    But the app takes the full price.
    Your team tested this version for three days, and the voucher worked each time.
    After the test, somebody changed one more line, and built the program again with the same name.
    So the customers got the right name with the wrong content, and no tool complained.
    The cure: name a program by a number that comes from its content.
    In this video, you bring one tested program to production, with GitOps and a pull request.""",
    open={"problem": "After the test, somebody built the program again with the same name. Production got a program that nobody tested.", "topic": "From test to production with GitOps", "promise": "You name an image by its content, and move it from test to production with one line in Git."})
step("Two shops, one for the tests", "Grace at the left with her laptop. At the right one large frame, “cluster”, with two equal fields: “test” and “production”. In each field its server and the shop as containers: one copy in test, three copies in production. At “no order is real” the team stands at the test field with a play coin. At “Henry” he stands at the production field with a real coin. At “environment” the word comes in blue over both fields. At “first” an arrow goes from test to production.", """
    Grace works on this app. The Bookshop runs in two places.
    One is the test shop. Only the team orders there, and no order is real.
    The other one is production. There, customers like Henry pay real money.
    Such a full copy of a system, for one purpose, is an environment.
    Each new version goes into the test first, because a mistake there costs no customer money.
    Both run in a cluster, a group of servers that Kubernetes manages. Each shop has its own server.""")
step("What happened this week?", "A line of time with four marks: Monday, Tuesday, Wednesday, Thursday. Above the line the field “test”, below it the field “production”, and at the left a store with the sign “registry”. At “Monday” a machine packs files into one container, violet, with the label 1.4.2; it goes to the store, and a copy goes into test. At “three days” three green ticks “voucher counted” on Monday, Tuesday and Wednesday. At “Wednesday evening” a second container, orange, comes out of the machine, with the same label 1.4.2, and goes to the store. At “Thursday” a copy of the orange one goes to production.", """
    Look at the week. On Monday, Grace built version one point four point two.
    To build means: a machine packs the program and all its files. This package is an image.
    The image went into the registry, a store for images, and from there into the test shop.
    For three days, each voucher counted.
    On Wednesday evening, a colleague changed one line, and built the image again.
    It was only one line, so he gave the image the same name.
    On Thursday, production got version one point four point two.""")
step("A line that looks harmless", "The editor with shop.py, only the lines that count: VOUCHERS = [\"BOOK10\"], then the new line code = code.lower() in green with a plus, then if code in VOUCHERS:. At “BOOK ten” Henry's word BOOK10 comes in from the left as a card. At “small” it goes through the new line and becomes book10. At “finds nothing” the card book10 lies beside the list BOOK10, with a red “not equal”. At “no error” an empty log beside it.", """
    What did this one line do? The shop has a list of its vouchers, and the word has big letters.
    Some customers type small letters. So the new line makes each letter small.
    Now Henry types his word in big letters, and the line changes them to small letters.
    The shop looks for the small word in its list with big letters, and finds nothing.
    So it takes the full price. It shows no error, because customers often type a wrong voucher.
    One order in the test shop can find this fault. But the test shop never got this program.""")
step("Grace asks both places", "The terminal: kubectl get pods with three columns (notes): PLACE, IMAGE, IMAGE ID. One row for test, one for prod. The option with the columns stands in the second and third line of the command, small. At “first column” PLACE gets a mark; at “second” both names ...:1.4.2 get a blue mark and an equals sign; at “third” the two numbers @@AS@@ and @@BS@@ get a mark, violet and orange, and a red “not equal” between them. The other two rows of prod are the same, so show one and “3 copies”.", """
    Grace asks the cluster: what runs in each place? She asks for three columns.
    The first column is the place. Prod is short for production.
    The second column is the name of the image. The part after the colon is its tag, the version.
    Both say one point four point two. Here, most people look no further, because all seems equal.
    The third column is a long number for the content that the server really got.
    These two numbers are different. So one name stands for two programs.""")
step("One set, two stages", "Soft 3D: a theatre with two stages, a small rehearsal stage at the left and the large main stage at the right with seats. In a workshop, two people build a set: a small house of wood. At “rehearsal” the set stands on the small stage, and an actor opens its door. At “the same set” two people carry it to the main stage. At “new one” a second set, nearly equal, stands in the workshop, grey; at “tested the door” its door has a question mark, red. At “burn” the number 71 is burned into the wood of the first set.", """
    Think of a theatre. The workshop builds one set for a play: a small house of wood.
    First, it stands on the rehearsal stage. The actors open its door and climb its stairs.
    All works. So the workers carry the same set to the main stage.
    Nobody builds a new one for the first evening, because nobody tested the door of a new one.
    The workshop also burns a number into the wood. So all can see that it is the same set.""")
step("The theatre and the software", "The theatre stays at the left, small. At the right flat, each pair at its word: the rehearsal stage and the field test; the main stage and the field production; the set and one container; the burned number and a plate with a long number; a director with a pen and a page with one line and a green tick. At the last two sentences the set leaves the small stage and it is empty; the container is copied, and both fields have one.", """
    The rehearsal stage is the test, and the main stage is production.
    The set is the image: built one time, and then used in both places.
    The burned number is the number of the content.
    And before the set moves, the director says yes. Later, a colleague does this for Grace.
    One thing is different. The theatre has only one set, and it moves.
    An image is copied, so both places can run it at the same time.""")
step("What does a tag tell you?", "Flat and large: a store with the sign “registry”. At “sticker” the violet box gets a sticker 1.4.2. At “Wednesday” the orange box comes; the same sticker goes off the violet box and onto the orange one. At “still there” the violet box stands in the store with no sticker. At the last sentence a hand with a pen writes on a sticker, and the box beside it is closed, with a question mark.", """
    First, look at the name. A tag is like a sticker on a box.
    On Monday, the sticker went on the box from Monday.
    On Wednesday, a new box came with the same name.
    The registry took the sticker off the old box, and put it on the new one.
    The old box is still there, but now it has no sticker.
    So a sticker tells you what a person wrote. It does not tell you what is in the box.""")
step("Two files with one name", "The terminal, folder names, no branch: cat monday/1.4.2.txt wednesday/1.4.2.txt, and its two lines 18 and 20. Beside it two folders, monday and wednesday, each with a sheet 1.4.2.txt; the 18 and the 20 come onto the sheets at their words. At “thousands” one sheet becomes a high stack that leaves the page. At the last sentence an arrow from the stack to a small empty plate with a question mark.", """
    Grace wants a better name. She begins with the smallest example: two text files.
    Both files have the same name, but they are in two folders: Monday and Wednesday.
    She prints them. The first one says eighteen, and the second one says twenty.
    This is the price of the book, with the voucher and without it.
    Here, you see the difference at once. But an image has thousands of files.
    Nobody can read them all. So we need a short number for a long content.""")
step("Make a number by hand", "Paper style, large. At “add the digits” the 18 opens: 1 + 8 = 9. At “twenty” 2 + 0 = 2. The two results stand on two plates, 9 (violet) and 2 (orange). At “the same number” a copy of the first sheet comes and gets 9 too. At “twenty-seven” a third sheet with 27: 2 + 7 = 9, and a red mark joins the two plates with 9. At the last sentence the rule “add the digits” gets the word “too weak”.", """
    You can make such a number by hand. The rule: add the digits.
    Eighteen: one plus eight is nine. Twenty: two plus zero is two.
    Nobody chooses these numbers. They come from the content.
    The same content always gives the same number. Here, different content gives a different one.
    But this rule is weak. Twenty-seven also gives nine.
    With a good rule, such a pair is so hard to find that nobody finds one.""")
step("What is a digest?", "The terminal: shasum -a 256 monday/1.4.2.txt wednesday/1.4.2.txt, and its two lines (notes); each number is long, so show the first 16 signs and “... 64 signs”. At “sixty-four” a small ruler over one number. At “never” two plates with a green “not equal”. At “copy” the command shasum -a 256 copy.txt, and the first number comes again, with an equals sign. At “digest” the word comes in blue over the first number.", """
    Computers use a better rule. It has the name SHA two fifty-six.
    The command shasum calculates it for the two files.
    The result always has sixty-four characters: digits, and the letters A to F.
    Two contents with the same number are possible, but nobody ever found such a pair.
    She copies the first file, with a new name. The number stays, because only the content counts.
    A number that comes from the content is called a digest.""")
step("The same test with two images", "The terminal, folder bookshop-places, branch main. docker push localhost:5001/bookshop:1.4.2, with the small word “Monday”; only its last line: 1.4.2: digest: @@AS@@ size: ... . Beside it the store “registry”, the violet box with the sticker 1.4.2 and a plate @@A4@@. At “colleague” the second push with the same command, with the word “Wednesday”: 1.4.2: digest: @@BS@@ size: ... . The orange box comes with the plate @@B4@@, and the sticker moves. The two last lines stand one below the other: the tag with an equals sign, the digest with a red “not equal”. At “by default” no message stands in the terminal. At the last sentence the violet box without a sticker keeps its plate @@A4@@.", """
    Now the same with images. Grace opens the log of the two builds of the week.
    On Monday, docker push sent the image to the registry. The last line shows tag and digest.
    On Wednesday, the colleague built the new image, and pushed it with the same tag.
    The last line has the same tag, but a different digest.
    No warning comes. By default, this registry permits it.
    And the image from Monday is still there. Its sticker is gone, but its digest still finds it.""")
step("Why did the test not see it?", "The store at the left, two servers at the right: “test server” above, “production server” below. At “keeps” the test server has the violet box on a shelf, with the note “1.4.2”. At “Do you have” a question goes to this shelf and the answer “yes” comes back; no arrow goes to the store. At “never had” the shelf of the production server is empty, so an arrow goes to the store; the sticker is on the orange box, and a copy of this one comes. At the last sentence test has a green tick, production a red sign “not tested”.", """
    Why did the test shop stay good after Wednesday? Look at the servers.
    A server keeps each image that it got, because this saves time at the next start.
    When a copy starts, Kubernetes first asks the server: do you have an image with this name?
    The test server got it on Monday. So it did not ask the registry again.
    The production server never had this version. So it asked on Thursday, after the sticker moved.
    Both servers did the same thing, and they got two different programs.""")
step("The digest takes the place of the tag", "At the left the folder tree: base, overlays/test, overlays/prod, each at its word. Then the editor with overlays/prod/kustomization.yaml, its last lines: images:, - name: localhost:5001/bookshop, newTag: 1.4.2. At “in place” the line newTag goes away, red, and the line digest: @@AS@@ # 1.4.2 comes, green; a small sheet overlays/test gets the same line. At “note” the part after # gets a grey mark, “for people”. Then the terminal: kubectl kustomize overlays/prod, only the line image: localhost:5001/bookshop@@@AS@@, with a blue mark on the at sign.", """
    Where does Grace write which image runs? In files in Git.
    The base has the lines that both places share.
    Each place has an overlay: a small folder with only its differences. One of them is the image.
    In both overlays, Grace writes the digest in place of the tag.
    She takes the digest that runs in the test, because this program passed three days of tests.
    After the number sign, she adds the version. The computer skips it. It is a note for people.
    The command kubectl kustomize shows the finished plan. The name now has an at sign and the digest.""")
step("Production gets the tested program", "The terminal: kubectl apply -k overlays/prod, answers service/bookshop unchanged and deployment.apps/bookshop configured. In the picture, the production server asks the store: “@@A4@@?”, and the violet box without a sticker comes. The orange copies go away, and three violet ones come one after the other. Then the terminal with the two columns PLACE and IMAGE ID: both @@AS@@, green equals sign. Then python smoke.py is not named here: only its answer “Voucher counted: 18 euros” on a phone page, green.", """
    She sends the plan to the cluster, with kubectl apply.
    The production server asks the registry for this digest, and not for a sticker.
    So it gets the image from Monday. Without this content, the new copy does not start at all.
    That is good: a copy that does not start is better than a wrong program.
    Grace compares the two places again. Now the numbers are equal.
    She orders a book with a voucher in production, and it counts: eighteen euros.
    Nobody built anything for this. The right image was in the store all the time.""")
step("Why not build it again?", "Two equal sheets “same code” at the left, one machine in the middle. The first box comes out with the plate @@G1@@, the second with the plate @@G2@@; a red “not equal” between the plates. At “dates” a small clock beside each box, with two different times. At “newest” a parcel “packages from the internet” goes into the machine, with a small “today”. At the rule: one box, one arrow through both fields, green, with the words “build one time”.", """
    The code is in Git. So why not build the image again for production, from the same code?
    Grace tries it. She builds the same code two times, with no stored steps, and changes nothing.
    The two digests are different.
    One reason: the files in an image carry the date and the time of the build.
    A second reason is worse. A build can get newer packages from the internet than the last one.
    So a second build is a second program, and nobody tested it.
    This gives the rule: build one time, and use this image in each place.""")
step("Two places, one pattern", "At the left Grace with two arrows to test and production; at “forget” one arrow is missing, red. At “Argo CD” the program stands in the cluster between a Git folder and the two fields. At “one word” two sheets “Application” side by side, equal lines, and only the words test and prod light up. At “hole” they slide together to one sheet with a hole {{.place}}, and a list with two cards, test and prod, stands beside it. At “ApplicationSet” the name comes in blue.", """
    Until now, Grace sent each overlay by hand. With two places, she can forget one.
    Argo CD does this for her. It runs in the cluster, and keeps it equal to Git. This is GitOps.
    For each place, it needs an Application: a short file that says which folder goes where.
    Here, two of them have the same text. Only one word is different: test or prod.
    You know a cure for this: a template, one text with a hole, and a list of words for it.
    In Argo CD, this template with its list is called an ApplicationSet.""")
step("One file, two Applications", "The editor with applicationset.yaml, only the lines that count: - place: test, - place: prod, name: \"bookshop-{{.place}}\", path: \"overlays/{{.place}}\". Then the terminal: kubectl apply -n argocd -f applicationset.yaml, answer applicationset.argoproj.io/bookshop created; then kubectl get -n argocd applications with its two rows (notes). At “for each word” two cards come out of the sheet: bookshop-test and bookshop-prod. Two lines go from the folders overlays/test and overlays/prod to the two fields. A small server with the Git sign has the label “practice Git server, in place of GitHub”. At the last sentence a third word “load-test” with a third folder, grey.", """
    She pushes her files to Git first. Here, a small Git server stands in for GitHub.
    Then she applies this one file.
    Argo CD makes one Application for each word in the list: bookshop test, and bookshop prod.
    Both are Synced: the cluster is equal to Git. And both are Healthy: the copies answer.
    From now on, the test follows its folder, and production follows its own.
    For a third place, she adds one more word and one more folder.""")
step("A new version, built one time", "The editor with shop.py and two changes, one after the other: code = code.upper() (green) in place of the line of Wednesday, then VOUCHERS = os.environ.get(\"VOUCHERS\", \"\").split(). At “big” the cards book10 and BOOK10 both become BOOK10, with a tick at the list. At “setting” the list moves out of the program and becomes a card VOUCHERS = BOOK10 beside it. Then the terminal: typed: docker push localhost:5001/bookshop:1.4.3, last line 1.4.3: digest: @@NS@@ size: ... . A green box with the plate @@N4@@.", """
    Now the next version, one point four point three. It must accept small letters in the right way.
    The new line makes each letter big, exactly as in the list. So big and small letters both work.
    Grace changes one more thing. The list of vouchers is no longer in the program.
    It is a setting: the shop reads it from outside when it starts.
    So the team can add a voucher with no new build.
    She builds the image one time, and pushes it. Then she copies the digest from the last line.
    From here, only this number travels.""")
step("The first stop: test", "The terminal: git diff for overlays/test/kustomization.yaml, only the line with - @@AS@@ # 1.4.2 and the line with + @@NS@@ # 1.4.3. A small card beside it: “and the setting VOUCHERS = BOOK10”. Then git commit -am \"Test gets 1.4.3\" and git push. In the picture the commit goes to Git, Argo CD brings the green box into test, and the setting card goes to the copy in test. Production keeps its three violet boxes.", """
    She writes the new digest into the overlay of the test, and also the setting with the voucher.
    Git diff shows the line: the minus is the old number, and the plus is the new one.
    She commits and pushes. Argo CD sees the commit, and a new copy starts in the test shop.
    Production does not change, because its own folder still has the old number.
    So for a few days, the two places run different versions, and this is the plan.""")
step("Does it really work?", "The terminal: kubectl exec -n test deployment/bookshop -- python smoke.py, answer Voucher counted: 18 euros, green. Beside it the small program as a customer: one book, voucher BOOK10, and the shop answers. At “Healthy” the word with a small note “the copies answer”. At “smoke” an old machine with a switch, no smoke, a green tick. At the last sentence three calendar days with people of the team who order books.", """
    Does the new version work? Argo CD says Healthy, but this only means that the copies answer.
    So Grace starts a small program. It orders one book with a voucher, as a customer does.
    The answer: voucher counted, eighteen euros.
    A short test directly after a new version starts is called a smoke test.
    The name comes from machines: switch it on, and see if smoke comes out.
    It finds only the big faults. So the team also uses the test shop for three days.""")
step("What is a promotion?", "The two fields, test with the green box @@N4@@, production with violet ones. At “same digest” the number goes from the folder overlays/test into the folder overlays/prod. At “promotion” the word comes in blue over this arrow. At “branch” the terminal: typed: git switch -c production-1.4.3, then git commit -am \"Production gets 1.4.3\" and git push; a second line in Git beside main. At “pull request” the page of GitHub with the title “Production gets 1.4.3” and one line out, one line in. Production does not change in this step.", """
    Three days are over, and the image is good. Now production must get it.
    Nobody builds. The same digest goes into the folder of production.
    This step is called a promotion: a tested image goes one place further.
    It is only one line, but it changes the shop for all customers. So no person does it alone.
    Grace makes the change on a branch, a line of work beside main. Argo CD follows only main.
    On GitHub, she opens a pull request: a page that asks to bring her branch into main.
    There, a colleague can read the line before it counts.""")
step("What must Sam see?", "The page of the pull request, large: title “Production gets 1.4.3”, the text of Grace grows in four lines at their words: “Runs in test now: @@NS@@”, “New since 1.4.2: small letters, vouchers as a setting”, “In test since Monday, smoke test: Voucher counted”, “Way back: @@AS@@”. At “first” the terminal beside it: grep digest with its two lines, one below the other, green equals sign. At the last sentence Sam (short brown hair, beard) clicks “Approve”, and the green tick comes.", """
    Her colleague Sam opens the page. Sixty-four characters tell him nothing. So what must he see?
    First: is it the number that runs in the test now? Two lines, one below the other, show it.
    Second: what is new in this version for the customers?
    Third: who tested it, for how long, and what was the result?
    Fourth: what is the way back? It is the old number, in the line with the minus.
    Grace writes these four answers into the text of the pull request.
    Sam reads them, and says yes. A rule on GitHub can make this yes necessary.""")
step("One copy after the other", "The branch joins main (merge), and Argo CD takes the commit. In the field production three violet copies; at “one new copy” a green one comes as the fourth, at “ready” it gets its tick, and one violet copy goes; the same two more times, faster. The counter “ready copies” is never under 3. At “equal” the two columns PLACE and IMAGE ID, both @@NS@@, green.", """
    With this yes, the branch goes into main. Argo CD sees the new commit, and gives it to Kubernetes.
    Kubernetes starts one new copy. When it is ready, one old copy goes away.
    It does this again, until all three copies are new. So the shop is never closed.
    Then Grace compares the two places. The number in test and in production is the same.
    The tested program runs in production. This was the plan.""")
step("The same program, a different result", "The terminal: kubectl exec -n prod deployment/bookshop -- python smoke.py, answer Full price paid: 20 euros, red. Above it the two equal numbers, still green. At “settings” two fields: in test the card VOUCHERS = BOOK10 beside the green box; in production an empty place with a dashed line. At “the log” kubectl logs -n prod deployment/bookshop: shop starts, vouchers: []. At the last sentence two rows: “same image” with a tick, “same names of settings” with a red cross.", """
    She starts the smoke test here too. The answer: full price paid, twenty euros!
    But the digest is equal. This is the tested program. How can it give a different answer?
    A program is not alone. It reads its settings from the place where it runs.
    The test has the setting with the voucher. Production does not have it.
    So the list of vouchers is empty there. The program starts, and it shows no error.
    The log says it: vouchers, and then two brackets with nothing between them.
    The same image is necessary, but it is not enough. The settings must fit too.""")
step("The same line, backwards", "The history of Git as a line of commits. The terminal: typed: git revert --no-edit HEAD; its first line [main ...] Revert \"Production gets 1.4.3\". Beside it the diff: - @@NS@@ # 1.4.3, + @@AS@@ # 1.4.2, the two lines of the promotion with changed places. Then git push. In production the three green copies go one after the other, and violet ones come. At “counts again” the answer Voucher counted: 18 euros, green.", """
    Customers wait, so Grace goes back first. She looks for the repair later.
    Git revert makes a new commit that does the opposite of the last one.
    The old number has the plus now, and the new number has the minus. It is the same line, backwards.
    She pushes, and Argo CD brings the old copies back.
    The production server still has the image from Monday, so it does not wait for a download.
    She starts the smoke test again. The voucher counts.
    A way back is this easy only because the old number stands in Git.""")
step("Look for the difference", "The terminal: python3 compare.py, two lines: image:    different and settings: VOUCHERS is only in test. The first line grey (“production is back on 1.4.2”), the second line red. Beside it the two finished plans as two lists: copies 1 and 3, server test and prod, both with a grey note “can be different”; VOUCHERS in the left list, and an empty line in the right one, red. At the last sentence the page of the pull request with a red cross at the check “compare”, and the button “Merge” is grey.", """
    Now she compares the finished plans of the two places.
    The number of copies is different, and the server too. This is right: each place needs its own.
    But one name of a setting is only in the test. In production, this line is missing.
    The page of the pull request did not show this. A page shows changes, and not a missing line.
    So Grace writes compare.py. It compares the images and the names of the settings.
    It says: the images are different, because production went back. And VOUCHERS is only in test.
    On GitHub, this program can run as a check. Then a pull request with this fault stays closed.""")
step("The number and its setting", "The pull request again, a new one: “Production gets 1.4.3 and its setting”, with two changes: the line of the digest, and the lines name: VOUCHERS / value: BOOK10. At “the check” the terminal: python3 compare.py: image:    the same / settings: the same names, green. Sam says yes. In production the green copies come, and the card VOUCHERS = BOOK10 with them. Then the smoke test: Voucher counted: 18 euros, green. At “base” the setting stands for a moment in the folder base, with two arrows to both fields at the same time.", """
    She makes a new branch. This time, two things travel together: the number and the new setting.
    It is the same digest as before. Nobody builds.
    The check says: the same image, and the same names of settings. Sam says yes again.
    Argo CD follows, and the smoke test in production says: voucher counted.
    Why does the setting not go into the base, which both places share?
    Because a change in the base reaches both places at the same moment. Then no test comes first.""")
step("The full picture", "The map with three fields from the left to the right: build, choose, run. Build: the code, the machine, the image with its plate @@N4@@, the registry. Choose: the base, the overlay of test, the overlay of production, the pull request with a tick. Run: the ApplicationSet, Argo CD, the field test, the field production. Each part lights up at its word. The number @@N4@@ goes one time through all: machine, registry, overlay test, test, pull request, overlay production, production. At the last sentence the number @@A4@@ goes the way back from the overlay of production.", """
    Look at the full picture. It has three parts: build, choose, run.
    Build: a machine makes one image from the code, and the registry keeps it under its digest.
    Choose: each place has an overlay with the digest that must run there.
    The number comes into the overlay of the test first. A pull request brings it into production.
    Run: the ApplicationSet makes one Application for each place, and Argo CD follows both folders.
    Each server gets exactly this content from the registry.
    And the way back is the old number, in the same line.""")
step("When is less enough?", "Three questions from top to bottom, each with its answer at the right. 1 “Only one place?”: one folder, no overlay, and the digest. 2 “Can your registry lock a tag?”: a sticker with a small lock, “the push stops with an error”. 3 “A test for yourself, on your laptop?”: a tag.", """
    Do you always need all of this? Ask three questions.
    Do you have only one place? Then you need no overlay and no promotion. Write the digest here too.
    Can your registry lock a tag? Then a second push with the same tag stops with an error.
    In such a registry, the fault of this week cannot occur.
    Do you only try something on your own laptop? Then a tag is enough, because no customer uses it.""")
step("Dos and don’ts", "Two columns: three things to do, three things not to do, each with its reason.", """
    These rules bring the tested program to your customers.
    Build one time, because a second build is a program that nobody tested.
    Write the digest into Git, because a tag can move to a different image.
    Send an image and its new settings together, because the program needs both.
    Do not use a version number two times, because then nobody knows which one runs.
    Do not trust Healthy alone. Order one book, because only this tests the voucher.
    Do not change the base to try something, because production gets it at the same moment.""")
step("Henry gets his voucher, and your turn", "Henry in the book shop again. The large phone: “Voucher counted: 18 euros”, green, and a small line “2 euros back”. Then the customs gate of the opening: paper and parcel with the same number, green, the gate open. At the end, for the viewer: the terminal with kubectl get pods and the two columns PLACE and IMAGE ID, both numbers equal, green.", """
    The shop gives Henry his two euros back. For his next book, he types the voucher in small letters.
    Voucher counted: eighteen euros.
    A tag is a sticker, and a person can move it. A digest comes from the content.
    So test one image, and send exactly this number to production.
    Now it is your turn. Take one app that runs in two places, and ask both for the image ID.
    Are the two numbers equal? If not, your customers use a program that you did not test.""")

T = {
    "slug": "d48-concept", "lesson": "d48", "title": "From test to production with GitOps",
    "claim": "Build the image one time, and move exactly this image to production with one line in a pull request.",
    "idea": "The bookshop tested version 1.4.2 for three days, and then a second image got the same name. A theatre that carries one set from the rehearsal stage to the main stage shows one time, in steps 6 and 7, why nobody builds again for the big evening. After that, the story is only the work of Grace: two text files with one name, a number that she calculates by hand, two images with one tag, the digest in the files, two places from one pattern, a promotion with a pull request, a setting that is missing, and the way back.",
    "map": [["The test environment", "The rehearsal stage"], ["Production", "The main stage"], ["The image", "The set, which is built one time"], ["The digest", "The number that is burned into the wood"], ["The pull request", "The director, who says yes before the set moves"]],
    "limits": ["A theatre has one set, and it moves. An image is copied, so both places can run it at the same time. Step 7 says this.",
               "Henry, Sam, the week, the three days of tests and the prices are examples. Each terminal line comes from a real run with kind on a Mac (redo/brief/runs/d48). In the run, minutes stand for the days of the story, and a small registry on the laptop (localhost:5001) stands in for the registry of the company.",
               "The pages of GitHub (the pull request, the approval, the check, the grey button) come from the documentation of GitHub and were not run. In the run, a branch and git merge did this work, and a small Git server stood in for GitHub. Step 18 names the Git server.",
               "Both places are in one cluster here, each with a server of its own. In many companies, production is a cluster of its own. The files are the same, only the address of the cluster is different.",
               "The digests are the ones of this run. Each new build gives other numbers. The two numbers of the text files are the same on each computer.",
               "“Add the digits” is an example of a weak rule. SHA-256 works in a different way. Different contents with the same SHA-256 must exist, but nobody ever found two."],
    "poster": "1.96", "fine": ["morning", "evening", "running", "nothing", "missing", "rehearsal", "during", "building"],
    "say": {"yaml": "yammel", "CD": "C D", "argocd": "argo c d", "GitOps": "git ops", "kubectl": "cube control", "Kubectl": "cube control", "kustomize": "customize", "SHA": "S H A", "shasum": "shah sum", "GitHub": "git hub", "VOUCHERS": "vouchers", "ApplicationSet": "application set", "compare.py": "compare dot P Y"},
    "view": {"open": [1], "analogy": [6, 7], "back": [7], "job": [12, 30], "where": [2, 3, 13, 14, 18, 20, 24, 28, 32], "when": [30], "dos": [31],
             "hard": {"one tag with two contents": [3, 5, 8, 12], "a number from the content": [9, 10, 11], "why the test stayed good": [13], "why nobody builds again": [16], "one pattern for two places": [17, 18], "what a reader of the pull request must see": [22, 23], "the same image with other settings": [25, 27, 28], "the way back": [26]}},
    "steps": S}
COMMANDS = r"""
kubectl get pods -A -l app=bookshop \
  -o "custom-columns=PLACE:.metadata.namespace,\
IMAGE:.spec.containers[0].image,\
IMAGE ID:.status.containerStatuses[0].imageID"

cat monday/1.4.2.txt wednesday/1.4.2.txt

shasum -a 256 monday/1.4.2.txt wednesday/1.4.2.txt

shasum -a 256 copy.txt

docker build -t localhost:5001/bookshop:1.4.2 shop

docker push localhost:5001/bookshop:1.4.2

kubectl kustomize overlays/prod

kubectl apply -k overlays/prod

kubectl apply -n argocd -f applicationset.yaml

kubectl get -n argocd applications

docker push localhost:5001/bookshop:1.4.3

git diff

git commit -am "Test gets 1.4.3"

git push

kubectl exec -n test deployment/bookshop \
  -- python smoke.py

git switch -c production-1.4.3

git commit -am "Production gets 1.4.3"

grep digest overlays/*/kustomization.yaml

kubectl exec -n prod deployment/bookshop \
  -- python smoke.py

kubectl logs -n prod deployment/bookshop

git revert --no-edit HEAD

python3 compare.py

git push -u origin production-1.4.3

kubectl get pods -A -l app=my-app \
  -o "custom-columns=PLACE:.metadata.namespace,\
IMAGE:.spec.containers[0].image,\
IMAGE ID:.status.containerStatuses[0].imageID"
""".strip()
if __name__ == "__main__":
    t = json.dumps(T, indent=1, ensure_ascii=False)
    for k, v in V.items(): t = t.replace(f"@@{k}@@", v)
    OUT.mkdir(parents=True, exist_ok=True); (OUT / "story.json").write_text(t + "\n"); (OUT / "commands.txt").write_text(COMMANDS + "\n")
    print(len(S), "steps", sum(len(l.split()) for s in S for l in s["lines"]), "words", "MISSING" if "?..." in t or "@@" in t else "")
