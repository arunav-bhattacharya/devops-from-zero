moved {
  from = docker_container.shop[0]
  to   = docker_container.shop["berlin"]
}

moved {
  from = docker_container.shop[1]
  to   = docker_container.shop["oslo"]
}

moved {
  from = docker_container.shop[2]
  to   = docker_container.shop["rome"]
}
