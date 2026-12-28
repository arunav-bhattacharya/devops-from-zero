# Brief for the writer of the stories

You write the story plans of some lessons of the course "DevOps from Zero". Each lesson gets one concept film with chapters; the page and the diagram follow the film. The owner reads these plans and says yes or no. Nothing is drawn or recorded now.

## Read first
1. `docs/stories/plan.tsv`: one line for each lesson: picture, trouble, panel, comparison, job. This plan is made for the full course: no panel shape and no comparison comes two times, and no picture stands in neighbours.
2. Your lessons in `content/p*.json` (the file with your lesson ids, key `lessons`): goal, sections, worked example, code, commands, task, sources. This old text is not a proof: a number or an output in it must be measured again before it goes into a film.
3. The rules, in `build/plugins/concept-video/skills/concept-video/references/`: `opening.md` (the parts "What the viewer must know", "The story must be true to life", "Only where something is hidden", "The words"), `story.md` (complete), `panel.md` (the first half).
4. The approved model: `videos/story/d38/STORYBOARD.md`, and `docs/superpowers/specs/2026-12-27-model-form.md`.
5. The people and places: `build/plugins/concept-video/skills/concept-video/assets/people/places.json`.

## Test each story
- Say each link with "so". Would a compiler, a test, the first start or a review stop the fault before it hurts? Then the story is false. Good faults are silent.
- Is the technical cause exact? Check the behaviour of the tool in the lesson, in its sources, or with the tool itself if it is on this Mac (`--help`, a dry run in a temporary folder). No change to a cluster, a cloud account or a running container.
- Does the picture fit? The person holds the thing that the picture has (phone, laptop, letter), at the time of day in the picture. A person with a phone is a customer or somebody on call; a person with a laptop works.
- If the trouble, the panel or the comparison of the plan is not true or not clear, change it and say it in `changed`. A new panel or comparison must not be in the plan already.

## Write one JSON file
A list with one object for each lesson, in the order of the course. All texts in ASD-STE100: short sentences (20 words or fewer), active voice, simple words, no idioms, no contractions, "he" or "she" as the picture shows. No week, day or lesson number in a text that the film says.

| Key | Content |
|---|---|
| `id`, `title` | The id, and the title of the film: short, the subject |
| `claim` | One sentence that the viewer can say back at the end |
| `picture` | The key of the finished picture |
| `person` | Name, role, where the person is. Customers get a first name too |
| `picture_note` | "Fits as it is", or the small thing that the story says because of the picture |
| `app` | The real name of the app or the company of the story, for example "Bookshop". Use one app for the lessons of one part of the course when it fits |
| `problem` | The opening, 3 to 5 sentences, as the voice can say it: what happens, what it costs, the shock |
| `why_silent` | Why nobody saw it before, 1 or 2 sentences |
| `form` | "panel", or the other form (full screen, side by side, real page, line of time) with the reason |
| `panel` | The object, what it shows of the software, and what is red |
| `cure` | The same object at the end of the opening, in green |
| `expected`, `wrong` | The two signs, at most four words each |
| `promise` | The last sentence of the opening: two or three things that the viewer can do at the end |
| `comparison` | `{"picture": "...", "pairs": [["real part", "part of the picture"], ...], "breaks": "where the picture is not right"}`, 3 to 5 pairs |
| `developer` | Who does the job in the film (a name of the cast, can be the person of the opening) |
| `words` | The new words of the topic, in the order of the film. Each one gets a step of its own |
| `map` | For a system with five parts or more: `{"fields": ["...", "...", "..."], "parts": {"field": ["part", ...]}}`. Otherwise null |
| `steps` | The film as 12 to 20 short lines, one for each step, in order. One example goes through all: what one step makes, a later step uses. Each command that the job needs is there |
| `thread` | One sentence: the example that goes through the film, from the first thing to the last one |
| `typed` | Two to four commands that are typed letter by letter, where the voice introduces them. `[]` if the lesson has no terminal |
| `chapters` | 5 to 8 names of the chapters, which are the parts of the page |
| `measure` | What must be run again for real numbers and outputs, and where (which lab folder, which command). Say if a tool or an account is necessary that this Mac may not have |
| `simpler` | When a simpler thing is enough |
| `today` | One thing that the viewer does today |
| `changed` | What you changed against the plan, with the reason, or "" |
| `risk` | The weak point of this story, honest, or "" |

Work only in your own output file. No git, no other file, no network account. Read only the lessons of your group. Each command must end in about a minute.
At the end run `python3 -m json.tool` on your file, and read all your openings one after the other: two of them must not begin in the same way.
Your final answer: the ids that you wrote, what you changed against the plan and why, the facts that you could not confirm.

## The 16 new lessons (d69 to d84), added on 28 December 2026

The owner said yes to these 16 topics: "these new lessons should follow the same rules". So all above is true for them too, with these changes:
- Their lines are at the end of `plan.tsv`. There is no old text in `content/`, so you also write four more keys: `goal` (what the reader can do at the end, one sentence), `after` (the ids of the lessons that the reader needs first), `lab` (what runs on the laptop of the reader: images, memory, minutes; at most 4 GB of images and 4 GB of memory) and `sources` (3 to 6 links to official pages that you opened).
- The pictures are used a second time. Each person keeps the name that the face has in the other story: `max-office` is Max, `cu10-airport` is Frank. The app can be another one.
- Each lesson says what is new against its neighbours, and does not explain their topic again:

| Lesson | Its own idea | Belongs to other lessons |
|---|---|---|
| d69 | Many alarms at the same time have one cause: group them, and count the wrong groups | d49 fewer alarms, d52 the grouping of Alertmanager, d61 Dynatrace |
| d70 | An assistant reads, shows its evidence, and a person decides | d65 AI writes code, d66 an agent and the text of a stranger |
| d71 | Normal is different for each hour, so a fixed limit is wrong | d49 SLO, d51 queries |
| d72 | An AI app needs three numbers: time, cost, quality | d43 load and copies, d50 metrics |
| d84 | A list of threats, a scan of the code, a scan for keys | d22 and d63 the image and its parts, d64 a password in the history |
| d73 | Roles in the first minutes, stop the damage first, a review with no blame | d46 how to find a fault, d49 when an alarm rings |
| d74 | The way back: how much is lost, how long it takes, a test each week | d07 the script that copies, d20 where data lives |
| d75 | Add, copy, change, remove: the database and two versions of the app at one time | d40 new versions of the app |
| d76 | A few customers first, compare the two groups, a switch in the code | d40 rollout, d58 to d60 the mesh, d48 the pull request |
| d77 | A load like the real one, and the first part that is full | d43 more copies |
| d78 | Empty a node with no pause, and the versions of the API | d43 health and copies, d47 GitOps |
| d79 | What a managed database does for you, and what not | d74 the way back, d35 a bucket from code |
| d80 | A queue between two programs, and a message that comes twice | d57 one request, d58 retries |
| d81 | Read a policy, and cut a role to what it used | d13 a sign-in with no stored key, d35 the role of the pipeline |
| d82 | Machines that come when Pods wait, and go when they are empty | d43 the number of Pods |
| d83 | Walls between accounts, and rules above them | d12 one network, d81 one role |

- **AI lessons:** a local model (Ollama) or a small stand-in, no paid model, no key. A number of quality comes from a run with at least 20 cases, and the text says that another model gives other numbers.
- **Cloud lessons:** no account. moto (PyPI) or LocalStack-like stand-ins only if they need no sign-in; all else from the official documentation, and the film never shows an invented screen as a real one.
- The order in the course: d78 after d46. Then, after d62: d76, d75, d77, d74, d73. Then d81, d79, d80, d82, d83. Then d84 before d63. d72 after d66. Then d69, d71, d70, and at the end d67 and d68.
