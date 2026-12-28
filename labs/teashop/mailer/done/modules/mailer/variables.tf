variable "env" {
  type        = string
  description = "The environment: test or prod"

  validation {
    condition     = contains(["test", "prod"], var.env)
    error_message = "The env must be test or prod."
  }
}

variable "port" {
  type        = number
  description = "The port of the mail program on this computer"
}
