#!/usr/bin/env bash
# Ask the queue one time for a message, and do not delete it. It prints the number of the try, and the text.
aws sqs receive-message --queue-url "$AWS_ENDPOINT_URL/123456789012/emails" \
  --message-system-attribute-names ApproximateReceiveCount \
  --query 'Messages[0].[Attributes.ApproximateReceiveCount, Body]' --output text |
  grep -v '^None$' || echo "no message"
