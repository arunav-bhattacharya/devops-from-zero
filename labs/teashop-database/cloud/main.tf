terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

resource "aws_db_instance" "orders" {
  identifier           = "teashop"
  engine               = "postgres"
  engine_version       = "18"
  instance_class       = "db.t4g.small"
  storage_type         = "gp3"
  allocated_storage    = 20
  db_name              = "teashop"
  db_subnet_group_name = "teashop-private"

  username                    = "teashop"
  manage_master_user_password = true

  final_snapshot_identifier = "teashop-last"
}

output "address" {
  value = aws_db_instance.orders.address
}
