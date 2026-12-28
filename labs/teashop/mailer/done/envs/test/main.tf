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

  env  = "test"
  port = 8201
}

output "address" {
  value = module.mailer.address
}
