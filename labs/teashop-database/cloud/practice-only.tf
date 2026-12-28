# This folder is for the practice cloud. In each other AWS account, Terraform stops here, before it makes a database that costs money.
provider "aws" {
  allowed_account_ids = ["123456789012"]
}
