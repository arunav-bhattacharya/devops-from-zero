import {
  to = docker_network.tea
  id = "PUT-THE-ID-HERE"
}

resource "docker_network" "tea" {
  name = "tea-net"
}
