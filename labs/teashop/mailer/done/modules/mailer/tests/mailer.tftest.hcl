mock_provider "docker" {}

run "prod_reads_the_prod_database" {
  variables {
    env  = "prod"
    port = 8202
  }

  assert {
    condition = docker_container.mail.env == toset([
      "SHOP_ENV=prod",
      "DB_HOST=db-prod",
    ])
    error_message = "Production must read db-prod."
  }
}

run "a_wrong_word_stops" {
  command = plan

  variables {
    env  = "prodd"
    port = 8202
  }

  expect_failures = [var.env]
}
