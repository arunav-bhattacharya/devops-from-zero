terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.7"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.7"
    }
  }
}

variable "db_password" {
  type      = string
  sensitive = true
  default   = "practice-only"
}

resource "random_pet" "name" {}

resource "docker_image" "postgres" {
  name         = "postgres:18"
  keep_locally = true
}

resource "docker_volume" "data" {
  name = "tea-data-${random_pet.name.id}"
}

resource "docker_container" "main" {
  name        = "tea-db-${random_pet.name.id}"
  image       = docker_image.postgres.image_id
  restart     = "unless-stopped"
  memory      = 256
  memory_swap = 1024
  env         = ["POSTGRES_PASSWORD=${var.db_password}"]

  volumes {
    volume_name    = docker_volume.data.name
    container_path = "/var/lib/postgresql"
  }

  networks_advanced {
    name = "tea-net"
  }
}

output "database" {
  value = docker_container.main.name
}
