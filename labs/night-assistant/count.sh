#!/bin/bash
# counts the connections of each program, with the small sign-in "assistant"
cd "$(dirname "$0")" || exit 1
docker compose exec -T -e PGAPPNAME=assistant database psql -U assistant -f /count.sql
