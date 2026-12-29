# Images, layers and versions: storyboard

**Claim:** A tag is a label that can move to other content. A digest names exactly one content, on each server.

**The idea:** Two servers of the shop Nailbox run an image with the same name, nailbox:latest, and show two prices, 79 and 89 euros. The sign on an office door shows the reason one time, in steps 3 and 4: the sign stays, and the person behind it changes. After that, the story is only the work of Nina. She looks into the layers, moves the label in a small registry on her laptop, compares the digests of the two servers, and starts both with the same digest.

| Real thing | In the story |
|---|---|
| The tag | The sign on the door |
| The image | The person behind the door |
| A push with the same tag | A new person in the office, with the old sign |
| The digest | The fingerprint of one person |

## Where the comparison stops

1. You see at once that a new person sits in the office. Two images with the same tag look equal. Step 4 says this.
2. Layers have no partner in the office. Steps 5 to 8 show them flat, with real output.
3. Many shops keep prices in a database, and then a new image does not change them. In Nailbox, the price is a rule in the code. Step 2 says this.
4. Alice, her friend, the forty customers and the days are an example. The terminal lines come from real runs (redo/brief/runs/d18). The two servers were two containers with a Docker Engine of their own. Their registry was a container with the name registry.nailbox.example, without a password.
5. A real registry of a company asks for a sign-in before a push. The page says this.
6. The digests of the film belong to these runs. The viewer gets different ones, because an image also has the times of its files. The page says this.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | 79 euros, then 89 |  | 45 s |
| 2 | Two servers, one name |  | 45 s |
| 3 | The sign on the door | An office door | 29 s |
| 4 | The fingerprint | The same door, with two fingerprints | 31 s |
| 5 | What is a layer? |  | 40 s |
| 6 | She looks at the layers |  | 37 s |
| 7 | A deleted file stays in the image |  | 37 s |
| 8 | Two images share their layers |  | 37 s |
| 9 | What is a tag? |  | 32 s |
| 10 | A small registry on her laptop |  | 35 s |
| 11 | The label moves |  | 34 s |
| 12 | Why did server one not change? |  | 37 s |
| 13 | What is a digest? |  | 37 s |
| 14 | One name, two digests |  | 31 s |
| 15 | The new build gets a version |  | 32 s |
| 16 | The digest is in the last line |  | 35 s |
| 17 | The same content on each server |  | 30 s |
| 18 | The way back |  | 29 s |
| 19 | All parts in one picture |  | 38 s |
| 20 | When is a tag enough? |  | 28 s |
| 21 | Dos and don’ts |  | 35 s |
| 22 | One price for Alice |  | 31 s |
| 23 | Your turn |  | 34 s |

Total: about 13:17.

### 1. 79 euros, then 89

**Picture:** Alice at a street market with her phone (alice-phone). The phone shows the page of Nailbox: a drill, and its price. "79 euros" at "seventy-nine". At "again" the page loads and the price is "89 euros", in red. The sign "Expected: One price" (green, tick) at "again", the sign "Wrong: 79, then 89" (red, cross) at "eighty-nine" in sentence 2. In sentence 4 the panel comes, straight and large: two jars, for server 1 and server 2, with the same label "nailbox:latest". In the left jar is a paper with 79, in the right jar a paper with 89. The papers appear at "different content". Red is the label. At the title both jars have the paper 89, and in place of "latest" the label has the start of a long number, sha256:cce9ac..., in green.

1. At a market, Alice looks at a drill in the online shop Nailbox: seventy-nine euros.
2. She loads the page again, and now the same drill costs eighty-nine euros.
3. Her friend pays seventy-nine, Alice pays eighty-nine, and forty other customers are angry too.
4. The shop has two servers, and both say that they run the same image: nailbox, latest.
5. But latest is only a label. Between two starts, it moved to a new build with a new price.
6. So the servers have the same name and different content, and no error says so.
7. A digest is a number that names exactly one content, on each server.
8. In this video, you look into an image, give it a version, and start the same content everywhere.

### 2. Two servers, one name

**Picture:** Left the laptop of Nina with an editor: the file price.py, with the line OFFER = 20. At "smaller" the 20 becomes 10. A small sum stands beside it: 99 - 20 = 79, then 99 - 10 = 89. At "new image" a package goes from the laptop to the registry of the shop, with the label latest. Then the servers: two racks, server 1 and server 2; server 2 comes at "new server". Below each rack its terminal (bash, folder /srv/nailbox). docker ps at "which image": the column IMAGE says registry.nailbox.example/nailbox:latest on both. Then curl localhost:8000: "Drill: 79 euros" on server 1, "Drill: 89 euros" on server 2. At the last sentence a load balancer stands in front of the two racks, and two requests from the phone of Alice go one to the left and one to the right.

1. Nina is the developer of Nailbox.
2. The price does not come from a database. It is a rule in the code.
3. The drill has a list price of ninety-nine euros, and the offer was twenty euros less.
4. On Thursday, the offer became smaller: ten euros. So Nina built a new image with the same name.
5. She started the shop again on server one, and also on a new server, server two.
6. Now she asks both servers which image they run, and the name is the same: nailbox, latest.
7. Then she asks both for the price: seventy-nine on server one, and eighty-nine on server two.
8. A load balancer stands in front, and sends each request to one of them. So Alice saw both.

### 3. The sign on the door

**Picture:** Soft 3D: a corridor with one office door, and the sign "Manager" on it. The door opens at "Monday": a person with a green jumper sits behind the desk and says "79". The door closes. At "Thursday" it opens again: a different person with an orange jacket sits there and says "89". The sign on the door is exactly the same. At "sign names" the sign gets a blue mark. At the last sentence a question mark stands beside the empty place of the first person.

1. Think of an office with a sign on the door: manager.
2. On Monday, you knock and ask for a price. The person behind the door says seventy-nine.
3. On Thursday, a new person has this office. The sign on the door is still the same.
4. You knock at the same door, and now the answer is eighty-nine.
5. The sign names the office. It does not name the person.
6. So how do you find exactly the person from Monday?

### 4. The fingerprint

**Picture:** The same door in soft 3D, with the two persons beside each other. At "fingerprint" a card with a fingerprint comes under each person; the two prints are different. Then the labels, one after the other at their words: sign = tag, person = image, new person = push with the same tag, fingerprint = digest. At the last sentence two closed grey packages with the label latest stand there; from outside nobody sees a difference.

1. You need something that belongs to one person only: a fingerprint.
2. A sign can move to a new person. A fingerprint cannot.
3. With images, it is the same. The tag latest is the sign on the door.
4. The image is the person behind the door. A push with the same tag puts a new person there.
5. And the digest is the fingerprint.
6. But one thing is different. You see a new face at once. Two images look equal from the outside.

### 5. What is a layer?

**Picture:** Left an editor with the file Dockerfile, five lines: FROM python:3.13-slim, WORKDIR /app, COPY app.py ., COPY price.py ., CMD ["python", "app.py"]. Below it a small terminal, folder nailbox-price: docker build -t nailbox:latest . (at "docker build"). Right a stack grows from the bottom to the top, one part at its word: the base (one block of four thin layers), the folder /app, app.py, price.py on top. At "one layer" one layer gets a blue mark. At the last sentence a lock closes on the stack, and a new layer with OFFER = 10 waits beside it.

1. What is behind this label? Nina sets the offer to twenty, and builds the image of Monday again.
2. The command docker build reads a list of steps from a file. Its name is Dockerfile.
3. The first step takes a base: a small Linux with Python.
4. Then come a folder, the file of the shop, and on top the file with the price rule.
5. The files that one step adds or changes are a layer.
6. So an image is a stack of layers, with the base at the bottom and the price rule on top.
7. After the build, a layer does not change any more. A new price needs a new layer.

### 6. She looks at the layers

**Picture:** The terminal, folder nailbox-price. typed: docker history nailbox:latest. Then the lines with only the two columns CREATED BY and SIZE; the lines with 0B of the base are left out. The lines light up from the bottom to the top at their words: debian 101MB at "Linux", RUN 39MB at "Python", then WORKDIR, COPY app.py 869B, COPY price.py 109B. Right the stack of step 5, and the same layer lights up in it. The 109B gets a blue mark at "bytes". CMD 0B lights up at "zero".

1. The command docker history lists the steps of an image. The last step is at the top.
2. So read it from the bottom. First comes the small Linux, with one hundred and one megabytes.
3. Then comes Python, with thirty-nine megabytes. This is the base.
4. Above it are the steps of Nina: the folder, the shop, and the price rule.
5. The price rule has only one hundred and nine bytes.
6. The top line has zero bytes, because it only sets the command for the start.
7. So one very small file decides the price, and the tag says nothing about it.

### 7. A deleted file stays in the image

**Picture:** The stack grows by two layers: photos.zip, 20 MB (large, lilac) at "twenty", then a thin one: rm photos.zip at "deletes". Left the terminal: docker run --rm nailbox:photos ls, then "app.py" and "price.py", green tick at "gone". Then docker history nailbox:photos with the lines RUN rm photos.zip 0B and COPY photos.zip 20MB; the 20MB gets a red mark at "still". At "hides" the thin layer throws a cover over photos.zip, but the layer stays in the stack. At "each server" the full stack goes to the two racks. At "password" a key lies in the layer below the cover, red.

1. Layers have one surprise. Last month, Nina copied twenty megabytes of photos into an image.
2. She did not need this file, so she added one more step that deletes it.
3. In the container, the file is gone. She sees only the shop and the price rule.
4. But docker history still shows the layer with twenty megabytes.
5. The new step cannot change the layer below it. It only hides the file.
6. So the file goes to each server, and each person with the image can take it out.
7. For photos, this costs only space. For a password, it is a real danger.

### 8. Two images share their layers

**Picture:** Two stacks beside each other: Monday and Thursday. Each one has seven layers. At "six" the six lower layers of the two stacks move together and become one common stack in the middle; two small top layers stay: price.py with 20 and price.py with 10. At "travel" a line leads to a server that has the six layers already: only the small top layer goes. Two bars below: "full image 44.6 MB" and "new layer 219 bytes", the second one is only a thin line.

1. But layers also save time. Compare the image of Monday with the image of Thursday.
2. Each one has seven layers: four from the base, and three from Nina.
3. Six of them are the same. Only the layer with the price rule is different.
4. Docker keeps a layer only one time, even when two images use it.
5. And when an image goes to a server, only the missing layers travel.
6. On its way, each layer is compressed, so the full image has almost forty-five megabytes.
7. The layer with the new price rule has only two hundred and nineteen bytes.

### 9. What is a tag?

**Picture:** Large in the middle: nailbox:latest. The name, the colon and the tag light up at their words. Below, the image of Monday as a package, with a paper label on a string: latest. At "two labels" a second label comes to the same package. At "move" the package of Thursday stands beside it, and the label latest goes over to it. At "no tag" a small terminal shows docker build -t nailbox . and Docker adds :latest in blue.

1. Now to the name. In nailbox, latest, the part after the colon is the tag.
2. A tag is a label on an image. It is not a part of the content.
3. One image can have two labels at the same time.
4. And a label can move. A new build with the same name takes it from the old image.
5. The word latest sounds like the newest version, but Docker does not check this.
6. It is only the tag that Docker uses when you give no tag.

### 10. A small registry on her laptop

**Picture:** The terminal, folder nailbox-price: docker run -d --name registry, second line -p 127.0.0.1:5001:5000 registry:3.1.5, and an ID. Then docker tag nailbox:latest, second line localhost:5001/nailbox:latest. The part localhost:5001 lights up at "address". Then docker push localhost:5001/nailbox:latest and the last lines. Right the laptop, and in it at "small one" a store with empty shelves: the registry. At "two names" one package has two labels. At "push" the package goes into the store, layer after layer, seven in all, and carries the label latest there. The image has the price 79.

1. A registry is a store for images. Nina wants to see how the label moves there.
2. But she does not touch the registry of the shop, because the servers need it.
3. So she starts a small registry on her laptop. It is also only a container.
4. Its address is localhost, port five thousand and one.
5. The command docker tag gives her image a second name, with this address in front.
6. Nothing is copied. It is one image with two names.
7. Then docker push sends the image to this address, with all seven layers.

### 11. The label moves

**Picture:** The same store, large at the right: the image with 79 on the shelf, with the label latest. The terminal: docker build -t nailbox:latest ., docker tag (as before), docker push localhost:5001/nailbox:latest, then "Layer already exists" (six lines, show three and dots) and "5d6f258450c3: Pushed". At "only one" one thin layer goes to the store, and the image with 89 stands there. At "moves" the label latest goes from the image 79 to the image 89, slowly. The image 79 stays, grey, with no label. At "message" an empty inbox. At the last sentence three persons, each with a hand at the label.

1. Now she does the same as on Thursday. The offer becomes ten, and she builds the image again.
2. She gives it the same name, and she pushes it to the same address.
3. Six layers are there already, so only one layer goes to the registry.
4. And now the label latest moves to the new image.
5. The old image is still in the registry, but no label leads to it.
6. Nobody gets a message: no error, no question, no warning.
7. Each person who can push an image can move the label.

### 12. Why did server one not change?

**Picture:** Left server 1, right server 2, in the middle above them the registry of the shop with the label latest at the image 89. Below each server its terminal with the same command, in two lines: docker run -d --name nailbox -p 8000:8000, registry.nailbox.example/nailbox:latest. Server 2: its shelf is empty; at "registry" a line goes up, and the image 89 comes down; its terminal says "Unable to find image ... locally" and "Downloaded newer image". Server 1: on its shelf stands the image 79 with its own label latest from Monday; the container starts from it, and no line goes to the registry. Its terminal prints only an ID. At "does not ask" the missing line gets a red cross.

1. On Thursday, the label moved. So why does server one still have the old price?
2. Nina gave the two servers the same command: docker run, with the name nailbox, latest.
3. Server two was new. It had no image with this name, so it got the new one from the registry.
4. But server one had an image with this name, from Monday.
5. When the name is there, docker run does not ask the registry.
6. So server one started the old image again, and it told her nothing about this.
7. Both servers did what the command says. The name was the fault.

### 13. What is a digest?

**Picture:** Left the file price.py with OFFER = 20. A line leads into a small machine with the name SHA-256, and a long number comes out: 19437ed4b358eef9... At "same file" a second laptop has the same file and gets the same number, green tick. At "one digit" 20 becomes 10, and the number is 8c80db262e40f0cc...; every character changes. Then the stack of seven layers, each with the start of a number. At "list" the seven numbers stand in one list. At "digest" the list goes into the machine, and one number comes out with a blue mark: sha256:cce9aceb19a9...

1. Nina needs a name that cannot move. She gets it from the content itself.
2. A small program reads her file with the price rule, and calculates one long number from it.
3. The same file gives the same number, on each computer.
4. Now she changes one digit in the file, from twenty to ten. The full number is different.
5. Docker calculates such a number for each layer, and the image has a list of these numbers.
6. From this list, Docker calculates one more number: the digest of the image.
7. So one changed byte in one layer gives a different digest.

### 14. One name, two digests

**Picture:** The two servers beside each other, each with its terminal (bash, /srv/nailbox). typed on server 1, and it comes at the same time on server 2: docker images --digests. Show only the columns TAG and DIGEST. Server 1: latest, sha256:1da069bce6f6... Server 2: latest, sha256:cce9aceb19a9... The word latest gets the same grey on both at "same". The first characters light up at their words: 1da0 in one colour, cce9 in a different one. At "proof" a sign "not equal" stands between them, and below the prices 79 and 89.

1. Now she asks the servers a better question: not for the name, but for the digest.
2. The command is docker images, with the option minus minus digests.
3. The tag is the same on the two servers: latest.
4. But on server one, the digest starts with the digit one.
5. On server two, it starts with the letter C, so the content is different.
6. This is the proof for the two prices.
7. And she did not have to compare any files.

### 15. The new build gets a version

**Picture:** The terminal of the laptop: docker tag nailbox:latest, second line localhost:5001/nailbox:1.1. Then typed: docker push localhost:5001/nailbox:1.1. Seven lines "Layer already exists" (show three and dots). Right the store of step 11: the image 89 has the label latest; at "second label" the label 1.1 comes to the same image. At "can move" the label 1.1 shakes a little, and a small lock closes on it at "careful team".

1. The new price is correct, so Nina wants the new build on the two servers.
2. First it gets a name that helps people: version one dot one.
3. She writes this name with docker tag, and then she pushes it with docker push.
4. All seven layers are in the registry already, so no layer travels.
5. The registry only puts a second label on the same image.
6. But one dot one is still a tag, and a tag can move. A careful team never moves a version.

### 16. The digest is in the last line

**Picture:** The last line of the push, large: 1.1: digest: sha256:cce9aceb19a9... size: 1779. The digest gets a blue mark at "digest". Beside it server 2 with the same first characters, green tick. Then the full name of an image as one long line that is built from its parts, each at its word: localhost:5001 / nailbox :1.1, and below it localhost:5001 / nailbox @sha256:cce9... Two small signs: a person at the tag, a server at the digest. At "registry of the shop" the package goes from the laptop to the store registry.nailbox.example, and the same digest appears there, green tick.

1. The last line of this push is important, because it has the digest.
2. It starts with the letter C, the same as on server two.
3. Now look at a full image name, from left to right.
4. First comes the address of the registry, and then the name of the image.
5. After that comes a colon with the tag, or an at sign with the digest.
6. The tag is for people. The digest is for the servers.
7. She also pushes the image to the registry of the shop. The digest is the same there.

### 17. The same content on each server

**Picture:** The two servers with their terminals (bash, /srv/nailbox). Server 1: docker rm -f nailbox, "nailbox". typed on server 1: docker run -d --name nailbox -p 8000:8000, second line registry.nailbox.example/nailbox@sha256:cce9aceb19a9... The digest is cut with dots; a small note says "64 characters". At "missing" one thin layer comes down from the store. At "server two" the same two commands stand on server 2. Then curl localhost:8000 on both: "Drill: 89 euros", two green ticks. At the last sentence the phone of Alice with 89, two times.

1. On server one, Nina removes the old container.
2. Then she starts the shop again, with the digest in place of the tag.
3. Server one does not have this content, so now it asks the registry.
4. It gets the one layer that is missing, and the shop starts.
5. She gives the same commands on server two.
6. Now both servers say eighty-nine euros.
7. Alice can load the page again and again, and the price stays the same.

### 18. The way back

**Picture:** The terminal of the laptop: docker run -d --name old -p 8001:8000, second line localhost:5001/nailbox@sha256:1da069bce6f6... (cut), an ID, then curl localhost:8001 and "Drill: 79 euros". Right the store: the image 79 with no label; at "digest" a line leads directly to it. At "write" a file in Git with two lines: 1.0 with sha256:1da0..., 1.1 with sha256:cce9... At the last sentence a broom cleans the shelf with the images that have no label.

1. What if the new price rule has a fault? Then Nina needs the image of Monday again.
2. No label leads to it any more, but she has its digest.
3. She tests this on her laptop. With the old digest, the drill costs seventy-nine euros again.
4. So it is a good habit to write the digest of each version down, in a file in Git.
5. Also look at the rules of your registry. Some teams delete old images with no label.

### 19. All parts in one picture

**Picture:** One map from left to right. Left the laptop: the steps, the stack of layers, the image. Middle the registry: two images, 79 and 89, each with its digest under it as a fixed plate; the labels latest and 1.1 hang on strings. Right the two servers. Each part comes at its word. Then two requests: "latest" goes to the label and from there to the image behind it; the label moves, and the same request ends at a different image. "@sha256:cce9..." goes directly to one image, always the same.

1. Now all parts in one picture.
2. Each step that changes files makes a layer, and the stack of layers is the image.
3. The image has one digest. It comes from the content, so it never moves.
4. A tag is a label on the image. Today it leads to this image, and tomorrow to a different one.
5. The registry stores the images, and each server gets the layers that it does not have.
6. A server that asks for a tag gets the image that has the label at this moment.
7. A server that asks for a digest gets this one content, or an error.

### 20. When is a tag enough?

**Picture:** Three questions from top to bottom, and at the right of each one the answer: a test on your laptop = a tag (tick); a base image that gets corrections = a tag such as python:3.13-slim (tick); a server with customers = a version and the digest (tick, blue mark). Each line comes at its question.

1. Do you always need a digest? Ask three questions.
2. Is it a test on your own laptop? Then a tag is enough.
3. Do you want the newest corrections of a base image?
4. Then a tag that moves is helpful, for example Python three thirteen. But test each new build.
5. Does the image run on a server, for customers?
6. Then use a version for the people, and a digest for the server.

### 21. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.

1. These rules keep your versions clear.
2. Give each build its own version, because then you can say which one runs.
3. Start servers with a digest, because then each one has the same content.
4. Keep the digests in Git, because they are your way back.
5. Do not use latest on a server, because nobody can see which build it is.
6. Do not push the same version two times, because the old one and the new one look equal.
7. And do not copy a password into an image, because a later step only hides it.

### 22. One price for Alice

**Picture:** Alice at the market again (alice-phone). The two jars of the opening have the same paper, 89, and the same long number on the label, green. The phone shows 89 euros, then loads, and shows 89 euros again. At "ten euros" a small line on the phone: "10 euros back". At "next offer" a new package with the label 1.2 and its own number goes to both servers. At the end the claim, large.

1. Look at Alice one more time.
2. The shop still has two servers, but now both start the image with the same digest.
3. Alice loads the page: eighty-nine euros. She loads it again: eighty-nine euros.
4. The shop also gives her ten euros back, because the fault was not hers.
5. For the next offer, Nina builds version one dot two, and both servers get its digest.
6. A tag is a label that can move. A digest names exactly one content, on each server.

### 23. Your turn

**Picture:** An editor with a file of the viewer, for example compose.yaml, with the line image: nailbox:latest. The word latest gets a red mark at "latest". Then a terminal: docker images --digests, and one line with a digest. At "write" the line in the editor becomes image: nailbox:1.1@sha256:cce9aceb19a9..., green tick. At the last sentence two jars with the same number. Sentence 3: a card says what the file is, and the file lights up.

1. Now look at your own project.
2. Open the file that says which images your servers start, for example a compose file.
3. A compose file is a list of all containers of an app. A later video builds one.
4. Search for the word latest, and for images with no tag.
5. Ask for the digest of one of them, with docker images and minus minus digests.
6. Then write a version and the digest into your file.
7. From now on, a new server gets the same content as the old one.
