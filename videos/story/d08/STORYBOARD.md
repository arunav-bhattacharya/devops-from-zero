# How Git keeps your work: storyboard

**Claim:** What you committed comes back. An edit that you never gave to Git is gone after a hard reset.

**The idea:** Grace writes the cart of Bookshop in three commits. She wants to undo the last one, but a line from a web page goes three commits back, and the cart is gone from the files and the history. The photo album of a building site shows the parts one time, in steps 3 and 4. After that, the story is only the work of Grace: the three places of Git, the branch, HEAD, what the reset did to each place, and the reflog, which brings the same three commits back.

| Real thing | In the story |
|---|---|
| A commit | One photo of the full house |
| The staging area | The place that you tidy before the photo |
| The branch | The bookmark at the newest photo |
| The reflog | The list of all pages where the bookmark was |
| Work that is not committed | A wall that nobody photographed |

## Where the comparison stops

1. From a photo you cannot build the house again. From a commit, Git brings back each file exactly. Step 4 says this.
2. Bookshop, Grace, the three hours and the free delivery are examples. The commits are real: labs/git-photos/make-shop.sh builds them with fixed names and dates, so their ids are the same on each computer.
3. Each terminal line comes from a real run with Git 2.56.0 (redo/brief/runs/d08). In step 19, no real push was made: “the team has it” is part of the story.
4. The reflog is only on this laptop. The 30 days are the default of Git for lines that the branch does not lead to any more (gc.reflogExpireUnreachable).
5. Text that was staged and never committed can sometimes be found with git fsck --lost-found. So the film says “never staged and never committed” for work that is really gone.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One command, three hours away |  | 44 s |
| 2 | The line from the web page |  | 45 s |
| 3 | One photo each evening | Building site | 27 s |
| 4 | The wall that nobody photographed | Building site | 33 s |
| 5 | What is a repository? |  | 34 s |
| 6 | What is the staging area? |  | 42 s |
| 7 | What is a commit? |  | 43 s |
| 8 | Three small commits |  | 35 s |
| 9 | What is a branch? |  | 32 s |
| 10 | What is HEAD? |  | 29 s |
| 11 | What did the reset do? |  | 42 s |
| 12 | How far does a reset go? |  | 33 s |
| 13 | What is the reflog? |  | 41 s |
| 14 | A name for the lost commit |  | 30 s |
| 15 | The cart comes back |  | 26 s |
| 16 | What is really gone? |  | 44 s |
| 17 | Which undo is the correct one? |  | 47 s |
| 18 | One commit back, and no work lost |  | 35 s |
| 19 | What is a revert? |  | 36 s |
| 20 | What stays out of Git? |  | 43 s |
| 21 | When is Git too much? |  | 32 s |
| 22 | Dos and don’ts |  | 37 s |
| 23 | That Tuesday again, and your turn |  | 38 s |

Total: about 14:07.

### 1. One command, three hours away

**Picture:** Grace at her desk in front of the shelf of folders (grace-office), with her laptop. Her screen is the black terminal in the folder bookshop: `git reset --hard HEAD~3` stands there at “copies”, its answer “HEAD is now at d24e5f5 Free delivery from 20 euros” comes at “answers”. The file list beside it has cart.py until “gone”, then not. Signs: Expected “One commit back” (green), Wrong “Three commits gone” (red). Behind the scene, at “three commits back”: a straight line with six pegs, seen from the front, one photo on each peg. The photos have the names of the commits, short: Start, Delivery, 20 euros, Cart, Number, Remove. The last three fall from their pegs, come to rest straight on the floor and are red; their pegs are empty. At the title the three photos hang on their pegs again, in green. Beside the line stands the small list of the reflog with the line “HEAD@{1} 9d8d7c6”.

1. One command, and three hours of work are gone.
2. Grace wrote the cart of an online bookshop, and saved it in Git in three commits.
3. Git keeps each saved state of a project, and one saved state is a commit.
4. The last commit has a fault. To undo it, she copies a line from a web page.
5. But this line goes three commits back, and Git gives no warning.
6. Git answers with one line, and the cart is gone from the files and from the history.
7. Grace begins to write it again. But all three commits are still on her disk.
8. In this video, you save in small steps, choose the correct undo, and get a lost commit back.

### 2. The line from the web page

**Picture:** Grace at the left, small. The black terminal in the folder bookshop, branch main. typed: git log --oneline -4. Its four real lines come at “history”; a mark goes over the three upper ones at “three commits”, then over the line “Free delivery from 20 euros” at “older”. At “fault” a small editor with the two lines “def remove(book):” and “cart.clear()”, the second one red. The terminal gets empty. typed: git reset --hard HEAD~3; the 3 gets a red mark at “does not see”. Its one line of output at “says”. Then the terminal gets empty again: git log --oneline -4 with the three old lines that are left, then ls with “delivery.py ideas.txt README.md”: a dashed empty place where cart.py was, at “none”.

1. This was the Tuesday of Grace, a developer at Bookshop.
2. The command git log shows the history: one short line for each commit, the newest one first.
3. At the top are the three commits of her morning. The older one below is about free delivery.
4. Her newest commit has a fault: to remove one book, it empties the full cart.
5. So she pastes a line with git reset, the option hard, and a three. She does not see the three.
6. Git says where she is now: at the commit about free delivery.
7. It says nothing about the three commits that left the history.
8. She looks at the log again, and lists the files with ls. The cart is in none of them.

### 3. One photo each evening

**Picture:** Soft 3D: a building site with a half-built house and a worker with a camera. At “tidies”, tools and a box go out of the picture, a new window comes into it. At “photo”, a flash, and the photo of the full house goes into an open album, with a number, a date and the text “The roof is on”. A red bookmark lies at the newest page and moves one page on with each of three photos: walls, roof, windows.

1. Think of a building site. Each evening, somebody takes one photo of the full house.
2. Before the photo, this person tidies the place and chooses what belongs in it.
3. The photo goes into an album, with a number, a date and one sentence: the roof is on.
4. A bookmark lies at the newest photo. With each new photo, it moves one page on.
5. So the album shows how the house grew.

### 4. The wall that nobody photographed

**Picture:** The same building site and the same album. The bookmark moves three pages back at “back”; the three photos get grey but stay in the album. At “list”, the last page of the album: a list with the numbers of the pages where the bookmark was, the newest one at the top. At “find”, the bookmark goes to the page of the list, and the photo has its colour again. At “wall”, a small garden wall comes and falls, and no photo of it is in the album: an empty frame, red. At “different”, the photo beside the house with a red cross on the way from the photo to the house. At “exactly”, flat: a commit card, and three file cards come out of it, green tick.

1. One day, somebody puts the bookmark three pages back. Now the album seems to end there.
2. But the photos are still in it. And the last page has a list: each place where the bookmark was.
3. With this list, you find the lost page again.
4. Only one thing is gone: a wall that came and fell between two photos. Nobody has a picture of it.
5. One thing is different in Git. From a photo, you cannot build the house again.
6. From a commit, Git brings back each file exactly.

### 5. What is a repository?

**Picture:** Flat again. The folder bookshop as a large card at the left with the name “Working folder” and its files README.md, delivery.py, cart.py. At “only today”, a clock on it with one hand. Then the terminal in the home folder: git init test, output “Initialized empty Git repository in ~/test/.git/”; ls -a test, output “.  ..  .git”, .git marked at “folder”. At “repository”, a second large card comes at the right of the first one, with the name “Repository” and “.git” under it, and the photos of the commits in a row in it. There is an empty place between the two cards: the third place comes in the next step. These three places stay in the same position in all later steps.

1. Each project with Git has such an album. But first, look at the folder of Bookshop itself.
2. The files that Grace opens and changes are the first place: the working folder.
3. This folder knows only today. It cannot say how a file was yesterday.
4. So the project needs a memory. The command git init makes one, here in the folder test.
5. Git made an empty repository. The command ls with the option a shows it: a folder, dot git.
6. The repository is the memory of the project. Git puts each commit into it.

### 6. What is the staging area?

**Picture:** The two places of step 5 with the gap between them. A small clock: ten. In the working folder stand cart.py and ideas.txt, both new. The terminal in bookshop: git status --short with “?? cart.py” and “?? ideas.txt”. At “adds”: git add cart.py. The third place comes into the gap, with the name “Staging area”, and a copy of cart.py moves from the working folder into it (the file also stays in the folder). Then git status --short again: “A  cart.py” and “?? ideas.txt”. At “Without”, for a moment both files run past the staging area into one commit, and ideas.txt is red in it.

1. Between these two places, Git has a third one. Why? Because not each change belongs together.
2. It is ten on that Tuesday morning. Grace has two new files: the cart, and a list of ideas.
3. She asks with git status, in its short form. Two question marks mean: Git does not know this file.
4. Only the cart belongs in the next commit. So she types git add, and the name of the file.
5. Now the cart has an A, for added. The ideas still have their question marks.
6. The cart is now in the staging area: the place where you prepare the next commit.
7. Without this place, a commit takes each change, also the ideas.

### 7. What is a commit?

**Picture:** The terminal: git commit -m "Add the cart", output “[main 0b50436] Add the cart”, “1 file changed, 7 insertions(+)”, “create mode 100644 cart.py”; 0b50436 marked at “id”. Then the commit large, as a photo with a card under it: in the photo ALL files of the project (README.md, .gitignore, delivery.py, cart.py; not ideas.txt), under it “Grace”, “10:00”, “Add the cart”, and an arrow back to the photo “Free delivery from 20 euros” at “before it”. At “chain”, four photos with arrows back, one after the other. At “stored”, two photos point at one and the same README.md. At the end the three places: cart.py stands in all of them.

1. Now Grace saves the staging area: git commit, and the option m with a message, add the cart.
2. Git answers with a short id. It is the name of this commit, and no other commit has it.
3. A commit is the full state of the project at one moment: all its files, not only the new lines.
4. It also keeps the name of Grace, the time, the message, and the id of the commit before it.
5. So each commit points back to its parent. This chain is the history.
6. Does the full state need much space? No. Git stores a file that did not change only one time.
7. After the commit, the cart is the same in all three places.

### 8. Three small commits

**Picture:** A line of time from ten to twelve with three photos: at ten “Add the cart” (0b50436), at eleven “Change the number of a book” (f66b595), at twelve “Remove a book from the cart” (9d8d7c6). The terminal beside it at “eleven”: git add cart.py, then git commit -m "Change the number of a book", output “[main f66b595] Change the number of a book”, “1 file changed, 4 insertions(+)”. Under the photos the file cart.py grows by one function each time: add, change, remove. At “one large”, the three photos go together into one large grey one with a red cross, then they stand alone again with a green tick. At “changes”, a commit card with the message “changes” and a red cross.

1. At eleven, a customer can also change the number of a book. Grace uses the same two commands.
2. First git add, which stages the new state of the cart. Then git commit.
3. At twelve comes the third commit: remove a book. Now the cart has three functions.
4. Why three commits, and not one large one? Because each small one has one reason.
5. So Grace can read what each one did, and she can undo one without the other two.
6. Each message says what the commit does. A message with only the word changes helps nobody.

### 9. What is a branch?

**Picture:** The chain of six photos in a row (the big picture for the camera, it stays until step 15): a1362a3 Start, 3bf726a Delivery, d24e5f5 20 euros, 0b50436 Cart, f66b595 Number, 9d8d7c6 Remove, each with an arrow back to the one before. At “name”, a blue label “main” points at the last one. The terminal: git branch -v, output “* main 9d8d7c6 Remove a book from the cart”. At “moves”, the label goes from the fourth to the fifth to the sixth photo. At “log”, a light starts at main and runs back from photo to photo. At “no name”, one grey photo at the right after main, which the light does not touch.

1. An id is hard to remember. So Git also has names.
2. A branch is a name that points at one commit. The branch of Grace has the name main.
3. The command git branch with the option v shows it: main, and the id of her newest commit.
4. With each new commit, the name moves one step on, like the bookmark.
5. The log begins at this name, and goes back from parent to parent.
6. So the log cannot show a commit that comes after the name.

### 10. What is HEAD?

**Picture:** The same chain with the label main at the last photo. At “many”, two pale labels for other branches come and go. At “HEAD”, a small orange pin “HEAD” that points at the label main (not at the photo). The terminal: git log --oneline -1, output “9d8d7c6 (HEAD -> main) Remove a book from the cart”, the brackets marked at “arrow”. At “one”, a count goes back from the last photo: HEAD~1 under f66b595; at “three”: HEAD~3 under d24e5f5, with HEAD~2 between them. The 3 is large and red at “did not see”.

1. A repository can have many branches. How does Git know where you are?
2. It has one more sign for this: HEAD. It means: you are here.
3. The newest line of the log shows it. The arrow goes from HEAD to main.
4. You can also count back from HEAD. With a tilde and a one, you name the commit before it.
5. With a tilde and a three, you go three commits back. This is the three that Grace did not see.

### 11. What did the reset do?

**Picture:** The big picture with all three places at the same time: working folder left, staging area in the middle, repository right with the chain of photos, main and HEAD. Large at the top: git reset --hard HEAD~3. Three moves, each at its word and each with its number. 1 at “name main”: the label main and HEAD go from 9d8d7c6 to d24e5f5. 2 at “staging area”: cart.py goes out of the staging area. 3 at “working folder”: cart.py goes out of the working folder, red. ideas.txt stays in the working folder the whole time. At “still”, the three photos after main are grey, but they stay in the repository, with a green tick.

1. Grace stops, and asks: where did the three commits go? Look at her reset again.
2. First, it moves the name main three commits back. HEAD points at main, so it goes with it.
3. Second, it makes the staging area the same as this older commit. The cart is not in it.
4. Third, it does the same with the working folder. So the file with the cart is gone from there.
5. The option hard asks for all three, and Git does not ask if you are sure.
6. But the three commits are still in the repository. Only the name main does not lead to them now.
7. And the log follows this name, so it does not show them.

### 12. How far does a reset go?

**Picture:** The three places as three columns: “The name main”, “Staging area”, “Working folder”. Three rows, each comes at its word: “--soft”: a mark only in the first column. “no option”: marks in the first two. “--hard”: marks in all three, the third one red. A mark means “changes”, an empty place has the word “stays”. At “ready”, cart.py in the staging area with a green tick. At the end the command git reset --hard HEAD~3 large, with two marks: “the option” at --hard, “the number” at 3.

1. A reset has three forms, and each form goes a different distance.
2. With the option soft, only the name moves. The staging area and your files stay as they are.
3. So the work of the commit is still there, ready for a new commit.
4. With no option, the name moves, and the staging area changes too. Your files stay.
5. With the option hard, all three change. Of these three forms, only this one changes your files.
6. So before you press enter, read two things: the option, and the number.

### 13. What is the reflog?

**Picture:** The chain again, main at d24e5f5 and three grey photos after it. The terminal: typed: git reflog -4. The four real lines. At “first line” the mark on “reset: moving to HEAD~3”, at “three commits” on the other three. At “braces” the part HEAD@{0}, then HEAD@{1}, large. A dotted line goes from HEAD@{1} to the photo 9d8d7c6. At “limits”, two small cards: a laptop with “only here”, a calendar with “30 days”.

1. The log does not show the commits. But Git also writes down each place where HEAD was.
2. This list is the reflog, the log of moves. Grace types git reflog, and a four for four lines.
3. The first line is her reset. Below it are her three commits.
4. Each line has a number in braces. Zero is now, and one is the place before the last move.
5. So number one is her last commit of the morning: remove a book.
6. This list has two limits. It is only on this laptop, and Git does not keep it for all time.
7. By default, the lines of such lost commits stay for thirty days.

### 14. A name for the lost commit

**Picture:** The chain. The terminal: typed: git branch rescue HEAD@{1}, no output. At “points”, a green label “rescue” comes down on the grey photo 9d8d7c6, and the three photos get their colour back, one after the other from right to left. main and HEAD do not move. Then git log --oneline -4 rescue with its four real lines; the three upper lines marked at “three”.

1. Now Grace does not hurry. First, she gives the lost commit a name, because this changes no file.
2. She types git branch, the new name, rescue, and the place from the reflog: HEAD with a one.
3. Git writes nothing, and that is good. The branch rescue now points at the lost commit.
4. She looks before she goes back. The command git log with the name rescue shows this branch.
5. All three commits are there, because each one leads back to its parent.

### 15. The cart comes back

**Picture:** The big picture with the three places and the chain. The terminal: git reset --hard rescue, output “HEAD is now at 9d8d7c6 Remove a book from the cart”. At “moves”, main and HEAD go from d24e5f5 to 9d8d7c6, where rescue is already. cart.py comes back into the staging area, then into the working folder, green. Then ls, output “cart.py  delivery.py  ideas.txt  README.md”, cart.py marked. At “hours”: a clock with three hours, crossed out, and beside it the two commands.

1. Now she moves main to the same commit: git reset, the option hard, and the name rescue.
2. The command that took the cart away brings it back.
3. Git says where she is: at the commit remove a book from the cart.
4. She lists the files again, and the cart is there, exactly as it was at twelve.
5. Two commands did this repair, not three hours of work.

### 16. What is really gone?

**Picture:** The three places. The terminal: echo "# gift cards" >> cart.py. At “writes”, one new line in the file cart.py in the working folder only; the staging area and the repository do not have it (two empty dashed places at “does not”). Then git reset --hard, output “HEAD is now at 9d8d7c6 Remove a book from the cart”: the line falls out of the file, red. Then grep gift cart.py with no output, and git reflog -1 with “9d8d7c6 (HEAD -> main, rescue) HEAD@{0}: reset: moving to HEAD”. At “staged”, a pale copy of the line in the repository with a question mark. At the last sentence a commit photo of cart.py with a green tick.

1. Does the reflog help with each loss? No. Grace makes a test with one line about gift cards.
2. With echo, she writes it at the end of the cart. She does not stage it or commit it.
3. Then she types a hard reset with no number. Main does not move, but the files change back.
4. With grep, she looks for the word gift in the cart, and finds nothing.
5. The reflog has a line for the reset, but no line for her edit.
6. An edit that was never staged and never committed was only in the working folder. It is gone.
7. If you staged it, Git sometimes still has it, but the search is slow work.
8. So commit first.

### 17. Which undo is the correct one?

**Picture:** Two questions as a path from the top to the bottom. “Committed?” with “no” to the right: a card “git restore cart.py”, with the note “git diff: each different line” and, one sentence later, “It does not come back”. “yes” goes down to “Pushed?”. At “push” a small picture: the chain on the laptop, a copy of it goes to GitHub, and from there to two other laptops. “no” to the right: a card “git reset --soft”. “yes” to the right: a card “git revert”. At the last sentence a light runs down the path of Grace: committed yes, pushed no, git reset --soft.

1. So which command is the correct undo? Two questions decide it.
2. Did you commit the change? If not, git restore with the name of the file takes your edit away.
3. Before that, git diff shows each line that is different from the last saved state.
4. So look first, because your edit does not come back.
5. If you committed it, did you push it? To push means: send your commits to a copy for the team.
6. If you did not push it, only you have this commit. So you can use a reset.
7. If you pushed it, the team has it too. Then use git revert, and the history stays as it is.
8. The cart of Grace is committed, but not pushed. So a reset is correct, but this time with soft.

### 18. One commit back, and no work lost

**Picture:** The three places and the chain. The terminal: git reset --soft HEAD~1, no output: only main and HEAD go one photo back, to f66b595. Then git status --short with “M  cart.py” and “?? ideas.txt”. The staging area and the working folder keep cart.py, green tick at “still”. The editor with cart.py: the line “cart.clear()” turns into “del cart[book]” at “repairs”. The terminal gets empty: git add cart.py, git commit -m "Remove one book from the cart", output “[main 1a63c4c] Remove one book from the cart”, “1 file changed, 4 insertions(+)”. A new photo 1a63c4c hangs after f66b595, and main moves to it. The old photo 9d8d7c6 stays grey beside it with the label rescue.

1. This is what Grace wanted from the start: git reset, soft, and HEAD with a tilde and a one.
2. Only the name moves, one commit back. In git status, the cart has an M, for modified.
3. Her work is still there, and it is staged.
4. In the editor, she repairs the fault. Now the function removes only one book.
5. Then she uses git add and git commit again, with a better message: remove one book from the cart.
6. The new commit has a new id, because its files are different from the files of the old one.

### 19. What is a revert?

**Picture:** At the left the laptop of Grace with her chain, at the right a teammate’s laptop with the same first three photos. The photo d24e5f5 “20 euros” is marked. At “removes”, the photo leaves only the chain of Grace, and the two chains do not agree: red cross, then it comes back. The terminal: git revert --no-edit d24e5f5, output “[main 46dcafa] Revert "Free delivery from 20 euros"”, “Date: Tue Oct 6 14:00:00 2026 +0000”, “1 file changed, 1 insertion(+), 1 deletion(-)”. At “new commit”, a new photo 46dcafa at the end of the chain. Beside it delivery.py: “FREE_FROM = 20” turns into “FREE_FROM = 30”. The old photo stays in its place, green tick.

1. The other case is the older commit about free delivery from twenty euros.
2. Grace pushed it yesterday, so the team has it. Now the shop wants thirty euros again.
3. If she takes it out of her history, the copies of the team do not agree with hers any more.
4. So she types git revert, the id of this commit, and the option no edit for the normal message.
5. Git makes a new commit that does the opposite: the twenty is a thirty again.
6. Nothing leaves the history. The old commit stays, and the new one says what it takes back.

### 20. What stays out of Git?

**Picture:** The three places. In the working folder a file .env with “DB_PASSWORD=…” and a lock. At “never”, a red cross on the way from .env to the staging area. The terminal: cat .gitignore, output “.env” and “*.log”; line 1 marked at “one”, line 2 at “two”. Then git status --short, output only “?? ideas.txt”. At “does not know yet”, two small cases side by side: “.gitignore first” with a green tick, “password first” with a red cross and a photo that already has .env in it. At “change”, the key of the lock is replaced by a new one.

1. Git keeps what you commit. This is good for your work, and bad for a password.
2. Bookshop has a file, dot env, with the password of its database. It must never go into a commit.
3. For this, Git reads a file with the name git ignore. It is a list of what Git leaves out.
4. Grace wrote it for the first commit. Line one names dot env, and line two all log files.
5. So git status shows only the ideas, and nobody adds the password by mistake.
6. But the list works only for files that Git does not know yet. So write it before the first commit.
7. If you pushed a password, change it. It is not a secret any more.

### 21. When is Git too much?

**Picture:** Two cases from top to bottom, with the answer at the right. First: one text file and one person, with the answer “the versions of your editor or cloud folder”. Second: a folder with many files and three people, with the answer “Git, from the first day”. At “backup”, a laptop with a broken disk: the chain in it is gone; at “push”, the same chain is still on GitHub, green.

1. Do you need Git for each file? Two cases help you.
2. You write one text for yourself. Then the versions of your editor or cloud folder are enough.
3. Or you have a project with more files, or with more people.
4. Then you want to know who changed what, and why. So use Git from the first day.
5. And one warning: Git on one laptop is no backup. When the disk dies, the history is gone too.
6. So push your commits to a second place.

### 22. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. Each line comes at its sentence.

1. Some rules keep your work safe.
2. Commit small steps, because then you can undo one without the others.
3. Look at git status before a hard reset, because it shows the work that is not committed.
4. After a mistake, stop and open the reflog, because most lost commits are still in it.
5. Do not paste a reset that you did not read, because Git does not ask if you are sure.
6. Do not reset a commit that the team has. Use a revert, because then all copies still agree.
7. Do not commit a password, because it stays in the history.

### 23. That Tuesday again, and your turn

**Picture:** The line with the six pegs of the opening again. The three photos fall at “away”. The small list of the reflog comes at “reflog”, a mark on HEAD@{1}. At “name” the green label rescue. The three photos go up to their pegs, one after the other, green, with ticks at “again”. Grace, calm. At “never gave”, one empty peg with the note “gift cards”, red. Below, two steps for the viewer: “1. git reset --hard HEAD~1” and “2. git reflog”.

1. Look at the Tuesday of Grace one more time.
2. Again, the line from the web page takes three commits away. But now she does not write them again.
3. She opens the reflog, finds her last commit, gives it a name, and goes back to it.
4. The three photos hang on their pegs again, and the cart is complete.
5. What you committed comes back. An edit that you never gave to Git is gone after a hard reset.
6. Now you: make a test repository with two commits, and go one back with a hard reset.
7. Then get the lost commit back with git reflog.
