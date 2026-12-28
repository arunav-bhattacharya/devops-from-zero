"""The figure of lesson d26. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 3 | A time limit at the step leaves time for the alarm | chart, bars on one line of time | the reader compares two limits, and what comes after each one |

The limits are the lines timeout-minutes of labs/when-a-step-runs. That a step at its limit is red and a job at its limit is cancelled: the documentation and StepsRunner.cs of the runner.
"""
from fig2 import Svg, figure

STEP, JOB = 5, 10
ALT = ("Two lines of time in minutes, for a deploy that hangs. With a limit only at the job, GitHub cancels the job at minute 10, and the alarm does not run. "
       "With a limit of 5 minutes at the step, the step is red at minute 5, and the alarm runs directly after it.")


def chart(wide):
    W = 700 if wide else 340
    left, span, row = (12, 676, 92) if wide else (8, 322, 112)
    s = Svg(W, row * 2 + 26, ALT); k = span / 10
    for i, (name, end, says) in enumerate([("Limit only at the job", JOB, "the job is cancelled, no alarm"), ("Limit at the step too", STEP, "the step is red, the alarm rings")]):
        y = i * row
        s.text(left, y + 18, name, "lbl", "start")
        s.text(W - left if wide else left, y + 18 if wide else y + 36, f"minute {end}: {says}", "cap sm mute", "end" if wide else "start")
        y += 28 if wide else 46
        s.rect(left, y, end * k - 2, 30, "bar stone", rx=3)
        s.text(left + end * k / 2, y + 20, "the deploy hangs", "cap sm")
        if end == STEP:
            s.rect(left + end * k, y, 2 * k, 30, "bar acc", rx=3)
            s.text(left + (end + 1) * k, y + 20, "alarm", "cap sm")
    y = row * 2 + 18
    for m in (0, 5, 10):
        s.text(left + m * k, y, str(m), "cap sm mute", {0: "start", 10: "end"}.get(m, "middle"))
    return s.svg()


LIMITFIG = figure("A time limit at the step leaves time for the alarm",
                  "A deploy that hangs, with two different time limits. The numbers are minutes.",
                  chart(True), chart(False),
                  "The limits are those of the file: 5 minutes for the step, 10 for the job. The first steps are left out, and the alarm needs only seconds. From the documentation and the source of the runner, not from a run.")
