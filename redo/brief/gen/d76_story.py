"""The script of the film of d76, "Release to a few customers first". Run: python3 redo/brief/gen/d76_story.py
It writes videos/story/d76/story.json. The numbers come from redo/brief/runs/d76/film.log."""
import json, pathlib
OUT = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d76/story.json"


def step(title, picture, lines, more=None, **k):
    d = {"title": title, **k, "picture": " ".join(picture.split()), "lines": [l.strip() for l in lines.strip().split("\n")]}
    if more:
        d["more"] = {str(a): b for a, b in more.items()}
    return d


STEPS = [
 step("A button that does nothing", """Alice at a street market with an old phone in her hand (alice-phone). The large phone shows the page of the shop Wheelhouse: “Bicycle lamp”,
  “24 euros”, the button “Pay now”. At “does nothing” the button is pressed and nothing changes. At “four times” four small marks of a finger on the button. Signs: Expected “Lamp is paid” (green) at “pays”, Wrong
  “A dead button” (red) at “nothing”. Behind the scene, at “all customers”: the wall beside a theatre stage, straight and large, with one large switch. Its only marks are “nobody” and “all customers”. It stands at “all
  customers”, in red, and all lamps of the stage hang on it. At “eight of one hundred” a few of the lamps are dark. At “counts no error” a small sign “errors: 0”. At the title: the same wall with a slider beside the
  switch. The slider stands at “5 of 100”, in green, and only a few lamps have the new light.""", """
Alice pays for a bicycle lamp on her old phone, and the button does nothing.
She presses it four times. Then she buys a lamp at the market.
Since noon, all customers of your shop have a new payment page.
On old phones its button is dead, and eight of one hundred customers have such a phone.
The old browser does not know one command in the page, so it stops there and sends nothing.
Your server counts no error, so you hear of the fault only after two days.
A canary release gives a new version to a few customers first, and compares them with the others.
In this video, you choose the few, you compare two groups, and you go back in seconds.""",
  open={"problem": "The new payment page goes to all customers at the same time. On old phones its button is dead, and the server counts no error.",
        "topic": "A canary release: a few customers get the new version first",
        "promise": "You choose the few, you compare two groups, and you go back in seconds."}),

 step("What is a live system?", """Tom at the left. First his laptop with the shop on it: a red cross on the program, then stop, repair, start, green (at “costs nothing”). Then at the right the shop as a rack with the sign
  Wheelhouse, and many small customers with phones who come all the time (at “real customers”). At “Alice lost” one customer goes away, red. At “two things” two cards: “Few people feel a fault” and “The way back is
  short”. In the last two sentences four small cards for the next topics: a database that changes, a busy day, lost data, a fault at night.""", """
The shop is Wheelhouse. It sells bicycle parts, and Tom looks after it.
On his laptop, a fault costs nothing. He stops the program, repairs it, and starts it again.
But Wheelhouse is a live system: real customers use it now, at each hour of the day.
You cannot stop it for a repair. And while a fault is there, it costs customers something.
So each change needs two things: few people feel a fault, and the way back is short.
Tom begins with a new version of the shop.
The same two things come back later: for a database, a busy day, lost data, and a fault at night.""", {3: .5, 5: .5}),

 step("One payment is two requests", """At the top a small mail from Alice: “I pressed Pay, and nothing happened.” At “old page back” the page of the shop changes back, green. Then flat and large: at the left the phone of Alice, at the right
  the server. At “First” an arrow from the phone to the server, “1 open the page”. At “sends it” the page goes to the phone. The page opens: at the top the text “Bicycle lamp, 24 euros”, below it a small box “program”.
  At “in the browser” the box lights up in the phone, blue. At “second request” an arrow “2 pay”. At the end both arrows stand there with their numbers.""", """
Two days later, Alice writes to the shop: I pressed pay, and nothing happened.
Tom gives all customers the old page again. Then he asks: why did nobody see this?
Look at the way of one payment. First, the phone asks the server for the page.
The server sends it. The page is a text, and a small program is part of this text.
This program does not run on the server. It runs in the browser, on the phone of Alice.
She presses the button, and the program sends a second request: pay for this lamp.
So one payment is two requests: open the page, and pay.""", {4: .5, 5: .5, 7: .5}),

 step("Why does no error come?", """The same picture: phone, server, two arrows. The program in the phone is large now, an editor with the real lines of pay-new.html: `pay.onclick = async () => {`, `const number = crypto.randomUUID();`, `const reply =
  await fetch("/pay", ...`. At “random” the second line is marked. At “stops” a red cross at this line, and the line fetch below it turns grey. At “never leaves” the arrow 2 is not there, only its empty place. At the
  server a counter: “200: 1”, “errors: 0”, green. At the last sentence the counter is marked blue.""", """
The new page gives each payment a number. The command randomUUID makes this number.
With such a number, the shop recognizes a payment that comes two times.
All large browsers know this command. The last one learned it in the year twenty twenty-two.
The browser of Alice is older. It comes to the unknown word, and it stops the small program.
So the second request never leaves her phone.
The server got one request, and its answer was good. It has the status two hundred.
A server counts only what comes to it. Nothing came, so it counts no error.""", {4: .6, 5: .6, 7: .5}),

 step("The question that nobody asked", """Three copies of the shop, as containers. They change from old to new one after the other (a rollout). At “can you work” a small question at each copy, and a green “yes”. Then at the right the
  customers with phones. At “second question” a large question between the copies and the customers: “Did it work for you?”. Nobody answers it. At the end two cards: “Do you run? A program answers, in seconds” and
  “Did it work? People, and some time”.""", """
The release had a protection: the rollout. It changes the copies of the shop one after the other.
Each new copy gets a question: can you work? It says yes, and the next copy follows.
This answer was true. Each copy sent its page, quickly and with no fault.
But nobody asked a second question: do the customers get what they came for?
A program can answer the first question in seconds.
The second answer comes from real people. So you need some customers, and some time.""", {4: .6}),

 step("What is a success rate?", """Ten customers in a row, each with a phone that shows the payment page. At “Nine of them pay” nine get a green tick, one by one, quickly. At “goes away” the last one leaves, grey and not red. Below: “9 of 10”, and at
  “ninety” it becomes “90 of 100”. At the name the words “success rate”. Then a meter with 98 of 100 at “ninety-eight”, green. At “dead button” the meter goes down, red, and the counter “errors: 0” stays beside it.""", """
Nobody can ask each customer. But Tom can count two things.
Ten customers open the payment page. Nine of them pay, and one goes away.
Nine of ten is the same as ninety of one hundred.
This number is the success rate: of one hundred people who try, how many get to the end?
It is almost never one hundred, because people also leave when all is good.
For Wheelhouse, ninety-eight is a normal day.
A dead button makes no error. But it makes this number smaller.""", {2: .5, 3: .5, 4: .6}),

 step("One table gets the new soup", """A restaurant in soft 3D: ten tables with four guests each, and the door of the kitchen with the cook. A pot with the new soup (orange) and a pot with the old soup (yellow). At “all tables” all plates are orange and the
  guests are not happy, with the small words “what if”. This is taken back. At “one table” one table gets orange plates, the others yellow ones. At “come back” the plates of this table come to the kitchen: still half
  full. At “old soup again” this table gets yellow plates.""", """
A restaurant has a new soup, and forty guests sit at ten tables.
If the cook gives it to all, and it has too much salt, forty guests have a bad evening.
So she gives it to one table first. The other tables get the old soup.
Then she looks at the plates that come back. The plates from this table are still half full.
So this table gets the old soup again, and thirty-six guests know nothing about it.""", {3: .5, 4: .5}, beat="MAP", shows="Restaurant"),

 step("The soup and the shop", """The same restaurant, small at the left. At the right the pairs come one by one, each at its word: new soup = new version, first table = small group, other tables = large group, empty plate = payment. At “ask the
  guests” the cook speaks to a guest. At “says nothing” a customer with a phone goes away, with no words.""", """
The new soup is the new version of the shop, and the first table is a small group of customers.
The other tables are the large group. They keep the old version.
An empty plate is a payment. So the cook compares the plates of the two groups.
One thing is different: the cook can also ask the guests.
A customer with a dead button says nothing and leaves. So in a shop, the numbers must speak.""", {3: .4, 5: .4}, beat="SHOW", shows="Restaurant"),

 step("What is a canary release?", """Flat. A field of 100 small customers in a grid of ten by ten. At “a few” five of them turn blue: “new group”. The others stay grey: “old group”. At “bird” a small yellow bird beside the name, for one sentence. Then two
  bars for 1,000 customers. At “eighty” the first one: “all get the new page: 80 dead buttons”, red. At “four” the second one: “50 get the new page: 4 dead buttons”, short.""", """
For software, this way has a name: a canary release.
A few real customers get the new version: the new group. All others are the old group.
A canary is a small bird. Miners took it with them, because it showed bad air early.
Think of one thousand customers. If all get the new page, eighty have a dead button.
If only fifty get it, four have a dead button.
The fault is the same. But far fewer people feel it, and you can still see it.""", {2: .6, 4: .4, 5: .5}),

 step("Two versions side by side", """The terminal in the folder wheelhouse-canary. typed: docker compose up -d --wait. The last lines of the real output. At the right the picture that stays until the end of the film: at the left customers, in the middle nginx
  with its known sign, at the right two containers with the python sign: shop-old above, shop-new below (blue). They come at their words. At “one address” all customers go to nginx. At “decides” two ways go from nginx to
  the two shops.""", """
So the old version and the new version must run at the same time.
Tom plays the release again on his laptop, with the same two pages.
Docker Compose starts three containers. Shop old has the old page, and shop new has the new one.
In front of them stands nginx, the reverse proxy. Each request comes to nginx first.
The customers know only this one address. So nginx decides which shop answers.""", {3: .5, 5: .5}),

 step("What is a weight?", """A wheel with twenty equal fields. One field is blue, nineteen are grey. At “Turn it” it turns and stops at grey: the customer goes to shop-old. It turns again, and one time it stops at blue: shop-new. At “five of one hundred”
  the words “1 of 20 = 5 of 100”. At “weight” two numbers come to the two ways of the big picture: 95 and 5. At the last sentence two rows: “200 customers, about 10”, “2,000 customers, about 100”.""", """
How does nginx choose? Think of a wheel with twenty equal fields. One field is blue.
Turn it for each customer. Blue means the new shop, and each other field means the old one.
One of twenty is the same as five of one hundred.
This part of the customers is the weight of a version. Here, the new shop has the weight five.
Nobody knows where the next customer goes. But the wheel is good for a large number.
Of two hundred customers, about ten go to the new shop. Of two thousand, about one hundred.""", {2: .6, 4: .6}),

 step("When does the wheel turn?", """The big picture with one customer. Request 1 “open the page”: the wheel stops at blue, and the new page comes to the phone. Request 2 “pay”: the wheel turns again and stops at grey, and the payment goes to shop-old, red at “old
  shop”. A question mark at the payment number at “does not know”. At “one time” the second wheel goes away, and both requests go to shop-new, green. At the last sentence two requests with no name stand before nginx.""", """
But when does the wheel turn? One payment is two requests, and nginx sees only requests.
If the wheel turns for each request, a customer can open the new page and pay in the old shop.
The new page sends a payment number, and the old shop does not know what to do with it.
And in which group do you count this customer? Nobody can say.
So the wheel must turn one time for each customer, and the result must stay.
For this, nginx must recognize a customer. But a request has no name on it.""", {2: .6, 5: .5}),

 step("What is a cookie?", """Phone at the left, nginx at the right. At “first visit” a request with no number. nginx makes a small paper with the number 8c41…4703 (example). At “sends it” the paper goes back with the page. At “keeps it” it lies in the browser.
  At “next request” the request carries the paper to nginx. At the name the word “cookie”. At “who you are” a small sign: “no name, only a number”. At “another phone” a second phone with no paper.""", """
At the first visit, nginx makes a long random number, and it sends this number with the page.
The browser keeps it. With the next request to this shop, it shows the number again.
Such a small text is called a cookie: the server gives it, and the browser brings it back.
This number does not say who you are. It only says: this browser was here before.
When a customer deletes the cookies or takes another phone, nginx sees a new customer.""", {1: .4, 2: .5, 3: .6}),

 step("From a number to a group", """A line from 00 to 99, large, with a blue piece at its left end from 00 to 04. The number 4703 comes, its last two digits 03 light up and go to their place on the line: blue, “new”. Then 4761: 61, grey, “old”. At “tomorrow” the
  4703 comes a second time and goes to the same place. At “wheel” the wheel beside the line, with its one blue field. At “hash” the long number goes into a small mill, and one place on the line comes out.""", """
Now a rule must give the same number the same group, each time.
Take a short number, and look only at its last two digits. They go from zero zero to ninety-nine.
The rule is: below five, the new shop. All others go to the old shop.
Customer forty-seven zero three ends with three, so this one is new. Forty-seven sixty-one is old.
Ask again tomorrow, and the answer is the same. Nobody writes a list.
And five of one hundred endings are new, so this rule does the work of the wheel.
nginx uses all characters of the number, and mixes them. Such a calculation is called a hash.""", {3: .5, 4: .8, 7: .6}),

 step("Two lines for nginx", """The editor with the real file nginx/groups.conf: `split_clients $visitor $group {`, `5%    new;`, `*     old;`, `}`. At “goes in” $visitor is marked, at “comes out” $group. At “Five percent” the second line, blue, and the way to
  shop-new in the big picture beside it. At “star” the third line and the way to shop-old. At “sends” the line `proxy_pass http://$group;` of shop.conf, small, below.""", """
In the settings of nginx, all this is one small block. Its name is split clients.
The first line says what goes in: the number of the visitor. And what comes out: the group.
Then two lines for the weights. Five percent, five of one hundred, get the word new.
The star means all others. They get the word old.
One more line sends each customer to the shop with this name.
To change the weight, Tom changes one number in this file.""", {2: .5, 3: .6, 4: .5}),

 step("Two thousand customers", """The terminal. Its title says “customers played by a script”. At “script plays” a robot hand with small phones: 92 new ones, 8 old ones, of each 100. At “send nothing” an old phone stops at the line with randomUUID. typed: python3
  customers.py 2000. The real line “2000 customers came, 0 got an error”. In the big picture the customers go through nginx: a thick stream to shop-old, a thin one to shop-new.""", """
Tom cannot ask two thousand people to come to his desk. So a script plays the customers.
Each one opens the page, keeps the cookie, and pays. About two of one hundred go away.
About eight of one hundred play an old phone.
If their page has the unknown command, they send nothing more, as the real old browser does.
Tom starts the script. Two thousand customers came, and nobody got an error.""", {4: .5, 5: .5}),

 step("Two groups in one table", """First one real line of the log, in pieces: visitor, group, method, path, status, each lights up at its word. Then the terminal: `docker compose logs --no-log-prefix nginx \\` + `| python3 compare.py 2000`, and the real table with
  the two groups. The row “old” is marked green at “old group”, the row “new” red at “new group”. Beside it two bars with 98.4 and 90.8 of 100. At “eight points” the gap between the bars.""", """
For each request, nginx writes one line into its log, with the visitor and the group.
A second script reads these lines. How many people opened the page, and how many of them paid?
The old group: ninety-eight of one hundred.
The new group: only ninety-one.
All answers in the log are good. And still, the two groups are almost eight points apart.
Both groups came in the same minutes, to the same shop, with the same prices.
So only two reasons are left: the new page, or chance.""", {3: .5, 4: .6, 7: .4}),

 step("Is it only chance?", """A coin that is thrown ten times: seven heads, three tails, “the coin is good” (example). Then the terminal: python3 chance.py 20, with the real two lines. Beside it ten small groups of twenty points on a scale from 80 to 100: 100, 100, 95,
  90 and six times 100. At “only ninety” the point at 90 is marked blue, and beside it the words “same old page”. At “five points” one point of the group moves the mark by 5.""", """
What does chance do? Toss a fair coin ten times. Seven heads are nothing special.
Customers are like this too. Sometimes two of them go away in the same small group.
Tom tests it. He plays ten groups of twenty customers, and all groups have the old page.
Eight groups have one hundred. One has ninety-five, and one has only ninety.
This looks like the bad page. But here, nothing is broken.
Why? In a group of twenty, one customer is five points. So two people make ten.""", {4: .7, 5: .5, 6: .5}),

 step("A large group is calm", """The same scale from 80 to 100. The terminal: python3 chance.py 100, with the real two lines. The ten points come: 97, 100, 96, 98, 99, 98, 99, 98, 97, 96, near each other. The points of the groups of twenty stay above in grey. At
  “lowest” the 96 is marked. At “hardly” the red point 91 from the new group comes, far from all others.""", """
Now the same test with ten groups of one hundred customers.
The lowest group has ninety-six. All groups are near each other.
In a group of one hundred, one customer is only one point.
So the ninety-one of the new group is hardly chance. It is probably the page.
This is the rule: the smaller a group, the more it jumps by chance.
But a larger group has a price: more time, and more people who feel a fault.
Two thousand customers come to Wheelhouse each day, so five percent are one hundred in one day.
With one percent, Tom waits five days. With fifty, one thousand people get the new page.""", {2: .6, 4: .5, 5: .5}),

 step("Decide before you look", """A paper with the title “Before the release”. Two lines are written on it, each at its word: “Wait for: 100 customers in the new group” and “Go back: 5 points lower, or more”. At “each person” three people with speech signs: “One more hour?”.
  Then 100 releases of a good page as small squares, two times: “Limit 2 points: 14 go back by chance” (14 squares red) and “Limit 5 points: fewer than 1 goes back”. At “bad page” two other cards come in their place: “100 customers: 89 of 100 bad pages found” and “200 customers: 94 of 100”. The squares that are not found stay grey.""", """
So Tom writes two numbers on paper, before the release.
The first: he waits for one hundred customers in the new group. Before that, he decides nothing.
The second is the limit: when the new group is five points lower, he goes back.
Why before? Because later, each person finds a reason to wait one more hour.
Why five? Tom played ten thousand releases with dice, for a good page and for a bad one.
With a limit of two, chance alone sends fourteen of one hundred good pages back.
With a limit of five, it is fewer than one.
And a bad page? With one hundred customers, the rule finds it in about nine of ten releases.
With two hundred, it is nineteen of twenty. So he looks again at each larger step.""", {2: .4, 3: .6, 6: .4, 7: .5, 8: .4}),

 step("Back in seconds", """The editor with groups.conf: the line `5%    new;` goes away at “deletes”, and the block closes. Then the terminal: docker compose exec nginx nginx -t (the real line “test is successful”), typed: docker compose exec nginx nginx -s
  reload. In the big picture the way to shop-new goes grey at “new settings”; the open requests on it still end, green. Then the customers all go to shop-old. The real table with one row, “old”.""", """
The new group is almost eight points lower, and the limit is five. So Tom goes back now.
He does not look for the cause yet. In a live shop, customers wait.
He deletes the line with the five percent. The star stays, so all customers get the old shop.
He tests the file. Then he gives the reload: nginx reads its settings again.
Open requests run to their end, and each new request follows the new settings.
So nobody loses the connection, and no container starts again.
Two thousand more customers come, and all of them get the old page.""", {3: .5, 5: .6}),

 step("Who did not pay?", """The terminal: `docker compose logs --no-log-prefix nginx \\` + `| python3 compare.py 2000 --browser`, and the real table with four rows. First the header alone, large: “User-Agent: ... Version/12.1.2 ... Safari”, the part Version/12 is marked at “version”.
  Then the four rows one by one. The row “new, Safari 12” red with 0.0. At “average” the two rows of the new group slide together to one bar with 90.8, and apart again.""", """
Now Tom has time to look. Which customers of the new group did not pay?
With each request, a browser sends its name and version, in the header User Agent.
nginx has it in the log. So Tom counts again, with one row for each browser.
New page and Safari eighteen: almost all paid.
New page and Safari twelve: nobody paid. Not one.
Old page and Safari twelve: they paid like all others.
The average of the group hid this: a small gap for all was a closed door for a few.""", {2: .5, 5: .7, 7: .5}),

 step("The repair, in three steps", """An old phone in the hand of Tom, the button is pressed, and the line with randomUUID is marked. Then the page pay-repaired.html: `const number = "{{number}}";`, with the word “from the server”, green. Then the line from 00 to 99 of the
  cookie step: the blue piece grows from 05 to 25 and to 100, each at its word. The customer 03 stays in the blue piece all the time. Beside it the three real tables as one: 5, 25 and 100 percent with the success rate of both
  groups, green. At “one more day” shop-old stands there, grey but running.""", """
Tom takes an old phone, presses the button, and finds the unknown command.
Now the server makes the payment number, so the old browser has nothing unknown to do.
He starts again with five percent. The groups are two points apart, far below the limit.
Then twenty-five percent, then one hundred. At each step, he looks at the numbers first.
Customer forty-seven zero three stays new, because three is below five and below twenty-five.
Shop old runs for one more day. So the way back stays short.""", {2: .5, 4: .6, 5: .6}),

 step("The same in Kubernetes", """An editor with the lines of an HTTPRoute: `backendRefs:`, `- name: shop-old`, `weight: 95`, `- name: shop-new`, `weight: 5` (example, from the documentation). Beside it the sign of Kubernetes and two Services. At “for each request” the wheel comes
  back and turns two times for one customer: new, then old, red at “both versions”. At “extra rule” a cookie at the customer, green.""", """
In a Kubernetes cluster, you do not write this file for nginx.
There, an HTTPRoute says which Service gets a request. It can name two Services with two weights.
Ninety-five for shop old, and five for shop new. The idea is the same.
But this weight counts requests. The wheel turns for each request, not for each customer.
So one customer can open the new page and pay in the old shop.
You need an extra rule that keeps a customer in one group. Look for it in your tool.""", {2: .5, 4: .6}),

 step("What is blue-green?", """Two complete shops, each with three containers: a blue one and a green one. A large switch before them stands at blue, and all customers go there. At “comes to the green” the green one gets the new version, and two people of the team test it. At “One switch”
  the switch turns, and all customers go to green. At “back” it turns to blue. At “same moment” a grid of 100 customers, 8 of them red. At “pay for” two coins, one at each shop.""", """
A second way also has two versions. Its name is blue-green.
Two complete copies of the shop run. All customers use the blue one, and nobody the green one.
The new version comes to the green one. There, only the team tests it.
Then one switch sends all customers to green. If something is wrong, the switch goes back to blue.
The way back is short. But all customers change at one moment, also those with old phones.
And you pay for two complete shops while both run.
It is right when customers must never meet two versions at the same time.""", {2: .5, 4: .6, 5: .5}),

 step("Three changes in one release", """A box with the sign “next release”. Three cards in it, each at its word: “faster search”, “new delivery prices”, “button: pay by invoice”. A telephone of the office at “calls”: “Too many invoices today.” At “full version” the complete box goes back, and all three
  cards with it, red. This is “what if”, and it is taken back. At “switch for one part” the box stays, and a small switch comes at the third card, blue.""", """
The next release of Wheelhouse has three changes in one version.
The search is faster, the delivery prices are new, and a new button says: pay by invoice.
On the first day, the office calls: too many invoices, please take the button away.
The code has no fault. But with a canary, Tom can only send the full version back.
Then the faster search and the new prices are gone too.
He needs a switch for one part, while the version stays where it is.""", {4: .5, 6: .5}),

 step("What is a feature flag?", """The editor with the real lines of shop_flag.py: `button = ""`, `if flag_on("pay-by-invoice", visitor):`, `button = INVOICE`. At “if in the code” the word if is marked. Beside it two small pages: with the button and without it. At “small file” the file flags.json comes:
  `{ "pay-by-invoice": 5 }`, and a line from the if to this file. At the name the words “feature flag”. At “two parts” two cards: “bring the code” and “switch it on”.""", """
The switch is an if in the code: is pay by invoice on for this customer?
If the answer is yes, the page gets the button. If it is no, the page stays as it was.
The answer does not stand in the code. It stands in a small file beside it.
The program reads this file again for each request. So a change works at once.
This is a feature flag. A feature is one thing that the app can do for its customers.
Now a release has two parts: bring the code to the server, and later switch it on.""", {1: .5, 3: .5, 5: .6}),

 step("On for five, off for all", """The terminal and the file side by side. The file says 5. `python3 customers.py 2000 http://localhost:8090`, then the real table: “off”, “on”. At “calls” the telephone of the office. In the file the 5 becomes 0, at “zero”. The customers again, and the real table with one
  row: “off”. Beside it the container of the shop with its clock, which runs on. At “choose people” three groups: team, one city, all.""", """
The file says five. So five percent of the customers see the button, again by their number.
The script sends two thousand customers. Ninety-five of them have the button.
Then the office calls. Tom writes a zero in place of the five.
Two thousand more customers come, and nobody has the button.
No new version, no reload, no restart. The search and the prices stay as they are.
A flag can also choose people: first only the team, then one city, then all.""", {3: .5, 4: .6}),

 step("What does a flag cost?", """One way through the code that splits in two at the first flag: “on” and “off”. At “four” a second split, at “eight” a third one. The ends light up one by one. Then a drawer with old switches and dust, one with the label “2021?” (example). At “by mistake” one of them is switched, red. At
  “end date” a label with a date at the flag pay-by-invoice, green. At “delete” the if goes out of the code and the way is one line again.""", """
A flag is not free. It makes two ways through the code: on and off.
Two flags make four ways, and three flags make eight. Each way is something to test.
And a flag that nobody removes stays in the code for years.
Then somebody switches it by mistake, and customers get a page that nobody knows any more.
So write an end date beside each flag. When all customers have the button, delete the if.
A flag also does not help when the new version does not start. For this, keep the canary.""", {2: .6, 5: .6}),

 step("When is it enough?", """Three questions from top to bottom, each with its answer at the right. First: “10 customers a day”: a calendar of twenty days with one blue customer in each second day; answer: “one old phone, and the undo”. Second: “2,000 customers a day”: answer: “canary: 100 in the new group after one
  day”. Third: “only one part of the app”: answer: “feature flag”.""", """
How many customers come to your shop each day?
With ten a day, five percent is one customer in two days. This group never gets large enough.
Then test the page on one old phone, and keep the undo of your Deployment ready.
With two thousand a day, the new group has one hundred customers after one day. Use a canary.
Must you be able to switch one single part? Then use a flag.""", {2: .5}),

 step("Dos and don’ts", """The shared table of dos and don'ts: four green rows, three red rows, each at its sentence, with a small sign. Do: compare the same hours; write the limit first; count payments, not only errors; one customer, one group. Don't: trust a small group; look only at the average; leave old flags
  in the code.""", """
Compare the two groups in the same hours, because people buy differently in the evening.
Write down the group size and the limit first, because later you want to believe the good number.
Count what the customers came for, because a dead button makes no error.
Keep each customer in one group, because one payment is more than one request.
Do not trust a small group, because two people who leave look like a fault.
Do not look only at the average, because it hides the few who cannot pay at all.
Do not leave old flags in the code, because one day somebody switches them."""),

 step("Lamp is paid, and your turn", """Alice at the street market again, with the same old phone. The large phone shows “Bicycle lamp”, she presses “Pay now”, and the green line “Lamp is paid” comes. Beside it the wall of the opening with the slider, green. Two bars at “eight”: “all at noon: 160 of 2,000” and “canary: 7 of 2,000”. At
  “your turn” an old phone with a page and one large button.""", """
Some days later, Alice needs a second lamp. She has the same old phone.
She opens Wheelhouse and presses the button, and the page says: lamp is paid.
The first time, all customers got the new page, and nobody looked at the payments for two days.
On the laptop of Tom, only seven of two thousand customers met the dead button.
A rollout asks the copy: do you run? A canary asks the customers: did it work?
Now it is your turn. Take the oldest phone in your home, and open your newest page.
Then press the most important button.""", {2: .5, 5: .6}),
]

S = {
 "slug": "d76-concept", "lesson": "d76", "title": "Release to a few customers first",
 "claim": "Give a new version to a few customers, compare them with the others, and only then give it to all.",
 "idea": "Tom looks after Wheelhouse, an online shop for bicycle parts. A new payment page went to all customers at the same moment, and its button is dead on old phones. No error came, because the old browser stops before it sends anything. A cook who gives a new soup to one table first shows the cure one time, in steps 7 and 8. After that, the story is only the work of Tom: he plays the release again on his laptop, with two versions behind nginx, a weight, a cookie, two groups in one table, the question of chance, and the way back. Then come the weights of Kubernetes, blue-green, and a switch in the code.",
 "map": [["The new version", "The new soup"], ["The new group", "The one table that gets it first"], ["The old group", "The other tables with the old soup"], ["Payments of each hundred tries", "How many plates come back empty"], ["Back to the old version", "The kitchen brings the old soup again"]],
 "limits": [
  "The cook can ask the guests. A customer with a dead button says nothing and leaves. Step 8 says this.",
  "Weight, cookie, hash and flag have no partner in the restaurant. Steps 11 to 15 and 27 to 29 show them flat.",
  "The customers of the lab are a script. It decides who has an old phone (8 of 100) and who goes away (2 of 100). These two numbers are examples. The old phone of the script stops when the page has crypto.randomUUID. Step 16 says that a script plays the customers.",
  "The terminal lines come from a real run with Docker Compose and nginx 1.28 (redo/brief/runs/d76/film.log). It is one of three runs. The new group had 96, 110 and 109 customers, and its success rate was 86.5, 90.9 and 90.8. The film shows the last run.",
  "The number of customers a day, the invoices, the office and the two days are examples of the story.",
  "The HTTPRoute of step 24 is from the documentation of the Gateway API. It does not run in this lab.",
  "The faster search and the new prices of steps 26 and 28 are only in the story. The lab has the button and its flag."],
 "poster": "1.96",
 "fine": ["nothing"],
 "say": {"nginx": "engine X", "UUID": "U U I D", "HTTPRoute": "H T T P route", "randomUUID": "random U U I D"},
 "view": {"open": [1], "analogy": [7, 8], "back": [9], "job": [10, 23], "where": [3, 10, 17, 24, 27], "when": [30], "dos": [31],
  "hard": {"a dead button makes no error": [3, 4], "a rollout and a canary ask two questions": [5, 9], "one customer, one group": [11, 12, 13, 14], "a gap or only chance": [18, 19, 20], "the average hides a few": [22], "a flag against a canary": [26, 27, 29]}},
 "steps": STEPS,
}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(S, indent=1, ensure_ascii=False) + "\n")
print(len(STEPS), "steps,", sum(len(l.split()) for s in STEPS for l in s["lines"]), "words")
