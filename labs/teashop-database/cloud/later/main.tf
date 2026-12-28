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

  multi_az                = true
  backup_retention_period = 7
  deletion_protection     = true
  maintenance_window      = "mon:03:00-mon:03:30"
  max_allocated_storage   = 100
}

output "address" {
  value = aws_db_instance.orders.address
}
