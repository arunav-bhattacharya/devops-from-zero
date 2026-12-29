# Read an API to its last page: storyboard

**Claim:** An API gives one page, not the full list. Ask for the next page until no next page comes.

**The idea:** Zoe needs all repositories of the Fjord Shop, because each one has a faulty library. Her script reads the first page of the GitHub API, gets thirty names and the code 200, and stops. An order on the telephone shows the parts one time, in steps 3 and 4: ask, listen, ask for more, hang up, call again. After that, the story is only the work of Zoe: she finds the header Link, follows it to the last page, sets a time limit, and tests it with a stand-in.

| Real thing | In the story |
|---|---|
| The request | The question on the telephone |
| One page of the answer | The lines that the supplier reads in one go |
| The link to the next page | “Are there more?” |
| The time limit | The shopkeeper hangs up when nobody speaks |
| A retry after a wait | The line is busy, so the shopkeeper calls again later |

## Where the comparison stops

1. A person on the telephone tells you that more lines come. An API writes it only in a header, or in a field, and a script that does not look there sees no hint. Step 4 says this.
2. The Fjord Shop, its attack, the three weeks and the 112 repositories are examples. No company with the name fjord-shop was on GitHub when we looked.
3. Each terminal line comes from a real run (redo/brief/runs/d16) against a stand-in on the test Mac (labs/repo-list/stand_in.py). The film shows the address api.github.com, because the story is about GitHub. The stand-in copies the form of the real answers, which we read from the public API: 30 entries, 100 at most, the header Link.
4. The request says sort=created. Without it, GitHub gave the oldest repositories first in our test, but its documentation says the newest first. So the wish in the address is necessary for this story.
5. The 1,200 photos are in moto, a stand-in for AWS, not in a real account. The limit of 1,000 is in the documentation of AWS.
6. A time limit of Python counts the silence, not the full time of the download. The page says this.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The list that stopped at thirty |  | 45 s |
| 2 | The job of Zoe |  | 39 s |
| 3 | The order on the telephone | Order | 24 s |
| 4 | Nobody speaks, or the line is busy | Order | 27 s |
| 5 | What is an API? |  | 41 s |
| 6 | What is a status code? |  | 31 s |
| 7 | What is a page? |  | 38 s |
| 8 | The code that asks one time |  | 27 s |
| 9 | What is a header? |  | 29 s |
| 10 | What is a token? |  | 34 s |
| 11 | The header Link |  | 35 s |
| 12 | Ask until no next page comes |  | 36 s |
| 13 | One hundred on one page |  | 30 s |
| 14 | The full list |  | 25 s |
| 15 | What is a time limit? |  | 35 s |
| 16 | What is a retry? |  | 36 s |
| 17 | When a second call does not help |  | 34 s |
| 18 | A stand-in for GitHub |  | 38 s |
| 19 | The test finds the old fault |  | 29 s |
| 20 | Three green tests |  | 33 s |
| 21 | The same trap at AWS |  | 34 s |
| 22 | When is one request enough? |  | 34 s |
| 23 | Dos and don’ts |  | 45 s |
| 24 | The list again, and your turn |  | 40 s |

Total: about 13:37.

### 1. The list that stopped at thirty

**Picture:** Zoe in a library with a laptop (zoe-library). Her screen is a black terminal: “gh_repos: 30 repositories” at “thirty”, then a task “Repair the library: 30 of 30” with a green tick at “closes”. At “breaks” a red line “photo-import: a stranger was in” comes. At “count” the page of the company on GitHub with “Repositories 112”. Signs: Expected “112 repositories” (green), Wrong “Only 30” (red). Behind the scene, at “first of four pages”: a ring binder, straight and large, open at page 1 of 4 with the number 30. Pages 2, 3 and 4 stick together, and in red on their edge stands “82 not read”. At the title the cure: all four pages lie open side by side, 30, 30, 30 and 22, and the sum 112 in green.

1. One library has a fault that lets strangers in, and all code of your company uses it.
2. So your script asks GitHub for the list of all repositories, and thirty names come back.
3. Your team repairs these thirty, and closes the task.
4. Three weeks later, somebody breaks into an old service that still has the faulty library.
5. You count on the website of GitHub: the company has one hundred and twelve repositories.
6. The answer to your script was only the first of four pages, and nobody saw it.
7. This is how an API, a door for programs, gives a long list: page by page.
8. In this video, you read an API to its last page, set a time limit, and test with no network.

### 2. The job of Zoe

**Picture:** Zoe at the left. At “library” a small box “image library 2.3” with a red mark, at “newer” a green box “2.4” takes its place (example numbers). At “repository” a row of folders with the names of services. Then the black terminal in the folder repo-list: uv run gh_repos.py fjord-shop > repos.txt, output “gh_repos: 30 repositories”. The parts of the command get a mark at their word. Then grep photo-import repos.txt: no output, and an empty line with a red cross at “no line”.

1. This happened to Zoe, an engineer of the Fjord Shop, an online shop.
2. A library is ready code that other people wrote. The repair is a newer version of it.
3. The code of each service is in its own repository, so each repository needs the new version.
4. Zoe starts her script with uv, and gives it the name of the company on GitHub: fjord-shop.
5. The names go into a file, repos.txt. One line stays on the screen: thirty repositories.
6. After the attack, she looks for the old service, photo-import, in this file. No line comes back.
7. So it was never on the list of the team.

### 3. The order on the telephone

**Picture:** Soft 3D: at the left a shopkeeper at a table with a telephone and a sheet of paper. At the right a supplier in a storeroom, with a telephone and a long list on several sheets. At “first lines” three lines go from the supplier to the paper of the shopkeeper. The supplier stops, and the hand rests on the next sheet. At “more” a question goes to the right, and three more lines come. At “that is all” the last sheet is empty, and the paper of the shopkeeper gets a green tick.

1. Think of a shopkeeper who calls a supplier: which of my orders are still open?
2. The supplier has a long list, and reads the first lines. Then the supplier stops.
3. The shopkeeper asks: are there more? And the supplier reads the next lines.
4. So it goes on, until the supplier says: that is all.
5. Only now is the paper of the shopkeeper complete.

### 4. Nobody speaks, or the line is busy

**Picture:** The same scene. At “nobody speaks” the supplier is away from the telephone, a clock beside the shopkeeper moves, and the shopkeeper hangs up. At “busy” a busy sign on the line, a short wait, and a second call that works. At “person” a speech mark of the supplier: “there are more”. At “program” the supplier goes away, and a letter stands in this place with a very small line at its top edge: “page 2 follows”. The small line gets a mark at “look”.

1. Some calls go wrong. When nobody speaks for a long time, the shopkeeper hangs up.
2. Or the line is busy. Then the shopkeeper waits a little, and calls again.
3. A person on the telephone tells you that more lines come.
4. An API writes it only in a small place beside the list, and gives no other sign.
5. So a script must look at this place, or it stops after the first lines.

### 5. What is an API?

**Picture:** Flat again. At the right GitHub with its known sign and two doors: a wide one “website” with a person, a narrow one “API” with the file gh_repos.py. At “request” an arrow goes from the script to the door API, with the address api.github.com/orgs/fjord-shop/repos below it. At “sorted” the end of the address, ?sort=created, gets a mark. At “JSON” the answer comes back: one entry with "name": "accounts-tools" and "created_at": "2026-10-20". At the end three more doors: AWS, a payment service, a chat. Sentence 3: the three words of API stand below the two doors.

1. The supplier of Zoe is GitHub, and her script talks to the API of GitHub.
2. The website of GitHub is the door for people. The API is the door for programs.
3. API is short for application programming interface. An interface is a place where two sides meet.
4. A program sends a request to an address. This one means: the repositories of fjord-shop.
5. At its end stands a wish: sorted by the day of creation, the newest repository first.
6. The answer is JSON, with one entry for each repository: its name, its day, and more.
7. You meet such doors in each job: the cloud has one, and so have a payment service and a chat.

### 6. What is a status code?

**Picture:** One answer as an envelope, with a large number on it. Three cards come one after the other, each at its number: 200 “a good answer” (green), 404 “nothing at this address” (red), 502 “a server on the way has a problem” (red). Then the answer to the script of Zoe with 200 and a green tick. At “full list” a question mark stands beside the tick, and a small text comes: “30 entries. All of them?”.

1. With each answer comes a status code: one number that says how the request went.
2. Two hundred means: the request was good, and this is the answer.
3. Four hundred and four means: nothing stands at this address.
4. Five hundred and two means: a server on the way has a problem now.
5. The script of Zoe got a two hundred, so nobody asked a question.
6. But two hundred says only that this answer is good. It does not say that the list is complete.

### 7. What is a page?

**Picture:** One big picture: 112 small squares in a long row, the newest at the left. At “pieces” the row breaks into four pages with a number on each: 30, 30, 30, 22, each at its word. A request goes to page 1 only, and page 1 turns blue. At “photo import” one square in page 4 gets a red mark and the number 104. At “eighty-two” pages 2, 3 and 4 turn red, with the sum 82.

1. A long list costs a server much work, so an API gives it in pieces. One piece is a page.
2. GitHub puts thirty entries on one page, if you ask for no other number.
3. So the list of Zoe has four pages: thirty, thirty, thirty and twenty-two.
4. Each page needs a request of its own. The script sent one request, so it read one page.
5. The newest repositories come first, and photo-import is old: it is number one hundred and four.
6. So it stands on the last page, with a red mark now.
7. Eighty-two names were missing, and no error said so.

### 8. The code that asks one time

**Picture:** The editor with the real function all_repos of gh_repos.py (steps/1-one-page.py): “def all_repos(org):”, “repos, link = ask(f"{API}/orgs/{org}/repos?sort=created")”, “return repos”. A mark goes with the voice: the name, then the line with ask, then the word repos, then the word link, then return. At “nobody uses” the word link gets a red ring.

1. Now Zoe opens the code of her script.
2. The function has a good name, all_repos. But it does not do what its name says.
3. Its first line sends one request, and takes two things out of the answer: the entries, and a link.
4. The next line gives the entries back, and the function ends.
5. Nobody uses the link. This is the small place beside the list, where the script did not look.

### 9. What is a header?

**Picture:** The answer as a tall sheet. Its lower part is large: “body”, with the JSON. Its upper part is small: “headers”, with three real lines that come one after the other: “content-type: application/json”, “x-ratelimit-remaining: 59”, “link: ...” (the text of link stays covered). At “request” a second, smaller sheet goes the other way, from the script to GitHub, with one empty header line. At “scripts” a mark stands only around the body, and the headers turn grey.

1. An answer has two parts. The large one is the body, with the JSON.
2. Above it stand the headers: short lines, each with a name and a value.
3. One header says which form the body has. Another one says how many requests you have left.
4. A request has headers too. With them, a program says who it is and what it wants.
5. Many scripts read only the body, so they never see a hint in the headers.

### 10. What is a token?

**Picture:** At the left Zoe’s terminal as a box “environment” with one line: GITHUB_TOKEN = •••••••• (the value is always covered). At the right the door API of GitHub, closed, with the label “private”. At “header” the request sheet of step 9 fills its empty line: “Authorization: Bearer ••••••••”, and the door opens. At “public” the same request without the line gets an answer with the code 200 and an empty list. At “code” the file gh_repos.py: a key inside it gets a red cross, and the same key in the environment gets a green tick.

1. The repositories of the Fjord Shop are private, so GitHub must know who asks.
2. For this, Zoe has a token: a long secret text, the key of her script.
3. The script sends it with each request, in the header authorization.
4. Without a token, GitHub shows only public repositories. This too is a short list with no error.
5. The token stands in the environment: the values that a terminal gives to each program it starts.
6. It never stands in the code, because then each person who reads the code has the key.

### 11. The header Link

**Picture:** The black terminal. typed: curl -sI -H "Authorization: Bearer $GITHUB_TOKEN" \ and the address, then | grep -i '^link'. Marks at “curl”, “headers”, “token”, “grep”. The real output, one long line that wraps: link: <https://api.github.com/organizations/112/repos?sort=created&page=2>; rel="next", <...&page=4>; rel="last". Below the terminal the line stands large as an anatomy in two rows: address with page=2 and the word next (green), address with page=4 and the word last. At “each answer” the covered line of step 9 opens.

1. Zoe wants to see the headers with her own eyes. She uses curl, a program that sends one request.
2. With these options, curl sends her token and shows only the headers.
3. Then the program grep keeps only the line that begins with link.
4. The line has an address, with page two at its end. Beside it stands the word next.
5. A second address has page four at its end. Beside it stands the word last.
6. So GitHub said it in its first answer: more pages come, and this is the address of the next one.

### 12. Ask until no next page comes

**Picture:** The editor with the new function all_repos (steps/2-all-pages.py), seven lines: repos = [], url = ..., while url:, page, link = ask(url), repos += page, url = next_page(link), return repos. A mark goes with the voice. Beside the code the four pages of step 7: at each turn of the loop the next page opens, its number goes into a sum: 30, 60, 90, 112. After page 4 the box “next address” is empty, and the loop ends with a green tick.

1. Now the script can do the same as the shopkeeper: ask until the end.
2. At the start, the list is empty, and the address is the one of the first page.
3. The word while means: as long as an address is there, do these lines again.
4. The script asks, puts the entries of this page into the list, and takes the next address.
5. On the last page, the header has no next address. So the loop ends, and the list is complete.
6. Zoe does not count the pages. GitHub tells the script where to go, and when to stop.

### 13. One hundred on one page

**Picture:** The row of 112 squares again with four pages. In the address “&per_page=100” comes at “hundred”. The three edges between the pages go away, and one new edge comes after square 100: two pages, 100 and 12. At “enough” the loop is covered, and only the first page is blue. The red square 104 stands directly behind the edge. At “loop” the edge opens and both pages are blue, 112 in green.

1. Four requests for one list are more than Zoe needs.
2. So she adds one more wish to the address: one hundred entries on each page. GitHub gives no more.
3. Now the same list has only two pages: one hundred names, and twelve.
4. Is one large page enough, with no loop? No.
5. The old service is number one hundred and four, so it is on page two.
6. A larger page only moves the edge. The loop reads past it.

### 14. The full list

**Picture:** The terminal. typed: uv run gh_repos.py fjord-shop > repos.txt. Output: gh_repos: 112 repositories, green. Then grep -n photo-import repos.txt, output 104:photo-import, green. Beside it the four pages of the binder as the file repos.txt with its 112 lines; line 104 gets a green mark. At “read on” the old number 30 stands small and grey above the 112.

1. Zoe starts the new script, with the same command as before.
2. This time, the line says: one hundred and twelve repositories.
3. Then she looks for the old service again. The option n shows the number of the line.
4. And grep finds photo-import, on line one hundred and four.
5. The company, the key and the API are the same. Only the script is different: it read on.

### 15. What is a time limit?

**Picture:** The script at the left, a server at the right (a rack). A request goes to the server at “takes”, and no answer comes back. A clock between them runs, 10, 40, 100 seconds, and the script stands still. At “pipeline” a pipeline step with a turning ring that does not end. At “limit” the editor line “TIME_LIMIT = 10” and “urlopen(request, timeout=TIME_LIMIT)”. The clock starts again and stops at 10. The terminal: gh_repos: no answer after 10 seconds, then echo $? and 2.

1. The list is complete, but the script has one more weak place: it waits.
2. A server can take a request, and then send nothing back.
3. Zoe tries it with a test server. After one hundred seconds, her script still waits.
4. Python sets no limit here. In a pipeline, such a script blocks the job, and shows no error.
5. A time limit is the longest time that you wait for an answer. Zoe sets it to ten seconds.
6. Now a clear line comes: no answer after ten seconds. And the exit code is two, a failure.

### 16. What is a retry?

**Picture:** The script and GitHub, with a line between them. First request: the answer is a red 502. A small clock, 1 second, then the second request: 200, green. At “fails again” the plan as a row of four tries with the waits between them, each longer: 1 s, 2 s, 4 s, as gaps that grow. Then the terminal: uv run gh_repos.py fjord-shop > repos.txt, output gh_repos: code 502, new try in 1 s, then gh_repos: 112 repositories.

1. Some failures go away after a moment, such as a five hundred and two.
2. A retry is a second call after a short wait, the same as with a busy telephone.
3. The script waits one second, and asks again.
4. If this fails too, it waits two seconds, and then four.
5. Each wait is longer, so a server with too much work gets time.
6. Zoe tries it. The first line shows the failure, and the second one shows the full list.
7. After four tries, the script stops and says so. A retry has an end too.

### 17. When a second call does not help

**Picture:** Two columns. Left, “ask again”: the cards 502 and 429. Right, “stop at once”: the cards 404 and 401. Each card falls into its column at its word. The terminal under it: uv run gh_repos.py fjord-shopp, with the double p marked red, output gh_repos: code 404: no such organisation, or the token cannot see it. At “counts” a meter with “60 an hour, no token” and “5,000 an hour, with a token”. At “how long” the header line “retry-after: 30” on the answer (example number).

1. A second call helps only when the answer can change.
2. Zoe writes the name of the company with a wrong letter. The code is four hundred and four.
3. The same question gets the same answer, so the script stops at once, with a clear message.
4. Another code is four hundred and twenty-nine. It means: too many requests.
5. GitHub counts them. With a token, you have five thousand in one hour, and without one only sixty.
6. If the answer says how long to wait, the script obeys, and does not ask before.

### 18. A stand-in for GitHub

**Picture:** At the left the script gh_repos.py, at the right GitHub with its sign. At “network”, “key” and “many pages” three small cards come, each with a red mark. At “stand-in” GitHub goes away, and a small box “stand-in” comes to its place, with two cards in it: answer 1 “shop-api, checkout-api, next: page 2” and answer 2 “photo-import, no next”. The script asks two times, and each card goes to it. The place and the line to the script do not change.

1. How does Zoe know that the script is still right after its next change? She writes a test.
2. But a test with the real GitHub needs the network, a key, and a company with many pages.
3. And GitHub does not send a five hundred and two when you want one.
4. So a stand-in takes its place: a small piece of code with answers that Zoe wrote before.
5. Programmers also call it a mock.
6. Her first answer has two names and a next address. Her second answer has one name, and no address.
7. The script asks as always, and does not see a difference.

### 19. The test finds the old fault

**Picture:** The terminal. typed: uvx pytest -k next_page -v. The real output, shortened: test_gh_repos.py::test_next_page FAILED, then E  Right contains one more item: 'photo-import', then 1 failed. Beside it the two answers of the stand-in: the old script takes answer 1, and answer 2 stays there. Expected: three names, got: two names. The red test gets a green tick beside it at “good”: the fault is visible.

1. First Zoe tries the test with her old script. A good test must find the old fault.
2. The tool uvx gets pytest and starts it. The option k takes only the test for the next page.
3. The test expects three names, but the old script gives two.
4. And pytest says which one is missing: photo-import, the name on the second page.
5. A red test is good news here. It finds in one second what nobody saw for three weeks.

### 20. Three green tests

**Picture:** The terminal: uvx pytest -v. Three real lines, one after the other, each at its sentence: test_next_page PASSED, test_bad_gateway PASSED, test_not_found_is_final PASSED, then 3 passed. Beside each line its answers of the stand-in: 1, 2; then 502, 1, 2; then 404 with answers 1 and 2 that nobody takes. At the end a pipeline step “tests” with a green tick.

1. Now she puts the new script in its place, and starts all three tests.
2. In the first one, the script reads two pages and gives three names. It is green.
3. In the second one, the stand-in sends a five hundred and two first. The script asks again.
4. In the third one, a four hundred and four comes, and the script must not ask again.
5. All three are green, with no network and no real wait.
6. The tests stay beside the script, so the pipeline can run them after each change.

### 21. The same trap at AWS

**Picture:** AWS with its known sign, and a bucket “fjord-photos” with 1,200 small photos. The first call takes 1,000 of them, and a line “IsTruncated: True” comes on the answer at “cut”. The other 200 stay in the bucket, red. Then the editor with s3.get_paginator("list_objects_v2"): the second page comes, and the 200 turn green. The terminal: one call:  1000 photos, more: True, and all pages: 1200 photos.

1. Other doors have the same trap. The Fjord Shop keeps its photos at AWS, in a bucket.
2. In this test, the bucket has one thousand two hundred photos.
3. One call for the list gives one thousand of them, and the code is two hundred again.
4. Here the hint is a field in the body: IsTruncated. It means that the list is cut.
5. The Python library for AWS, boto3, has a ready loop for this: a paginator.
6. It asks for page after page, and now all one thousand two hundred photos are there.

### 22. When is one request enough?

**Picture:** One question large at the top: “Can the answer grow?”. Below two ways. Left “no”: the address /repos/fjord-shop/photo-import, one entry, one request, a clock for the time limit, green. Right “yes”: the address /orgs/fjord-shop/repos, four pages and the loop. At “today” a list with 20 entries on one page, at “next year” it grows over the edge at 30, and the part behind the edge is red. At the end the line gh api --paginate.

1. Does each call need this loop? Ask one question: can the answer grow?
2. You ask for one repository by its name. This is one entry, now and later.
3. So one request with a time limit is enough.
4. Or you ask for a list: repositories, users, orders, photos. A list grows, so it needs the loop.
5. Today it has twenty entries, and one page is enough. Next year it has forty, and no error comes.
6. For a list that you need one time, the tool of GitHub, gh, has a ready option: paginate.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. The last sentence gets a line of its own below the two columns.

1. Some rules help you with each API that you call.
2. Follow the next address to the end, because the first page looks like a complete list.
3. Set a time limit for each request, because a silent server gives no error.
4. Test page two with a stand-in, because a small company has only one page.
5. Do not put a token into the code, because the code goes to more people than the key.
6. Do not call again after a four hundred and four, because the answer stays the same.
7. Do not trust a round number, such as thirty or one hundred. It is often the size of a page.
8. And write the number of entries at the end, so a person can compare it.

### 24. The list again, and your turn

**Picture:** The scene of the opening again: the same terminal, now with “gh_repos: 112 repositories”. The task “Repair the library: 112 of 112” with a green tick, and photo-import with the new version, green. The website of GitHub beside it, also 112. Then the ring binder, small, with its four open pages. Below two steps for the viewer: “1. Find a list request in your code” and “2. Look for its second page”.

1. Look at the job of Zoe one more time, now with the new script.
2. The script reads to the last page, and the list has one hundred and twelve names.
3. Zoe compares this number with the website. The two are the same.
4. Line one hundred and four is photo-import, so the old service gets the new version too.
5. An API gives one page, not the full list. Ask for the next page until no next page comes.
6. Now search your own scripts for a request that gets a list.
7. Then look for the line that asks for page two. No such line? Then you know what to do.
