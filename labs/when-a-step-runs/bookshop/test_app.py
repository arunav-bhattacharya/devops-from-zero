import os

os.environ["DISCOUNT"] = "10"  # the test brings its own setting

from app import page


def test_page_shows_the_discount():
    assert "now 18.00 dollars" in page()
