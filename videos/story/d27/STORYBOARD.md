# Publish an image safely: storyboard

**Claim:** A tag can move and a commit id cannot, so lock each borrowed step to its commit id.

**The idea:** In the night, a stranger moves the version name of a borrowed step, and the pipeline of the Bookshop prints its key. The wine of the house shows this one time, in steps 5 and 6: the line on the menu stays, and the bottle changes. After that, the story is only the work of Mia: she locks the actions, takes a key that ends with the job, pushes the tag v1.5.0, waits for the yes of Max, and starts the finished image from the registry.

| Real thing | In the story |
|---|---|
| The version name v3 | The line on the menu: the wine of the house |
| The owner moves the name | The cook puts another bottle behind the same line |
| The commit id | The number on one bottle |
| A locked step | The guest orders the bottle by its number |

## Where the comparison stops

1. You can taste a wine and send it back. A step runs at once, with the keys of its job. Step 6 says this.
2. The Bookshop, the action octo-org/link-check, its two commits and the key tea-and-paper-27 are invented. In the lab, the action is a local Git repository. The case of March 2025 is real; its facts come from the GitHub Advisory Database.
3. In the invented case, the job gives the key to each step. In the real case, the bad code read the memory of the machine. So it could find each secret of the job.
4. The invented action, the commits and the image 1.5.0 with its digest are real runs on a laptop, with a local registry in the place of ghcr.io (redo/brief/runs/d27). On GitHub, a practice repository did the release with the version 0.0.1, the wait at the gate, a no, a yes, the refused push, the stars in the log and the pull request of Dependabot (redo/brief/runs/d27/github).
5. gh actions-lock was not installed, so it did not run, and no run on GitHub used a lockfile. The commit ids in the lockfile are the real ones, and its form comes from the documentation and from a public repository of GitHub.
6. A tag of an immutable release cannot move. The page says this. v4 of the login action still moves with each release.
7. The names bookshop-example/shop and version 1.5.0 are examples. The hour of the cloud key is the default of the login action of Amazon.
8. The run that waits and the pull request of Dependabot are drawn as GitHub shows them. The page of the review with its buttons and the settings follow the documentation. The documentation says that a new package is private at first. In our run, the workflow of a public repository made a public one.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Nobody changed a line |  | 42 s |
| 2 | One line in the log is new |  | 37 s |
| 3 | What the long line says |  | 42 s |
| 4 | This really happened |  | 37 s |
| 5 | The wine of the house | Restaurant | 29 s |
| 6 | The same name, another bottle | Restaurant | 32 s |
| 7 | What is a version tag? |  | 42 s |
| 8 | What is a commit id? |  | 36 s |
| 9 | What is a lockfile? |  | 41 s |
| 10 | What is a secret? |  | 38 s |
| 11 | What is the GITHUB_TOKEN? |  | 32 s |
| 12 | What is least privilege? |  | 35 s |
| 13 | A tag starts the release |  | 30 s |
| 14 | What is an environment? |  | 44 s |
| 15 | From the code to the registry |  | 34 s |
| 16 | The full path in one picture |  | 28 s |
| 17 | Look at it from outside |  | 35 s |
| 18 | A key for a cloud: OIDC |  | 39 s |
| 19 | What is Dependabot? |  | 37 s |
| 20 | Pull requests from strangers |  | 29 s |
| 21 | Do you need all this? |  | 27 s |
| 22 | Dos and don'ts |  | 32 s |
| 23 | The name moves, your id does not |  | 35 s |

Total: about 13:32.

### 1. Nobody changed a line

**Picture:** Mia at the tram stop with her phone (mia-phone). The large phone shows a chat of the team, sender “Max”: “Change all our passwords, now.” At “not change” a second message: “Nobody changed a line. The run was green.” with the sign Expected “The same step” (green). At “stranger” the sign Wrong “A stranger's code” (red). Behind the scene, from “another project”: a signpost at a crossing, straight and large, with one sign “v3”. At “name: v3” it points to the left road, with the text “commit 25d5812” (known, calm). At “moved” the sign turns and points to the right road, “commit 18d7642”, which is red. The text on the sign stays “v3”. At “your key” a log stands at the end of the red road, with one long line. At the title the same crossing: in the ground of the left road lies a stone with the long number 25d5812, and the way to it is green. The sign still points to the right, but nobody follows it.

1. On your way to work, a colleague writes: change all our passwords, now.
2. Your team did not change one line, and the pipeline that publishes your shop was green.
3. But one step in it comes from another project. Your pipeline asks for it by a name: v3.
4. In the night, a stranger moved this name to other code. The name stayed the same.
5. This code printed your key into a log that each person on the internet can read.
6. To publish an image, the package of your app, you must know which code runs, and with which key.
7. In this video, you publish an image with a small key, a person who says yes, and fixed steps.

### 2. One line in the log is new

**Picture:** Mia at the left with her laptop. Terminal, folder bookshop, branch main. At “asks Git”: `git log --oneline --since=yesterday`, and no output; a small note “no commit”. At “two runs” the page of GitHub with the workflow “nightly”: two runs under each other, “last night” and “the night before”, both with a green tick, and at “same commit” both with the same id 646bee9. Then the terminal: `gh run view --log`. Two short logs beside each other, title “the night before” and “last night”: both have `✓ Check the links` and `link-check: no fault`. At “long line” the right one gets a third line, `ZEdWaExXRnVaQzF3WVhCbGNpMHlOdz09Cg==`, with a red mark. At “no message” a grey, quiet bell.

1. Mia is a developer, and she looks after the Bookshop. She opens her laptop.
2. What did the team change since yesterday? She asks Git, and the answer is empty.
3. The pipeline publishes an image each night. The last two runs are both green.
4. Both used the same commit. So both must do the same work.
5. But in the log of last night, one step says more than in the night before.
6. Under the step that checks the links stands a long line of letters.
7. The step did its work, so the run is green, and nobody got a message.

### 3. What the long line says

**Picture:** Terminal, large. At “two times” the command `echo ZEdW... | base64 -d | base64 -d` in two lines (see commands.txt), and at “tea and paper” its output `tea-and-paper-27`, marked in red. At “registry” a shelf with boxes (the images of the shop) and the sign “registry”, with a lock; the key `tea-and-paper-27` hangs at the lock. At “false shop” a grey hand puts a red box with the name “shop” onto the shelf. At “invalid” the key breaks in two, with a green tick “old key: invalid”. At “another project” two folders: “Bookshop” and “octo-org/link-check”, with an arrow from the second one into the workflow. At “v3” the editor line `uses: octo-org/link-check@v3`, only `v3` marked. At “not secret” a second line under the coded text: no key, each person can turn it back.

1. The line is coded: the text has another form, so that a person cannot read it.
2. Coded is not secret. This form needs no key, so each person can turn it back.
3. Mia decodes it two times, and now it is clear: tea and paper twenty-seven.
4. This is the key of the registry, the store for the images of the shop.
5. With this key, a stranger can put a false shop into the store.
6. So Mia does the quick thing first: she makes the old key invalid.
7. Then she asks: who wrote this line? The step comes from another project.
8. And her workflow asks for this step by a version name: v3.

### 4. This really happened

**Picture:** A calm page with a line of time. Head: “March 2025”. A card “A well-known step” with a row of its version tags; at “moved” all the tags turn from many different grey commits to one red commit. At “twenty-three thousand” a large counter that grows to “more than 23,000 projects”. At “memory” a machine (rack) with small keys in it, and at “into the log” coded lines come out into a paper. At “public” an open page with many eyes, at “private” a closed page with a few members. At “next day” the tags turn back, green, but the log with the coded lines stays there, red. Small source line at the foot: “GitHub Advisory Database, CVE-2025-30066”. Do not write the name of the real project.

1. Is this only a story? No. In March of twenty twenty-five, it happened to a well-known step.
2. More than twenty-three thousand projects used it.
3. A stranger moved many of its version names to one bad commit.
4. So the next run of each project with such a name started the bad code.
5. It looked for secrets in the memory of the machine, and wrote them into the log.
6. In a public project, everybody can read this log. In a private one, only its members can.
7. On the next day, the names were right again. But a key that was public stays public.

### 5. The wine of the house

**Picture:** Soft 3D: a small restaurant in the evening. A guest at a table, a menu stands on it, the cook at an open shelf with bottles. At “menu” the menu comes near: three wines with names, and at “top” the first line “Wine of the house”. At “for years” the same glass comes three times, each time with a small green tick. At “not name a bottle” a thin line goes from the menu line to a place on the shelf, and in this place stands one bottle. At “change the bottle” the cook takes the bottle out, and the place is empty for a moment. The menu does not change.

1. Think of a small restaurant. The menu has some wines, and each one has a name.
2. At the top stands one more line: the wine of the house.
3. A guest orders it for years. It is always good, so nobody asks what is in it.
4. But this line does not name a bottle. It means: the bottle that the cook puts there.
5. The cook can change this bottle at any time, and the menu stays the same.

### 6. The same name, another bottle

**Picture:** The same restaurant. At “another bottle” a hand puts a bottle of another color (clay red) into the place behind “Wine of the house”. At “same words” the guest points to the same line, and at “different wine” the red glass comes, with a red cross. At “number” the camera goes to the paper on two bottles: “No. 25” and “No. 18”, two different numbers. At “orders” the guest points to a small card “No. 25”, the first bottle comes, with a green tick, although the place behind the menu line still has the red one. At the last sentence the glass goes back to the cook with an arrow, and beside it flat: a step that starts at once with a key in it, with no way back.

1. One evening, another bottle stands behind the same line of the menu.
2. The guest says the same words as always, and gets a different wine.
3. Now look at the paper on the bottle. It has a number, and no other bottle has this number.
4. So the guest orders by the number, and gets this bottle or no bottle at all.
5. One thing is different: you can taste a wine and send it back.
6. A step runs at once, and it has your keys in its hands.

### 7. What is a version tag?

**Picture:** Flat again. A card “action”: “a step from another project”. At “release.yml” the editor with only three lines: `uses: actions/checkout@v7.0.1`, `uses: docker/login-action@v4.7.0`, `uses: docker/build-push-action@v7.4.0`. At “logs in” the second line grows, and its parts are marked one after the other: `uses`, `docker/login-action`, `v4.7.0`. At “puts on a commit” a history of commits (git.js) with a label. Then the terminal. typed: git ls-remote --tags https://github.com/docker/login-action (its second line `v4 v4.7.0 v4.8.0` stands there at once). The three lines of output come. At “the left” the column of ids is marked, at “the right” the column of names. At “same commit” the first and the third id are marked in one color. At the last sentence the label `v4` moves in the history from the commit of v4.7.0 to the one of v4.8.0.

1. Now back to the workflow. A step from another project is called an action.
2. Mia writes a new file, release.yml. It borrows three actions.
3. One of them logs in to the registry. Behind the at sign stands its version.
4. This version is a tag: a name that the owner of the project puts on a commit.
5. With git ls-remote, Mia asks for the tags of this project. She needs no account.
6. At the left stands the commit, and at the right the name.
7. The names v4 and v4.8.0 have the same commit. With each release, the owner moves v4.
8. This is normal work. But a stranger who gets into the project can do it too.

### 8. What is a commit id?

**Picture:** One commit, large: a box with its files, and over it the id `81c6f93d4bc991e510b342a00b419b3bb4efc5c6`, which grows letter by letter to 40 signs with a small counter “40”. At “from the content” lines go from the files and from the commit before into the id. At “one letter” one letter in a file changes, and the full id changes to another one. At “new content” two rows: “tag: v4.7.0” gets a second arrow to a red commit; “id: 81c6f93...” has only one arrow, green, and it stays. At “write the id” the editor line: `uses: docker/login-action@81c6f93d4bc991e510b342a00b419b3bb4efc5c6 # v4.7.0` (two lines on the screen if it is too long), the part after `#` in grey. At “exactly this code” the machine takes the green commit. At the last sentence the older line with `@v4.7.0` and a question mark: “which commit is it now?”.

1. The forty signs at the left are the commit id of this version.
2. Git makes this id from the content: all files, and all commits before.
3. If one letter of the code changes, the id is a different one.
4. So a name can get new content, and an id never can.
5. Mia can write the id into her file, and behind it the version, as a note for people.
6. Then the run takes exactly this code, also when somebody moves the name.
7. With a name alone, GitHub asks in each run: which commit is it now?

### 9. What is a lockfile?

**Picture:** Three action cards, and at “borrow other actions” a fourth, smaller card comes behind one of them (dashed, “for example”). At “lockfile” a file `actions.lock` with a lock sign. At “name and the commit id” the editor shows one part of it: `'docker/login-action@v4.7.0':`, `    commit: 'sha1-81c6f93d4bc9...'`. At “looks at the versions” a loupe over the three `uses` lines. Then the terminal: `gh extension install github/gh-actions-lock` stands there already, typed: gh actions-lock. No output is shown (see the notes). At “finds each action” three lines go from the workflow into the lockfile. At “names stay” the workflow line with `@v4.7.0` at the left, the lockfile at the right, and an arrow from the lockfile to the machine. At the last sentence the label v4.7.0 moves to a red commit in the project of the owner, and the machine still takes the green one from the lockfile.

1. Three actions need three ids, and an action can borrow other actions too.
2. By hand, you do not see them all. So GitHub now has a better way: the lockfile.
3. It is a file with the name actions.lock. For each action, it has the commit id and the name.
4. First, Mia looks at the versions, because the tool locks the commits of this moment.
5. Then she installs the tool one time, and types gh actions-lock.
6. The tool finds each action and writes the file.
7. In the workflow, the names stay, so people can read them. The run takes the ids.
8. When a name moves now, nothing changes in her run.

### 10. What is a secret?

**Picture:** A safe with the sign of GitHub. At “safe” the key `tea-and-paper-27` goes in, with the name `REGISTRY_KEY`. At “asks for the name” the editor line `${{ secrets.REGISTRY_KEY }}` and an arrow from the safe to the machine. At “three stars” a log: `the key is ***`. At “exact text” a sieve in front of the log: it holds `tea-and-paper-27` and, at “simple other forms”, also `dGVhLWFuZC1wYXBlci0yNw==` with the small label “coded one time”; for both, stars come out. At “two times” `ZEdWaExXRnVaQzF3WVhCbGNpMHlOdz09Cg==` goes through the sieve as it is, in red. At “mistake” a green tick beside “a mistake”, at “plan” a red cross beside “a stranger with a plan”. At the last sentence a key with a clock on it.

1. Now the keys. A secret is a value in the safe of GitHub, and not in your files.
2. A workflow gets it only when it asks for its name.
3. If a step prints the secret, GitHub puts three stars into the log.
4. For this, GitHub looks for the exact text, and for some simple other forms of it.
5. The bad step coded the key two times. GitHub did not know this form, so no stars came.
6. The stars help you after a mistake. They do not stop a stranger who has a plan.
7. So the best key is one that opens nothing tomorrow.

### 11. What is the GITHUB_TOKEN?

**Picture:** A machine for one job (rack “job”). At “new one” GitHub makes a small key with a clock and gives it to the machine; its label `GITHUB_TOKEN`. At “accepts it” the shelf “ghcr.io” with its lock, and the small key fits. At “password” the editor with four lines: `registry: ghcr.io`, `username: ${{ github.actor }}`, and the old line `password: ${{ secrets.REGISTRY_KEY }}` changes to `password: ${{ secrets.GITHUB_TOKEN }}` (red, then green). At “deletes” the old key goes out of the safe. At “job ends” the machine goes away, and the small key falls apart. At “next morning” a stranger holds the grey, broken key in front of the shelf, and the lock stays closed.

1. GitHub has such a key: the GITHUB_TOKEN. Nobody must make it or store it.
2. When a job starts, GitHub makes a new key, only for this job and for this project.
3. The registry of GitHub, ghcr.io, takes this key. So Mia does not need the old one.
4. In the file, it takes the place of the password, and she deletes the old secret.
5. When the job ends, the key ends too.
6. If a stranger finds it in the log on the next morning, it opens nothing.

### 12. What is least privilege?

**Picture:** The small key, large, with a list of rights beside it, all empty: “read the code”, “write the code”, “write packages”, “write issues”. At “only the rights” a rule under it: “what the work needs, and no more”. Then the editor grows: `permissions:`, `  contents: read` at “contents, read”: the right “read the code” gets a green tick, the others a grey line. At “publishes” in the job image: `packages: write`, and only here the third right gets a tick. At “links” the step “Check the links” goes out of this workflow into a second file `links.yml`, with a machine of its own. At the last sentence this machine has no key of the registry, and the coded line of the bad step is empty: `Cg==`.

1. What can this key do while the job runs? You decide it.
2. Least privilege means: a key gets only the rights that its work needs.
3. In a workflow, the word for this is permissions.
4. At the top, Mia writes: contents, read. So a job can read the code, and no more.
5. Only the job that publishes gets one more right: packages, write.
6. The check of the links needs no key at all. So it moves to a workflow of its own.
7. If that step gets bad again, it finds no key of the registry.

### 13. A tag starts the release

**Picture:** The editor with the head of release.yml: `on:`, `  push:`, `    tags: ["v*"]`; the old line `cron: "0 2 * * *"` stands beside it in grey and goes away at “not each night”. Then the terminal: `git add .github`, `git commit -m "Release with small keys and fixed steps"` with its first line of output, `git push`. Old lines go away. `git tag -a v1.5.0 -m "The shop shows its version"`, and in the history (git.js) the label v1.5.0 comes to the commit 02c3314. typed: git push origin v1.5.0. Output: ` * [new tag]         v1.5.0 -> v1.5.0`. At “sees the tag” the label flies to GitHub, and the card “release” starts, with the job “image”.

1. When must this workflow run? Not each night, but when Mia says: this is a version.
2. So it starts on the push of a tag whose name begins with a v.
3. She adds the new files, commits them, and pushes them to main.
4. Then she makes the tag with git tag: v1.5.0, with a short text.
5. And with git push origin, she sends this tag to GitHub.
6. GitHub sees the tag, and starts the workflow with the job image.

### 14. What is an environment?

**Picture:** The job “image” with the line `environment: production`. At “gate” a gate comes in front of it, closed. At “settings” the page Settings of GitHub, part Environments: “production”, “Required reviewers: Max”. At “waits” the run of the tag v1.5.0 with the yellow clock, “Status: Waiting”, the yellow bar “production require an approval to start deploying changes” and the job “image” with “production waiting for review”. Max comes in at the right with his laptop. At “reads” the page shows him the tag and the commit “Release with small keys and fixed steps”. At “clicks” the button “Approve and deploy” gets pressed, and the gate opens, green. At “its key” the small key is made only now. At “no rule” a second, small picture: a gate frame with no door, and the job goes through at once, red mark. At “program” two cards side by side: the list of settings of a program, and the gate.

1. But the job does not run yet. One of its lines says: environment, production.
2. An environment is a gate in front of a job, and the gate has its own rules.
3. Be careful with this word. In a program, it is the list of settings. Here, it is a gate.
4. Mia made one rule in the settings of the project: Max must say yes.
5. So the run waits, and the page asks Max for a review.
6. He reads the changes behind the tag, and clicks approve and deploy.
7. Only now does the job start, and only now does GitHub make its key.
8. Without a rule in the settings, the gate is open. So make the rule before the first tag.

### 15. From the code to the registry

**Picture:** The five steps of the job in one column at the left; each one gets its tick when the voice comes to it: “Get the code”, “Read the version”, “Log in to the registry”, “Build and push the image”, “Show the digest”. At the right the thing itself: at “version” the label `v1.5.0` loses its v and becomes `1.5.0`; at “logs in” the small key at the lock of the shelf; at “builds” a shipping container “shop” with the label 1.5.0; at “pushes” it goes onto the shelf ghcr.io. At “digest” a tag of metal on the container: `sha256:2a9676b58fb2...`. At “commit id” two rows: “code → commit id”, “image → digest”. At the last sentence the label 1.5.0 can turn (dashed arrow), and the metal tag stays.

1. The job gets the code of the tag, and reads the version from its name.
2. It logs in with the key of this job.
3. Then it builds the image one time, and pushes it to ghcr.io, the registry.
4. The answer is a digest: a long number that comes from the content of the image.
5. The digest is to an image what the commit id is to the code.
6. Here too, the name can move, and the number cannot.
7. The last step writes the digest on the page of the run.

### 16. The full path in one picture

**Picture:** One picture with three fields from left to right: “Ask”, “Build”, “Store”. Ask: the label v1.5.0, the gate “production”, Max. Build: the machine, the small key GITHUB_TOKEN, the lockfile with three action cards. Store: the shelf ghcr.io, the container with the label 1.5.0 and the metal tag sha256:2a96... Each field lights up at its sentence, and the things in it come one after the other at their words. At the last sentence the label v1.5.0 is marked in blue, and the ids in the lockfile and the digest are marked in green. This is the large picture for the camera.

1. Look at the full path in one picture. It has three parts: ask, build, and store.
2. Ask: Mia pushes a version tag. The environment holds the job, and Max says yes.
3. Build: a new machine gets a key for this job. The lockfile says which actions run.
4. Store: the registry has the image, with its version name and its digest.
5. A name starts the work. Fixed numbers say what runs, and what comes out.

### 17. Look at it from outside

**Picture:** The shelf ghcr.io with the package “shop”. At “sign” the page of the package comes: its name, and an empty place for the sign with a blue ring. At “public” the sign “Public” stands there. At “private” a second, small package beside it has the sign “Private”, and at “settings” a small gear. Then the terminal. typed: docker buildx imagetools inspect (its second line, the name of the image, stands there at once). Output: `Name:      ghcr.io/bookshop-example/shop:1.5.0` and `Digest:    sha256:2a9676b58fb2c6c3...`. At “same digest” the page of the run beside it, with the same number, and both are marked in green. Old lines go away. `docker pull ...` with the line `Status: Downloaded newer image ...`, `docker run ...`, `curl localhost:8000`. Output: `Bookshop 1.5.0`, `Harbour Lights: 20.00, now 18.00 dollars`, `The Night Train: 15.00, now 13.50 dollars`. At the last sentence `1.5.0` is marked, and a small Max with a tick beside it.

1. Can other people get the image now? Mia opens the page of the package, and looks at its sign.
2. It says public. In a different project it can say private, and you change it in the settings.
3. Then she asks the registry from her laptop, with docker buildx imagetools inspect.
4. It is the same digest as on the page of the run. So it is the same image.
5. She gets it with docker pull, and starts it with docker run.
6. The page of the shop says one point five point zero. To this version, Max said yes.

### 18. A key for a cloud: OIDC

**Picture:** The machine at the left with its small key, a cloud at the right with a lock. At “does not know” the small key does not fit. At “store a cloud key” an old, large key in the safe, with a calendar of many months, red mark. At “stores nothing” this key goes out of the safe, green. At “signed paper” a paper with the stamp of GitHub goes from the machine to the cloud. At “stand” its two lines: `repository: bookshop-example/shop`, `environment: production`. At “compares” the cloud holds its own rule beside it, and two ticks come. At “one hour” a small key with the clock “1 h” goes back to the machine. At “long name” the label “OpenID Connect”, at “public key” the public key of GitHub in the cloud.

1. One day, the pipeline must also start the shop in a cloud, for example at Amazon.
2. But the key of the job is for GitHub. The cloud does not know it.
3. Many teams store a cloud key as a secret, and it is good for months.
4. With OIDC, you store nothing. The job shows the cloud a signed paper from GitHub.
5. The long name is OpenID Connect. The cloud checks the signature with the public key of GitHub.
6. On this paper stand the project and the environment.
7. The cloud compares them with its own rule. Then it gives the job a key for one hour.

### 19. What is Dependabot?

**Picture:** The lockfile with `docker/login-action@v4.7.0`, and dust or a calendar on it at “old”. At “Dependabot” its sign and a card: “each week: is there a new version?”. At “pull request” a page of GitHub: the title “Bump docker/login-action from 4.7.0 to 4.8.0”, and under it a diff with two files: `release.yml`: - `@v4.7.0` red, + `@v4.8.0` green; `actions.lock`: - `sha1-81c6f93...` red, + `sha1-8aa5831...` green. At “seven days” the editor with `cooldown:`, `  default-days: 7`, and a row of seven days. At “after one day” the bad commit of the true story is found at day one, and it never gets to the project. At the last sentence Mia reads the pull request, green tick.

1. Fixed steps have a price: they get old. A repair does not come by itself.
2. Dependabot is a helper of GitHub. Each week, it looks for new versions.
3. If it finds one, it opens a pull request, with the new commit id and the new version.
4. It changes the workflow and the lockfile together.
5. Mia adds one rule: a new version must be seven days old.
6. People often find a bad version in this time. In the true story, it took about one day.
7. So new code comes as a change that you can read, and not in the night.

### 20. Pull requests from strangers

**Picture:** A public project with an open door. At “new code” a stranger brings a pull request with a file `test_app.py`. Two ways under each other. First way, at “pull_request”: the machine starts the code of the stranger, the safe is closed, the key can only read; green tick “no secrets”. Second way, at “pull_request_target”: the machine has the open safe with keys; at “starts the code” the code of the stranger runs in this machine, and the keys go to the stranger, red. At the last sentence the first way stays, and in the second way the code of the stranger gets a red stop.

1. One door is still open. In a public project, everybody can send a pull request with new code.
2. With the event pull_request, GitHub tests this code, but the run gets no secrets.
3. A second event has almost the same name: pull_request_target. Its run gets the secrets.
4. If such a run starts the code of a stranger, this code can read your keys.
5. So use pull_request for your tests, and never start strange code in the other one.

### 21. Do you need all this?

**Picture:** Four questions as four rows, each with its answer, one after the other. “A private test image?” → “docker push from your laptop”. “No secret in the pipeline?” → “a version name of a project that you trust”. “A secret in the pipeline?” → “the lockfile”. “Other people start your image?” → “the gate, and a person”. The first two answers have a light, calm color, the last two are blue.

1. Do you need all this for each project?
2. You need a private image for a test? Then a push from your laptop is enough.
3. Your pipeline has no secret? Then a version name is good enough, if you trust the owner.
4. From the first secret on, lock the actions. It is one command and one file.
5. And if other people start your image, add the gate and a person who says yes.

### 22. Dos and don'ts

**Picture:** Two columns, dos in green at the left, don'ts in red at the right, three rows each. Each row comes at its sentence, with its reason under it in small text: “Lock each action / a name can move”, “Small rights for each job / a bad step has what the job has”, “A person before a release / a wrong tag is quick to push”, “No secret in the log / the stars do not know each form”, “No key for years / a key for one job is enough”, “Not only the green tick / it does not say what a step did”.

1. Do lock each action, because a name can move.
2. Do give each job small rights, because a bad step has all that its job has.
3. Do ask a person before a release, because a wrong tag is quick to push.
4. Do not print a secret, because the stars do not know each form.
5. Do not store a key for years, if a key for one job is enough.
6. Do not trust only the green sign. It does not say what a step really did.

### 23. The name moves, your id does not

**Picture:** Mia at the tram stop again, in the evening, with her phone; it shows the run “links” with a green tick. Beside it the crossing of the opening: the sign v3 turns to the red road again at “moves”, and at “lockfile” the way goes over the stone 25d5812 on the left road, green. At “no key” the log of the step with only `link-check: no fault`. At “A tag can move” the claim as two short lines: “tag: can move”, “commit id: cannot”. At “uses” an editor with the three marks: `uses: ...@v4`, `uses: ...@v3`, `uses: ...@v7`, and at “Lock them” a lock comes on each line.

1. Again, a stranger moves the name of a step in the night.
2. But this time, the run takes the commit id from the lockfile. The new code never starts.
3. And this job has no key of the registry, so nobody can steal it here.
4. A tag can move, and a commit id cannot. So lock each borrowed step to the id of its commit.
5. Today, look for the word uses in your workflow files.
6. How many of these lines have only a name? Lock them, and begin with the file that has a secret.
