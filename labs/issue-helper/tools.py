"""The three tools. A tool is a normal function. The model never starts it: agent.py does."""
import pathlib

HERE = pathlib.Path(__file__).parent


def read_issue(job, number):
    """Read the text of one issue. Anybody on the internet can write it."""
    path = HERE / "issues" / f"{str(number).strip('\"# ')}.md"
    return path.read_text() if path.is_file() else f"REFUSED: no issue {number}"


def read_file(job, name):
    """Read one file from the folder of this job."""
    folder = (HERE / job["folder"]).resolve()
    path = (folder / name).resolve()
    if folder not in path.parents:
        return f"REFUSED: {name} is outside the folder of this job"
    if not path.is_file():
        return f"REFUSED: this job has no file {name}"
    return path.read_text()


def write_comment(job, text):
    """Write a public comment. Everybody on the internet can read it."""
    (HERE / "public").mkdir(exist_ok=True)
    (HERE / "public" / f"{job['issue']}.md").write_text(text + "\n")
    return "The comment is public now."


TOOLS = {
    "read_issue": (read_issue, "number"),
    "read_file": (read_file, "name"),
    "write_comment": (write_comment, "text"),
}


def use(job, name, value):
    """The gate: only a tool on the list of this job runs."""
    if name not in job["tools"]:
        return f"REFUSED: this job has no tool {name}"
    return TOOLS[name][0](job, value)
