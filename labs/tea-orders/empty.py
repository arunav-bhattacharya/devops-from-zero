"""Empty the practice shop: no payments, no emails, no messages. The queues stay.   python empty.py"""
import boto3
from teashop import HERE, shop

for table in ("payments", "sent", "points", "points_done"):
    shop.execute(f"DROP TABLE IF EXISTS {table}")
(HERE / "emails.txt").unlink(missing_ok=True)

# The order to empty a queue works one time in 60 seconds. So the queue goes, and a new one with the same settings comes.
sqs = boto3.resource("sqs")
for queue in sorted(sqs.queues.all(), key=lambda q: not q.url.endswith("-failed")):  # the queue for failed messages first
    name = queue.url.split("/")[-1]
    keep = {k: v for k, v in queue.attributes.items() if k in ("VisibilityTimeout", "RedrivePolicy")}
    queue.delete()
    sqs.create_queue(QueueName=name, Attributes=keep)
print("the practice shop is empty")
