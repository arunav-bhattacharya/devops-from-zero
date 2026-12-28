"""Compares the finished plans of test and production: the image, and the names of the settings.

The number of copies and the server can be different. The image and the names of the settings cannot.
"""
import re
import subprocess
import sys


def plan(place):
    text = subprocess.run(["kubectl", "kustomize", f"overlays/{place}"],
                          capture_output=True, text=True, check=True).stdout
    image = re.search(r"image: (\S+)", text)[1]
    settings = set(re.findall(r"- name: (\w+)\n +value", text))
    return image, settings


(test, test_names), (prod, prod_names) = plan("test"), plan("prod")
good = True
if "@sha256:" not in prod:
    good = False
    print("image:    production has a tag, not a digest")
elif test != prod:
    good = False
    print("image:    different")
else:
    print("image:    the same")
for name in sorted(test_names ^ prod_names):
    good = False
    print(f"settings: {name} is only in {'test' if name in test_names else 'prod'}")
if test_names == prod_names:
    print("settings: the same names")
sys.exit(0 if good else 1)
