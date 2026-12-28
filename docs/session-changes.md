# Changes that the owner asked for on 27 December 2026

Project: DevOps from Zero, sample lesson d38 "Why Kubernetes". Compared with the repository AI Engineer from zero (last commit 02d525809, 27 December 2026, 05:17), read only.

"There?" says if AI Engineer from zero has it. "Plugin" says where the rule and the code are now. All of them are in the plugins of the owner: concept-video 3.8.0, learning-site 1.16.0, origin-design-system 1.1.0, lesson-writer 0.5.0.

## Pages

| No. | Change | Words of the owner | Source in this project | There? | Plugin |
|---|---|---|---|---|---|
| P1 | A terminal has the default theme of oh-my-zsh (robbyrussell): green arrow, red after a command that failed, folder in cyan, git branch. The copy button and a selection give only the commands. A course, a lesson or a part gives the folder and the branch | "The terminal screens on the lesson pages should use the oh-my-zsh default theme" | `redo/site/build.py` (`term`, `TERM`), `form.css` | No | learning-site 1.14; the folder for one part: 1.16 |
| P2 | The words of a command have colours. Default "Fast" (the plugin fast-syntax-highlighting): command green, the word after docker, podman or git yellow, option cyan, file or folder magenta, string yellow. The Style menu also has Standard, Catppuccin and Off | "Does oh-my-zsh have syntax highlighting theme. Can you enable that on the site", then "Fast" | `redo/site/zshcolor.py`, `form.css` (`.z-...`), `origin-style.js` (`cmdtheme`), `redo/tools/zshcheck.py` | No | learning-site 1.16, origin-design-system 1.1 |
| P3 | A code block is the editor of IntelliJ IDEA in the theme Islands: the tab of the file inside the island, a small sign for the kind of file, line numbers, the line of the caret, the real colours for each language, light and dark | "The code block in the lesson should use Intellij Islands theme" | `build.py` (`isle`), `app.js` (`isle`), end of `form.css`; fence ```` ```yaml web.yaml:6 ```` | Only a simpler form: a frame and an island, no line numbers, no line of the caret, no sign, the title on the frame | learning-site 1.16, origin-design-system 1.1 |
| P4 | Maple Mono and Maple Mono Normal are in the Style menu, from own font files. Maple Mono Normal with joined signs is the default for code and terminals. A browser with the old default changes one time | "The site doesn't have the Maple Mono Font", then "Maple Mono Normal" | `redo/site/fonts`, `build.py` (`FONTS`, `OriginDefaults`), `origin-style.js` (`JOINED`, `origin-code-2`) | Both fonts are in the menu; the default is JetBrains Mono | learning-site 1.16, origin-design-system 1.1 |
| P5 | One figure maps all parts of the system, with three fields: ask, decide, work | "add a visual diagram that maps all the components in one picture that can help internalize the concept" | `redo/brief/gen/d38_map.py` | No | learning-site 1.15 |
| P6 | A picture that the reader goes into: a press on a part goes there, with two or three sentences and one real command for each stop | "You can zoom in and zoom out from the big picture", "You can do the same in the lessons as well" | `redo/brief/gen/d38_zoom.py`, field `zoom` | No | learning-site 1.15 |
| P7 | The figures use the known signs (F1) | "generally identified and referenced across industry" | `redo/tools/icons/tiles.cjs` | No | learning-site 1.14 |
| P8 | A thing that the lesson uses gets its own explanation with a full example that the reader can make: what an image is, how it is made, who does which job (a table), a figure, a box to do it | "explain further how an image is created with an example as well, how Docker fits in here" | `redo/brief/gen/d38_image.py` | The method is there (try boxes); the rule "one example goes through the full lesson" is not | lesson-writer 0.5, learning-site 1.16 |
| P9 | An answer in words is normal text, not a code box | Found while P3 was made | `lang: md` in `build.py` and `app.js` | No | learning-site 1.16 |

## Films

| No. | Change | Words of the owner | Source in this project | There? | Plugin |
|---|---|---|---|---|---|
| F1 | Each known thing has its own sign in one Apple style: 87 kinds (Pod, node, API server, etcd, kubelet, image, Docker, containerd, database, queue, model, agent and more). Only where it helps, never one block for all | "very generic", "Use appropriate images and not one size fits all", "The icons should well with the apple style of things" | `videos/story/known.js`, `redo/tools/icons/` | No | concept-video 3.6 (85 kinds); docker and containerd: 3.8 |
| F2 | The thing that holds others has a body: a server is a rack, a container is a shipping container. A dead one is clay, a new one is green | the same | `k.rack`, `k.crate` in `known.js` | No | concept-video 3.6 |
| F3 | The app of the story has a real name: the online bookshop | "do you want to use a better name for web shop?" | story.json, sign `bookshop` | Films have named apps; no rule | concept-video 3.6 |
| F4 | Each new word has its own step: why, what, an example that moves, what happens without it. Calmer pauses (`more`) | "it can be paced better for someone who is new to these concepts and terminology", "You can do better in explaining what is a node, what is a cluster, what is a pod, what is a kubelet" | steps 10 to 14 | No (the key `more` is in the engine) | concept-video 3.7 |
| F5 | One big picture stays the same, and a camera goes into a part and comes back out | "You can zoom in and zoom out from the big picture while explaining these concepts" | `parts-world.js`; `engine/js/camera.js` in the plugin | No | concept-video 3.7 |
| F6 | A large number grows in front of the viewer (1 server, then 3 copies, then 20 servers). Requests and plans move along their arrows | "you can add an animation to show when the servers grow", "More such animations can be introduced wherever you find it fit" | step 3; `k.along` | No | concept-video 3.7 |
| F7 | One map of all parts near the end of the explanation: three fields with three words | "maps all the components in one picture", "lesson and video both" | step 15 | No | concept-video 3.8 |
| F8 | The film may get longer when a word needs its own step | "Its ok if the size of the video grows" | 12:56 | No | concept-video 3.8 |
| F9 | One example goes through the full film. What one step makes, a later step uses: Sam makes an image, and the same image runs in the cluster | "explain further how an image is created with an example as well, how Docker fits in here" | steps 6 to 9, 16, 17 | No rule | concept-video 3.8 |
| F10 | Each command on the screen has its words in the voice, and no command that the job needs is missing | "Close the small gaps: I add docker tag and a spoken line for kind load" | steps 8, 17 | No rule | concept-video 3.8 |
| F11 | The terminals of the films have the oh-my-zsh theme (light text on near-black, green arrow, cyan folder, "zsh" at the right), no longer Homebrew green on black | "Use oh-my-zsh. It replaces the film in the lesson, and all later films get this terminal look" | `videos/story/term.js` | No: Homebrew | concept-video 3.8 |
| F12 | The commands in the films have the Fast colours, the same as on the page | "Can you update the video also to use fast" | `commands.txt`, `redo/tools/zshlines.py` | No | concept-video 3.8 |
| F13 | A few important commands are typed letter by letter, where the voice introduces them: about 45 ms for a letter, always while the voice speaks, never everywhere, and the film does not get slower | "animate the writing of the commands on the terminal at some places", "Don't do it everywhere", "Don't make the animation slow because of this", "Not too fast, do it in a way so that it is easy on human eyes to follow it" | `t.typ`, `k.typed` in `term.js` | No | concept-video 3.8 |

## For the full site

| No. | Change | Words of the owner | There? |
|---|---|---|---|
| S1 | ASD-STE100 for the site, the sound and the narration | "Entire site and audio & video narration must use asd-ste100" | Yes |
| S2 | The form, the film style, the person and the place, the voice, the score of AI Engineer from zero | the first message | Yes, it is the model |

## Working rules that came from the work

- A colour, a theme or a font comes from its real source file, not from memory: the theme files of IntelliJ IDEA, the source of the zsh plugins. A test compares the result with the real program (`zshcheck.py`: 463 of 464 commands the same).
- A new default needs a step for browsers that saved the old one: drop the old value one time, save the result, and keep each other choice. Test it with three visits.
- A choice of look gets a page or a picture with both versions side by side, and the owner chooses. Then the choice becomes the standard in one shared file.
- A change of the look films only the steps that changed. The other parts of the film are taken as they are.
