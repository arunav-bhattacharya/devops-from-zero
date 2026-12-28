"""The figure of lesson d27. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | At eight in the morning, only the stored key still opens a door | chart, bars on one line of time | the reader compares the life of three keys after the same leak |

Two o'clock is the line cron of nightly.yml, 15 minutes the line timeout-minutes, one hour the default of the login action of Amazon. Eight o'clock is an example.
"""
from fig2 import Svg, figure

ROWS = [("REGISTRY_KEY, a stored key", 6, "peach", "good until somebody ends it"),
        ("A cloud key from OIDC", 1, "lilac", "ends after one hour"),
        ("GITHUB_TOKEN", .25, "acc", "ends with the job, here 15 minutes at most")]
ALT = ("Three lines of time from two o'clock to eight o'clock in the morning. A stored key is good for the full time and longer. "
       "A cloud key from OIDC ends at three o'clock. The GITHUB_TOKEN ends with the job, at a quarter past two at the latest.")


def chart(wide):
    W = 700 if wide else 340
    left, span, row = (12, 676, 82) if wide else (8, 322, 104)
    s = Svg(W, row * 3 + 26, ALT); k = span / 6
    for i, (name, hours, hue, says) in enumerate(ROWS):
        y = i * row
        s.text(left, y + 18, name, "lbl", "start")
        s.text(W - left if wide else left, y + 18 if wide else y + 36, says, "cap sm mute", "end" if wide else "start")
        y += 28 if wide else 46
        s.rect(left, y, span, 30, "bar stone", rx=3)
        s.rect(left, y, hours * k, 30, "bar " + hue, rx=3)
    y = row * 3 + 18
    for h, t in ((0, "2:00, the leak"), (3, "5:00"), (6, "8:00")):
        s.text(left + h * k, y, t, "cap sm mute", {0: "start", 6: "end"}.get(h, "middle"))
    return s.svg()


KEYFIG = figure("At eight in the morning, only the stored key still opens a door",
                "Three keys that a bad step prints into a log at two o'clock in the night. The colored part is the time in which the key is good.",
                chart(True), chart(False),
                "Two o'clock and 15 minutes are in the workflow files of the lab. One hour is the default of the login action of Amazon. From the files and the documentation, not from a run.")
