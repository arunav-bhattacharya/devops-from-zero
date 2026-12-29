# Release to a few customers first: storyboard

**Claim:** Give a new version to a few customers, compare them with the others, and only then give it to all.

**The idea:** Tom looks after Wheelhouse, an online shop for bicycle parts. A new payment page went to all customers at the same moment, and its button is dead on old phones. No error came, because the old browser stops before it sends anything. A cook who gives a new soup to one table first shows the cure one time, in steps 7 and 8. After that, the story is only the work of Tom: he plays the release again on his laptop, with two versions behind nginx, a weight, a cookie, two groups in one table, the question of chance, and the way back. Then come the weights of Kubernetes, blue-green, and a switch in the code.

| Real thing | In the story |
|---|---|
| The new version | The new soup |
| The new group | The one table that gets it first |
| The old group | The other tables with the old soup |
| Payments of each hundred tries | How many plates come back empty |
| Back to the old version | The kitchen brings the old soup again |

## Where the comparison stops

1. The cook can ask the guests. A customer with a dead button says nothing and leaves. Step 8 says this.
2. Weight, cookie, hash and flag have no partner in the restaurant. Steps 11 to 15 and 27 to 29 show them flat.
3. The customers of the lab are a script. It decides who has an old phone (8 of 100) and who goes away (2 of 100). These two numbers are examples. The old phone of the script stops when the page has crypto.randomUUID. Step 16 says that a script plays the customers.
4. The terminal lines come from a real run with Docker Compose and nginx 1.28 (redo/brief/runs/d76/film.log). It is one of three runs. The new group had 96, 110 and 109 customers, and its success rate was 86.5, 90.9 and 90.8. The film shows the last run.
5. The number of customers a day, the invoices, the office and the two days are examples of the story.
6. The HTTPRoute of step 24 is from the documentation of the Gateway API. It does not run in this lab.
7. The faster search and the new prices of steps 26 and 28 are only in the story. The lab has the button and its flag.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A button that does nothing |  | 45 s |
| 2 | What is a live system? |  | 40 s |
| 3 | One payment is two requests |  | 40 s |
| 4 | Why does no error come? |  | 37 s |
| 5 | The question that nobody asked |  | 32 s |
| 6 | What is a success rate? |  | 33 s |
| 7 | One table gets the new soup | Restaurant | 29 s |
| 8 | The soup and the shop | Restaurant | 29 s |
| 9 | What is a canary release? |  | 32 s |
| 10 | Two versions side by side |  | 27 s |
| 11 | What is a weight? |  | 35 s |
| 12 | When does the wheel turn? |  | 35 s |
| 13 | What is a cookie? |  | 30 s |
| 14 | From a number to a group |  | 40 s |
| 15 | Two lines for nginx |  | 31 s |
| 16 | Two thousand customers |  | 27 s |
| 17 | Two groups in one table |  | 34 s |
| 18 | Is it only chance? |  | 33 s |
| 19 | A large group is calm |  | 42 s |
| 20 | Decide before you look |  | 49 s |
| 21 | Back in seconds |  | 37 s |
| 22 | Who did not pay? |  | 35 s |
| 23 | The repair, in three steps |  | 32 s |
| 24 | The same in Kubernetes |  | 33 s |
| 25 | What is blue-green? |  | 38 s |
| 26 | Three changes in one release |  | 32 s |
| 27 | What is a feature flag? |  | 37 s |
| 28 | On for five, off for all |  | 31 s |
| 29 | What does a flag cost? |  | 35 s |
| 30 | When is it enough? |  | 28 s |
| 31 | Dos and don’ts |  | 39 s |
| 32 | Lamp is paid, and your turn |  | 37 s |

Total: about 18:36.

### 1. A button that does nothing

**Picture:** Alice at a street market with an old phone in her hand (alice-phone). The large phone shows the page of the shop Wheelhouse: “Bicycle lamp”, “24 euros”, the button “Pay now”. At “does nothing” the button is pressed and nothing changes. At “four times” four small marks of a finger on the button. Signs: Expected “Lamp is paid” (green) at “pays”, Wrong “A dead button” (red) at “nothing”. Behind the scene, at “all customers”: the wall beside a theatre stage, straight and large, with one large switch. Its only marks are “nobody” and “all customers”. It stands at “all customers”, in red, and all lamps of the stage hang on it. At “eight of one hundred” a few of the lamps are dark. At “counts no error” a small sign “errors: 0”. At the title: the same wall with a slider beside the switch. The slider stands at “5 of 100”, in green, and only a few lamps have the new light.

1. Alice pays for a bicycle lamp on her old phone, and the button does nothing.
2. She presses it four times. Then she buys a lamp at the market.
3. Since noon, all customers of your shop have a new payment page.
4. On old phones its button is dead, and eight of one hundred customers have such a phone.
5. The old browser does not know one command in the page, so it stops there and sends nothing.
6. Your server counts no error, so you hear of the fault only after two days.
7. A canary release gives a new version to a few customers first, and compares them with the others.
8. In this video, you choose the few, you compare two groups, and you go back in seconds.

### 2. What is a live system?

**Picture:** Tom at the left. First his laptop with the shop on it: a red cross on the program, then stop, repair, start, green (at “costs nothing”). Then at the right the shop as a rack with the sign Wheelhouse, and many small customers with phones who come all the time (at “real customers”). At “Alice lost” one customer goes away, red. At “two things” two cards: “Few people feel a fault” and “The way back is short”. In the last two sentences four small cards for the next topics: a database that changes, a busy day, lost data, a fault at night.

1. The shop is Wheelhouse. It sells bicycle parts, and Tom looks after it.
2. On his laptop, a fault costs nothing. He stops the program, repairs it, and starts it again.
3. But Wheelhouse is a live system: real customers use it now, at each hour of the day.
4. You cannot stop it for a repair. And while a fault is there, it costs customers something.
5. So each change needs two things: few people feel a fault, and the way back is short.
6. Tom begins with a new version of the shop.
7. The same two things come back later: for a database, a busy day, lost data, and a fault at night.

### 3. One payment is two requests

**Picture:** At the top a small mail from Alice: “I pressed Pay, and nothing happened.” At “old page back” the page of the shop changes back, green. Then flat and large: at the left the phone of Alice, at the right the server. At “First” an arrow from the phone to the server, “1 open the page”. At “sends it” the page goes to the phone. The page opens: at the top the text “Bicycle lamp, 24 euros”, below it a small box “program”. At “in the browser” the box lights up in the phone, blue. At “second request” an arrow “2 pay”. At the end both arrows stand there with their numbers.

1. Two days later, Alice writes to the shop: I pressed pay, and nothing happened.
2. Tom gives all customers the old page again. Then he asks: why did nobody see this?
3. Look at the way of one payment. First, the phone asks the server for the page.
4. The server sends it. The page is a text, and a small program is part of this text.
5. This program does not run on the server. It runs in the browser, on the phone of Alice.
6. She presses the button, and the program sends a second request: pay for this lamp.
7. So one payment is two requests: open the page, and pay.

### 4. Why does no error come?

**Picture:** The same picture: phone, server, two arrows. The program in the phone is large now, an editor with the real lines of pay-new.html: `pay.onclick = async () => {`, `const number = crypto.randomUUID();`, `const reply = await fetch("/pay", ...`. At “random” the second line is marked. At “stops” a red cross at this line, and the line fetch below it turns grey. At “never leaves” the arrow 2 is not there, only its empty place. At the server a counter: “200: 1”, “errors: 0”, green. At the last sentence the counter is marked blue.

1. The new page gives each payment a number. The command randomUUID makes this number.
2. With such a number, the shop recognizes a payment that comes two times.
3. All large browsers know this command. The last one learned it in the year twenty twenty-two.
4. The browser of Alice is older. It comes to the unknown word, and it stops the small program.
5. So the second request never leaves her phone.
6. The server got one request, and its answer was good. It has the status two hundred.
7. A server counts only what comes to it. Nothing came, so it counts no error.

### 5. The question that nobody asked

**Picture:** Three copies of the shop, as containers. They change from old to new one after the other (a rollout). At “can you work” a small question at each copy, and a green “yes”. Then at the right the customers with phones. At “second question” a large question between the copies and the customers: “Did it work for you?”. Nobody answers it. At the end two cards: “Do you run? A program answers, in seconds” and “Did it work? People, and some time”.

1. The release had a protection: the rollout. It changes the copies of the shop one after the other.
2. Each new copy gets a question: can you work? It says yes, and the next copy follows.
3. This answer was true. Each copy sent its page, quickly and with no fault.
4. But nobody asked a second question: do the customers get what they came for?
5. A program can answer the first question in seconds.
6. The second answer comes from real people. So you need some customers, and some time.

### 6. What is a success rate?

**Picture:** Ten customers in a row, each with a phone that shows the payment page. At “Nine of them pay” nine get a green tick, one by one, quickly. At “goes away” the last one leaves, grey and not red. Below: “9 of 10”, and at “ninety” it becomes “90 of 100”. At the name the words “success rate”. Then a meter with 98 of 100 at “ninety-eight”, green. At “dead button” the meter goes down, red, and the counter “errors: 0” stays beside it.

1. Nobody can ask each customer. But Tom can count two things.
2. Ten customers open the payment page. Nine of them pay, and one goes away.
3. Nine of ten is the same as ninety of one hundred.
4. This number is the success rate: of one hundred people who try, how many get to the end?
5. It is almost never one hundred, because people also leave when all is good.
6. For Wheelhouse, ninety-eight is a normal day.
7. A dead button makes no error. But it makes this number smaller.

### 7. One table gets the new soup

**Picture:** A restaurant in soft 3D: ten tables with four guests each, and the door of the kitchen with the cook. A pot with the new soup (orange) and a pot with the old soup (yellow). At “all tables” all plates are orange and the guests are not happy, with the small words “what if”. This is taken back. At “one table” one table gets orange plates, the others yellow ones. At “come back” the plates of this table come to the kitchen: still half full. At “old soup again” this table gets yellow plates.

1. A restaurant has a new soup, and forty guests sit at ten tables.
2. If the cook gives it to all, and it has too much salt, forty guests have a bad evening.
3. So she gives it to one table first. The other tables get the old soup.
4. Then she looks at the plates that come back. The plates from this table are still half full.
5. So this table gets the old soup again, and thirty-six guests know nothing about it.

### 8. The soup and the shop

**Picture:** The same restaurant, small at the left. At the right the pairs come one by one, each at its word: new soup = new version, first table = small group, other tables = large group, empty plate = payment. At “ask the guests” the cook speaks to a guest. At “says nothing” a customer with a phone goes away, with no words.

1. The new soup is the new version of the shop, and the first table is a small group of customers.
2. The other tables are the large group. They keep the old version.
3. An empty plate is a payment. So the cook compares the plates of the two groups.
4. One thing is different: the cook can also ask the guests.
5. A customer with a dead button says nothing and leaves. So in a shop, the numbers must speak.

### 9. What is a canary release?

**Picture:** Flat. A field of 100 small customers in a grid of ten by ten. At “a few” five of them turn blue: “new group”. The others stay grey: “old group”. At “bird” a small yellow bird beside the name, for one sentence. Then two bars for 1,000 customers. At “eighty” the first one: “all get the new page: 80 dead buttons”, red. At “four” the second one: “50 get the new page: 4 dead buttons”, short.

1. For software, this way has a name: a canary release.
2. A few real customers get the new version: the new group. All others are the old group.
3. A canary is a small bird. Miners took it with them, because it showed bad air early.
4. Think of one thousand customers. If all get the new page, eighty have a dead button.
5. If only fifty get it, four have a dead button.
6. The fault is the same. But far fewer people feel it, and you can still see it.

### 10. Two versions side by side

**Picture:** The terminal in the folder wheelhouse-canary. typed: docker compose up -d --wait. The last lines of the real output. At the right the picture that stays until the end of the film: at the left customers, in the middle nginx with its known sign, at the right two containers with the python sign: shop-old above, shop-new below (blue). They come at their words. At “one address” all customers go to nginx. At “decides” two ways go from nginx to the two shops.

1. So the old version and the new version must run at the same time.
2. Tom plays the release again on his laptop, with the same two pages.
3. Docker Compose starts three containers. Shop old has the old page, and shop new has the new one.
4. In front of them stands nginx, the reverse proxy. Each request comes to nginx first.
5. The customers know only this one address. So nginx decides which shop answers.

### 11. What is a weight?

**Picture:** A wheel with twenty equal fields. One field is blue, nineteen are grey. At “Turn it” it turns and stops at grey: the customer goes to shop-old. It turns again, and one time it stops at blue: shop-new. At “five of one hundred” the words “1 of 20 = 5 of 100”. At “weight” two numbers come to the two ways of the big picture: 95 and 5. At the last sentence two rows: “200 customers, about 10”, “2,000 customers, about 100”.

1. How does nginx choose? Think of a wheel with twenty equal fields. One field is blue.
2. Turn it for each customer. Blue means the new shop, and each other field means the old one.
3. One of twenty is the same as five of one hundred.
4. This part of the customers is the weight of a version. Here, the new shop has the weight five.
5. Nobody knows where the next customer goes. But the wheel is good for a large number.
6. Of two hundred customers, about ten go to the new shop. Of two thousand, about one hundred.

### 12. When does the wheel turn?

**Picture:** The big picture with one customer. Request 1 “open the page”: the wheel stops at blue, and the new page comes to the phone. Request 2 “pay”: the wheel turns again and stops at grey, and the payment goes to shop-old, red at “old shop”. A question mark at the payment number at “does not know”. At “one time” the second wheel goes away, and both requests go to shop-new, green. At the last sentence two requests with no name stand before nginx.

1. But when does the wheel turn? One payment is two requests, and nginx sees only requests.
2. If the wheel turns for each request, a customer can open the new page and pay in the old shop.
3. The new page sends a payment number, and the old shop does not know what to do with it.
4. And in which group do you count this customer? Nobody can say.
5. So the wheel must turn one time for each customer, and the result must stay.
6. For this, nginx must recognize a customer. But a request has no name on it.

### 13. What is a cookie?

**Picture:** Phone at the left, nginx at the right. At “first visit” a request with no number. nginx makes a small paper with the number 8c41…4703 (example). At “sends it” the paper goes back with the page. At “keeps it” it lies in the browser. At “next request” the request carries the paper to nginx. At the name the word “cookie”. At “who you are” a small sign: “no name, only a number”. At “another phone” a second phone with no paper.

1. At the first visit, nginx makes a long random number, and it sends this number with the page.
2. The browser keeps it. With the next request to this shop, it shows the number again.
3. Such a small text is called a cookie: the server gives it, and the browser brings it back.
4. This number does not say who you are. It only says: this browser was here before.
5. When a customer deletes the cookies or takes another phone, nginx sees a new customer.

### 14. From a number to a group

**Picture:** A line from 00 to 99, large, with a blue piece at its left end from 00 to 04. The number 4703 comes, its last two digits 03 light up and go to their place on the line: blue, “new”. Then 4761: 61, grey, “old”. At “tomorrow” the 4703 comes a second time and goes to the same place. At “wheel” the wheel beside the line, with its one blue field. At “hash” the long number goes into a small mill, and one place on the line comes out.

1. Now a rule must give the same number the same group, each time.
2. Take a short number, and look only at its last two digits. They go from zero zero to ninety-nine.
3. The rule is: below five, the new shop. All others go to the old shop.
4. Customer forty-seven zero three ends with three, so this one is new. Forty-seven sixty-one is old.
5. Ask again tomorrow, and the answer is the same. Nobody writes a list.
6. And five of one hundred endings are new, so this rule does the work of the wheel.
7. nginx uses all characters of the number, and mixes them. Such a calculation is called a hash.

### 15. Two lines for nginx

**Picture:** The editor with the real file nginx/groups.conf: `split_clients $visitor $group {`, `5% new;`, `* old;`, `}`. At “goes in” $visitor is marked, at “comes out” $group. At “Five percent” the second line, blue, and the way to shop-new in the big picture beside it. At “star” the third line and the way to shop-old. At “sends” the line `proxy_pass http://$group;` of shop.conf, small, below.

1. In the settings of nginx, all this is one small block. Its name is split clients.
2. The first line says what goes in: the number of the visitor. And what comes out: the group.
3. Then two lines for the weights. Five percent, five of one hundred, get the word new.
4. The star means all others. They get the word old.
5. One more line sends each customer to the shop with this name.
6. To change the weight, Tom changes one number in this file.

### 16. Two thousand customers

**Picture:** The terminal. Its title says “customers played by a script”. At “script plays” a robot hand with small phones: 92 new ones, 8 old ones, of each 100. At “send nothing” an old phone stops at the line with randomUUID. typed: python3 customers.py 2000. The real line “2000 customers came, 0 got an error”. In the big picture the customers go through nginx: a thick stream to shop-old, a thin one to shop-new.

1. Tom cannot ask two thousand people to come to his desk. So a script plays the customers.
2. Each one opens the page, keeps the cookie, and pays. About two of one hundred go away.
3. About eight of one hundred play an old phone.
4. If their page has the unknown command, they send nothing more, as the real old browser does.
5. Tom starts the script. Two thousand customers came, and nobody got an error.

### 17. Two groups in one table

**Picture:** First one real line of the log, in pieces: visitor, group, method, path, status, each lights up at its word. Then the terminal: `docker compose logs --no-log-prefix nginx \` + `| python3 compare.py 2000`, and the real table with the two groups. The row “old” is marked green at “old group”, the row “new” red at “new group”. Beside it two bars with 98.4 and 90.8 of 100. At “eight points” the gap between the bars.

1. For each request, nginx writes one line into its log, with the visitor and the group.
2. A second script reads these lines. How many people opened the page, and how many of them paid?
3. The old group: ninety-eight of one hundred.
4. The new group: only ninety-one.
5. All answers in the log are good. And still, the two groups are almost eight points apart.
6. Both groups came in the same minutes, to the same shop, with the same prices.
7. So only two reasons are left: the new page, or chance.

### 18. Is it only chance?

**Picture:** A coin that is thrown ten times: seven heads, three tails, “the coin is good” (example). Then the terminal: python3 chance.py 20, with the real two lines. Beside it ten small groups of twenty points on a scale from 80 to 100: 100, 100, 95, 90 and six times 100. At “only ninety” the point at 90 is marked blue, and beside it the words “same old page”. At “five points” one point of the group moves the mark by 5.

1. What does chance do? Toss a fair coin ten times. Seven heads are nothing special.
2. Customers are like this too. Sometimes two of them go away in the same small group.
3. Tom tests it. He plays ten groups of twenty customers, and all groups have the old page.
4. Eight groups have one hundred. One has ninety-five, and one has only ninety.
5. This looks like the bad page. But here, nothing is broken.
6. Why? In a group of twenty, one customer is five points. So two people make ten.

### 19. A large group is calm

**Picture:** The same scale from 80 to 100. The terminal: python3 chance.py 100, with the real two lines. The ten points come: 97, 100, 96, 98, 99, 98, 99, 98, 97, 96, near each other. The points of the groups of twenty stay above in grey. At “lowest” the 96 is marked. At “hardly” the red point 91 from the new group comes, far from all others.

1. Now the same test with ten groups of one hundred customers.
2. The lowest group has ninety-six. All groups are near each other.
3. In a group of one hundred, one customer is only one point.
4. So the ninety-one of the new group is hardly chance. It is probably the page.
5. This is the rule: the smaller a group, the more it jumps by chance.
6. But a larger group has a price: more time, and more people who feel a fault.
7. Two thousand customers come to Wheelhouse each day, so five percent are one hundred in one day.
8. With one percent, Tom waits five days. With fifty, one thousand people get the new page.

### 20. Decide before you look

**Picture:** A paper with the title “Before the release”. Two lines are written on it, each at its word: “Wait for: 100 customers in the new group” and “Go back: 5 points lower, or more”. At “each person” three people with speech signs: “One more hour?”. Then 100 releases of a good page as small squares, two times: “Limit 2 points: 14 go back by chance” (14 squares red) and “Limit 5 points: fewer than 1 goes back”. At “bad page” two other cards come in their place: “100 customers: 89 of 100 bad pages found” and “200 customers: 94 of 100”. The squares that are not found stay grey.

1. So Tom writes two numbers on paper, before the release.
2. The first: he waits for one hundred customers in the new group. Before that, he decides nothing.
3. The second is the limit: when the new group is five points lower, he goes back.
4. Why before? Because later, each person finds a reason to wait one more hour.
5. Why five? Tom played ten thousand releases with dice, for a good page and for a bad one.
6. With a limit of two, chance alone sends fourteen of one hundred good pages back.
7. With a limit of five, it is fewer than one.
8. And a bad page? With one hundred customers, the rule finds it in about nine of ten releases.
9. With two hundred, it is nineteen of twenty. So he looks again at each larger step.

### 21. Back in seconds

**Picture:** The editor with groups.conf: the line `5% new;` goes away at “deletes”, and the block closes. Then the terminal: docker compose exec nginx nginx -t (the real line “test is successful”), typed: docker compose exec nginx nginx -s reload. In the big picture the way to shop-new goes grey at “new settings”; the open requests on it still end, green. Then the customers all go to shop-old. The real table with one row, “old”.

1. The new group is almost eight points lower, and the limit is five. So Tom goes back now.
2. He does not look for the cause yet. In a live shop, customers wait.
3. He deletes the line with the five percent. The star stays, so all customers get the old shop.
4. He tests the file. Then he gives the reload: nginx reads its settings again.
5. Open requests run to their end, and each new request follows the new settings.
6. So nobody loses the connection, and no container starts again.
7. Two thousand more customers come, and all of them get the old page.

### 22. Who did not pay?

**Picture:** The terminal: `docker compose logs --no-log-prefix nginx \` + `| python3 compare.py 2000 --browser`, and the real table with four rows. First the header alone, large: “User-Agent: ... Version/12.1.2 ... Safari”, the part Version/12 is marked at “version”. Then the four rows one by one. The row “new, Safari 12” red with 0.0. At “average” the two rows of the new group slide together to one bar with 90.8, and apart again.

1. Now Tom has time to look. Which customers of the new group did not pay?
2. With each request, a browser sends its name and version, in the header User Agent.
3. nginx has it in the log. So Tom counts again, with one row for each browser.
4. New page and Safari eighteen: almost all paid.
5. New page and Safari twelve: nobody paid. Not one.
6. Old page and Safari twelve: they paid like all others.
7. The average of the group hid this: a small gap for all was a closed door for a few.

### 23. The repair, in three steps

**Picture:** An old phone in the hand of Tom, the button is pressed, and the line with randomUUID is marked. Then the page pay-repaired.html: `const number = "{{number}}";`, with the word “from the server”, green. Then the line from 00 to 99 of the cookie step: the blue piece grows from 05 to 25 and to 100, each at its word. The customer 03 stays in the blue piece all the time. Beside it the three real tables as one: 5, 25 and 100 percent with the success rate of both groups, green. At “one more day” shop-old stands there, grey but running.

1. Tom takes an old phone, presses the button, and finds the unknown command.
2. Now the server makes the payment number, so the old browser has nothing unknown to do.
3. He starts again with five percent. The groups are two points apart, far below the limit.
4. Then twenty-five percent, then one hundred. At each step, he looks at the numbers first.
5. Customer forty-seven zero three stays new, because three is below five and below twenty-five.
6. Shop old runs for one more day. So the way back stays short.

### 24. The same in Kubernetes

**Picture:** An editor with the lines of an HTTPRoute: `backendRefs:`, `- name: shop-old`, `weight: 95`, `- name: shop-new`, `weight: 5` (example, from the documentation). Beside it the sign of Kubernetes and two Services. At “for each request” the wheel comes back and turns two times for one customer: new, then old, red at “both versions”. At “extra rule” a cookie at the customer, green.

1. In a Kubernetes cluster, you do not write this file for nginx.
2. There, an HTTPRoute says which Service gets a request. It can name two Services with two weights.
3. Ninety-five for shop old, and five for shop new. The idea is the same.
4. But this weight counts requests. The wheel turns for each request, not for each customer.
5. So one customer can open the new page and pay in the old shop.
6. You need an extra rule that keeps a customer in one group. Look for it in your tool.

### 25. What is blue-green?

**Picture:** Two complete shops, each with three containers: a blue one and a green one. A large switch before them stands at blue, and all customers go there. At “comes to the green” the green one gets the new version, and two people of the team test it. At “One switch” the switch turns, and all customers go to green. At “back” it turns to blue. At “same moment” a grid of 100 customers, 8 of them red. At “pay for” two coins, one at each shop.

1. A second way also has two versions. Its name is blue-green.
2. Two complete copies of the shop run. All customers use the blue one, and nobody the green one.
3. The new version comes to the green one. There, only the team tests it.
4. Then one switch sends all customers to green. If something is wrong, the switch goes back to blue.
5. The way back is short. But all customers change at one moment, also those with old phones.
6. And you pay for two complete shops while both run.
7. It is right when customers must never meet two versions at the same time.

### 26. Three changes in one release

**Picture:** A box with the sign “next release”. Three cards in it, each at its word: “faster search”, “new delivery prices”, “button: pay by invoice”. A telephone of the office at “calls”: “Too many invoices today.” At “full version” the complete box goes back, and all three cards with it, red. This is “what if”, and it is taken back. At “switch for one part” the box stays, and a small switch comes at the third card, blue.

1. The next release of Wheelhouse has three changes in one version.
2. The search is faster, the delivery prices are new, and a new button says: pay by invoice.
3. On the first day, the office calls: too many invoices, please take the button away.
4. The code has no fault. But with a canary, Tom can only send the full version back.
5. Then the faster search and the new prices are gone too.
6. He needs a switch for one part, while the version stays where it is.

### 27. What is a feature flag?

**Picture:** The editor with the real lines of shop_flag.py: `button = ""`, `if flag_on("pay-by-invoice", visitor):`, `button = INVOICE`. At “if in the code” the word if is marked. Beside it two small pages: with the button and without it. At “small file” the file flags.json comes: `{ "pay-by-invoice": 5 }`, and a line from the if to this file. At the name the words “feature flag”. At “two parts” two cards: “bring the code” and “switch it on”.

1. The switch is an if in the code: is pay by invoice on for this customer?
2. If the answer is yes, the page gets the button. If it is no, the page stays as it was.
3. The answer does not stand in the code. It stands in a small file beside it.
4. The program reads this file again for each request. So a change works at once.
5. This is a feature flag. A feature is one thing that the app can do for its customers.
6. Now a release has two parts: bring the code to the server, and later switch it on.

### 28. On for five, off for all

**Picture:** The terminal and the file side by side. The file says 5. `python3 customers.py 2000 http://localhost:8090`, then the real table: “off”, “on”. At “calls” the telephone of the office. In the file the 5 becomes 0, at “zero”. The customers again, and the real table with one row: “off”. Beside it the container of the shop with its clock, which runs on. At “choose people” three groups: team, one city, all.

1. The file says five. So five percent of the customers see the button, again by their number.
2. The script sends two thousand customers. Ninety-five of them have the button.
3. Then the office calls. Tom writes a zero in place of the five.
4. Two thousand more customers come, and nobody has the button.
5. No new version, no reload, no restart. The search and the prices stay as they are.
6. A flag can also choose people: first only the team, then one city, then all.

### 29. What does a flag cost?

**Picture:** One way through the code that splits in two at the first flag: “on” and “off”. At “four” a second split, at “eight” a third one. The ends light up one by one. Then a drawer with old switches and dust, one with the label “2021?” (example). At “by mistake” one of them is switched, red. At “end date” a label with a date at the flag pay-by-invoice, green. At “delete” the if goes out of the code and the way is one line again.

1. A flag is not free. It makes two ways through the code: on and off.
2. Two flags make four ways, and three flags make eight. Each way is something to test.
3. And a flag that nobody removes stays in the code for years.
4. Then somebody switches it by mistake, and customers get a page that nobody knows any more.
5. So write an end date beside each flag. When all customers have the button, delete the if.
6. A flag also does not help when the new version does not start. For this, keep the canary.

### 30. When is it enough?

**Picture:** Three questions from top to bottom, each with its answer at the right. First: “10 customers a day”: a calendar of twenty days with one blue customer in each second day; answer: “one old phone, and the undo”. Second: “2,000 customers a day”: answer: “canary: 100 in the new group after one day”. Third: “only one part of the app”: answer: “feature flag”.

1. How many customers come to your shop each day?
2. With ten a day, five percent is one customer in two days. This group never gets large enough.
3. Then test the page on one old phone, and keep the undo of your Deployment ready.
4. With two thousand a day, the new group has one hundred customers after one day. Use a canary.
5. Must you be able to switch one single part? Then use a flag.

### 31. Dos and don’ts

**Picture:** The shared table of dos and don'ts: four green rows, three red rows, each at its sentence, with a small sign. Do: compare the same hours; write the limit first; count payments, not only errors; one customer, one group. Don't: trust a small group; look only at the average; leave old flags in the code.

1. Compare the two groups in the same hours, because people buy differently in the evening.
2. Write down the group size and the limit first, because later you want to believe the good number.
3. Count what the customers came for, because a dead button makes no error.
4. Keep each customer in one group, because one payment is more than one request.
5. Do not trust a small group, because two people who leave look like a fault.
6. Do not look only at the average, because it hides the few who cannot pay at all.
7. Do not leave old flags in the code, because one day somebody switches them.

### 32. Lamp is paid, and your turn

**Picture:** Alice at the street market again, with the same old phone. The large phone shows “Bicycle lamp”, she presses “Pay now”, and the green line “Lamp is paid” comes. Beside it the wall of the opening with the slider, green. Two bars at “eight”: “all at noon: 160 of 2,000” and “canary: 7 of 2,000”. At “your turn” an old phone with a page and one large button.

1. A few days later, Alice needs a second lamp. She has the same old phone.
2. She opens Wheelhouse and presses the button, and the page says: lamp is paid.
3. The first time, all customers got the new page, and nobody looked at the payments for two days.
4. On the laptop of Tom, only seven of two thousand customers met the dead button.
5. A rollout asks the copy: do you run? A canary asks the customers: did it work?
6. Now it is your turn. Take the oldest phone in your home, and open your newest page.
7. Then press the most important button.
