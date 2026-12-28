resource "aws_vpc_security_group_ingress_rule" "report" {
  security_group_id = "sg-0a1b2c3d4e5f67890"
  description       = "Report tool to the bookshop database"
  ip_protocol       = "tcp"
  from_port         = 5432
  to_port           = 5432
  cidr_ipv4         = "203.0.113.25/32"
}

resource "aws_vpc_security_group_ingress_rule" "ssh" {
  security_group_id = "sg-0a1b2c3d4e5f67890"
  description       = "SSH from the internal network"
  ip_protocol       = "tcp"
  from_port         = 22
  to_port           = 22
  cidr_ipv4         = "10.0.0.0/16"
}
