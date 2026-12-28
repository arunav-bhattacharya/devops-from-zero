resource "aws_security_group" "db" {
  name        = "bookshop-db"
  description = "Database of the bookshop"
  vpc_id      = "vpc-0a1b2c3d4e5f67890"
}

resource "aws_vpc_security_group_ingress_rule" "report" {
  security_group_id = aws_security_group.db.id
  description       = "A test: SSH for all addresses"
  ip_protocol       = "tcp"
  from_port         = 22
  to_port           = 22
  cidr_ipv4         = "0.0.0.0/0"
}
