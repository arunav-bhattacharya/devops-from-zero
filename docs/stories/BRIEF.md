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
