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

resource "docker_container" "shop" {
  name  = "tea-shop"
  image = docker_image.nginx.image_id

  ports {
    internal = 80
    external = 8090
  }

  upload {
    file    = "/usr/share/nginx/html/index.html"
    content = "The Teashop is open\n"
  }
}
