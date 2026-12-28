# The last reading of all scripts, only for the language

One reader for about 20 lessons. The scripts are finished, checked and drawn; there is no voice yet. So a small repair costs a minute now and a new film later.

## What to do for each lesson
1. Read `videos/story/<id>/STORYBOARD.md` from the first to the last sentence, only the spoken sentences, in the way a person hears them: one time, with no way back.
2. Repair a sentence only if one of these is true. A good sentence that you would say in a different way stays.
   - **Wrong English:** article, preposition, word order, tense, singular and plural, a word that does not exist in this meaning ("think the afternoon again"), a sentence that a native speaker must read two times.
   - **Two meanings:** "it", "this", "they" or "the second one" can point to two things; a "because" or a "so" that joins the wrong parts.
   - **A name that is spelled out:** "main dot T F", "names dot env", "invoices dot bookshop dot example". The line gets the real name (`main.tf`), because the caption shows it, and the sound goes into the list `say` of the story: `"main.tf": "main dot T F"`. The best model is d73 (`incident.md`, `minutes.py`). A name with a file ending gets the same sound in all lessons: letters one by one (`T F`, `Y M L`, `P Y`, `M D`, `S H`), but `yaml`, `json`, `env`, `log`, `text` as words.
   - **Bad for the ear:** two numbers side by side, a word that sounds like a different one and changes the meaning, five short sentences with the same beginning.
   - **A sentence that is false,** or that says the opposite of a sentence in the same film. Look into the notes before you change a fact.
3. The rules of the language stay: ASD-STE100, at most 25 words, no contraction, no "should", "would", "could", no "-ing" form as a verb, no perfect tense, no name of a course day. "One time" stays; it is the right word for "once" here.
4. **The number of sentences in a step stays the same, and their order too:** the pictures count them. The scenes also wait for single words (`@word`, `@word#2`, in `scenes*.js`, `parts*.js`, `signs.txt`): `grep -n "@oldword" videos/story/<id>/*` before you take a word out, and give the cue its new word.
5. The source is `redo/brief/gen/<id>_story.py` (it writes `story.json`). Change it there, start it, then `python3 redo/tools/gencheck.py <id>` after the commit of the owner's helper is not possible, so compare yourself: `git diff --stat videos/story/<id>` shows only the lines that you wanted.
6. For a lesson with a change: one time `redo/tools/m2.sh <id> cv text signs check`. It must say 0 to check, no error and 0 too late. Collect all changes of a lesson first, because this Mac is very busy.
7. If the changed sentence stands also on the page (`redo/content/lessons/<id>.json`, made by `redo/brief/gen/<id>.py`) with the same fault, repair it there too.

## What not to do
No new idea, no new example, no other style, no change in shared files or in d38. No commit: write your list, and the main session saves it. Stop only what you started, with `kill <pid>`, never with pkill or killall.

## Your list
`docs/stories/reading/part-<n>.md`: one row for each change: lesson and sentence, before, after, why (some words). At the end: sentences that you did not change but that somebody must decide, and faults that came in many lessons.
