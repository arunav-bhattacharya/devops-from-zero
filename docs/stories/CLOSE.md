# Closing the check of a film, with the real voice

The owner said on 29 December 2026: "Do all and render them live". So the voice is recorded, and each film is rendered as soon as its record is there. One helper closes a group of films.

The lanes (`redo/tools/filmq.py`, do not start or stop them) record the voice, then find the time of each word and run `check`. A film is yours when `python3 redo/tools/filmq.py status` says that its `time` is done, or its log `build/filmq/<id>.time.log` ends without FAULT. If your next film is not ready, take the next one that is; if none is ready, wait with a loop that ends by itself (at most 9 minutes for one command).

For each film, in this order:
1. **The log** `build/filmq/<id>.time.log`: `[err] no error`, `0 too late`, no new overlap. A line "13.3 needs 6.1 s, has 6.0" is normal (the program adds a short pause). "FAULT sentence" means: the picture needs more than 2 seconds longer than the voice; make this movement shorter.
2. **The movements** that the notes name (`docs/stories/notes/<id>.md`, part `## Film`, "Look again when the voice is there", and hints in `## Check`): `python3 build/engine/engine/cv.py videos/story/<id> motion STEP,FROM,TO,1` gives frames of these seconds, one for each second, in `build/story/<id>/motion.png`. The seconds stand in `build/story/<id>/clip/timeline.json`. Does the picture come at the word, and does a typed command end before the voice speaks about its answer?
3. **All slides:** `... slides`, and read every sheet `build/story/<id>/slides-*.jpg` with your own eyes, each picture with its sentence.
4. **Repair** the picture, not the words: a cue (`@word`), a wait, a length. Only files in `videos/story/<id>/`. A sentence changes only if it is false or if the voice cannot say it; then change the generator `redo/brief/gen/<id>_story.py` and start it: the lane records only the changed step again, and you come back to this film later. After a repair: `check`, and `slides STEP` for the changed steps. No change in shared files (`videos/story/*.js`); write such a fault into your report.
5. **The record** `videos/story/checks/<id>.txt`: seven lines, each begins with its word: `story:`, `analogy:`, `cues:`, `faults:`, `signs:`, `list:`, `open:` (models: d38.txt, d39.txt). Write only what you really looked at. Then `... record`. After it, change no file of this film: the render lane takes it at once.

This Mac makes voice, checks and films at the same time: one picture command of yours at a time. No git, no deploy, no pkill. Report at the end in at most 200 words: closed films, what you repaired, films with new words, faults in shared files, films that stay open and why.
