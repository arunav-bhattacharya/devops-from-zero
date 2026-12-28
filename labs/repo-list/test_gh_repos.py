"""Tests with a stand-in for GitHub: no network, no account, no wait."""
from urllib.error import HTTPError

import pytest

import gh_repos

PAGE_1 = ([{"name": "shop-api"}, {"name": "checkout-api"}],
          '<https://example.test/page-2>; rel="next"')
PAGE_2 = ([{"name": "photo-import"}], "")
NAMES = ["shop-api", "checkout-api", "photo-import"]


def error(code):
    return HTTPError("https://example.test", code, "test", {}, None)


@pytest.fixture
def github(monkeypatch):
    """Put a list of answers in the place of GitHub."""
    def answers(*ready):
        ready = list(ready)

        def ask(url):
            answer = ready.pop(0)
            if isinstance(answer, Exception):
                raise answer
            return answer

        monkeypatch.setattr(gh_repos, "ask", ask)
        return ready
    monkeypatch.setattr("time.sleep", lambda seconds: None)
    return answers


def names():
    return [repo["name"] for repo in gh_repos.all_repos("fjord-shop")]


def test_next_page(github):
    github(PAGE_1, PAGE_2)
    assert names() == NAMES


def test_bad_gateway(github):
    github(error(502), PAGE_1, PAGE_2)
    assert names() == NAMES


def test_not_found_is_final(github):
    not_used = github(error(404), PAGE_1, PAGE_2)
    with pytest.raises(HTTPError):
        names()
    assert len(not_used) == 2
