# 2. The orders are in Redis

## Decision

Redis counts the orders, with one copy and one disk.

## Why

The shop keeps one number. Redis is small, and one file is
the full backup.

## Price

Without Redis, nobody can buy. If the server stops hard, the
orders of the last minute can be lost.

## Look again when

An order has more than a number, for example a name and an
address. Then a database is better.
