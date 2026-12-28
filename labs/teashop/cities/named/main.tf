terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.7"
    }
  }
}

variable "cities" {
  type = map(number)
  default = {
    berlin = 8101
    oslo   = 8102
    rome   = 8103
  }

  validation {
    condition     = alltrue([for p in values(var.cities) : p > 1024])
    error_message = "Each port must be over 1024."
  }
}

resource "docker_image" "nginx" {
  name         = "nginx:1.28"
  keep_locally = true
}

resource "docker_container" "shop" {
  for_each = var.cities

  name  = "tea-shop-${each.value}"
  image = docker_image.nginx.image_id
  env   = ["CITY=${each.key}"]

  ports {
    internal = 80
    external = each.value
  }
}

output "ports" {
  value = var.cities
}
