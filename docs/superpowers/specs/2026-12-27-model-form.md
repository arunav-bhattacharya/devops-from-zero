# DevOps from Zero in the form of "AI Engineer from zero"

Status: 2026-12-27. The sample d38 is in work. The owner must say yes to the sample before any other lesson changes.
This plan replaces the parts "The sample" and "The concept videos: 48" of `2026-12-23-site-redesign-design.md`.

## What changes against the plan of 2026-12-23

| Before | Now |
|---|---|
| Ambulances carry the full film, the stage and the page | One comparison near the start of the film (a milk shelf), then only real work on real screens |
| Own copy of the video engine in `videos/concept/engine` | The plugin `concept-video` 3.5.0, read from `~/workspace/claude-code/ai-engineer-from-zero/plugins/concept-video`. No copy |
| The film stands next to the page | One film with chapters. Each chapter is one part of the page and one step of the diagram |
| 48 lessons get a film | Each lesson gets one film, as on the model site |
| Side lists and font as in the first draft | Playpen Sans 350, and the two lists open on a wide screen: what a new visitor of the model site gets. Inter and all other fonts are in the Style menu |

What stays: the ids, the labs, the saved progress, the old videos, the site builder in `redo/`.

## Order

1. The sample d38: film, page, diagram, voice, preview address. **Stop: the yes of the owner.**
2. The list of all stories (`docs/STORIES.md`): the opening, its picture ("finished: name" or "new: reason"), the shape of the panel, the comparison, the job. **Stop: the yes of the owner.**
3. The lessons in groups. Before each group: the number of new pictures and credits. After each group: a preview, some lines, the status page. **Each step that goes live waits for the owner.**

## The lesson d38 "Why Kubernetes"

Claim: You write one time what must run. Kubernetes compares this plan with the facts again and again, and it repairs the difference.

Person: Sam, engineer, on call for an online bookshop. Picture: `sam-kitchen` (finished, calm and worried). New pictures: 0. Credits: 0.

| Part = chapter = step of the diagram | Steps of the film |
|---|---|
| 1. One command, one time | 1, 2 |
| 2. A plan and a loop | 3 to 5 |
| 3. The parts of a cluster | 6 to 8 |
| 4. From command to copy | 9, 10 |
| 5. A copy or a server stops | 11, 12 |
| 6. When you need it | 13 |
| 7. Dos and don'ts | 14, 15 |

## Data between the film and the page

The lesson record `redo/content/lessons/d38.json` gets these new keys. The builder must accept a record without them.

| Key | Meaning |
|---|---|
| `lead` | The problem, 40 words at most. It stands under the title, larger than the goal |
| `film` | The slug of the film, `d38-concept` |
| `sections[].q` | The question of the part. The page shows it under the name of part 1 only |
| `sections[].next` | The question that the next part answers. It stands at the end of the part under "Next question". In the last part: one or two sentences about the next lesson |
| `sections[].steps` | `[from, to]`: the steps of the film that belong to this part |
| `sections[].still` | `"9.9"`: the picture of the chapter is step 9 at 90% of its time |

`redo/content/story/d38.json` is made by `redo/tools/chapters.py` from the finished film:

```json
{"slug": "d38-concept", "lesson": "d38", "title": "Why Kubernetes", "claim": "...", "secs": 420,
 "parts": [{"t": 0, "end": 61.2, "still": "d38-p1.jpg"}]}
```

`t` and `end` are seconds in the film, one entry for each part. The media are in `redo/web/video/story/`: `d38-concept.mp4`, `.jpg`, `.vtt`, `.json`, the pictures `d38-p1.jpg` and so on, and the voice alone `d38-concept.voice.mp4` for the sound menu and for "Listen to this lesson".

## Corrections of the owner after the first look (27 December 2026)

1. **Known signs.** Each thing that the industry knows has its own sign, in one Apple style: `videos/story/known.js` (87 kinds, made by `redo/tools/icons/make.py` from the official Kubernetes set, the etcd logo, Lucide and Simple Icons). Servers are `k.rack`, containers are `k.crate`. No generic block stands for a known thing, and no sign is there without a reason.
2. **Terminals on a page** have the default theme of oh-my-zsh (robbyrussell): `term()` in `redo/site/build.py`, styles at the end of `redo/site/form.css`, folder and branch in `content/course.json` (`terminal`). The terminals in the films had the Homebrew colours at first; see point 11.
3. **The app of the story** has a real name: the online bookshop, "Bookshop" on the pictures.
4. The rules are in the plugins concept-video 3.6.0 and learning-site 1.14.0 (folders in `build/plugins/`). The prompt for the other course: `docs/prompt-ai-engineer-icons.md`.
5. **One map of all parts.** The owner asked for one picture that maps all components, in the lesson and in the film. In d38: step 9 of the film ("The full cluster in one picture": ask, decide, work) and the figure of part 3 (`redo/brief/gen/d38_map.py`, with the icons as plain drawings from `redo/tools/icons/tiles.cjs`). Working rule for the other lessons: a lesson about a system with five parts or more gets such a map, after each part has its name.
6. **Words for beginners.** One step for each new word, calmer pauses (`more` in story.json), and one big picture with a camera (`videos/story/d38/parts-world.js`, now steps 10 to 15). The growth of the company is an animation (step 3). Requests and plans move (now steps 13 to 17 and 20). The lesson has the same big picture to go into (`redo/brief/gen/d38_zoom.py`, field `zoom`). Plugins: concept-video 3.7.0, learning-site 1.15.0.
7. **Length.** The film may grow ("Its ok if the size of the video grows"). So "image" got its own step, before the kubelet (now step 7).
8. **How an image is made, and where Docker fits.** The owner asked for more, with an example. The film has 22 steps now: 7 what an image is, 8 how Sam makes one (two files, a real `docker build`, 7 layers and 1 new one, a change, a push), 9 where Docker fits (pack, store, run). The same image `bookshop` stands in the plan of step 6 and runs in the cluster of steps 16 and 17. The lesson has 8 parts: the new part 3 has the two files, a table of the jobs, a figure and a box (`redo/brief/gen/d38_image.py`). The lesson diagram has step 3 with the registry in the middle. Real runs: `redo/brief/runs/d38b/image.log` and `sam-image.log`.
   - Two gaps closed on the owner's word: step 8 shows and says `docker tag` before `docker push` (the address of the registry goes into the name), and step 17 says why the nodes have no image and what `kind load` does. Working rule: each command on the screen has its word in the voice, and no command that the job needs is missing.
   - Rule for the other films: one example goes through the full film. What one step makes, a later step uses.
   - Rule for a page: a part can set `terminal` (folder and branch), so the prompt shows the folder of its box.
9. **Code blocks look like IntelliJ IDEA in the theme Islands.** The owner asked for it. A frame, one island, the tab of the file, line numbers, the line of the caret. All colours come from the theme files of IntelliJ IDEA 2026.1 (Islands Light on a light page, Islands Dark on a dark page; the Style menu can keep code dark). `isle()` in `redo/site/build.py` and in `redo/site/app.js`, the look at the end of `redo/site/form.css`. A writer gives the file and the important line in the fence: ```` ```yaml web.yaml:6 ````. Terminals keep the theme of oh-my-zsh. An answer in words has `lang: md` and is normal text.
10. **Maple Mono in the Style menu.** The owner missed it. Both forms, as on the model site: Maple Mono (jsDelivr) and Maple Mono Normal (our own files and licence in `redo/site/fonts`), the second one with joined signs (`JOINED` in `redo/site/origin-style.js`, `data-joined` in `form.css`). The owner chose Maple Mono Normal as the default for code and terminals on the pages (the model site has JetBrains Mono): `code` in `OriginDefaults` in `redo/site/build.py`. A browser that saved the old default gets the new one, one time.
11. **The terminals of all films have the oh-my-zsh look** (the owner chose it after a sample: "Use oh-my-zsh. It replaces the film in the lesson, and all later films get this terminal look"). One shared file draws it: `videos/story/term.js` ("shared" in `cv.json`). Each film has `commands.txt`, and `redo/tools/zshlines.py` gives the commands the Fast colours of the page (point 12) in `parts-lines.js`. Also the small strips (`t.chip`) have the look. A few important commands are typed letter by letter, not more (the owner: "at some places", "not too fast", easy to follow, and the film must not get slower). In d38: `docker build`, `docker tag`, `kind load`, `kubectl delete`; 42 to 48 ms for a letter, always while the voice speaks. The version with Homebrew colours is in `build/story/homebrew-version` (not in git).
12. **Colours for the commands in a terminal** (the owner asked, and chose Fast as the default). oh-my-zsh colours only the prompt. The Style menu (Fonts, Code) has Fast (the plugin fast-syntax-highlighting; it is on), Standard (zsh-syntax-highlighting, which the owner has on this Mac), Catppuccin and Off. Fast also colours the word after `docker`, `podman` and `git`, and it underlines a folder; read in its source, not run. `redo/site/zshcolor.py` finds the parts of a command, `form.css` has the colours, `redo/tools/zshcheck.py` compares the result with the real plugin (49 of 49 commands of d38, 463 of 464 of the old course). Run it when a new lesson brings new commands.
13. **The list of all changes** of 27 December with the words of the owner, and what AI Engineer from zero has: `docs/session-changes.md`. The prompt for that project: `docs/prompt-ai-engineer-changes.md`. Plugins with these rules: concept-video 3.8.0, learning-site 1.16.0, origin-design-system 1.1.0, lesson-writer 0.5.0 (folders in `build/plugins/`).
