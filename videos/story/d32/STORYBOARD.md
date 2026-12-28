# Terraform: names, not numbers: storyboard

**Claim:** With count, a copy is a place in the list. With for_each, a copy is a name. So give named things names.

**The idea:** Kate is on call for the Teashop. One name goes out of a list, and Terraform deletes three servers. Cards on a wedding table show the reason one time, in steps 4 and 5: with numbers, one guest who does not come moves all the others. After that, the story is only the work of Kate: she builds the case with three containers, makes copies with count, loses an order, gives each copy a name with for_each and a moved block, and takes Berlin out again.

| Real thing | In the story |
|---|---|
| The list of cities | The list of guests |
| A server | A place at the table |
| count, with the numbers 0, 1, 2 | Cards with only a number |
| for_each, with a key for each copy | Cards with a name |

## Where the comparison stops

1. A guest who moves is still the same guest. A server that gets another number is destroyed and built again, empty. Step 6 says this.
2. The Teashop, its pipeline and the lost orders are examples. The start script that forces a new server is real at Google Cloud (metadata_startup_script). At AWS, a new start script only stops and starts the server, if user_data_replace_on_change is not set. A new name label alone replaces nothing.
3. On the laptop, the setting with the city is an environment variable of a container. Docker cannot change it on a container that exists.
4. Orders on the server itself are bad design. The film uses a file only to show that a container is new. Steps 16 and 23 say this.
5. Each terminal line comes from a real run (redo/brief/runs/d32) with Terraform 1.17.3 and the provider kreuzwerker/docker 4.7.0. The film shows long outputs in a short form.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One name less, three servers gone |  | 43 s |
| 2 | The plan that nobody read |  | 44 s |
| 3 | The same case on a laptop |  | 31 s |
| 4 | Places with a number |  | 30 s |
| 5 | Places with a name |  | 20 s |
| 6 | Count and for_each |  | 33 s |
| 7 | What is a variable? |  | 30 s |
| 8 | What is a type? |  | 34 s |
| 9 | A rule of your own |  | 27 s |
| 10 | What is an expression? |  | 32 s |
| 11 | What is a local value? |  | 29 s |
| 12 | What is an output? |  | 26 s |
| 13 | What is count? |  | 33 s |
| 14 | Three shops from one block |  | 25 s |
| 15 | The address of a copy |  | 26 s |
| 16 | An order in Oslo |  | 29 s |
| 17 | Berlin goes out of the list |  | 35 s |
| 18 | The order is gone |  | 34 s |
| 19 | What is for_each? |  | 35 s |
| 20 | From count to for_each |  | 35 s |
| 21 | One goes, two stay |  | 32 s |
| 22 | When do you need which one? |  | 28 s |
| 23 | Dos and don’ts |  | 39 s |
| 24 | The park again, and your turn |  | 38 s |

Total: about 12:47.

### 1. One name less, three servers gone

**Picture:** Kate, on call for the Teashop, in a park with her phone (kate-phone). The large phone shows the alarm app of the Teashop: at “Berlin, Oslo and Rome” three rows with a green point; at “closes” the row Berlin turns grey, “closed”; at “down” Oslo and Rome turn red, “down”. Signs: Expected “One server goes” (green), Wrong “Three servers go” (red). Behind the scene, at “place”: a row of three cinema seats, straight and large, with the numbers 0, 1 and 2, and on them Berlin, Oslo and Rome, each with a bag (“orders”). At “moved” Berlin leaves, Oslo moves to seat 0 and Rome to seat 1; both moves are red, and each bag stays behind and goes away. Seat 2 is empty and goes. At “three to destroy” a paper with the last line of the plan: “2 to add, 3 to destroy”. At the title (“name”) the same row with a name plate in place of each number: Berlin and its seat are gone, Oslo and Rome sit at their old places with their bags, green.

1. Your shop has one server for each city: Berlin, Oslo and Rome.
2. The shop in Berlin closes, so a colleague takes one name out of a list.
3. Minutes later, your phone reports that Oslo and Rome are down too.
4. Terraform knew each server only by its place in the list, and the places moved.
5. So it deleted all three servers and built two empty ones. The orders of the day are gone.
6. The last line of the plan said: three to destroy. But nobody read it.
7. With Terraform, you can also give each copy a name in place of a number.
8. In this video, you use variables, try expressions, and make copies that keep their names.

### 2. The plan that nobody read

**Picture:** Kate at her desk with a laptop. At the left a commit on GitHub, “Berlin closes”, with the two lines - default = ["berlin", "oslo", "rome"] and + default = ["oslo", "rome"]; at “one word” a mark on berlin, at “right” a green tick on the change. At “pipeline” the page of a run: change, then plan, then apply, with no person between them. At “log” the dark log of this run with the lines: “~ ...startup_script = # forces replacement” (a server in a cloud has no env), “Plan: 2 to add, 0 to change, 3 to destroy.”, “Apply complete!”; at “three to destroy” the number 3 gets a red mark. At “start script” a server (rack) with a small paper: “CITY=berlin”; at “new server” the paper changes to “CITY=oslo”, the rack goes away and an empty one comes. A small note: “Example”.

1. This was the alarm of Kate, an engineer on call for the Teashop. Now she is at her desk.
2. She opens the change of her colleague. Only one word is gone, berlin, and the change is right.
3. A pipeline takes each change from Git and runs Terraform by itself. It does not wait for a yes.
4. In its log, Kate finds the last line of the plan: two to add, three to destroy.
5. She also finds the reason. Each server has a start script, and the script has the city in it.
6. At this cloud, a new start script means a new server. All of this was in the log.
7. But why does Oslo get a new script, when only Berlin closes?

### 3. The same case on a laptop

**Picture:** The laptop of Kate with Docker as one large field; in it three empty places with a dashed edge. At “containers” a server (rack) becomes a shipping container. At “folder” the folder cities with one file, main.tf. The editor shows its top: the block terraform with the provider kreuzwerker/docker, and the block docker_image "nginx", without all lines (lines 1 to 8 and 28 to 31 of the file). Then the terminal in the folder cities: terraform init, output “- Installing kreuzwerker/docker v4.7.0...” and “Terraform has been successfully initialized!”. At “missing” the three dashed places get a question mark.

1. Kate builds the case again on her laptop, so nothing real can break.
2. In place of three servers, she uses three containers: closed boxes, each with one program.
3. She makes a folder with the name cities. The file main dot T F comes into it.
4. Its top has the provider, which talks to Docker, and the image, the packed web server.
5. She types terraform init, and Terraform gets the provider.
6. Two things are still missing: the list of the cities, and the containers.

### 4. Places with a number

**Picture:** Soft 3D: a long table at a wedding, white cloth, flowers. Three places with a plate, and on each a card with only a number: 1, 2, 3. A list hangs at the left: Anna, Ben, Clara. At “Anna” she sits down at 1, at “Ben” he sits at 2, at “Clara” she sits at 3. At “cannot come” Anna goes away and a line goes through her name; the names in the list move up. At “first” Ben stands up and goes to place 1, at “Clara” Clara goes to place 2; both ways are red. Card 3 stands alone and goes away.

1. Think of a table at a wedding. Each place has a card, and the card has only a number.
2. The list of guests says who sits where. Anna is first, Ben is second, and Clara is third.
3. Then Anna cannot come, and somebody takes her name out of the list.
4. Now Ben is first on the list, so he must go to place one. Clara must go to place two.
5. Only one guest does not come, but all the others move.

### 5. Places with a name

**Picture:** The same table, the same three people, the same clothes. Now each card has a name: Anna, Ben, Clara. At “cannot come” Anna goes away; at “card” her card and her chair go away. Ben and Clara stay on their chairs. At “his name” Ben looks at his card, green tick; then the same tick at Clara. The gap between the places can stay: nobody moves.

1. The next wedding has cards with names: Anna, Ben and Clara.
2. Again, Anna cannot come. Her card goes away, and her chair too.
3. Ben looks for the card with his name, and it is still at the same place.
4. Nobody else moves, because a name does not change when another name goes.

### 6. Count and for_each

**Picture:** Flat again. Pairs come one after the other, each at its word: the list of cities = the list of guests; a server = a place at the table; count with the cards [0] [1] [2] = the cards with a number; for_each with the cards ["berlin"] ["oslo"] ["rome"] = the cards with a name. At “the same guest” Ben walks from one chair to the other with his bag, tick. At “destroys” a rack with a full disk goes away, and an empty rack comes at the other place, red. At the last sentence the laptop of Kate with two empty tables: “count” and “for_each”.

1. The list of guests is the list of the cities, and each place at the table is a server.
2. Cards with a number: in Terraform, the name for this is count.
3. Cards with a name: the name for this is for_each.
4. The picture stops at one point. A guest who goes to another place is still the same guest.
5. A server cannot go. Terraform destroys it, and builds a new, empty one at the other place.
6. Kate now tries both ways on her laptop, first with numbers, then with names.

### 7. What is a variable?

**Picture:** The editor with main.tf. At “each container” three small container blocks for a moment, each with its own city written in it and the word “berlin” at four places in red; then they go away. At “variable” the block comes line by line: variable "cities" {, default = ["berlin", "oslo", "rome"], } (the line type comes in the next step). At “three” a mark on the three texts. At “var dot cities” a small line var.cities at the right with an arrow to the block. At “outside” a hand at the edge of the file with the option -var='cities=["oslo","rome"]', and the file itself does not change.

1. Where does the list of the cities stand? If it is in many lines, each change has many places.
2. So Kate writes it one time, as a variable. A variable is a setting with a name.
3. The name is cities. The default is its normal value: berlin, oslo and rome.
4. Each other line of the file can read the list with var dot cities.
5. And with the option var, a person can give another list from outside, and change no file.

### 8. What is a type?

**Picture:** The same block, and at “type” its new line type = list(string) gets a mark. At “string” one text “oslo” in its quotes; at “order” the three texts get their order: 0, 1, 2 small below. At “first port” the second block comes: variable "first_port" { type = number, default = 8101 }. Then the terminal: terraform plan -var='first_port=tea', and the output in three lines: “Error: Invalid value for input variable”, “Unsuitable value for var.first_port ...: a number”, “is required.” (red mark on “a number is required”). At the last sentence Docker, still empty, green tick.

1. A value from outside can be wrong. So a variable has a type: the kind of value that it takes.
2. Cities is a list of string. A string is a text, and a list keeps its texts in order.
3. Kate adds a second variable, first port. It is the port of the first shop, and its type is number.
4. She tests it with a wrong value, the word tea.
5. Terraform stops with an error: a number is required.
6. It stops before it changes a container, so a wrong value costs nothing.

### 9. A rule of your own

**Picture:** At “eighty” the number 80 at the door of the type number: the door opens, green, but behind it a sign “for the system” in red. At “validation” the block first_port grows by four lines: validation {, condition = var.first_port > 1024, error_message = "The port must be over 1024.", }. A mark goes to condition at “condition” and to error_message at “message”. Then the terminal: terraform plan -var='first_port=80', output “Error: Invalid value for variable”, “var.first_port is 80”, “The port must be over 1024.” At “own message” a line joins the message in the file and the message in the terminal.

1. Eighty is a number too, but Kate does not want it here. The low ports are for the system.
2. A type cannot know this. So she adds a rule of her own: a validation.
3. The condition says what must be true: the port is over one thousand and twenty-four.
4. The error message is for the person who gives a wrong value.
5. She tries port eighty. Terraform stops, and shows her own message.

### 10. What is an expression?

**Picture:** At “other values” two small cards: 8101 stands in the file, 8102 has a question mark. At “formula” a cell of a spreadsheet with =A1+1 for a moment. Then the terminal. typed: terraform console. Then, each at its word: > length(var.cities) gives 3; > var.cities[0] gives "berlin"; > var.first_port + 1 gives 8102. At “zero” the list at the right with 0, 1, 2 over berlin, oslo, rome, mark on 0. At the last sentence Docker is still empty.

1. Some values stand in the file. Other values come from them, for example the next port.
2. An expression is a small text that gives a value, like a formula in a spreadsheet.
3. With terraform console, Kate can try one. She types the length of var dot cities, and gets three.
4. Var dot cities with a zero gives berlin, because Terraform begins to count at zero.
5. And first port plus one gives eighty-one oh two.
6. The console builds nothing, so it is a safe place to try.

### 11. What is a local value?

**Picture:** At “firewall” a wall with a guard and an empty form: “open from port ... to port ...”. The first field gets 8101. At “last one” the expression comes in parts: 8101, + 3, - 1. At “name” the editor: locals { last_port = var.first_port + length(var.cities) - 1 }, a mark on last_port. At “outside” an arrow comes from outside to var.first_port; at “calculates” a small wheel turns inside the folder at local.last_port. The terminal: > local.last_port gives 8103, and the second field of the form gets 8103.

1. A teammate opens the firewall, the guard of the network, and needs the first and the last port.
2. The last port is an expression: the first port, plus three cities, minus one.
3. Kate gives this result a name, last port. Such a name for a result is a local value.
4. A variable comes from outside. A local value is a result that Terraform calculates in the folder.
5. In the console, local dot last port gives eighty-one oh three.

### 12. What is an output?

**Picture:** The teammate stands outside of the folder cities and looks at it: a closed folder. At “output” a small window opens in the folder. The editor: output "ports" { value = "${var.first_port} to ${local.last_port}" }. At “dollar sign” a mark on ${var.first_port}; at “value” the text becomes “8101 to 8103”, first the left number, then the right one. At “again” the command terraform output, without its result (the result comes in step 14, after apply).

1. The teammate does not read the file, but needs an answer from the folder.
2. An output is such an answer: a value that Terraform shows at the end of its work.
3. Kate writes an output with the name ports. It puts both numbers into one text.
4. A dollar sign with brackets means: put the value in at this place.
5. Later, the command terraform output shows the answer again.

### 13. What is count?

**Picture:** The editor. At “three blocks” three long blocks, nearly the same, with one red wrong port in the third one; then they become one block. The block docker_container "shop" comes line by line: count = length(var.cities); name = "tea-shop-${var.first_port + count.index}"; image; env = ["CITY=${var.cities[count.index]}"]; ports with external = var.first_port + count.index. At “copies” three dashed outlines at the right, with the large numbers 0, 1, 2. At “port” 8101, 8102, 8103 come on them, at “city” berlin, oslo, rome. A mark goes to count.index at “number”.

1. Now the containers. Kate can write three blocks, but then she writes the same text three times.
2. With count, one block makes many copies. Here, count is the length of the list, so three.
3. Each copy has its own number, count dot index: zero, one or two.
4. With this number, a copy finds its port: the first port plus the number.
5. And it finds its city: the text at the same place in the list.
6. The city goes into the environment, the settings that a container gets when it starts.

### 14. Three shops from one block

**Picture:** The terminal. terraform apply, then “Plan: 4 to add, 0 to change, 0 to destroy.”, “Enter a value: yes”, “docker_container.shop[0]: Creation complete after 0s”, the same for shop[1] and shop[2], “Apply complete! Resources: 4 added, 0 changed, 0 destroyed.”, “ports = "8101 to 8103"”. At the right Docker: after the yes, the three dashed outlines become three containers at the same time. The terminal gets clear: docker ps with three rows “4844fe6915fa  tea-shop-8101”, “ca0b9cf78062  tea-shop-8102”, “2da18a307488  tea-shop-8103”. At “output” the paper of the teammate gets “8101 to 8103”.

1. Kate types terraform apply. The plan has four to add: the image, and three shops.
2. She types yes, and in about one second, three containers start.
3. Under the result stands the output for the teammate: eighty-one oh one to eighty-one oh three.
4. With docker ps, Kate sees the three containers. Each name ends with the port.
5. For three cities, that is one block and one list.

### 15. The address of a copy

**Picture:** At the left the three containers with their cities berlin, oslo, rome. The terminal. typed: terraform state list. Output: docker_container.shop[0], docker_container.shop[1], docker_container.shop[2], docker_image.nginx. At “state” the notebook with four lines. At “address” a mark on shop[0], shop[1], shop[2], one after the other. At “not there” the word oslo looks for a place in the list and finds none, red. At “shop one” the container of Oslo gets the large sign “shop[1]”.

1. How does Terraform know which copy is which? Kate types terraform state list.
2. The state is the memory of Terraform. It joins each block of the file with the real thing.
3. Each copy has an address there: shop zero, shop one and shop two.
4. Look for the cities. They are not there. The address has only the number.
5. So for Terraform, Oslo is not Oslo. It is shop one.

### 16. An order in Oslo

**Picture:** The terminal: docker exec tea-shop-8102 sh -c \ / 'echo order 1042 > /orders.txt' in two lines, then docker exec tea-shop-8102 cat /orders.txt with the output order 1042. At the right the container of Oslo is open at the front: at “writes” a paper “order 1042” goes into it. At “database” a cylinder “orders” outside of the container for a moment, green tick, with the note “in a real shop”. At “id” the id ca0b9cf78062 comes as a large sign on the container and stays.

1. The shop in Oslo is open, so an order comes in: order ten forty-two.
2. With docker exec, Kate runs a small command in the container, and writes the order into a file.
3. She reads the file with a second command, and the order is there.
4. A real shop keeps its orders in a database. Here, the file is only a test.
5. It shows if this is still the same container. The id of the container shows it too.

### 17. Berlin goes out of the list

**Picture:** The terminal. typed: terraform plan \ / -var='cities=["oslo","rome"]'. Output, only these lines: “# docker_container.shop[0] must be replaced”, “- "CITY=berlin",”, “+ "CITY=oslo",”, “# docker_container.shop[1] must be replaced”, “# docker_container.shop[2] will be destroyed”, “Plan: 2 to add, 0 to change, 3 to destroy.” (a note: “shorter than the real output”; “# forces replacement” stands behind env in the real output and gets a red mark at its words). Above it the list and the three containers: at “goes out” berlin goes, and oslo and rome move one place to the left in the list. The containers do not move. A line joins place 0 with container 0, and so on; at “Oslo” container 0 wants oslo, red; at “Rome” container 1 wants rome, red; at “no city” container 2 has no partner, red.

1. Now Berlin closes. Kate takes it out of the list, with the option var, and types terraform plan.
2. Shop zero had the city berlin. But now, the first text in the list is oslo.
3. So shop zero needs a new city. Docker cannot change it on a container: forces replacement.
4. Shop one had oslo, and it needs rome now. So the plan replaces it too.
5. And shop two has no place in the list any more. The plan destroys it.
6. The last line is the line from the log: two to add, three to destroy.

### 18. The order is gone

**Picture:** The terminal: terraform apply \ / -var='cities=["oslo","rome"]', “Enter a value: yes”, “Apply complete! Resources: 2 added, 0 changed, 3 destroyed.” After the yes, at the right all three containers go away, and two new ones come, with new ids 58b02469d4be and 903c8b956c04. The terminal gets clear: docker exec tea-shop-8102 printenv CITY gives rome (red mark); docker exec tea-shop-8102 cat /orders.txt gives “cat: /orders.txt: No such file or directory” (red). The same line comes for tea-shop-8101 if there is room. At “next apply” the terminal gets clear: terraform apply, “Apply complete! Resources: 3 added, 0 changed, 2 destroyed.”, and three new containers stand there, the one of Oslo with the id 0f1f3080f97d; then the command that writes order 1042 again, and the paper goes into Oslo.

1. The pipeline did not stop at this line. So Kate also goes on: she types apply, and yes.
2. Three containers go, and two new ones come.
3. She asks the container on port eighty-one oh two for its city. It says rome, not oslo.
4. And the order? No such file. It went away with the old container.
5. The option var is only for one run. The next apply brings back all three shops, new and empty.
6. Kate writes the order into Oslo again, because she wants to do the same test with names.

### 19. What is for_each?

**Picture:** The editor. At “map” the list ["berlin", "oslo", "rome"] becomes three lines: berlin = 8101, oslo = 8102, rome = 8103, and the type becomes map(number). At “key” a mark on berlin, at “value” on 8101. The block first_port and the local value last_port go away (the map has the ports now). At “for_each” in the container block the line count = length(var.cities) goes away with a minus, and for_each = var.cities comes with a plus. Then each.key at env, each.value at the port and the name. At the right three cards: shop["berlin"], shop["oslo"], shop["rome"]. At “beside” the port 8102 and oslo stand in one line, with a mark.

1. Now the second way: names. Kate changes the list into a map.
2. A map has pairs of a key and a value. Here, the key is the city, the value the port.
3. In the block of the container, for_each takes the place of count. It makes one copy for each key.
4. In a copy, each dot key is the city, and each dot value is the port.
5. The address has the name now: shop berlin, shop oslo and shop rome.
6. And each port stands beside its city, so it does not depend on the order.

### 20. From count to for_each

**Picture:** The terminal: terraform plan, last line “Plan: 3 to add, 0 to change, 3 to destroy.”, 3 and 3 red. At “state” two columns: the state with shop[0], shop[1], shop[2], the file with shop["berlin"], shop["oslo"], shop["rome"], and no line between them. At “moved” the editor with the new file moved.tf: moved { from = docker_container.shop[0], to = docker_container.shop["berlin"] }; at “three” the two other blocks. Each block draws one green line between the columns. The terminal gets clear: terraform plan with “# docker_container.shop[0] has moved to” / “docker_container.shop["berlin"]” and “Plan: 0 to add, 0 to change, 0 to destroy.” Then terraform apply, “Enter a value: yes”, “Resources: 0 added, 0 changed, 0 destroyed.” The three containers at the right never move; Oslo keeps 0f1f3080f97d and its order.

1. But the plan shows a new problem: three to add, three to destroy.
2. The state knows shop zero, and the file wants shop berlin. For Terraform, these are two things.
3. A moved block says that they are the same. From is the old address, and to is the new one.
4. Kate writes a block for each copy, three in all, and types terraform plan again.
5. Zero to add, zero to change, zero to destroy. Only the addresses change.
6. She types apply, and yes. The state has the names now, and each container is still the same.

### 21. One goes, two stay

**Picture:** The editor: the line berlin = 8101 gets a minus and goes away. The terminal: terraform plan, “# docker_container.shop["berlin"] will be destroyed”, “# (because key ["berlin"] is not in for_each map)”, “Plan: 0 to add, 0 to change, 1 to destroy.” with the 1 in blue. Then terraform apply, “Enter a value: yes”, “Resources: 0 added, 0 changed, 1 destroyed.” At the right only the container of Berlin goes away. The terminal gets clear: docker ps with “0f1f3080f97d  tea-shop-8102” and “1eb75c6c97c1  tea-shop-8103”, a green tick at each id; docker exec tea-shop-8102 cat /orders.txt gives order 1042, green. At the last sentence two small rows, one above the other: count “3 to destroy” red, for_each “1 to destroy” green.

1. Now Kate does the same test. Berlin closes, and its line goes out of the map.
2. The plan says: zero to add, one to destroy.
3. It also says why: the key berlin is not in the map any more.
4. She types apply, and yes. One container goes. Oslo and Rome have the same ids as before.
5. She reads the file in Oslo: order ten forty-two is still there.
6. It was the same change of one word. With numbers, three servers go, and with names, only one.

### 22. When do you need which one?

**Picture:** Three questions from top to bottom, each with its answer at the right, each at its sentence. “Two or three servers, always the same ones?” with two plain blocks and no loop. “Copies that are all the same?” with count = 3 and three equal containers. A small switch beside it at “switch”: count = 1 (on, one container), count = 0 (off, none). “A name for each copy?” with for_each and the three name cards berlin, oslo, rome, green.

1. When do you use which one? Three cases help you.
2. You have two servers, and this does not change. Then write two blocks. You need no copies.
3. You need five copies that are all the same. Then use count, because no copy has a name.
4. Count is also a switch: one means on, and zero means off.
5. Or each copy has its own name, for example a city or a customer. Then use for_each.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. Do: “Read the number of destroy”, “Keep data outside of the server”, “Write a moved block for a new address”. Do not: “count over a list of names”, “An automatic yes for a plan that destroys”, “A new key only for a nicer name”.

1. Some rules help you with all copies.
2. Read the number before the word destroy, because one word in a list can replace many servers.
3. Keep the data outside of the server, in a database, because a new server is empty.
4. Write a moved block for a new address, because without it, Terraform builds the server again.
5. Do not use count for a list of names, because all names after the gap move up.
6. Do not let a pipeline say yes to a plan that destroys, because then nobody reads it.
7. Do not change a key for a nicer name, because a new key is a new server.

### 24. The park again, and your turn

**Picture:** Kate in the park again, calm, the phone in her hand. The phone shows a message of the pipeline: “Berlin closes. 0 to add, 1 to destroy.” with the button “Approve”; at “yes” it turns green. The row of cinema seats of the opening, small, with name plates: at “One server” the seat Berlin goes, Oslo and Rome stay with their bags, green. At “place in the list” the cards [0] [1] [2], at “name” the cards ["berlin"] ["oslo"] ["rome"]. Below two steps for the viewer: “1. Search for count = length(” and “2. A list of names? Change it to for_each”.

1. Look at the park one more time. Berlin closes, and one line goes out of the map.
2. Now the pipeline stops when a plan destroys something. Kate reads: one to destroy. She says yes.
3. One server goes. Oslo and Rome stay open, and each order is still there.
4. With count, a copy is a place in the list. With for_each, a copy is a name.
5. So give names to things that have a name.
6. Now search your Terraform files for count with the word length. Is it a list of names?
7. Then change it to for_each before the next name goes out.
