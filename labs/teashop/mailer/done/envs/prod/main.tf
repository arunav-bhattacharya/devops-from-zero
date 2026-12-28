terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.7"
    }
  }
}

provider "docker" {}

module "mailer" {
  source = "../../modules/mailer"

  env  = "prod"
  port = 8202
}

output "address" {
  value = module.mailer.address
}
