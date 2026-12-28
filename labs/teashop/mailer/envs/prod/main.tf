terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.7"
    }
  }
}

provider "docker" {}

resource "docker_image" "mail" {
  name         = "postgres:18"
  keep_locally = true
}

resource "docker_container" "mail" {
  name    = "mailer-prod"
  image   = docker_image.mail.image_id
  command = ["perl", "/mailer.pl"]
  restart = "unless-stopped"

  env = [
    "SHOP_ENV=prod",
    "DB_HOST=db-test",
  ]

  ports {
    internal = 80
    external = 8202
  }

  networks_advanced {
    name = "tea-mail"
  }

  upload {
    file    = "/mailer.pl"
    content = file("../../mailer.pl")
  }
}
