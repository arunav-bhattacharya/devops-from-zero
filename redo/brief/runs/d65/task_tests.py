"""The rule must stop the bad plans and let the good ones through."""
from check_plan import KIND, faults


def plan(**after):
    rule = {"address": "test", "type": KIND, "change": {"after": after or None}}
    return {"resource_changes": [rule]}


def test_all_addresses_on_the_port():
    assert faults(plan(from_port=5432, to_port=5432, cidr_ipv4="0.0.0.0/0"))[1]


def test_all_addresses_in_a_range_with_the_port():
    assert faults(plan(from_port=5000, to_port=6000, cidr_ipv4="0.0.0.0/0"))[1]


def test_all_addresses_on_all_ports():
    assert faults(plan(ip_protocol="-1", cidr_ipv6="::/0"))[1]


def test_one_address_is_good():
    good = plan(from_port=5432, to_port=5432, cidr_ipv4="203.0.113.25/32")
    assert faults(good) == (1, [])


def test_a_web_port_is_good():
    assert faults(plan(from_port=443, to_port=443, cidr_ipv4="0.0.0.0/0")) == (1, [])


def test_a_rule_that_goes_away_is_good():
    assert faults(plan()) == (0, [])


def test_the_older_form():
    door = {"from_port": 5432, "to_port": 5432,
            "cidr_blocks": ["0.0.0.0/0"], "ipv6_cidr_blocks": []}
    item = {"address": "test", "type": "aws_security_group",
            "change": {"after": {"ingress": [door]}}}
    assert faults({"resource_changes": [item]})[1]
