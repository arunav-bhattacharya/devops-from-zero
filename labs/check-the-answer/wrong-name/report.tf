resource "aws_vpc_security_group_ingress_rule" "report" {
  security_group_id = "sg-0a1b2c3d4e5f67890"
  description       = "Report tool to the bookshop database"
  protocol          = "tcp"
  from_port         = 5432
  to_port           = 5432
  cidr_ipv4         = "203.0.113.25/32"
}
