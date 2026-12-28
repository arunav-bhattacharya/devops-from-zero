"""Writes shop/settings.py with an invented key, so that a scan can find one. The key opens nothing.

The script puts the key together from random signs. So no file of the course has a key in it.
"""
import pathlib
import random

LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"
MORE = LETTERS + LETTERS.lower()
key_id = "AK" + "IA" + "".join(random.choices(LETTERS, k=16))
secret = "".join(random.choices(MORE, k=40))
pathlib.Path("shop/settings.py").write_text(
    '"""The settings of the picture upload."""\n\n'
    'BUCKET = "nailbox-pictures"\n'
    f'KEY_ID = "{key_id}"\n'
    f'KEY = "{secret}"\n')
print("shop/settings.py has an invented key now")
