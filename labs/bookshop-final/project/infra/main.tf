# What stands outside of the cluster: the door in front of the shop. The dashboard is in grafana.tf.
terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.7"
    }
  }
}

provider "docker" {}

resource "docker_image" "nginx" {
  name         = "nginx:1.28"
  keep_locally = true
}

resource "docker_container" "door" {
  name  = "final-door"
  image = docker_image.nginx.image_id

  networks_advanced {
    name = "final"
  }
  ports {
    internal = 80
    external = 8068
    ip       = "127.0.0.1"
  }
  upload {
    file    = "/etc/nginx/conf.d/default.conf"
    content = file("${path.module}/door.conf")
  }
}
