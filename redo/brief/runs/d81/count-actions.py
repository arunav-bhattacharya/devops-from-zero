"""Counts the actions of AWS in its public service reference (no account): https://docs.aws.amazon.com/service-authorization/latest/reference/service-reference.html"""
import json, urllib.request
from concurrent.futures import ThreadPoolExecutor
get = lambda u: json.load(urllib.request.urlopen(u, timeout=30))
L = get("https://servicereference.us-east-1.amazonaws.com/v1/service-list.json")
with ThreadPoolExecutor(12) as p: D = list(p.map(lambda s: get(s["url"]), L))
print(len(L), "services,", sum(len(d.get("Actions", [])) for d in D), "actions (28 December 2026)")
