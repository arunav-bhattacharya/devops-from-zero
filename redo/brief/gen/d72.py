"""Lesson d72, "Run an AI app", one part for each chapter of the film. Run: python3 redo/brief/gen/d72.py

All numbers come from qwen3.5:2b-q4_K_M with Ollama 0.40.22 on a MacBook with Apple M2 Max, 28 December 2026: redo/brief/runs/d72/ (final-mac1, recorded, film, busy, bag-new, temp, task, boxes).
The film: videos/story/d72. The files of the reader: labs/shoehouse. The text obeys ASD-STE100. The page has the work at the desk. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d72_fig import SPREAD
LAB = ROOT.parent / "labs/shoehouse"
code = lambda name: (LAB / name).read_text().rstrip()
def cut(text, a, b): return text[text.index(a):text.index(b)].rstrip()
OL = "https://docs.ollama.com/"
OWASP = "https://genai.owasp.org/llmrisk/llm092025-misinformation/"
MEASURE = code("measure.py")

S0 = """Look at what a health check asks before you trust its green light. This is the complete check of the lab:

```python health.py:12
""" + code("health.py") + """
```

The last lines look at one thing: the status code. If the server is down, there is no code, and the check says `NOT healthy` too. `200` means that the request worked and an answer came back. The text of the answer is in the same message, but no line reads it.

We ran the check for the two versions of the helper:

```text
$ python3 health.py old.txt
200 healthy
$ python3 health.py new.txt
200 healthy
```

A normal app has the same limit. But there, a wrong answer is usually a fault in the code, and a test finds the same fault each time. In an AI app, the text comes from a model. The code is correct, the server works, and the sentence can still be false.

So keep the health check, because it finds a helper that is down. Then add three numbers that it cannot give you:

- Time: how long does the customer wait?
- Cost: what do you pay for the answers?
- Quality: how many answers are right?"""

S1 = """Connect each question of the call center with a thing that you can measure. For a local model, Ollama sends most of these numbers with the last piece of each answer.

| The question | The number | Where it comes from |
|---|---|---|
| How long did the customer wait? | Seconds to the first and to the last word | The clock of `helper.py` |
| What did it cost? | Tokens in | `prompt_eval_count` of Ollama |
| | Tokens out | `eval_count` of Ollama |
| Was it right? | Right answers out of twenty | `measure.py` and your list |

A token is a small piece of text. The next part shows some.

Time and tokens come with each answer, so you get them also in the live shop. The third number is different. You need a question whose right answer you know before you ask. This is why you must write a list.

What about "is it healthy"? The three numbers do not replace this question. A helper that is down gives no time, no tokens and no answer."""

S2 = """Let the model show you its next piece. `next.py` sends a text to the model on your computer, and asks for the three pieces with the highest chance:

```text
$ python3 next.py "Shoes can come back within 14"
Shoes can come back within 14
   61 percent  [ days]
    8 percent  [ years]
    6 percent  [ months]
```

The brackets show where a piece begins. ` days` has a space in front, and the space belongs to the piece.

The model does this one step again and again. Here it gets a sentence about a bag, with no rule in the text. We cut the output to the first line of each step:

```text
$ python3 next.py "A customer can send a bag back within" 4
A customer can send a bag back within
   63 percent  [ ]
A customer can send a bag back within 
   34 percent  [3]
A customer can send a bag back within 3
   71 percent  [0]
A customer can send a bag back within 30
   96 percent  [ days]
```

No shop was in this text. The model learned from very many texts which piece usually comes next, and "30 days" is a usual end. It has no step in which it checks a fact. An invented fact in a sure sentence is a **hallucination**.

Each piece is a **token**. This is a full answer of the helper, with a dot after each token:

```text
$ python3 helper.py old.txt "Do you sell gift cards?" --pieces
I· do· not· know·,· please· call· us· at· 5·5·5·-·0·1·4·2·.·
```

You can count eighteen pieces. Ollama counted 20. The space before the phone number is a token of its own. The last token is a sign for the end, and you do not see it. Another model can cut the same text in another way.

The word "token" has a second meaning in this course: the secret text that opens an API. The two have only the name in common."""

S3 = """Read the full text that goes to the model, not only the question of the customer. For each question, `helper.py` builds it again from three parts:

| Part | From | Tokens |
|---|---|---|
| The rules of the shop | `rules.txt` | the largest part |
| The instruction | `old.txt` or another one | the part that Tom changes |
| The question | the customer | 4 to 11 words |

The three parts together had about 250 tokens. The model keeps nothing from the last customer, so the helper must send the rules each time.

This was the instruction before the change:

```md old.txt:4
""" + code("old.txt") + """
```

And this is the new one:

```md new.txt:2
""" + code("new.txt") + """
```

What did Tom lose? "Only this: I do not know" was the one sentence that gave the model a true answer for a question with no rule. In the new text, "complete" and "happy" push the model to an answer in each case.

The difference is large. We asked both versions eight questions with no rule, three times each:

| Version | Answers with "I do not know" or "no rule" |
|---|---|
| `old.txt` | @@OLDK@@ of 24 |
| `new.txt` | @@NEWK@@ of 24 |

And the bag? @@BAG@@

An instruction is not a lock. The old version has the sentence, and the model still did not follow it each time. So a good instruction helps, and only a measurement tells you how much."""

S4 = """Write down two times, and not only one: the middle and the slowest. To get the middle, put all times in order and take the one in the center. With an even number of times, take the average of the two in the center.

The figure shows why one number is not enough.

The first word is no help here. It came after 0.2 seconds in both versions, because the model reads nearly the same text. The last word came much later, because the new version makes twelve times as many tokens.

So the time of a long answer is a simple calculation. In our runs of the new version, the model made about 65 tokens in one second:

```md calculation
302 tokens / 65 tokens per second = 4.6 seconds
```

Now the cost. A company that rents out a model has two prices, one for tokens in and one for tokens out. The lab has example prices for one million tokens:

```json prices.json:3
""" + code("prices.json") + """
```

A real price list has the same form. On the list of Anthropic from December 2026, for example, a token out costs five times as much as a token in, for each model. This is the calculation for 1,000 answers of our recorded runs:

| Version | In | Out | Cost for 1,000 |
|---|---|---|---|
| `old.txt` | 251 | 25 | $0.38 |
| `new.txt` | 215 | 302 | $1.72 |
| `warm-short.txt` | 320 | 23 | $0.43 |

The third version has the longest instruction, and it is still cheap. A longer text in costs a little. A longer text out costs time and money.

Why does a token out cost more? The computer works longer for it. In our runs, the model read about 250 tokens in and wrote the first word in 0.2 seconds. In one full second, it wrote only about 65 tokens.

Two traps when you measure time:

- The first call loads the model from the disk. `measure.py` asks "Hello" first, and does not count it.
- Ollama usually answers one question after the other. While another program used our model, the first word came after 6 to 22 seconds. So a busy helper is slow, also with short answers."""

S5 = """Write a test case for each kind of question, and give a third of them no answer in the rules. A test case is a question and the words of a right answer:

```json
{"question": "How long does the delivery take?", "right": ["3 days"]}
{"question": "Do you repair shoes?", "right": ["do not know"]}
```

A case can have more than one text in `right`, and one of them is enough. `measure.py` then judges each answer with two rules:

```python measure.py:4
""" + cut(MEASURE, "def judge(", "\n\ndef answers") + """
```

Rule one looks for a right word. Rule two takes each number of days, dollars or percent, and looks for it in the rules and in the question. `30 days` is not there, so the answer is wrong.

This was the first result of the old version. It comes from one run with twenty answers, so the cost is not exactly the $0.38 of all sixty answers:

```text
$ python3 measure.py old.txt --recorded
time     first word 0.2 s, last word: middle 0.4 s, slowest 3.1 s
cost     251 tokens in, 30 out: 0.40 dollars for 1,000 answers
quality  13 of 20 right: 65 percent
```

(We left out the twenty lines above it.) Read the wrong ones before you believe the number. A program that compares words makes two kinds of mistakes:

| The answer | The program | The truth |
|---|---|---|
| "No, we only deliver inside the country." | wrong: it knew only the words "only inside" | right |
| "the delivery fee is $0.00" for 45 dollars, and later "$4" | right: it found `$4` | wrong |
| "No rule answers this question. I do not know" for two discount codes | right: it found the word "no" | wrong: a rule answers it |

Repair the first kind in the test case. After two repairs, the old version had 15 of 20. The file `cases-repaired.json` has these two repairs. It also permits "no rule" in all eight cases with no rule, and `$4` in case 4, because other answers had these words.

Number 15 stays red, and it is nearly good. It says that there are no "specific student discount rules listed", and "please call us", but not the words of the case. You can always find one more form of words, so the number is never exact. Number 19 of the new version is such a case too: it says that it has no access to the codes of this month. The other wrong answers of the new version are invented.

The second kind is worse, because nobody looks at a green line. So read some right answers too.

A number in percent needs many cases. With ten cases, one answer moves the number by ten percent. With twenty, it is five."""

S6 = """Take the limits from the version that you have, and leave a little room, because the numbers move from run to run. These are the limits of the lab:

```json limits.json:4
""" + code("limits.json") + """
```

With `--gate`, `measure.py` compares the three numbers with them. It ends with the exit code 1 if one limit is broken:

```text
$ python3 measure.py new.txt --recorded --runs 3 --gate
new.txt, qwen3.5:2b-q4_K_M, 60 answers
run 1    12 of 20 right
run 2    11 of 20 right
run 3    10 of 20 right
time     first word 0.2 s, last word: middle 4.6 s, slowest 19.3 s
cost     215 tokens in, 302 out: 1.72 dollars for 1,000 answers
quality  33 of 60 right: 55 percent
STOP     limit broken: time, cost, quality
```

The three runs show how much is luck. The old version had 15, 15 and 16 right answers, and the third version had 18, 17 and 19. If two versions are so near that their runs overlap, you need more cases before you choose.

This is the third version. It keeps the hard sentences, and it adds two examples:

```md warm-short.txt:4
""" + code("warm-short.txt").replace("and it is free from 60 dollars.", "...") + """
```

We cut the last line at `...`: it is free from 60 dollars. The result of this version was 54 of 60, or 90 percent. The examples are not in `cases.json`. If you test with the same questions that stand in the instruction, you only see that the model can copy.

In a pipeline, the gate is one step. This workflow did not run on GitHub for this page:

```yaml .github/workflows/gate.yml:13
""" + (ROOT / "brief/runs/d72/gate.yml").read_text().rstrip() + """
```

`MODEL_URL` is the address of a model that the runner can reach. A different computer needs its own time limit.

After the release, send time and tokens of each answer to your dashboard as metrics. For the quality, read some real questions each week. Take names, addresses and order numbers out first."""

S7 = """Choose the effort by the people who read the answers.

| Your case | What is enough |
|---|---|
| A helper for your own team | Read ten answers after each change |
| The same five questions each day | A page with five answers, and no model |
| Customers who believe the answer | Three numbers, twenty cases or more, a gate |
| An answer that moves money or decides a right | All of this, and a person who decides |

A customer can take the answer of your helper as a promise of your shop. The security group OWASP lists such a case: an airline lost in court after its chatbot gave wrong information. If you must keep such a promise depends on the law of your country, so ask a lawyer and not a model.

Measure again when one of these things changes, also when no line of code is new:

- the instruction
- the model, or its version
- the rules that you send
- the program that judges, because then old numbers do not compare any more

Do not remove a red case to get a green gate. Change a case only when you read the answer and it is right."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


T0 = step("Get the model, and see green two times", 6,
    ["Install Ollama from ollama.com and start it. It is free, and it needs no account for this lab.",
     "Open the folder `labs/shoehouse` in the terminal, and run the first line of the box. The file has 1.9 GB.",
     "Run the two checks.",
     "Is your disk or your memory too small? Skip this box. From the box \"How long, and what does it cost?\" on, our recorded answers are enough."],
    "`success` at the end of the first command. Then two times `200 healthy`. The first check takes longer, because Ollama loads the model.",
    "ollama pull qwen3.5:2b-q4_K_M\npython3 health.py old.txt\npython3 health.py new.txt")
T2 = step("Look into the next piece", 5,
    ["Run the first line of the box. Read the three pieces and their chances.",
     "Run the second line. Follow how the sentence grows, one piece at a time.",
     "Run the third line three times. Compare the answers, and count the pieces of the shortest one.",
     "Write a start of a sentence of your own for the first command."],
    "The first line shows ` days` with about 61 percent. The second line goes to `30` and then ` days`. The third line can give another answer each time: `I· do· not· know·...`, or a sentence such as `We· do· not· sell· gift· cards·.`",
    "python3 next.py \"Shoes can come back within 14\"\npython3 next.py \"A customer can send a bag back within\" 4\npython3 helper.py old.txt \"Do you sell gift cards?\" --pieces")
T3 = step("Ask both versions for the bag", 4,
    ["Run the first line of the box. It shows what the new instruction removed and added.",
     "Ask the old version, and then the new one.",
     "Look for a number of days in the long answer. Which rule does it come from?"],
    "The first answer is short, often `I do not know, please call us at 555-0142.` The second one is a long, friendly letter. It usually names 14 days, the rule for shoes. The last line counts the tokens: about 20 against some hundreds.",
    "diff old.txt new.txt\npython3 helper.py old.txt \"How long can I send back a bag?\"\npython3 helper.py new.txt \"How long can I send back a bag?\"")
T4 = step("Calculate the cost yourself", 5,
    ["Run the first line of the box. It uses our recorded answers, so you get exactly our numbers.",
     "Calculate the cost: tokens in times 1,000, divided by a million, times 1 dollar. Do the same for the tokens out with 5 dollars, and add the two.",
     "Run the second line, and calculate again."],
    "The old version: 251 in and 25 out, so $0.251 + $0.125 = about $0.38. The new version: 215 in and 302 out, so about $0.22 + $1.51 = about $1.72 (the program calculates with more digits).",
    "python3 measure.py old.txt --recorded --runs 3\npython3 measure.py new.txt --recorded --runs 3")
T5 = step("Find the two bad test cases", 7,
    ["Run the first two lines of the box. The second one shows the seven answers that the program calls wrong.",
     "Read number 12 and number 13. Compare each one with the rules in `rules.txt`.",
     "Run the next two lines. They put the repaired cases in place, and judge the same answers again.",
     "Run the last two lines. Read the answer that the program calls right."],
    "First `13 of 20 right: 65 percent`. If you see 15, the repaired cases are there already: `git checkout cases.json` brings the first ones back. Numbers 12 and 13 are good answers in other words. After the repair: `15 of 20 right: 75 percent`. The last answer says `$0.00` for an order of 45 dollars. The rule says 4 dollars.",
    "python3 measure.py old.txt --recorded\ngrep -A 1 '^WRONG' answers-old.txt\ncp cases-repaired.json cases.json\npython3 measure.py old.txt --recorded | tail -1\npython3 measure.py new.txt --recorded | tail -1\ngrep -A 4 '^right 4' answers-new.txt")
T6 = step("Send three versions through the gate", 6,
    ["Do the box before this one first, because the gate needs the repaired cases.",
     "Run the first two lines of the box. The number at the end is the exit code.",
     "Run the last line with your own model. It asks 20 questions.",
     "Is your computer slower than ours? Then set `slowest_seconds` in `limits.json` to two times the slowest answer of your old version."],
    "The new version ends with `STOP` and `1`. The third version ends with `GO` and `0`. Your own run gives other numbers. We got 17 to 19 right answers of 20.",
    "python3 measure.py new.txt --recorded --runs 3 --gate; echo $?\npython3 measure.py warm-short.txt --recorded --runs 3 --gate; echo $?\npython3 measure.py warm-short.txt --gate")
T7 = step("Write a list for your own app", 8,
    ["Make a new file, `my-cases.json`, with the form of `cases.json`.",
     "Write four questions that your app must answer, with the words of a right answer.",
     "Write two questions that it cannot know. Their right words are the sentence that you want to hear.",
     "Run the line of the box. It finds a missing comma or bracket."],
    "`6 cases`. If you see an error, read its line number and look for the comma before it.",
    "python3 -c \"import json; print(len(json.load(open('my-cases.json'))), 'cases')\"")
T1 = step("Read the numbers of one answer", 3,
    ["Run the line of the box. It asks the model one question, and shows the last message of the answer.",
     "Find `prompt_eval_count` and `eval_count`.",
     "Find `total_duration`. Ollama gives it in nanoseconds: divide it by 1,000,000,000 to get seconds."],
    "One line of JSON with `\"done\":true`. `eval_count` is small, because the question asks for one word.",
    "curl -s localhost:11434/api/chat -d '{\"model\": \"qwen3.5:2b-q4_K_M\", \"think\": false, \"messages\": [{\"role\": \"user\", \"content\": \"Say only: yes\"}]}' | tail -1")

FILM = "The film and the lesson diagram show this picture already. The part adds files, a table and exceptions."
SECTIONS = [
    {"h": "Healthy, and still wrong", "steps": [1, 2], "still": "2.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why did nobody see the invented thirty days?",
     "next": "Which questions show more than a health check?",
     "refs": [{"title": "OWASP: misinformation from a language model", "url": OWASP, "kind": "docs"}]},
    {"h": "Three questions about each answer", "steps": [3, 4], "still": "4.96", "body": S1, "try": T1, "no_figure": "Three questions with one number each are a table.",
     "q": "Which questions show more than a health check?",
     "next": "Where does an answer come from, and what is a token?",
     "refs": [{"title": "Ollama: the numbers of an answer", "url": OL + "api/usage", "kind": "docs"}]},
    {"h": "How a model writes", "steps": [5, 8], "still": "8.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "Where does an answer come from, and what is a token?",
     "next": "How does the app tell the model what the shop permits?",
     "refs": [{"title": "Ollama: the API, with logprobs", "url": OL + "api/chat", "kind": "docs"}]},
    {"h": "The instruction decides", "steps": [9, 11], "still": "11.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "How does the app tell the model what the shop permits?",
     "next": "The new answers are long. What does this do to the time and to the bill?",
     "refs": [{"title": "OWASP: misinformation from a language model", "url": OWASP, "kind": "docs"}]},
    {"h": "How long, and what does it cost?", "steps": [12, 16], "still": "16.96", "body": S4, "try": T4, "figure": SPREAD,
     "q": "What does a long answer do to the time and to the bill?",
     "next": "Fast and cheap is not enough. How do you count right answers?",
     "refs": [{"title": "Ollama: how many questions at one time", "url": OL + "faq", "kind": "docs"},
              {"title": "Anthropic: a real price list, in and out", "url": "https://platform.claude.com/docs/en/about-claude/pricing", "kind": "docs"}]},
    {"h": "Twenty test questions", "steps": [17, 23], "still": "21.96", "body": S5, "try": T5, "no_figure": "Two kinds of mistakes with the same three columns are a table.",
     "q": "How do you count right answers?",
     "next": "How do these numbers stop a worse version?",
     "refs": [{"title": "Python: the module re, for the search of words", "url": "https://docs.python.org/3/library/re.html", "kind": "docs"}]},
    {"h": "The gate before the release", "steps": [24, 28], "still": "26.96", "body": S6, "try": T6, "no_figure": FILM,
     "q": "How do the three numbers stop a worse version?",
     "next": "Do you need all this for each helper?",
     "refs": [{"title": "GitHub: start a workflow only for some files", "url": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax", "kind": "docs"}]},
    {"h": "When you need it", "steps": [29, 31], "still": "30.96", "body": S7, "try": T7, "no_figure": "Four cases with one answer each are a table.",
     "q": "Do you need all this for each helper?",
     "next": "You can now measure an AI app. Can AI also help you to run other apps, for example when 300 alarms come at the same time? The lesson [300 alarms, one incident](#d69) begins with this question.",
     "refs": [{"title": "OWASP: misinformation from a language model", "url": OWASP, "kind": "docs"}]},
]

L = {
    "id": "d72", "format": 2, "title": "Run an AI app", "minutes": 85, "film": "d72-concept", "terminal": {"dir": "shoehouse", "branch": ""},
    "lead": "The chat helper of a shoe shop gives a customer thirty days to send a bag back. The shop has no such rule, and all checks are green. A health check does not read the answer.",
    "goal": "By the end, you can measure the time, the cost and the quality of a small AI app with twenty test questions. You can also stop a worse version with a gate.",
    "before": [
        {"id": "d11", "idea": "An answer on the web begins with a status code. 200 means that the request worked."},
        {"id": "d50", "idea": "A metric is a number with a name that a program shows again and again, so that you can draw it as a line."},
        {"id": "d65", "idea": "An AI model writes the text that is likely after your words, and it fills a gap with a guess."}],
    "warmup": {
        "q": "A chat helper gets a question that no rule of the shop answers. Its instruction says only: \"Be warm, complete and positive.\" What does a small model usually write?",
        "options": ["An error, and the status code 500", "\"I do not know\"", "A friendly answer with an invented rule", "Nothing: it waits for a rule"],
        "answer": 2,
        "why": "In our runs, this version got 24 questions with no rule, and it never said \"I do not know\". It invented gift cards, a repair service and a warranty. The status code was 200 each time."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the helper with a call center. The manager asks how long the customer waited, what the call cost, and if the answer was right. These are your three numbers. The list of test calls is your `cases.json`, and a new worker who first answers the test calls is a new version at the gate. The picture stops at one place: a good worker gives the same answer tomorrow. A model can answer differently, so you count over many questions.",
    "in_your_world": "You meet this when somebody writes \"I only changed the prompt\" in a pull request. Prompt is the usual word for the text that goes to a model, with the instruction in it. Such a change has no new line of code, so the tests of the code and the health check stay green. You also meet it when a company replaces a model with a newer version, and the answers of your app get longer over one night.",
    "mistake": "The usual mistake is to try two or three questions by hand and to say \"it sounds better\". The new version of Tom sounds better in each answer, also in the invented ones. A friendly sentence is no proof of a true one. Ask the same twenty questions before and after the change, with some that have no answer.",
    "compare": {
        "title": "Which check sees which fault?",
        "head": ["Check", "It sees", "It does not see"],
        "rows": [["Health check", "The helper is down", "What the answer says"],
                 ["Time, middle", "Most answers got slower", "The one customer who waits longest"],
                 ["Time, slowest", "One very long wait", "How frequent it is"],
                 ["Tokens and price", "Long texts, a higher bill", "If the text is true"],
                 ["Test cases", "Known questions with wrong words", "New questions, and some false sentences"],
                 ["A person who reads", "A false sentence in good words", "The thousand answers that nobody reads"]],
        "note": "Begin with the test cases, because only they and a person look at the content."},
    "worked": {
        "title": "Be the program for one answer",
        "steps": [
            {"say": "The question is number 4: what does delivery cost for an order of 45 dollars? The right words are `4 dollars` or `$4`."},
            {"say": "This real answer comes from the third version. You read it, but you do not understand it. You only compare.",
             "code": "Delivery costs 4 dollars plus another 41 dollars, totaling 45 dollars.", "lang": "md"},
            {"say": "Rule one: is a right word in it? Yes, `4 dollars`. So you go on to rule two."},
            {"say": "Rule two: you take each number with days, dollars or percent. You find 4, 41 and 45."},
            {"say": "4 stands in the rules, and 45 stands in the question. But 41 stands in no rule and not in the question."},
            {"say": "So your result is: wrong. Rule one alone says: right.", "code": "not in the rules: 41", "lang": "md"}]},
    "lab": {
        "title": "Teach the program a forbidden word", "minutes": 20,
        "files": ["labs/shoehouse/measure.py", "labs/shoehouse/cases.json"],
        "run": "python3 measure.py new.txt --recorded",
        "steps": ["Copy the repaired cases: `cp cases-repaired.json cases.json`. Then run the command above.",
                  "Read answer 4 in `answers-new.txt`. The program says `right`, but the answer has `$0.00`. This task needs no Ollama.",
                  "Add a key to case 4 in `cases.json`: `\"never\": [\"$0\"]`.",
                  "Change `judge` in `measure.py`: if a word of `never` stands in the answer, it gives back `forbidden word`. A case with no such key works as before.",
                  "Run the command again, and then the same command with `old.txt`."],
        "hints": ["`case.get(\"never\", [])` gives you an empty list for a case with no such key.",
                  "Copy the search for the right words, and put the words of `never` into it.",
                  "An empty search text fits each answer. So ask first if the list has a word in it."],
        "done_when": "Question 4 of the new version is `WRONG`, and the last line says `11 of 20 right: 55 percent`. The old version still has 15 of 20."},
    "drill": {
        "title": "Three test cases from memory", "minutes": 5,
        "prompt": "Close this page. A hotel has a chat helper with two rules: breakfast is from 7 to 10, and a dog costs 12 dollars for each night. Write three test cases, and one of them must have no answer in the rules. Then compare.",
        "answer": {"lang": "json", "src": "[\n {\"question\": \"When is breakfast?\", \"right\": [\"7 to 10\", \"from 7\"]},\n {\"question\": \"Can I bring my dog?\", \"right\": [\"12 dollars\", \"$12\"]},\n {\"question\": \"Is there a pool?\", \"right\": [\"do not know\"]}\n]"}},
    "recap": ["A health check says that an answer came. It does not say if the answer is fast, cheap or right.",
              "A model adds one likely token after the other, and it has no step that checks a fact.",
              "Each token out costs time and money, so a long answer is slow and expensive.",
              "A test case is a question with the words of a right answer, and some cases must have the answer \"I do not know\".",
              "The program that judges makes mistakes, so a person reads some right and some wrong answers.",
              "A gate has a limit for each of the three numbers, and it stops a worse version with an exit code."],
    "quiz": [
        {"q": "The first word of your helper comes after 0.2 seconds, and the last word after 9 seconds. What is the most probable reason?",
         "options": ["The answer has many tokens", "The question has many tokens", "The health check is too slow", "The rules are not in the text"],
         "answer": 0, "why": "The model makes one token after the other, so each token out adds time. A long text in makes the first word late, not only the last one."},
        {"q": "You have ten test cases. Version A has 8 right answers, and version B has 7, with one run each. What do you do?",
         "options": ["Release A, because 80 percent is more than 70", "Release B, because the test is too hard", "Add cases and repeat the runs", "Remove the case that is different"],
         "answer": 2, "why": "With ten cases, one answer is ten percent. A model can answer differently in the next run, so a difference of one can be luck."},
        {"q": "`measure.py` calls an answer wrong. You read it, and it is right in other words. What is the best repair?",
         "options": ["Remove the question from the list", "Set the limit for quality lower", "Tell the model to use your words", "Add these words to the test case"],
         "answer": 3, "why": "The case was too narrow, so the case gets the new words. A lower limit lets false answers through, and a removed case never finds a fault again."},
        {"q": "Your 12 test cases all have an answer in the rules, and the helper gets 12 of 12. What do you not know?",
         "options": ["What it says when no rule fits", "How long the answers take", "How many tokens an answer has", "If the model answers at all"],
         "answer": 0, "why": "In our runs, the new version had most of its wrong answers in the cases with no rule. A list without such cases does not show them."},
        {"q": "A step in the pipeline runs `python3 measure.py new.txt --gate`. How does the pipeline know that it must stop?", "from": "d07",
         "options": ["It reads the word STOP", "It gets an exit code that is not 0", "It compares the percent with the last run", "It gets the status code 500"],
         "answer": 1, "why": "A program gives back a number at its end. 0 means good, and each other number is an error. The word STOP is only for people."}],
    "terms": [
        {"term": "Model", "plain": "A large file of numbers. A computer calculates with them which piece of text can come next."},
        {"term": "Token (of a model)", "plain": "A small piece of text: a word, a part of a word, or one character. It is not the secret token of an API."},
        {"term": "Hallucination", "plain": "An invented fact that a model writes in a sure sentence."},
        {"term": "Instruction of the app", "plain": "The text that tells the model how to answer. The app sends it with each question. It is often called the system prompt."},
        {"term": "Middle value", "plain": "The value in the center, when all values stand in order. Its usual name is median."},
        {"term": "Test case", "plain": "A question together with the words of a right answer."},
        {"term": "Quality in percent", "plain": "The right answers divided by all answers of your test. It speaks only about these questions."},
        {"term": "Gate", "plain": "A stop with limits in front of the release. A version that breaks a limit does not go through."}],
    "commands": [
        {"cmd": "ollama pull qwen3.5:2b-q4_K_M", "what": "Get a small model for your computer."},
        {"cmd": "ollama ps", "what": "Show which models are in memory, and how much they use."},
        {"cmd": "ollama rm qwen3.5:2b-q4_K_M", "what": "Remove the model from the disk."},
        {"cmd": "python3 helper.py old.txt \"Do you repair shoes?\"", "what": "Ask the helper one question, with one instruction."},
        {"cmd": "python3 measure.py old.txt --runs 3", "what": "Ask all questions three times, and show time, cost and quality."},
        {"cmd": "python3 measure.py old.txt --again", "what": "Judge the last answers again, for example after you repaired a case."},
        {"cmd": "python3 measure.py new.txt --gate", "what": "Compare with the limits, and end with 1 if one is broken."}],
    "explain_back": {
        "prompt": "A teammate says: \"I made the prompt friendlier. I tried it, it sounds great, and the health check is green. We can release.\" Explain what these three facts prove, and what you ask for.",
        "answer": "\"It sounds great\" says something about two or three answers, and invented answers sound great too. The green health check says that an answer comes, and nothing about its content. So I ask for the same twenty questions with the old and the new text, some of them with no answer in our rules. Then I compare the slowest answer, the cost of 1,000 answers and the right answers with our limits. And I read some answers of each kind myself."},
    "interview": [
        {"q": "What do you measure for an app that uses a language model?",
         "a": "Three things. Time to the first and to the last token, with the median and the slowest ones. Tokens in and out, each times its price. And quality: the share of right answers on a fixed list of cases, with some that the app must refuse. Time and tokens I also measure live."},
        {"q": "Your tests pass, but a customer got an invented rule. How can this happen, and what do you change?",
         "a": "The model writes likely text, and it does not check facts. If no case asks for something that is not in the rules, the test cannot see it. I add this question as a case, and I tell the model what to say when it does not know. Then I measure again over many runs."},
        {"q": "How do you test an app that gives a different answer each time?",
         "a": "I do not compare the full text. I check a property, for example that the right number is there and that no other promise is there. I repeat the list some times and look at the share of right answers, and the limit has some room for this change."},
        {"q": "The bill for the model went up four times, with the same number of users. Where do you look?",
         "a": "First at tokens out for each answer, because a token out usually costs more. I compare them before and after the last change of the instruction or the model. Then at tokens in, for example a longer history or more rules in each request. A limit for the length of the answer stops the extreme cases."}],
    "deeper": {"minutes": 6, "body": """What else can you turn, when the instruction is not enough? Four things are good to know.

- The temperature. This number says how often the model takes a piece that has not the highest chance. The model of this lesson comes with 1. With 0, it nearly always takes the most likely piece. @@TEMP@@ The answers then change less, but they are not true because of this. The likely piece can be the wrong one.
- The longest answer. `num_predict` stops an answer after a number of tokens. The default of Ollama has no limit. In one of our first tries, a small model did not find the end: one answer had 3,765 tokens and needed 66 seconds. So `helper.py` stops at 800.
- A second model as a judge. It can say if two sentences mean the same. This finds more than a search for words. But the judge is a model too, so it can be wrong, and it costs tokens. Test it with answers that a person judged before.
- A larger model. It usually makes fewer mistakes, and it needs more memory or more money. Your list of cases is the way to see if the difference is worth the price. Set `MODEL=qwen3.5:4b` in front of the command to try one.

And one limit of our own numbers: we wrote the instruction, the cases and the judge, and we read the wrong answers between the tries. So our 90 percent are probably a little too good for questions that we did not think of. This is the reason to add real questions later."""},
    "sources": [
        {"title": "Ollama: the numbers of an answer", "url": OL + "api/usage"},
        {"title": "Ollama: the API for a chat", "url": OL + "api/chat"},
        {"title": "Ollama: temperature, num_predict and other settings", "url": OL + "modelfile"},
        {"title": "Ollama: the sizes of qwen3.5", "url": "https://ollama.com/library/qwen3.5/tags"},
        {"title": "OWASP: misinformation from a language model", "url": OWASP}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d72.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

FILL = json.loads((ROOT / "brief/runs/d72/fill.json").read_text())      # numbers that come from logs
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "shoehouse"
text = json.dumps(L, indent=1, ensure_ascii=False)
for k, v in FILL.items():
    text = text.replace(f"@@{k}@@", v)
assert "@@" not in text, text[text.index("@@"):][:60]
out = ROOT / "content/lessons/d72.json"
out.write_text(text + "\n")
print("wrote", out.relative_to(ROOT))
