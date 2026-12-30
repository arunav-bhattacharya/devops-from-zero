# Closing the check of a film, with the real voice

The owner said on 29 December 2026: "Do all and render them live". So the voice is recorded, and each film is rendered as soon as its record is there. One helper closes a group of films.

The lanes (`redo/tools/filmq.py`, do not start or stop them) record the voice, then find the time of each word and run `check`. A film is yours when `python3 redo/tools/filmq.py status` says that its `time` is done, or its log `build/filmq/<id>.time.log` ends without FAULT. If your next film is not ready, take the next one that is; if none is ready, wait with a loop that ends by itself (at most 9 minutes for one command).

For each film, in this order:
1. **The log** `build/filmq/<id>.time.log`: `[err] no error`, `0 too late`, no new overlap. A line "13.3 needs 6.1 s, has 6.0" is normal (the program adds a short pause). "FAULT sentence" means: the picture needs more than 2 seconds longer than the voice; make this movement shorter.
2. **The movements** (with `far.sh`, see below) that the notes name (`docs/stories/notes/<id>.md`, part `## Film`, "Look again when the voice is there", and hints in `## Check`): `python3 build/engine/engine/cv.py videos/story/<id> motion STEP,FROM,TO,1` gives frames of these seconds, one for each second, in `build/story/<id>/motion.png`. The seconds stand in `build/story/<id>/clip/timeline.json`. Does the picture come at the word, and does a typed command end before the voice speaks about its answer?
3. **All slides:** `... slides`, and read every sheet `build/story/<id>/slides-*.jpg` with your own eyes, each picture with its sentence.
4. **Repair** the picture, not the words: a cue (`@word`), a wait, a length. Only files in `videos/story/<id>/`. A sentence changes only if it is false or if the voice cannot say it; then change the generator `redo/brief/gen/<id>_story.py` and start it: the lane records only the changed step again, and you come back to this film later. After a repair: `check`, and `slides STEP` for the changed steps. No change in shared files (`videos/story/*.js`); write such a fault into your report.
5. **The record** `videos/story/checks/<id>.txt`: seven lines, each begins with its word: `story:`, `analogy:`, `cues:`, `faults:`, `signs:`, `list:`, `open:` (models: d38.txt, d39.txt). Write only what you really looked at. Then `... record`. After it, change no file of this film: the render lane takes it at once.

**Pictures come from the second Mac** (since 29 December, 20:10): `redo/tools/far.sh d50 slides`, `redo/tools/far.sh d50 slides 3,9`, `redo/tools/far.sh d50 check`, `redo/tools/far.sh d50 motion 13,5,14,1`, `redo/tools/far.sh d50 signs`, `redo/tools/far.sh d50 record`. It copies your film there, runs the engine with the real voice, and brings the pictures into `build/story/<id>/` here, in about 20 seconds. Code 255 means that it does not answer: then use the engine here (`python3 build/engine/engine/cv.py videos/story/<id> ...`). Never run it two times at once for one film. Edit only here. The lanes make a film about every 4 minutes now, so close each film soon after its time is done.

One picture command of yours at a time. No git, no deploy, no pkill. Report at the end in at most 200 words: closed films, what you repaired, films with new words, faults in shared files, films that stay open and why.

## Found in the first groups, so look for it
- **Two cursors in one terminal:** two typed lines of one sentence that both have `wait: 0`. The second one must begin after the first one has ended. Places where the code has this form: d10 22.3, d30 3.1 and 13.2, d45 18.4 and 22.3, d46 18.5, d57 20.2, d58 12.2 and 17.3, d62 20.2, d69 12.1, d77 18.1, 22.2 and 27.1.
- A deleted thing stays for one more sentence; a label comes one sentence early; a cross stands on a question; two crosses for one fault; an empty terminal at the start of a step; a card that touches the progress line; a clock that contradicts the time of a file.
- The time of a word can be up to 0.7 seconds away from the spoken word. A sign that comes 0.3 seconds late is good.
- **A step that begins with only its title for more than 3 seconds:** `NODE_PATH=~/.cache/explainer-video/node_modules node redo/tools/blank.cjs <id>` names them (some seconds for one film). Repair it: a pale form of the picture (the frames, the empty cards, the question of the first sentence, the person) stands there from the start, and the word lights it up.
- **The cursor of a typed line shows from its `wait`, not from the start of its typing.** So the second line of a command needs a `wait` that ends just before its own start. The same `wait` as the first line, or `wait: 0`, gives two cursors.
- An option of a command without the word that explains it; a second tick on nothing; labels that touch; a frame that touches the card below it.
- **A film with its own `D.term`** (d23 to d27, d71) has no waiting prompt, so its terminal stands empty until the first command. `D.idle` in `videos/story/d23/parts.js` (line 15) shows the prompt.
- A tick or a cross at the left of its line, on the edge of the window: repaired in the engine on 29 December (`redo/tools/engine-signs.py`), so no way around is needed. `redo/tools/signplace.cjs <id>` names what is left; some of them are right, because a text stands at the right.
- A pale `rect` needs `class="own"`, or its line does not show. `check` does not find a command that is wider than its window in the middle of a sentence: look for it in the slides.
- A result that shows before its command; a thing that vanishes while the voice still speaks about it.
- **A typed command that does not move:** `t.typ` needs `k.typed(drawing, number of its sentences)` in the same step, and the number must reach its sentence. Without it, the full command stands there at once, with no error. `redo/tools/typedcheck.cjs <id>` names it, and signs that cross the edge of a card (such a sign looks like a badge and is good; look only if it covers something).
- A cross or a tick on a question, or a green tick on a blocked call.
- "CHECK weak match" in the time log: the voice says all the words, but the word times in this sentence can be wrong by more than a second. Look at its cues in `motion`.
- FAULT with "walk 6 to 9 s": a copy that still starts at the end of its sentence (`N.copyTo` in `videos/story/drain.js`, 5 seconds). `videos/story/d78/parts-start.js` makes its bar shorter; copy it to the film (d82 uses drain.js too).
- `redo/tools/gocheck.cjs <id>`: starts each movement and names one that waits for a word that its sentence does not have.
