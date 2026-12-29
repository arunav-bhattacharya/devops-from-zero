import app


def test_front_page_has_the_name_of_the_shop():
    assert "Bookshop" in app.app.test_client().get("/").text


def test_order_gets_a_number(monkeypatch):
    monkeypatch.setattr(app.store, "incr", lambda name: 7)
    answer = app.app.test_client().post("/order")
    assert (answer.status_code, answer.text) == (201, "order 7 is paid\n")


def test_no_redis_means_no_order(monkeypatch):
    def broken(name):
        raise app.redis.ConnectionError("no answer")

    monkeypatch.setattr(app.store, "incr", broken)
    assert app.app.test_client().post("/order").status_code == 503
