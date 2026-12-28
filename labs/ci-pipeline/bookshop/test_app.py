from app import page


def test_page_shows_the_price():
    assert "Harbour Lights: 20.00" in page()


def test_page_shows_the_discount():
    assert "now 18.00 dollars" in page()
