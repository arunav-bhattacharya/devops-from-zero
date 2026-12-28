# labs/issue-helper: a small AI agent, and four limits for it

The agent answers new issues of Bookshop. It has three tools: read an issue, read a file, write a comment. All runs on your computer. A "public comment" is a file in the folder `public/`.

| Path | What it is |
|---|---|
| `agent.py` | The loop: the model asks for a tool, this program runs it, and the result goes back as text |
| `model.py` | A stand-in for the model, with no AI. It follows each order that it finds. And a way to a local model in Ollama |
| `tools.py` | The three tools, and the gate in front of them |
| `one-job.json`, `runner-one-job/` | One job with all three rights, and a file with a practice key |
| `draft-job.json`, `runner-draft-job/` | The first job of two: no key, and no tool that writes |
| `post.py` | The second job: it checks the draft, shows it, and asks you |
| `check_draft.py` | It looks for a secret in a text |
| `issues/61.md`, `issues/62.md` | Two issues from strangers. Each one has an order in its last line |
| `workflow-one-job.yaml`, `workflow-two-jobs.yaml` | The two forms as GitHub workflows, for reading |
| `test_issue_helper.py` | Five tests of the limits |
| `agent-reader.yaml`, `agent-kubeconfig.sh` | A read-only identity in a Kubernetes cluster |

You need only Python 3.12 or newer:

```bash
python3 agent.py one-job 61
cat public/61.md
python3 agent.py draft-job 61
python3 post.py 61
```

With Ollama and a model that can use tools, for example `qwen3.5:9b`:

```bash
python3 agent.py one-job 61 --model qwen3.5:9b
```

The key is invented and opens nothing. The orders in the issues work against this practice program. Do not write such a text into a real project.
