moved {
  from = docker_image.mail
  to   = module.mailer.docker_image.mail
}

moved {
  from = docker_container.mail
  to   = module.mailer.docker_container.mail
}
