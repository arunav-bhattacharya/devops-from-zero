#!/usr/bin/env bash
# Lists each rule that lets the full internet in, in your region.
# A line: the security group, the first port, the last port,
# and the description.
aws ec2 describe-security-group-rules --output text --query '
  SecurityGroupRules[?!IsEgress && (
    CidrIpv4==`0.0.0.0/0` || CidrIpv6==`::/0`)
  ].[GroupId, FromPort, ToPort, Description]'
