# Prompt for the project AI Engineer from zero

Paste the text of the box into a new Claude Code session in `~/workspace/claude-code/ai-engineer-from-zero`. It replaces `prompt-ai-engineer-icons.md`. The full list with my words and the sources: `docs/session-changes.md`.

```text
Bring the changes that I made in the course "DevOps from Zero" (lesson d38) into this course. I already chose the looks: do not ask me about them again. Do a sample first.

SEE IT FIRST
- Lesson and film: https://devops-from-zero-sample.ai-arunav.workers.dev/#d38
- The full list with my words: ~/workspace/claude-code/devops-from-zero/docs/session-changes.md
- That repository is only for reading. Do not change anything in it.

LOAD
- The plugins concept-video (3.8.0 or newer), learning-site (1.16.0 or newer), origin-design-system (1.1.0 or newer), lesson-writer (0.5.0 or newer), asd-ste100. If an installed one is older, use the copy in ~/workspace/claude-code/devops-from-zero/build/plugins/.
- This repository holds the source of concept-video (plugins/concept-video, now 3.5.0). Bring version 3.8.0 into it: the engine (known.js, camera.js, term.js, zshcolor.py, the icons, cv.py), the references, SKILL.md, the example, the version. Keep each change of your own that is newer. The pictures of the places in the copy are smaller: keep the ones that are here.

A. THE PAGES (all 160 lessons, no new words)
1. Terminals: the default theme of oh-my-zsh (robbyrussell). Green arrow, red after a command that failed, the folder in cyan, git:( ) in blue with the branch in red, light text on near-black, on each page theme. No "$". On a phone the branch goes away. A long command goes on in the next line at a space, never inside --name.
2. The words of a command have the colours "Fast" (the plugin fast-syntax-highlighting): command green, the word after docker or git yellow, option cyan, file or folder magenta, string yellow. The Style menu gets a line "Commands in a terminal": Fast (default), Standard, Catppuccin, Off.
3. A code block is the editor of IntelliJ IDEA in the theme Islands: the tab of the file inside the island with a small sign for its kind, line numbers, the line of the caret where the text speaks about one line, and the real colours of the theme for each language, light and dark. The page has a simpler form now: a title on the frame and no numbers.
4. Maple Mono Normal with joined signs is the default font for code and terminals. It is in the menu already; the default is JetBrains Mono now. Drop the old saved default one time in each browser and save the result, or old readers do not see the change (or lose it at the next visit). Keep each other choice.
5. The copy button and a selection give only the code, or only the commands: no prompt, no line numbers.
6. An answer in words is normal text, not a code box.
Where: redo/pipeline/build_page.py (the Code box, the panes, the try box), compile_lesson.py (hl, md_code: 835 Python boxes, 74 Bash boxes, 804 run lines), conceptvideo.py (hl), redo/site/origin-site.css, lesson.js (copy), origin-style.js (menu, JOINED is there). The code to take: learning-site, assets/engine/site (build.py: term, words, isle; zshcolor.py; app.js; style.css; origin-style.js) and tools/zshcheck.py, which compares the colours with the real zsh plugin of this Mac. The run line of a Python file ("uv run python w02/x.py") is a command: show it as one.

B. THE FILMS, LOOK ONLY (no spoken word changes; voice, times and chapters stay)
1. All terminals get the same oh-my-zsh look with the Fast colours, in place of black with green text: "terminal": "zsh" in cv.json, and a commands.txt in the folder of each film. Of the 160 films, 71 have a terminal: 23 with a terminal window, 40 with a small strip, 19 with a terminal in the opening. There are about 316 lines with a command. Search all of them: in my film, two small strips kept the old green at first. The windows of Claude Code stay as they are.
2. A few important commands are typed letter by letter, where the voice introduces them: two to four in a film, never everywhere. 42 to 48 ms for a letter, easy for the eye. It ends before the voice speaks about the result, one cursor at a time, and the film does not get longer or slower.
3. Known things have their known sign, each kind its own, in one Apple style: first the logo of the product, then a name of known.js (llm, agent, tool, prompt, document, embedding, vector-store, database, cache, queue, gpu, memory, log, trace, metric, guardrail, key, cost, test, pipeline, container, node, pod and more, 87 kinds). On 27 December, 118 films had 1,074 plain blocks from k.studio.solid. The block "Model" was in 20 films, "Answer" in 12, "Question" in 10, "Agent" and "Router" in 6. A sign that people in the field know but the set does not have (a router, a judge, a reranker, a chunk, an adapter): draw it one time in a shared file, show me the sheet, use it in all films. A value, a word, a token or a sentence stays a plain block. Only where a sign helps, and not the same picture again and again.
4. The thing that holds has a body too: a server is k.rack, a container is k.crate. A dead thing is clay, a new one is green.

C. THE FILMS AND LESSONS THAT ARE TOO FAST FOR A BEGINNER (new words, only where it is needed)
1. Lessons that bring many new words at the same time: one step for each word (why, what, a small example that moves, what happens without it), calmer pauses ("more" in story.json). The film may get longer.
2. One big picture of the system stays the same, and a camera goes into a part and comes back out. A large number grows in front of the viewer. Requests and plans move along their arrows.
3. After the words: one map of all parts, three fields with one word each. The page has the same map as a figure, and a picture that the reader goes into (a press on a part shows two or three sentences and one real command).
4. One example goes through the full film and the full lesson: what one step makes, a later step uses. A thing that the lesson uses and that the reader cannot know gets its own part: the files in full, the real command and its output, a table of who does which job, and a box in which the reader makes it.
5. Each command on the screen has its words in the voice, and no command that the job needs is missing.
6. The app of a story has a real name, for example "online bookshop", never "web app".

ORDER, WITH MY YES BETWEEN THE STEPS
1. A short plan and two lists, and change nothing yet:
   - B: each film with what it needs (terminal, typing, signs) or "no change".
   - C: the lessons with many new words at the same time, with the words, and the lessons with a missing command or a second example.
2. The sample: one lesson complete. Its page with all of A, its film with all of B. Take a film with a terminal in the opening and in the work. A preview address that opens on my phone, and slides before and after, side by side. Then stop.
3. After my yes: A for all pages. It is one change of the site, so it can go live in one step, with my word.
4. After my yes: B in groups, with parallel helpers. Film only the steps that changed: "render 2,8,16" makes these steps again, and the other parts of the film are taken as they are. Compare some frames of the parts that did not change. A film with no change is not made again.
5. C: first the new words of one film. Wait for my yes. Then the others.

RULES
- A fresh checker looks at each changed slide with its sentence before a film is made. No film without its record.
- A colour comes from the real source (the theme file of IntelliJ IDEA, the source of the zsh plugin), not from memory.
- No Higgsfield credits: these changes need no new picture. Nothing is deleted, and nothing goes live, without my yes.
- Text and voice: the skill asd-ste100. My Algieba voice, about 200 words a minute.
- Facts and outputs come from real runs. Do not invent a line of a terminal.
- If I refuse a look in the sample, repair the sample and show it again.
- Report: the private status page, and a few lines after each group.
```
