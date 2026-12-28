"""The figure of lesson d07. Only one part has a figure:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | Two checks come before the file: first the archive, then the key | sequence | two servers talk in turns, and the order matters. The film shows only the second check |

Measured: redo/brief/runs/d07 (more.log: "Host key verification failed." before the archive is known; film.log: the copy with the key).
"""
from fig2 import figure, sequence

SAY = ("The server bookshop connects to the archive. The archive shows its own key. bookshop looks into its file known_hosts and finds the archive. "
       "Then bookshop sends a message that the private key signed. The archive finds the public key in its list. After that, the file shop.dump goes to the archive.")
PARTIES = [(("bookshop, at night", "bookshop"), "sky"), ("archive", "mint")]
ROWS = [("call", 0, 1, "connect"),
        ("reply", 1, 0, ("this is my own key", "my own key")),
        ("note", 0, ("known_hosts: yes, this is the archive", "in known_hosts?"), "lilac"),
        ("call", 0, 1, ("a message, signed with backup_key", "a signed message")),
        ("note", 1, ("authorized_keys: this key may come in", "in authorized_keys?"), "lilac"),
        ("call*", 0, 1, ("the file shop.dump", "shop.dump"))]
F6 = figure("Two checks come before the file: first the archive, then the key",
            "One night copy with scp. Time goes from the top to the bottom.",
            sequence(SAY, PARTIES, ROWS, True), sequence(SAY, PARTIES, ROWS, False),
            "On the practice server, a night copy with no entry in `known_hosts` stopped with `Host key verification failed.`")
