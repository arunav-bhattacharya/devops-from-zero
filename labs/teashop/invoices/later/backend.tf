terraform {
  backend "s3" {
    bucket       = "teashop-state-123456789012"
    key          = "invoices.tfstate"
    region       = "eu-central-1"
    use_lockfile = true
  }
}
