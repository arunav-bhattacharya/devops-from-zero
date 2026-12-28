#!/usr/bin/env python3
"""What does the network cost in 30 days when nobody uses it?

Example prices for US East, from the price pages of AWS, December 2026.
Read the page for your region: aws.amazon.com/vpc/pricing
"""
HOURS = 30 * 24
IDLE = [  # what, how many, dollars for one hour
    ("load balancer", 1, 0.0225),
    ("NAT gateway", 2, 0.045),
    ("public address", 4, 0.005),
]
total = 0
for what, number, price in IDLE:
    cost = number * price * HOURS
    total += cost
    print(f"{number} x {what:15} {cost:7.2f} dollars")
print(f"{'together':19} {total:7.2f} dollars")
