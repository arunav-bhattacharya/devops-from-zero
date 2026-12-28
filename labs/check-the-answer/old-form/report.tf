resource "aws_security_group" "db" {
  name        = "bookshop-db"
  description = "Database of the bookshop"
  vpc_id      = "vpc-0a1b2c3d4e5f67890"

  ingress {
    description = "Report tool to the bookshop database"
    protocol    = "tcp"
    from_port   = 5432
    to_port     = 5432
    cidr_blocks = ["0.0.0.0/0"]
  }
}
