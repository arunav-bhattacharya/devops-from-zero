terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = ">= 4.7"
    }
  }
}

resource "docker_image" "mail" {
  name         = "postgres:18"
  keep_locally = true
}

resource "docker_container" "mail" {
  name    = "mailer-${var.env}"
  image   = docker_image.mail.image_id
  command = ["perl", "/mailer.pl"]
  restart = "unless-stopped"

  env = [
    "SHOP_ENV=${var.env}",
    "DB_HOST=db-${var.env}",
  ]

  ports {
    internal = 80
    external = var.port
  }

  networks_advanced {
    name = "tea-mail"
  }

  upload {
    file    = "/mailer.pl"
    content = file("${path.module}/mailer.pl")
  }
}
