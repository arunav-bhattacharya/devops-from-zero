output "address" {
  description = "Where the shop asks for an email"
  value       = "http://localhost:${var.port}"
}

output "container" {
  description = "The name of the container"
  value       = docker_container.mail.name
}
