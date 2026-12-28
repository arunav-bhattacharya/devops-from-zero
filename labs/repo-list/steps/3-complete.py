"""gh_repos: write the name of each repository of an organisation on GitHub.

Exit codes: 0 the list is complete, 2 the script did not get the list.
"""
import argparse
import json
import os
import re
import sys
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

API = os.environ.get("GITHUB_API_URL", "https://api.github.com")
TIME_LIMIT = 10  # seconds with no answer
WAITS = (1, 2, 4)  # seconds before the second, third and fourth try
LONGEST_WAIT = 60  # the script does not wait longer than this
TRY_AGAIN = {429, 500, 502, 503, 504}


def say(text):
    print(f"gh_repos: {text}", file=sys.stderr)


def ask(url):
    """Send one request, and give back the entries and the header Link."""
    request = Request(url)
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        request.add_header("Authorization", f"Bearer {token}")
    with urlopen(request, timeout=TIME_LIMIT) as answer:
        return json.load(answer), answer.headers.get("Link", "")


def ask_again(url):
    """Ask, and try again after a failure that can go away."""
    for wait in WAITS:
        try:
            return ask(url)
        except HTTPError as err:
            if err.code not in TRY_AGAIN:
                raise
            wait = int(err.headers.get("Retry-After", wait))
            if wait > LONGEST_WAIT:
                raise
            say(f"code {err.code}, new try in {wait} s")
            time.sleep(wait)
    return ask(url)


def next_page(link):
    """Take the address with rel="next" out of the header Link."""
    found = re.search(r'<([^>]+)>; rel="next"', link)
    return found[1] if found else None


def all_repos(org):
    repos = []
    url = f"{API}/orgs/{org}/repos?sort=created&per_page=100"
    while url:
        page, link = ask_again(url)
        repos += page
        url = next_page(link)
    return repos


def explain(err):
    """Make one clear line from an answer that is an error."""
    if err.code == 401:
        return "code 401: the token is wrong or too old"
    if err.code == 404:
        return "code 404: no such organisation, or the token cannot see it"
    if err.headers.get("x-ratelimit-remaining") == "0":
        reset = time.localtime(int(err.headers.get("x-ratelimit-reset", 0)))
        clock = time.strftime("%H:%M", reset)
        return f"code {err.code}: no requests left until {clock}"
    return f"code {err.code}: {err.reason}"


def main():
    parser = argparse.ArgumentParser(prog="gh_repos")
    parser.add_argument("org", help="the name of the organisation")
    org = parser.parse_args().org
    try:
        repos = all_repos(org)
    except HTTPError as err:
        say(explain(err))
        return 2
    except TimeoutError:
        say(f"no answer after {TIME_LIMIT} seconds")
        return 2
    except URLError as err:
        say(f"cannot reach {API}: {err.reason}")
        return 2
    if not repos:
        say("the list is empty: is the token there, and is it the right one?")
        return 2
    for repo in repos:
        print(repo["name"])
    say(f"{len(repos)} repositories")
    return 0


if __name__ == "__main__":
    sys.exit(main())
