# Prompt for the project AI Engineer from zero

**This prompt is replaced by [prompt-ai-engineer-changes.md](prompt-ai-engineer-changes.md) (27 December 2026), which has all changes.**

Paste this into a session in `~/workspace/claude-code/ai-engineer-from-zero`.

```text
Give the things in our films and pages their known signs, as in "DevOps from Zero", lesson d38 (https://devops-from-zero-sample.ai-arunav.workers.dev/#d38).

WHY
In the films, different things look the same: a coloured block with a word on it. A model, an agent, a tool, a server and an answer are all the same block. I want pictures that people in our field know, each kind its own, in one Apple style. Not one size for all, and not the same picture again and again. Use a sign only where it helps.

LOAD
- The plugins concept-video (3.7.0 or newer) and learning-site (1.15.0 or newer). Read in concept-video: references/style.md "Known things have their known sign" and "One big picture, and a camera", references/story.md "Each new word gets its own step", references/build.md "Known things" and "The camera", assets/frames/known-things.jpg and known-in-a-film.jpg.
- If the installed plugin is older, take it from ~/workspace/claude-code/devops-from-zero/build/plugins/.
- This repository holds the source of concept-video (plugins/concept-video). Bring version 3.7.0 into it: engine/js/known.js, engine/js/camera.js, engine/icons/, example/big-picture.js, the two new words in engine/cv.py, the references, SKILL.md, the version. Keep your own changes that are newer.

PART 1: THE FILMS
1. Make a list first, and change nothing yet. Go through the scenes of all 160 films. On 27 December, 118 films had 1,074 plain blocks from k.studio.solid; the block "Model" was in 20 films, "Answer" in 12, "Question" in 10, "Agent" and "Router" in 6. The sign "code" stood in 13 films, "data" in 9, "chat" in 7, "serve" in 6, often for different things.
2. For each block and each sign, write one of these:
   - known: it has a sign. First the logo of the product (k.logo), then a name of known.js (llm, agent, tool, prompt, document, embedding, vector-store, database, cache, queue, gpu, memory, log, trace, metric, guardrail, key, cost, test, pipeline, pull-request, container, node, pod, api ...).
   - new: people in the field know a sign, but the set does not have it (a router, a judge, a reranker, a chunk, an adapter). Draw it one time with k.known.add in a shared file, and use it in all films. Give me the sheet of the new signs.
   - keep: it is a value, a word, a token, a sentence or a slice of a budget ("$84.20", "Yes", "Answer"). It stays a plain block.
3. The thing that holds has a body too: a server is k.rack, a container is k.crate, a window is a window. A dead thing is clay, a new one is green, and its sign stays.
4. One kind has one sign and one colour in all films. No sign on each line of a list, and none beside the same word two times.
5. Do not change a spoken word. The voice, the times and the chapters stay. The next point is the only exception.

PART 1B: WORDS FOR BEGINNERS, only in the lessons that need it
- Some lessons bring many new words at the same time (for example: token, embedding, vector store, retriever, reranker; or model, agent, tool, memory). Make a list of these lessons, with the words.
- For them: one step for each new word (why you need it, what it is, a small example that moves, what happens without it), one big picture of the system that stays the same, and a camera that goes in for each word and comes back out. Numbers that are large grow in front of the viewer. Requests and plans move along their arrows.
- These films need new sentences. Show me the list and the new words of one film first. Do not start without my yes.

PART 2: THE PAGES
- Each terminal on a lesson page has the default theme of oh-my-zsh (robbyrussell): a green arrow (red after a command that failed), the folder in cyan, git:( ) in blue with the branch in red, on a dark window with three round buttons. No $, and no colours in the command. On a phone the branch goes away. A long command goes on in the next line at a space, never inside --name.
- The copy button and a selection give only the commands, without the prompt.
- learning-site has the code: assets/engine/site/build.py (term), app.js (copy-code), style.css ("a terminal"). Put it into our pipeline: build_page.py, conceptvideo.py line 227, the Code box and the "Run it" box.
- A lesson about a system gets the picture that the reader goes into (learning-site, page.md, field zoom): a press on a name or a thing goes there, with two or three plain sentences and one real command for each stop.
- The figures and the lesson diagrams follow the same rule for signs, when a thing in them has a known sign.
- The terminals in the films stay as they are: black, with green text.
- Name the Kubernetes Icons Set one time in the sources of a page that shows its signs (engine/icons/NOTICE.md).

SAMPLE FIRST
1. The list of part 1, short: how many films need a change, how many do not, the sheet of new signs.
2. One film with many plain blocks, and its page, complete, on a preview address. Show me slides before and after, side by side. Then stop and wait for my yes.
3. After my yes: only the films that need it, in groups, with parallel helpers. A fresh checker looks at every slide with its sentence before a film is made. Films that do not need a change are not made again.
4. Nothing goes live and nothing is deleted without my yes.

Text and voice: use the skill asd-ste100. Report: a few lines after each group.
```
