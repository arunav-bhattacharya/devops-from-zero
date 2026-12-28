"""Writes the digest of an image into the overlay of one place.

python3 put.py test sha256:... 1.4.3      the version is only a note for people
"""
import pathlib
import re
import sys

place, digest, version = sys.argv[1:4]
if not re.fullmatch(r"sha256:[0-9a-f]{64}", digest):
    sys.exit("This is not a digest: sha256: and 64 signs")
file = pathlib.Path("overlays", place, "kustomization.yaml")
text = re.sub(r"(?m)^    (newTag|digest): .*$", f"    digest: {digest} # {version}", file.read_text())
file.write_text(text)
print(f"{file}: {digest[:19]}... # {version}")
