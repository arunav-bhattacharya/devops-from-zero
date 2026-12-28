# A small network in the cloud: storyboard

**Claim:** In the cloud you rent: two copies in two zones, only the needed rights, and an alarm for the cost.

**The idea:** Clara, a doctor, cannot open a patient file for five hours, because the data centre with the app has no power. The team pays for two copies, but both are in the same zone. A taxi company with two flats in two houses shows the reason one time, in steps 3 and 4. After that, the story is only the work of Kate, an engineer of Practice Desk. She plans the network again on paper, in one file that a small script checks, and then she turns zone a off in this plan.

| Real thing | In the story |
|---|---|
| The cloud provider | The owner of the houses |
| A zone | One house with its own power |
| A server | A rented flat |
| The rights of a program | A key that opens one door only |
| The bill | The rent, which runs also when the flat is empty |

## Where the comparison stops

1. A flat has a contract for months, and most servers are rented by the second.
2. A subnet, a route and a security group have no partner in the houses. Steps 8 to 20 show them flat, in one picture that grows.
3. Clara, the five hours, the nine patients and the budget are examples. Large data centres have batteries and generators, so five hours are rare, but a zone can fail.
4. The film plans the network and does not build it. The terminal lines are real runs of the scripts in labs/practice-desk-network (redo/brief/runs/d12). What the real cloud does in step 25 is from the documentation of AWS: a health check each 30 seconds with two failures, and 60 to 120 seconds for the database.
5. The prices of step 22 are examples from the price pages of AWS for US East, December 2026.
6. Step 16 shows the NAT gateway with its public address in one tile. In AWS, the gateway writes a private address of its own, and the internet gateway changes it to the public one. The addresses 198.51.100.x are reserved for documents (RFC 5737).

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Two copies, one building |  | 44 s |
| 2 | Kate looks at the old plan |  | 33 s |
| 3 | Two flats in two houses | Two houses | 33 s |
| 4 | Keys and rent | Two houses | 25 s |
| 5 | What is a cloud? |  | 34 s |
| 6 | What is a region? |  | 34 s |
| 7 | What is a zone? |  | 36 s |
| 8 | What is a private network? |  | 31 s |
| 9 | What is a block of addresses? |  | 42 s |
| 10 | What does the slash mean? |  | 50 s |
| 11 | What is a subnet? |  | 38 s |
| 12 | The plan is a file |  | 36 s |
| 13 | The same block two times |  | 30 s |
| 14 | What is a private address? |  | 45 s |
| 15 | What is a route? |  | 39 s |
| 16 | What is a NAT gateway? |  | 46 s |
| 17 | One way out for each zone |  | 24 s |
| 18 | A place for each part |  | 42 s |
| 19 | The database needs a second copy too |  | 35 s |
| 20 | What is a security group? |  | 38 s |
| 21 | What is a policy? |  | 48 s |
| 22 | What costs money when nobody uses it? |  | 33 s |
| 23 | What is a budget? |  | 36 s |
| 24 | The full network in one picture |  | 36 s |
| 25 | Zone a loses its power again |  | 37 s |
| 26 | When is one zone enough? |  | 37 s |
| 27 | Dos and don’ts |  | 36 s |
| 28 | Your turn |  | 33 s |

Total: about 17:11.

### 1. Two copies, one building

**Picture:** Clara, a doctor, at her desk in the practice room, with her laptop (picture cu13-practice). The page of Practice Desk is large beside her: the top line with the name of the app, and under it a white, empty page at "white". The sign "Expected: Two copies" (green, tick) at "copies" in sentence 5, the sign "Wrong: Both are down" (red, cross) at "building" in sentence 5. At "building" in sentence 3 the panel comes: two houses on one cable, in each house one copy of Practice Desk with a lit window. At "power" in sentence 4 the cable gets red, with the label "zone a", and the two windows go dark. At the title, each house has its own cable: zone a is dark, and in zone b the window is green.

1. Clara, a doctor, opens the file of a patient, and the page stays white.
2. Nine patients wait, and she cannot see which medicines they take.
3. The app, Practice Desk, runs in a data centre: a building full of servers.
4. This building has no power, and this lasts for five hours.
5. The team pays for two copies of the app, but both copies stand in this one building.
6. They tested the loss of one server. Nobody asked where the second copy stands.
7. In a cloud, you rent your servers, and you also choose the place of each one: its zone.
8. In this video, you plan a network in two zones, limit the rights of a program, and watch the cost.

### 2. Kate looks at the old plan

**Picture:** Kate at the left with her laptop. At the right the old plan as a simple list with the head "part" and "place": "app, copy 1: private-a" at "first copy", "app, copy 2: private-a" at "second copy", "database: private-a" at "database". At "zone" a frame closes around the three places, with the name "zone a". At "dark" the frame and the three lines go dark, with one red cross. At the last sentence a broken server with a tick (the second copy works), and beside it a dark building with a cross.

1. Kate is an engineer of Practice Desk. When the power is back, she opens the plan of its servers.
2. The first copy of the app has a place with the name private-a.
3. The second copy has the same place, private-a.
4. The database with all the patient files is there too. The letter a is the zone.
5. So the three stood in one zone, and when this zone went dark, all three went dark.
6. Two copies help when one server breaks. They do not help when the building has no power.

### 3. Two flats in two houses

**Picture:** A street in soft 3D with two houses, each with its own power cable from the street. In the first house one flat with a light: a desk, a telephone, a person of a taxi company. At "dark" in sentence 3 the house goes dark and the telephone with it. At "same house" a second flat in the same house lights up, and then the two go dark together (red). At "different house" the desk stands in the second house. At the last sentence the first house goes dark, and the telephone in the second house rings (green).

1. Think of a taxi company. Its telephone must work day and night.
2. It does not build a house. It rents a flat, and puts a desk and a telephone in it.
3. But when the house goes dark, the telephone is dead, and no taxi comes.
4. A second flat in the same house does not help, because the two go dark together.
5. So the company rents its second flat in a different house, with its own power.
6. Now one house can go dark, and the calls go to the other flat.

### 4. Keys and rent

**Picture:** The same two houses. At "roof" the owner of the houses with a tool bag stands in front of a house. At "key" the taxi company has a board with keys. At "cleaner" a person with a bucket gets one small key: it opens the door of the office (green), and it does not turn in the door of the money room (red). At "rent" a paper with the rent for each flat, one of the flats is empty, and the amount still counts. At the last sentence three small signs beside each other: two houses, one key, one bill.

1. The owner looks after the houses: the roof, the walls and the power.
2. The company looks after its flats, and it decides who gets a key.
3. The cleaner gets a key that opens one door only.
4. And the rent runs each month, also when a flat is empty.
5. Two houses, small keys, and an eye on the rent: Kate needs the same three things.

### 5. What is a cloud?

**Picture:** At the left Kate with a page of the provider: a button "Start a server". At the right, far away, a building with many racks. At "asks" a request goes from her to the building, and one rack slot gets a light: her server. At "pays" a small clock with an amount runs beside it. At "delete" the light goes out and the clock stops. At "building" the building gets the label "the provider", and at "runs" the content of the server (the app and its data) gets the label "Kate". At "AWS" the known sign of AWS.

1. In a cloud, a company rents you computers over the internet. This company is the provider.
2. Kate does not buy a server. She asks for one, with a click or with a command.
3. The provider starts it in one of its buildings.
4. She pays for it while it runs, for most servers second by second. A delete ends this.
5. The provider looks after the building and the machine. What runs on it is the job of Kate.
6. Her provider is AWS, the cloud of Amazon. Other clouds have similar parts, with other names.

### 6. What is a region?

**Picture:** A flat map of Europe with a small number of points. At "part of the world" the points get their names: Frankfurt, Ireland, Paris. At "Frankfurt" in sentence 2 this point gets large and blue. At "doctors" small points with practices in Germany, with short lines to Frankfurt. At "law" a paper with a border line around the country. At "Ireland" in sentence 5 the list of servers of Frankfurt shows on the screen, and one forgotten server in Ireland is not in it. At the last sentence this server gets red, with a clock that still counts money.

1. Where does this server stand? For this, Kate first chooses a region.
2. A region is a part of the world where the provider has data centres, for example Frankfurt.
3. The doctors of Practice Desk work in Germany, so she takes Frankfurt. A near server answers fast.
4. And some laws say in which countries the data of a patient can be.
5. The website of AWS shows the servers of one region at a time.
6. So a server that you forget in a different region is hard to see, and you still pay for it.

### 7. What is a zone?

**Picture:** The camera goes nearer to the point Frankfurt: a region as a large frame, with three separate places in it: zone a, zone b, zone c. At "power" each zone gets its own power cable. At "distance" the space between them gets a line with "some kilometres". At "cables" fast lines join the three. At "Practice Desk" two copies of the app appear in zone a. At "lost" zone a goes dark, the zones b and c stay light and are empty of her things. At the last sentence one copy moves to zone b, in green.

1. Now go nearer to Frankfurt. One region has several zones.
2. A zone is one data centre, or a small group of them, with its own power and its own cables.
3. The zones have some distance between them, so one fire or one flood does not hit them all.
4. Fast lines join the zones, so copies in two zones can work together.
5. Practice Desk had its two copies in zone a.
6. When zone a lost its power, the other zones still worked, but Kate had nothing there.
7. So the first rule is: two copies, in two zones.

### 8. What is a private network?

**Picture:** The big picture of the network begins here and grows until step 24. An empty region Frankfurt with zone a at the left and zone b at the right. Zone c is not drawn from now on. At "address" one server with an empty name label for its address. At "strangers" servers of other customers beside it, in grey. At "private network" a frame closes over zone a and zone b, and the grey servers stay outside. The name on the frame: "VPC". At "block" the text 10.0.0.0/16 on the frame, at "sixteen" the part /16 is marked, and the number 65,536 grows under it. At “which” the address labels of her servers have a question mark, large.

1. Kate plans the servers again, on an empty page.
2. Each server needs an address, or no other server can find it.
3. And her servers must not share a network with the servers of strangers.
4. So she gets a private network in the cloud. AWS calls it a VPC, a virtual private cloud.
5. It belongs to one region, and it goes over all zones of this region.
6. Kate also chooses the addresses of the servers in it. Which ones, and how many?

### 9. What is a block of addresses?

**Picture:** An address in four large fields. At “255” a small scale 0 to 255 under one field. At “possible” the count 256. At “fixes” the fields get 10, 0, 1 with a lock, and the fourth field is free. At “first” the last field runs: 0, 1, 2 ... 255, and beside it a grid of small squares fills. At “block” a frame with the name “a block: 256 addresses”. Then two questions: 10.0.1.7 goes into the frame (green), 10.0.2.7 stays outside, its third number is red.

1. An address has four numbers, and each one goes from zero to two hundred and fifty-five.
2. With the zero, this makes two hundred and fifty-six possible values for each number.
3. Now Kate fixes the first three: ten, zero and one. Only the last number is free.
4. The first address ends with zero, the next one ends with one, and so on, until two fifty-five.
5. So there are two hundred and fifty-six addresses. Such a group is called a block.
6. Is ten dot zero dot one dot seven in this block? Yes, its first three numbers are the same.
7. Is ten dot zero dot two dot seven in it? No, because the third number is different.

### 10. What does the slash mean?

**Picture:** The block of the step before, now as text: 10.0.1.0/24, with a mark on /24 at “twenty-four”. At “eight” each of the four fields opens into eight small places with 0 or 1. At “three” three groups of eight get blue and a lock: 8 + 8 + 8 = 24. At “sixteen” only two groups are blue: 10.0.0.0/16. At “values” 256 × 256, and the result 65,536. At “smaller” two bars: /24 short, /16 long. At “zero” no group is blue: 0.0.0.0/0, each address on the internet. At the last sentence 10.0.0.0/16 alone, large: the network of Kate.

1. Kate writes this block in a short form, and at its end stands slash twenty-four. Why twenty-four?
2. A computer writes each of the four numbers with eight digits, and each digit is zero or one.
3. Three numbers are fixed, and three times eight is twenty-four. The slash says how much is fixed.
4. Slash sixteen fixes only two numbers, because two times eight is sixteen. Two numbers are free.
5. The third number has two hundred and fifty-six values. Each value is a block like the one before.
6. So there are two hundred and fifty-six such blocks: more than sixty-five thousand addresses.
7. A smaller number after the slash makes a larger block.
8. And slash zero fixes nothing. Four zeros and slash zero mean all addresses of the world.
9. For the full network, Kate takes the block ten dot zero, slash sixteen.

### 11. What is a subnet?

**Picture:** The big picture of the network, with the block 10.0.0.0/16 as one long bar on top. At "cuts" small pieces come out of the bar. At "exactly one zone" one piece goes into zone a and stands there as a frame, and a piece that lies over the border of two zones gets a red cross. At "fifty-six" the text /24 and the number 256. At "five" five small squares of the piece get grey, and the number 251 stays. At "two kinds" the names public and private. At "four" the four frames stand: public-a and private-a in zone a, public-b and private-b in zone b.

1. But which addresses belong to zone a, and which ones to zone b?
2. Kate cuts the large block into small blocks. Such a small block is a subnet.
3. Each subnet stands in exactly one zone. It cannot go over two of them.
4. Each subnet gets a block with slash twenty-four. This is two hundred and fifty-six addresses.
5. AWS keeps five of them for its own work, so two hundred and fifty-one are free.
6. Kate needs a subnet that the internet can reach, and a subnet that it cannot reach.
7. She needs the two kinds in the two zones, so she needs four subnets.

### 12. The plan is a file

**Picture:** At the left the editor with plan.json: the four lines of the subnets come one after the other at their names. At "script" the terminal at the right, folder practice-desk-network. typed: python3 subnet_plan.py. Then the real output, six lines (the first one is the network). At "free" the column 251 free is marked, at "plan OK" the last line in green. At "no way out" these words are marked in the four lines.

1. Kate writes the four subnets into a file, plan dot json.
2. Each line has a name, a block and a zone.
3. Public-a gets the block ten dot zero dot one, and public-b gets ten dot zero dot two.
4. Private-a gets ten dot zero dot eleven, and private-b gets ten dot zero dot twelve.
5. A small script checks this plan before she builds it. She starts it with Python.
6. For each subnet it shows the zone and the free addresses, and at the end: plan OK.
7. It also says: no way out. Kate adds this later.

### 13. The same block two times

**Picture:** The editor with plan.json. At "copies" the line private-a goes down one time as a copy, the name and the zone change, and the block 10.0.11.0/24 stays, in red. In the big picture the two private frames get the same address 10.0.11.5, and a letter to this address stands between them with a question mark. At "script" the terminal: python3 subnet_plan.py, and its last line OVERLAP: private-a and private-b, in red. At "twelve" the block gets 12 again, the script runs again, and plan OK comes in green.

1. Now a frequent mistake. Kate copies the line of private-a, and forgets to change the block.
2. The two subnets now have the same addresses.
3. A message to such an address has two possible places, and that cannot work.
4. Kate runs the script again, and it finds the fault: overlap, private-a and private-b.
5. AWS refuses such a plan too, but only when you build it.
6. On paper, the repair is one number. She writes twelve again, and the plan is OK.

### 14. What is a private address?

**Picture:** Two networks side by side, each with its own frame: the network of Kate and the network of a different company. In each one a server with the same address 10.0.1.5. At “fault” a green tick: they never meet. At “message” an envelope “to: 10.0.1.5” comes from the internet above, and stands between the two with a question mark. At “throw” it goes away, red. At “private” the two labels get the name “private address”. At “one time” the server of Kate gets a second label, 198.51.100.20, and at “public” its name: “public address”. A new envelope finds it (green).

1. A server of Kate has the address ten dot zero dot one dot five. A different company has it too.
2. In one network, this is a fault. In two separate networks it is fine, because they never meet.
3. But now a message on the internet is for this address. Which of the two servers does it mean?
4. Nobody can say. So the routers of the internet throw such a message away.
5. An address that works only in its own network is private. All that begin with ten are private.
6. To talk to the internet, a server also needs an address that exists only one time in the world.
7. This is a public address. Kate rents it from AWS, and gives it only to parts that need it.

### 15. What is a route?

**Picture:** The big picture of the network with the four subnets. At "table" a small table with two columns, "for" and "go to". At "one line" the first line: 10.0.0.0/16, this network. At "talk" thin lines join the four subnets. At "internet gateway" a gate with the name "internet gateway" comes on the upper edge of the frame, and the internet over it. At "second line" the line "all other addresses: internet gateway" comes into the table of the two public subnets, and these two frames get a green way to the gate. At the last sentence the word public on the frame gets small, and the line of the table is marked.

1. The subnets have addresses now, but no way to the internet.
2. A route is one line in a table: for these addresses, go this way.
3. One line is always there: the addresses of the network stay in the network.
4. So the four subnets can already reach each other.
5. Now Kate adds a gate to the network: the internet gateway.
6. She gives the two public subnets a second line: all other addresses go to this gateway.
7. It begins with four zeros and slash zero. It fits each address, but the more exact line wins.
8. This line makes a subnet public. Its name does not.

### 16. What is a NAT gateway?

**Picture:** The big picture of the network, zone a. At “outside” an arrow from the internet to private-a stops at the edge of the frame. At “private” in sentence 3 the server shows its address 10.0.11.5, and an answer to it is thrown away. At “gateway” the NAT gateway comes into public-a, with its public address 198.51.100.7. At “writes” the paper of the request changes its sender from 10.0.11.5 to 198.51.100.7, and at “notes” a small note stays at the gateway: “10.0.11.5 asked”. At “answer” the answer comes to 198.51.100.7, the note gets a mark, and the answer goes on to 10.0.11.5. At “stranger” a grey message comes to the gateway, finds no note, and goes away. At the last sentence the long form.

1. The private subnets do not get this line, so nobody can start a connection to them from outside.
2. But the app must go out sometimes, for example to download an update.
3. Its address is private, so no answer from the internet can find it.
4. So Kate plans a NAT gateway in a public subnet. It has a public address.
5. It takes the request, writes its own address on it as the sender, and notes who asked.
6. The answer comes to the gateway. It reads its note, and gives the answer to the app.
7. A message of a stranger comes too. The gateway finds no note for it, and throws it away.
8. NAT means network address translation: one address goes in the place of a different one.

### 17. One way out for each zone

**Picture:** The big picture of the network with one NAT gateway in public-a. At “share” both private subnets use it. At “loss” zone a goes dark, and private-b has no way out (red). At “two” each zone has its own gateway. The terminal: python3 subnet_plan.py with public, public, private, private in the last column, and plan OK.

1. Kate has two zones. If they share one gateway, the loss of its zone closes the way out for both.
2. So she plans two gateways, one in each public subnet.
3. She writes the four ways into the plan and runs the script again.
4. Now it says: public, public, private, private.
5. Private means here: a way out through the gateway, and no way in.

### 18. A place for each part

**Picture:** The big picture of the network. At "load balancer" this part comes into public-a and public-b, with one arrow from the internet gateway. At "copies" two containers with the name Practice Desk go into private-a: first the old places. The terminal: python3 subnet_plan.py | tail -4, and its four lines: app: private-a, private-a / database: private-a / ONE ZONE: app / ONE ZONE: database. The two last lines in red. At "one word" the editor with the line "app": ["private-a", "private-b"], and in the picture the second copy moves to private-b, in green. The script runs again, and the line ONE ZONE: app is gone.

1. The network is ready, and now each part of Practice Desk needs its place.
2. In front stands a load balancer. It takes each request, and gives it to a copy that works.
3. It must reach the internet, so it stands in the two public subnets.
4. The copies of the app go into the private subnets.
5. Kate writes the old places into the plan, runs the script, and tail shows its last lines.
6. One zone, it says, for the app and for the database. This is the fault that cost five hours.
7. She changes one word: the second copy goes to private-b.
8. She runs the script again, and now only the database has this fault.

### 19. The database needs a second copy too

**Picture:** The big picture of the network with the two copies of the app. At "database" the cylinder of the database in private-a gets a red ring. At "standby" a second cylinder with a paler colour comes into private-b, with the name "standby". At "change" a small paper with a medicine goes into the first one and at the same time into the second one, and only then a tick goes back to the app. At "fails" the first cylinder goes dark, the second one gets the full colour, and the lines of the app go to it. A small line of time says "60 to 120 seconds". At the end the terminal: python3 subnet_plan.py | tail -4, with plan OK in green.

1. What can two copies of the app do when the only database is lost? Nothing.
2. So the database gets a second copy in private-b: the standby.
3. Each change goes to the two copies, so the standby has all the patient files.
4. The standby only waits. The app talks to the first database.
5. When the first one fails, AWS makes the standby the new database, and no person must do it.
6. In most cases, this takes one to two minutes.
7. Kate adds private-b for the database, runs the script, and it says: plan OK.

### 20. What is a security group?

**Picture:** The big picture of the network. At "each other" thin grey lines from each part to each other part. At "security group" a closed ring with a lock comes around the load balancer, then around the two copies of the app, then around the two databases. Each ring gets a small name label with its rule at its sentence: "443 from all" at "internet", "8000 from the load balancer" at the app, "5432 from the app" at the database. Only these three green arrows stay, and all grey lines go. At the last sentence an arrow from the load balancer to the database stops at the ring, in red.

1. The routes let each server reach each other server. But who has a reason to do this?
2. A security group is a lock around a server: a list of those who may come in.
3. All others stay out.
4. The load balancer takes requests from the whole internet, on port four hundred and forty-three.
5. The app takes requests only from the load balancer.
6. And the database takes requests only from the app.
7. The answer to such a request goes back without a rule of its own.
8. So a program that has no reason to talk to the database cannot reach it.

### 21. What is a policy?

**Picture:** At the left a small program with the name "report", at the right a bucket with files, the name practice-desk-reports. Between them a checkpoint with the name IAM. At "call" a request of the program goes to the checkpoint and waits. At "policy" a paper comes to the checkpoint. The terminal below: typed: jq with the filter and read-one-bucket.json, two lines. Its two lines come at "list" and at "read": Allow s3:ListBucket on arn:aws:s3:::practice-desk-reports, and Allow s3:GetObject on arn:aws:s3:::practice-desk-reports/*. At "delete" a request to delete stops at the checkpoint, in red. At the last sentence the small key of step 4, flat, one time.

1. A security group is for messages. But who may read a file, or delete a server?
2. Such an order to AWS is a call. The service IAM asks for each one: may this program do this?
3. IAM means identity and access management. The answer is in a policy, a small file with rights.
4. Each night, a report program reads files from a bucket. A bucket is a store for files.
5. Kate gives the program a policy. With the tool jq, she looks at its two lines.
6. The first line lets the program list this one bucket. The second line lets it read the files.
7. All that the policy does not allow is refused. So the program cannot delete a file.
8. It is the small key of the cleaner: it opens one door only.

### 22. What costs money when nobody uses it?

**Picture:** The big picture of the network, small, at the left. No request comes: the way from the internet is empty. At each name in sentences 2 to 4 the part gets a small coin that counts: the load balancer, the two NAT gateways, the four public addresses, a disk beside a server that is off. At "script" the terminal: python3 idle_cost.py with its four lines. At "ninety-five" the last line is marked: together 95.40 dollars. The note "Example prices, US East, no servers, disks or database" stands there from "example" on. At the last sentence the same picture with an empty desk of Kate, and the amount still grows.

1. Now the rent. Some parts cost money each hour, also when no request comes.
2. The load balancer is one of them, and the two NAT gateways are too.
3. Each public address costs money.
4. A disk also costs money, even when its server is off.
5. A second script of Kate, idle cost, counts the first three for thirty days.
6. With example prices of AWS, these alone cost about ninety-five dollars, and nobody used the app.
7. So a test network that you forget costs money each month.

### 23. What is a budget?

**Picture:** A bar for one month with a line at 200 dollars (note: example amount). The bar grows. At "email" in sentence 2 it comes near the line, and an email from AWS with the words "near your budget" comes to Kate. At "hours" the bar on the screen of Kate is a little behind the real bar. At "stops nothing" the bar goes over the line and grows more, in red. At "delete" Kate removes the NAT gateways and the load balancer of a test network, and only then the bar stands still, in green. At the last sentence a list with ticks: load balancer, NAT gateways, addresses, disks.

1. So Kate sets a budget: an amount for one month, and an email address.
2. When the cost comes near this amount, AWS sends an email.
3. The email can come some hours late, because AWS counts the cost only up to three times a day.
4. And the email stops nothing. All parts still run, and the cost still grows.
5. What stops the cost? You delete the parts that you do not need.
6. So for each test, Kate keeps a list of all that she made.
7. On the same day she deletes it, and looks for what is left.

### 24. The full network in one picture

**Picture:** The big picture of the network, complete, in three parts with their names: come in, work, control. Each part gets its light at its sentence and all others get pale. Come in: internet gateway, load balancer in public-a and public-b. Work: two copies of the app in private-a and private-b, the database in private-a, the standby in private-b, two NAT gateways. Control, beside the frame: security groups, policy, budget. At the last sentence a request goes one time from the internet to the database and back.

1. This is the full network in one picture. It has three parts: come in, work, control.
2. Come in: a request goes through the internet gateway to the load balancer.
3. The load balancer stands in the two public subnets, one in each zone.
4. Work: one copy of the app is in zone a, and one is in zone b.
5. The database is in zone a, and its standby is in zone b.
6. The NAT gateways are the way out, one for each zone.
7. Control: security groups are locks, policies give rights, and the budget looks at the cost.

### 25. Zone a loses its power again

**Picture:** The complete picture at the right, the terminal at the left. First: python3 subnet_plan.py steps/4-one-zone.json --lost a, with the lines load balancer: public-b / app: NOTHING LEFT / database: NOTHING LEFT, the two last ones in red, and zone a of the old plan is dark. Then typed: python3 subnet_plan.py --lost a, with load balancer: public-b / app: private-b / database: private-b, in green. In the picture zone a goes dark, zone b stays light. At "minute" the arrow to zone a goes away, all requests go to zone b, and at "standby" the standby gets the full colour. At the last sentence the laptop of Clara: the page with the file and the medicines.

1. Now Kate turns zone a off one more time, on paper. The script shows what is left.
2. First she asks it about the old plan. For the app and the database, it says: nothing left.
3. Then she asks it about the new plan.
4. The load balancer is left in public-b, and the app and the database in private-b.
5. In the real cloud, the load balancer tests each copy again and again.
6. After about one minute, it sends all requests to zone b. The standby becomes the database.
7. Clara waits one or two minutes, opens the file again, and sees the medicines.

### 26. When is one zone enough?

**Picture:** Three questions from top to bottom, and at the right of each one its answer: one server in one zone and a backup; two zones for the app and the data; two regions, with the note "few apps".

1. Two zones cost more, because you pay for each part two times. So ask three questions.
2. Can your app be closed for some hours? A page with your address and telephone number can.
3. Then one server in one zone is enough, with a good backup in a different place.
4. Do people need the app at each hour, as Clara needs her files?
5. Then use two zones, for the app and for its data.
6. Must the app work when a full region fails? Few apps need this.
7. It means a second network in a second region, and much more work.

### 27. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.

1. Some rules help you with your first network.
2. Write the zone beside each copy, because two copies in one zone fail together.
3. Make one zone strong enough for all users, because one day it is alone.
4. Check the blocks before you build, because you cannot change the size of a block later.
5. Do not put a database into a public subnet, because only the app needs it.
6. Do not give a program all rights, because then a stolen key opens each door.
7. And do not trust the email of a budget, because it stops nothing.

### 28. Your turn

**Picture:** The two houses of the opening, each with its own cable: zone a is dark, the window in zone b is green, and Clara works at her laptop beside them. At "rent" the claim, large, in three lines: two zones, small rights, an alarm for the cost. At "write" a paper with two columns, "copy" and "zone", and three empty lines. At "same zone" two lines get zone a and one red mark.

1. Look at the practice of Clara one last time. Zone a is dark, and she reads her files.
2. In the cloud, you rent servers, and you choose their place.
3. So take two copies in two zones, only the needed rights, and an alarm for the cost.
4. Now open the website of your cloud, and choose one app that you know.
5. Write down the zone of each copy of this app, and the zone of its database.
6. If you write the same zone each time, you know what to repair first.
