terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.7"
    }
  }
}

variable "cities" {
  type    = list(string)
  default = ["berlin", "oslo", "rome"]
}

variable "first_port" {
  type    = number
  default = 8101

  validation {
    condition     = var.first_port > 1024
    error_message = "The port must be over 1024."
  }
}

locals {
  last_port = var.first_port + length(var.cities) - 1
}

resource "docker_image" "nginx" {
  name         = "nginx:1.28"
  keep_locally = true
}

resource "docker_container" "shop" {
  count = length(var.cities)
  name  = "tea-shop-${var.first_port + count.index}"
  image = docker_image.nginx.image_id
  env   = ["CITY=${var.cities[count.index]}"]

  ports {
    internal = 80
    external = var.first_port + count.index
  }
}

output "ports" {
  value = "${var.first_port} to ${local.last_port}"
}
