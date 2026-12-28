resource "aws_vpc_security_group_ingress_rule" "report" {
  security_group_id = "sg-0a1b2c3d4e5f67890"
  description       = "A test: SSH for all addresses"
  ip_protocol       = "tcp"
  from_port         = 22
  to_port           = 22
  cidr_ipv4         = "0.0.0.0/0"
}
