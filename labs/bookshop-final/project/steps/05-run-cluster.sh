#!/bin/bash
# A visitor can buy: one order goes through the door, the shop and Redis.
. checks/lib.sh
ask http://localhost:8068/ > /dev/null || stop "the front page does not answer"
order=$(ask -X POST "http://localhost:8068/order?customer=check") || stop "the page is there, and the order fails"
echo "the front page is there, and $order"
