#!/usr/bin/env python3
"""A stand-in for a node autoscaler and its cloud. It is not a real one.

It switches the machines of a kind cluster on when copies wait, and off when nobody needs them.
The rules are the ones of the Cluster Autoscaler, but the times are short:

  LOOK     seconds between two looks                          10     (real: 10)
  MACHINE  seconds until a new machine starts                 60     (real: 3 to 4 minutes on Google Cloud)
  IDLE     seconds without need before a machine goes         60     (real: 10 minutes)
  LEAST    machines that always stay                           1
  MOST     machines at one time                                4
"""
import datetime
import json
import math
import os
import subprocess
import time

NAME = os.environ.get("CLUSTER", "recipes")
LOOK, MACHINE, IDLE, LEAST, MOST = (int(os.environ.get(k, v)) for k, v in
                                    [("LOOK", 10), ("MACHINE", 60), ("IDLE", 60), ("LEAST", 1), ("MOST", 4)])
CUTOFF = -10  # a Pod with a lower priority never gets a new machine
ALL = [f"{NAME}-worker{n}" for n in ("", 2, 3, 4)]
ROOM = 1000  # what one machine has for copies, in thousandths of a processor


def say(text):
    print(f"{datetime.datetime.now():%H:%M:%S}  {text}", flush=True)


def run(*command, seconds=60):
    try:
        return subprocess.run(command, capture_output=True, text=True, timeout=seconds)
    except subprocess.TimeoutExpired:
        return subprocess.CompletedProcess(command, 1, "", "no answer")


def items(*what):
    """The objects of the cluster, or None if the cluster does not answer."""
    r = run("kubectl", "get", *what, "-o", "json")
    return json.loads(r.stdout)["items"] if r.returncode == 0 else None


def cpu(pod):
    """The processor time that a Pod reserves, in thousandths."""
    total = 0
    for c in pod["spec"]["containers"]:
        v = c.get("resources", {}).get("requests", {}).get("cpu", "0")
        total += int(v[:-1]) if v.endswith("m") else int(float(v) * 1000)
    return total


def helper(pod):
    return any(o["kind"] == "DaemonSet" for o in pod["metadata"].get("ownerReferences", []))


def waits(pod):
    """True if no machine has a place, and no weaker Pod leaves for this one."""
    s = pod["status"]
    return (pod["spec"].get("priority", 0) >= CUTOFF and not s.get("nominatedNodeName")
            and any(c.get("reason") == "Unschedulable" for c in s.get("conditions", [])))


def blocked(pods, budgets):
    """The name of the first budget that lets nobody leave now."""
    for b in budgets:
        want = b["spec"].get("selector", {}).get("matchLabels", {})
        mine = [p for p in pods if p["metadata"]["namespace"] == b["metadata"]["namespace"]
                and want.items() <= p["metadata"].get("labels", {}).items()]
        if mine and b["status"].get("disruptionsAllowed", 0) == 0:
            return b["metadata"]["name"]


def switch_on(name):
    run("docker", "restart", "-t", "1", name)  # also right if the last stand-in ended before it switched the machine off
    for _ in range(60):
        if "True" in run("kubectl", "get", "node", name, "-o",
                         "jsonpath={.status.conditions[?(@.type=='Ready')].status}").stdout:
            say(f"{name} is ready.")
            return
        time.sleep(1)
    say(f"{name} did not get ready in one minute.")


def switch_off(name):
    if run("kubectl", "drain", name, "--ignore-daemonsets", "--timeout=60s", seconds=90).returncode:
        run("kubectl", "uncordon", name)
        say(f"{name} did not get empty. It stays.")
        return
    run("kubectl", "delete", "node", name)
    run("docker", "stop", name)
    say(f"{name} is switched off.")


say(f"I look every {LOOK} seconds. At least {LEAST} machine{'s' * (LEAST > 1)}, at most {MOST}.")
free_since, told, too_large = {}, None, set()
while True:
    nodes, pods, budgets = items("nodes"), items("pods", "-A"), items("pdb", "-A")
    if None in (nodes, pods, budgets):
        say("The cluster does not answer. I ask again.")
        time.sleep(LOOK)
        continue
    on = [n["metadata"]["name"] for n in nodes if n["metadata"]["name"] in ALL]
    waiting = [p for p in pods if waits(p)]
    for p in [p for p in waiting if cpu(p) > ROOM]:
        waiting.remove(p)
        if p["metadata"]["uid"] not in too_large:
            too_large.add(p["metadata"]["uid"])
            say(f"{p['metadata']['name']} asks for {cpu(p)}m. A new machine has only {ROOM}m, so I order nothing.")

    if waiting:
        free_since = {}
        need = math.ceil(sum(map(cpu, waiting)) / ROOM)
        new = [n for n in ALL if n not in on][:min(need, MOST - len(on))]
        note = f"{len(waiting)} Pods wait for a place. " if len(waiting) > 1 else "1 Pod waits for a place. "
        note += f"I order {len(new)} new machine{'s' * (len(new) > 1)}." if new else f"But {MOST} machines are the most."
        if new or note != told:
            say(note)
        told = note
        if new:
            time.sleep(MACHINE)
            for n in new:
                switch_on(n)
        time.sleep(LOOK)
        continue

    # Does each machine still have work? Start with the one that has the fewest Pods.
    here = {n: [p for p in pods if p["spec"].get("nodeName") == n and not helper(p)] for n in on}
    used = {n: sum(map(cpu, here[n])) for n in on}
    note = None
    for n in sorted(on, key=lambda x: (used[x], -ALL.index(x))):
        rest = sum(ROOM - used[m] for m in on if m != n)
        if len(on) <= LEAST or used[n] > rest:
            free_since.pop(n, None)
            continue
        rule = blocked(here[n], budgets)
        if rule:
            free_since.pop(n, None)
            note = note or f"The Pods of {n} fit on the other machines, but the budget {rule} lets nobody leave."
            continue
        since = free_since.setdefault(n, time.time())
        if time.time() - since >= IDLE:
            say(f"The Pods of {n} fit on the other machines. I empty it." if here[n] else f"{n} is empty. I take it away.")
            switch_off(n)
            free_since, note = {}, None
            break
    if note and note != told:
        say(note)
    told = note
    time.sleep(LOOK)
