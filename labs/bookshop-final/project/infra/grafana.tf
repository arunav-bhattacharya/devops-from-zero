# The dashboard. It stands beside the cluster, because it needs much memory and disk.
resource "docker_image" "grafana" {
  name         = "grafana/grafana:13.3.0"
  keep_locally = true
}

resource "docker_container" "grafana" {
  name  = "final-grafana"
  image = docker_image.grafana.image_id
  env = [
    "GF_AUTH_ANONYMOUS_ENABLED=true", # look, with no sign-in: only for this computer
    "GF_PLUGINS_PREINSTALL_DISABLED=true", # no more plugins: they need much disk
    "GF_ANALYTICS_REPORTING_ENABLED=false",
    "GF_ANALYTICS_CHECK_FOR_UPDATES=false",
  ]

  networks_advanced {
    name = "final"
  }
  ports {
    internal = 3000
    external = 3068
    ip       = "127.0.0.1"
  }
  upload {
    file    = "/etc/grafana/provisioning/datasources/stores.yaml"
    content = file("${path.module}/../dashboard/stores.yaml")
  }
  upload {
    file    = "/etc/grafana/provisioning/dashboards/pages.yaml"
    content = file("${path.module}/../dashboard/pages.yaml")
  }
  upload {
    file    = "/pages/bookshop.json"
    content = file("${path.module}/../dashboard/bookshop.json")
  }
}
